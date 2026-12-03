@php
    $path = '/'.trim(request()->path(), '/');
    $navigationLabels = [
        '/' => ['Home', 'الرئيسية'],
        '/services' => ['Services', 'الخدمات'],
        '/engineers' => ['Engineers', 'المهندسون'],
        '/work' => ['Our Work', 'أعمالنا'],
        '/about' => ['About', 'من نحن'],
        '/academy' => ['Academy', 'الأكاديمية'],
        '/blog' => ['Blog', 'المدونة'],
        '/careers' => ['Careers', 'الوظائف'],
        '/contact' => ['Contact', 'اتصل بنا'],
    ];
    $aiLinks = [
        ['en' => 'AI & Machine Learning', 'ar' => 'الذكاء الاصطناعي وتعلم الآلة', 'to' => '/services/ai-integration'],
        ['en' => 'Automation & AI Agents', 'ar' => 'الأتمتة ووكلاء الذكاء الاصطناعي', 'to' => '/services/ai-integration'],
        ['en' => 'Business Intelligent Automation', 'ar' => 'أتمتة ذكاء الأعمال', 'to' => '/services/digital-transformation'],
        ['en' => 'Generative AI', 'ar' => 'الذكاء الاصطناعي التوليدي', 'to' => '/services/ai-integration'],
        ['en' => 'Computer Vision', 'ar' => 'الرؤية الحاسوبية', 'to' => '/services/ai-integration'],
        ['en' => 'AI Chatbot Development', 'ar' => 'تطوير روبوتات المحادثة', 'to' => '/services/ai-integration'],
    ];
    $serviceGroups = [
        [
            'en' => 'Emerging Technologies', 'ar' => 'التقنيات الناشئة',
            'links' => [
                ['en' => 'AI & Machine Learning', 'ar' => 'الذكاء الاصطناعي وتعلم الآلة', 'to' => '/services/ai-integration'],
                ['en' => 'E-commerce Platforms', 'ar' => 'منصات التجارة الإلكترونية', 'to' => '/services/ecommerce-development'],
                ['en' => 'Business Intelligent Automation', 'ar' => 'أتمتة ذكاء الأعمال', 'to' => '/services/digital-transformation'],
                ['en' => 'AI Chatbot Development', 'ar' => 'تطوير روبوتات المحادثة', 'to' => '/services/ai-integration'],
            ],
        ],
        [
            'en' => 'Software Development', 'ar' => 'تطوير البرمجيات',
            'links' => [
                ['en' => 'Web Application Development', 'ar' => 'تطوير تطبيقات الويب', 'to' => '/services/web-development'],
                ['en' => 'Custom Software Development', 'ar' => 'تطوير برمجيات مخصصة', 'to' => '/services/digital-transformation'],
                ['en' => 'Mobile App Development', 'ar' => 'تطوير تطبيقات الجوال', 'to' => '/services/mobile-development'],
                ['en' => 'DevOps Services', 'ar' => 'خدمات ديف أوبس', 'to' => '/services/devops-cloud'],
            ],
        ],
        [
            'en' => 'Engagement Models', 'ar' => 'نماذج التعاون',
            'links' => [
                ['en' => 'Flexible Teams', 'ar' => 'فرق مرنة', 'to' => '/services#engagement-models'],
                ['en' => 'Dedicated Teams', 'ar' => 'فرق مخصصة', 'to' => '/services#engagement-models'],
                ['en' => 'End-to-End Delivery', 'ar' => 'التنفيذ من البداية إلى النهاية', 'to' => '/services#engagement-models'],
            ],
        ],
        [
            'en' => 'Industries', 'ar' => 'القطاعات',
            'links' => [
                ['en' => 'Healthcare', 'ar' => 'الرعاية الصحية', 'to' => '/services#industries'],
                ['en' => 'Software as a Service (SaaS)', 'ar' => 'البرمجيات كخدمة', 'to' => '/services#industries'],
                ['en' => 'E-commerce & Retail', 'ar' => 'التجارة الإلكترونية والتجزئة', 'to' => '/services#industries'],
                ['en' => 'Logistics & Distribution', 'ar' => 'الخدمات اللوجستية والتوزيع', 'to' => '/services#industries'],
            ],
        ],
    ];
    $engineerGroups = [
        [
            'en' => 'Full Stack & DevOps Engineers', 'ar' => 'مهندسو Full Stack وDevOps',
            'links' => [
                ['slug' => 'python-developers', 'en' => 'Hire Python Developers', 'ar' => 'توظيف مطوري Python'],
                ['slug' => 'devops-developers', 'en' => 'Hire DevOps Developers', 'ar' => 'توظيف مهندسي DevOps'],
                ['slug' => 'react-js-developers', 'en' => 'Hire React JS Developers', 'ar' => 'توظيف مطوري React JS'],
            ],
        ],
        [
            'en' => 'Mobile App Engineers', 'ar' => 'مهندسو تطبيقات الجوال',
            'links' => [
                ['slug' => 'flutter-developers', 'en' => 'Hire Flutter Developers', 'ar' => 'توظيف مطوري Flutter'],
                ['slug' => 'react-native-developers', 'ar' => 'توظيف مطوري React Native', 'en' => 'Hire React Native Developers'],
                ['slug' => 'android-developers', 'en' => 'Hire Android Developers', 'ar' => 'توظيف مطوري Android'],
            ],
        ],
        [
            'en' => 'Web Applications', 'ar' => 'تطبيقات الويب',
            'links' => [
                ['slug' => 'ruby-on-rails-developers', 'en' => 'Hire Ruby on Rails Developers', 'ar' => 'توظيف مطوري Ruby on Rails'],
                ['slug' => 'django-developers', 'en' => 'Hire Django Developers', 'ar' => 'توظيف مطوري Django'],
                ['slug' => 'go-lang-developers', 'en' => 'Hire Go Developers', 'ar' => 'توظيف مطوري Go'],
            ],
        ],
    ];
@endphp
<header class="header" data-site-header>
    <div class="container container--wide header__inner">
        @include('components.marketing.site-logo', ['variant' => 'dark'])
        <nav class="header__nav" aria-label="Primary">
            @foreach ($site['nav'] as $item)
                @php
                    $to = $item['to'];
                    $labelPair = $navigationLabels[$to] ?? [$item['label'], $item['label']];
                    $active = $to === '/' ? $path === '/' : ($path === $to || str_starts_with($path, $to.'/'));
                @endphp
                @if ($to === '/services' || $to === '/engineers')
                    @php
                        $menuId = $to === '/services' ? 'services-menu' : 'engineers-menu';
                    @endphp
                    <button
                        class="header__link header__services-trigger {{ $active ? 'Link-active' : '' }}"
                        type="button"
                        data-dropdown-toggle="#{{ $menuId }}"
                        aria-expanded="false"
                        aria-controls="{{ $menuId }}"
                        data-locale-en="{{ $labelPair[0] }}"
                        data-locale-ar="{{ $labelPair[1] }}"
                    >
                        {{ $labelPair[0] }}
                        @include('components.marketing.app-icon', ['name' => 'chevron-down', 'size' => 16])
                    </button>
                @else
                    <a
                        href="{{ $to }}"
                        class="header__link {{ $active ? 'Link-active' : '' }} {{ in_array($to, ['/about', '/academy', '/careers', '/contact'], true) ? 'header__link--secondary' : '' }}"
                        data-locale-en="{{ $labelPair[0] }}"
                        data-locale-ar="{{ $labelPair[1] }}"
                    >{{ $labelPair[0] }}</a>
                @endif
            @endforeach
        </nav>

        <div class="header__actions">
            <a href="/contact" class="btn btn--primary btn--sm header__cta" data-locale-en="Start a Project" data-locale-ar="ابدأ مشروعًا">Start a Project</a>
            <label class="header__language-wrap">
                <span class="sr-only">Choose language</span>
                <select class="header__language" data-language-switch aria-label="Choose language">
                    <option value="en">English</option>
                    <option value="ar">العربية</option>
                </select>
            </label>
            <button class="header__theme" type="button" data-theme-toggle aria-label="Switch to dark mode" title="Switch to dark mode">
                <span data-theme-icon="light">@include('components.marketing.app-icon', ['name' => 'moon', 'size' => 19])</span>
                <span data-theme-icon="dark" hidden>@include('components.marketing.app-icon', ['name' => 'sun', 'size' => 19])</span>
            </button>
            <button class="header__burger" type="button" data-mobile-toggle aria-expanded="false" aria-controls="mobile-menu" aria-label="Toggle menu">
                <span data-menu-icon="closed">@include('components.marketing.app-icon', ['name' => 'menu', 'size' => 26])</span>
                <span data-menu-icon="open" hidden>@include('components.marketing.app-icon', ['name' => 'x', 'size' => 26])</span>
            </button>
        </div>
    </div>

    <section id="services-menu" class="services-menu" aria-label="Services menu" hidden>
        <div class="container container--wide services-menu__grid">
            <aside class="services-menu__feature">
                <span class="services-menu__eyebrow">AI innovation for every need</span>
                <h2>AI &amp; Automation</h2>
                @foreach ($aiLinks as $link)
                    <a href="{{ $link['to'] }}" class="services-menu__feature-link" data-close-menu>{{ $link['en'] }} @include('components.marketing.app-icon', ['name' => 'arrow-up-right', 'size' => 16])</a>
                @endforeach
            </aside>
            @foreach ([[$serviceGroups[0], $serviceGroups[2]], [$serviceGroups[1], $serviceGroups[3]]] as $column)
                <div class="services-menu__column">
                    @foreach ($column as $group)
                        <div class="services-menu__group">
                            <h3>{{ $group['en'] }}</h3>
                            @foreach ($group['links'] as $link)
                                <a href="{{ $link['to'] }}" class="services-menu__link" data-close-menu>{{ $link['en'] }} @include('components.marketing.app-icon', ['name' => 'arrow-right', 'size' => 15])</a>
                            @endforeach
                        </div>
                    @endforeach
                </div>
            @endforeach
            <aside class="services-menu__all">
                <span>Solutions</span>
                <a href="/services" data-close-menu>See all services @include('components.marketing.app-icon', ['name' => 'arrow-right', 'size' => 17])</a>
            </aside>
        </div>
    </section>

    <section id="engineers-menu" class="services-menu engineers-menu" aria-label="Engineers menu" hidden>
        <div class="container container--wide services-menu__grid engineers-menu__grid">
            <aside class="services-menu__feature">
                <span class="services-menu__eyebrow">AI &amp; Data Engineers</span>
                <h2>Engineer Hiring</h2>
                <a href="/engineers/machine-learning-engineers" class="services-menu__feature-link" data-close-menu>Hire Machine Learning Engineers @include('components.marketing.app-icon', ['name' => 'arrow-up-right', 'size' => 16])</a>
                <a href="/engineers/data-scientist-engineers" class="services-menu__feature-link" data-close-menu>Hire Data Scientists @include('components.marketing.app-icon', ['name' => 'arrow-up-right', 'size' => 16])</a>
            </aside>
            @foreach ($engineerGroups as $group)
                <div class="services-menu__column">
                    <div class="services-menu__group">
                        <h3>{{ $group['en'] }}</h3>
                        @foreach ($group['links'] as $link)
                            <a href="/engineers/{{ $link['slug'] }}" class="services-menu__link" data-close-menu>{{ $link['en'] }} @include('components.marketing.app-icon', ['name' => 'arrow-right', 'size' => 15])</a>
                        @endforeach
                    </div>
                </div>
            @endforeach
        </div>
    </section>

    <div class="header__overlay" data-mobile-overlay hidden></div>
    <nav id="mobile-menu" class="header__panel section--dark" aria-label="Mobile" hidden>
        @foreach ($site['nav'] as $item)
            @php
                $to = $item['to'];
                $labelPair = $navigationLabels[$to] ?? [$item['label'], $item['label']];
                $active = $to === '/' ? $path === '/' : ($path === $to || str_starts_with($path, $to.'/'));
            @endphp
            <a href="{{ $to }}" class="header__panel-link {{ $active ? 'Link-active' : '' }}" data-locale-en="{{ $labelPair[0] }}" data-locale-ar="{{ $labelPair[1] }}">
                {{ $labelPair[0] }}
                @include('components.marketing.app-icon', ['name' => 'arrow-up-right', 'size' => 18])
            </a>
        @endforeach
        <a href="/contact" class="btn btn--primary btn--block header__panel-cta" data-locale-en="Start a Project" data-locale-ar="ابدأ مشروعًا">Start a Project</a>
    </nav>
</header>
