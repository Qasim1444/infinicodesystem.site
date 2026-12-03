<?php

use App\Http\Controllers\BlogController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\SitemapController;
use App\Models\BlogPost;
use App\Support\SiteData;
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

Route::get('/work', function () {
    return view('marketing.pages.work', [
        'projects' => SiteData::projects(),
        'projectCategories' => SiteData::projectCategories(),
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

Route::get('/resources', function () {
    return view('marketing.pages.resources', [
        'resources' => SiteData::resources(),
        'resourceTypes' => SiteData::resourceTypes(),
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
Route::redirect('/login', '/admin/login')->name('login');

Route::get('/sitemap.xml', SitemapController::class)->name('sitemap');

Route::fallback(function () {
    return response()->view('marketing.pages.not-found', status: 404);
})->name('not-found');
