import { marketingAllowed } from './consent.js';
import { newEventId, trackLead } from './meta-pixel.js';

function installFilters() {
    document.querySelectorAll('[data-filter-group]').forEach((group) => {
        const filterName = group.dataset.filterGroup;
        const items = document.querySelectorAll(`[data-filter-item="${CSS.escape(filterName)}"]`);
        const search = document.querySelector(`[data-filter-search="${CSS.escape(filterName)}"]`);
        let activeFilter = 'All';

        const update = () => {
            const query = search ? search.value.trim().toLocaleLowerCase() : '';

            items.forEach((item) => {
                const category = item.dataset.filterCategory || 'All';
                const matchesCategory = activeFilter === 'All' || category === activeFilter;
                const matchesSearch = !query || item.textContent.toLocaleLowerCase().includes(query);

                item.hidden = !matchesCategory || !matchesSearch;
            });
        };

        group.addEventListener('click', (event) => {
            const button = event.target.closest('[data-filter-value]');

            if (!button || !group.contains(button)) {
                return;
            }

            activeFilter = button.dataset.filterValue;
            group.querySelectorAll('[data-filter-value]').forEach((filterButton) => {
                const selected = filterButton === button;
                filterButton.classList.toggle('filter-chip--active', selected);
                filterButton.setAttribute('aria-selected', String(selected));
            });
            update();
        });

        search?.addEventListener('input', update);
    });
}

function installCarousels() {
    document.querySelectorAll('[data-carousel]').forEach((carousel) => {
        const track = carousel.querySelector('[data-carousel-track]');
        const slides = track ? [...track.children] : [];
        let currentIndex = 0;

        if (!track || slides.length < 2) {
            return;
        }

        const showSlide = (index) => {
            currentIndex = (index + slides.length) % slides.length;
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
            carousel.querySelectorAll('[data-carousel-dot]').forEach((dot, dotIndex) => {
                dot.classList.toggle('is-active', dotIndex === currentIndex);
                dot.setAttribute('aria-current', dotIndex === currentIndex ? 'true' : 'false');
            });
        };

        carousel.addEventListener('click', (event) => {
            if (event.target.closest('[data-carousel-next]')) {
                showSlide(currentIndex + 1);
            } else if (event.target.closest('[data-carousel-previous]')) {
                showSlide(currentIndex - 1);
            } else {
                const dot = event.target.closest('[data-carousel-dot]');
                if (dot) {
                    showSlide(Number(dot.dataset.carouselDot));
                }
            }
        });
    });
}

function installTestimonialSliders() {
    document.querySelectorAll('[data-testimonial-slider]').forEach((slider) => {
        const track = slider.querySelector('[data-testimonial-track]');
        const slides = track ? [...track.querySelectorAll('[data-testimonial-slide]')] : [];
        const pagination = slider.querySelector('[data-testimonial-pagination]');
        const controls = slider.querySelector('[data-testimonial-controls]');
        const previousButton = slider.querySelector('[data-testimonial-previous]');
        const nextButton = slider.querySelector('[data-testimonial-next]');

        if (!track || !slides.length || !pagination) {
            return;
        }

        let currentIndex = 0;
        let maxIndex = 0;
        let scrollFrame = 0;

        const slidesPerView = () => {
            if (window.matchMedia('(min-width: 1100px)').matches) {
                return 3;
            }

            return window.matchMedia('(min-width: 768px)').matches ? 2 : 1;
        };

        const updatePagination = () => {
            pagination.querySelectorAll('[data-testimonial-dot]').forEach((dot, index) => {
                const isActive = index === currentIndex;
                dot.classList.toggle('is-active', isActive);
                dot.setAttribute('aria-current', String(isActive));
            });
        };

        const showSlide = (index) => {
            const pageCount = maxIndex + 1;
            currentIndex = (index + pageCount) % pageCount;
            slides[currentIndex].scrollIntoView({
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
                block: 'nearest',
                inline: 'start',
            });
            updatePagination();
        };

        const renderPagination = () => {
            maxIndex = Math.max(0, slides.length - slidesPerView());
            currentIndex = Math.min(currentIndex, maxIndex);
            pagination.replaceChildren();

            for (let index = 0; index <= maxIndex; index++) {
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.dataset.testimonialDot = String(index);
                dot.setAttribute('aria-label', `Show testimonial slide ${index + 1}`);
                dot.addEventListener('click', () => showSlide(index));
                pagination.append(dot);
            }

            if (controls) {
                controls.hidden = maxIndex === 0;
            }

            pagination.hidden = maxIndex === 0;
            showSlide(currentIndex);
        };

        const updateFromScrollPosition = () => {
            const trackBounds = track.getBoundingClientRect();
            const isRtl = window.getComputedStyle(track).direction === 'rtl';
            const startEdge = isRtl ? trackBounds.right : trackBounds.left;

            currentIndex = Math.min(maxIndex, slides.reduce((closestIndex, slide, index) => {
                const bounds = slide.getBoundingClientRect();
                const edge = isRtl ? bounds.right : bounds.left;
                const closestBounds = slides[closestIndex].getBoundingClientRect();
                const closestEdge = isRtl ? closestBounds.right : closestBounds.left;

                return Math.abs(edge - startEdge) < Math.abs(closestEdge - startEdge)
                    ? index
                    : closestIndex;
            }, 0));
            updatePagination();
        };

        previousButton?.addEventListener('click', () => showSlide(currentIndex - 1));
        nextButton?.addEventListener('click', () => showSlide(currentIndex + 1));
        track.addEventListener('scroll', () => {
            if (scrollFrame) {
                cancelAnimationFrame(scrollFrame);
            }

            scrollFrame = requestAnimationFrame(updateFromScrollPosition);
        }, { passive: true });

        window.addEventListener('resize', renderPagination, { passive: true });
        renderPagination();
    });
}

function installContactForms() {
    document.querySelectorAll('[data-contact-form]').forEach((form) => {
        form.addEventListener('submit', async (event) => {
            event.preventDefault();

            const submitButton = form.querySelector('[type="submit"]');
            const status = form.querySelector('[data-form-status]');
            const eventId = newEventId();
            const eventIdField = form.querySelector('[name="event_id"]');
            const sourceUrlField = form.querySelector('[name="event_source_url"]');
            const consentField = form.querySelector('[name="marketing_consent"]');
            const subjectField = form.querySelector('[name="subject"]');

            if (eventIdField) eventIdField.value = eventId;
            if (sourceUrlField) sourceUrlField.value = window.location.href;
            if (consentField) consentField.value = marketingAllowed() ? '1' : '0';
            if (subjectField && form.dataset.consultation === 'true') {
                subjectField.value = `Consultation request — ${subjectField.value}`;
            }

            form.querySelectorAll('[data-form-error]').forEach((element) => {
                element.textContent = '';
                element.hidden = true;
            });
            if (status) {
                status.textContent = '';
                status.hidden = true;
            }
            if (submitButton) submitButton.disabled = true;

            try {
                const response = await fetch(form.action, {
                    method: 'POST',
                    headers: {
                        Accept: 'application/json',
                        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || '',
                    },
                    body: new FormData(form),
                });
                const result = await response.json();

                if (!response.ok) {
                    Object.entries(result.errors || {}).forEach(([field, messages]) => {
                        const error = form.querySelector(`[data-form-error="${CSS.escape(field)}"]`);
                        if (error) {
                            error.textContent = messages[0];
                            error.hidden = false;
                        }
                    });

                    throw new Error(result.message || 'The form could not be submitted.');
                }

                trackLead(eventId, {
                    content_name: subjectField?.value || 'Website contact form',
                    content_category: form.querySelector('[name="source"]')?.value || 'website-contact-form',
                });

                form.reset();
                if (status) {
                    status.textContent = form.dataset.successMessage || 'Thanks for your message. We will be in touch soon.';
                    status.hidden = false;
                }
            } catch (error) {
                console.error('Contact form submission failed.', error);
                if (status && !status.textContent) {
                    status.textContent = 'We could not send your message. Please try again or contact us by email.';
                    status.hidden = false;
                }
            } finally {
                if (submitButton) submitButton.disabled = false;
            }
        });
    });

    const contactForm = document.querySelector('[data-contact-form]:not([data-consultation="true"])');
    if (contactForm && window.location.hash === '#enroll') {
        const serviceField = contactForm.querySelector('[name="subject"]');
        if (serviceField) serviceField.value = 'CodeWire Academy — Enrollment';
    }

    const consultationForm = document.querySelector('[data-contact-form][data-consultation="true"]');
    const topic = new URLSearchParams(window.location.search).get('topic');
    if (consultationForm && topic) {
        const subjectField = consultationForm.querySelector('[name="subject"]');
        if (subjectField) subjectField.value = topic;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    installFilters();
    installCarousels();
    installTestimonialSliders();
    installContactForms();
});
