<?php

namespace Tests\Feature;

use App\Models\BlogPost;
use App\Support\BlogContent;
use Database\Seeders\BlogPostArchiveSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BlogPostArchiveSeederTest extends TestCase
{
    use RefreshDatabase;

    public function test_legacy_posts_are_imported_with_their_layout_and_import_is_idempotent(): void
    {
        $this->seed(BlogPostArchiveSeeder::class);

        $article = BlogContent::find('choose-laravel-development-company');
        $post = BlogPost::query()->where('slug', 'choose-laravel-development-company')->firstOrFail();

        $this->assertNotNull($article);
        $this->assertDatabaseCount('posts', count(BlogContent::posts()));
        $this->assertSame($article['title'], $post->title);
        $this->assertSame($article['metaTitle'], $post->meta_title);
        $this->assertSame($article['sections'][0]['heading'], $post->article_layout['sections'][0]['heading']);
        $this->assertTrue($post->is_published);

        $this->seed(BlogPostArchiveSeeder::class);

        $this->assertDatabaseCount('posts', count(BlogContent::posts()));
    }
}
