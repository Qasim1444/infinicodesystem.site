<?php

namespace Tests\Feature;

use App\Mcp\Servers\BlogServer;
use App\Mcp\Tools\CreateBlogDraft;
use App\Mcp\Tools\GetBlogDraft;
use App\Mcp\Tools\ListBlogDrafts;
use App\Mcp\Tools\UpdateBlogDraft;
use App\Models\BlogPost;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BlogMcpDraftTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_create_read_and_update_a_blog_draft(): void
    {
        $admin = User::factory()->create();
        $admin->is_admin = true;
        $admin->save();

        BlogServer::actingAs($admin, 'api')
            ->tool(CreateBlogDraft::class, [
                'title' => 'AI-assisted draft',
                'excerpt' => 'A summary created through MCP.',
                'content' => "## Draft body\n\nContent before review.",
                'category' => 'AI & Automation',
            ])
            ->assertOk()
            ->assertSee('"is_published":false');

        $post = BlogPost::query()->where('slug', 'ai-assisted-draft')->firstOrFail();

        $this->assertSame('draft', $post->status);
        $this->assertFalse($post->is_published);
        $this->assertSame('AI & Automation', $post->category?->name);

        BlogServer::actingAs($admin, 'api')
            ->tool(GetBlogDraft::class, ['slug' => $post->slug])
            ->assertOk()
            ->assertSee('Content before review.');

        BlogServer::actingAs($admin, 'api')
            ->tool(ListBlogDrafts::class)
            ->assertOk()
            ->assertSee('AI-assisted draft');

        BlogServer::actingAs($admin, 'api')
            ->tool(UpdateBlogDraft::class, [
                'slug' => $post->slug,
                'content' => "## Revised draft\n\nUpdated before review.",
            ])
            ->assertOk()
            ->assertSee('"is_published":false');

        $post->refresh();

        $this->assertSame("## Revised draft\n\nUpdated before review.", $post->content);
        $this->assertSame('draft', $post->status);
        $this->assertFalse($post->is_published);
    }

    public function test_mcp_cannot_publish_posts_or_read_and_update_published_posts(): void
    {
        $admin = User::factory()->create();
        $admin->is_admin = true;
        $admin->save();
        $published = BlogPost::query()->create([
            'title' => 'Published article',
            'slug' => 'published-article',
            'excerpt' => 'Already published.',
            'content' => 'Published content.',
            'status' => 'published',
            'is_published' => true,
            'published_at' => now()->subDay(),
        ]);

        BlogServer::actingAs($admin, 'api')
            ->tool(CreateBlogDraft::class, [
                'title' => 'Attempted published article',
                'excerpt' => 'This must not be stored.',
                'content' => 'No publish flag may be accepted.',
                'is_published' => true,
            ])
            ->assertHasErrors(['Unsupported field(s): is_published.']);

        BlogServer::actingAs($admin, 'api')
            ->tool(GetBlogDraft::class, ['slug' => $published->slug])
            ->assertHasErrors(['Draft not found.']);

        BlogServer::actingAs($admin, 'api')
            ->tool(UpdateBlogDraft::class, [
                'slug' => $published->slug,
                'content' => 'An MCP client must not alter this.',
            ])
            ->assertHasErrors(['Draft not found.']);

        $published->refresh();

        $this->assertSame('Published content.', $published->content);
        $this->assertDatabaseMissing('posts', ['slug' => 'attempted-published-article']);
    }

    public function test_mcp_endpoint_requires_an_admin_access_token_and_exposes_oauth_discovery(): void
    {
        $this->postJson('/mcp/blog', [
            'jsonrpc' => '2.0',
            'id' => 1,
            'method' => 'tools/list',
            'params' => [],
        ])->assertUnauthorized();

        $user = User::factory()->create();

        $this->actingAs($user, 'api')
            ->postJson('/mcp/blog', [
                'jsonrpc' => '2.0',
                'id' => 1,
                'method' => 'tools/list',
                'params' => [],
            ])
            ->assertForbidden();

        $this->get('/.well-known/oauth-authorization-server')
            ->assertOk()
            ->assertJsonPath('authorization_endpoint', route('passport.authorizations.authorize'))
            ->assertJsonPath('token_endpoint', route('passport.token'));
    }
}
