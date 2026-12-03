@extends('layouts.marketing', [
    'title' => 'Software Engineering Insights | Infinicode System',
    'description' => 'Practical software engineering guides on Laravel, mobile apps, CRM, POS, AI, SaaS, APIs, and custom product delivery.',
    'canonical' => 'https://infinicodesystem.site/blog',
    'ogTitle' => 'Software Engineering Insights | Infinicode System',
    'ogDescription' => 'Practical guides for teams building and improving business software.',
    'ogType' => 'website',
    'twitterTitle' => 'Software Engineering Insights | Infinicode System',
    'twitterDescription' => 'Practical guides for teams building and improving business software.',
    'twitterImage' => null,
])

@section('content')
@php
    $categories = ['All topics', ...array_values(array_unique(array_column($posts, 'category')))];
@endphp
<main class="landing-page landing-blog-index" data-blog-index>
    <header class="landing-hero">
        <div class="landing-shell landing-hero__grid">
            <div>
                <nav class="landing-breadcrumbs" aria-label="Breadcrumb">
                    <a href="/">Home</a>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Insights</span>
                </nav>
                <div class="landing-kicker">Engineering insights</div>
                <h1>Better decisions for software that moves business forward.</h1>
                <p class="landing-hero__copy">Field-tested guidance for planning, building, connecting, and improving the systems your teams depend on.</p>
                <div class="landing-hero__meta">
                    <span>{{ count($posts) }} practical guides</span>
                    <span>Laravel · Mobile · CRM · POS · AI · SaaS</span>
                </div>
                <div class="landing-hero__actions">
                    <a class="landing-button" href="#insights">Explore all guides <span aria-hidden="true">↓</span></a>
                    <a class="landing-button landing-button--outline" href="/consultation">Talk through a project</a>
                </div>
            </div>
            @include('marketing.blog.partials.workflow-graphic', [
                'title' => 'Ideas, grounded in delivery',
                'steps' => ['Understand the real workflow', 'Make technical choices clear', 'Ship and learn with confidence'],
                'footer' => 'Practical insight from product to production.',
            ])
        </div>
    </header>

    <section id="insights" class="landing-section">
        <div class="landing-shell">
            <div class="landing-section__heading">
                <div class="landing-kicker">Browse the library</div>
                <h2>Find a guide for your next decision</h2>
                <p>Search by technology, workflow, or delivery challenge. Every article is written as a standalone guide with its own examples and practical checklist.</p>
            </div>

            <div class="landing-blog-controls">
                <label class="landing-blog-search">
                    <span class="landing-blog-search__icon" aria-hidden="true">⌕</span>
                    <span class="visually-hidden">Search insights</span>
                    <input type="search" data-blog-search placeholder="Search guides, topics, or workflows" />
                </label>
                <div class="landing-blog-filters" aria-label="Filter guides by topic">
                    @foreach ($categories as $category)
                        <button
                            type="button"
                            data-blog-category="{{ $category }}"
                            aria-pressed="{{ $loop->first ? 'true' : 'false' }}"
                            class="{{ $loop->first ? 'is-active' : '' }}"
                        >
                            {{ $category }}
                        </button>
                    @endforeach
                </div>
            </div>

            <p class="landing-blog-count" data-blog-count aria-live="polite">
                Showing {{ count($posts) }} {{ count($posts) === 1 ? 'guide' : 'guides' }}
            </p>

            <div class="landing-blog-grid" data-blog-grid>
                @foreach ($posts as $post)
                    <article
                        class="landing-blog-card"
                        data-blog-card
                        data-category="{{ $post['category'] }}"
                        data-search="{{ $post['title'] }} {{ $post['excerpt'] }} {{ $post['category'] }}"
                    >
                        <div class="landing-blog-card__art landing-blog-card__art--{{ $loop->index % 4 }}" aria-hidden="true">
                            <span class="landing-blog-card__art-number">{{ str_pad((string) $loop->iteration, 2, '0', STR_PAD_LEFT) }}</span>
                            <span class="landing-blog-card__art-line"></span>
                            <span class="landing-blog-card__art-dot"></span>
                        </div>
                        <div class="landing-blog-card__body">
                            <span class="landing-blog-card__category">{{ $post['category'] }}</span>
                            <h3>{{ $post['title'] }}</h3>
                            <p>{{ $post['excerpt'] }}</p>
                            <a href="/blog/{{ $post['slug'] }}" class="landing-blog-card__link">
                                Read the guide <span aria-hidden="true">↗</span>
                            </a>
                        </div>
                    </article>
                @endforeach
            </div>
            <div class="landing-blog-empty" data-blog-empty hidden>
                <strong>No guides match that search.</strong>
                <button type="button" data-blog-reset>Clear filters</button>
            </div>
        </div>
    </section>

    <section class="landing-section landing-section--white">
        <div class="landing-shell">
            <div class="landing-cta">
                <div class="landing-kicker">Building something important?</div>
                <h2>Turn a complex workflow into a clear plan.</h2>
                <p>Talk with our team about product discovery, software delivery, integrations, or a focused improvement to an existing platform.</p>
                <a class="landing-button" href="/consultation">Discuss your project <span aria-hidden="true">→</span></a>
                <div class="landing-region-note" aria-label="Markets served">
                    <span>United States</span>
                    <span>United Kingdom</span>
                    <span>United Arab Emirates</span>
                    <span>Qatar</span>
                </div>
            </div>
        </div>
    </section>
</main>

<script>
    (() => {
        const page = document.querySelector('[data-blog-index]');

        if (!page) {
            return;
        }

        const searchInput = page.querySelector('[data-blog-search]');
        const categoryButtons = [...page.querySelectorAll('[data-blog-category]')];
        const cards = [...page.querySelectorAll('[data-blog-card]')];
        const grid = page.querySelector('[data-blog-grid]');
        const emptyState = page.querySelector('[data-blog-empty]');
        const countLabel = page.querySelector('[data-blog-count]');
        let activeCategory = 'All topics';

        const updateResults = () => {
            const query = searchInput.value.trim().toLowerCase();
            let visibleCount = 0;

            cards.forEach((card) => {
                const categoryMatches = activeCategory === 'All topics' || card.dataset.category === activeCategory;
                const searchMatches = !query || card.dataset.search.toLowerCase().includes(query);
                const isVisible = categoryMatches && searchMatches;

                card.style.display = isVisible ? '' : 'none';

                if (isVisible) {
                    const art = card.querySelector('.landing-blog-card__art');
                    const number = card.querySelector('.landing-blog-card__art-number');

                    art.className = `landing-blog-card__art landing-blog-card__art--${visibleCount % 4}`;
                    number.textContent = String(visibleCount + 1).padStart(2, '0');
                    visibleCount++;
                }
            });

            countLabel.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'guide' : 'guides'}`;
            grid.style.display = visibleCount ? '' : 'none';
            emptyState.style.display = visibleCount ? 'none' : '';
        };

        searchInput.addEventListener('input', updateResults);

        categoryButtons.forEach((button) => {
            button.addEventListener('click', () => {
                activeCategory = button.dataset.blogCategory;

                categoryButtons.forEach((categoryButton) => {
                    const isActive = categoryButton === button;

                    categoryButton.classList.toggle('is-active', isActive);
                    categoryButton.setAttribute('aria-pressed', String(isActive));
                });

                updateResults();
            });
        });

        page.querySelector('[data-blog-reset]').addEventListener('click', () => {
            searchInput.value = '';
            activeCategory = 'All topics';

            categoryButtons.forEach((button, index) => {
                const isActive = index === 0;

                button.classList.toggle('is-active', isActive);
                button.setAttribute('aria-pressed', String(isActive));
            });

            updateResults();
            searchInput.focus();
        });
    })();
</script>
@endsection
