(() => {
  "use strict";
  const input = document.getElementById("search-query");
  const results = document.getElementById("search-results");
  const count = document.getElementById("search-count");
  const labels = document.getElementById("search-labels").dataset;
  const normalize = s => String(s || "").normalize("NFC").toLocaleLowerCase(document.documentElement.lang);
  const entries = JSON.parse(document.getElementById("search-data").textContent).map(p => ({
    ...p, titleKey: normalize(p.title), textKey: normalize([p.title,p.summary,p.body,p.tags.join(" ")].join(" "))
  }));
  function render() {
    const terms = normalize(input.value).trim().split(/\s+/).filter(Boolean);
    results.replaceChildren();
    if (!terms.length) { count.textContent = ""; return; }
    const matches = entries.filter(p => terms.every(t => p.textKey.includes(t)))
      .sort((a,b) => terms.filter(t => b.titleKey.includes(t)).length - terms.filter(t => a.titleKey.includes(t)).length);
    count.textContent = labels.count + ": " + matches.length;
    const frag = document.createDocumentFragment();
    for (const p of matches) {
      const li = document.createElement("li"), link = document.createElement("a"), summary = document.createElement("p");
      link.href = p.url; link.textContent = p.title; summary.textContent = p.summary;
      li.append(link);
      if (p.archived) {
        const label = document.createElement("small");
        label.className = "editorial-label"; label.textContent = labels.archived; li.append(" ",label);
      }
      li.append(summary); frag.append(li);
    }
    results.append(frag);
  }
  input.addEventListener("input", render);
  document.getElementById("local-search").addEventListener("submit", e => { e.preventDefault(); render(); });
})();
