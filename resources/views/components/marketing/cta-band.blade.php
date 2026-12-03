<section class="cta-band{{ !empty($flush) ? ' cta-band--flush' : '' }}">
    <div class="container">
        <div class="cta-band__inner section--dark" data-reveal>
            @if (!empty($eyebrow ?? "Let's build together"))
                <p class="eyebrow eyebrow--center" data-locale-en="{{ $eyebrow ?? "Let's build together" }}" data-locale-ar="{{ $eyebrowAr ?? ($eyebrow ?? "Let's build together") }}">{{ $eyebrow ?? "Let's build together" }}</p>
            @endif
            <h2 class="cta-band__title balance" data-locale-en="{{ $title ?? 'Have a project in mind? Let’s make it real.' }}" data-locale-ar="{{ $titleAr ?? ($title ?? 'Have a project in mind? Let’s make it real.') }}">{{ $title ?? 'Have a project in mind? Let’s make it real.' }}</h2>
            @if (!empty($text ?? null))
                <p class="cta-band__text balance" data-locale-en="{{ $text }}" data-locale-ar="{{ $textAr ?? $text }}">{{ $text }}</p>
            @endif
            <div class="btn-group cta-band__actions">
                <a href="{{ $primaryTo ?? '/contact' }}" class="btn btn--primary btn--lg" data-locale-en="{{ $primaryLabel ?? 'Start a Project' }}" data-locale-ar="{{ $primaryLabelAr ?? ($primaryLabel ?? 'Start a Project') }}">{{ $primaryLabel ?? 'Start a Project' }} @include('components.marketing.app-icon', ['name' => 'arrow-right'])</a>
                @if (!empty($secondaryLabel ?? 'View Our Work'))
                    <a href="{{ $secondaryTo ?? '/work' }}" class="btn btn--ghost btn--lg" data-locale-en="{{ $secondaryLabel ?? 'View Our Work' }}" data-locale-ar="{{ $secondaryLabelAr ?? ($secondaryLabel ?? 'View Our Work') }}">{{ $secondaryLabel ?? 'View Our Work' }}</a>
                @endif
            </div>
        </div>
    </div>
</section>
