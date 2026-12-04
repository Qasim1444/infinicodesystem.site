<?php

namespace App\Mcp\Tools\Concerns;

use App\Models\BlogCategory;
use App\Models\BlogPost;
use App\Models\BlogTag;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;

trait ValidatesBlogDraftInput
{
    private function validatedInput(Request $request, array $allowedFields, array $rules): array|Response
    {
        $unknownFields = array_diff(array_keys($request->all()), $allowedFields);
        if ($unknownFields !== []) return Response::error('Unsupported field(s): '.implode(', ', $unknownFields).'.');
        try { return $request->validate($rules); } catch (ValidationException $exception) { return Response::error(collect($exception->errors())->flatten()->implode(' ')); }
    }

    private function categoryId(?string $name): ?int
    {
        if (blank($name)) return null;
        $category = BlogCategory::query()->where('name', $name)->first();
        if ($category !== null) return $category->id;
        $baseSlug = Str::slug($name) ?: 'category'; $slug = $baseSlug; $suffix = 2;
        while (BlogCategory::query()->where('slug', $slug)->exists()) { $slug = "{$baseSlug}-{$suffix}"; $suffix++; }
        return BlogCategory::query()->create(['name' => $name, 'slug' => $slug])->id;
    }

    private function tagIds(?array $names): array
    {
        return collect($names ?? [])->map(static fn (string $name): string => trim($name))->filter()->unique(fn (string $name): string => Str::lower($name))->map(function (string $name): int {
            $tag = BlogTag::query()->where('name', $name)->first();
            if ($tag !== null) return $tag->id;
            $baseSlug = Str::slug($name) ?: 'tag'; $slug = $baseSlug; $suffix = 2;
            while (BlogTag::query()->where('slug', $slug)->exists()) { $slug = "{$baseSlug}-{$suffix}"; $suffix++; }
            return BlogTag::query()->create(['name' => $name, 'slug' => $slug])->id;
        })->values()->all();
    }

    /** @param array<int, string>|null $names */
    private function tagIds(?array $names): array
    {
        return collect($names ?? [])
            ->map(static fn (string $name): string => trim($name))
            ->filter()
            ->unique(fn (string $name): string => Str::lower($name))
            ->map(function (string $name): int {
                $tag = BlogTag::query()->where('name', $name)->first();

                if ($tag !== null) {
                    return $tag->id;
                }

                $baseSlug = Str::slug($name) ?: 'tag';
                $slug = $baseSlug;
                $suffix = 2;

                while (BlogTag::query()->where('slug', $slug)->exists()) {
                    $slug = "{$baseSlug}-{$suffix}";
                    $suffix++;
                }

                return BlogTag::query()->create([
                    'name' => $name,
                    'slug' => $slug,
                ])->id;
            })
            ->values()
            ->all();
    }

    private function uniqueSlug(string $slug): string
    {
        $baseSlug = Str::slug($slug) ?: 'draft'; $candidate = $baseSlug; $suffix = 2;
        while (BlogPost::query()->where('slug', $candidate)->exists()) { $candidate = "{$baseSlug}-{$suffix}"; $suffix++; }
        return $candidate;
    }
}