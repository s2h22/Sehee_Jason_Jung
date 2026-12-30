// Clips load and play only when they are near the screen, and pause when they leave it.
(function () {
  var vs = [].slice.call(document.querySelectorAll("video[data-auto]"));
  if (!vs.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { vs.forEach(function (v) { v.controls = true; }); return; }
  function start(v) { v.muted = true; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  if (!("IntersectionObserver" in window)) { vs.forEach(start); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) start(e.target); else e.target.pause(); });
  }, { rootMargin: "250px 0px" });
  vs.forEach(function (v) { io.observe(v); });
})();
