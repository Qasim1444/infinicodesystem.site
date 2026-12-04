<?php

namespace App\Mcp\Tools;

use App\Mcp\Tools\Concerns\ValidatesBlogDraftInput;
use App\Models\BlogPost;
use Illuminate\Contracts\JsonSchema\JsonSchema;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\Server\Attributes\Description;
use Laravel\Mcp\Server\Tool;

#[Description('Permanently delete one blog draft by its current slug. Set confirm to true to proceed. Published posts cannot be deleted through this tool.')]
class DeleteBlogDraft extends Tool
{
    use ValidatesBlogDraftInput;

    public function handle(Request $request): Response
    {
        $data = $this->validatedInput($request, ['slug', 'confirm'], [
            'slug' => ['required', 'string', 'max:255', 'alpha_dash'],
            'confirm' => ['required', 'boolean'],
        ]);

        if ($data instanceof Response) {
            return $data;
        }

        if ($data['confirm'] !== true) {
            return Response::error('Set confirm to true to delete this draft.');
        }

        $post = BlogPost::query()
            ->draft()
            ->where('slug', $data['slug'])
            ->first();

        if ($post === null) {
            return Response::error('Draft not found.');
        }

        $deletedDraft = [
            'id' => $post->id,
            'title' => $post->title,
            'slug' => $post->slug,
            'deleted' => $post->delete(),
        ];

        return Response::text(json_encode($deletedDraft, JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
    }

    public function schema(JsonSchema $schema): array
    {
        return [
            'slug' => $schema->string()
                ->maxLength(255)
                ->description('The exact current slug of the draft to delete.')
                ->required(),
            'confirm' => $schema->boolean()
                ->description('Must be true to permanently delete the draft.')
                ->required(),
        ];
    }
}
