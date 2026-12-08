<?php

use App\Http\Controllers\BlogController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\SitemapController;
use App\Models\BlogPost;
use App\Support\SiteData;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('marketing.pages.home', [
        'homeServices' => SiteData::homeServices(),
        'featuredProjects' => SiteData::projects(),
        'stats' => SiteData::stats(),
        'clientTestimonials' => SiteData::clientTestimonials(),
        'recentPosts' => BlogPost::query()
            ->published()
            ->with('category:id,name')
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->limit(3)
            ->get(['id', 'title', 'slug', 'excerpt', 'category_id'])
            ->map(static fn (BlogPost $post): array => [
                'slug' => $post->slug,
                'title' => $post->title,
                'category' => $post->category?->name ?? '',
                'excerpt' => $post->excerpt,
            ])
            ->all(),
        'techCategories' => SiteData::techCategories(),
        'allFaqs' => SiteData::allFaqs(),
        'differentiators' => SiteData::differentiators(),
        'processSteps' => SiteData::processSteps(),
        'courses' => SiteData::courses(),
    ]);
})->name('home');

Route::get('/about', function () {
    return view('marketing.pages.about', [
        'team' => SiteData::team(),
        'values' => SiteData::values(),
        'timeline' => SiteData::timeline(),
        'stats' => SiteData::stats(),
    ]);
})->name('about');

Route::get('/services', function () {
    return view('marketing.pages.services', [
        'services' => SiteData::services(),
    ]);
})->name('services');

Route::get('/industries', function () {
    return view('marketing.pages.industries', [
        'industries' => SiteData::industries(),
    ]);
})->name('industries');

Route::get('/industries/{slug}', function (string $slug) {
    $industry = SiteData::getIndustry($slug);
    abort_unless($industry !== null, 404);

    return view('marketing.pages.industry-detail', [
        'industry' => $industry,
    ]);
})->name('industry-detail');

$staticServicePages = [
    'laravel-development' => 'LaravelDevelopment',
    'react-native-development' => 'ReactNativeDevelopment',
    'crm-erp-development' => 'CrmErpDevelopment',
    'pos-inventory' => 'PosInventory',
    'ai-automation' => 'AiAutomation',
    'saas-development' => 'SaasDevelopment',
    'api-development' => 'ApiDevelopment',
    'custom-software' => 'CustomSoftware',
];

Route::get('/services/{staticSlug}', function (string $staticSlug) use ($staticServicePages) {
    abort_unless(isset($staticServicePages[$staticSlug]), 404);

    return view('marketing.pages.services.landing', [
        'page' => SiteData::staticServicePage($staticSlug),
    ]);
})->where('staticSlug', implode('|', array_keys($staticServicePages)))->name('static-service');

Route::get('/services/{slug}', function (string $slug) {
    return view('marketing.pages.service-detail', [
        'service' => SiteData::getService($slug),
        'services' => SiteData::services(),
        'serviceContent' => SiteData::servicePageContent($slug),
        'deliverySteps' => SiteData::deliverySteps(),
        'showcase' => SiteData::serviceShowcase($slug),
        'serviceArabic' => SiteData::serviceTranslations($slug),
        'slug' => $slug,
    ]);
})->name('service-detail');

Route::get('/engineers', function () {
    $engineerData = SiteData::engineers();

    return view('marketing.pages.engineers', [
        ...$engineerData,
        'team' => $engineerData['engineers'],
    ]);
})->name('engineers');

Route::get('/engineers/{slug}', function (string $slug) {
    $engineerData = SiteData::engineers();

    return view('marketing.pages.engineer-detail', [
        ...$engineerData,
        'engineer' => collect($engineerData['engineers'])->firstWhere('slug', $slug),
        'slug' => $slug,
    ]);
})->name('engineer-detail');

Route::get('/work', function (Request $request) {
    $projectCategories = SiteData::projectCategories();
    $selectedCategory = $request->query('category', 'All');

    if (! in_array($selectedCategory, $projectCategories, true)) {
        $selectedCategory = 'All';
    }

    $projects = SiteData::projects();

    if ($selectedCategory !== 'All') {
        $projects = array_values(array_filter(
            $projects,
            static fn (array $project): bool => ($project['category'] ?? null) === $selectedCategory,
        ));
    }

    return view('marketing.pages.work', [
        'projects' => $projects,
        'projectCategories' => $projectCategories,
        'selectedCategory' => $selectedCategory,
    ]);
})->name('work');

Route::get('/work/{slug}', function (string $slug) {
    return view('marketing.pages.work-detail', [
        'project' => SiteData::getProject($slug),
        'projects' => SiteData::projects(),
        'slug' => $slug,
    ]);
})->name('work-detail');

Route::get('/academy', function () {
    return view('marketing.pages.academy', [
        'courses' => SiteData::courses(),
        'academyStats' => SiteData::academyStats(),
        'studentProjects' => SiteData::studentProjects(),
        'studentTestimonials' => SiteData::studentTestimonials(),
    ]);
})->name('academy');

Route::get('/academy/{slug}', function (string $slug) {
    return view('marketing.pages.course-detail', [
        'course' => SiteData::getCourse($slug),
        'courses' => SiteData::courses(),
        'slug' => $slug,
    ]);
})->name('course-detail');

Route::get('/blog', [BlogController::class, 'index'])->name('blog');
Route::get('/blog/{slug}', [BlogController::class, 'show'])->name('blog-post');

Route::get('/technologies', function () {
    return view('marketing.pages.technologies', [
        'techCategories' => SiteData::techCategories(),
    ]);
})->name('technologies');

Route::get('/student-projects', function () {
    return view('marketing.pages.student-projects', [
        'studentProjects' => SiteData::studentProjects(),
    ]);
})->name('student-projects');

Route::get('/reviews', function () {
    return view('marketing.pages.reviews', [
        'clientTestimonials' => SiteData::clientTestimonials(),
        'studentTestimonials' => SiteData::studentTestimonials(),
    ]);
})->name('reviews');

Route::get('/resources', function (Request $request) {
    $resourceTypes = SiteData::resourceTypes();
    $selectedType = $request->query('type', 'All');

    if (! in_array($selectedType, $resourceTypes, true)) {
        $selectedType = 'All';
    }

    $resources = SiteData::resources();

    if ($selectedType !== 'All') {
        $resources = array_values(array_filter(
            $resources,
            static fn (array $resource): bool => ($resource['type'] ?? null) === $selectedType,
        ));
    }

    return view('marketing.pages.resources', [
        'resources' => $resources,
        'resourceTypes' => $resourceTypes,
        'selectedType' => $selectedType,
    ]);
})->name('resources');

Route::get('/faq', function () {
    return view('marketing.pages.faq', [
        'faqGroups' => SiteData::faqGroups(),
        'allFaqs' => SiteData::allFaqs(),
    ]);
})->name('faq');

Route::get('/consultation', function () {
    return view('marketing.pages.consultation', [
        'services' => SiteData::services(),
    ]);
})->name('consultation');

Route::get('/careers', function () {
    return view('marketing.pages.careers', [
        'values' => SiteData::values(),
    ]);
})->name('careers');

Route::get('/contact', [ContactController::class, 'view'])->name('contact');
Route::post('/contact', [ContactController::class, 'store'])->name('contact.store');
Route::post('/preferences', function (Request $request): RedirectResponse {
    $preferences = $request->validate([
        'theme' => ['required', 'in:light,dark'],
    ]);

    $request->session()->put($preferences);
    $request->session()->forget('locale');

    return back();
})->name('preferences.update');
Route::redirect('/login', '/admin/login')->name('login');

Route::get('/sitemap.xml', SitemapController::class)->name('sitemap');

$referencePageAliases = [
    'ai-ml-development-services' => '/services/ai-automation',
    'our-services' => '/services',
    'ai-agent-development-services' => '/services/ai-automation',
    'ai-automation-agency' => '/services/ai-automation',
    'generative-ai' => '/services/ai-automation',
    'quote' => '/consultation',
    'computer-vision-development-services' => '/services/ai-automation',
    'mobile-app-development' => '/services/mobile-development',
    'devops-services' => '/services/devops-cloud',
    'ai-chatbot-development' => '/services/ai-automation',
    'web-application-development' => '/services/web-development',
    'ecommerce-platforms' => '/services/pos-inventory',
    'ecommerce-retails' => '/services/pos-inventory',
    'automative-logistics' => '/services/crm-erp-development',
    'healthcare' => '/services/custom-software',
    'custom-software-development' => '/services/custom-software',
    'technology-sevices' => '/technologies',
    'hiring-developers' => '/engineers',
    'flexible-teams' => '/engineers',
    'dedicated-teams' => '/engineers',
    'end-to-end-delivery' => '/consultation',
    'case-studies' => '/work',
    'blogs' => '/blog',
    'contact-us' => '/contact',
    'about-us' => '/about',
    'our-work' => '/work',
];

foreach ($referencePageAliases as $sourcePath => $destination) {
    Route::redirect('/'.$sourcePath, $destination, 301)->name('reference.'.$sourcePath);
}

Route::redirect('/{sourcePage}/contact-us', '/contact', 301)
    ->where('sourcePage', '[A-Za-z0-9-]+')
    ->name('reference.contextual-contact');
Route::redirect('/{sourcePage}/about-us', '/about', 301)
    ->where('sourcePage', '[A-Za-z0-9-]+')
    ->name('reference.contextual-about');
Route::redirect('/{sourcePage}/our-work', '/work', 301)
    ->where('sourcePage', '[A-Za-z0-9-]+')
    ->name('reference.contextual-work');

Route::view('/privacy-policy', 'marketing.page', ['page' => 'privacy-policy'])->name('privacy-policy');
Route::view('/terms-conditions', 'marketing.page', ['page' => 'terms-conditions'])->name('terms-conditions');

Route::fallback(function () {
    return response()->view('marketing.pages.not-found', status: 404);
})->name('not-found');
