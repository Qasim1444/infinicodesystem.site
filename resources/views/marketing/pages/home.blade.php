@extends('layouts.marketing', [
    'title' => 'Custom Software, AI and Automation | Infinicode System',
    'description' => 'Build reliable digital products with Infinicode System. We design and develop custom software, web and mobile apps, and practical AI automation.',
])

@section('content')
<div class="reference-home">
    <section class="reference-hero">
        <div class="container reference-hero__grid">
            <div class="reference-hero__copy">
                <span class="reference-kicker"><span aria-hidden="true">✦</span> Software · AI · Automation</span>
                <h1>Run your business on <span>better software.</span></h1>
                <p>Custom digital products and practical AI systems built to keep your business moving, your teams connected, and your next idea within reach.</p>
                <div class="reference-actions">
                    <a class="reference-button" href="{{ route('consultation') }}">Book a free discovery call <span aria-hidden="true">→</span></a>
                    <a class="reference-button reference-button--outline" href="{{ route('work') }}">Explore our work</a>
                </div>
                <div class="reference-proofline"><span class="reference-proofline__stars" aria-label="Five star client reviews">★★★★★</span><span>Product partners for teams around the world</span></div>
            </div>
            <div class="reference-hero__visual">
                <img src="{{ asset('storage/images/team-collaboration.webp') }}" alt="A software team working together around a laptop" fetchpriority="high">
                <div class="reference-hero__image-shade"></div>
                <div class="reference-dashboard" aria-label="Product delivery at a glance">
                    <div class="reference-dashboard__top"><span class="reference-dashboard__dot"></span><span class="reference-dashboard__dot"></span><span class="reference-dashboard__dot"></span><span>Product delivery</span></div>
                    <div class="reference-dashboard__body"><div class="reference-dashboard__icon">&lt;/&gt;</div><div><strong>Built for what’s next</strong><span>Web · Mobile · AI</span></div><span class="reference-dashboard__status">On track</span></div>
                    <div class="reference-dashboard__bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
                </div>
                <div class="reference-hero__glow" aria-hidden="true"></div>
            </div>
        </div>
    </section>

    <section class="reference-stats" aria-label="Infinicode System at a glance"><div class="container reference-stats__grid">@foreach ($stats as $stat)<div><strong>{{ $stat['value'] }}{{ $stat['suffix'] ?? '' }}</strong><span>{{ $stat['label'] }}</span></div>@endforeach</div></section>

    <section class="reference-services reference-section" id="services"><div class="container">
        <div class="reference-heading"><span class="reference-eyebrow">What we build</span><h2>Engineering the future with <span>AI &amp; custom software.</span></h2><p>From your first product idea to a platform serving thousands, one experienced team can take you all the way there.</p></div>
        <div class="reference-service-grid">@foreach ($homeServices as $service)<a class="reference-service-card" href="{{ route('service-detail', $service['slug']) }}"><span class="reference-service-card__icon">@include('components.marketing.app-icon', ['name' => $service['icon'] ?? 'code', 'size' => 25])</span><span class="reference-service-card__title">{{ $service['title'] }}</span><span class="reference-service-card__text">{{ $service['short'] ?? '' }}</span><span class="reference-arrow" aria-hidden="true">↗</span></a>@endforeach</div>
    </div></section>

    <section class="reference-tech reference-section"><div class="container"><div class="reference-heading reference-heading--center"><span class="reference-eyebrow">Tools for the job</span><h2>The right technology for <span>your product.</span></h2><p>We choose proven, maintainable tools around your goals, team, and long-term plans.</p></div><div class="reference-tech-grid">@foreach ($techCategories as $category)<article class="reference-tech-card"><div class="reference-tech-card__head"><span>@include('components.marketing.app-icon', ['name' => $category['icon'] ?? 'cpu', 'size' => 21])</span><h3>{{ $category['label'] }}</h3></div><div class="reference-tech-card__items">@foreach ($category['items'] as $technology)<span>{{ $technology }}</span>@endforeach</div></article>@endforeach</div></div></section>

    <section class="reference-projects reference-section" id="work"><div class="container"><div class="reference-heading reference-heading--split"><div><span class="reference-eyebrow">Selected work</span><h2>Success stories that prove <span>what’s possible.</span></h2><p>Digital products solving real problems for ambitious teams.</p></div><a class="reference-inline-link" href="{{ route('work') }}">View all projects <span aria-hidden="true">→</span></a></div><div class="reference-project-grid">@foreach (array_slice($featuredProjects, 0, 3) as $project)<a class="reference-project-card" href="{{ route('work-detail', $project['slug']) }}">@if (!empty($project['image']))<img src="{{ asset(ltrim($project['image'], '/')) }}" alt="{{ $project['name'] ?? $project['title'] ?? 'Project' }}" loading="lazy">@endif<span class="reference-project-card__body"><small>{{ $project['category'] ?? '' }}</small><strong>{{ $project['name'] ?? $project['title'] ?? '' }}</strong><span>{{ $project['summary'] ?? '' }}</span><b>View case study <span aria-hidden="true">↗</span></b></span></a>@endforeach</div></div></section>

    <section class="reference-why reference-section"><div class="container"><div class="reference-heading reference-heading--center"><span class="reference-eyebrow">Why Infinicode System</span><h2>A focused team. <span>A dependable partner.</span></h2><p>Clear communication and thoughtful engineering at every stage of the work.</p></div><div class="reference-why-grid">@foreach (array_slice($differentiators, 0, 4) as $item)<article><span class="reference-why-card__icon">@include('components.marketing.app-icon', ['name' => $item['icon'] ?? 'check', 'size' => 22])</span><h3>{{ $item['title'] }}</h3><p>{{ $item['text'] }}</p></article>@endforeach</div></div></section>

    <section class="reference-engagement reference-section"><div class="container"><div class="reference-heading reference-heading--center"><span class="reference-eyebrow">Flexible collaboration</span><h2>Work together in a way <span>that fits.</span></h2><p>Start with the scope and support that suit your goals. We can adapt as your product grows.</p></div><div class="reference-engagement-grid"><article><span>01</span><h3>Project delivery</h3><p>A clear scope, milestones, and a delivery plan built around a defined outcome.</p></article><article><span>02</span><h3>Dedicated team</h3><p>Extend your team with engineers who stay close to your product and priorities.</p></article><article><span>03</span><h3>Ongoing partnership</h3><p>Keep improving after launch with maintenance, support, and new features.</p></article></div></div></section>

    <section class="reference-industries reference-section"><div class="container reference-industries__grid"><div><span class="reference-eyebrow">Experience across industries</span><h2>Software shaped around <span>your world.</span></h2><p>We bring the same product focus to different markets, workflows, and customer needs.</p><a class="reference-inline-link" href="{{ route('contact') }}">Tell us about your business <span aria-hidden="true">→</span></a></div><div class="reference-industry-list">@foreach (collect($featuredProjects)->pluck('industry')->filter()->unique()->take(8) as $industry)<span><i aria-hidden="true">✦</i>{{ $industry }}</span>@endforeach</div></div></section>

    @if (!empty($clientTestimonials))<section class="reference-testimonials reference-section"><div class="container"><div class="reference-heading reference-heading--split"><div><span class="reference-eyebrow">Client voices</span><h2>Hear it from the <span>teams we build for.</span></h2></div><a class="reference-inline-link" href="{{ route('reviews') }}">More client stories <span aria-hidden="true">→</span></a></div><div class="reference-quote-grid">@foreach (array_slice($clientTestimonials, 0, 3) as $testimonial)<blockquote><span class="reference-quote-stars" aria-label="{{ $testimonial['rating'] ?? 5 }} out of 5 stars">★★★★★</span><p>“{{ $testimonial['quote'] }}”</p><footer><strong>{{ $testimonial['name'] }}</strong><span>{{ $testimonial['title'] }}@if (!empty($testimonial['company'])), {{ $testimonial['company'] }}@endif</span></footer></blockquote>@endforeach</div></div></section>@endif

    <section class="reference-discovery"><div class="container reference-discovery__inner"><div><span class="reference-eyebrow">Start with a conversation</span><h2>If your roadmap is moving slower than your ambition, let’s build it together.</h2><p>Book a free discovery call. Tell us what you’re building and we’ll talk through a practical next step.</p></div><a class="reference-button" href="{{ route('consultation') }}">Book your free call <span aria-hidden="true">→</span></a></div></section>

    @if (!empty($recentPosts))<section class="reference-insights reference-section"><div class="container"><div class="reference-heading reference-heading--split"><div><span class="reference-eyebrow">From the blog</span><h2>Insights that move <span>business forward.</span></h2><p>Practical ideas from our team on software, AI, and product delivery.</p></div><a class="reference-inline-link" href="{{ route('blog') }}">All insights <span aria-hidden="true">→</span></a></div><div class="reference-insight-grid">@foreach ($recentPosts as $post)<article><span class="reference-insight-card__category">{{ $post['category'] }}</span><h3><a href="{{ route('blog-post', $post['slug']) }}">{{ $post['title'] }}</a></h3><p>{{ $post['excerpt'] }}</p><a class="reference-inline-link" href="{{ route('blog-post', $post['slug']) }}">Read article <span aria-hidden="true">→</span></a></article>@endforeach</div></div></section>@endif

    @if (!empty($allFaqs))<section class="reference-faq reference-section"><div class="container reference-faq__grid"><div><span class="reference-eyebrow">Questions, answered</span><h2>What teams ask us <span>before a project.</span></h2><p>Have a different question? We’re happy to talk through your plans.</p><a class="reference-inline-link" href="{{ route('contact') }}">Talk with our team <span aria-hidden="true">→</span></a></div><div class="reference-faq-list">@foreach (array_slice($allFaqs, 0, 6) as $faq)<details><summary>{{ $faq['q'] }}<span aria-hidden="true">+</span></summary><p>{{ $faq['a'] }}</p></details>@endforeach</div></div></section>@endif
</div>
@endsection
