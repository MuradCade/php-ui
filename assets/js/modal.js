document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    const opener = event.target.closest("[data-ui-modal-open]");
    if (opener) {
        const modal = document.getElementById(opener.dataset.uiModalOpen);
        if (modal instanceof HTMLDialogElement && !modal.open) {
            modal.showModal();
            modal.dispatchEvent(new CustomEvent("php-ui:modal-open", { bubbles: true }));
        }
        return;
    }

    const closer = event.target.closest("[data-ui-modal-close]");
    if (closer) {
        const modal = closer.closest("dialog");
        if (modal instanceof HTMLDialogElement && modal.open) {
            modal.close();
        }
    }
});

document.addEventListener("click", (event) => {
    const modal = event.target;
    if (
        modal instanceof HTMLDialogElement &&
        modal.open &&
        modal.hasAttribute("data-ui-modal-backdrop-close") &&
        event.target === modal
    ) {
        modal.close();
    }
});

document.addEventListener("close", (event) => {
    if (event.target instanceof HTMLDialogElement) {
        event.target.dispatchEvent(new CustomEvent("php-ui:modal-close", { bubbles: true }));
    }
}, true);
