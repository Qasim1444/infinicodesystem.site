@php
    $site = \App\Support\SiteData::site();
    $seoTitle = $__env->yieldContent('title', $title ?? 'Infinicode System');
    $seoDescription = $__env->yieldContent('description', $description ?? $site['company']['description']);
    $seoCanonical = $__env->yieldContent('canonical', $canonical ?? url()->current());
    $seoOgTitle = $__env->yieldContent('ogTitle', $ogTitle ?? $seoTitle);
    $seoOgDescription = $__env->yieldContent('ogDescription', $ogDescription ?? $seoDescription);
    $seoOgType = $__env->yieldContent('ogType', $ogType ?? 'website');
    $seoTwitterCard = $__env->yieldContent('twitterCard', $twitterCard ?? 'summary_large_image');
@endphp
<!doctype html>
<html lang="en" dir="ltr">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <link rel="icon" type="image/webp" href="{{ asset('storage/images/favicon.webp') }}">
    <title>{{ $seoTitle }}</title>
    <meta name="description" content="{{ $seoDescription }}">
    <link rel="canonical" href="{{ $seoCanonical }}">
    <meta property="og:site_name" content="{{ $site['company']['name'] }}">
    <meta property="og:title" content="{{ $seoOgTitle }}">
    <meta property="og:description" content="{{ $seoOgDescription }}">
    <meta property="og:type" content="{{ $seoOgType }}">
    <meta property="og:url" content="{{ $seoCanonical }}">
    <meta name="twitter:card" content="{{ $seoTwitterCard }}">
    <meta name="twitter:title" content="{{ $__env->yieldContent('twitterTitle', $twitterTitle ?? $seoOgTitle) }}">
    <meta name="twitter:description" content="{{ $__env->yieldContent('twitterDescription', $twitterDescription ?? $seoOgDescription) }}">
    @if (! empty($twitterImage ?? null))
        <meta name="twitter:image" content="{{ $twitterImage }}">
    @endif
    @if (! empty($ogImage ?? null))
        <meta property="og:image" content="{{ $ogImage }}">
    @endif
    <script>
        try {
            const theme = localStorage.getItem('site-theme');
            const locale = localStorage.getItem('site-locale');
            if (theme === 'dark') document.documentElement.dataset.theme = 'dark';
            if (locale === 'ar') {
                document.documentElement.lang = 'ar';
                document.documentElement.dir = 'rtl';
            }
        } catch (error) {
            // Keep the default theme and language when browser storage is unavailable.
        }
    </script>
    @if ($pixelId = config('services.meta.pixel_id'))
        <script>
            window.__META_PIXEL_ID__ = @json($pixelId);
            window.__META_REQUIRE_CONSENT__ = @json((bool) config('services.meta.require_consent', true));
            window.__loadMetaPixel__ = function () {
                if (window.fbq) return;
                !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', window.__META_PIXEL_ID__);
            };
        </script>
        @unless (config('services.meta.require_consent', true))
            <noscript>
                <img height="1" width="1" style="display:none" alt=""
                    src="https://www.facebook.com/tr?id={{ $pixelId }}&ev=PageView&noscript=1">
            </noscript>
        @endunless
    @endif
    @yield('head')
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body>
    <a class="skip-link" href="#main">Skip to content</a>
    @include('layouts.partials.header', ['site' => $site])
    <main id="main">
        @yield('content')
    </main>
    @include('layouts.partials.footer', ['site' => $site])
    <a
        class="wa-widget"
        href="https://wa.me/{{ $site['contact']['whatsapp'] }}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
    >
        <span class="wa-widget__pulse" aria-hidden="true"></span>
        <svg class="wa-widget__icon" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M12.002 2C6.477 2 2 6.477 2 12.002c0 1.765.462 3.422 1.268 4.86L2 22l5.29-1.247A9.959 9.959 0 0 0 12.002 22C17.525 22 22 17.525 22 12.002 22 6.477 17.525 2 12.002 2Zm5.613 13.647c-.234.66-1.37 1.264-1.877 1.307-.484.041-.94.21-3.17-.66-2.683-1.044-4.4-3.78-4.532-3.957-.13-.176-1.065-1.416-1.065-2.703 0-1.286.674-1.917.912-2.176.237-.26.52-.325.693-.325l.499.01c.16.006.376-.061.588.449.22.528.748 1.826.813 1.959.065.134.108.29.022.467-.086.176-.13.285-.26.439l-.39.455c-.13.13-.265.27-.114.53.15.26.668 1.102 1.435 1.785.987.879 1.818 1.15 2.078 1.28.26.13.41.108.562-.065.152-.174.648-.757.822-1.017.173-.26.347-.216.585-.13.238.087 1.51.713 1.77.843.26.13.433.195.497.304.065.108.065.63-.17 1.29Z"/>
        </svg>
        <span class="wa-widget__tooltip">Chat on WhatsApp</span>
    </a>
    @include('layouts.partials.cookie-consent')
</body>
</html>
