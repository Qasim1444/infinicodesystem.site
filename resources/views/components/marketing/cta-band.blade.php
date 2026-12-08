@php
    $eyebrowText = $eyebrow ?? "Let's build together";
    $titleText = $title ?? 'Have a project in mind? Let’s make it real.';
    $textContent = $text ?? null;
    $textText = $textContent;
    $primaryText = $primaryLabel ?? 'Start a Project';
    $secondaryText = $secondaryLabel ?? 'View Our Work';
@endphp
<section class="cta-band{{ !empty($flush) ? ' cta-band--flush' : '' }}">
    <div class="container">
        <div class="cta-band__inner section--dark" data-reveal>
            @if (!empty($eyebrow ?? "Let's build together"))
                <p class="eyebrow eyebrow--center">{{ $eyebrowText }}</p>
            @endif
            <h2 class="cta-band__title balance">{{ $titleText }}</h2>
            @if (!empty($text ?? null))
                <p class="cta-band__text balance">{{ $textText }}</p>
            @endif
            <div class="btn-group cta-band__actions">
                <a href="{{ $primaryTo ?? '/contact' }}" class="btn btn--primary btn--lg">{{ $primaryText }} @include('components.marketing.app-icon', ['name' => 'arrow-right'])</a>
                @if (!empty($secondaryLabel ?? 'View Our Work'))
                    <a href="{{ $secondaryTo ?? '/work' }}" class="btn btn--ghost btn--lg">{{ $secondaryText }}</a>
                @endif
            </div>
        </div>
    </div>
</section>
