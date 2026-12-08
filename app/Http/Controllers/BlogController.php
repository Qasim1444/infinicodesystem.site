<?php

namespace App\Http\Controllers;

use App\Models\BlogPost;
use Illuminate\Contracts\View\View;
use Illuminate\Http\Request;

class BlogController extends Controller
{
    public function index(Request $request): View
    {
        $allPosts = BlogPost::query()
            ->published()
            ->with('category:id,name')
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->get(['id', 'title', 'slug', 'excerpt', 'category_id'])
            ->map(static fn (BlogPost $post): array => [
                'slug' => $post->slug,
                'title' => $post->title,
                'category' => $post->category?->name ?? '',
                'excerpt' => $post->excerpt,
                'image' => $post->image ?: '/storage/images/blog-featured-1-1.webp',
            ])
            ->all();
        $blogCategories = collect($allPosts)->pluck('category')->filter()->unique()->values()->all();
        $searchTerm = $request->query('search');
        $searchTerm = is_string($searchTerm) ? trim($searchTerm) : '';
        $selectedCategory = $request->query('category');
        $selectedCategory = is_string($selectedCategory) && in_array($selectedCategory, $blogCategories, true)
            ? $selectedCategory
            : '';
        $normalizedSearchTerm = mb_strtolower($searchTerm);

        $posts = array_values(array_filter(
            $allPosts,
            static function (array $post) use ($normalizedSearchTerm, $selectedCategory): bool {
                $matchesCategory = $selectedCategory === '' || $post['category'] === $selectedCategory;
                $searchableText = mb_strtolower($post['title'].' '.$post['excerpt'].' '.$post['category']);
                $matchesSearch = $normalizedSearchTerm === '' || str_contains($searchableText, $normalizedSearchTerm);

                return $matchesCategory && $matchesSearch;
            },
        ));

        return view('marketing.blog.index', [
            'posts' => $posts,
            'blogCategories' => $blogCategories,
            'featuredPost' => $posts[0] ?? null,
            'searchTerm' => $searchTerm,
            'selectedCategory' => $selectedCategory,
        ]);
    }

    public function show(string $slug): View
    {
        $post = BlogPost::query()
            ->published()
            ->with(['category:id,name', 'blogTags:id,name'])
            ->where('slug', $slug)
            ->firstOrFail();

        $publishedAt = $post->published_at ?? $post->created_at;
        $relatedPosts = BlogPost::query()
            ->published()
            ->with('category:id,name')
            ->where('category_id', $post->category_id)
            ->where('id', '<>', $post->id)
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->limit(3)
            ->get(['id', 'title', 'slug', 'category_id'])
            ->map(static fn (BlogPost $relatedPost): array => [
                'title' => $relatedPost->title,
                'slug' => $relatedPost->slug,
                'category' => $relatedPost->category?->name ?? '',
                'href' => route('blog-post', ['slug' => $relatedPost->slug]),
            ])
            ->all();

        $article = array_merge($post->article_layout ?? [], $post->toPublicArray());
        $article = array_replace([
            'leadTitle' => $post->title,
            'intro' => $post->excerpt,
            'visualTitle' => 'A practical guide',
            'visualSteps' => [
                'Understand the challenge',
                'Choose a practical approach',
                'Move forward with confidence',
            ],
            'takeaways' => [],
            'sections' => [],
            'service' => [
                'label' => 'Discuss your project',
                'href' => route('consultation'),
            ],
            'actionTitle' => 'Turn the guidance into a next step',
            'actionIntro' => 'Use this guide to plan a clear, practical next step for your team.',
            'actions' => [],
            'faqs' => [],
            'ctaTitle' => 'Ready to put this into practice?',
            'ctaText' => $post->excerpt,
            'related' => $relatedPosts,
        ], $article);

        $article['category'] = $post->category?->name ?? '';
        $article['publishedAt'] = $publishedAt?->toIso8601String();
        $article['dateModified'] = $post->updated_at?->toIso8601String() ?? $article['publishedAt'];
        $article['publishedLabel'] = $publishedAt?->format('F j, Y') ?? '';
        $article['hasStructuredLayout'] = is_array($post->article_layout) && $post->article_layout !== [];

        return view('marketing.blog.show', [
            'article' => $article,
        ]);
    }
}
