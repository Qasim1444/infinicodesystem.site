@php
    $logoVariant = $variant ?? 'light';
    $displayText = $showText ?? true;
@endphp
<a href="{{ route('home') }}" class="logo logo--{{ $logoVariant }}" aria-label="Infinicode IT Solutions — home">
    <img
        class="logo__img"
        src="/storage/images/infinicode-logo.webp"
        alt="Infinicode System IT Solutions logo"
        width="38"
        height="38"
        loading="eager"
        decoding="async"
    />
    @if ($displayText)
        <span class="logo__text">
            <span class="logo__name">INFINICODE</span>
            <span class="logo__sub">SYSTEM · IT SOLUTIONS</span>
        </span>
    @endif
</a>
