<?php

declare(strict_types=1);

namespace MuradCade\\PhpUI\\Laravel;

use Illuminate\\Support\\ServiceProvider;

final class PhpUiServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        $this->publishes([
            dirname(__DIR__, 2) . '/assets' => public_path('vendor/php-ui'),
        ], 'php-ui-assets');
    }
}
