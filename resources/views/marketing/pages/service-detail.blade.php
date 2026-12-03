@extends('layouts.marketing', [
    'title' => $service['title'] ?? 'Service',
    'description' => $service['short'] ?? '',
    'canonical' => url('/services/'.$slug),
])

@section('content')
    @if (! $service)
        <x-marketing.not-found-inline
            title="That service doesn’t exist"
            text="We couldn’t find the service you were looking for. Browse everything we offer instead."
            back-to="{{ route('services') }}"
            back-label="All Services"
        />
    @else
        @php
            $showcaseEn = $showcase['en'] ?? [];
            $showcaseAr = $showcase['ar'] ?? $showcaseEn;
            $contentEn = $serviceContent['en'] ?? [];
            $contentAr = $serviceContent['ar'] ?? $contentEn;
            $serviceArabic = $serviceArabic ?? [];
            $arabicTitles = [
                'web-development' => 'تطوير تطبيقات الويب',
                'mobile-development' => 'تطوير تطبيقات الجوال',
                'ui-ux-design' => 'تصميم واجهات وتجربة المستخدم',
                'wordpress-development' => 'تطوير ووردبريس وأنظمة إدارة المحتوى',
                'ecommerce-development' => 'تطوير التجارة الإلكترونية',
                'ai-integration' => 'تكامل الذكاء الاصطناعي',
                'devops-cloud' => 'ديف أوبس والحلول السحابية',
                'qa-testing' => 'ضمان الجودة والاختبار',
                'digital-transformation' => 'التحول الرقمي',
            ];
            $featuresEn = $service['features'] ?? [];
            $featuresAr = $serviceArabic['features'] ?? $featuresEn;
            $relatedServices = collect($services ?? [])->where('slug', '!=', $slug)->take(3);
        @endphp

        <main class="service-detail service-detail--{{ $slug }}">
            <section class="service-hero">
                <div class="service-hero__glow" aria-hidden="true"></div>
                <div class="container">
                    <nav class="breadcrumbs" aria-label="Breadcrumb" data-reveal>
                        <a href="{{ route('home') }}" data-locale-en="Home" data-locale-ar="الرئيسية">Home</a>
                        <span class="sep">/</span>
                        <a href="{{ route('services') }}" data-locale-en="Services" data-locale-ar="الخدمات">Services</a>
                        <span class="sep">/</span>
                        <span aria-current="page" data-locale-en="{{ $service['title'] }}" data-locale-ar="{{ $arabicTitles[$slug] ?? $service['title'] }}">{{ $service['title'] }}</span>
                    </nav>

                    <div class="service-hero__grid">
                        <div class="service-hero__copy">
                            <span class="service-kicker" data-reveal>
                                <x-marketing.app-icon :name="$service['icon'] ?? 'code'" :size="17" />
                                <span data-locale-en="{{ $showcaseEn['eyebrow'] ?? 'Our services' }}" data-locale-ar="{{ $showcaseAr['eyebrow'] ?? ($showcaseEn['eyebrow'] ?? 'Our services') }}">{{ $showcaseEn['eyebrow'] ?? 'Our services' }}</span>
                            </span>
                            <h1 class="display" data-reveal="60">
                                <span data-locale-en="{{ $showcaseEn['heading'] ?? $service['title'] }}" data-locale-ar="{{ $showcaseAr['heading'] ?? ($showcaseEn['heading'] ?? $service['title']) }}">{{ $showcaseEn['heading'] ?? $service['title'] }}</span>
                            </h1>
                            <p class="lead" data-reveal="120">
                                <span data-locale-en="{{ $showcaseEn['description'] ?? $service['short'] }}" data-locale-ar="{{ $showcaseAr['description'] ?? ($showcaseEn['description'] ?? $service['short']) }}">{{ $showcaseEn['description'] ?? $service['short'] }}</span>
                            </p>
                            <div class="btn-group" data-reveal="180">
                                <a href="{{ route('consultation') }}#book" class="btn btn--primary btn--lg">
                                    <span data-locale-en="Plan this service" data-locale-ar="ناقش هذه الخدمة">Plan this service</span>
                                    <span class="icon-arrow"><x-marketing.app-icon name="arrow-right" /></span>
                                </a>
                                <a href="{{ route('work') }}" class="btn btn--ghost btn--lg" data-locale-en="See our work" data-locale-ar="شاهد أعمالنا">See our work</a>
                            </div>
                        </div>
                        <div class="service-hero__visual" data-reveal="100">
                            @include('marketing.pages.partials.service-visual', [
                                'slug' => $slug,
                                'copy' => $showcaseEn,
                                'copyAr' => $showcaseAr,
                            ])
                        </div>
                    </div>

                    @if (! empty($showcaseEn['metrics']))
                        <div class="service-metrics" data-reveal="220">
                            @foreach ($showcaseEn['metrics'] as $index => $metric)
                                <article class="service-metric">
                                    <strong data-locale-en="{{ $metric[0] }}" data-locale-ar="{{ $showcaseAr['metrics'][$index][0] ?? $metric[0] }}">{{ $metric[0] }}</strong>
                                    <span data-locale-en="{{ $metric[1] }}" data-locale-ar="{{ $showcaseAr['metrics'][$index][1] ?? $metric[1] }}">{{ $metric[1] }}</span>
                                </article>
                            @endforeach
                        </div>
                    @endif
                </div>
            </section>

            <section class="section service-story">
                <div class="container service-story__grid">
                    <div class="service-story__intro" data-reveal>
                        <span class="section-eyebrow" data-locale-en="The opportunity" data-locale-ar="الفرصة">The opportunity</span>
                        <h2 data-locale-en="{{ $showcaseEn['sectionTitle'] ?? $service['title'] }}" data-locale-ar="{{ $showcaseAr['sectionTitle'] ?? ($showcaseEn['sectionTitle'] ?? $service['title']) }}">{{ $showcaseEn['sectionTitle'] ?? $service['title'] }}</h2>
                        <p data-locale-en="{{ $showcaseEn['sectionCopy'] ?? $service['solution'] }}" data-locale-ar="{{ $showcaseAr['sectionCopy'] ?? ($showcaseEn['sectionCopy'] ?? $service['solution']) }}">{{ $showcaseEn['sectionCopy'] ?? $service['solution'] }}</p>
                        <p class="service-story__overview" data-locale-en="{{ $contentEn['overview'] ?? $service['short'] }}" data-locale-ar="{{ $contentAr['overview'] ?? ($contentEn['overview'] ?? $service['short']) }}">{{ $contentEn['overview'] ?? $service['short'] }}</p>
                    </div>
                    <div class="service-outcomes" data-reveal="100">
                        <h3 data-locale-en="What changes for your team" data-locale-ar="ما الذي سيتغير لفريقك">What changes for your team</h3>
                        @foreach ($contentEn['outcomes'] ?? [] as $index => $outcome)
                            <article class="service-outcome">
                                <span>{{ str_pad((string) ($index + 1), 2, '0', STR_PAD_LEFT) }}</span>
                                <p data-locale-en="{{ $outcome }}" data-locale-ar="{{ $contentAr['outcomes'][$index] ?? $outcome }}">{{ $outcome }}</p>
                                <x-marketing.app-icon name="arrow-up-right" :size="18" />
                            </article>
                        @endforeach
                    </div>
                </div>
            </section>

            <section class="section service-capabilities surface-elev">
                <div class="container service-capabilities__grid">
                    <div class="service-capabilities__heading" data-reveal>
                        <span class="section-eyebrow" data-locale-en="What we deliver" data-locale-ar="ما نقدمه">What we deliver</span>
                        <h2 data-locale-en="The right capabilities for this work" data-locale-ar="القدرات المناسبة لهذا العمل">The right capabilities for this work</h2>
                        <p data-locale-en="{{ $service['solution'] }}" data-locale-ar="{{ $serviceArabic['solution'] ?? $service['solution'] }}">{{ $service['solution'] }}</p>
                        <div class="service-capabilities__stack">
                            <span data-locale-en="Typical technologies" data-locale-ar="تقنيات مستخدمة">Typical technologies</span>
                            <div class="cluster">
                                @foreach ($service['tech'] ?? [] as $technology)
                                    <span class="tag">{{ $technology }}</span>
                                @endforeach
                            </div>
                        </div>
                    </div>
                    <div class="capability-grid" data-reveal="90">
                        @foreach ($featuresEn as $index => $feature)
                            <article class="capability-card">
                                <span class="capability-card__number">{{ str_pad((string) ($index + 1), 2, '0', STR_PAD_LEFT) }}</span>
                                <x-marketing.app-icon :name="['layers', 'zap', 'target', 'shield-check', 'layout', 'cpu'][$index % 6]" :size="20" />
                                <h3 data-locale-en="{{ $feature }}" data-locale-ar="{{ $featuresAr[$index] ?? $feature }}">{{ $feature }}</h3>
                            </article>
                        @endforeach
                    </div>
                </div>
            </section>

            <section class="section service-approach">
                <div class="container">
                    <div class="service-approach__head" data-reveal>
                        <div>
                            <span class="section-eyebrow" data-locale-en="A tailored approach" data-locale-ar="نهج مخصص">A tailored approach</span>
                            <h2 data-locale-en="{{ $showcaseEn['sectionTitle'] ?? 'A clear plan for the work' }}" data-locale-ar="{{ $showcaseAr['sectionTitle'] ?? ($showcaseEn['sectionTitle'] ?? 'A clear plan for the work') }}">{{ $showcaseEn['sectionTitle'] ?? 'A clear plan for the work' }}</h2>
                        </div>
                        <p data-locale-en="We shape the plan around the risks, users and systems specific to this service." data-locale-ar="نصمم الخطة وفق المخاطر والمستخدمين والأنظمة الخاصة بهذه الخدمة.">We shape the plan around the risks, users and systems specific to this service.</p>
                    </div>
                    <div class="service-steps service-steps--{{ $slug }}">
                        @foreach ($showcaseEn['steps'] ?? [] as $index => $step)
                            <article class="service-step" data-reveal="{{ $index * 70 }}">
                                <span class="service-step__number">{{ $step[0] }}</span>
                                <div>
                                    <h3 data-locale-en="{{ $step[1] }}" data-locale-ar="{{ $showcaseAr['steps'][$index][1] ?? $step[1] }}">{{ $step[1] }}</h3>
                                    <p data-locale-en="{{ $step[2] }}" data-locale-ar="{{ $showcaseAr['steps'][$index][2] ?? $step[2] }}">{{ $step[2] }}</p>
                                </div>
                                @if ($index < count($showcaseEn['steps'] ?? []) - 1)
                                    <span class="service-step__connector"><x-marketing.app-icon name="arrow-right" :size="17" /></span>
                                @endif
                            </article>
                        @endforeach
                    </div>
                    @if (! empty($contentEn['useCases']))
                        <div class="service-uses" data-reveal="180">
                            <span data-locale-en="Typical project fit" data-locale-ar="أمثلة على المشاريع المناسبة">Typical project fit</span>
                            <ul>
                                @foreach ($contentEn['useCases'] as $index => $useCase)
                                    <li>
                                        <x-marketing.app-icon name="check-circle" :size="17" />
                                        <span data-locale-en="{{ $useCase }}" data-locale-ar="{{ $contentAr['useCases'][$index] ?? $useCase }}">{{ $useCase }}</span>
                                    </li>
                                @endforeach
                            </ul>
                        </div>
                    @endif
                </div>
            </section>

            @if (! empty($contentEn['faqs']))
                <section class="section service-faq surface-elev">
                    <div class="container service-faq__grid">
                        <div>
                            <span class="section-eyebrow" data-locale-en="Service questions" data-locale-ar="أسئلة حول الخدمة">Service questions</span>
                            <h2 data-locale-en="Details before you decide" data-locale-ar="تفاصيل تساعدك على اتخاذ القرار">Details before you decide</h2>
                            <p data-locale-en="Tell us where you are today and we’ll help you choose a sensible next step." data-locale-ar="أخبرنا عن وضعك الحالي وسنساعدك في اختيار الخطوة المناسبة.">Tell us where you are today and we’ll help you choose a sensible next step.</p>
                        </div>
                        <div class="service-faq__items">
                            @foreach ($contentEn['faqs'] as $index => $faq)
                                <details class="service-faq__item">
                                    <summary>
                                        <span data-locale-en="{{ $faq['question'] }}" data-locale-ar="{{ $contentAr['faqs'][$index]['question'] ?? $faq['question'] }}">{{ $faq['question'] }}</span>
                                        <x-marketing.app-icon name="plus" :size="18" />
                                    </summary>
                                    <p data-locale-en="{{ $faq['answer'] }}" data-locale-ar="{{ $contentAr['faqs'][$index]['answer'] ?? $faq['answer'] }}">{{ $faq['answer'] }}</p>
                                </details>
                            @endforeach
                        </div>
                    </div>
                </section>
            @endif

            @if ($relatedServices->isNotEmpty())
                <section class="section service-related">
                    <div class="container">
                        <div class="service-related__head">
                            <div>
                                <span class="section-eyebrow" data-locale-en="Connected expertise" data-locale-ar="خبرات تكمل بعضها">Connected expertise</span>
                                <h2 data-locale-en="Services that pair well with this" data-locale-ar="خدمات تكمل هذه الخدمة">Services that pair well with this</h2>
                            </div>
                            <a href="{{ route('services') }}" class="link-arrow">
                                <span data-locale-en="All services" data-locale-ar="جميع الخدمات">All services</span>
                                <x-marketing.app-icon name="arrow-right" />
                            </a>
                        </div>
                        <div class="grid grid-3">
                            @foreach ($relatedServices as $index => $relatedService)
                                <a href="{{ route('service-detail', ['slug' => $relatedService['slug']]) }}" class="service-card" data-reveal="{{ $index * 60 }}">
                                    <x-marketing.app-icon :name="$relatedService['icon'] ?? 'code'" />
                                    <h3>{{ $relatedService['title'] }}</h3>
                                    <p>{{ $relatedService['short'] }}</p>
                                    <span class="link-arrow" data-locale-en="Explore service" data-locale-ar="استكشف الخدمة">Explore service</span>
                                </a>
                            @endforeach
                        </div>
                    </div>
                </section>
            @endif

            <x-marketing.cta-band
                eyebrow="Ready to talk {{ strtolower($service['title']) }}?"
                eyebrow-ar="هل تريد التحدث عن {{ $arabicTitles[$slug] ?? $service['title'] }}؟"
                title="Let’s plan the right next step"
                title-ar="لنخطط للخطوة المناسبة"
                text="Book a free consultation to discuss your goals, constraints and the best way to move this work forward."
                text-ar="احجز استشارة مجانية لمناقشة أهدافك وقيودك وأفضل طريقة للمضي قدمًا."
                primary-label="Book a consultation"
                primary-label-ar="احجز استشارة"
                primary-to="{{ route('consultation') }}"
                secondary-label="View our work"
                secondary-label-ar="شاهد أعمالنا"
                secondary-to="{{ route('work') }}"
            />
        </main>
    @endif
@endsection
