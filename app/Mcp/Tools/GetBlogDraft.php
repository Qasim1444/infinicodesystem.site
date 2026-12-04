<?php

namespace App\Mcp\Tools;

use App\Mcp\Tools\Concerns\ValidatesBlogDraftInput;
use App\Models\BlogPost;
use Illuminate\Contracts\JsonSchema\JsonSchema;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\Server\Attributes\Description;
use Laravel\Mcp\Server\Tool;

#[Description('Read one blog draft by its current slug, including its database category and tags. Published posts are not accessible through this tool.')]
class GetBlogDraft extends Tool
{
    use ValidatesBlogDraftInput;

    public function handle(Request $request): Response
    {
        $data = $this->validatedInput($request, ['slug'], [
            'slug' => ['required', 'string', 'max:255', 'alpha_dash'],
        ]);

        if ($data instanceof Response) {
            return $data;
        }

        $post = BlogPost::query()
            ->draft()
            ->with(['category:id,name', 'blogTags:id,name'])
            ->where('slug', $data['slug'])
            ->first();

        if ($post === null) {
            return Response::error('Draft not found.');
        }

        return Response::text(json_encode([
            'title' => $post->title,
            'slug' => $post->slug,
            'excerpt' => $post->excerpt,
            'content' => $post->content,
            'category' => $post->category?->name,
            'tags' => $post->blogTags->pluck('name')->values()->all(),
            'meta_title' => $post->meta_title,
            'meta_description' => $post->meta_description,
        ], JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
    }

    public function schema(JsonSchema $schema): array
    {
        return [
            'slug' => $schema->string()->description('The exact slug of the draft.')->required(),
        ];
    }
}