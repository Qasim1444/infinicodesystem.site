@extends('layouts.marketing', [
    'title' => 'Software Engineering Insights | Infinicode System',
    'description' => 'Practical software engineering guides on Laravel, mobile apps, CRM, POS, AI, SaaS, APIs, and custom product delivery.',
    'canonical' => route('blog'),
    'ogTitle' => 'Software Engineering Insights | Infinicode System',
    'ogDescription' => 'Practical guides for teams building and improving business software.',
    'ogType' => 'website',
    'twitterTitle' => 'Software Engineering Insights | Infinicode System',
    'twitterDescription' => 'Practical guides for teams building and improving business software.',
    'twitterImage' => null,
])

@section('content')
<main class="landing-page landing-blog-index">
    <header class="landing-hero">
        <div class="landing-shell landing-hero__grid">
            <div>
                <nav class="landing-breadcrumbs" aria-label="Breadcrumb">
                    <a href="{{ route('home') }}">Home</a>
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
                    <a class="landing-button landing-button--outline" href="{{ route('consultation') }}">Talk through a project</a>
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
                <p>Search by technology, workflow, or delivery challenge. Every article is written as a standalone guide with practical takeaways.</p>
            </div>

            <form class="landing-blog-controls landing-blog-controls--form" method="get" action="{{ route('blog') }}" role="search">
                <label class="landing-blog-search">
                    <span class="landing-blog-search__icon" aria-hidden="true">⌕</span>
                    <span class="visually-hidden">Search insights</span>
                    <input type="search" name="search" value="{{ $searchTerm }}" placeholder="Search guides, topics, or workflows">
                </label>
                <label class="landing-blog-category">
                    <span class="visually-hidden">Filter guides by topic</span>
                    <select name="category">
                        <option value="">All topics</option>
                        @foreach ($blogCategories as $category)
                            <option value="{{ $category }}" @selected($selectedCategory === $category)>{{ $category }}</option>
                        @endforeach
                    </select>
                </label>
                <button class="landing-button" type="submit">Search guides</button>
                @if ($searchTerm !== '' || $selectedCategory !== '')
                    <a class="landing-button landing-button--outline" href="{{ route('blog') }}">Clear filters</a>
                @endif
            </form>

            <p class="landing-blog-count" aria-live="polite">
                Showing {{ count($posts) }} {{ count($posts) === 1 ? 'guide' : 'guides' }}
                @if ($selectedCategory !== '') in {{ $selectedCategory }}@endif
            </p>

            @if ($posts !== [])
                <div class="landing-blog-grid">
                    @foreach ($posts as $post)
                        <article class="landing-blog-card">
                            <div class="landing-blog-card__art landing-blog-card__art--{{ $loop->index % 4 }}">
                                <img src="{{ asset(ltrim($post['image'], '/')) }}" alt="" loading="lazy" decoding="async">
                                <span class="landing-blog-card__art-number" aria-hidden="true">{{ str_pad((string) $loop->iteration, 2, '0', STR_PAD_LEFT) }}</span>
                            </div>
                            <div class="landing-blog-card__body">
                                <span class="landing-blog-card__category">{{ $post['category'] }}</span>
                                <h3><a href="{{ route('blog-post', ['slug' => $post['slug']]) }}">{{ $post['title'] }}</a></h3>
                                <p>{{ $post['excerpt'] }}</p>
                                <a href="{{ route('blog-post', ['slug' => $post['slug']]) }}" class="landing-blog-card__link">
                                    Read the guide <span aria-hidden="true">↗</span>
                                </a>
                            </div>
                        </article>
                    @endforeach
                </div>
            @else
                <div class="landing-blog-empty">
                    <strong>No guides match those filters.</strong>
                    <p>Try another search term or choose a different topic.</p>
                    <a class="landing-button" href="{{ route('blog') }}">Show all guides</a>
                </div>
            @endif
        </div>
    </section>

    <section class="landing-section landing-section--white">
        <div class="landing-shell">
            <div class="landing-cta">
                <div class="landing-kicker">Building something important?</div>
                <h2>Turn a complex workflow into a clear plan.</h2>
                <p>Talk with our team about product discovery, software delivery, integrations, or a focused improvement to an existing platform.</p>
                <a class="landing-button" href="{{ route('consultation') }}">Discuss your project <span aria-hidden="true">→</span></a>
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
@endsection
