const THEME_STORAGE_KEY = "php-ui-theme";
const root = document.documentElement;

function resolveTarget(toggle) {
    const selector = toggle?.getAttribute("data-ui-theme-target");
    if (!selector) return root;

    try {
        return document.querySelector(selector) || root;
    } catch {
        return root;
    }
}

function getTheme(target = root) {
    return target.getAttribute("data-ui-theme") === "dark" ||
        target.classList.contains("ui-theme-dark")
        ? "dark"
        : "light";
}

function updateToggleStates() {
    document.querySelectorAll("[data-ui-theme-toggle]").forEach((toggle) => {
        const isDark = getTheme(resolveTarget(toggle)) === "dark";

        if (toggle instanceof HTMLInputElement && toggle.type === "checkbox") {
            toggle.checked = isDark;
            return;
        }

        if (toggle.getAttribute("role") === "switch") {
            toggle.setAttribute("aria-checked", String(isDark));
            toggle.removeAttribute("aria-pressed");
        } else {
            toggle.setAttribute("aria-pressed", String(isDark));
        }
    });
}

function setTheme(theme, target = root) {
    const nextTheme = theme === "dark" ? "dark" : "light";

    if (nextTheme === "dark") {
        target.setAttribute("data-ui-theme", "dark");
        target.classList.add("ui-theme-dark");
    } else {
        target.removeAttribute("data-ui-theme");
        target.classList.remove("ui-theme-dark");
    }

    if (target === root) {
        try {
            window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
        } catch {
            // Theme switching still works when browser storage is unavailable.
        }
    }

    updateToggleStates();
    target.dispatchEvent(new CustomEvent("php-ui:theme-change", {
        bubbles: true,
        detail: { theme: nextTheme }
    }));

    return nextTheme;
}

function toggleTheme(target = root) {
    return setTheme(getTheme(target) === "dark" ? "light" : "dark", target);
}

try {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === "dark" || savedTheme === "light") {
        if (savedTheme === "dark") {
            root.setAttribute("data-ui-theme", "dark");
            root.classList.add("ui-theme-dark");
        } else {
            root.removeAttribute("data-ui-theme");
            root.classList.remove("ui-theme-dark");
        }
    }
} catch {
    // A blocked storage API should not prevent the UI library from loading.
}

updateToggleStates();

document.addEventListener("change", (event) => {
    const toggle = event.target;
    if (!(toggle instanceof HTMLInputElement) ||
        toggle.type !== "checkbox" ||
        !toggle.matches("[data-ui-theme-toggle]") ||
        toggle.disabled) return;

    setTheme(toggle.checked ? "dark" : "light", resolveTarget(toggle));
});

document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    const toggle = event.target.closest("[data-ui-theme-toggle]");
    if (!toggle || toggle instanceof HTMLInputElement ||
        toggle.hasAttribute("disabled") ||
        toggle.getAttribute("aria-disabled") === "true") return;

    toggleTheme(resolveTarget(toggle));
});

window.addEventListener("storage", (event) => {
    if (event.key !== THEME_STORAGE_KEY) return;

    if (event.newValue === "dark") {
        root.setAttribute("data-ui-theme", "dark");
        root.classList.add("ui-theme-dark");
    } else if (event.newValue === "light" || event.newValue === null) {
        root.removeAttribute("data-ui-theme");
        root.classList.remove("ui-theme-dark");
    } else {
        return;
    }

    updateToggleStates();
    root.dispatchEvent(new CustomEvent("php-ui:theme-change", {
        bubbles: true,
        detail: { theme: getTheme(root) }
    }));
});

window.PHPUI = Object.assign(window.PHPUI || {}, {
    theme: {
        get: getTheme,
        set: setTheme,
        toggle: toggleTheme
    }
});
