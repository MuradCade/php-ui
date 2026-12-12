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

## [1.3.0] - 2026-12-12

### Added
- Three appearance preferences: Light, Dark, and System.
- Automatic operating-system theme detection, including live updates when the system preference changes.
- Theme appearance API methods: `PHPUI.theme.getAppearance()` and `PHPUI.theme.setAppearance()`.

### Improved
- Refined dark mode with semantic design tokens for surfaces, text, borders, accents, focus states, overlays, and shadows.
- Improved dark theme consistency across components and interactive states.
- Persisted appearance preferences and synchronized theme controls across browser tabs.
- Updated the showcase with Light, Dark, and System appearance controls.

### Documentation
- Expanded README guidance for theme configuration, automatic theme detection, and the appearance selector.

### Compatibility
- Preserves PHP UI's HTML-first, framework-independent architecture.
- No Tailwind CSS or Flux UI dependency.
- No intentional breaking API changes.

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
