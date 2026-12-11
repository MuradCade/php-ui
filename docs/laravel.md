# Laravel integration

PHP UI keeps its core framework independent. Laravel integration is optional and does not change the HTML-first API.

## Requirements

- PHP 8.1 or newer
- Laravel 10 or newer
- Composer

## Install

```bash
composer require muradcade/php-ui
php artisan vendor:publish --tag=php-ui-assets
```

Laravel package auto-discovery registers the service provider. If package discovery is disabled, add `MuradCade\\PhpUI\\Laravel\\PhpUiServiceProvider::class` to the providers list in your application bootstrap configuration.

The published assets are available under `public/vendor/php-ui`:

```blade
<link rel="stylesheet" href="{{ asset('vendor/php-ui/css/ui.css') }}">
<script type="module" src="{{ asset('vendor/php-ui/js/ui.js') }}"></script>
```

## Blade components

Anonymous components are registered with the `php-ui` namespace:

```blade
<x-php-ui::button type="submit">Save changes</x-php-ui::button>

<x-php-ui::badge class="ui-badge-success">Active</x-php-ui::badge>

<x-php-ui::alert class="ui-alert-success">
    Your changes have been saved.
</x-php-ui::alert>

<x-php-ui::card>
    <h2>Exam details</h2>
    <p>Card content goes here.</p>
</x-php-ui::card>

<x-php-ui::input name="title" id="title" type="text" />

<x-php-ui::textarea name="description" rows="4" />
```

All standard HTML attributes are forwarded to the underlying element. Use the existing `ui-*` classes to select visual variants. The components do not perform validation, authorization, persistence, or form submission; those remain application responsibilities.

## Livewire

The Blade components can be used inside Livewire 4 component views. PHP UI does not require Livewire, Alpine.js, or a custom PHP rendering API. For Livewire forms, continue to use Livewire directives on the component:

```blade
<x-php-ui::input wire:model="title" id="title" name="title" />
<x-php-ui::button type="submit" wire:loading.attr="disabled">
    Save
</x-php-ui::button>
```

## Vanilla PHP

For a plain PHP project, do not use Blade components. Write ordinary HTML and include the published or package assets directly. The CSS and JavaScript core has no Laravel dependency.
