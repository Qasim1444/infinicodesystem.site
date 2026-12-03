@php
    $path = '/'.trim(request()->path(), '/');
    $locale = session('locale', 'en');
    $theme = session('theme', 'light');
    $navigationLabels = [
        '/' => ['en' => 'Home', 'ar' => 'الرئيسية'],
        '/services' => ['en' => 'Services', 'ar' => 'الخدمات'],
        '/engineers' => ['en' => 'Engineers', 'ar' => 'المهندسون'],
        '/work' => ['en' => 'Our Work', 'ar' => 'أعمالنا'],
        '/about' => ['en' => 'About', 'ar' => 'من نحن'],
        '/academy' => ['en' => 'Academy', 'ar' => 'الأكاديمية'],
        '/blog' => ['en' => 'Blog', 'ar' => 'المدونة'],
        '/careers' => ['en' => 'Careers', 'ar' => 'الوظائف'],
        '/contact' => ['en' => 'Contact', 'ar' => 'اتصل بنا'],
    ];
@endphp
<header class="header" data-site-header>
    <div class="container container--wide header__inner">
        @include('components.marketing.site-logo', ['variant' => 'dark'])

        <nav class="header__nav" aria-label="Primary">
            @foreach ($site['nav'] as $item)
                @php
                    $to = $item['to'];
                    $label = $navigationLabels[$to][$locale] ?? $item['label'];
                    $active = $to === '/' ? $path === '/' : ($path === $to || str_starts_with($path, $to.'/'));
                @endphp
                <a
                    href="{{ $to }}"
                    class="header__link {{ $active ? 'Link-active' : '' }} {{ in_array($to, ['/about', '/academy', '/careers', '/contact'], true) ? 'header__link--secondary' : '' }}"
                    @if ($active) aria-current="page" @endif
                >{{ $label }}</a>
            @endforeach
        </nav>

        <div class="header__actions">
            <a href="{{ route('contact') }}" class="btn btn--primary btn--sm header__cta">{{ $locale === 'ar' ? 'ابدأ مشروعًا' : 'Start a Project' }}</a>

            <form class="header__preference-form header__language-wrap" method="post" action="{{ route('preferences.update') }}">
                @csrf
                <input type="hidden" name="theme" value="{{ $theme }}">
                <button
                    class="header__language-button"
                    type="submit"
                    name="locale"
                    value="{{ $locale === 'ar' ? 'en' : 'ar' }}"
                    aria-label="{{ $locale === 'ar' ? 'Switch to English' : 'التبديل إلى العربية' }}"
                >{{ $locale === 'ar' ? 'English' : 'العربية' }}</button>
            </form>

            <form class="header__preference-form" method="post" action="{{ route('preferences.update') }}">
                @csrf
                <input type="hidden" name="locale" value="{{ $locale }}">
                <button
                    class="header__theme"
                    type="submit"
                    name="theme"
                    value="{{ $theme === 'dark' ? 'light' : 'dark' }}"
                    aria-label="{{ $theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode' }}"
                    title="{{ $theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode' }}"
                >
                    @include('components.marketing.app-icon', ['name' => $theme === 'dark' ? 'sun' : 'moon', 'size' => 19])
                </button>
            </form>

            <details class="header__mobile">
                <summary class="header__burger" aria-label="{{ $locale === 'ar' ? 'فتح قائمة التنقل' : 'Open navigation menu' }}" aria-controls="mobile-menu">
                    <span class="header__burger-closed">@include('components.marketing.app-icon', ['name' => 'menu', 'size' => 26])</span>
                    <span class="header__burger-open">@include('components.marketing.app-icon', ['name' => 'x', 'size' => 26])</span>
                </summary>
                <nav id="mobile-menu" class="header__panel section--dark" aria-label="{{ $locale === 'ar' ? 'التنقل' : 'Mobile' }}">
                    @foreach ($site['nav'] as $item)
                        @php
                            $to = $item['to'];
                            $label = $navigationLabels[$to][$locale] ?? $item['label'];
                            $active = $to === '/' ? $path === '/' : ($path === $to || str_starts_with($path, $to.'/'));
                        @endphp
                        <a
                            href="{{ $to }}"
                            class="header__panel-link {{ $active ? 'Link-active' : '' }}"
                            @if ($active) aria-current="page" @endif
                        >
                            {{ $label }}
                            @include('components.marketing.app-icon', ['name' => 'arrow-up-right', 'size' => 18])
                        </a>
                    @endforeach
                    <a href="{{ route('contact') }}" class="btn btn--primary btn--block header__panel-cta">{{ $locale === 'ar' ? 'ابدأ مشروعًا' : 'Start a Project' }}</a>
                </nav>
            </details>
        </div>
    </div>
</header>
