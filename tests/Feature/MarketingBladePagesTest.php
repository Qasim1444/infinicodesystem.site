<?php

namespace Tests\Feature;

use App\Models\BlogPost;
use App\Support\SiteData;
use Database\Seeders\BlogPostArchiveSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class MarketingBladePagesTest extends TestCase
{
    use RefreshDatabase;

    public function test_all_public_marketing_pages_render_successfully(): void
    {
        $this->seed(BlogPostArchiveSeeder::class);

        $paths = [
            '/',
            '/about',
            '/services',
            '/engineers',
            '/work',
            '/academy',
            '/blog',
            '/technologies',
            '/student-projects',
            '/reviews',
            '/resources',
            '/faq',
            '/consultation',
            '/careers',
            '/contact',
            '/sitemap.xml',
        ];

        foreach (SiteData::services() as $service) {
            $paths[] = '/services/'.$service['slug'];
        }

        foreach (SiteData::courses() as $course) {
            $paths[] = '/academy/'.$course['slug'];
        }

        foreach (SiteData::projects() as $project) {
            $paths[] = '/work/'.$project['slug'];
        }

        foreach (SiteData::engineers()['engineers'] as $engineer) {
            $paths[] = '/engineers/'.$engineer['slug'];
        }

        foreach (BlogPost::published()->get(['slug']) as $post) {
            $paths[] = '/blog/'.$post['slug'];
        }

        foreach ([
            'laravel-development',
            'react-native-development',
            'crm-erp-development',
            'pos-inventory',
            'ai-automation',
            'saas-development',
            'api-development',
            'custom-software',
        ] as $slug) {
            $paths[] = '/services/'.$slug;
        }

        foreach ($paths as $path) {
            $this->get($path)->assertOk('Route failed to render: '.$path);
        }
    }

    public function test_blog_article_html_contains_article_content_and_seo_metadata(): void
    {
        $this->seed(BlogPostArchiveSeeder::class);

        $article = BlogPost::query()->where('slug', 'choose-laravel-development-company')->firstOrFail();
        $articleData = $article->article_layout;

        $response = $this->get(route('blog-post', $article->slug));

        $response->assertOk()
            ->assertSee($article->title)
            ->assertSee($article->meta_description)
            ->assertSee($articleData['sections'][0]['body'])
            ->assertSee('rel="canonical"', false)
            ->assertSee('application/ld+json', false)
            ->assertSee('property="og:title"', false)
            ->assertSee('name="twitter:title"', false)
            ->assertSee('property="og:image"', false)
            ->assertDontSee('@inertia', false)
            ->assertDontSee('@inertiaHead', false);
    }

    public function test_public_layout_loads_static_styles_and_tailwind_without_custom_scripts_or_meta_tracking(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertSee('https://cdn.tailwindcss.com', false)
            ->assertSee('/css/site.css', false)
            ->assertSee('/css/pages.css', false)
            ->assertSee('/css/native-interactions.css', false)
            ->assertDontSee('/js/site.js', false)
            ->assertDontSee('/js/marketing-pages.js', false)
            ->assertSee('name="description"', false)
            ->assertSee('rel="canonical"', false)
            ->assertSee('property="og:title"', false)
            ->assertDontSee('connect.facebook.net', false)
            ->assertDontSee('fbevents.js', false)
            ->assertDontSee('build/manifest.json', false);
    }

    public function test_homepage_renders_testimonials_with_native_scroll_navigation(): void
    {
        $testimonial = SiteData::clientTestimonials()[0];

        $this->get('/')
            ->assertOk()
            ->assertSee($testimonial['quote'])
            ->assertSee('class="testi-slider"', false)
            ->assertSee('href="#testimonial-1"', false)
            ->assertDontSee('data-testimonial-next', false);
    }

    public function test_project_category_links_filter_projects_on_the_server(): void
    {
        $projects = SiteData::projects();
        $filteredProject = collect($projects)->first(fn (array $project): bool => ! empty($project['category']));
        $otherProject = collect($projects)->first(
            fn (array $project): bool => ($project['category'] ?? null) !== ($filteredProject['category'] ?? null),
        );

        $this->assertNotNull($filteredProject);
        $this->assertNotNull($otherProject);

        $response = $this->get(route('work', ['category' => $filteredProject['category']]));

        $response->assertOk()
            ->assertSee($filteredProject['name'] ?? $filteredProject['title'])
            ->assertDontSee($otherProject['name'] ?? $otherProject['title']);
    }

    public function test_resource_type_links_filter_resources_on_the_server(): void
    {
        $resources = SiteData::resources();
        $filteredResource = $resources[0];
        $otherResource = collect($resources)->first(
            fn (array $resource): bool => $resource['type'] !== $filteredResource['type'],
        );

        $this->assertNotNull($otherResource);

        $response = $this->get(route('resources', ['type' => $filteredResource['type']]));

        $response->assertOk()
            ->assertSee($filteredResource['title'])
            ->assertDontSee($otherResource['title']);
    }

    public function test_preferences_change_language_and_theme_server_side(): void
    {
        $serviceUrl = route('service-detail', ['slug' => 'web-development']);

        $this->from($serviceUrl)
            ->post(route('preferences.update'), ['locale' => 'ar', 'theme' => 'dark'])
            ->assertRedirect($serviceUrl)
            ->assertSessionHas('locale', 'ar')
            ->assertSessionHas('theme', 'dark');

        $this->get($serviceUrl)
            ->assertOk()
            ->assertSee('<html lang="ar" dir="rtl" data-theme="dark">', false)
            ->assertSee('تطوير تطبيقات الويب');
    }

    public function test_preferences_reject_unsupported_language_or_theme_values(): void
    {
        $this->from(route('home'))
            ->post(route('preferences.update'), ['locale' => 'fr', 'theme' => 'dark'])
            ->assertRedirect(route('home'))
            ->assertSessionHasErrors('locale');
    }

    public function test_home_blog_and_sitemap_render_published_database_posts_only(): void
    {
        $published = BlogPost::query()->create([
            'title' => 'Database-first article',
            'slug' => 'database-first-article',
            'excerpt' => 'A published database article.',
            'content' => "## Database content\n\nServer-rendered article body.",
            'status' => 'published',
            'is_published' => true,
            'published_at' => now()->subDay(),
        ]);
        $draft = BlogPost::query()->create([
            'title' => 'Private draft article',
            'slug' => 'private-draft-article',
            'excerpt' => 'This draft must remain private.',
            'content' => 'Draft-only text.',
            'status' => 'draft',
            'is_published' => false,
        ]);

        $this->get('/')
            ->assertOk()
            ->assertSee($published->title);

        $this->get(route('blog'))
            ->assertOk()
            ->assertSee($published->title)
            ->assertDontSee($draft->title);

        $this->get(route('blog-post', ['slug' => $published->slug]))
            ->assertOk()
            ->assertSee('Server-rendered article body.');

        $this->get(route('blog-post', ['slug' => $draft->slug]))
            ->assertNotFound();

        $this->get(route('sitemap'))
            ->assertOk()
            ->assertSee('/blog/'.$published->slug)
            ->assertDontSee('/blog/'.$draft->slug);
    }

    public function test_service_detail_renders_localized_content_and_visual_on_the_server(): void
    {
        $service = SiteData::getService('web-development');
        $content = SiteData::servicePageContent('web-development');
        $showcase = SiteData::serviceShowcase('web-development');

        $this->assertNotNull($service);
        $this->assertNotNull($content);
        $this->assertNotNull($showcase);

        $this->get(route('service-detail', ['slug' => 'web-development']))
            ->assertOk()
            ->assertSee($showcase['en']['heading'])
            ->assertSee($content['en']['overview'])
            ->assertSee($content['en']['outcomes'][0])
            ->assertSee($showcase['en']['steps'][0][1])
            ->assertSee('service-visual service-visual--web-development', false)
            ->assertSee($content['ar']['overview'], false);
    }

    public function test_unknown_blog_slugs_return_the_existing_not_found_page(): void
    {
        $this->get('/blog/not-a-published-article')->assertNotFound();
    }
}
