<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="icon" type="image/webp" href="{{ asset('storage/images/favicon.webp') }}">
    <title>{{ $title ?? 'Infinicode System' }}</title>
    @if (! empty($description))
        <meta name="description" content="{{ $description }}">
    @endif
    <link rel="canonical" href="{{ url()->current() }}">
    @vite(['resources/css/app.css'])
</head>
<body>
    <header class="site-header">
        <div class="container site-header__inner">
            <a href="{{ route('home') }}" class="logo" aria-label="Infinicode System home">Infinicode System</a>
            <nav aria-label="Main navigation">
                <a href="{{ route('services') }}">Services</a>
                <a href="{{ route('work') }}">Our Work</a>
                <a href="{{ route('about') }}">About</a>
                <a href="{{ route('blog') }}">Blog</a>
                <a href="{{ route('contact') }}">Contact</a>
            </nav>
        </div>
    </header>

    <main>@yield('content')</main>

    <footer class="section section--flush-top">
        <div class="container">
            <p>&copy; {{ date('Y') }} Infinicode System. Software development for growing businesses.</p>
        </div>
    </footer>
</body>
</html>
