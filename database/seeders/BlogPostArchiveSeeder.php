<?php

namespace Database\Seeders;

use App\Models\BlogCategory;
use App\Models\BlogPost;
use App\Models\BlogTag;
use App\Support\BlogContent;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;

class BlogPostArchiveSeeder extends Seeder
{
    public function run(): void
    {
        $created = 0;

        foreach (BlogContent::posts() as $index => $article) {
            $publishedAt = Carbon::parse($article['publishedAt'] ?? now());
            $post = BlogPost::query()->firstOrCreate(
                ['slug' => $article['slug']],
                [
                    'title' => $article['title'],
                    'meta_title' => $article['metaTitle'] ?? $article['title'],
                    'meta_description' => $article['metaDescription'] ?? $article['excerpt'],
                    'excerpt' => $article['excerpt'],
                    'content' => $this->articleContent($article),
                    'article_layout' => $article,
                    'image' => $article['image'] ?? null,
                    'category_id' => $this->categoryFor($article['category'])->id,
                    'author_name' => 'Infinicode System',
                    'author_role' => 'Editorial team',
                    'status' => 'published',
                    'is_published' => true,
                    'is_featured' => $article['featured'] ?? $index === 0,
                    'published_at' => $publishedAt,
                ],
            );

            if ($post->wasRecentlyCreated) {
                $created++;
            }

            foreach ($article['tags'] ?? [] as $tagName) {
                if (! is_string($tagName) || trim($tagName) === '') {
                    continue;
                }

                $tag = BlogTag::query()->firstOrCreate(
                    ['name' => $tagName],
                    ['slug' => Str::slug($tagName)],
                );

                $post->blogTags()->syncWithoutDetaching([$tag->id]);
            }
        }

        $this->command?->info("Imported {$created} legacy blog posts.");
    }

    /**
     * @param  array<string, mixed>  $article
     */
    private function categoryFor(string $name): BlogCategory
    {
        $category = BlogCategory::query()->where('name', $name)->first();

        if ($category !== null) {
            return $category;
        }

        $baseSlug = Str::slug($name) ?: 'category';
        $slug = $baseSlug;
        $suffix = 2;

        while (BlogCategory::query()->where('slug', $slug)->exists()) {
            $slug = "{$baseSlug}-{$suffix}";
            $suffix++;
        }

        return BlogCategory::query()->create([
            'name' => $name,
            'slug' => $slug,
        ]);
    }

    /**
     * @param  array<string, mixed>  $article
     */
    private function articleContent(array $article): string
    {
        $sections = [
            $article['leadTitle'] ?? null,
            $article['intro'] ?? null,
            '## Key takeaways',
        ];

        foreach ($article['takeaways'] ?? [] as $takeaway) {
            $sections[] = '- **'.$takeaway['title'].'**: '.$takeaway['text'];
        }

        foreach ($article['sections'] ?? [] as $section) {
            $sections[] = '## '.$section['heading'];
            $sections[] = $section['body'];
            $sections[] = $section['detail'] ?? null;

            foreach ($section['points'] ?? [] as $point) {
                $sections[] = '- '.$point;
            }
        }

        $sections[] = '## '.$article['actionTitle'];
        $sections[] = $article['actionIntro'];

        foreach ($article['actions'] ?? [] as $action) {
            $sections[] = '### '.$action['title'];
            $sections[] = $action['text'];
        }

        $sections[] = '## Common questions';

        foreach ($article['faqs'] ?? [] as $faq) {
            $sections[] = '### '.$faq['question'];
            $sections[] = $faq['answer'];
        }

        $sections[] = '## '.$article['ctaTitle'];
        $sections[] = $article['ctaText'];

        foreach ($article['related'] ?? [] as $related) {
            $sections[] = '['.$related['title'].']('.$related['href'].')';
        }

        return collect($sections)
            ->filter(static fn (mixed $section): bool => is_string($section) && trim($section) !== '')
            ->implode("\n\n");
    }
}
