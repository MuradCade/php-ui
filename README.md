# PHP UI

A clean, lightweight, HTML-first UI library for PHP applications.

PHP UI gives your application ready-made styles and interactive behaviors for common interface elements such as buttons, forms, cards, alerts, modals, dropdowns, and toasts.

**You do not need to learn a new PHP API.** You write normal HTML, add PHP UI classes or data attributes, and PHP UI handles the presentation.

See the [Changelog](CHANGELOG.md) for a record of changes in every version, and browse the [GitHub Releases](https://github.com/MuradCade/php-ui/releases) to explore published versions and their release notes.

## Start here

New to PHP UI? Follow these steps in order. You can get your first component on the page in a few minutes.

### 1. Check the requirements

- PHP 8.1 or newer
- [Composer](https://getcomposer.org/) installed
- A PHP project (plain PHP or a supported framework)

You do not need Laravel, Livewire, Tailwind CSS, Flux UI, Node.js, or a JavaScript framework to use the core package.

### 2. Install the package

Open a terminal in your PHP project's main directory and run:

```bash
composer require muradcade/php-ui
```

Composer downloads PHP UI into your project's `vendor` directory.

### 3. Add the PHP UI files to your page

Add the stylesheet link inside your page's `<head>`. Add the JavaScript file near the end of your page, before `</body>`.

```html
<link rel="stylesheet" href="vendor/muradcade/php-ui/assets/css/ui.css">
<script type="module" src="vendor/muradcade/php-ui/assets/js/ui.js"></script>
```

- **CSS is required** to display PHP UI's design.
- **JavaScript is optional** for components that only need styling.
- Include `ui.js` if you use interactive components such as modals, dropdowns, tabs, navbar, sidebar, toasts, or the theme controller.
- Include each file only once in your shared page layout.

### 4. Create your first component

Try this button in any HTML or PHP page:

```html
<button type="button" class="ui-button ui-button-primary">
    Create exam
</button>
```

That's it. The `class` attribute tells PHP UI which styles to apply. The button remains a normal HTML button, so your existing forms, links, and application logic continue to work as usual.

### 5. Try a few more components

You can combine PHP UI classes with normal HTML:

```html
<div class="ui-card">
    <div class="ui-card-header">
        <h2 class="ui-card-title">Exam details</h2>
        <p class="ui-card-description">Manage your upcoming exam.</p>
    </div>

    <div class="ui-card-body">
        <label class="ui-label" for="exam-name">Exam name</label>
        <input
            id="exam-name"
            type="text"
            class="ui-input"
            placeholder="Enter exam name"
        >

        <button type="button" class="ui-button ui-button-primary">
            Save exam
        </button>
    </div>
</div>
```

### 6. Open the live showcase

Visit the [PHP UI showcase](https://muradcade.github.io/php-ui/) to browse components by category, search the component list, switch between light and dark themes, inspect live previews, and copy HTML examples.

## Choose your PHP setup

<details>
<summary><strong>Plain PHP</strong></summary>

Use the Composer installation and asset paths shown above. For example, save your page as `index.php` in your project root and reference the files from the `vendor` directory.

Start PHP's local development server from that project directory:

```bash
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

</details>

<details>
<summary><strong>Laravel and Livewire</strong></summary>

Install the package and publish its public assets:

```bash
composer require muradcade/php-ui
php artisan vendor:publish --tag=php-ui-assets
```

Add these lines once to your main Blade layout, for example `resources/views/layouts/app.blade.php`:

```blade
<link rel="stylesheet" href="{{ asset('vendor/php-ui/css/ui.css') }}">
<script type="module" src="{{ asset('vendor/php-ui/js/ui.js') }}"></script>
```

Then use the same HTML classes in Blade or Livewire views:

```blade
<div class="ui-card">
    <h2 class="ui-card-title">Create exam</h2>

    <input
        type="text"
        wire:model="title"
        class="ui-input"
        placeholder="Exam title"
    >

    <button
        type="button"
        class="ui-button ui-button-primary"
        wire:click="save"
    >
        Save exam
    </button>
</div>
```

PHP UI handles the appearance. Laravel and Livewire continue to handle routing, validation, database operations, and server-side behavior. PHP UI does not add custom Blade tags such as `<x-php-ui::button>`.

See the complete [Laravel and Livewire guide](docs/laravel.md) for more details.

</details>

## A few important concepts

| If you see... | It means... |
| --- | --- |
| `ui-button`, `ui-card`, `ui-input` | CSS classes that style ordinary HTML elements. |
| `data-ui-...` | An HTML attribute used to connect an element to an interactive PHP UI behavior. |
| `ui.js` | The JavaScript entry file that enables PHP UI's interactive components. |
| `ui.css` | The main stylesheet that loads the component styles. |

**PHP UI does not replace your application logic.** For example, a styled submit button does not save data by itself. Your PHP code, Laravel controller, or Livewire component still handles the form submission.

## If something does not work

- **The component looks unstyled:** check that the `ui.css` URL is correct and that the browser can load it.
- **A modal, dropdown, tab, toast, or navigation toggle does nothing:** check that `ui.js` is included and that the browser console has no JavaScript errors.
- **Laravel cannot find the asset files:** run `php artisan vendor:publish --tag=php-ui-assets` and check the `public/vendor/php-ui` directory.
- **You updated the Composer package but still see old styles:** republish Laravel assets with `php artisan vendor:publish --tag=php-ui-assets --force`, or clear your browser cache for a plain PHP project.

## What to read next

- [Interactive component documentation](https://muradcade.github.io/php-ui/) — browse categorized components, inspect live previews, and copy HTML markup.
- [Laravel and Livewire guide](docs/laravel.md) — framework-specific installation and examples.
- [Component examples](examples/index.php) — see the components together in one page.
- [Changelog](CHANGELOG.md) — review changes in each version.
- [GitHub Releases](https://github.com/MuradCade/php-ui/releases) — see published versions and release notes.

## Features

* HTML-first
* Framework independent
* Accessible
* Responsive
* Lightweight
* Vanilla JavaScript
* Reusable components
* CSS design tokens
* No JavaScript framework required
* Works in Laravel Blade and Livewire using ordinary HTML

# Themes

PHP UI includes light and dark theme styling and a built-in theme toggle. The default theme is light. Use the `data-ui-theme="dark"` attribute or the `.ui-theme-dark` class to activate dark mode manually.

### Built-in theme toggle

Use PHP UI's existing **Switch** component for the control. Add `data-ui-theme-toggle` to its checkbox; no separate theme-toggle component or custom markup is required.

```html
<label class="ui-switch-wrapper">
    <input
        class="ui-switch"
        type="checkbox"
        role="switch"
        data-ui-theme-toggle
        aria-label="Dark mode">
    <span class="ui-switch-label">Dark mode</span>
</label>
```

The controller synchronizes the checkbox state and any `data-ui-theme-appearance` select control. It remembers the selected appearance (`light`, `dark`, or `system`) in browser storage. Existing `light` and `dark` preferences remain valid.

### Automatic theme detection

PHP UI includes automatic operating-system theme detection through the `system` appearance mode:

- When `system` is selected, PHP UI reads the device's preferred color scheme and applies the matching light or dark theme.
- If the operating-system appearance changes while the page is open, PHP UI updates the page automatically without requiring a refresh.
- The selected appearance preference is persisted in browser storage, so the choice is retained on later visits.
- Selecting `light` or `dark` overrides automatic detection until the user selects `system` again.

Use the appearance selector below to let users switch between automatic and manual theme control.

Use a select control to let users choose all three modes:

```html
<label class="ui-form-group">
    <span class="ui-label">Appearance</span>
    <select class="ui-select" data-ui-theme-appearance>
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
    </select>
</label>
```

The theme controller also exposes a small JavaScript API:

```js
PHPUI.theme.get();                 // "light" or "dark" (resolved theme)
PHPUI.theme.getAppearance();       // "light", "dark", or "system"
PHPUI.theme.set("dark");
PHPUI.theme.set("light");
PHPUI.theme.setAppearance("system");
PHPUI.theme.toggle();
```

For a page-level theme, the controller applies the resolved theme to `<html>`. A manually scoped target can still be used with `data-ui-theme-target="#selector"`; scoped changes do not overwrite the page-wide preference.

Dark mode uses semantic surface, text, border, accent, focus, overlay, and shadow tokens. The neutral zinc-based palette is layered rather than simply inverting the light theme, with separate hover, active, disabled, and focus treatments for interactive components. PHP UI remains framework-independent and does not require Tailwind or Flux UI.

### Page header example

```html
<header class="ui-page-header">
    <div class="ui-page-header-content">
        <h1 class="ui-page-title">Exams</h1>
        <p class="ui-page-description">
            Manage and organize your university exams.
        </p>
    </div>

    <div class="ui-page-header-actions">
        <button class="ui-button ui-button-primary">
            Create exam
        </button>
    </div>
</header>
```

The action area is optional. For a title and subtitle without actions, omit `ui-page-header-actions`. These classes use ordinary HTML and require no JavaScript.

---

## Quick Navigation

| Category         | Components                                                                                                                                                        |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Actions          | [Button](#button)                                                                                                                                                 |
| Forms            | [Input](#input) · [Textarea](#textarea) · [Select](#select) · [Checkbox](#checkbox) · [Radio](#radio) · [Switch](#switch) · [Form](#form)                         |
| Feedback         | [Alert](#alert) · [Badge](#badge) · [Toast](#toast) · [Spinner](#spinner) · [Skeleton](#skeleton) · [Progress](#progress) · [Empty State](#empty-state)           |
| Navigation       | [Navbar](#navbar) · [Sidebar](#sidebar) · [Breadcrumb](#breadcrumb) · [Tabs](#tabs) · [Dropdown](#dropdown) · [Accordion](#accordion) · [Pagination](#pagination) |
| Layout & Content | [Card](#card) · [Table](#table) · [Tooltip](#tooltip) · [Modal](#modal)                                                                                           |

---

# Actions

## Button

```html
<div class="ui-example-row">
    <button class="ui-button ui-button-primary">
        Primary
    </button>

    <button class="ui-button ui-button-secondary">
        Secondary
    </button>

    <button class="ui-button ui-button-success">
        Success
    </button>

    <button class="ui-button ui-button-danger">
        Danger
    </button>

    <button class="ui-button ui-button-outline">
        Outline
    </button>

    <button class="ui-button ui-button-primary ui-button-sm">
        Small
    </button>

    <button class="ui-button ui-button-primary ui-button-lg">
        Large
    </button>
</div>
```

### Block Button

```html
<button class="ui-button ui-button-primary ui-button-block">
    Continue
</button>
```

### Disabled Button

```html
<button
    class="ui-button ui-button-primary"
    disabled
>
    Disabled
</button>
```

---

# Forms

## Input

```html
<div>
    <label class="ui-label" for="name">
        Name
    </label>

    <input
        id="name"
        type="text"
        class="ui-input"
        placeholder="Enter your name"
    >
</div>
```

### Error State

```html
<div>
    <label class="ui-label" for="email">
        Email
    </label>

    <input
        id="email"
        type="email"
        class="ui-input ui-input-error"
        placeholder="Enter your email"
    >

    <span class="ui-error-message">
        Please enter a valid email address.
    </span>
</div>
```

### Help Text

```html
<div>
    <label class="ui-label" for="username">
        Username
    </label>

    <input
        id="username"
        type="text"
        class="ui-input"
        placeholder="Enter username"
    >

    <span class="ui-help">
        Your username must be unique.
    </span>
</div>
```

---

## Textarea

```html
<div>
    <label class="ui-label" for="message">
        Message
    </label>

    <textarea
        id="message"
        class="ui-textarea"
        placeholder="Write your message..."
    ></textarea>
</div>
```

### Error State

```html
<div>
    <label class="ui-label" for="error-message">
        Message with error
    </label>

    <textarea
        id="error-message"
        class="ui-textarea ui-textarea-error"
    ></textarea>

    <span class="ui-error-message">
        Message is required.
    </span>
</div>
```

---

## Select

```html
<div>
    <label class="ui-label" for="country">
        Country
    </label>

    <select
        id="country"
        class="ui-select"
    >
        <option value="">
            Select a country
        </option>

        <option value="somalia">
            Somalia
        </option>

        <option value="kenya">
            Kenya
        </option>

        <option value="ethiopia">
            Ethiopia
        </option>
    </select>
</div>
```

---

## Checkbox

```html
<label class="ui-checkbox-wrapper">
    <input
        type="checkbox"
        class="ui-checkbox"
    >

    <span class="ui-checkbox-label">
        Accept terms
    </span>
</label>
```

### Selected

```html
<label class="ui-checkbox-wrapper">
    <input
        type="checkbox"
        class="ui-checkbox"
        checked
    >

    <span class="ui-checkbox-label">
        Selected
    </span>
</label>
```

### Disabled

```html
<label class="ui-checkbox-wrapper">
    <input
        type="checkbox"
        class="ui-checkbox"
        disabled
    >

    <span class="ui-checkbox-label">
        Disabled
    </span>
</label>
```

---

## Radio

```html
<div class="ui-radio-group">
    <label class="ui-radio-wrapper">
        <input
            type="radio"
            name="plan"
            class="ui-radio"
            checked
        >

        <span class="ui-radio-label">
            Free
        </span>
    </label>

    <label class="ui-radio-wrapper">
        <input
            type="radio"
            name="plan"
            class="ui-radio"
        >

        <span class="ui-radio-label">
            Pro
        </span>
    </label>

    <label class="ui-radio-wrapper">
        <input
            type="radio"
            name="plan"
            class="ui-radio"
        >

        <span class="ui-radio-label">
            Enterprise
        </span>
    </label>
</div>
```

---

## Switch

```html
<label class="ui-switch-wrapper">
    <input
        type="checkbox"
        class="ui-switch"
    >

    <span class="ui-switch-label">
        Enable notifications
    </span>
</label>
```

### Checked

```html
<label class="ui-switch-wrapper">
    <input
        type="checkbox"
        class="ui-switch"
        checked
    >

    <span class="ui-switch-label">
        Dark mode
    </span>
</label>
```

---

## Form

```html
<form class="ui-form">
    <div class="ui-form-section">
        <div>
            <h3 class="ui-form-section-title">
                Account Information
            </h3>

            <p class="ui-form-section-description">
                Enter your account details.
            </p>
        </div>

        <div class="ui-form-group">
            <label
                class="ui-label"
                for="form-name"
            >
                Name
            </label>

            <input
                id="form-name"
                type="text"
                class="ui-input"
            >
        </div>

        <div class="ui-form-group">
            <label
                class="ui-label"
                for="form-email"
            >
                Email
            </label>

            <input
                id="form-email"
                type="email"
                class="ui-input"
            >
        </div>
    </div>

    <div class="ui-form-actions">
        <button
            type="button"
            class="ui-button ui-button-secondary"
        >
            Cancel
        </button>

        <button
            type="submit"
            class="ui-button ui-button-primary"
        >
            Save
        </button>
    </div>
</form>
```

---

# Feedback

## Alert

```html
<div class="ui-alert ui-alert-success">
    Successfully saved.
</div>

<div class="ui-alert ui-alert-danger">
    Something went wrong.
</div>

<div class="ui-alert ui-alert-warning">
    Please review this information.
</div>

<div class="ui-alert ui-alert-info">
    This is an informational message.
</div>
```

---

## Badge

```html
<span class="ui-badge ui-badge-success">
    Success
</span>

<span class="ui-badge ui-badge-warning">
    Warning
</span>

<span class="ui-badge ui-badge-danger">
    Danger
</span>

<span class="ui-badge ui-badge-info">
    Information
</span>

<span class="ui-badge ui-badge-neutral">
    Neutral
</span>
```

---


## Toast

PHP UI provides toast notifications with distinct visual indicators for each notification type. Every toast includes a matching icon and color treatment, a message, and a close control.

### Basic usage

Call `uiToast(message, type, title, options)`:

```html
<button
    type="button"
    class="ui-button ui-button-primary"
    onclick="uiToast('Your changes have been saved.', 'success', 'Success')"
>
    Show Toast
</button>
```

### Notification types

Use one of the four supported types:

| Type | Purpose |
| --- | --- |
| `success` | Confirms that an action completed successfully. |
| `danger` | Error or failure notification. |
| `warning` | Highlights something that needs attention. |
| `info` | Displays general information. |

Examples:

```javascript
uiToast('Your changes have been saved.', 'success', 'Success');
uiToast('The request could not be completed.', 'danger', 'Error');
uiToast('Please review the information entered.', 'warning', 'Warning');
uiToast('A new update is available.', 'info', 'Information');
```

### Configure the duration

To change how long a toast remains visible, pass an options object as the fourth argument. The default duration is 4000 milliseconds (4 seconds).

```javascript
// Keep the toast visible for 6 seconds.
uiToast('Your profile has been updated.', 'success', 'Saved', {
    duration: 6000
});

// Set duration to 0 to keep it visible until the user closes it.
uiToast('Please review this notice.', 'warning', 'Important', {
    duration: 0
});
```

The close button remains available regardless of the duration.

### Load the JavaScript

The toast component is included in the main `ui.js` entry point. Load it once on pages that use toast notifications:

```html
<script type="module" src="vendor/muradcade/php-ui/assets/js/ui.js"></script>
```

### Trigger a toast with a custom event

You can also dispatch the `php-ui:toast` event. The event detail accepts the same message, type, title, and duration options:

```javascript
document.dispatchEvent(new CustomEvent('php-ui:toast', {
    detail: {
        message: 'Your changes have been saved.',
        type: 'success',
        title: 'Success',
        duration: 5000
    }
}));
```


---

## Spinner

```html
<span
    class="ui-spinner"
    role="status"
    aria-label="Loading"
></span>
```

### Sizes

```html
<span class="ui-spinner ui-spinner-sm"></span>

<span class="ui-spinner"></span>

<span class="ui-spinner ui-spinner-lg"></span>
```

---

## Images and Avatars

PHP UI styles ordinary HTML images; it does not require a special image PHP component. Use the image classes for sizing and cropping, or use the avatar classes for profile photos and initials.

### Images

Use a normal `<img>` element. PHP UI provides sizing, cropping, and corner styles; it does not upload or manage image files.

```html
<img
    class="ui-image ui-image-video ui-image-cover ui-image-rounded-lg"
    src="/images/cover.jpg"
    alt="Mountain landscape"
>
```

- `ui-image` keeps images responsive with a maximum width of 100%.
- `ui-image-cover` and `ui-image-contain` set the image fitting behavior when the image has a constrained box.
- `ui-image-square`, `ui-image-video` (16:9), and `ui-image-portrait` (3:4) provide common aspect-ratio helpers.
- `ui-image-rounded`, `ui-image-rounded-lg`, `ui-image-rounded-xl`, and `ui-image-rounded-full` apply corner treatments.

Images can be placed directly inside existing cards. The card clips the image to its own rounded corners:

```html
<article class="ui-card">
    <img
        class="ui-image ui-image-video ui-image-cover"
        src="/images/cover.jpg"
        alt="Mountain landscape"
    >
    <div class="ui-card-body">
        <h3 class="ui-card-title">Explore the outdoors</h3>
        <p class="ui-card-description">A short description.</p>
    </div>
</article>
```

### Avatars

Use initials when no profile image is available, or place a regular image inside the avatar. Give the wrapper an accessible name; use an empty image alt when the wrapper already provides that name.

```html
<!-- Initials -->
<span class="ui-avatar ui-avatar-lg" aria-label="Alex Morgan">
    AM
</span>

<!-- Profile photo -->
<span class="ui-avatar ui-avatar-lg" role="img" aria-label="Alex Morgan">
    <img src="/images/alex.jpg" alt="">
</span>

<!-- Online status -->
<span class="ui-avatar ui-avatar-lg" aria-label="Alex Morgan, online">
    AM
    <span class="ui-avatar-status" aria-hidden="true"></span>
</span>

<!-- Group -->
<div class="ui-avatar-group" role="group" aria-label="Project team">
    <span class="ui-avatar" aria-label="Alex Morgan">AM</span>
    <span class="ui-avatar" aria-label="Jamie Lee">JL</span>
    <span class="ui-avatar" aria-label="Sam Taylor">ST</span>
</div>
```

Avatar sizes are `ui-avatar-xs`, `ui-avatar-sm`, `ui-avatar-md` (default), `ui-avatar-lg`, `ui-avatar-xl`, and `ui-avatar-2xl`. Add `ui-avatar-square` for a rounded-square shape. Status indicators use `ui-avatar-status`, with `ui-avatar-status-away` and `ui-avatar-status-busy` variants.

These styles are CSS-only. PHP UI does not fetch, upload, or store profile images. Provide your own image URL and fallback initials when appropriate.

---

## Skeleton

```html
<span class="ui-skeleton ui-skeleton-title"></span>

<span class="ui-skeleton ui-skeleton-text"></span>

<span class="ui-skeleton ui-skeleton-text-md"></span>

<span class="ui-skeleton ui-skeleton-text-sm"></span>

<span class="ui-skeleton ui-skeleton-avatar"></span>

<span class="ui-skeleton ui-skeleton-button"></span>

<span class="ui-skeleton ui-skeleton-input"></span>

<span class="ui-skeleton ui-skeleton-image"></span>
```

Skeleton components are designed to be composed from reusable primitives.

---

## Progress

```html
<div
    class="ui-progress"
    role="progressbar"
    aria-valuenow="25"
    aria-valuemin="0"
    aria-valuemax="100"
>
    <div
        class="ui-progress-bar"
        style="width: 25%"
    ></div>
</div>
```

### Success

```html
<div
    class="ui-progress ui-progress-success"
    role="progressbar"
    aria-valuenow="60"
    aria-valuemin="0"
    aria-valuemax="100"
>
    <div
        class="ui-progress-bar"
        style="width: 60%"
    ></div>
</div>
```

### Danger

```html
<div
    class="ui-progress ui-progress-danger"
    role="progressbar"
    aria-valuenow="85"
    aria-valuemin="0"
    aria-valuemax="100"
>
    <div
        class="ui-progress-bar"
        style="width: 85%"
    ></div>
</div>
```

---

## Empty State

```html
<div class="ui-empty-state">
    <div class="ui-empty-state-icon">
        +
    </div>

    <h3 class="ui-empty-state-title">
        No projects found
    </h3>

    <p class="ui-empty-state-description">
        You don't have any projects yet.
        Create your first project to get started.
    </p>

    <div class="ui-empty-state-actions">
        <button class="ui-button ui-button-primary">
            Create Project
        </button>
    </div>
</div>
```

---

# Navigation

## Navbar

```html
 <nav class="ui-navbar">
        <a href="#" class="ui-navbar-brand">
            PHP UI
        </a>

        <button
            type="button"
            class="ui-navbar-toggle"
            data-ui-navbar-toggle
            aria-expanded="false"
            aria-label="Toggle navigation">
            ☰
        </button>

        <ul class="ui-navbar-nav ui-navbar-nav-center">
            <li>
                <a
                    href="#"
                    class="ui-navbar-link ui-navbar-link-active">
                    Home
                </a>
            </li>

            <li>
                <a href="#" class="ui-navbar-link">
                    Components
                </a>
            </li>

            <li>
                <a href="#" class="ui-navbar-link">
                    Documentation
                </a>
            </li>
        </ul>

        <div class="ui-navbar-actions">
            <button class="ui-button ui-button-primary ui-button-block">
                Login
            </button>
        </div>
    </nav>
```

The JavaScript is already loaded through `ui.js`.

---

## Sidebar

The sidebar is a responsive, fixed navigation layout. On desktop (wider than 768px), it remains visible on the left and the page content is offset by its width. At 768px and below, it becomes an off-canvas drawer that slides in when opened.

### Complete HTML example

Place the overlay and toggle button alongside the sidebar and page content. Give the sidebar an `id` and connect it to the toggle with `aria-controls`.

```html
<!-- Mobile menu button -->
<button
    type="button"
    class="ui-sidebar-toggle"
    data-ui-sidebar-toggle
    aria-controls="app-sidebar"
    aria-expanded="false"
    aria-label="Open navigation"
>
    <span aria-hidden="true">☰</span>
</button>

<!-- Mobile backdrop; clicking it closes the sidebar -->
<div
    class="ui-sidebar-overlay"
    data-ui-sidebar-overlay
></div>

<!-- Sidebar navigation -->
<aside
    id="app-sidebar"
    class="ui-sidebar"
    aria-label="Main navigation"
    tabindex="-1"
>
    <a href="/" class="ui-sidebar-brand">
        <span class="ui-sidebar-brand-mark" aria-hidden="true">P</span>
        <span class="ui-sidebar-brand-text">PHP UI</span>
    </a>

    <nav class="ui-sidebar-nav" aria-label="Primary">
        <a href="/dashboard" class="ui-sidebar-link ui-sidebar-link-active" aria-current="page">
            Dashboard
        </a>
        <a href="/exams" class="ui-sidebar-link">
            Exams
        </a>
        <a href="/users" class="ui-sidebar-link">
            Users
        </a>
    </nav>

    <div class="ui-sidebar-section">
        <h2 class="ui-sidebar-section-title">Management</h2>
        <nav class="ui-sidebar-nav" aria-label="Management">
            <a href="/questions" class="ui-sidebar-link">Questions</a>
            <a href="/reports" class="ui-sidebar-link">Reports</a>
            <a href="/settings" class="ui-sidebar-link">Settings</a>
        </nav>
    </div>
</aside>

<!-- Main page content -->
<main class="ui-sidebar-content">
    <h1>Dashboard</h1>
    <p>Your page content goes here.</p>
</main>
```

### Required assets

Load the main stylesheet and JavaScript once in your page layout:

```html
<link rel="stylesheet" href="vendor/muradcade/php-ui/assets/css/ui.css">
<script type="module" src="vendor/muradcade/php-ui/assets/js/ui.js"></script>
```

The `ui.css` entry point includes the sidebar styles. The `ui.js` entry point imports the sidebar behavior; no additional JavaScript is needed.

### Responsive behavior

- **Desktop:** sidebar is fixed on the left; `.ui-sidebar-content` receives a 16rem left offset.
- **Mobile (768px and below):** sidebar starts off-canvas and slides in over the page.
- The backdrop appears behind the open drawer. Clicking it closes the drawer.
- Clicking the menu button toggles the drawer.
- Pressing **Escape** closes the drawer and returns focus to the menu button.
- Selecting a sidebar link closes the drawer on mobile.
- The open state updates the button's `aria-expanded` attribute and accessible label.
- The transition respects `prefers-reduced-motion`.

### Toggle and accessibility attributes

- Add `data-ui-sidebar-toggle` to the button that opens/closes the drawer.
- Set the button's `aria-controls` to the sidebar's exact `id`.
- Start with `aria-expanded="false"`; PHP UI updates it as the drawer opens and closes.
- Add `data-ui-sidebar-overlay` to the backdrop.
- Keep the sidebar and overlay in the document when closed; the component controls their visual state.
- Use a descriptive `aria-label` on the sidebar or its navigation.

The sidebar script supports the first `.ui-sidebar` and `.ui-sidebar-overlay` on the page. If your layout has multiple independent sidebars, give each its own controller logic rather than reusing the global toggle selector.

### Optional sidebar layout utilities

Use `.ui-spacer` inside the flex-column sidebar to push later content (such as account actions) toward the bottom:

```html
<aside class="ui-sidebar">
    <a href="/" class="ui-sidebar-brand">PHP UI</a>

    <nav class="ui-sidebar-nav">
        <a href="/dashboard" class="ui-sidebar-link">Dashboard</a>
    </nav>

    <div class="ui-spacer"></div>

    <nav class="ui-sidebar-nav">
        <a href="/account" class="ui-sidebar-link">Account</a>
    </nav>
</aside>
```

For spacing, dividers, and directional borders, see [Spacer and divider utilities](#spacer-and-divider-utilities).

---

## Breadcrumb

```html
<nav
    class="ui-breadcrumb"
    aria-label="Breadcrumb"
>
    <ol class="ui-breadcrumb-list">
        <li class="ui-breadcrumb-item">
            <a
                href="#"
                class="ui-breadcrumb-link"
            >
                Dashboard
            </a>

            <span
                class="ui-breadcrumb-separator"
                aria-hidden="true"
            >
                /
            </span>
        </li>

        <li class="ui-breadcrumb-item">
            <a
                href="#"
                class="ui-breadcrumb-link"
            >
                Exams
            </a>

            <span
                class="ui-breadcrumb-separator"
                aria-hidden="true"
            >
                /
            </span>
        </li>

        <li
            class="ui-breadcrumb-item ui-breadcrumb-current"
            aria-current="page"
        >
            Create Exam
        </li>
    </ol>
</nav>
```

---

## Tabs

```html
<div class="ui-tabs">
    <div
        class="ui-tabs-list"
        role="tablist"
    >
        <button
            class="ui-tab ui-tab-active"
            data-ui-tab="tab-overview"
            role="tab"
            aria-selected="true"
        >
            Overview
        </button>

        <button
            class="ui-tab"
            data-ui-tab="tab-settings"
            role="tab"
            aria-selected="false"
        >
            Settings
        </button>

        <button
            class="ui-tab"
            data-ui-tab="tab-profile"
            role="tab"
            aria-selected="false"
        >
            Profile
        </button>
    </div>

    <div
        id="tab-overview"
        class="ui-tab-panel"
        role="tabpanel"
    >
        Overview content.
    </div>

    <div
        id="tab-settings"
        class="ui-tab-panel"
        role="tabpanel"
        hidden
    >
        Settings content.
    </div>

    <div
        id="tab-profile"
        class="ui-tab-panel"
        role="tabpanel"
        hidden
    >
        Profile content.
    </div>
</div>
```

The JavaScript is already loaded through `ui.js`.

---

## Dropdown

```html
<div class="ui-dropdown">
    <button
        type="button"
        class="ui-button ui-button-primary"
        data-ui-dropdown-toggle
        aria-expanded="false"
    >
        Options
    </button>

    <div
        class="ui-dropdown-menu"
        hidden
    >
        <button class="ui-dropdown-item">
            Edit
        </button>

        <button class="ui-dropdown-item">
            Duplicate
        </button>

        <div class="ui-dropdown-divider"></div>

        <button class="ui-dropdown-item ui-dropdown-item-danger">
            Delete
        </button>
    </div>
</div>
```

The JavaScript is already loaded through `ui.js`.

---

## Accordion

PHP UI uses native HTML `<details>` and `<summary>` elements. The grouped design includes subtle dividers, a rotating chevron, clear hover and keyboard-focus states, and light/dark theme support.

```html
<div class="ui-accordion">
    <details class="ui-accordion-item" open>
        <summary class="ui-accordion-header">
            What is PHP UI?
        </summary>

        <div class="ui-accordion-content">
            <p>PHP UI is a reusable UI library for PHP applications.</p>
        </div>
    </details>

    <details class="ui-accordion-item">
        <summary class="ui-accordion-header">
            Does it require Laravel?
        </summary>

        <div class="ui-accordion-content">
            <p>No. The core library is framework independent.</p>
        </div>
    </details>
</div>
```

Add the native `open` attribute to an item to have it expanded initially. Multiple items can remain open. No JavaScript is required; keyboard interaction is provided by the browser.

---

## Pagination

```html
<nav
    class="ui-pagination"
    aria-label="Pagination"
>
    <a
        href="#"
        class="ui-pagination-link ui-pagination-link-disabled"
    >
        Previous
    </a>

    <a
        href="#"
        class="ui-pagination-link ui-pagination-link-active"
        aria-current="page"
    >
        1
    </a>

    <a
        href="#"
        class="ui-pagination-link"
    >
        2
    </a>

    <a
        href="#"
        class="ui-pagination-link"
    >
        3
    </a>

    <span class="ui-pagination-ellipsis">
        ...
    </span>

    <a
        href="#"
        class="ui-pagination-link"
    >
        10
    </a>

    <a
        href="#"
        class="ui-pagination-link"
    >
        Next
    </a>
</nav>
```

---

# Utility Classes

PHP UI includes a framework-independent utility layer for composing layouts directly in HTML. Utilities use the `ui-` prefix and can be combined with the component classes.

## Spacing

The spacing scale is `0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24`.

| Purpose | Examples |
| --- | --- |
| Padding | `ui-p-4`, `ui-px-6`, `ui-py-2`, `ui-pt-3` |
| Margin | `ui-m-4`, `ui-mx-auto`, `ui-mt-6`, `ui-mb-2` |
| Gap | `ui-gap-2`, `ui-gap-x-4`, `ui-gap-y-6` |

## Display and visibility

Display and visibility are separate utilities:

| Class | Behavior |
| --- | --- |
| `ui-hidden` | Removes the element from layout with `display: none`. |
| `ui-visible` | Makes the element visible with `visibility: visible`. |
| `ui-invisible` | Hides the element with `visibility: hidden` while preserving its layout space. |

Use `ui-hidden` when an element should take up no space. Use `ui-invisible` when its space should remain reserved. Use `ui-visible` to explicitly restore visibility, for example when overriding a parent or responsive visibility rule.

```html
<!-- Removed from layout -->
<div class="ui-hidden">Hidden content</div>

<!-- Space remains reserved -->
<div class="ui-invisible">Invisible content</div>

<!-- Explicitly visible -->
<div class="ui-visible">Visible content</div>
```

These classes only control CSS display/visibility. They do not add interactive behavior or automatically toggle based on application state.

## Layout

- Display: `ui-block`, `ui-inline`, `ui-inline-block`, `ui-flex`, `ui-inline-flex`, `ui-grid`, `ui-hidden`
- Flex: `ui-flex`, `ui-flex-col`, `ui-flex-wrap`, `ui-flex-1`
- Alignment: `ui-items-center`, `ui-justify-between`, `ui-self-end`
- Grid: `ui-grid`, `ui-grid-cols-2`, `ui-grid-cols-3`, `ui-col-span-2`
- Sizing: `ui-w-full`, `ui-h-full`, `ui-max-w-lg`, `ui-min-w-0`
- Position: `ui-relative`, `ui-absolute`, `ui-sticky`, `ui-inset-0`
- Overflow: `ui-overflow-hidden`, `ui-overflow-x-auto`

## Typography and appearance

Use `ui-text-sm`, `ui-text-lg`, `ui-font-semibold`, `ui-text-muted`, `ui-text-center`, `ui-truncate`, `ui-bg-muted`, `ui-border`, `ui-rounded-lg`, and `ui-shadow-sm`.

## Responsive variants

Responsive display, flex direction, grid columns, alignment, sizing, spacing, and text-alignment helpers are available at these minimum widths:

- `ui-sm-*`: 40rem and wider
- `ui-md-*`: 48rem and wider
- `ui-lg-*`: 64rem and wider
- `ui-xl-*`: 80rem and wider

For example, `ui-grid ui-grid-cols-1 ui-md-grid-cols-3` creates a one-column grid on small screens and three columns from the medium breakpoint. Responsive variants are mobile-first: the matching rule applies at its breakpoint and above.

All utilities are plain CSS classes. They work in vanilla PHP, Laravel Blade, and Livewire without Tailwind, Flux UI, or a JavaScript dependency. The [live utility showcase](https://muradcade.github.io/php-ui/#utilities) displays visual examples first; use each example's **Copy code** control to copy its HTML snippet.


### Border utilities

Use directional border helpers to add a one-pixel border to a specific edge or axis. The default border color uses the PHP UI design tokens.

| Class | Purpose |
| --- | --- |
| `ui-border` | Border on all four sides |
| `ui-border-t`, `ui-border-top` | Top border |
| `ui-border-r`, `ui-border-right` | Right border |
| `ui-border-b`, `ui-border-bottom` | Bottom border |
| `ui-border-l`, `ui-border-left` | Left border |
| `ui-border-x` | Left and right borders |
| `ui-border-y` | Top and bottom borders |
| `ui-border-0` | Remove the border |
| `ui-border-t-0`, `ui-border-r-0`, `ui-border-b-0`, `ui-border-l-0` | Remove the named edge |
| `ui-border-2`, `ui-border-4` | Set border width |
| `ui-border-t-2`, `ui-border-r-2`, `ui-border-b-2`, `ui-border-l-2` | Set the named edge to 2px |

Border color helpers include `ui-border-subtle`, `ui-border-muted`, `ui-border-strong`, `ui-border-transparent`, and `ui-border-current`.

Example:

```html
<div class="ui-border-l ui-border-muted ui-p-4">
    Content with a subtle left border.
</div>
```

### Spacer and divider utilities

These helpers are useful in flex layouts such as sidebars, toolbars, and action rows.

| Class | Purpose |
| --- | --- |
| `ui-spacer` | Flexible space that expands along the flex container's main axis |
| `ui-spacer-x` | Flexible horizontal space; use in a flex row |
| `ui-spacer-y` | Flexible vertical space; use in a flex column |
| `ui-divider` | Horizontal divider |
| `ui-divider-vertical` | Vertical divider |
| `ui-divider-top`, `ui-divider-right`, `ui-divider-bottom`, `ui-divider-left` | Divider line on the named edge |
| `ui-spacer-border-top`, `ui-spacer-border-right`, `ui-spacer-border-bottom`, `ui-spacer-border-left` | Add a border on the named edge of a spacer |

Example: push account actions to the bottom of a sidebar and separate them from the navigation:

```html
<aside class="ui-sidebar">
    <a href="/" class="ui-sidebar-brand">PHP UI</a>

    <nav class="ui-sidebar-nav">
        <a href="/dashboard" class="ui-sidebar-link">Dashboard</a>
        <a href="/reports" class="ui-sidebar-link">Reports</a>
    </nav>

    <div class="ui-spacer ui-spacer-border-top"></div>

    <a href="/account" class="ui-sidebar-link">Account</a>
</aside>
```

For a divider between items in a horizontal flex row:

```html
<div class="ui-flex ui-items-center ui-gap-3">
    <span>Overview</span>
    <span class="ui-divider-vertical" aria-hidden="true"></span>
    <span>Settings</span>
</div>
```

The spacer classes need a flex parent. `ui-spacer-x` is intended for a row and `ui-spacer-y` for a column. Divider classes draw a border and do not create spacing by themselves.

---

# Layout & Content

## Card

```html
<div class="ui-card">
    <div class="ui-card-header">
        <h3 class="ui-card-title">
            Example Card
        </h3>

        <p class="ui-card-description">
            A simple card component.
        </p>
    </div>

    <div class="ui-card-body">
        Card content goes here.
    </div>

    <div class="ui-card-footer">
        Footer content
    </div>
</div>
```

---

## Table

```html
<div class="ui-table-wrapper">
    <table class="ui-table ui-table-bordered">
        <thead>
            <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
            </tr>
        </thead>

        <tbody>
            <tr>
                <td>Ahmed</td>
                <td>ahmed@example.com</td>
                <td>
                    <span class="ui-badge ui-badge-success">
                        Active
                    </span>
                </td>
            </tr>

            <tr>
                <td>Hassan</td>
                <td>hassan@example.com</td>
                <td>
                    <span class="ui-badge ui-badge-warning">
                        Pending
                    </span>
                </td>
            </tr>

            <tr>
                <td>Ali</td>
                <td>ali@example.com</td>
                <td>
                    <span class="ui-badge ui-badge-danger">
                        Disabled
                    </span>
                </td>
            </tr>
        </tbody>
    </table>
</div>
```

### Table Variants

#### Striped

```html
<table class="ui-table ui-table-striped">
```

#### Compact

```html
<table class="ui-table ui-table-compact">
```

#### Bordered

```html
<table class="ui-table ui-table-bordered">
```

### Combining Variants

```html
<table class="ui-table ui-table-striped ui-table-bordered">
```

---

## Tooltip

```html
<div class="ui-tooltip">
    <button class="ui-button ui-button-secondary">
        Hover me
    </button>

    <span class="ui-tooltip-content">
        This is a tooltip.
    </span>
</div>
```

---

## Modal

```html
<button
    type="button"
    class="ui-button ui-button-primary"
    data-ui-modal-open="example-modal"
>
    Open Modal
</button>

<dialog
    id="example-modal"
    class="ui-modal"
>
    <div class="ui-modal-header">
        <h3 class="ui-modal-title">
            Example Modal
        </h3>

        <button
            type="button"
            class="ui-modal-close"
            data-ui-modal-close
            aria-label="Close modal"
        >
            &times;
        </button>
    </div>

    <div class="ui-modal-body">
        <p>
            This is an example of the PHP UI modal component.
        </p>
    </div>

    <div class="ui-modal-footer">
        <button
            type="button"
            class="ui-button ui-button-secondary"
            data-ui-modal-close
        >
            Cancel
        </button>

        <button
            type="button"
            class="ui-button ui-button-primary"
            data-ui-modal-close
        >
            Confirm
        </button>
    </div>
</dialog>
```

The JavaScript is already loaded through `ui.js`.

---

# JavaScript Components

The following components use JavaScript:

| Component             | JavaScript File |
| --------------------- | --------------- |
| [Modal](#modal)       | `modal.js`      |
| [Dropdown](#dropdown) | `dropdown.js`   |
| [Toast](#toast)       | `toast.js`      |
| [Tabs](#tabs)         | `tabs.js`       |
| [Navbar](#navbar)     | `navbar.js`     |
| [Sidebar](#sidebar)   | `sidebar.js`    |
| Theme toggle | `theme.js` |

All JavaScript components are loaded automatically through:

```text
assets/js/ui.js
```

You do not need to include the individual JavaScript files.

Include only:

```html
<script type="module" src="vendor/muradcade/php-ui/assets/js/ui.js"></script>
```

Components that do not require JavaScript:

* Button
* Badge
* Alert
* Card
* Input
* Textarea
* Select
* Checkbox
* Radio
* Switch
* Form
* Accordion
* Tooltip
* Table
* Pagination
* Spinner
* Skeleton
* Progress
* Empty State
* Breadcrumb

---

# Accessibility

PHP UI is designed with accessibility in mind.

Components use native HTML elements and standard accessibility attributes where appropriate.

Examples include:

* Native `<button>` elements
* Associated `<label>` elements
* Native form controls
* `<dialog>` for modals
* `<details>` for accordions
* `aria-selected` for tabs
* `aria-expanded` for dropdowns and navigation
* `aria-current` for pagination and breadcrumbs
* `role="progressbar"` for progress indicators
* `role="status"` for loading indicators
* Visible keyboard focus states
* Reduced-motion support

Always provide meaningful labels and accessible content when using the components in your application.

---

# Responsive Design

PHP UI components are designed to work across different screen sizes.

Responsive behavior includes:

* Responsive forms
* Responsive tables
* Responsive modals
* Responsive toast notifications
* Responsive pagination
* Mobile navbar
* Mobile sidebar
* Reduced-motion support

For example:

```html
<div class="ui-table-wrapper">
    <table class="ui-table">
        ...
    </table>
</div>
```

---

# CSS Architecture

PHP UI keeps component styles modular.

The main stylesheet is:

```text
assets/css/ui.css
```

Component styles are separated into individual files:

```text
assets/css/
├── ui.css
├── button.css
├── badge.css
├── alert.css
├── card.css
├── input.css
├── textarea.css
├── select.css
├── checkbox.css
├── radio.css
├── switch.css
├── form.css
├── modal.css
├── dropdown.css
├── toast.css
├── tabs.css
├── accordion.css
├── tooltip.css
├── table.css
├── pagination.css
├── spinner.css
├── skeleton.css
├── progress.css
├── empty-state.css
├── navbar.css
├── sidebar.css
└── breadcrumb.css
```

You only need to include:

```html
<link rel="stylesheet" href="vendor/muradcade/php-ui/assets/css/ui.css">
```

The main stylesheet loads the component styles automatically.

---

# JavaScript Architecture

JavaScript is separated by component.

```text
assets/js/
├── ui.js
├── modal.js
├── dropdown.js
├── toast.js
├── tabs.js
├── navbar.js
└── sidebar.js
```

`ui.js` is the main JavaScript entry point.

It loads all JavaScript components:

```js
import "./dropdown.js";
import "./modal.js";
import "./navbar.js";
import "./sidebar.js";
import "./tabs.js";
import "./toast.js";
import "./theme.js";
```

Applications only need to include:

```html
<script type="module" src="vendor/muradcade/php-ui/assets/js/ui.js"></script>
```

This provides a single JavaScript entry point for the entire library.

---

# Using PHP UI with other frameworks

PHP UI is framework independent because its components are ordinary HTML, CSS, and JavaScript.

- **Laravel and Livewire:** use the included asset-publishing service provider. Follow the [Laravel and Livewire guide](docs/laravel.md).
- **Plain PHP:** load the files directly from Composer's `vendor` directory, as shown in [Start here](#start-here).
- **Symfony, CodeIgniter, Slim, and other PHP applications:** include the same CSS and JavaScript files using the public-asset or static-file approach supported by your application.

PHP UI provides the visual layer. Your framework remains responsible for routing, requests, validation, authentication, and database operations.

---

# Browser Support

PHP UI uses standard HTML, CSS, and JavaScript APIs.

Modern versions of major browsers are supported.

---

# Development

Clone the repository:

```bash
git clone https://github.com/MuradCade/php-ui.git
```

Enter the project directory:

```bash
cd php-ui
```

Install Composer dependencies:

```bash
composer install
```

The example page is located at:

```text
examples/index.php
```

The example page demonstrates the available PHP UI components.

---

# Project Structure

```text
php-ui/
├── assets/
│   ├── css/
│   └── js/
├── examples/
│   └── index.php
├── docs/
├── tests/
├── composer.json
├── README.md
├── CHANGELOG.md
└── LICENSE
```

---

# Contributing

Contributions, bug reports, documentation improvements, and feature requests are welcome.

Before submitting a pull request:

1. Keep component naming consistent.
2. Follow the existing `ui-*` naming convention.
3. Keep components framework independent.
4. Consider accessibility.
5. Test responsive behavior.
6. Test JavaScript interactions where applicable.
7. Update the documentation when adding or changing a component.

Please open an issue or submit a pull request.

---

# License

PHP UI is open-source software licensed under the MIT License.

See the [LICENSE](LICENSE) file for details.
