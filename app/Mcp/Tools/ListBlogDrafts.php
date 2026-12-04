<?php

namespace App\Mcp\Tools;

use App\Models\BlogPost;
use Illuminate\Contracts\JsonSchema\JsonSchema;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\Server\Attributes\Description;
use Laravel\Mcp\Server\Tool;

#[Description('List the latest blog drafts with their database-backed category and tags. Published posts are never returned by this tool.')]
class ListBlogDrafts extends Tool
{
    public function handle(Request $request): Response
    {
        $drafts = BlogPost::query()
            ->draft()
            ->with(['category:id,name', 'blogTags:id,name'])
            ->latest('id')
            ->limit(50)
            ->get(['id', 'title', 'slug', 'excerpt', 'category_id', 'updated_at'])
            ->map(static fn (BlogPost $post): array => [
                'id' => $post->id,
                'title' => $post->title,
                'slug' => $post->slug,
                'excerpt' => $post->excerpt,
                'category' => $post->category?->name,
                'tags' => $post->blogTags->pluck('name')->values()->all(),
                'updated_at' => $post->updated_at?->toIso8601String(),
            ])
            ->all();

        return Response::text(json_encode($drafts, JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
    }

    public function schema(JsonSchema $schema): array
    {
        return [];
    }
}