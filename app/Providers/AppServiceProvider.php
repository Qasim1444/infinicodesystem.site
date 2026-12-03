<?php

namespace App\Providers;

use App\Models\User;
use Illuminate\Contracts\View\View;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;
use Laravel\Passport\Passport;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Gate::define('manage-blog', static fn (User $user): bool => (bool) $user->is_admin);

        Passport::authorizationView(
            static fn (array $parameters): View => view('mcp.authorize', $parameters),
        );
    }
}
