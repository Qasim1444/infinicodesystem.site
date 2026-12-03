@php
    $siteData = \App\Support\SiteData::site();
    $contact = $siteData['contact'];
    $steps = [
        ['title' => 'Tell us about it', 'text' => 'Share your goals, timeline and any constraints using the form.'],
        ['title' => 'We reply within a business day', 'text' => 'With initial thoughts and a proposed time to talk.'],
        ['title' => 'A free call', 'text' => 'No cost and no obligation — just an honest conversation about your project.'],
        ['title' => 'A clear next step', 'text' => 'We follow up with scope, approach and a transparent estimate.'],
    ];
    $timeSlots = ['Morning (9:00 AM – 12:00 PM)', 'Afternoon (12:00 PM – 3:00 PM)', 'Late afternoon (3:00 PM – 6:00 PM)'];
    $methods = ['Email', 'Phone call', 'WhatsApp', 'Video call'];
@endphp
@extends('layouts.marketing', [
    'title' => 'Book a Free Consultation | Infinicode System',
    'description' => 'Tell us what you are trying to build or learn. Arrange a free, no-obligation consultation with Infinicode System.',
])

@section('content')
<div class="consult-page">
    <section class="page-hero page-hero--compact">
        <div class="bg-grid" aria-hidden="true"></div>
        <div class="bg-glow consult-glow" aria-hidden="true"></div>
        <div class="container">
            <nav class="breadcrumbs" aria-label="Breadcrumb" data-reveal>
                <a href="{{ route('home') }}">Home</a><span class="sep">/</span><span aria-current="page">Book a Consultation</span>
            </nav>
            <div class="page-hero__inner">
                <span class="badge badge--dot" data-reveal>Free · No obligation</span>
                <h1 class="display consult-title" data-reveal="60">Book a free <span class="text-accent">consultation</span></h1>
                <p class="lead" data-reveal="120">Tell us what you’re trying to build or learn. We’ll get back to you within one business day to arrange a call — no cost, no pressure, just a clear next step.</p>
            </div>
        </div>
    </section>

    <section class="section section--flush-top">
        <div class="container">
            <div class="consult-grid">
                <aside class="consult-side" data-reveal>
                    <h2 class="consult-side__title">What to expect</h2>
                    <ol class="consult-steps">
                        @foreach ($steps as $step)
                            <li class="consult-step">
                                <span class="consult-step__no">{{ $loop->iteration }}</span>
                                <div><h3 class="consult-step__title">{{ $step['title'] }}</h3><p class="consult-step__text">{{ $step['text'] }}</p></div>
                            </li>
                        @endforeach
                    </ol>

                    <div class="consult-hours card">
                        <h3 class="consult-hours__title">When we’re available</h3>
                        <ul class="consult-hours__list">
                            @foreach ($contact['hours'] as $hours)
                                <li><span>{{ $hours['days'] }}</span><span @class(['is-closed' => $hours['time'] === 'Closed'])>{{ $hours['time'] }}</span></li>
                            @endforeach
                        </ul>
                        <p class="consult-hours__note">Times are Pakistan Standard Time (PKT). We’ll confirm the exact slot by email.</p>
                    </div>

                    <div class="consult-alt">
                        <span>Prefer to talk now?</span>
                        <a href="https://wa.me/{{ $contact['whatsapp'] }}" target="_blank" rel="noopener noreferrer" class="consult-alt__link">WhatsApp</a>
                        <a href="mailto:{{ $contact['email'] }}" class="consult-alt__link">Email</a>
                    </div>
                </aside>

                <div id="book" class="consult-form card" data-reveal="80">
                    <div class="consult-form__anchor" aria-hidden="true"></div>
                    <h2 class="h3 consult-form__title">Request your consultation</h2>
                    <p class="consult-form__sub">Fields marked <span class="req">*</span> are required.</p>
                    @if (session('success'))
                        <p class="consult-form__success" role="status">{{ session('success') }}</p>
                    @endif
                    <form method="post" action="{{ route('contact.store') }}" data-contact-form data-consultation="true" data-success-message="Thanks — your request is in. We’ll email you within one business day to confirm a time.">
                        @csrf
                        <input type="hidden" name="source" value="website-consultation-form">
                        <input type="hidden" name="event_id" value="">
                        <input type="hidden" name="event_source_url" value="">
                        <input type="hidden" name="marketing_consent" value="0">

                        <div class="consult-form__row">
                            <div class="field">
                                <label for="consult-name">Full name <span class="req">*</span></label>
                                <input id="consult-name" name="name" value="{{ old('name') }}" type="text" class="input @error('name') is-error @enderror" autocomplete="name" required>
                                <span class="field-error" data-form-error="name" @if (!$errors->has('name')) hidden @endif>{{ $errors->first('name') }}</span>
                            </div>
                            <div class="field">
                                <label for="consult-email">Email <span class="req">*</span></label>
                                <input id="consult-email" name="email" value="{{ old('email') }}" type="email" class="input @error('email') is-error @enderror" autocomplete="email" required>
                                <span class="field-error" data-form-error="email" @if (!$errors->has('email')) hidden @endif>{{ $errors->first('email') }}</span>
                            </div>
                        </div>

                        <div class="consult-form__row">
                            <div class="field">
                                <label for="consult-phone">Phone / WhatsApp <span class="opt">(optional)</span></label>
                                <input id="consult-phone" name="phone" value="{{ old('phone') }}" type="tel" class="input" autocomplete="tel">
                            </div>
                            <div class="field">
                                <label for="consult-company">Company <span class="opt">(optional)</span></label>
                                <input id="consult-company" name="company" value="{{ old('company') }}" type="text" class="input" autocomplete="organization">
                            </div>
                        </div>

                        <div class="field">
                            <label for="consult-topic">What would you like to discuss? <span class="req">*</span></label>
                            <select id="consult-topic" name="subject" class="select @error('subject') is-error @enderror" required>
                                <option value="" disabled @selected(old('subject') === null)>Select a topic…</option>
                                <optgroup label="Services">
                                    @foreach ($services as $service)
                                        <option value="{{ $service['title'] }}" @selected(old('subject') === $service['title'])>{{ $service['title'] }}</option>
                                    @endforeach
                                </optgroup>
                                <optgroup label="Academy">
                                    <option value="CodeWire Academy — Enrollment" @selected(old('subject') === 'CodeWire Academy — Enrollment')>CodeWire Academy — Enrollment</option>
                                </optgroup>
                                <option value="General enquiry" @selected(old('subject') === 'General enquiry')>General enquiry</option>
                            </select>
                            <span class="field-error" data-form-error="subject" @if (!$errors->has('subject')) hidden @endif>{{ $errors->first('subject') }}</span>
                        </div>

                        <div class="consult-form__row">
                            <div class="field">
                                <label for="consult-date">Preferred date <span class="opt">(optional)</span></label>
                                <input id="consult-date" name="preferred_date" value="{{ old('preferred_date') }}" type="date" class="input" min="{{ now()->toDateString() }}">
                            </div>
                            <div class="field">
                                <label for="consult-time">Preferred time <span class="opt">(optional)</span></label>
                                <select id="consult-time" name="preferred_time" class="select">
                                    <option value="">No preference</option>
                                    @foreach ($timeSlots as $timeSlot)
                                        <option value="{{ $timeSlot }}" @selected(old('preferred_time') === $timeSlot)>{{ $timeSlot }}</option>
                                    @endforeach
                                </select>
                            </div>
                        </div>

                        <div class="field">
                            <label for="consult-method">Preferred contact method</label>
                            <select id="consult-method" name="contact_method" class="select">
                                @foreach ($methods as $method)
                                    <option value="{{ $method }}" @selected(old('contact_method', 'Email') === $method)>{{ $method }}</option>
                                @endforeach
                            </select>
                        </div>

                        <div class="field">
                            <label for="consult-message">Tell us a bit more <span class="req">*</span></label>
                            <textarea id="consult-message" name="message" class="textarea @error('message') is-error @enderror" placeholder="Your goals, timeline, budget range or anything else that helps us prepare…" required>{{ old('message') }}</textarea>
                            <span class="field-error" data-form-error="message" @if (!$errors->has('message')) hidden @endif>{{ $errors->first('message') }}</span>
                        </div>

                        <input name="website" class="consult-form__hp" tabindex="-1" autocomplete="off" aria-hidden="true">
                        <p class="consult-form__success" data-form-status role="status" aria-live="polite" hidden></p>
                        <button type="submit" class="btn btn--primary btn--lg btn--block">Request My Consultation</button>
                        <p class="consult-form__reassure">We’ll only use your details to arrange this consultation.</p>
                    </form>
                </div>
            </div>
        </div>
    </section>
</div>
@endsection
