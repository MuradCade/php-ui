const dropdownItems = (menu) => Array.from(
    menu.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
);

function closeDropdown(dropdown, returnFocus = false) {
    const menu = dropdown.querySelector(".ui-dropdown-menu");
    const toggle = dropdown.querySelector("[data-ui-dropdown-toggle]");
    if (!menu || !toggle) return;

    menu.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    if (returnFocus) toggle.focus();
}

function closeAllDropdowns(except = null) {
    document.querySelectorAll(".ui-dropdown").forEach((dropdown) => {
        if (dropdown !== except) closeDropdown(dropdown);
    });
}

document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    const toggle = event.target.closest("[data-ui-dropdown-toggle]");
    if (!toggle) {
        closeAllDropdowns();
        return;
    }

    const dropdown = toggle.closest(".ui-dropdown");
    const menu = dropdown?.querySelector(".ui-dropdown-menu");
    if (!dropdown || !menu) return;

    const shouldOpen = menu.hidden;
    closeAllDropdowns(dropdown);
    menu.hidden = !shouldOpen;
    toggle.setAttribute("aria-expanded", String(shouldOpen));

    if (shouldOpen) {
        const firstItem = dropdownItems(menu)[0];
        firstItem?.focus();
    }
});

document.addEventListener("keydown", (event) => {
    if (!(event.target instanceof Element)) return;

    const dropdown = event.target.closest(".ui-dropdown");
    if (!dropdown) return;

    const menu = dropdown.querySelector(".ui-dropdown-menu");
    const toggle = dropdown.querySelector("[data-ui-dropdown-toggle]");
    if (!menu || !toggle || menu.hidden) return;

    if (event.key === "Escape") {
        event.preventDefault();
        closeDropdown(dropdown, true);
        return;
    }

    const items = dropdownItems(menu);
    const index = items.indexOf(document.activeElement);

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const direction = event.key === "ArrowDown" ? 1 : -1;
        const next = index < 0 ? 0 : (index + direction + items.length) % items.length;
        items[next]?.focus();
    } else if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        (event.key === "Home" ? items[0] : items[items.length - 1])?.focus();
    } else if (event.key === "Tab") {
        closeDropdown(dropdown);
    }
});
