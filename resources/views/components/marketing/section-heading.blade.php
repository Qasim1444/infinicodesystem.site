<div class="section-head{{ !empty($center) ? ' section-head--center' : '' }}">
    @if (!empty($eyebrow))
        <span class="eyebrow">{{ $eyebrow }}</span>
    @endif
    <h2 class="h2 balance">{{ $title ?? '' }}</h2>
    @if (!empty($lead) || !empty($slot))
        <p class="lead">{{ $lead ?? $slot }}</p>
    @endif
</div>
