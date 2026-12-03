// Page behaviour that does not need the 3D studio: appearance, paper filters, copying.
(() => {
  const root = document.documentElement;
  const STORE = "homepage-appearance-v1";
  const toastEl = document.getElementById("toast");
  let toastTimer;

  function toast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-on"), 1800);
  }

  // ---------------------------------------------------------------- appearance
  const toggles = [...document.querySelectorAll(".mode-toggle")];
  function setMode(mode, source = "page") {
    const next = mode === "light" ? "light" : "dark";
    root.dataset.mode = next;
    try { localStorage.setItem(STORE, next); } catch {}
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = next === "light" ? "#eef0ea" : "#0d1412";
    toggles.forEach((b) => {
      const label = next === "light" ? "Switch to night mode" : "Switch to day mode";
      b.setAttribute("aria-label", label);
      b.title = label;
    });
    if (source !== "studio") document.dispatchEvent(new CustomEvent("homepage:mode", { detail: next }));
  }
  toggles.forEach((b) => {
    b.hidden = false;
    b.addEventListener("click", () => setMode(root.dataset.mode === "light" ? "dark" : "light"));
  });
  setMode(root.dataset.mode, "studio");

  // ---------------------------------------------------------------- copying
  async function copyText(text, done) {
    try {
      await navigator.clipboard.writeText(text);
      toast(done);
    } catch {
      toast("Copy failed. Select the text and copy it instead.");
    }
  }
  function copyButton(b) {
    copyText(b.dataset.copy, `${b.dataset.copyLabel || "Text"} copied`);
  }
  document.querySelectorAll(".copy-text").forEach((b) => b.addEventListener("click", () => copyButton(b)));
  document.querySelectorAll(".copy-citation").forEach((b) => {
    b.hidden = false;
    b.addEventListener("click", () => copyText(b.parentElement.querySelector("code").textContent, "BibTeX copied"));
  });

  // ---------------------------------------------------------------- publications list
  const list = document.getElementById("paperList");
  const papers = list ? [...list.querySelectorAll(".pub")] : [];
  const groups = list ? [...list.querySelectorAll(".year-group")] : [];
  const chips = [...document.querySelectorAll(".filters .chip")];
  const search = document.getElementById("paperSearch");
  const status = document.getElementById("paperStatus");
  const empty = document.getElementById("paperEmpty");
  let filter = "all";

  function applyFilters() {
    const q = (search?.value || "").trim().toLowerCase();
    let shown = 0;
    papers.forEach((p) => {
      const cats = p.dataset.categories.split(" ");
      const ok = (filter === "all" || cats.includes(filter)) && (!q || p.dataset.search.toLowerCase().includes(q));
      p.hidden = !ok;
      if (ok) shown++;
    });
    groups.forEach((g) => { g.hidden = !g.querySelector(".pub:not([hidden])"); });
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.filter === filter)));
    if (status) status.textContent = shown === papers.length ? `${papers.length} papers` : `${shown} of ${papers.length} papers`;
    if (empty) empty.hidden = shown > 0;
  }
  chips.forEach((c) => c.addEventListener("click", () => { filter = c.dataset.filter; applyFilters(); }));
  search?.addEventListener("input", applyFilters);
  document.getElementById("resetPapers")?.addEventListener("click", () => { filter = "all"; if (search) search.value = ""; applyFilters(); });
  applyFilters();

  // Links to a paper entry: make sure it is visible, then flash it.
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.closest(".studio-panel")) return;
    const target = document.getElementById(a.getAttribute("href").slice(1));
    if (!target || !target.classList.contains("pub")) return;
    if (target.hidden) { filter = "all"; if (search) search.value = ""; applyFilters(); }
    target.classList.remove("is-flash");
    void target.offsetWidth;
    target.classList.add("is-flash");
  });

  window.homepage = { setMode, copy: copyButton, toast };
})();
