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
            $localized = static fn (string $english, ?string $arabic = null): string => session('locale', 'en') === 'ar'
                ? ($arabic ?? $english)
                : $english;
        @endphp

        <main class="service-detail service-detail--{{ $slug }}">
            <section class="service-hero">
                <div class="service-hero__glow" aria-hidden="true"></div>
                <div class="container">
                    <nav class="breadcrumbs" aria-label="Breadcrumb" data-reveal>
                        <a href="{{ route('home') }}">{{ $localized('Home', 'الرئيسية') }}</a>
                        <span class="sep">/</span>
                        <a href="{{ route('services') }}">{{ $localized('Services', 'الخدمات') }}</a>
                        <span class="sep">/</span>
                        <span aria-current="page">{{ $localized($service['title'], $arabicTitles[$slug] ?? $service['title']) }}</span>
                    </nav>

                    <div class="service-hero__grid">
                        <div class="service-hero__copy">
                            <span class="service-kicker" data-reveal>
                                <x-marketing.app-icon :name="$service['icon'] ?? 'code'" :size="17" />
                                <span>{{ $localized($showcaseEn['eyebrow'] ?? 'Our services', $showcaseAr['eyebrow'] ?? ($showcaseEn['eyebrow'] ?? 'Our services')) }}</span>
                            </span>
                            <h1 class="display" data-reveal="60">
                                <span>{{ $localized($showcaseEn['heading'] ?? $service['title'], $showcaseAr['heading'] ?? ($showcaseEn['heading'] ?? $service['title'])) }}</span>
                            </h1>
                            <p class="lead" data-reveal="120">
                                <span>{{ $localized($showcaseEn['description'] ?? $service['short'], $showcaseAr['description'] ?? ($showcaseEn['description'] ?? $service['short'])) }}</span>
                            </p>
                            <div class="btn-group" data-reveal="180">
                                <a href="{{ route('consultation') }}#book" class="btn btn--primary btn--lg">
                                    <span>{{ $localized('Plan this service', 'ناقش هذه الخدمة') }}</span>
                                    <span class="icon-arrow"><x-marketing.app-icon name="arrow-right" /></span>
                                </a>
                                <a href="{{ route('work') }}" class="btn btn--ghost btn--lg">{{ $localized('See our work', 'شاهد أعمالنا') }}</a>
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
                                    <strong>{{ $localized($metric[0], $showcaseAr['metrics'][$index][0] ?? $metric[0]) }}</strong>
                                    <span>{{ $localized($metric[1], $showcaseAr['metrics'][$index][1] ?? $metric[1]) }}</span>
                                </article>
                            @endforeach
                        </div>
                    @endif
                </div>
            </section>

            <section class="section service-story">
                <div class="container service-story__grid">
                    <div class="service-story__intro" data-reveal>
                        <span class="section-eyebrow">{{ $localized('The opportunity', 'الفرصة') }}</span>
                        <h2>{{ $localized($showcaseEn['sectionTitle'] ?? $service['title'], $showcaseAr['sectionTitle'] ?? ($showcaseEn['sectionTitle'] ?? $service['title'])) }}</h2>
                        <p>{{ $localized($showcaseEn['sectionCopy'] ?? $service['solution'], $showcaseAr['sectionCopy'] ?? ($showcaseEn['sectionCopy'] ?? $service['solution'])) }}</p>
                        <p class="service-story__overview">{{ $localized($contentEn['overview'] ?? $service['short'], $contentAr['overview'] ?? ($contentEn['overview'] ?? $service['short'])) }}</p>
                    </div>
                    <div class="service-outcomes" data-reveal="100">
                        <h3>{{ $localized('What changes for your team', 'ما الذي سيتغير لفريقك') }}</h3>
                        @foreach ($contentEn['outcomes'] ?? [] as $index => $outcome)
                            <article class="service-outcome">
                                <span>{{ str_pad((string) ($index + 1), 2, '0', STR_PAD_LEFT) }}</span>
                                <p>{{ $localized($outcome, $contentAr['outcomes'][$index] ?? $outcome) }}</p>
                                <x-marketing.app-icon name="arrow-up-right" :size="18" />
                            </article>
                        @endforeach
                    </div>
                </div>
            </section>

            <section class="section service-capabilities surface-elev">
                <div class="container service-capabilities__grid">
                    <div class="service-capabilities__heading" data-reveal>
                        <span class="section-eyebrow">{{ $localized('What we deliver', 'ما نقدمه') }}</span>
                        <h2>{{ $localized('The right capabilities for this work', 'القدرات المناسبة لهذا العمل') }}</h2>
                        <p>{{ $localized($service['solution'], $serviceArabic['solution'] ?? $service['solution']) }}</p>
                        <div class="service-capabilities__stack">
                            <span>{{ $localized('Typical technologies', 'تقنيات مستخدمة') }}</span>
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
                                <h3>{{ $localized($feature, $featuresAr[$index] ?? $feature) }}</h3>
                            </article>
                        @endforeach
                    </div>
                </div>
            </section>

            <section class="section service-approach">
                <div class="container">
                    <div class="service-approach__head" data-reveal>
                        <div>
                            <span class="section-eyebrow">{{ $localized('A tailored approach', 'نهج مخصص') }}</span>
                            <h2>{{ $localized($showcaseEn['sectionTitle'] ?? 'A clear plan for the work', $showcaseAr['sectionTitle'] ?? ($showcaseEn['sectionTitle'] ?? 'A clear plan for the work')) }}</h2>
                        </div>
                        <p>{{ $localized('We shape the plan around the risks, users and systems specific to this service.', 'نصمم الخطة وفق المخاطر والمستخدمين والأنظمة الخاصة بهذه الخدمة.') }}</p>
                    </div>
                    <div class="service-steps service-steps--{{ $slug }}">
                        @foreach ($showcaseEn['steps'] ?? [] as $index => $step)
                            <article class="service-step" data-reveal="{{ $index * 70 }}">
                                <span class="service-step__number">{{ $step[0] }}</span>
                                <div>
                                    <h3>{{ $localized($step[1], $showcaseAr['steps'][$index][1] ?? $step[1]) }}</h3>
                                    <p>{{ $localized($step[2], $showcaseAr['steps'][$index][2] ?? $step[2]) }}</p>
                                </div>
                                @if ($index < count($showcaseEn['steps'] ?? []) - 1)
                                    <span class="service-step__connector"><x-marketing.app-icon name="arrow-right" :size="17" /></span>
                                @endif
                            </article>
                        @endforeach
                    </div>
                    @if (! empty($contentEn['useCases']))
                        <div class="service-uses" data-reveal="180">
                            <span>{{ $localized('Typical project fit', 'أمثلة على المشاريع المناسبة') }}</span>
                            <ul>
                                @foreach ($contentEn['useCases'] as $index => $useCase)
                                    <li>
                                        <x-marketing.app-icon name="check-circle" :size="17" />
                                        <span>{{ $localized($useCase, $contentAr['useCases'][$index] ?? $useCase) }}</span>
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
                            <span class="section-eyebrow">{{ $localized('Service questions', 'أسئلة حول الخدمة') }}</span>
                            <h2>{{ $localized('Details before you decide', 'تفاصيل تساعدك على اتخاذ القرار') }}</h2>
                            <p>{{ $localized('Tell us where you are today and we’ll help you choose a sensible next step.', 'أخبرنا عن وضعك الحالي وسنساعدك في اختيار الخطوة المناسبة.') }}</p>
                        </div>
                        <div class="service-faq__items">
                            @foreach ($contentEn['faqs'] as $index => $faq)
                                <details class="service-faq__item">
                                    <summary>
                                        <span>{{ $localized($faq['question'], $contentAr['faqs'][$index]['question'] ?? $faq['question']) }}</span>
                                        <x-marketing.app-icon name="plus" :size="18" />
                                    </summary>
                                    <p>{{ $localized($faq['answer'], $contentAr['faqs'][$index]['answer'] ?? $faq['answer']) }}</p>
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
                                <span class="section-eyebrow">{{ $localized('Connected expertise', 'خبرات تكمل بعضها') }}</span>
                                <h2>{{ $localized('Services that pair well with this', 'خدمات تكمل هذه الخدمة') }}</h2>
                            </div>
                            <a href="{{ route('services') }}" class="link-arrow">
                                <span>{{ $localized('All services', 'جميع الخدمات') }}</span>
                                <x-marketing.app-icon name="arrow-right" />
                            </a>
                        </div>
                        <div class="grid grid-3">
                            @foreach ($relatedServices as $index => $relatedService)
                                <a href="{{ route('service-detail', ['slug' => $relatedService['slug']]) }}" class="service-card" data-reveal="{{ $index * 60 }}">
                                    <x-marketing.app-icon :name="$relatedService['icon'] ?? 'code'" />
                                    <h3>{{ $relatedService['title'] }}</h3>
                                    <p>{{ $relatedService['short'] }}</p>
                                    <span class="link-arrow">{{ $localized('Explore service', 'استكشف الخدمة') }}</span>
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
