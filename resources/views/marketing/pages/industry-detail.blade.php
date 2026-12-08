@extends('layouts.marketing', [
    'title' => $industry['title'].' | Infinicode System',
    'description' => $industry['summary'],
])

@section('content')
    <section class="industry-detail-hero">
        <div class="container industry-detail-hero__grid">
            <div>
                <nav class="industry-breadcrumbs" aria-label="Breadcrumb">
                    <a href="{{ route('home') }}">Home</a><span aria-hidden="true">/</span>
                    <a href="{{ route('industries') }}">Industries</a><span aria-hidden="true">/</span>
                    <span aria-current="page">{{ $industry['title'] }}</span>
                </nav>
                <p class="industry-eyebrow">Industry solutions</p>
                <h1>{{ $industry['title'] }}</h1>
                <p class="industry-detail-hero__summary">{{ $industry['summary'] }}</p>
                <div class="industry-detail-actions">
                    <a class="reference-button" href="{{ route('consultation', ['topic' => $industry['title']]) }}">Discuss your project <span aria-hidden="true">→</span></a>
                    <a class="reference-button reference-button--outline" href="{{ route('work') }}">Explore our work</a>
                </div>
            </div>
            <aside class="industry-detail-highlight">
                <span>Built around your operation</span>
                <strong>Clear workflows.<br>Connected systems.<br>Useful outcomes.</strong>
                <p>We work with your team to identify the right first release and a practical path to deliver it.</p>
            </aside>
        </div>
    </section>
    <section class="industry-capabilities-section">
        <div class="container">
            <div class="industry-section-heading">
                <p class="industry-eyebrow">Where we can help</p>
                <h2>Technology that supports the work behind your business.</h2>
            </div>
            <div class="industry-capability-grid">
                @foreach ($industry['capabilities'] as $index => $capability)
                    <article class="industry-capability-card">
                        <span class="industry-capability-card__number">0{{ $index + 1 }}</span>
                        <h3>{{ $capability['title'] }}</h3>
                        <p>{{ $capability['text'] }}</p>
                    </article>
                @endforeach
            </div>
        </div>
    </section>
    <section class="industry-next-section">
        <div class="container industry-next-section__inner">
            <div><p class="industry-eyebrow">A practical next step</p><h2>Start with the workflow you want to improve.</h2><p>Tell us what your team needs to connect, simplify, or build. We’ll help you map a focused first step.</p></div>
            <a class="reference-button" href="{{ route('consultation', ['topic' => $industry['title']]) }}">Book a discovery call <span aria-hidden="true">→</span></a>
        </div>
    </section>
    <section class="industry-related-section">
        <div class="container">
            <div class="industry-section-heading industry-section-heading--split">
                <div><p class="industry-eyebrow">Explore more</p><h2>Other industries we support</h2></div>
                <a class="industry-card__link" href="{{ route('industries') }}">All industries <span aria-hidden="true">→</span></a>
            </div>
            <div class="industry-related-grid">
                @foreach (collect($allIndustries ?? \App\Support\SiteData::industries())->where('slug', '!=', $industry['slug'])->take(3) as $relatedIndustry)
                    <a href="{{ route('industry-detail', $relatedIndustry['slug']) }}"><strong>{{ $relatedIndustry['title'] }}</strong><span>{{ $relatedIndustry['summary'] }}</span></a>
                @endforeach
            </div>
        </div>
    </section>
@endsection
