@extends('layouts.marketing', [
    'title' => 'Contact Infinicode System',
    'description' => 'Tell Infinicode System about your software, mobile, Laravel or AI project.',
])

@section('content')
<section class="page-hero page-hero--compact"><div class="container"><p class="section-eyebrow">Contact</p><h1 class="display">Let’s build something great.</h1><p class="lead">Tell us about your project and we will get back to you within one business day.</p></div></section>
<section class="section section--flush-top"><div class="container container--narrow">
    @if (session('success'))<p class="card">{{ session('success') }}</p>@endif
    <form method="post" action="{{ route('contact.store') }}" class="card">
        @csrf
        <div class="field"><label for="name">Full name *</label><input id="name" name="name" class="input" value="{{ old('name') }}" required>@error('name')<small>{{ $message }}</small>@enderror</div>
        <div class="field"><label for="email">Email *</label><input id="email" type="email" name="email" class="input" value="{{ old('email') }}" required>@error('email')<small>{{ $message }}</small>@enderror</div>
        <div class="field"><label for="subject">What can we help with?</label><select id="subject" name="subject" class="select"><option value="">Select an option</option>@foreach ($services as $service)<option value="{{ $service['title'] }}" @selected(old('subject') === $service['title'])>{{ $service['title'] }}</option>@endforeach</select></div>
        <div class="field"><label for="message">Message *</label><textarea id="message" name="message" class="textarea" rows="7" required>{{ old('message') }}</textarea>@error('message')<small>{{ $message }}</small>@enderror</div>
        <input name="website" class="contact-form__hp" tabindex="-1" autocomplete="off" aria-hidden="true">
        <button type="submit" class="btn btn--primary btn--lg">Send message</button>
    </form>
</div></section>
@endsection
