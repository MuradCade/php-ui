function getSidebarParts(toggle) {
    const sidebarId = toggle?.getAttribute("aria-controls");
    const sidebar = sidebarId
        ? document.getElementById(sidebarId)
        : document.querySelector(".ui-sidebar");
    const overlay = document.querySelector("[data-ui-sidebar-overlay], .ui-sidebar-overlay");

    return { sidebar, overlay };
}

function setSidebarOpen(sidebar, overlay, open, trigger = null) {
    if (!sidebar) return;

    sidebar.classList.toggle("ui-sidebar-open", open);
    overlay?.classList.toggle("ui-sidebar-overlay-visible", open);

    const toggle = trigger
        || document.querySelector("[data-ui-sidebar-toggle]");
    if (toggle) {
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    }

    if (!open && trigger?.matches(":focus")) {
        trigger.focus();
    }
}

document.addEventListener("click", (event) => {
    const toggle = event.target.closest("[data-ui-sidebar-toggle]");

    if (toggle) {
        const { sidebar, overlay } = getSidebarParts(toggle);
        if (!sidebar) return;

        const isOpen = sidebar.classList.contains("ui-sidebar-open");
        setSidebarOpen(sidebar, overlay, !isOpen, toggle);
        return;
    }

    const overlay = event.target.closest("[data-ui-sidebar-overlay], .ui-sidebar-overlay");
    if (overlay) {
        const sidebar = document.querySelector(".ui-sidebar");
        const trigger = document.querySelector("[data-ui-sidebar-toggle]");
        setSidebarOpen(sidebar, overlay, false, trigger);
        trigger?.focus();
        return;
    }

    const sidebarLink = event.target.closest(".ui-sidebar .ui-sidebar-link");
    if (sidebarLink && window.matchMedia("(max-width: 768px)").matches) {
        const sidebar = sidebarLink.closest(".ui-sidebar");
        const overlay = document.querySelector("[data-ui-sidebar-overlay], .ui-sidebar-overlay");
        const trigger = document.querySelector("[data-ui-sidebar-toggle]");
        setSidebarOpen(sidebar, overlay, false, trigger);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    const sidebar = document.querySelector(".ui-sidebar.ui-sidebar-open");
    if (!sidebar) return;

    const overlay = document.querySelector("[data-ui-sidebar-overlay], .ui-sidebar-overlay");
    const trigger = document.querySelector("[data-ui-sidebar-toggle]");
    setSidebarOpen(sidebar, overlay, false, trigger);
    trigger?.focus();
});
