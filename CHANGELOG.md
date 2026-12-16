# Changelog

All notable changes to this project will be documented in this file.

## [1.3.1] - 2026-12-16

### Improved
- Refined toast notifications with accessible semantic icons, restrained type-specific colors, cleaner spacing, and consistent light/dark mode styling.

### Improved
- Added clearly labeled Success, Error, Warning, and Info toast examples to the showcase so each notification type is identifiable before interaction.

### Fixed
- Prevented long utility names, descriptions, previews, and code examples from overflowing or breaking the Utilities showcase layout across desktop and mobile widths.

### Improved
- Expanded the Utilities showcase to cover every utility class with a plain-HTML preview, a practical explanation, searchable categories, and an individual copyable HTML example.

### Improved
- Reworked the utility showcase into focused, individual examples with a live preview and a separate copyable HTML snippet for each example.

### Improved
- Rebuilt the GitHub Pages showcase as a searchable, categorized component documentation experience with a responsive sidebar, live previews, HTML code panels, and copy controls.

### Added
- GitHub Actions checks for Composer metadata, PHP syntax across supported PHP versions, and JavaScript syntax.
- Additional Blade wrappers for forms, navigation, data display, loading, progress, and feedback components.
- Optional Laravel service provider with Composer package auto-discovery.
- Namespaced anonymous Blade components for common UI elements.
- Layout, spacing, typography, sizing, and screen-reader utility classes.
- Laravel and Livewire integration guide.

### Improved
- Toast notifications now use readable foreground, close-control, and intent-accent colors in dark mode.
- Toast notifications insert user-provided content with `textContent` instead of `innerHTML`.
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

## [1.2.0] - 2026-12-12

### Added
- Added reusable Page Header styling with title, description, and action sections.

### Improved
- Redesigned Accordion with a cleaner, more polished appearance.
- Refined component styling for greater visual consistency.
- Improved the utility showcase with visual examples and copy-to-clipboard functionality.
- Improved showcase navigation and stylesheet caching.

### Documentation
- Updated README documentation and usage examples.

### Compatibility
- Preserves the HTML-first architecture.
- No Tailwind CSS or Flux UI dependency.
- No intentional breaking API changes.

## [1.1.0] - 2026-12-12

### Improved
- Refined existing components with a cleaner, Flux-inspired design.
- Improved dark mode and component consistency.
- Expanded utility classes for layout, spacing, colors, borders, typography, and responsive design.
- Added a visual utility showcase.
- Updated documentation and usage examples.

### Compatibility
- Backward-compatible update.
- No intentional breaking API changes.
- No Tailwind CSS or Flux UI dependency.

## [1.0.1] - 2026-09-26

### Improved
- Improved navbar responsive behavior on small screens.
- Added start, center, and end navbar navigation alignment options.
- Improved mobile navbar link spacing and alignment.
- Improved mobile navbar action spacing.
- Improved navbar toggle behavior and layout stability.
- Enforced full-width button behavior.

### Compatibility
- Backward-compatible update.
- No breaking API changes.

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
