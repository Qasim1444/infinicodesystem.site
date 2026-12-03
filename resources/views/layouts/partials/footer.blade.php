@php($locale = session('locale', 'en'))
<footer class="footer section--dark">
    <div class="container container--wide">
        <div class="footer__main">
            <div class="footer__brand">
                @include('components.marketing.site-logo')
                <p class="footer__desc">{{ $locale === 'ar' ? 'نساعد الشركات على تصميم المنتجات الرقمية وبنائها وإطلاقها وتطويرها.' : $site['company']['description'] }}</p>
                <ul class="footer__contact">
                    <li>
                        @include('components.marketing.app-icon', ['name' => 'mail', 'size' => 16])
                        <a href="mailto:{{ $site['contact']['email'] }}">{{ $site['contact']['email'] }}</a>
                    </li>
                    <li>
                        @include('components.marketing.app-icon', ['name' => 'phone', 'size' => 16])
                        <a href="tel:{{ $site['contact']['phoneHref'] }}">{{ $site['contact']['phone'] }}</a>
                    </li>
                    <li>
                        @include('components.marketing.app-icon', ['name' => 'map-pin', 'size' => 16])
                        <span>{{ $site['contact']['address']['city'] }}</span>
                    </li>
                </ul>
                <div class="footer__socials">
                    @foreach ($site['socials'] as $social)
                        <a href="{{ $social['url'] }}" class="footer__social" target="_blank" rel="noopener noreferrer" aria-label="{{ $social['name'] }}">
                            @include('components.marketing.app-icon', ['name' => $social['icon'], 'size' => 18])
                        </a>
                    @endforeach
                </div>
            </div>
            <nav class="footer__cols" aria-label="Footer">
                @foreach ($site['footerColumns'] as $column)
                    <div class="footer__col">
                        <h3 class="footer__col-title">{{ $column['title'] }}</h3>
                        <ul>
                            @foreach ($column['links'] as $link)
                                <li><a href="{{ $link['to'] }}">{{ $link['label'] }}</a></li>
                            @endforeach
                        </ul>
                    </div>
                @endforeach
            </nav>
        </div>
        <div class="footer__bar">
            <p>&copy; {{ date('Y') }} {{ $site['company']['name'] }}. {{ $locale === 'ar' ? 'جميع الحقوق محفوظة.' : 'All rights reserved.' }}</p>
            <div class="footer__legal">
                <a href="/contact">{{ $locale === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy' }}</a>
                <span aria-hidden="true">&middot;</span>
                <a href="/contact">{{ $locale === 'ar' ? 'شروط الخدمة' : 'Terms of Service' }}</a>
            </div>
        </div>
    </div>
</footer>
