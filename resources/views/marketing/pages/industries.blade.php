@extends('layouts.marketing', [
    'title' => 'Industries | Infinicode System',
    'description' => 'Explore digital product and software solutions shaped around the needs of your industry.',
])

@section('content')
    <section class="industry-index-hero">
        <div class="container">
            <p class="industry-eyebrow">Industry solutions</p>
            <h1>Software shaped around the way your industry works.</h1>
            <p>From financial operations to property management, we build digital tools around the workflows and people that keep your business moving.</p>
        </div>
    </section>
    <section class="industry-index-section">
        <div class="container">
            <div class="industry-card-grid">
                @foreach ($industries as $industry)
                    <a class="industry-card" href="{{ route('industry-detail', $industry['slug']) }}">
                        <span class="industry-card__eyebrow">Industry solution</span>
                        <h2>{{ $industry['title'] }}</h2>
                        <p>{{ $industry['summary'] }}</p>
                        <span class="industry-card__link">Explore solution <span aria-hidden="true">→</span></span>
                    </a>
                @endforeach
            </div>
        </div>
    </section>
    <section class="industry-index-cta">
        <div class="container">
            <div><p class="industry-eyebrow">Have a specific workflow in mind?</p><h2>Let’s shape the right solution for your team.</h2></div>
            <a class="reference-button" href="{{ route('consultation') }}">Talk with our team <span aria-hidden="true">→</span></a>
        </div>
    </section>
@endsection
