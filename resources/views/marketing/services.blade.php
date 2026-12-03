@extends('layouts.marketing', [
    'title' => 'Software Development Services | Infinicode System',
    'description' => 'Custom Laravel, web, mobile, AI, SaaS, API and software development services for growing businesses.',
])

@section('content')
<section class="page-hero page-hero--compact"><div class="container"><p class="section-eyebrow">Our services</p><h1 class="display">Engineering that fits the way your business works.</h1><p class="lead">From a focused first release to a complex business platform, we help you make the next technical decision clear.</p></div></section>
<section class="section section--flush-top"><div class="container"><div class="grid-3">
    @foreach ($services as $service)
        <article class="card"><h2 class="h3">{{ $service['title'] }}</h2><p>{{ $service['short'] }}</p><p>{{ $service['solution'] }}</p><a class="link-arrow" href="{{ route('service-detail', $service['slug']) }}">Learn more →</a></article>
    @endforeach
</div></div></section>
@endsection
