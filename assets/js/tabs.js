let generatedTabId = 0;

function activateTab(tab, moveFocus = false) {
    const tabs = tab.closest(".ui-tabs");
    if (!tabs) return;

    const targetId = tab.dataset.uiTab;
    const panel = targetId ? document.getElementById(targetId) : null;
    if (!panel || !tabs.contains(panel)) return;

    const allTabs = Array.from(tabs.querySelectorAll("[data-ui-tab]"));
    const allPanels = Array.from(tabs.querySelectorAll(".ui-tab-panel"));

    allTabs.forEach((item) => {
        const selected = item === tab;
        item.classList.toggle("ui-tab-active", selected);
        item.setAttribute("aria-selected", String(selected));
        item.setAttribute("tabindex", selected ? "0" : "-1");
        item.setAttribute("role", "tab");
    });

    allPanels.forEach((item) => {
        item.hidden = item !== panel;
        item.setAttribute("role", "tabpanel");
    });

    if (!tab.id) tab.id = `ui-tab-trigger-${++generatedTabId}`;
    tab.setAttribute("aria-controls", targetId);
    panel.setAttribute("aria-labelledby", tab.id);
    if (moveFocus) tab.focus();
}

document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const tab = event.target.closest("[data-ui-tab]");
    if (tab) activateTab(tab);
});

document.addEventListener("keydown", (event) => {
    if (!(event.target instanceof Element)) return;
    const current = event.target.closest("[data-ui-tab]");
    const tabs = current?.closest(".ui-tabs");
    if (!current || !tabs) return;

    const list = current.closest('[role="tablist"]');
    const vertical = list?.getAttribute("aria-orientation") === "vertical";
    const previousKey = vertical ? "ArrowUp" : "ArrowLeft";
    const nextKey = vertical ? "ArrowDown" : "ArrowRight";
    const items = Array.from(tabs.querySelectorAll("[data-ui-tab]"));
    const index = items.indexOf(current);
    let nextIndex = index;

    if (event.key === nextKey) nextIndex = (index + 1) % items.length;
    else if (event.key === previousKey) nextIndex = (index - 1 + items.length) % items.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = items.length - 1;
    else return;

    event.preventDefault();
    activateTab(items[nextIndex], true);
});
