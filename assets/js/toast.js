const toastTimers = new WeakMap();

function uiToast(message, type = "info", title = "", options = {}) {
    const allowedTypes = new Set(["success", "danger", "warning", "info"]);
    const safeType = allowedTypes.has(type) ? type : "info";
    const duration = Number.isFinite(options.duration) ? Math.max(0, options.duration) : 4000;

    let container = document.querySelector(".ui-toast-container");

    if (!container) {
        container = document.createElement("div");
        container.className = "ui-toast-container";
        container.setAttribute("aria-live", "polite");
        container.setAttribute("aria-atomic", "false");
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `ui-toast ui-toast-${safeType}`;
    toast.setAttribute("role", safeType === "danger" ? "alert" : "status");

    const content = document.createElement("div");
    content.className = "ui-toast-content";

    if (title !== "") {
        const heading = document.createElement("p");
        heading.className = "ui-toast-title";
        heading.textContent = String(title);
        content.appendChild(heading);
    }

    const body = document.createElement("p");
    body.className = "ui-toast-message";
    body.textContent = String(message);
    content.appendChild(body);

    const close = document.createElement("button");
    close.type = "button";
    close.className = "ui-toast-close";
    close.setAttribute("aria-label", "Close notification");
    close.textContent = "×";

    const removeToast = () => {
        const timer = toastTimers.get(toast);
        if (timer) window.clearTimeout(timer);
        toast.remove();
    };

    close.addEventListener("click", removeToast);
    toast.append(content, close);
    container.appendChild(toast);

    if (duration > 0) {
        toastTimers.set(toast, window.setTimeout(removeToast, duration));
    }

    return { element: toast, close: removeToast };
}

window.uiToast = uiToast;
window.PHPUI = Object.assign(window.PHPUI || {}, { toast: uiToast });

document.addEventListener("php-ui:toast", (event) => {
    const detail = event.detail || {};
    uiToast(detail.message ?? "", detail.type ?? "info", detail.title ?? "", detail);
});
