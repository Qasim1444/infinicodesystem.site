@php
    $canonical = 'https://infinicodesystem.site/services/'.$page['slug'];
    $schema = [
        '@context' => 'https://schema.org',
        '@type' => 'Service',
        'name' => $page['title'],
        'description' => $page['metaDescription'],
        'url' => $canonical,
        'provider' => [
            '@type' => 'Organization',
            'name' => 'Infinicode System',
            'url' => 'https://infinicodesystem.site',
        ],
        'areaServed' => ['United States', 'United Kingdom', 'United Arab Emirates', 'Qatar'],
    ];
@endphp
@extends('layouts.marketing', [
    'title' => $page['metaTitle'],
    'description' => $page['metaDescription'],
    'canonical' => $canonical,
    'ogTitle' => $page['title'],
    'ogDescription' => $page['metaDescription'],
    'ogType' => 'website',
])
@section('head')
    <meta property="og:url" content="{{ $canonical }}">
    <meta name="twitter:card" content="summary_large_image">
    <script type="application/ld+json">{!! json_encode($schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) !!}</script>
@endsection
@section('content')
<main class="landing-page">
    <header class="landing-hero landing-service-hero">
        <div class="landing-shell landing-hero__grid">
            <div>
                <nav class="landing-breadcrumbs" aria-label="Breadcrumb">
                    <a href="/">Home</a><span aria-hidden="true">/</span>
                    <a href="/services">Services</a><span aria-hidden="true">/</span>
                    <span aria-current="page">{{ $page['shortTitle'] }}</span>
                </nav>
                <div class="landing-kicker">{{ $page['keyword'] }}</div>
                <h1>{{ $page['title'] }}</h1>
                <p class="landing-hero__copy">{{ $page['metaDescription'] }}</p>
                <div class="landing-hero__actions">
                    <a class="landing-button" href="/consultation">Plan your project <span aria-hidden="true">→</span></a>
                    <a class="landing-button landing-button--outline" href="/work">Explore our work</a>
                </div>
                <div class="landing-region-note" aria-label="Markets served">
                    <span>USA</span><span>UK</span><span>UAE</span><span>Qatar</span>
                </div>
            </div>
            @include('components.marketing.workflow-graphic', [
                'title' => $page['visualTitle'],
                'steps' => $page['visualSteps'],
                'footer' => $page['visualFooter'],
            ])
        </div>
    </header>
    <section class="landing-section landing-section--white">
        <div class="landing-shell landing-lead-grid">
            <div class="landing-lead">
                <div class="landing-kicker">Designed around your operation</div>
                <h2>{{ $page['leadTitle'] }}</h2>
                <p>{{ $page['intro'] }}</p>
            </div>
            <div class="landing-takeaways">
                @foreach ($page['outcomes'] as $index => $item)
                    <article class="landing-takeaway">
                        <span class="landing-takeaway__mark" aria-hidden="true">{{ $index + 1 }}</span>
                        <div><strong>{{ $item['title'] }}</strong><p>{{ $item['text'] }}</p></div>
                    </article>
                @endforeach
            </div>
        </div>
    </section>
    <section class="landing-section">
        <div class="landing-shell">
            <div class="landing-section__heading">
                <div class="landing-kicker">What we build</div>
                <h2>{{ $page['capabilitiesTitle'] }}</h2>
                <p>{{ $page['capabilitiesIntro'] }}</p>
            </div>
            <div class="landing-service-grid">
                @foreach ($page['capabilities'] as $index => $item)
                    <article class="landing-card landing-service-card">
                        <span class="landing-card__index">0{{ $index + 1 }}</span>
                        <h3>{{ $item['title'] }}</h3><p>{{ $item['text'] }}</p>
                    </article>
                @endforeach
            </div>
        </div>
    </section>
    <section class="landing-section landing-section--white">
        <div class="landing-shell">
            <div class="landing-section__heading">
                <div class="landing-kicker">A clear delivery path</div><h2>{{ $page['processTitle'] }}</h2>
            </div>
            <div class="landing-process-grid">
                @foreach ($page['process'] as $index => $item)
                    <article class="landing-card">
                        <span class="landing-card__index">0{{ $index + 1 }}</span>
                        <h3>{{ $item['title'] }}</h3><p>{{ $item['text'] }}</p>
                    </article>
                @endforeach
            </div>
        </div>
    </section>
    <section class="landing-section">
        <div class="landing-shell landing-lead-grid">
            <div class="landing-section__heading">
                <div class="landing-kicker">Built for real teams</div>
                <h2>{{ $page['fitTitle'] }}</h2><p>{{ $page['fitIntro'] }}</p>
            </div>
            <div class="landing-faqs">
                @foreach ($page['faqs'] as $faq)
                    <article class="landing-faq"><h3>{{ $faq['question'] }}</h3><p>{{ $faq['answer'] }}</p></article>
                @endforeach
            </div>
        </div>
    </section>
    <section class="landing-section landing-section--white">
        <div class="landing-shell">
            <div class="landing-cta">
                <div class="landing-kicker">Serving teams across four markets</div>
                <h2>{{ $page['ctaTitle'] }}</h2><p>{{ $page['ctaText'] }}</p>
                <a class="landing-button" href="/consultation">Talk through your workflow <span aria-hidden="true">→</span></a>
            </div>
        </div>
    </section>
</main>
@endsection
