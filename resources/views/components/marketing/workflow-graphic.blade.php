<div class="workflow-graphic" role="img" aria-label="{{ $title }}">
    <div class="workflow-graphic__top">
        <span class="workflow-graphic__orb" aria-hidden="true"></span>
        <span class="workflow-graphic__caption">THE DELIVERY MAP</span>
        <span class="workflow-graphic__menu" aria-hidden="true">•••</span>
    </div>
    <h2 class="workflow-graphic__title">{{ $title }}</h2>
    <div class="workflow-graphic__steps">
        @foreach ($steps as $index => $step)
            <div class="workflow-graphic__step">
                <span class="workflow-graphic__number">0{{ $index + 1 }}</span>
                <strong>{{ $step }}</strong>
                <span class="workflow-graphic__check" aria-hidden="true">✓</span>
            </div>
        @endforeach
    </div>
    <div class="workflow-graphic__footer">
        <span class="workflow-graphic__pulse" aria-hidden="true"></span>
        {{ $footer ?? 'Clear decisions. Measurable progress.' }}
    </div>
</div>
