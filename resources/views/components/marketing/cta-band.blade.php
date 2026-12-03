@php
    $locale = session('locale', 'en');
    $eyebrowText = $locale === 'ar'
        ? ($eyebrowAr ?? $eyebrow ?? "Let's build together")
        : ($eyebrow ?? "Let's build together");
    $titleText = $locale === 'ar'
        ? ($titleAr ?? $title ?? 'Have a project in mind? Let’s make it real.')
        : ($title ?? 'Have a project in mind? Let’s make it real.');
    $textContent = $text ?? null;
    $textText = $locale === 'ar' ? ($textAr ?? $textContent) : $textContent;
    $primaryText = $locale === 'ar'
        ? ($primaryLabelAr ?? $primaryLabel ?? 'Start a Project')
        : ($primaryLabel ?? 'Start a Project');
    $secondaryText = $locale === 'ar'
        ? ($secondaryLabelAr ?? $secondaryLabel ?? 'View Our Work')
        : ($secondaryLabel ?? 'View Our Work');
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
