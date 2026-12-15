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

    const icon = document.createElement("span");
    icon.className = "ui-toast-icon";
    icon.setAttribute("aria-hidden", "true");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 20 20");
    svg.setAttribute("fill", "none");
    svg.setAttribute("focusable", "false");
    const paths = {
        success: [["circle", { cx: "10", cy: "10", r: "8.25" }], ["path", { d: "m6.5 10.2 2.3 2.3 4.8-5" }]],
        danger: [["circle", { cx: "10", cy: "10", r: "8.25" }], ["path", { d: "m7.2 7.2 5.6 5.6m0-5.6-5.6 5.6" }]],
        warning: [["path", { d: "M8.55 3.15a1.67 1.67 0 0 1 2.9 0l6.4 11.1A1.67 1.67 0 0 1 16.4 16.75H3.6a1.67 1.67 0 0 1-1.45-2.5l6.4-11.1Z" }], ["path", { d: "M10 7v4m0 2.5v.01" }]],
        info: [["circle", { cx: "10", cy: "10", r: "8.25" }], ["path", { d: "M10 9v4m0-7v.01" }]]
    };
    paths[safeType].forEach(([tag, attributes]) => {
        const shape = document.createElementNS("http://www.w3.org/2000/svg", tag);
        Object.entries(attributes).forEach(([name, value]) => shape.setAttribute(name, value));
        svg.appendChild(shape);
    });
    icon.appendChild(svg);
    icon.setAttribute("aria-label", safeType + " notification");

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
    toast.append(icon, content, close);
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
