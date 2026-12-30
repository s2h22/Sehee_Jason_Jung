// Publication filter
(function () {
  const bar = document.querySelector(".filters");
  if (!bar) return;
  const items = [...document.querySelectorAll(".pub")];
  bar.querySelectorAll("button").forEach((b) => {
    const k = b.dataset.kind;
    const n = k === "all" ? items.length : items.filter((i) => i.dataset.kind === k).length;
    b.insertAdjacentHTML("beforeend", ` <span class="n">${n}</span>`);
    b.addEventListener("click", () => {
      bar.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      items.forEach((i) => { i.hidden = !(k === "all" || i.dataset.kind === k); });
    });
  });
})();

// Highlight the section in view in the top bar
(function () {
  const links = [...document.querySelectorAll(".topbar nav a[href^='#']")];
  if (!links.length) return;
  const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  const EX = "main > .part, main > .paper, main > .cluster";
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.removeAttribute("aria-current"));
      (map.get(e.target.id) || (e.target.matches(EX) ? map.get("explained") : null))?.setAttribute("aria-current", "true");
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  // the explainer blocks after #explained count as "Research, Explained Simply"
  if (map.has("explained")) document.querySelectorAll(EX).forEach((el) => io.observe(el));
})();

// Respect reduced motion for looping clips
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll("video[autoplay]").forEach((v) => { v.removeAttribute("autoplay"); v.pause(); v.controls = true; });
}
