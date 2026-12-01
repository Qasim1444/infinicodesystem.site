@extends('layouts.marketing', ['title' => $post['metaTitle'], 'description' => $post['metaDescription']])

@section('content')
<article class="section"><div class="container container--narrow">
    <p class="section-eyebrow">{{ $post['category'] }} · {{ $post['readTime'] }}</p>
    <h1 class="display">{{ $post['title'] }}</h1>
    <p class="lead">{{ $post['intro'] }}</p>
    @foreach ($post['sections'] as $section)
        <section class="section section--flush-top"><h2>{{ $section['heading'] }}</h2><p>{{ $section['body'] }}</p></section>
    @endforeach
    <a class="btn btn--primary" href="{{ route('contact') }}">Discuss your project</a>
</div></article>
@endsection
