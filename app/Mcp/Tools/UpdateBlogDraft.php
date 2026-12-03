<?php

namespace App\Mcp\Tools;

use App\Mcp\Tools\Concerns\ValidatesBlogDraftInput;
use App\Models\BlogPost;
use Illuminate\Contracts\JsonSchema\JsonSchema;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\Server\Attributes\Description;
use Laravel\Mcp\Server\Tool;

#[Description('Update fields on an existing blog draft. Published posts cannot be modified by this tool.')]
class UpdateBlogDraft extends Tool
{
    use ValidatesBlogDraftInput;

    public function handle(Request $request): Response
    {
        $data = $this->validatedInput($request, [
            'slug', 'title', 'excerpt', 'content', 'category', 'meta_title', 'meta_description',
        ], [
            'slug' => ['required', 'string', 'max:255', 'alpha_dash'],
            'title' => ['sometimes', 'string', 'max:255'],
            'excerpt' => ['sometimes', 'string', 'max:2000'],
            'content' => ['sometimes', 'string', 'max:50000'],
            'category' => ['sometimes', 'nullable', 'string', 'max:100'],
            'meta_title' => ['sometimes', 'nullable', 'string', 'max:255'],
            'meta_description' => ['sometimes', 'nullable', 'string', 'max:500'],
        ]);

        if ($data instanceof Response) {
            return $data;
        }

        if (count($data) === 1) {
            return Response::error('Provide at least one field to update.');
        }

        $post = BlogPost::query()->draft()->where('slug', $data['slug'])->first();

        if ($post === null) {
            return Response::error('Draft not found.');
        }

        $attributes = collect($data)->except(['slug', 'category'])->all();

        if (array_key_exists('category', $data)) {
            $attributes['category_id'] = $this->categoryId($data['category']);
        }

        $post->update($attributes);

        return Response::text(json_encode([
            'id' => $post->id,
            'title' => $post->title,
            'slug' => $post->slug,
            'status' => $post->status,
            'is_published' => $post->is_published,
        ], JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
    }

    public function schema(JsonSchema $schema): array
    {
        return [
            'slug' => $schema->string()->maxLength(255)->description('The current slug of the draft.')->required(),
            'title' => $schema->string()->maxLength(255)->description('Replacement title.'),
            'excerpt' => $schema->string()->maxLength(2000)->description('Replacement blog index summary.'),
            'content' => $schema->string()->maxLength(50000)->description('Replacement complete draft body in Markdown.'),
            'category' => $schema->string()->maxLength(100)->description('Replacement category name; null clears the category.'),
            'meta_title' => $schema->string()->maxLength(255)->description('Replacement SEO title.'),
            'meta_description' => $schema->string()->maxLength(500)->description('Replacement SEO description.'),
        ];
    }
}
