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

## Blade component reference

The package exposes wrappers for the existing CSS component classes. The wrapper adds the base class and forwards standard HTML attributes; it does not replace the underlying HTML semantics.

| Blade component | Base class / element |
| --- | --- |
| `x-php-ui::button` | `button.ui-button` |
| `x-php-ui::badge` | `span.ui-badge` |
| `x-php-ui::alert` | `div.ui-alert` |
| `x-php-ui::card` | `section.ui-card` |
| `x-php-ui::form` | `form.ui-form` |
| `x-php-ui::input`, `textarea`, `select` | Native form controls |
| `x-php-ui::checkbox`, `radio`, `switch` | Native checkbox/radio controls |
| `x-php-ui::modal`, `dropdown`, `tabs` | Interactive component wrappers |
| `x-php-ui::accordion`, `tooltip` | Content wrappers |
| `x-php-ui::table`, `pagination` | Data/navigation wrappers |
| `x-php-ui::spinner`, `skeleton`, `progress` | Loading/progress indicators |
| `x-php-ui::empty-state` | Empty-state section |
| `x-php-ui::navbar`, `sidebar`, `breadcrumb` | Navigation wrappers |
| `x-php-ui::toast-container` | Accessible toast live region |

The button, badge, and alert components accept a `variant` prop that maps to the matching existing modifier class:

```blade
<x-php-ui::button variant="danger">Delete</x-php-ui::button>
<x-php-ui::badge variant="success">Published</x-php-ui::badge>
<x-php-ui::alert variant="warning">Review the details.</x-php-ui::alert>
```

For complex components, keep the documented inner HTML structure and data attributes. For example, a modal still uses a native `<dialog>` with a trigger that references its ID:

```blade
<button type="button" data-ui-modal-open="confirm-dialog">Open</button>

<x-php-ui::modal id="confirm-dialog">
    <h2>Confirm action</h2>
    <button type="button" data-ui-modal-close>Close</button>
</x-php-ui::modal>
```

To trigger a toast from any JavaScript context:

```js
document.dispatchEvent(new CustomEvent('php-ui:toast', {
    detail: {
        message: 'Saved successfully.',
        type: 'success',
        title: 'Complete',
        duration: 4000
    }
}));
```
