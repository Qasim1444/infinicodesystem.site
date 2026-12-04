<?php

namespace App\Mcp\Servers;

use App\Mcp\Tools\CreateBlogDraft;
use App\Mcp\Tools\GetBlogDraft;
use App\Mcp\Tools\ListBlogDrafts;
use App\Mcp\Tools\ManageBlogTaxonomy;
use App\Mcp\Tools\UpdateBlogDraft;
use Laravel\Mcp\Server;
use Laravel\Mcp\Server\Attributes\Instructions;
use Laravel\Mcp\Server\Attributes\Name;
use Laravel\Mcp\Server\Attributes\Version;
use Laravel\Mcp\Server\Tool;

class BlogServer extends Server
{
    /** @var array<int, class-string<Tool>> */
    protected array $tools = [ListBlogDrafts::class, GetBlogDraft::class, CreateBlogDraft::class, UpdateBlogDraft::class, ManageBlogTaxonomy::class];
}
