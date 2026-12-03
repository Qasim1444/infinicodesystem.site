<?php

namespace App\Models;

use Filament\Forms\Components\RichEditor\RichContentRenderer;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

#[Fillable([
    'user_id', 'title', 'slug', 'excerpt', 'content', 'image', 'category_id',
    'author_name', 'author_role', 'meta_title', 'meta_description', 'status',
    'is_featured', 'is_published', 'published_at', 'article_layout',
])]
class BlogPost extends Model
{
    protected $table = 'posts';

    protected static function booted(): void
    {
        static::updating(static function (BlogPost $post): void {
            if ($post->isDirty(['title', 'excerpt', 'content'])) {
                $post->article_layout = null;
            }
        });
    }

    /** @return array<string, string> */
    protected function casts(): array
    {
        return [
            'is_featured' => 'boolean',
            'is_published' => 'boolean',
            'published_at' => 'datetime',
            'article_layout' => 'array',
        ];
    }

    /** @param Builder<BlogPost> $query */
    public function scopePublished(Builder $query): void
    {
        $query->where('is_published', true)
            ->where(function (Builder $query): void {
                $query->whereNull('published_at')
                    ->orWhere('published_at', '<=', now());
            });
    }

    /** @param Builder<BlogPost> $query */
    public function scopeDraft(Builder $query): void
    {
        $query->where('is_published', false)
            ->where('status', 'draft');
    }

    /** @return BelongsTo<User, BlogPost> */
    public function author(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    /** @return BelongsTo<BlogCategory, $this> */
    public function category(): BelongsTo
    {
        return $this->belongsTo(BlogCategory::class, 'category_id');
    }

    /** @return BelongsToMany<BlogTag, $this> */
    public function blogTags(): BelongsToMany
    {
        return $this->belongsToMany(BlogTag::class, 'post_tag', 'post_id', 'tag_id');
    }

    /** @return array<string, mixed> */
    public function toPublicArray(): array
    {
        $date = $this->published_at ?? $this->created_at;
        $bodyBlocks = $this->bodyBlocks();
        $this->loadMissing(['category:id,name', 'blogTags:id,name']);
        $categories = filled($this->category?->name) ? [$this->category->name] : [];
        $tags = $this->blogTags->pluck('name')->all();
        $image = $this->image;

        if (filled($image) && ! Str::startsWith($image, ['/storage/', 'http://', 'https://'])) {
            $image = Storage::disk('public')->url($image);
        }

        return [
            'slug' => $this->slug,
            'title' => $this->title,
            'category' => $categories[0] ?? '',
            'categories' => $categories,
            'excerpt' => $this->excerpt,
            'image' => $image ?: '/storage/images/blog-featured-1-1.webp',
            'author' => $this->author_name ?: 'Infinicode System',
            'authorRole' => $this->author_role ?: 'Contributor',
            'date' => $date?->toDateString(),
            'readTime' => max(1, (int) ceil(str_word_count($this->content) / 200)),
            'featured' => $this->is_featured,
            'tags' => $tags,
            'metaTitle' => $this->meta_title ?: $this->title,
            'metaDescription' => $this->meta_description ?: $this->excerpt,
            'body' => $bodyBlocks,
            'bodyHtml' => $this->bodyHtml(),
        ];
    }

    private function bodyHtml(): string
    {
        if (preg_match('/<\s*(?:p|h[1-6]|ul|ol|li|blockquote|strong|em|a|br|hr)\b/i', $this->content) === 1) {
            return RichContentRenderer::make($this->content)->toHtml();
        }

        return Str::markdown($this->content, [
            'html_input' => 'strip',
            'allow_unsafe_links' => false,
        ]);
    }

    /** @return array<int, array<string, mixed>> */
    private function bodyBlocks(): array
    {
        $blocks = [];
        $paragraph = [];
        $list = [];

        $flushParagraph = static function () use (&$paragraph, &$blocks): void {
            if ($paragraph !== []) {
                $blocks[] = ['type' => 'p', 'text' => implode(' ', $paragraph)];
                $paragraph = [];
            }
        };
        $flushList = static function () use (&$list, &$blocks): void {
            if ($list !== []) {
                $blocks[] = ['type' => 'ul', 'items' => $list];
                $list = [];
            }
        };

        foreach (preg_split('/\R/u', $this->content) ?: [] as $line) {
            $line = trim($line);
            if ($line === '') {
                $flushParagraph();
                $flushList();
            } elseif (preg_match('/^##\s+(.+)$/u', $line, $matches) === 1) {
                $flushParagraph();
                $flushList();
                $blocks[] = ['type' => 'h2', 'text' => trim($matches[1])];
            } elseif (preg_match('/^(?:[-*])\s+(.+)$/u', $line, $matches) === 1) {
                $flushParagraph();
                $list[] = trim($matches[1]);
            } elseif (preg_match('/^>\s?(.+)$/u', $line, $matches) === 1) {
                $flushParagraph();
                $flushList();
                $blocks[] = ['type' => 'quote', 'text' => trim($matches[1])];
            } else {
                $flushList();
                $paragraph[] = $line;
            }
        }

        $flushParagraph();
        $flushList();

        return $blocks;
    }
}
