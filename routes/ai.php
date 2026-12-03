<?php

use App\Mcp\Servers\BlogServer;
use Illuminate\Support\Facades\Route;
use Laravel\Mcp\Facades\Mcp;

Route::middleware('throttle:60,1')->group(function (): void {
    Mcp::oauthRoutes();
});

Mcp::web('/mcp/blog', BlogServer::class)
    ->middleware(['auth:api', 'can:manage-blog', 'throttle:60,1']);
