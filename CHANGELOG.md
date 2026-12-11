# Changelog

All notable changes to this project will be documented in this file.

## Unreleased

### Added
- GitHub Actions checks for Composer metadata, PHP syntax across supported PHP versions, and JavaScript syntax.
- Additional Blade wrappers for forms, navigation, data display, loading, progress, and feedback components.
- Optional Laravel service provider with Composer package auto-discovery.
- Namespaced anonymous Blade components for common UI elements.
- Layout, spacing, typography, sizing, and screen-reader utility classes.
- Laravel and Livewire integration guide.

### Improved
- Toast notifications now insert user-provided content with `textContent` instead of `innerHTML`.
- Toasts support configurable duration, an accessible live region, and a `php-ui:toast` custom event.
- Dropdowns support keyboard navigation, Escape-to-close, and focus restoration.
- Tabs support arrow-key, Home, and End navigation with roving tab focus.
- Modal interactions emit `php-ui:modal-open` and `php-ui:modal-close` events.

## [1.0.0] - 2026-09-26

### Added
- Initial release of PHP UI.
- HTML-first UI components for PHP applications.
- Reusable CSS components.
- Vanilla JavaScript components.
- Central `ui.css` and `ui.js` entry points.
- Button, form, feedback, navigation, and layout components.
- Responsive design and accessibility-focused component structure.
- Documentation and examples.
