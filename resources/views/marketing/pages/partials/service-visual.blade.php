<div class="service-visual service-visual--{{ $slug }}" aria-hidden="true">
    <div class="visual-window__top"><span></span><span></span><span></span><small data-locale-en="{{ $copy['visualTitle'] ?? '' }}" data-locale-ar="{{ $copyAr['visualTitle'] ?? ($copy['visualTitle'] ?? '') }}">{{ $copy['visualTitle'] ?? '' }}</small></div>

    @if ($slug === 'web-development')
        <div class="web-scene visual-window__body">
            <aside class="web-scene__rail">@foreach (range(1, 5) as $item)<i></i>@endforeach</aside>
            <div class="web-scene__main">
                <div class="mock-heading"><b data-locale-en="{{ $copy['panels'][0] ?? '' }}" data-locale-ar="{{ $copyAr['panels'][0] ?? ($copy['panels'][0] ?? '') }}">{{ $copy['panels'][0] ?? '' }}</b><span>•••</span></div>
                <div class="web-scene__chart">@foreach ([36, 58, 46, 76, 62, 94, 70, 100] as $height)<i style="height: {{ $height }}%"></i>@endforeach</div>
                <div class="web-scene__tiles">@foreach (array_slice($copy['panels'] ?? [], 1) as $index => $label)<span data-locale-en="{{ $label }}" data-locale-ar="{{ $copyAr['panels'][$index + 1] ?? $label }}">{{ $label }}</span>@endforeach</div>
            </div>
        </div>
    @elseif ($slug === 'mobile-development')
        <div class="mobile-scene visual-window__body">
            <div class="phone-mock">
                <div class="phone-mock__notch"></div><span class="phone-mock__greeting" data-locale-en="{{ $copy['panels'][0] ?? '' }}" data-locale-ar="{{ $copyAr['panels'][0] ?? ($copy['panels'][0] ?? '') }}">{{ $copy['panels'][0] ?? '' }}</span>
                <div class="phone-mock__hero"><x-marketing.app-icon name="calendar" :size="25" /></div>
                <div class="phone-mock__line"></div><div class="phone-mock__line phone-mock__line--short"></div>
                <div class="phone-mock__action" data-locale-en="{{ $copy['panels'][1] ?? '' }}" data-locale-ar="{{ $copyAr['panels'][1] ?? ($copy['panels'][1] ?? '') }}">{{ $copy['panels'][1] ?? '' }}</div>
                <div class="phone-mock__bottom"><i></i><i></i><i></i></div>
            </div>
            <div class="mobile-scene__notes">
                @foreach ($copy['panels'] ?? [] as $index => $label)<span data-locale-en="{{ $label }}" data-locale-ar="{{ $copyAr['panels'][$index] ?? $label }}"><b>0{{ $index + 1 }}</b>{{ $label }}</span>@endforeach
            </div>
        </div>
    @elseif ($slug === 'ui-ux-design')
        <div class="design-scene visual-window__body">
            <div class="design-scene__toolbar"><i></i><i></i><i></i><span>Prototype · Flow 04</span></div>
            <div class="design-scene__canvas">
                <div class="design-card design-card--survey"><x-marketing.app-icon name="users" /><b data-locale-en="{{ $copy['panels'][0] ?? '' }}" data-locale-ar="{{ $copyAr['panels'][0] ?? ($copy['panels'][0] ?? '') }}">{{ $copy['panels'][0] ?? '' }}</b><span></span><span></span></div>
                <div class="design-card design-card--screen"><small>Welcome back</small><b>Make it simple.</b><span></span><span></span><i>Continue</i></div>
                <div class="design-card design-card--kit"><x-marketing.app-icon name="layers" /><b data-locale-en="{{ $copy['panels'][2] ?? '' }}" data-locale-ar="{{ $copyAr['panels'][2] ?? ($copy['panels'][2] ?? '') }}">{{ $copy['panels'][2] ?? '' }}</b><div><i></i><i></i><i></i></div></div>
                <div class="design-scene__connector"></div>
            </div>
        </div>
    @elseif ($slug === 'wordpress-development')
        <div class="cms-scene visual-window__body">
            <aside class="cms-scene__menu"><b>W</b>@foreach (range(1, 5) as $item)<i></i>@endforeach</aside>
            <div class="cms-scene__editor">
                <div class="cms-scene__toolbar"><span data-locale-en="{{ $copy['panels'][0] ?? '' }}" data-locale-ar="{{ $copyAr['panels'][0] ?? ($copy['panels'][0] ?? '') }}">{{ $copy['panels'][0] ?? '' }}</span><span>Preview　 Publish</span></div>
                <div class="cms-scene__page"><small>YOUR BRAND · JOURNAL</small><b>Stories worth sharing.</b><span></span><div><i></i><i></i><i></i></div></div>
            </div>
        </div>
    @elseif ($slug === 'ecommerce-development')
        <div class="commerce-scene visual-window__body">
            <div class="commerce-scene__shop">
                <div class="commerce-scene__nav"><b>GOOD GOODS</b><span>Shop　 About　 <x-marketing.app-icon name="cart" :size="15" /></span></div>
                <div class="commerce-scene__product">
                    <div class="commerce-scene__product-art"><i></i><i></i><i></i></div>
                    <div><small>FEATURED COLLECTION</small><b>Everyday essentials</b><span>Thoughtfully made for daily life.</span><button>Explore collection　→</button></div>
                </div>
                <div class="commerce-scene__steps">@foreach ($copy['panels'] ?? [] as $index => $label)<span data-locale-en="{{ $label }}" data-locale-ar="{{ $copyAr['panels'][$index] ?? $label }}"><b>0{{ $index + 1 }}</b>{{ $label }}</span>@endforeach</div>
            </div>
        </div>
    @elseif ($slug === 'ai-integration')
        <div class="ai-scene visual-window__body">
            <div class="ai-scene__sources">
                @foreach ($copy['panels'] ?? [] as $index => $label)
                    <span data-locale-en="{{ $label }}" data-locale-ar="{{ $copyAr['panels'][$index] ?? $label }}"><x-marketing.app-icon :name="['database', 'search', 'shield-check'][$index] ?? 'check'" :size="17" />{{ $label }}</span>
                @endforeach
            </div>
            <div class="ai-scene__chat">
                <div class="ai-scene__question">How do I update our billing details?</div>
                <div class="ai-scene__answer"><span><x-marketing.app-icon name="sparkles" :size="16" /> Assistant</span><p>Open Settings, then choose Billing to edit the company payment details.</p><small>Sources · Billing guide, section 2</small></div>
                <div class="ai-scene__input">Ask about your workspace… <b>↑</b></div>
            </div>
        </div>
    @elseif ($slug === 'devops-cloud')
        <div class="pipeline-scene visual-window__body">
            <div class="pipeline-scene__meta"><span>main · latest change</span><b><i></i> Release healthy</b></div>
            <div class="pipeline-scene__flow">
                @foreach ($copy['panels'] ?? [] as $index => $label)
                    @if ($index > 0)<i class="pipeline-connector"></i>@endif
                    <div class="pipeline-node"><span><x-marketing.app-icon :name="['code', 'check-circle', 'cloud'][$index] ?? 'check'" :size="20" /></span><b data-locale-en="{{ $label }}" data-locale-ar="{{ $copyAr['panels'][$index] ?? $label }}">{{ $label }}</b><small>{{ ['Complete', 'Passed', 'Monitoring'][$index] ?? '' }}</small></div>
                @endforeach
            </div>
            <div class="pipeline-scene__terminal"><span>✓ Build completed</span><span>✓ Tests passed</span><span>✓ Health checks green</span></div>
        </div>
    @elseif ($slug === 'qa-testing')
        <div class="qa-scene visual-window__body">
            <div class="qa-scene__summary"><span class="qa-scene__ring"><b>98</b><small>checks</small></span><div><small>RELEASE CANDIDATE · #184</small><b>Quality gate passed</b><span>All critical journeys verified</span></div></div>
            <div class="qa-scene__checks">
                @foreach ($copy['panels'] ?? [] as $index => $label)
                    <span><x-marketing.app-icon name="check-circle" :size="17" /><b data-locale-en="{{ $label }}" data-locale-ar="{{ $copyAr['panels'][$index] ?? $label }}">{{ $label }}</b><small>{{ ['12 cases', '46 cases', '3 scenarios'][$index] ?? '' }}</small></span>
                @endforeach
            </div>
        </div>
    @else
        <div class="roadmap-scene visual-window__body">
            <div class="roadmap-scene__current"><small>NOW</small><b>Disconnected tools</b><span>Manual handoffs · duplicate data</span></div>
            <div class="roadmap-scene__track"><i></i><i></i><i></i></div>
            <div class="roadmap-scene__phases">
                @foreach ($copy['panels'] ?? [] as $index => $label)
                    <span><b>0{{ $index + 1 }}</b><strong data-locale-en="{{ $label }}" data-locale-ar="{{ $copyAr['panels'][$index] ?? $label }}">{{ $label }}</strong><small>{{ ['Map and prioritize', 'Connect the workflow', 'Modern platform'][$index] ?? '' }}</small></span>
                @endforeach
            </div>
            <div class="roadmap-scene__future"><x-marketing.app-icon name="layers" /><span><small>FUTURE STATE</small><b>Connected operations</b></span></div>
        </div>
    @endif

    <div class="visual-window__caption"><span class="visual-window__pulse"></span><span data-locale-en="{{ $copy['visualNote'] ?? '' }}" data-locale-ar="{{ $copyAr['visualNote'] ?? ($copy['visualNote'] ?? '') }}">{{ $copy['visualNote'] ?? '' }}</span></div>
</div>
