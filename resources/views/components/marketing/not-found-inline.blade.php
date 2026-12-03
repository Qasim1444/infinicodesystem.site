<section class="detail-missing">
    <div class="container container--narrow">
        <div class="detail-missing__inner" data-reveal>
            <span class="icon-tile">@include('components.marketing.app-icon', ['name' => 'search'])</span>
            <h1 class="h2 balance">{{ $title ?? 'We couldn’t find that page' }}</h1>
            <p class="detail-missing__text">{{ $text ?? 'It may have moved or never existed. Use the link below to get back on track.' }}</p>
            <div class="btn-group detail-missing__actions">
                <a href="{{ $backTo ?? '/' }}" class="btn btn--primary">
                    @include('components.marketing.app-icon', ['name' => 'arrow-left', 'size' => 18]) {{ $backLabel ?? 'Go back' }}
                </a>
                <a href="/contact" class="btn btn--ghost">Contact Us</a>
            </div>
        </div>
    </div>
</section>
