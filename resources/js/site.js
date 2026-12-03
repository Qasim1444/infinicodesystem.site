import { hasDecided, onConsentChange, resetConsent, setConsent } from './consent.js';

const root = document.documentElement;
const header = document.querySelector('[data-site-header]');
const mobileMenu = document.querySelector('#mobile-menu');
const mobileToggle = document.querySelector('[data-mobile-toggle]');
const mobileOverlay = document.querySelector('[data-mobile-overlay]');
const cookieBanner = document.querySelector('[data-cookie-consent]');

function readPreference(key, fallback) {
    try {
        return window.localStorage.getItem(key) || fallback;
    } catch (error) {
        return fallback;
    }
}

function setHidden(element, hidden) {
    if (!element) return;
    element.hidden = hidden;
}

function syncHeaderSolid() {
    if (!header) return;

    const menuIsOpen = Array.from(document.querySelectorAll('.services-menu, #mobile-menu'))
        .some((menu) => !menu.hidden);

    header.classList.toggle('header--solid', window.scrollY > 24 || menuIsOpen);
}

function setLocale(locale) {
    const selectedLocale = locale === 'ar' ? 'ar' : 'en';
    root.lang = selectedLocale;
    root.dir = selectedLocale === 'ar' ? 'rtl' : 'ltr';

    try {
        window.localStorage.setItem('site-locale', selectedLocale);
    } catch (error) {
        // The current page still reflects the selected language when storage is unavailable.
    }

    document.querySelectorAll('[data-locale-en][data-locale-ar]').forEach((element) => {
        const label = selectedLocale === 'ar' ? element.dataset.localeAr : element.dataset.localeEn;
        const textNode = Array.from(element.childNodes).find((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());

        if (textNode) {
            textNode.textContent = ` ${label} `;
        } else if (!element.children.length) {
            element.textContent = label;
        }
    });

    const languageSwitch = document.querySelector('[data-language-switch]');
    if (languageSwitch) languageSwitch.value = selectedLocale;
}

function setTheme(theme) {
    const selectedTheme = theme === 'dark' ? 'dark' : 'light';
    root.dataset.theme = selectedTheme;

    try {
        window.localStorage.setItem('site-theme', selectedTheme);
    } catch (error) {
        // The current page still reflects the selected theme when storage is unavailable.
    }

    document.querySelectorAll('[data-theme-icon]').forEach((icon) => {
        icon.hidden = icon.dataset.themeIcon !== selectedTheme;
    });

    const button = document.querySelector('[data-theme-toggle]');
    if (button) {
        const isDark = selectedTheme === 'dark';
        button.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        button.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
    }
}

function closeDropdowns() {
    document.querySelectorAll('[data-dropdown-toggle]').forEach((button) => {
        button.setAttribute('aria-expanded', 'false');
        setHidden(document.querySelector(button.dataset.dropdownToggle), true);
    });

    syncHeaderSolid();
}

function closeMobileMenu() {
    setHidden(mobileMenu, true);
    setHidden(mobileOverlay, true);
    if (mobileToggle) {
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.querySelector('[data-menu-icon="closed"]')?.removeAttribute('hidden');
        setHidden(mobileToggle.querySelector('[data-menu-icon="open"]'), true);
    }
    document.body.style.overflow = '';
    syncHeaderSolid();
}

function openCookieSettings() {
    resetConsent();
    setHidden(cookieBanner, false);
}

setLocale(readPreference('site-locale', 'en'));
setTheme(readPreference('site-theme', 'light'));
syncHeaderSolid();

document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const dropdownToggle = target.closest('[data-dropdown-toggle]');
    if (dropdownToggle) {
        const menu = document.querySelector(dropdownToggle.dataset.dropdownToggle);
        const willOpen = menu?.hidden ?? false;
        closeDropdowns();
        if (menu && willOpen) {
            setHidden(menu, false);
            dropdownToggle.setAttribute('aria-expanded', 'true');
            syncHeaderSolid();
        }
        closeMobileMenu();
        return;
    }

    if (target.closest('[data-mobile-toggle]')) {
        const willOpen = mobileMenu?.hidden ?? false;
        closeDropdowns();
        setHidden(mobileMenu, !willOpen);
        setHidden(mobileOverlay, !willOpen);
        mobileToggle?.setAttribute('aria-expanded', String(willOpen));
        setHidden(mobileToggle?.querySelector('[data-menu-icon="closed"]'), willOpen);
        setHidden(mobileToggle?.querySelector('[data-menu-icon="open"]'), !willOpen);
        document.body.style.overflow = willOpen ? 'hidden' : '';
        syncHeaderSolid();
        return;
    }

    if (target.closest('[data-mobile-overlay]')) {
        closeMobileMenu();
        return;
    }

    if (target.closest('[data-close-menu]') || target.closest('#mobile-menu a')) {
        closeDropdowns();
        closeMobileMenu();
        return;
    }

    if (target.closest('[data-theme-toggle]')) {
        setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
        return;
    }

    if (target.closest('[data-open-consent]')) {
        openCookieSettings();
        return;
    }

    const consentChoice = target.closest('[data-consent-choice]');
    if (consentChoice) {
        setConsent({ marketing: consentChoice.dataset.consentChoice === 'marketing' });
        setHidden(cookieBanner, true);
    }
});

document.addEventListener('change', (event) => {
    if (event.target.matches('[data-language-switch]')) {
        setLocale(event.target.value);
    }
});

document.addEventListener('click', (event) => {
    if (header && !header.contains(event.target)) closeDropdowns();
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeDropdowns();
        closeMobileMenu();
    }
});

window.addEventListener('scroll', () => {
    syncHeaderSolid();
}, { passive: true });

window.addEventListener('cw:open-consent', openCookieSettings);
onConsentChange(() => {
    if (hasDecided()) setHidden(cookieBanner, true);
});

if (window.__META_PIXEL_ID__ && window.__META_REQUIRE_CONSENT__ !== false && !hasDecided()) {
    setHidden(cookieBanner, false);
}

const revealElements = document.querySelectorAll('[data-reveal]');
if (revealElements.length) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealObserver = typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('reveal--in');
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealElements.forEach((element) => {
        const delay = Number(element.dataset.reveal || 0);
        element.classList.add('reveal');
        if (delay > 0) element.style.transitionDelay = `${delay}ms`;
        if (reducedMotion || !revealObserver) {
            element.classList.add('reveal--in');
        } else {
            revealObserver.observe(element);
        }
    });
}
