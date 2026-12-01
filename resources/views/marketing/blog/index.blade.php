@extends('layouts.marketing', [
    'title' => 'Software Engineering Insights | Infinicode System',
    'description' => 'Practical guides on Laravel, mobile apps, CRM, POS, AI, SaaS, APIs and custom software delivery.',
])

@section('content')
<section class="page-hero page-hero--compact"><div class="container"><p class="section-eyebrow">Insights</p><h1 class="display">Useful ideas for building better software.</h1><p class="lead">Practical guidance from our engineering and delivery work.</p></div></section>
<section class="section section--flush-top"><div class="container"><div class="grid-3">
    @foreach ($posts as $post)
        <article class="card"><p class="section-eyebrow">{{ $post['category'] }}</p><h2 class="h3"><a href="{{ route('blog-post', $post['slug']) }}">{{ $post['title'] }}</a></h2><p>{{ $post['excerpt'] }}</p><a class="link-arrow" href="{{ route('blog-post', $post['slug']) }}">Read article →</a></article>
    @endforeach
</div></div></section>
@endsection
