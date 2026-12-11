<?php

declare(strict_types=1);

namespace MuradCade\PhpUI\Laravel;

use Illuminate\Support\Facades\Blade;
use Illuminate\Support\ServiceProvider;

final class PhpUiServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        $componentPath = __DIR__ . '/../../resources/views/components';

        if (class_exists(Blade::class) && is_dir($componentPath)) {
            Blade::anonymousComponentPath($componentPath, 'php-ui');
        }

        $this->publishes([
            __DIR__ . '/../../assets' => public_path('vendor/php-ui'),
        ], 'php-ui-assets');
    }
}
