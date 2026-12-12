(() => {
  "use strict";
  const key = "hiltsu-blog-theme";
  const root = document.documentElement;
  const valid = value => ["system", "light", "dark"].includes(value);
  let mode = "system";
  try { const saved = localStorage.getItem(key); if (valid(saved)) mode = saved; } catch (_) {}
  function apply() {
    root.dataset.theme = mode;
  }
  apply();
  document.addEventListener("DOMContentLoaded", () => {
    const select = document.getElementById("theme-select");
    if (!select) return;
    select.value = mode;
    select.parentElement.hidden = false;
    select.addEventListener("change", () => {
      if (!valid(select.value)) return;
      mode = select.value;
      apply();
      try { localStorage.setItem(key, mode); } catch (_) {}
    });
  });
})();
