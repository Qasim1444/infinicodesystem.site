<?php

namespace App\Mcp\Tools;

use App\Mcp\Tools\Concerns\ValidatesBlogDraftInput;
use App\Models\BlogPost;
use Illuminate\Contracts\JsonSchema\JsonSchema;
use Illuminate\Support\Str;
use Laravel\Mcp\Request;
use Laravel\Mcp\Response;
use Laravel\Mcp\Server\Attributes\Description;
use Laravel\Mcp\Server\Tool;

#[Description('Create a blog draft for administrator review. Categories and tags are resolved against the database and created when missing. This tool cannot publish or feature posts.')]
class CreateBlogDraft extends Tool
{
    use ValidatesBlogDraftInput;
    public function handle(Request $request): Response
    {
        $data = $this->validatedInput($request, ['title','slug','excerpt','content','category','tags','meta_title','meta_description'], ['title'=>['required','string','max:255'],'slug'=>['nullable','string','max:255','alpha_dash','unique:posts,slug'],'excerpt'=>['required','string','max:2000'],'content'=>['required','string','max:50000'],'category'=>['nullable','string','max:100'],'tags'=>['nullable','array'],'tags.*'=>['string','max:100'],'meta_title'=>['nullable','string','max:255'],'meta_description'=>['nullable','string','max:500']]);
        if ($data instanceof Response) return $data;
        $user = $request->user('api');
        $slug = filled($data['slug'] ?? null) ? $data['slug'] : $this->uniqueSlug(Str::slug($data['title']));
        $post = BlogPost::query()->create(['user_id'=>$user?->getAuthIdentifier(),'title'=>$data['title'],'slug'=>$slug,'excerpt'=>$data['excerpt'],'content'=>$data['content'],'category_id'=>$this->categoryId($data['category'] ?? null),'author_name'=>$user?->getAuthIdentifier() ? $user->name : 'Infinicode System','author_role'=>'AI-assisted draft','meta_title'=>$data['meta_title'] ?? null,'meta_description'=>$data['meta_description'] ?? null,'status'=>'draft','is_featured'=>false,'is_published'=>false,'published_at'=>null,'article_layout'=>null]);
        $post->blogTags()->sync($this->tagIds($data['tags'] ?? null));
        return Response::text(json_encode(['id'=>$post->id,'title'=>$post->title,'slug'=>$post->slug,'category'=>$post->category()->value('name'),'tags'=>$post->blogTags()->pluck('name')->all(),'status'=>$post->status,'is_published'=>$post->is_published], JSON_THROW_ON_ERROR|JSON_UNESCAPED_SLASHES|JSON_UNESCAPED_UNICODE));
    }
    public function schema(JsonSchema $schema): array { return ['title'=>$schema->string()->max(255)->required(),'slug'=>$schema->string()->max(255),'excerpt'=>$schema->string()->max(2000)->required(),'content'=>$schema->string()->max(50000)->required(),'category'=>$schema->string()->max(100),'tags'=>$schema->array(),'meta_title'=>$schema->string()->max(255),'meta_description'=>$schema->string()->max(500)]; }
}
