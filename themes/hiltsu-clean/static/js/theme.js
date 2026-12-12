(() => {
  "use strict";
  const key = "hiltsu-blog-theme";
  const root = document.documentElement;
  const valid = value => ["system", "light", "dark"].includes(value);
  let mode = "system";
  try { const saved = localStorage.getItem(key); if (valid(saved)) mode = saved; } catch (_) {}
  root.dataset.theme = mode;
  document.addEventListener("DOMContentLoaded", () => {
    const control = document.querySelector(".theme-control");
    if (control) {
      const buttons = [...control.querySelectorAll("[data-theme-choice]")];
      function apply() {
        root.dataset.theme = mode;
        buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.themeChoice === mode)));
      }
      buttons.forEach(button => button.addEventListener("click", () => {
        if (!valid(button.dataset.themeChoice)) return;
        mode = button.dataset.themeChoice;
        apply();
        try { localStorage.setItem(key, mode); } catch (_) {}
      }));
      apply();
      control.hidden = false;
    }
    const menu = document.querySelector(".mobile-navigation");
    if (menu) {
      const mobile = matchMedia("(max-width: 640px)");
      const sync = () => { menu.open = !mobile.matches; };
      sync();
      mobile.addEventListener("change", sync);
    }
  });
})();
