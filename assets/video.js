// Clips load and play only when they are near the screen, and pause when they leave it.
(function () {
  var vs = [].slice.call(document.querySelectorAll("video[data-auto]"));
  if (!vs.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { vs.forEach(function (v) { v.controls = true; }); return; }
  // phones get the lighter 720px copies of the heaviest clips
  if (window.matchMedia("(max-width: 640px)").matches) vs.forEach(function (v) { if (v.dataset.small) v.src = v.dataset.small; });
  function start(v) { v.muted = true; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  if (!("IntersectionObserver" in window)) { vs.forEach(start); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target;
      clearTimeout(v._t);
      // wait a moment, so clips that only fly past during a long jump never load
      if (e.isIntersecting) v._t = setTimeout(function () { start(v); }, 180); else v.pause();
    });
  }, { rootMargin: "250px 0px" });
  vs.forEach(function (v) { io.observe(v); });
})();
