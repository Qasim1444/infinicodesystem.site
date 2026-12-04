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

#[Name('Infinicode Blog')]
#[Version('1.0.0')]
#[Instructions('Read, create, and update blog drafts, categories, and tags only. Never publish or delete a post; an administrator must review and publish drafts in the Filament admin panel.')]
class BlogServer extends Server
{
    /** @var array<int, class-string<Tool>> */
<<<<<<< HEAD
    protected array $tools = [ListBlogDrafts::class, GetBlogDraft::class, CreateBlogDraft::class, UpdateBlogDraft::class, ManageBlogTaxonomy::class];
}
=======
    protected array $tools = [
        ListBlogDrafts::class,
        GetBlogDraft::class,
        CreateBlogDraft::class,
        UpdateBlogDraft::class,
        ManageBlogTaxonomy::class,
    ];
}
>>>>>>> c7353ba5b02cf086b1644e443fda7a593ab63559
