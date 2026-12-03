@php
    $siteData = \App\Support\SiteData::site();
    $contact = $siteData['contact'];
@endphp
@extends('layouts.marketing', [
    'title' => 'Contact | Infinicode System',
    'description' => 'Tell Infinicode System about your project. We will reply within one business day.',
])

@section('content')
<div class="contact-page">
    <section class="page-hero page-hero--compact">
        <div class="bg-grid" aria-hidden="true"></div>
        <div class="container">
            <nav class="breadcrumbs" aria-label="Breadcrumb" data-reveal>
                <a href="{{ route('home') }}">Home</a><span class="sep">/</span><span aria-current="page">Contact</span>
            </nav>
            <div class="page-hero__inner">
                <h1 class="display" data-reveal="60">Let’s build something <span class="text-accent">great</span></h1>
                <p class="lead" data-reveal="120">Tell us about your project or the course you’re interested in. We’ll get back to you within one business day — no pushy sales, just a clear next step.</p>
            </div>
        </div>
    </section>

    <section class="section section--flush-top">
        <div class="container">
            <div class="contact-grid">
                <div id="start" class="contact-form card" data-reveal>
                    <div id="enroll" class="contact-form__anchor" aria-hidden="true"></div>
                    <h2 class="h3 contact-form__title">Send us a message</h2>
                    <p class="contact-form__sub">Fields marked <span class="req">*</span> are required.</p>
                    @if (session('success'))
                        <p class="contact-form__success" role="status">{{ session('success') }}</p>
                    @endif
                    <form method="post" action="{{ route('contact.store') }}" data-contact-form data-success-message="Thanks — your message is on its way. We’ll reply within one business day.">
                        @csrf
                        <input type="hidden" name="source" value="website-contact-form">
                        <input type="hidden" name="event_id" value="">
                        <input type="hidden" name="event_source_url" value="">
                        <input type="hidden" name="marketing_consent" value="0">

                        <div class="contact-form__row">
                            <div class="field">
                                <label for="contact-name">Full name <span class="req">*</span></label>
                                <input id="contact-name" name="name" value="{{ old('name') }}" type="text" class="input @error('name') is-error @enderror" autocomplete="name" required>
                                <span class="field-error" data-form-error="name" @if (!$errors->has('name')) hidden @endif>{{ $errors->first('name') }}</span>
                            </div>
                            <div class="field">
                                <label for="contact-email">Email <span class="req">*</span></label>
                                <input id="contact-email" name="email" value="{{ old('email') }}" type="email" class="input @error('email') is-error @enderror" autocomplete="email" required>
                                <span class="field-error" data-form-error="email" @if (!$errors->has('email')) hidden @endif>{{ $errors->first('email') }}</span>
                            </div>
                        </div>

                        <div class="contact-form__row">
                            <div class="field">
                                <label for="contact-phone">Phone <span class="opt">(optional)</span></label>
                                <input id="contact-phone" name="phone" value="{{ old('phone') }}" type="tel" class="input" autocomplete="tel">
                            </div>
                            <div class="field">
                                <label for="contact-company">Company <span class="opt">(optional)</span></label>
                                <input id="contact-company" name="company" value="{{ old('company') }}" type="text" class="input" autocomplete="organization">
                            </div>
                        </div>

                        <div class="field">
                            <label for="contact-service">What can we help with? <span class="req">*</span></label>
                            <select id="contact-service" name="subject" class="select @error('subject') is-error @enderror" required>
                                <option value="" disabled @selected(old('subject') === null)>Select an option…</option>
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

                        <div class="field">
                            <label for="contact-message">Message <span class="req">*</span></label>
                            <textarea id="contact-message" name="message" class="textarea @error('message') is-error @enderror" placeholder="A few lines about your project, goals or timeline…" required>{{ old('message') }}</textarea>
                            <span class="field-error" data-form-error="message" @if (!$errors->has('message')) hidden @endif>{{ $errors->first('message') }}</span>
                        </div>

                        <input name="website" class="contact-form__hp" tabindex="-1" autocomplete="off" aria-hidden="true">
                        <p class="contact-form__success" data-form-status role="status" aria-live="polite" hidden></p>
                        <button type="submit" class="btn btn--primary btn--lg btn--block">Send Message</button>
                    </form>
                </div>

                <aside class="contact-info" data-reveal="80">
                    <div class="contact-info__block card">
                        <h2 class="h3">Contact details</h2>
                        <ul class="contact-info__list">
                            <li>
                                <span class="icon-tile icon-tile--sm" aria-hidden="true">✉</span>
                                <div><span class="contact-info__label">Email</span><a href="mailto:{{ $contact['email'] }}">{{ $contact['email'] }}</a></div>
                            </li>
                            <li>
                                <span class="icon-tile icon-tile--sm" aria-hidden="true">☎</span>
                                <div><span class="contact-info__label">Phone</span><a href="tel:{{ $contact['phoneHref'] }}">{{ $contact['phone'] }}</a></div>
                            </li>
                            <li>
                                <span class="icon-tile icon-tile--sm" aria-hidden="true">⌖</span>
                                <div><span class="contact-info__label">Office</span><span class="contact-info__text">{{ $contact['address']['city'] }}</span></div>
                            </li>
                        </ul>
                        <a href="https://wa.me/{{ $contact['whatsapp'] }}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost btn--block contact-info__wa">Chat on WhatsApp</a>
                    </div>

                    <div class="contact-info__block card">
                        <h3 class="contact-info__hours-title">Business hours</h3>
                        <ul class="contact-info__hours">
                            @foreach ($contact['hours'] as $hours)
                                <li><span>{{ $hours['days'] }}</span><span @class(['contact-info__closed' => $hours['time'] === 'Closed'])>{{ $hours['time'] }}</span></li>
                            @endforeach
                        </ul>
                    </div>

                    <div class="contact-info__map card">
                        <iframe src="https://www.google.com/maps?q=Vehari,Punjab,Pakistan&z=12&output=embed" title="CodeWire Solutions location — Vehari, Pakistan" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
                    </div>
                </aside>
            </div>
        </div>
    </section>
</div>
@endsection
