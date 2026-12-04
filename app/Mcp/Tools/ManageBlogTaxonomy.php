<?php

namespace App\Mcp\Tools;

use App\Models\BlogCategory;
use App\Models\BlogTag;
use Illuminate\Contracts\JsonSchema\JsonSchema;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\Server\Attributes\Description;
use Laravel\Mcp\Server\Tool;

#[Description('List or create blog categories and tags using the existing categories and tags database tables. Deletion is not supported.')]
class ManageBlogTaxonomy extends Tool
{
    public function handle(Request $request): Response
    {
        try {
            $data = $request->validate([
                'operation' => ['required', 'string', 'in:list,create'],
                'type' => ['required', 'string', 'in:category,tag'],
                'name' => ['nullable', 'string', 'max:100'],
                'description' => ['nullable', 'string'],
            ]);
        } catch (ValidationException $exception) {
            return Response::error(collect($exception->errors())->flatten()->implode(' '));
        }

        $model = $data['type'] === 'category' ? BlogCategory::query() : BlogTag::query();

        if ($data['operation'] === 'list') {
            return Response::text(json_encode(
                $model->orderBy('name')->get(['id', 'name', 'slug', ...($data['type'] === 'category' ? ['description'] : [])])->all(),
                JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE,
            ));
        }

        if (blank($data['name'] ?? null)) {
            return Response::error('A name is required when creating a category or tag.');
        }

        $existing = $model->where('name', $data['name'])->first();

        if ($existing !== null) {
            return Response::text(json_encode([
                'id' => $existing->id,
                'name' => $existing->name,
                'slug' => $existing->slug,
                'created' => false,
            ], JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
        }

        $baseSlug = Str::slug($data['name']) ?: $data['type'];
        $slug = $baseSlug;
        $suffix = 2;

        while ($model->where('slug', $slug)->exists()) {
            $slug = "{$baseSlug}-{$suffix}";
            $suffix++;
        }

        $attributes = [
            'name' => $data['name'],
            'slug' => $slug,
        ];

        if ($data['type'] === 'category') {
            $attributes['description'] = $data['description'] ?? null;
        }

        $record = $model->create($attributes);

        return Response::text(json_encode([
            'id' => $record->id,
            'name' => $record->name,
            'slug' => $record->slug,
            'created' => true,
        ], JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
    }

    public function schema(JsonSchema $schema): array
    {
        return [
            'operation' => $schema->string()->description('Use list or create.'),
            'type' => $schema->string()->description('Use category or tag.'),
            'name' => $schema->string()->description('Name for a new category or tag.'),
            'description' => $schema->string()->description('Optional category description.'),
        ];
    }
}