@php
    $title = match ($page) {
        'home' => 'Custom Web, Mobile and AI Software Development',
        'about' => 'About Us',
        'services' => 'Our Services',
        'service' => $service['title'] ?? 'Service',
        'work' => 'Our Work',
        'project' => $project['name'] ?? $project['title'] ?? 'Project',
        'academy' => 'Infinicode Academy',
        'course' => $course['title'] ?? 'Course',
        'engineers' => 'Hire Software Engineers',
        'engineer' => isset($engineer['title']) ? 'Hire '.$engineer['title'] : 'Engineering Role',
        'faq' => 'Frequently Asked Questions',
        'resources' => 'Resources and Guides',
        'reviews' => 'Client and Student Reviews',
        'technologies' => 'Technologies We Use',
        'student-projects' => 'Student Projects',
        'careers' => 'Careers',
        'privacy-policy' => 'Privacy Policy',
        'terms-conditions' => 'Terms & Conditions',
        'not-found' => 'Page Not Found',
        default => str($page)->replace('-', ' ')->title()->toString(),
    };
    $description = $description ?? match ($page) {
        'home' => 'Infinicode System builds custom web, mobile, SaaS, CRM, POS, API, and AI software for growing businesses.',
        'about' => 'Meet the people, values, and experience behind Infinicode System.',
        'services' => 'Explore custom software engineering, mobile, AI, CRM, ERP, and product delivery services.',
        'service' => $service['short'] ?? 'Explore how Infinicode System can help your business.',
        'work' => 'Explore software products and digital platforms delivered by Infinicode System.',
        'project' => $project['summary'] ?? 'Learn about a software project delivered by Infinicode System.',
        'academy' => 'Practical technology courses built around real projects and software team workflows.',
        'course' => $course['tagline'] ?? 'Explore a practical technology course from Infinicode Academy.',
        'engineers' => 'Find flexible software engineering talent for your product and delivery needs.',
        'engineer' => $engineer['short'] ?? 'Explore engineering talent available for your team.',
        'faq' => 'Answers to common questions about our services, delivery, and academy.',
        'resources' => 'Practical guides, checklists, templates, and tools for software teams.',
        'reviews' => 'Read feedback from clients and students who have worked with Infinicode System.',
        'technologies' => 'Explore the technologies and platforms used by our engineering teams.',
        'student-projects' => 'Browse projects created by students at Infinicode Academy.',
        'careers' => 'Learn about the values and opportunities at Infinicode System.',
        'privacy-policy' => 'How Infinicode System handles information submitted through this website.',
        'terms-conditions' => 'Terms for using the Infinicode System website and contacting our team.',
        'not-found' => 'The page you requested could not be found.',
        default => 'Infinicode System builds custom digital products and software for growing businesses.',
    };
@endphp
@extends('layouts.marketing', ['title' => $title.' | Infinicode System', 'description' => $description])

@section('content')
@if ($page === 'home')
    <div class="home">
        <section class="hero">
            <div class="container hero__layout">
                <div class="hero__content">
                    <h1 class="display hero__title" data-reveal="80">Smart Software<br>Real Growth</h1>
                    <p class="lead hero__lead" data-reveal="160">Infinicode System designs, builds and scales web, mobile and AI products — from first prototype to production. A senior team, fixed timelines and honest communication, start to finish.</p>
                    <div class="btn-group hero__cta" data-reveal="240">
                        <a href="{{ route('contact') }}" class="btn btn--primary btn--lg">Start a Project <span aria-hidden="true">→</span></a>
                        <a href="{{ route('work') }}" class="btn btn--ghost btn--lg">View Our Work</a>
                    </div>
                    <ul class="hero__points" data-reveal="320">
                        <li>✓ Senior engineers, direct communication</li>
                        <li>✓ Clear scope and delivery milestones</li>
                        <li>✓ Support beyond launch</li>
                    </ul>
                </div>
                <div class="hero__visual" aria-hidden="true">
                    <span class="hv-numeral">50<sup>+</sup></span>
                    <div class="hv-chip hv-chip--top"><strong>50+</strong><span>Projects delivered</span></div>
                    <div class="hv-chip hv-chip--right"><strong>98%</strong><span>On-time rate</span></div>
                    <div class="hv-chip hv-chip--bottom"><strong>5.0</strong><span>Avg. client rating</span></div>
                    <div class="hv-chip hv-chip--left"><strong>6+</strong><span>Years in market</span></div>
                </div>
            </div>
        </section>

        <section class="section section--tight surface-elev stats-band">
            <div class="container">
                <p class="eyebrow eyebrow--center">By the numbers</p>
                <div class="grid grid-4 stats-band__grid">
                    @foreach ($stats as $stat)
                        <article class="stat-item"><strong>{{ $stat['value'] }}{{ $stat['suffix'] ?? '' }}</strong><span>{{ $stat['label'] }}</span></article>
                    @endforeach
                </div>
            </div>
        </section>

        <section class="section">
            <div class="container">
                <div class="between services__head"><div class="section-head"><p class="eyebrow">What we do</p><h2>End-to-end product engineering</h2><p>From first prototype to production scale — one senior team across the whole stack.</p></div><a href="{{ route('services') }}" class="btn btn--ghost services__head-cta">All Services →</a></div>
                <div class="grid grid-3">
                    @foreach ($homeServices as $serviceItem)
                        <article class="card service-card"><span class="icon-tile">@include('components.marketing.app-icon', ['name' => $serviceItem['icon'] ?? 'code'])</span><h3 class="service-card__title">{{ $serviceItem['title'] }}</h3><p class="service-card__text">{{ $serviceItem['short'] ?? '' }}</p><a class="service-card__link" href="{{ route('service-detail', $serviceItem['slug']) }}">Explore service →</a></article>
                    @endforeach
                </div>
            </div>
        </section>

        <section class="section surface-elev">
            <div class="container"><div class="section-head section-head--center"><p class="eyebrow">Selected work</p><h2>Products we’ve helped bring to life</h2><p>A look at products designed, built and launched across web, mobile, e-commerce, AI and more.</p></div>
                <div class="grid grid-3">
                    @foreach ($featuredProjects as $projectItem)
                        <article class="project-card">
                            @if (!empty($projectItem['image']))<a class="project-card__media" href="{{ route('work-detail', $projectItem['slug']) }}"><img src="{{ asset(ltrim($projectItem['image'], '/')) }}" alt="{{ $projectItem['name'] ?? $projectItem['title'] ?? 'Project' }}" loading="lazy"></a>@endif
                            <div class="project-card__body"><span class="project-card__cat">{{ $projectItem['category'] ?? '' }}</span><h3 class="project-card__title">{{ $projectItem['name'] ?? $projectItem['title'] ?? '' }}</h3><p class="project-card__summary">{{ $projectItem['summary'] ?? '' }}</p><a href="{{ route('work-detail', $projectItem['slug']) }}" class="project-card__foot">View case study →</a></div>
                        </article>
                    @endforeach
                </div>
            </div>
        </section>

        <section class="section">
            <div class="container"><div class="section-head"><p class="eyebrow">Why Infinicode System</p><h2>A partner you can actually build with</h2><p>Senior engineering and honest communication — software that works, on a timeline you can trust.</p></div>
                <div class="grid grid-3">@foreach ($differentiators as $item)<article class="card why-card"><span class="icon-tile">@include('components.marketing.app-icon', ['name' => $item['icon'] ?? 'check'])</span><h3 class="why-card__title">{{ $item['title'] }}</h3><p class="why-card__text">{{ $item['text'] }}</p></article>@endforeach</div>
            </div>
        </section>

        <section class="section surface-elev process"><div class="container"><div class="section-head section-head--center"><p class="eyebrow">How we work</p><h2>A proven delivery process</h2><p>Transparent, collaborative and built around your goals — from first call to long-term support.</p></div>
            <div class="grid grid-3 process__grid">@foreach ($processSteps as $step)<article class="process-step"><span class="big-number process-step__no">{{ $step['no'] ?? $loop->iteration }}</span><h3 class="process-step__title">{{ $step['title'] }}</h3><p class="process-step__text">{{ $step['text'] }}</p></article>@endforeach</div>
        </div></section>

        <section class="section surface-elev testi-section">
            <div class="container">
                <div class="testi-head">
                    <div class="section-head">
                        <p class="eyebrow">What clients say</p>
                        <h2>Trusted by the teams we work with</h2>
                        <p>Real reviews from clients and students we have worked with.</p>
                    </div>
                </div>
                <div class="testi-slider" role="list" aria-label="Client testimonials" tabindex="0">
                    @foreach ($clientTestimonials as $item)
                        @php
                            $initials = collect(preg_split('/\s+/', trim($item['name'] ?? '?')) ?: [])
                                ->filter()
                                ->take(2)
                                ->map(static fn (string $word): string => mb_strtoupper(mb_substr($word, 0, 1)))
                                ->implode('');
                        @endphp
                        <div class="testi-slide" id="testimonial-{{ $loop->iteration }}" role="listitem">
                            <figure class="testimonial card">
                                <div class="testimonial__top">
                                    <span class="testimonial__quote">
                                        @include('components.marketing.app-icon', ['name' => 'quote', 'size' => 30])
                                    </span>
                                    <span class="testimonial__stars" aria-label="{{ $item['rating'] ?? 5 }} out of 5 stars">
                                        @for ($star = 0; $star < ($item['rating'] ?? 5); $star++)
                                            @include('components.marketing.app-icon', ['name' => 'star', 'size' => 16])
                                        @endfor
                                    </span>
                                </div>
                                <blockquote class="testimonial__text">{{ $item['quote'] }}</blockquote>
                                <figcaption class="testimonial__foot">
                                    <span class="testimonial__avatar" aria-hidden="true">{{ $initials }}</span>
                                    <span class="testimonial__who">
                                        <span class="testimonial__name">{{ $item['name'] }}</span>
                                        <span class="testimonial__role">{{ $item['title'] }}@if (!empty($item['company'])), {{ $item['company'] }}@endif</span>
                                        @if (!empty($item['location']))
                                            <span class="testimonial__location">
                                                @if (!empty($item['flag']))
                                                    <span class="testimonial__flag">{{ $item['flag'] }}</span>
                                                @endif
                                                {{ $item['location'] }}
                                            </span>
                                        @endif
                                    </span>
                                </figcaption>
                            </figure>
                        </div>
                    @endforeach
                </div>
                <nav class="testi-pagination" aria-label="Choose testimonial">
                    @foreach ($clientTestimonials as $item)
                        <a href="#testimonial-{{ $loop->iteration }}" aria-label="Show testimonial {{ $loop->iteration }}"></a>
                    @endforeach
                </nav>
            </div>
        </section>

        <section class="section surface-elev"><div class="container"><div class="between services__head"><div class="section-head"><p class="eyebrow">Insights</p><h2>From the Infinicode blog</h2><p>Practical thinking on building, shipping and scaling software.</p></div><a href="{{ route('blog') }}" class="btn btn--ghost services__head-cta">All Articles →</a></div><div class="grid grid-3">@foreach ($recentPosts as $post)<article class="card"><span class="eyebrow">{{ $post['category'] }}</span><h3>{{ $post['title'] }}</h3><p>{{ $post['excerpt'] }}</p><a href="{{ route('blog-post', $post['slug']) }}">Read the guide →</a></article>@endforeach</div></div></section>
        <section class="section"><div class="container"><div class="conversion-band"><div><p class="eyebrow">Have a project in mind?</p><h2>Let’s turn a clear idea into useful software.</h2></div><a class="btn btn--primary btn--lg" href="{{ route('consultation') }}">Book a consultation →</a></div></div></section>
    </div>
@elseif ($page === 'about')
    <section class="page-hero page-hero--compact"><div class="container"><p class="eyebrow">About Infinicode System</p><h1 class="display">A team built around your outcomes</h1><p class="lead">We design, build and support digital products with the clarity and ownership that growing businesses need.</p></div></section>
    <section class="section"><div class="container"><div class="story">
        <div class="story__text"><p class="eyebrow">Our story</p><h2 class="h2">Small teams. Senior ownership. Useful software.</h2><p>We work as an extension of your team: understanding the problem, proposing practical solutions, and taking responsibility for delivery.</p><p>Our work spans custom software, web and mobile applications, integrations, and hands-on technology training.</p><ul class="feature-list story__list"><li>✓ Clear scope and honest trade-offs</li><li>✓ Direct access to the people building your product</li><li>✓ A focus on maintainable delivery and long-term ownership</li></ul><a href="{{ route('contact') }}" class="story__link">Talk with our team →</a></div>
        <aside class="story__stats card"><div class="story__stats-head"><h2>Our work, by the numbers</h2></div><div class="story__stats-grid">@foreach ($stats as $stat)<div class="stat-item"><strong>{{ $stat['value'] }}{{ $stat['suffix'] ?? '' }}</strong><span>{{ $stat['label'] }}</span></div>@endforeach</div></aside>
    </div></div></section>
    <section class="section surface-elev"><div class="container"><div class="section-head section-head--center"><p class="eyebrow">Our values</p><h2>The values that shape how we work</h2></div><div class="grid grid-3">@foreach ($values as $value)<article class="card value"><span class="icon-tile">@include('components.marketing.app-icon', ['name' => $value['icon']])</span><h3 class="value__title">{{ $value['title'] }}</h3><p class="value__text">{{ $value['text'] }}</p></article>@endforeach</div></div></section>
    <section class="section"><div class="container"><div class="section-head"><p class="eyebrow">Our journey</p><h2>Growing with our clients and community</h2></div><ol class="timeline">@foreach ($timeline as $item)<li class="timeline__item"><div class="timeline__marker"><span class="timeline__dot"></span></div><div><span class="timeline__year">{{ $item['year'] }}</span><h3 class="timeline__title">{{ $item['title'] }}</h3><p class="timeline__text">{{ $item['text'] }}</p></div></li>@endforeach</ol></div></section>
    <section class="section surface-elev"><div class="container"><div class="section-head section-head--center"><p class="eyebrow">The people behind the work</p><h2>Meet our team</h2></div><div class="grid grid-4 team-grid">@foreach ($team as $member)<article class="member card"><div class="member__photo"><img src="{{ asset(ltrim($member['image'], '/')) }}" alt="{{ $member['name'] }}" loading="lazy"></div><h3 class="member__name">{{ $member['name'] }}</h3><p class="member__role">{{ $member['role'] }}</p>@if (!empty($member['linkedin']))<a class="member__linkedin" href="{{ $member['linkedin'] }}" target="_blank" rel="noopener noreferrer" aria-label="Connect with {{ $member['name'] }} on LinkedIn">LinkedIn ↗</a>@endif</article>@endforeach</div></div></section>
@elseif ($page === 'services')
    <section class="page-hero page-hero--compact"><div class="container"><p class="eyebrow">What we do</p><h1 class="display">Software services for the work ahead</h1><p class="lead">From product discovery to reliable releases, choose the capabilities that fit your business.</p></div></section>
    <section class="section"><div class="container"><div class="grid grid-3">@foreach ($services as $item)<article class="card service-card"><span class="icon-tile">@include('components.marketing.app-icon', ['name' => $item['icon'] ?? 'code'])</span><h2 class="service-card__title">{{ $item['title'] }}</h2><p class="service-card__text">{{ $item['short'] ?? '' }}</p><a class="service-card__link" href="{{ route('service-detail', $item['slug']) }}">Learn more →</a></article>@endforeach</div></div></section>
@elseif ($page === 'service')
    @if ($service)
        <section class="page-hero page-hero--compact"><div class="container"><nav class="breadcrumbs"><a href="{{ route('home') }}">Home</a><span class="sep">/</span><a href="{{ route('services') }}">Services</a><span class="sep">/</span><span>{{ $service['title'] }}</span></nav><p class="eyebrow">Software engineering service</p><h1 class="display">{{ $service['title'] }}</h1><p class="lead">{{ $service['short'] ?? '' }}</p><div class="btn-group"><a href="{{ route('consultation') }}" class="btn btn--primary btn--lg">Discuss your project →</a><a href="{{ route('work') }}" class="btn btn--ghost btn--lg">View our work</a></div></div></section>
        <section class="section"><div class="container"><div class="story"><div><p class="eyebrow">The challenge</p><h2 class="h2">Built around your business</h2><p>{{ $service['problem'] ?? '' }}</p></div><div><p class="eyebrow">Our approach</p><p>{{ $service['solution'] ?? '' }}</p></div></div></div></section>
        <section class="section surface-elev"><div class="container"><div class="section-head"><p class="eyebrow">What we deliver</p><h2>Capabilities shaped to your needs</h2></div><div class="grid grid-3">@foreach (($service['features'] ?? []) as $feature)<article class="card"><span class="icon-tile">✓</span><h3>{{ $feature }}</h3></article>@endforeach</div>@if (!empty($service['tech']))<div class="cluster" style="margin-top:2rem">@foreach ($service['tech'] as $technology)<span class="tag">{{ $technology }}</span>@endforeach</div>@endif</div></section>
    @else
        @include('components.marketing.not-found-inline', ['title' => 'This service was not found', 'text' => 'Explore our other software services.', 'backTo' => route('services'), 'backLabel' => 'All services'])
    @endif
@elseif ($page === 'work')
    <section class="page-hero page-hero--compact work-page-hero"><div class="container"><p class="eyebrow">Selected work</p><h1 class="display">Products built to solve real problems</h1><p class="lead">Explore platforms, applications and integrations delivered with our clients.</p></div></section>
    <section class="section work-page"><div class="container"><nav class="work-filter-bar" aria-label="Filter projects">@foreach ($projectCategories as $category)<a href="{{ $category === 'All' ? route('work') : route('work', ['category' => $category]) }}" class="filter-chip {{ $selectedCategory === $category ? 'filter-chip--active' : '' }}" @if ($selectedCategory === $category) aria-current="page" @endif>{{ $category }}</a>@endforeach</nav><div class="grid grid-3 work-list">@foreach ($projects as $item)<article class="project-card">@if (!empty($item['image']))<a class="project-card__media" href="{{ route('work-detail', $item['slug']) }}"><img src="{{ asset(ltrim($item['image'], '/')) }}" alt="{{ $item['name'] ?? $item['title'] ?? 'Project' }}" loading="lazy"></a>@endif<div class="project-card__body"><span class="project-card__cat">{{ $item['category'] ?? '' }}</span><h2 class="project-card__title">{{ $item['name'] ?? $item['title'] ?? '' }}</h2><p class="project-card__summary">{{ $item['summary'] ?? '' }}</p><a class="project-card__foot" href="{{ route('work-detail', $item['slug']) }}">View case study →</a></div></article>@endforeach</div></div></section>
@elseif ($page === 'project')
    @if ($project)
        <section class="page-hero page-hero--compact"><div class="container"><nav class="breadcrumbs"><a href="{{ route('home') }}">Home</a><span class="sep">/</span><a href="{{ route('work') }}">Our Work</a><span class="sep">/</span><span>{{ $project['name'] ?? $project['title'] }}</span></nav><p class="eyebrow">{{ $project['category'] ?? 'Case study' }}</p><h1 class="display work-detail__title">{{ $project['name'] ?? $project['title'] }}</h1><p class="lead">{{ $project['summary'] ?? '' }}</p></div></section>
        <section class="section"><div class="container work-detail__body">@if (!empty($project['image']))<figure class="work-detail__media"><img src="{{ asset(ltrim($project['image'], '/')) }}" alt="{{ $project['name'] ?? $project['title'] }}"></figure>@endif<div class="grid grid-2"><article><p class="eyebrow">The challenge</p><h2>What needed to change</h2><p>{{ $project['challenge'] ?? '' }}</p></article><article><p class="eyebrow">The solution</p><h2>How we delivered</h2><p>{{ $project['solution'] ?? '' }}</p></article></div>@if (!empty($project['results']))<div class="section-head"><p class="eyebrow">Outcomes</p><h2>Results delivered</h2></div><ul class="feature-list">@foreach ($project['results'] as $result)<li>✓ {{ $result }}</li>@endforeach</ul>@endif
            @foreach (($project['featureGroups'] ?? []) as $group)<section class="section"><h2>{{ $group['title'] }}</h2><ul class="feature-list">@foreach ($group['items'] as $item)<li>✓ {{ $item }}</li>@endforeach</ul></section>@endforeach
        </div></section>
    @else
        @include('components.marketing.not-found-inline', ['title' => 'That project was not found', 'text' => 'Browse our delivered work and case studies.', 'backTo' => route('work'), 'backLabel' => 'All work'])
    @endif
@elseif ($page === 'academy')
    <section class="page-hero academy-hero"><div class="container academy-hero__inner"><p class="eyebrow">Infinicode Academy</p><h1 class="display">Learn by building real projects</h1><p class="lead">Practical, mentor-led training built around the tools and teamwork used in modern software delivery.</p><div class="btn-group"><a href="#courses" class="btn btn--primary btn--lg">Explore courses →</a><a href="{{ route('contact', ['topic' => 'Infinicode Academy — Enrollment']) }}#enroll" class="btn btn--ghost btn--lg">Ask about enrollment</a></div><div class="grid grid-4 academy-hero__stats">@foreach ($academyStats as $stat)<article class="stat-item"><strong>{{ $stat['value'] }}{{ $stat['suffix'] ?? '' }}</strong><span>{{ $stat['label'] }}</span></article>@endforeach</div></div></section>
    <section id="courses" class="section"><div class="container"><div class="section-head section-head--center"><p class="eyebrow">Our courses</p><h2>Choose your learning path</h2></div><div class="grid grid-3 course-blocks">@foreach ($courses as $item)<article class="card course-card">@if (!empty($item['image']))<div class="project-card__media"><img src="{{ asset(ltrim($item['image'], '/')) }}" alt="{{ $item['title'] }}" loading="lazy"></div>@endif<div class="course-card__top"><span class="icon-tile">@include('components.marketing.app-icon', ['name' => $item['icon'] ?? 'code'])</span><span class="badge">{{ $item['level'] ?? '' }}</span></div><h3 class="course-card__title">{{ $item['title'] }}</h3><p class="course-card__tagline">{{ $item['tagline'] ?? '' }}</p><ul class="course-card__meta"><li>{{ $item['duration'] ?? '' }}</li><li>{{ $item['mode'] ?? '' }}</li></ul><a href="{{ route('course-detail', $item['slug']) }}" class="btn btn--ghost">Course details →</a></article>@endforeach</div></div></section>
    @if (!empty($studentProjects))<section class="section surface-elev"><div class="container"><div class="section-head"><p class="eyebrow">Learn by doing</p><h2>Student projects</h2></div><div class="grid grid-3">@foreach ($studentProjects as $item)<article class="card"><h3>{{ $item['title'] }}</h3><p>{{ $item['course'] ?? '' }} · {{ $item['student'] ?? '' }}</p><a href="{{ route('student-projects') }}">Explore student work →</a></article>@endforeach</div></div></section>@endif
    <section class="section surface-elev"><div class="container"><div class="section-head"><p class="eyebrow">Student experiences</p><h2>What our learners say</h2></div><div class="grid grid-3">@foreach ($studentTestimonials as $item)<article class="card testimonial"><p>“{{ $item['quote'] }}”</p><strong>{{ $item['name'] }}</strong><span>{{ $item['title'] }}, {{ $item['company'] }}</span></article>@endforeach</div></div></section>
@elseif ($page === 'course')
    @if ($course)
        <section class="page-hero course-hero"><div class="bg-grid" aria-hidden="true"></div><div class="bg-glow course-hero__glow" aria-hidden="true"></div><div class="container course-hero__inner"><nav class="breadcrumbs"><a href="{{ route('home') }}">Home</a><span class="sep">/</span><a href="{{ route('academy') }}">Academy</a><span class="sep">/</span><span>{{ $course['title'] }}</span></nav><div class="course-hero__head"><span class="icon-tile">@include('components.marketing.app-icon', ['name' => $course['icon'] ?? 'code'])</span><span class="badge">Infinicode Academy</span></div><h1 class="display course-hero__title">{{ $course['title'] }}</h1><p class="lead">{{ $course['tagline'] ?? '' }}</p><ul class="course-hero__meta"><li>{{ $course['level'] ?? '' }}</li><li>{{ $course['duration'] ?? '' }}</li><li>{{ $course['mode'] ?? '' }}</li><li>{{ $course['projects'] ?? 0 }} projects</li></ul><a href="{{ route('contact', ['topic' => 'Infinicode Academy — Enrollment']) }}#enroll" class="btn btn--primary btn--lg">Enquire about enrollment →</a></div></section>
        <section class="section"><div class="container course-body"><div class="grid grid-2"><div class="course-block"><h2 class="h3">Skills you’ll learn</h2><div class="cluster course-skills">@foreach (($course['skills'] ?? []) as $skill)<span class="tag">{{ $skill }}</span>@endforeach</div></div><div class="course-block"><h2 class="h3">Learning outcomes</h2><ul class="course-outcomes">@foreach (($course['outcomes'] ?? []) as $outcome)<li>✓ {{ $outcome }}</li>@endforeach</ul></div></div><aside class="course-instructor card"><span class="course-instructor__label">Your instructor</span><h2 class="course-instructor__name">{{ $course['instructor'] ?? '' }}</h2><p class="course-instructor__role">{{ $course['instructorRole'] ?? '' }}</p></aside><div class="course-detail__actions"><a href="{{ route('contact', ['topic' => 'Infinicode Academy — Enrollment']) }}#enroll" class="btn btn--primary btn--lg">Ask about this course</a><a href="{{ route('academy') }}" class="btn btn--ghost btn--lg">Browse all courses</a></div></div></section>
    @else
        @include('components.marketing.not-found-inline', ['title' => 'That course was not found', 'text' => 'Browse the courses available at Infinicode Academy.', 'backTo' => route('academy'), 'backLabel' => 'All courses'])
    @endif
@elseif ($page === 'engineers')
    <section class="page-hero page-hero--compact"><div class="container"><p class="eyebrow">Flexible engineering talent</p><h1 class="display">Find the skills your team needs</h1><p class="lead">Work with specialists matched to your product, technology stack, and delivery goals.</p></div></section>
    <section class="section"><div class="container"><div class="grid grid-3">@foreach ($team as $member)<article class="card engineer-card"><span class="icon-tile">@include('components.marketing.app-icon', ['name' => $member['icon'] ?? 'code'])</span><h2>{{ $member['title'] ?? $member['name'] ?? 'Engineering role' }}</h2><p>{{ $member['short'] ?? $member['role'] ?? '' }}</p>@if (!empty($member['slug']))<a href="{{ route('engineer-detail', $member['slug']) }}">Explore this role →</a>@endif</article>@endforeach</div></div></section>
    <section class="section surface-elev"><div class="container"><div class="section-head"><p class="eyebrow">How hiring works</p><h2>A simple way to add the right skills</h2></div><div class="grid grid-3">@foreach (($engineerHiringProcess['en'] ?? $engineerHiringProcess) as $step)<article class="card"><span class="big-number">{{ $loop->iteration }}</span><h3>{{ $step['title'] ?? '' }}</h3><p>{{ $step['text'] ?? '' }}</p></article>@endforeach</div></div></section>
@elseif ($page === 'engineer')
    @if ($engineer)
        <section class="page-hero page-hero--compact"><div class="bg-grid" aria-hidden="true"></div><div class="container"><nav class="breadcrumbs"><a href="{{ route('home') }}">Home</a><span class="sep">/</span><a href="{{ route('engineers') }}">Engineers</a><span class="sep">/</span><span>{{ $engineer['title'] }}</span></nav><span class="icon-tile">@include('components.marketing.app-icon', ['name' => $engineer['icon'] ?? 'code'])</span><p class="eyebrow">Flexible engineering talent</p><h1 class="display">Hire {{ $engineer['title'] }}</h1><p class="lead">{{ $engineer['short'] }}</p><div class="btn-group"><a href="{{ route('contact') }}" class="btn btn--primary btn--lg">Discuss this role →</a><a href="{{ route('engineers') }}" class="btn btn--ghost btn--lg">Browse all engineers</a></div></div></section>
        <section class="section"><div class="container engineer-detail__intro-grid"><div><p class="eyebrow">Role overview</p><h2 class="h2">A specialist who fits your team</h2><p class="engineer-detail__overview">{{ $engineer['overview'] }}</p></div><aside class="engineer-detail__capabilities card"><h2>How they can help</h2><ul class="feature-list">@foreach ($engineer['capabilities'] as $capability)<li>✓ {{ $capability }}</li>@endforeach</ul></aside></div></section>
        <section class="section surface-elev"><div class="container"><div class="section-head"><p class="eyebrow">Relevant expertise</p><h2>Tools that match your project</h2></div><div class="cluster">@foreach ($engineer['technologies'] as $technology)<span class="tag">{{ $technology }}</span>@endforeach</div></div></section>
        <section class="section"><div class="container"><div class="section-head"><p class="eyebrow">How hiring works</p><h2>A simple way to add the right skills</h2></div><div class="grid grid-3">@foreach (($engineerHiringProcess['en'] ?? $engineerHiringProcess) as $step)<article class="card"><span class="big-number">{{ $loop->iteration }}</span><h3>{{ $step['title'] ?? '' }}</h3><p>{{ $step['text'] ?? '' }}</p></article>@endforeach</div></div></section>
    @else
        @include('components.marketing.not-found-inline', ['title' => 'That engineering role doesn’t exist', 'text' => 'Browse the engineering roles we can help you hire for.', 'backTo' => route('engineers'), 'backLabel' => 'All Engineers'])
    @endif
@elseif ($page === 'faq')
    <section class="page-hero page-hero--compact"><div class="container"><p class="eyebrow">Questions and answers</p><h1 class="display">How can we help?</h1><p class="lead">Find answers about our services, project delivery and academy.</p></div></section>
    <section class="section"><div class="container">@foreach ($faqGroups as $group)<section class="faq-group"><h2 class="faq-group__title">{{ $group['title'] ?? $group['name'] ?? '' }}</h2><div class="faq-list">@foreach (($group['faqs'] ?? $group['items'] ?? []) as $faq)<details class="faq-item"><summary class="faq-item__q">{{ $faq['q'] ?? $faq['question'] }} <span class="faq-item__chev">⌄</span></summary><div class="faq-item__a"><p>{{ $faq['a'] ?? $faq['answer'] }}</p></div></details>@endforeach</div></section>@endforeach</div></section>
@elseif ($page === 'resources')
    <section class="page-hero page-hero--compact"><div class="container"><p class="eyebrow">Resources</p><h1 class="display">Practical tools for better software decisions</h1><p class="lead">Guides, checklists, templates and tools for teams planning their next build.</p></div></section>
    <section class="section"><div class="container"><div class="cluster" aria-label="Filter resources">@foreach ($resourceTypes as $type)<a href="{{ $type === 'All' ? route('resources') : route('resources', ['type' => $type]) }}" class="filter-chip {{ $selectedType === $type ? 'filter-chip--active' : '' }}" @if ($selectedType === $type) aria-current="page" @endif>{{ $type }}</a>@endforeach</div><div class="grid grid-3">@foreach ($resources as $item)<article class="card resource-card"><span class="icon-tile">@include('components.marketing.app-icon', ['name' => $item['icon'] ?? 'file'])</span><p class="eyebrow">{{ $item['type'] }} · {{ $item['format'] }}</p><h2>{{ $item['title'] }}</h2><p>{{ $item['description'] }}</p><a href="{{ route('contact') }}">Request this resource →</a></article>@endforeach</div></div></section>
@elseif ($page === 'reviews')
    <section class="page-hero page-hero--compact"><div class="container"><p class="eyebrow">Reviews and stories</p><h1 class="display">Trusted by teams and learners</h1><p class="lead">Feedback from clients and students who have worked with our team.</p></div></section>
    <section class="section"><div class="container"><div class="section-head"><p class="eyebrow">Client reviews</p><h2>What our clients say</h2></div><div class="grid grid-3">@foreach ($clientTestimonials as $item)<article class="card testimonial"><p>“{{ $item['quote'] }}”</p><strong>{{ $item['name'] }}</strong><span>{{ $item['title'] }}, {{ $item['company'] }}</span><small>{{ $item['project'] ?? '' }} · {{ $item['location'] ?? '' }}</small></article>@endforeach</div></div></section>
    <section class="section surface-elev"><div class="container"><div class="section-head"><p class="eyebrow">Student reviews</p><h2>What learners say</h2></div><div class="grid grid-3">@foreach ($studentTestimonials as $item)<article class="card testimonial"><p>“{{ $item['quote'] }}”</p><strong>{{ $item['name'] }}</strong><span>{{ $item['title'] }}, {{ $item['company'] }}</span></article>@endforeach</div></div></section>
@elseif ($page === 'technologies')
    <section class="page-hero page-hero--compact"><div class="container"><p class="eyebrow">Our technology stack</p><h1 class="display">The right tools for your product</h1><p class="lead">We choose proven technologies that fit your users, team and operational needs.</p></div></section>
    <section class="section"><div class="container"><div class="grid grid-3">@foreach ($techCategories as $category)<article class="card tech-card"><div class="tech-card__head"><span class="icon-tile">@include('components.marketing.app-icon', ['name' => $category['icon'] ?? 'code'])</span><span class="tech-card__label">{{ $category['label'] }}</span></div><h2 class="tech-card__title">{{ $category['label'] }}</h2><div class="cluster tech-card__items">@foreach ($category['items'] as $item)<span class="tag">{{ $item }}</span>@endforeach</div></article>@endforeach</div><p class="tech-note">Our recommendations are based on product needs, maintainability and the skills available to your team.</p></div></section>
@elseif ($page === 'student-projects')
    <section class="page-hero page-hero--compact"><div class="container"><p class="eyebrow">Infinicode Academy</p><h1 class="display">Projects built by our students</h1><p class="lead">A selection of practical work created as learners apply their skills to real problems.</p></div></section>
    <section class="section"><div class="container"><div class="grid grid-3">@foreach ($studentProjects as $item)<article class="card project-card">@if (!empty($item['image']))<div class="project-card__media"><img src="{{ asset(ltrim($item['image'], '/')) }}" alt="{{ $item['title'] }}" loading="lazy"></div>@endif<div class="project-card__body"><h2 class="project-card__title">{{ $item['title'] }}</h2><p class="project-card__summary">{{ $item['description'] ?? $item['summary'] ?? '' }}</p><p>{{ $item['course'] ?? '' }} · {{ $item['student'] ?? '' }}</p><div class="cluster">@foreach (($item['tech'] ?? []) as $technology)<span class="tag">{{ $technology }}</span>@endforeach</div></div></article>@endforeach</div></div></section>
@elseif ($page === 'careers')
    <section class="page-hero page-hero--compact"><div class="container"><p class="eyebrow">Careers</p><h1 class="display">Do meaningful work with a thoughtful team</h1><p class="lead">We value craft, clear communication and collaboration. Get in touch to share your experience and interests.</p></div></section>
    <section class="section"><div class="container"><div class="section-head"><p class="eyebrow">How we work</p><h2>Values that guide our team</h2></div><div class="grid grid-3">@foreach ($values as $value)<article class="card perk"><span class="icon-tile">@include('components.marketing.app-icon', ['name' => $value['icon']])</span><h3 class="perk__title">{{ $value['title'] }}</h3><p class="perk__text">{{ $value['text'] }}</p></article>@endforeach</div></div></section>
    <section class="section surface-elev"><div class="container"><div class="roles-empty card"><span class="badge badge--dot">Open application</span><h2 class="roles-empty__title">Interested in working with us?</h2><p class="roles-empty__text">Tell us about your experience, the kind of work you enjoy, and how you could contribute to our team.</p><div class="roles-empty__actions"><a class="btn btn--primary" href="mailto:{{ \App\Support\SiteData::site()['contact']['email'] }}">Email your profile</a></div></div></div></section>
@elseif ($page === 'not-found')
    <section class="page-hero page-hero--compact"><div class="container"><p class="eyebrow">404 · Page not found</p><h1 class="display">We couldn’t find that page</h1><p class="lead">The link may be outdated, or the page may have moved. Let’s get you back on track.</p><div class="btn-group"><a href="{{ route('home') }}" class="btn btn--primary btn--lg">Go to homepage</a><a href="{{ route('contact') }}" class="btn btn--ghost btn--lg">Contact us</a></div></div></section>
@elseif ($page === 'privacy-policy')
    <section class="page-hero page-hero--compact"><div class="container"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="{{ route('home') }}">Home</a><span class="sep">/</span><span aria-current="page">Privacy Policy</span></nav><div class="page-hero__inner"><p class="eyebrow">Your information</p><h1 class="display">Privacy Policy</h1><p class="lead">This page explains what information we receive through our website and how we use it to respond to you.</p></div></div></section>
    <section class="section"><div class="container legal-content"><p class="muted">Last updated: {{ date('F j, Y') }}</p><h2>Information you send us</h2><p>When you submit a contact or consultation form, we receive the details you provide, such as your name, email address, optional phone number and company, subject, message, and any requested contact time or method.</p><h2>How we use it</h2><p>We use enquiry details to understand your request, respond to you, prepare a relevant proposal, and keep a record of the conversation. We may also use the technical details attached to a request, such as its source, IP address, and browser user agent, to operate and protect the service.</p><h2>Storage and service providers</h2><p>Enquiries are stored in the website’s business systems and may be sent to our team by email. Hosting, email, and other providers may process information only as needed to deliver those services.</p><h2>Cookies and preferences</h2><p>The site uses session functionality for normal operation and to remember the language choices you submit. We do not use the reference site’s advertising pixel or conversion tracking features in this Laravel site.</p><h2>Retention and your choices</h2><p>We keep enquiry information while it is needed to respond and maintain relevant business records. To ask us to correct or delete information you submitted, contact <a href="mailto:{{ \App\Support\SiteData::site()['contact']['email'] }}">{{ \App\Support\SiteData::site()['contact']['email'] }}</a>.</p><h2>Policy updates</h2><p>We may update this page when our website or information practices change. The date above shows when this page was last updated.</p><a class="btn btn--ghost mt-5" href="{{ route('contact') }}">Contact our team</a></div></section>
@elseif ($page === 'terms-conditions')
    <section class="page-hero page-hero--compact"><div class="container"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="{{ route('home') }}">Home</a><span class="sep">/</span><span aria-current="page">Terms &amp; Conditions</span></nav><div class="page-hero__inner"><p class="eyebrow">Using this website</p><h1 class="display">Terms &amp; Conditions</h1><p class="lead">These terms cover access to this website and the information published on it.</p></div></div></section>
    <section class="section"><div class="container legal-content"><p class="muted">Last updated: {{ date('F j, Y') }}</p><h2>Website information</h2><p>The site describes Infinicode System’s software development, technology, and training services. We work to keep the information useful and current, but examples and general information on the site are not a project proposal or a guarantee of a particular result.</p><h2>Project enquiries</h2><p>Submitting a form or receiving an estimate does not by itself create a services contract. Any project scope, fees, schedule, ownership terms, and support obligations will be agreed separately in writing before work begins.</p><h2>Site content and acceptable use</h2><p>Unless a page says otherwise, website text, graphics, and brand assets belong to Infinicode System or their respective rights holders. You may link to public pages, but may not copy or republish substantial site content, interfere with the site, or use it unlawfully without permission.</p><h2>External services</h2><p>This website may link to third-party websites. Those services have their own terms and privacy practices, which apply when you use them.</p><h2>Changes and contact</h2><p>We may update these terms as the site changes. Continued use after an update means you are using the current version. For questions, contact <a href="mailto:{{ \App\Support\SiteData::site()['contact']['email'] }}">{{ \App\Support\SiteData::site()['contact']['email'] }}</a>.</p><a class="btn btn--ghost mt-5" href="{{ route('contact') }}">Contact our team</a></div></section>
@else
    <section class="page-hero page-hero--compact"><div class="container"><p class="section-eyebrow">Infinicode System</p><h1 class="display">{{ $title }}</h1><p class="lead">{{ $description }}</p><a class="btn btn--primary" href="{{ route('contact') }}">Start a conversation</a></div></section>
@endif
@endsection
