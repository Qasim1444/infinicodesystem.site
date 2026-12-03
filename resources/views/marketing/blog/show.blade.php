@php
    $description = $article['metaDescription'];
    $canonicalUrl = route('blog-post', ['slug' => $article['slug']]);
    $faqs = $article['faqs'] ?? [];
    $schema = [
        '@context' => 'https://schema.org',
        '@graph' => [
            [
                '@type' => 'Article',
                'headline' => $article['title'],
                'description' => $description,
                'datePublished' => $article['publishedAt'],
                'dateModified' => $article['dateModified'],
                'mainEntityOfPage' => $canonicalUrl,
                'image' => $article['image'] ?? null,
                'author' => ['@type' => 'Organization', 'name' => $article['author']],
                'publisher' => ['@type' => 'Organization', 'name' => 'Infinicode System'],
            ],
        ],
    ];

    if ($faqs !== []) {
        $schema['@graph'][] = [
                '@type' => 'FAQPage',
                'mainEntity' => array_map(static fn (array $faq): array => [
                    '@type' => 'Question',
                    'name' => $faq['question'],
                    'acceptedAnswer' => ['@type' => 'Answer', 'text' => $faq['answer']],
                ], $faqs),
            ];
    }
@endphp
@extends('layouts.marketing', [
    'title' => $article['metaTitle'],
    'description' => $description,
    'canonical' => $canonicalUrl,
    'ogTitle' => $article['title'],
    'ogDescription' => $description,
    'ogType' => 'article',
    'ogImage' => $article['image'] ?? null,
    'twitterTitle' => $article['title'],
    'twitterDescription' => $description,
    'twitterImage' => $article['image'] ?? null,
])

@section('head')
    <meta name="twitter:card" content="summary_large_image">
    <meta property="og:url" content="{{ $canonicalUrl }}">
    <script type="application/ld+json">@json($schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_AMP | JSON_HEX_QUOT)</script>
@endsection

@section('content')
<main class="landing-page">
    <header class="landing-hero">
        <div class="landing-shell landing-hero__grid">
            <div>
                <nav class="landing-breadcrumbs" aria-label="Breadcrumb">
                    <a href="/">Home</a>
                    <span aria-hidden="true">/</span>
                    <a href="/blog">Insights</a>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">{{ $article['category'] }}</span>
                </nav>
                <div class="landing-kicker">{{ $article['category'] }}</div>
                <h1>{{ $article['title'] }}</h1>
                <p class="landing-hero__copy">{{ $article['excerpt'] }}</p>
                <div class="landing-hero__meta">
                    <span>{{ $article['publishedLabel'] }}</span>
                    <span>{{ $article['readTime'] }} minute read</span>
                    <span>By {{ $article['author'] }}</span>
                </div>
                <div class="landing-hero__actions">
                    <a class="landing-button" href="#article-content">Explore the guide <span aria-hidden="true">↓</span></a>
                    <a class="landing-button landing-button--outline" href="/consultation">Discuss your project</a>
                </div>
            </div>

            @include('marketing.blog.partials.workflow-graphic', [
                'title' => $article['visualTitle'],
                'steps' => $article['visualSteps'],
            ])
        </div>
    </header>

    <section class="landing-section landing-section--white">
        <div class="landing-shell landing-lead-grid">
            <div class="landing-lead">
                <div class="landing-kicker">The short answer</div>
                <h2>{{ $article['leadTitle'] }}</h2>
                <p>{{ $article['intro'] }}</p>
            </div>
            <div class="landing-takeaways" aria-label="Key takeaways">
                @foreach ($article['takeaways'] as $index => $item)
                    <article class="landing-takeaway">
                        <span class="landing-takeaway__mark" aria-hidden="true">{{ $index + 1 }}</span>
                        <div>
                            <strong>{{ $item['title'] }}</strong>
                            <p>{{ $item['text'] }}</p>
                        </div>
                    </article>
                @endforeach
            </div>
        </div>
    </section>

    <section id="article-content" class="landing-section">
        <div class="landing-shell landing-article-layout">
            <article class="landing-article-main">
                @if ($article['hasStructuredLayout'])
                    @foreach ($article['sections'] as $index => $section)
                        <section class="landing-article-block">
                            <div class="landing-kicker">Part {{ str_pad((string) ($index + 1), 2, '0', STR_PAD_LEFT) }}</div>
                            <h2>{{ $section['heading'] }}</h2>
                            <p>{{ $section['body'] }}</p>
                            @if (!empty($section['detail']))
                                <p>{{ $section['detail'] }}</p>
                            @endif
                            @if (!empty($section['points']))
                                <ul class="landing-points">
                                    @foreach ($section['points'] as $point)
                                        <li>{{ $point }}</li>
                                    @endforeach
                                </ul>
                            @endif
                        </section>
                    @endforeach
                @else
                    <div class="landing-article-content">
                        {!! $article['bodyHtml'] !!}
                    </div>
                @endif
            </article>

            <aside class="landing-article-aside" aria-label="Article details">
                <div class="landing-aside-card">
                    <strong>In this guide</strong>
                    <span>{{ count($article['sections']) ?: 'Complete' }} practical sections</span>
                    <span>{{ $article['readTime'] }} minute read</span>
                </div>
                <div class="landing-aside-card">
                    <strong>Related service</strong>
                    <a href="{{ $article['service']['href'] }}">{{ $article['service']['label'] }}</a>
                </div>
                <div class="landing-aside-card">
                    <strong>Need a project partner?</strong>
                    <span>Get a clear first step for your team, scope, and delivery risks.</span>
                    <a href="/consultation">Book a consultation →</a>
                </div>
            </aside>
        </div>
    </section>

    @if (!empty($article['actions']))
        <section class="landing-section landing-section--white">
            <div class="landing-shell">
                <div class="landing-section__heading">
                    <div class="landing-kicker">Make it actionable</div>
                    <h2>{{ $article['actionTitle'] }}</h2>
                    <p>{{ $article['actionIntro'] }}</p>
                </div>
                <div class="landing-checklist">
                    @foreach ($article['actions'] as $index => $item)
                        <article class="landing-card">
                            <span class="landing-card__index">0{{ $index + 1 }}</span>
                            <h3>{{ $item['title'] }}</h3>
                            <p>{{ $item['text'] }}</p>
                        </article>
                    @endforeach
                </div>
            </div>
        </section>
    @endif

    @if ($faqs !== [])
        <section class="landing-section">
            <div class="landing-shell">
                <div class="landing-section__heading">
                    <div class="landing-kicker">Common questions</div>
                    <h2>Questions teams ask before they start</h2>
                </div>
                <div class="landing-faqs">
                    @foreach ($faqs as $faq)
                        <article class="landing-faq">
                            <h3>{{ $faq['question'] }}</h3>
                            <p>{{ $faq['answer'] }}</p>
                        </article>
                    @endforeach
                </div>
            </div>
        </section>
    @endif

    <section class="landing-section landing-section--white">
        <div class="landing-shell">
            <div class="landing-cta">
                <div class="landing-kicker">A practical next step</div>
                <h2>{{ $article['ctaTitle'] }}</h2>
                <p>{{ $article['ctaText'] }}</p>
                <a class="landing-button" href="/consultation">Plan a conversation <span aria-hidden="true">→</span></a>
                <div class="landing-region-note" aria-label="Markets served">
                    <span>United States</span>
                    <span>United Kingdom</span>
                    <span>United Arab Emirates</span>
                    <span>Qatar</span>
                </div>
            </div>
        </div>
    </section>

    <section class="landing-section">
        <div class="landing-shell">
            <div class="landing-section__heading">
                <div class="landing-kicker">Keep exploring</div>
                <h2>Related guides</h2>
            </div>
            <div class="landing-related-grid">
                @foreach ($article['related'] as $item)
                    <a href="{{ $item['href'] }}" class="landing-related-card">
                        <span>{{ $item['category'] }}</span>
                        <strong>{{ $item['title'] }}</strong>
                    </a>
                @endforeach
                <a href="/blog" class="landing-related-card">
                    <span>All topics</span>
                    <strong>Browse every engineering insight →</strong>
                </a>
            </div>
        </div>
    </section>
</main>
@endsection
