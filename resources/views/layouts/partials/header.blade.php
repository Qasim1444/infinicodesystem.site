@php
    $path = '/'.trim(request()->path(), '/');
    $serviceMenuGroups = [
        [
            'title' => 'AI & Automation',
            'items' => [
                ['label' => 'AI & Machine Learning', 'to' => '/ai-ml-development-services'],
                ['label' => 'Automation & AI Agents', 'to' => '/ai-agent-development-services'],
                ['label' => 'Generative AI', 'to' => '/generative-ai'],
                ['label' => 'Computer Vision', 'to' => '/computer-vision-development-services'],
                ['label' => 'AI Chatbot Development', 'to' => '/ai-chatbot-development'],
            ],
        ],
        [
            'title' => 'Software Development',
            'items' => [
                ['label' => 'Web Application Development', 'to' => '/web-application-development'],
                ['label' => 'Custom Software Development', 'to' => '/custom-software-development'],
                ['label' => 'Mobile App Development', 'to' => '/mobile-app-development'],
                ['label' => 'DevOps Services', 'to' => '/devops-services'],
            ],
        ],
        [
            'title' => 'Engagement Models',
            'items' => [
                ['label' => 'Flexible Teams', 'to' => '/flexible-teams'],
                ['label' => 'Dedicated Teams', 'to' => '/dedicated-teams'],
                ['label' => 'End-to-End Delivery', 'to' => '/end-to-end-delivery'],
            ],
        ],
    ];
    $engineerMenuGroups = [
        ['title' => 'AI & Data Engineers', 'items' => ['Hire Machine Learning Engineers', 'Hire Data Scientists Engineers']],
        ['title' => 'Full Stack & DevOps', 'items' => ['Hire Python Developers', 'Hire DevOps Developers', 'Hire React JS Developers']],
        ['title' => 'Mobile App Engineers', 'items' => ['Hire Flutter Developers', 'Hire React Native Developers', 'Hire Android Developers']],
    ];
    $industryPages = \App\Support\SiteData::industries();
    $industryMenuGroups = [
        ['title' => 'Finance & Care', 'items' => array_slice($industryPages, 0, 3)],
        ['title' => 'Commerce & Operations', 'items' => array_slice($industryPages, 3, 3)],
        ['title' => 'Platforms & Property', 'items' => array_slice($industryPages, 6, 4)],
    ];
    $academyCourses = array_slice(\App\Support\SiteData::courses(), 0, 5);
    $academyMenuGroups = [
        ['title' => 'Popular Courses', 'items' => array_map(static fn (array $course): array => ['label' => $course['title'], 'to' => '/academy/'.$course['slug']], $academyCourses)],
        ['title' => 'Student Community', 'items' => [
            ['label' => 'Student Projects', 'to' => '/student-projects'],
            ['label' => 'Learner Reviews', 'to' => '/reviews'],
        ]],
        ['title' => 'Get Started', 'items' => [
            ['label' => 'Explore All Courses', 'to' => '/academy'],
            ['label' => 'Ask About Enrollment', 'to' => '/contact?topic=Academy%20Enrollment'],
        ]],
    ];
    $insightMenuGroups = [
        ['title' => 'Explore Insights', 'items' => [
            ['label' => 'Latest Articles', 'to' => '/blog'],
            ['label' => 'Software & AI Blog', 'to' => '/blog'],
        ]],
        ['title' => 'Guides & Answers', 'items' => [
            ['label' => 'Resources & Guides', 'to' => '/resources'],
            ['label' => 'Frequently Asked Questions', 'to' => '/faq'],
        ]],
        ['title' => 'Customer Work', 'items' => [
            ['label' => 'Case Studies', 'to' => '/work'],
            ['label' => 'Success Stories', 'to' => '/work'],
        ]],
    ];
    $menuQuickLinks = [
        ['label' => 'About Us', 'to' => '/about'],
        ['label' => 'Our Work', 'to' => '/work'],
        ['label' => 'Success Stories', 'to' => '/work'],
        ['label' => 'Careers', 'to' => '/careers'],
        ['label' => 'Privacy Policy', 'to' => '/privacy-policy'],
        ['label' => 'Contact', 'to' => '/contact'],
    ];
@endphp
<header class="header" data-site-header>
    <div class="container container--wide header__inner">
        @include('components.marketing.site-logo', ['variant' => 'dark'])

        <nav class="header__nav" aria-label="Primary">
            <a href="{{ route('home') }}" class="header__link {{ $path === '/' ? 'Link-active' : '' }}" @if ($path === '/') aria-current="page" @endif>Home</a>
            <details class="header__dropdown">
                <summary class="header__link header__dropdown-trigger {{ str_starts_with($path, '/services') ? 'Link-active' : '' }}">
                    Services
                    @include('components.marketing.app-icon', ['name' => 'chevron-down', 'size' => 15])
                </summary>
                <div class="reference-nav-menu" role="region" aria-label="Services menu">
                    <div class="reference-nav-menu__feature">
                        <span>Build what moves you forward</span>
                        <h2>Software for your next stage.</h2>
                        <p>Explore practical AI, product engineering, and delivery support for your business.</p>
                        <a href="{{ route('services') }}">Explore all services <span aria-hidden="true">→</span></a>
                    </div>
                    @foreach ($serviceMenuGroups as $group)
                        <div class="reference-nav-menu__group">
                            <h3>{{ $group['title'] }}</h3>
                            @foreach ($group['items'] as $menuItem)
                                <a href="{{ $menuItem['to'] }}">{{ $menuItem['label'] }} <span aria-hidden="true">↗</span></a>
                            @endforeach
                        </div>
                    @endforeach
                </div>
            </details>
            <details class="header__dropdown">
                <summary class="header__link header__dropdown-trigger {{ str_starts_with($path, '/industries') ? 'Link-active' : '' }}">
                    Industries
                    @include('components.marketing.app-icon', ['name' => 'chevron-down', 'size' => 15])
                </summary>
                <div class="reference-nav-menu reference-nav-menu--industries" role="region" aria-label="Industry solutions menu">
                    <div class="reference-nav-menu__feature">
                        <span>Industry solutions</span>
                        <h2>Software made for your market.</h2>
                        <p>Digital products and connected workflows built around the way your industry works.</p>
                        <a href="{{ route('industries') }}">Explore all industries <span aria-hidden="true">→</span></a>
                    </div>
                    @foreach ($industryMenuGroups as $group)
                        <div class="reference-nav-menu__group reference-nav-menu__group--industries">
                            <h3>{{ $group['title'] }}</h3>
                            @foreach ($group['items'] as $industryItem)
                                <a class="reference-nav-menu__industry-link" href="{{ route('industry-detail', $industryItem['slug']) }}">
                                    <span><strong>{{ $industryItem['title'] }}</strong><small>{{ $industryItem['summary'] }}</small></span>
                                    <b aria-hidden="true">↗</b>
                                </a>
                            @endforeach
                        </div>
                    @endforeach
                </div>
            </details>
            <a href="{{ route('work') }}" class="header__link {{ str_starts_with($path, '/work') ? 'Link-active' : '' }}">Success Stories</a>
            <details class="header__dropdown">
                <summary class="header__link header__dropdown-trigger {{ str_starts_with($path, '/engineers') ? 'Link-active' : '' }}">
                    Engineers
                    @include('components.marketing.app-icon', ['name' => 'chevron-down', 'size' => 15])
                </summary>
                <div class="reference-nav-menu reference-nav-menu--engineers" role="region" aria-label="Engineers menu">
                    <div class="reference-nav-menu__feature">
                        <span>Grow your team</span>
                        <h2>Find the right engineering skills.</h2>
                        <p>Flexible access to experienced developers across AI, web, DevOps, and mobile.</p>
                        <a href="{{ route('engineers') }}">Meet our engineers <span aria-hidden="true">→</span></a>
                    </div>
                    @foreach ($engineerMenuGroups as $group)
                        <div class="reference-nav-menu__group">
                            <h3>{{ $group['title'] }}</h3>
                            @foreach ($group['items'] as $engineerLabel)
                                <a href="/hiring-developers">{{ $engineerLabel }} <span aria-hidden="true">↗</span></a>
                            @endforeach
                        </div>
                    @endforeach
                </div>
            </details>
            <details class="header__dropdown">
                <summary class="header__link header__dropdown-trigger {{ str_starts_with($path, '/academy') || str_starts_with($path, '/student-projects') ? 'Link-active' : '' }}">
                    Academy
                    @include('components.marketing.app-icon', ['name' => 'chevron-down', 'size' => 15])
                </summary>
                <div class="reference-nav-menu reference-nav-menu--academy" role="region" aria-label="Academy menu">
                    <div class="reference-nav-menu__feature">
                        <span>Infinicode Academy</span>
                        <h2>Learn by building real projects.</h2>
                        <p>Practical technology courses built around tools and workflows used by software teams.</p>
                        <a href="{{ route('academy') }}">Explore the Academy <span aria-hidden="true">→</span></a>
                    </div>
                    @foreach ($academyMenuGroups as $group)
                        <div class="reference-nav-menu__group">
                            <h3>{{ $group['title'] }}</h3>
                            @foreach ($group['items'] as $academyItem)
                                <a href="{{ $academyItem['to'] }}">{{ $academyItem['label'] }} <span aria-hidden="true">↗</span></a>
                            @endforeach
                        </div>
                    @endforeach
                </div>
            </details>
            <a href="{{ route('about') }}" class="header__link header__link--secondary {{ $path === '/about' ? 'Link-active' : '' }}">About</a>
            <details class="header__dropdown">
                <summary class="header__link header__dropdown-trigger {{ str_starts_with($path, '/blog') || str_starts_with($path, '/resources') || str_starts_with($path, '/faq') ? 'Link-active' : '' }}">
                    Insights
                    @include('components.marketing.app-icon', ['name' => 'chevron-down', 'size' => 15])
                </summary>
                <div class="reference-nav-menu reference-nav-menu--insights" role="region" aria-label="Insights menu">
                    <div class="reference-nav-menu__feature">
                        <span>Ideas from our team</span>
                        <h2>Useful thinking for your next digital product.</h2>
                        <p>Read practical notes on software delivery, technology, and building tools around real business needs.</p>
                        <a href="{{ route('blog') }}">Visit the blog <span aria-hidden="true">→</span></a>
                    </div>
                    @foreach ($insightMenuGroups as $group)
                        <div class="reference-nav-menu__group">
                            <h3>{{ $group['title'] }}</h3>
                            @foreach ($group['items'] as $insightItem)
                                <a href="{{ $insightItem['to'] }}">{{ $insightItem['label'] }} <span aria-hidden="true">↗</span></a>
                            @endforeach
                        </div>
                    @endforeach
                </div>
            </details>
            <a href="{{ route('contact') }}" class="header__link header__link--secondary {{ $path === '/contact' ? 'Link-active' : '' }}">Contact</a>
        </nav>

        <div class="header__actions">
            <a href="{{ route('contact') }}" class="btn btn--primary btn--sm header__cta">Start a Project</a>

            <details class="header__mobile">
                <summary class="header__burger" aria-label="Open navigation menu" aria-controls="mobile-menu">
                    <span class="header__burger-closed">@include('components.marketing.app-icon', ['name' => 'menu', 'size' => 26])</span>
                    <span class="header__burger-open">@include('components.marketing.app-icon', ['name' => 'x', 'size' => 26])</span>
                </summary>
                <nav id="mobile-menu" class="header__panel section--dark" aria-label="Site menu">
                    <a href="{{ route('home') }}" class="header__panel-link">Home</a>
                    <details class="reference-mobile-group">
                        <summary>Services <span aria-hidden="true">+</span></summary>
                        @foreach ($serviceMenuGroups as $group)
                            <h3>{{ $group['title'] }}</h3>
                            @foreach ($group['items'] as $menuItem)
                                <a href="{{ $menuItem['to'] }}">{{ $menuItem['label'] }}</a>
                            @endforeach
                        @endforeach
                        <a class="reference-mobile-group__all" href="{{ route('services') }}">Explore all services →</a>
                    </details>
                    <details class="reference-mobile-group">
                        <summary>Industries <span aria-hidden="true">+</span></summary>
                        @foreach ($industryMenuGroups as $group)
                            <h3>{{ $group['title'] }}</h3>
                            @foreach ($group['items'] as $industryItem)
                                <a href="{{ route('industry-detail', $industryItem['slug']) }}">{{ $industryItem['title'] }}<small>{{ $industryItem['summary'] }}</small></a>
                            @endforeach
                        @endforeach
                        <a class="reference-mobile-group__all" href="{{ route('industries') }}">Explore all industries →</a>
                    </details>
                    <a href="{{ route('work') }}" class="header__panel-link">Success Stories</a>
                    <details class="reference-mobile-group">
                        <summary>Engineers <span aria-hidden="true">+</span></summary>
                        @foreach ($engineerMenuGroups as $group)
                            <h3>{{ $group['title'] }}</h3>
                            @foreach ($group['items'] as $engineerLabel)
                                <a href="/hiring-developers">{{ $engineerLabel }}</a>
                            @endforeach
                        @endforeach
                        <a class="reference-mobile-group__all" href="{{ route('engineers') }}">Meet our engineers →</a>
                    </details>
                    <details class="reference-mobile-group">
                        <summary>Academy <span aria-hidden="true">+</span></summary>
                        @foreach ($academyMenuGroups as $group)
                            <h3>{{ $group['title'] }}</h3>
                            @foreach ($group['items'] as $academyItem)
                                <a href="{{ $academyItem['to'] }}">{{ $academyItem['label'] }}</a>
                            @endforeach
                        @endforeach
                        <a class="reference-mobile-group__all" href="{{ route('academy') }}">Explore the Academy →</a>
                    </details>
                    <details class="reference-mobile-group">
                        <summary>Insights <span aria-hidden="true">+</span></summary>
                        @foreach ($insightMenuGroups as $group)
                            <h3>{{ $group['title'] }}</h3>
                            @foreach ($group['items'] as $insightItem)
                                <a href="{{ $insightItem['to'] }}">{{ $insightItem['label'] }}</a>
                            @endforeach
                        @endforeach
                        <a class="reference-mobile-group__all" href="{{ route('blog') }}">Visit the blog →</a>
                    </details>
                    @foreach ($menuQuickLinks as $menuItem)
                        <a href="{{ $menuItem['to'] }}" class="header__panel-link">{{ $menuItem['label'] }}</a>
                    @endforeach
                    <a href="{{ route('contact') }}" class="btn btn--primary btn--block header__panel-cta">Start a Project</a>
                </nav>
            </details>
        </div>
    </div>
</header>
