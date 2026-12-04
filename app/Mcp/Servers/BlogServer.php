<?php

namespace App\Mcp\Servers;

use App\Mcp\Tools\CreateBlogDraft;
use App\Mcp\Tools\DeleteBlogDraft;
use App\Mcp\Tools\GetBlogDraft;
use App\Mcp\Tools\ListBlogDrafts;
use App\Mcp\Tools\UpdateBlogDraft;
use Laravel\Mcp\Server;
use Laravel\Mcp\Server\Attributes\Instructions;
use Laravel\Mcp\Server\Attributes\Name;
use Laravel\Mcp\Server\Attributes\Version;
use Laravel\Mcp\Server\Tool;

#[Name('Infinicode Blog')]
#[Version('1.0.0')]
#[Instructions('List, read, create, update, and delete blog drafts only. Deletion is permanent and requires confirm=true. Published posts cannot be read, updated, or deleted through MCP. An administrator must review and publish drafts in the Filament admin panel.')]
class BlogServer extends Server
{
    /** @var array<int, class-string<Tool>> */
    protected array $tools = [
        ListBlogDrafts::class,
        GetBlogDraft::class,
        CreateBlogDraft::class,
        UpdateBlogDraft::class,
        DeleteBlogDraft::class,
    ];
}
