# Laravel and Livewire usage

PHP UI is HTML-first and framework-independent. Laravel and Livewire projects use the **same ordinary HTML markup, CSS classes, data attributes, and JavaScript** as vanilla PHP projects.

PHP UI does not provide or require Blade components. There are no `<x-php-ui::...>` tags, custom PHP rendering methods, or framework-specific component wrappers.

## Install

```bash
composer require muradcade/php-ui
php artisan vendor:publish --tag=php-ui-assets
```

Laravel package auto-discovery registers a small service provider only to publish the static assets. It does not register Blade components or change Blade rendering.

The assets are published to:

- `public/vendor/php-ui/css`
- `public/vendor/php-ui/js`

## Include the assets in your layout

Add these tags to your main Blade layout, such as `resources/views/layouts/app.blade.php`:

```blade
<link rel="stylesheet" href="{{ asset('vendor/php-ui/css/ui.css') }}">
<script type="module" src="{{ asset('vendor/php-ui/js/ui.js') }}"></script>
```

Include them once in the layout, not in every page.

## Use ordinary HTML in Blade

Use standard HTML elements and PHP UI classes. This works in regular Laravel Blade views and Livewire 4 component views:

```blade
<div class="ui-card">
    <h2 class="ui-card-title">Create exam</h2>

    <form wire:submit="save" class="ui-form">
        <div class="ui-form-group">
            <label for="title" class="ui-label">Exam title</label>

            <input
                id="title"
                type="text"
                wire:model="title"
                class="ui-input"
                placeholder="Enter exam title"
            >
        </div>

        <button
            type="submit"
            class="ui-button ui-button-primary"
            wire:loading.attr="disabled"
        >
            Save exam
        </button>
    </form>
</div>
```

Livewire directives such as `wire:model`, `wire:submit`, and `wire:loading` remain standard Livewire features. PHP UI only provides the presentation layer through HTML, CSS, and vanilla JavaScript.

## Vanilla PHP

The markup is identical in a vanilla PHP application:

```php
<form method="POST" action="/exams">
    <label for="title" class="ui-label">Exam title</label>
    <input id="title" name="title" class="ui-input" type="text">

    <button class="ui-button ui-button-primary" type="submit">
        Save exam
    </button>
</form>
```

The only framework-specific difference is how your application handles routing, form submission, validation, and data. The UI markup and assets stay the same.

## Re-publishing updated assets

After updating the Composer package, publish the latest assets again:

```bash
php artisan vendor:publish --tag=php-ui-assets --force
```

## Important

PHP UI does not replace Laravel or Livewire functionality. Continue using Laravel for routing, validation, authorization, and persistence, and Livewire for reactive server interactions. PHP UI remains the shared HTML/CSS/JavaScript design system.
