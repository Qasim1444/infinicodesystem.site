@extends('layouts.marketing', [
    'title' => 'Custom Web, Mobile and AI Software Development | Infinicode System',
    'description' => 'Infinicode System builds custom web, mobile, Laravel, SaaS and AI software for growing businesses.',
])

@section('content')
<section class="page-hero">
    <div class="container">
        <p class="section-eyebrow">Software engineering partner</p>
        <h1 class="display">Digital products that move your business forward.</h1>
        <p class="lead">We design, build and improve custom web, mobile and AI software around the workflows your team depends on.</p>
        <div class="hero-actions">
            <a class="btn btn--primary btn--lg" href="{{ route('contact') }}">Start a conversation</a>
            <a class="btn btn--ghost btn--lg" href="{{ route('work') }}">View our work</a>
        </div>
    </div>
</section>

<section class="section">
    <div class="container">
        <div class="section-heading"><span class="section-eyebrow">What we do</span><h2>Build the software your business actually needs.</h2></div>
        <div class="grid-3">
            @foreach ($homeServices as $service)
                <article class="card">
                    <h3>{{ $service['title'] }}</h3>
                    <p>{{ $service['short'] }}</p>
                    <a class="link-arrow" href="{{ route('service-detail', $service['slug']) }}">Explore service →</a>
                </article>
            @endforeach
        </div>
    </div>
</section>

<section class="section section--flush-top">
    <div class="container">
        <div class="section-heading"><span class="section-eyebrow">Latest insights</span><h2>Practical guidance from our engineers.</h2></div>
        <div class="grid-3">
            @foreach ($recentPosts as $post)
                <article class="card">
                    <p class="section-eyebrow">{{ $post['category'] }}</p>
                    <h3><a href="{{ route('blog-post', $post['slug']) }}">{{ $post['title'] }}</a></h3>
                    <p>{{ $post['excerpt'] }}</p>
                </article>
            @endforeach
        </div>
    </div>
</section>
@endsection
