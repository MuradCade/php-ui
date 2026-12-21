# Changelog

All notable changes to this project will be documented in this file.

## [1.4.0] - 2026-12-22

### Added
- Added reusable image styling with responsive sizing, aspect ratios, cover/contain fitting, and rounded variants.
- Added avatar styling with size variants, initials and photo support, status indicators, square avatars, and overlapping avatar groups.
- Added local SVG image assets for reliable showcase examples.

### Improved
- Streamlined the Images & Avatars showcase to match the presentation style of other components, with focused image, card, avatar size, status, and group examples plus a single copy-code action.
- Improved image and avatar presentation, including photo positioning, avatar group overlap, and RTL-aware status indicators.
- Improved GitHub Pages deployment reliability by separating the build and deploy jobs.

### Documentation
- Expanded README guidance for image and avatar usage, including examples and limitations.

### Compatibility
- Preserves PHP UI's HTML-first, framework-independent architecture.
- No Tailwind CSS or Flux UI dependency.
- No intentional breaking API changes.

## [1.3.1] - 2026-12-16

### Added
- Added semantic icons and intent-specific visual treatments for Success, Error, Warning, and Info toast notifications.
- Added GitHub Actions checks for Composer metadata, PHP syntax, and JavaScript syntax.
- Added additional Blade wrappers and an optional Laravel service provider with Composer auto-discovery.
- Added layout, spacing, typography, sizing, and screen-reader utility classes.

### Improved
- Refined toast layout, typography, borders, shadows, close controls, responsive sizing, and light/dark theme styling without changing the existing toast API.
- Improved toast accessibility with a live region, configurable duration, safe text rendering, and a custom event.
- Improved keyboard accessibility for dropdowns and tabs, including Escape, arrow-key, Home, and End navigation.
- Added modal lifecycle events for opening and closing.
- Rebuilt the showcase as searchable, categorized component documentation with responsive navigation, live previews, and copyable HTML examples.
- Expanded the Utilities showcase with practical previews, explanations, search, and individual copyable examples.
- Improved showcase layout on desktop and mobile to prevent long content from overflowing.

### Documentation
- Expanded Laravel and Livewire integration guidance and updated package usage examples.

### Compatibility
- Preserves PHP UI's HTML-first, framework-independent architecture.
- No Tailwind CSS or Flux UI dependency.
- No intentional breaking API changes.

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
