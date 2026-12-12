document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-toast]").forEach((button) => {
    button.addEventListener("click", () => {
      const type = button.dataset.toast;
      window.PHPUI?.toast?.(
        type === "success" ? "Your changes have been saved." :
        type === "danger" ? "We could not complete that action." :
        type === "warning" ? "Please review the information." :
        "Here is a helpful update.",
        type,
        type.charAt(0).toUpperCase() + type.slice(1),
        { duration: 4500 }
      );
    });
  });

  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const source = document.getElementById(button.dataset.copy);
      if (!source) return;
      try {
        await navigator.clipboard.writeText(source.innerText);
        const original = button.textContent;
        button.textContent = "Copied";
        window.setTimeout(() => { button.textContent = original; }, 1400);
      } catch {
        button.textContent = "Select code to copy";
      }
    });
  });

  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    document.body.classList.toggle("dark-preview");
  });

  const sidebar = document.getElementById("sidebar");
  document.getElementById("menu-toggle")?.addEventListener("click", () => {
    sidebar?.classList.toggle("open");
  });
  sidebar?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => sidebar.classList.remove("open"));
  });

  const links = Array.from(document.querySelectorAll(".side-link[href^='#']"));
  const sections = links.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    sections.forEach((section) => observer.observe(section));
  }
});
