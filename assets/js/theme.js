const THEME_STORAGE_KEY = "php-ui-theme";
const root = document.documentElement;
const colorScheme = window.matchMedia?.("(prefers-color-scheme: dark)");
let appearance = "system";

function normalizeAppearance(value) {
    return value === "dark" || value === "light" || value === "system"
        ? value
        : "system";
}

function resolveAppearance(value) {
    const preference = normalizeAppearance(value);
    if (preference === "system") {
        return colorScheme?.matches ? "dark" : "light";
    }
    return preference;
}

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
    document.querySelectorAll("[data-ui-theme-appearance]").forEach((control) => {
        if (control instanceof HTMLSelectElement) control.value = appearance;
    });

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

function dispatchThemeChange(target, resolvedTheme, preference) {
    target.dispatchEvent(new CustomEvent("php-ui:theme-change", {
        bubbles: true,
        detail: { theme: resolvedTheme, appearance: preference }
    }));
}

function applyTheme(theme, target = root) {
    if (theme === "dark") {
        target.setAttribute("data-ui-theme", "dark");
        target.classList.add("ui-theme-dark");
    } else {
        target.removeAttribute("data-ui-theme");
        target.classList.remove("ui-theme-dark");
    }
    target.style.colorScheme = theme;
}

function setTheme(value, target = root) {
    const nextAppearance = normalizeAppearance(value);
    const nextTheme = resolveAppearance(nextAppearance);

    applyTheme(nextTheme, target);

    if (target === root) {
        appearance = nextAppearance;
        try {
            window.localStorage.setItem(THEME_STORAGE_KEY, nextAppearance);
        } catch {
            // Theme switching still works when browser storage is unavailable.
        }
    }

    updateToggleStates();
    dispatchThemeChange(target, nextTheme, nextAppearance);
    return nextTheme;
}

function toggleTheme(target = root) {
    return setTheme(getTheme(target) === "dark" ? "light" : "dark", target);
}

function getAppearance() {
    return appearance;
}

function applyStoredAppearance(value, dispatch = false) {
    appearance = normalizeAppearance(value);
    const resolvedTheme = resolveAppearance(appearance);
    applyTheme(resolvedTheme, root);
    updateToggleStates();
    if (dispatch) dispatchThemeChange(root, resolvedTheme, appearance);
}

try {
    appearance = normalizeAppearance(window.localStorage.getItem(THEME_STORAGE_KEY));
} catch {
    appearance = "system";
}
applyStoredAppearance(appearance);

document.addEventListener("change", (event) => {
    const control = event.target;

    if (control instanceof HTMLSelectElement &&
        control.matches("[data-ui-theme-appearance]") &&
        !control.disabled) {
        setTheme(control.value);
        return;
    }

    const toggle = control;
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

colorScheme?.addEventListener?.("change", () => {
    if (appearance === "system") applyStoredAppearance("system", true);
});

window.addEventListener("storage", (event) => {
    if (event.key !== THEME_STORAGE_KEY) return;
    applyStoredAppearance(event.newValue, true);
});

window.PHPUI = Object.assign(window.PHPUI || {}, {
    theme: {
        get: getTheme,
        set: setTheme,
        toggle: toggleTheme,
        getAppearance,
        setAppearance: (value) => setTheme(value, root)
    }
});
