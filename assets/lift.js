// The hero "camera view": a side-view lift drawn the way a pose model sees it.
// Readouts are computed from the drawn joints each frame, the same quantities
// a vision-based lifting assessment would track.
(function () {
  const svg = document.getElementById("vf-svg");
  if (!svg) return;

  const squat = { head: [154, 136], sh: [140, 162], el: [162, 208], wr: [176, 254], hip: [98, 214], kn: [142, 246], an: [106, 298] };
  const stand = { head: [112, 64], sh: [110, 92], el: [124, 138], wr: [146, 164], hip: [104, 172], kn: [108, 232], an: [106, 298] };
  const bones = [["head", "sh"], ["sh", "el"], ["el", "wr"], ["sh", "hip"], ["hip", "kn"], ["kn", "an"]];
  const FLOOR = 298, PX_PER_CM = 1.55;

  const NS = "http://www.w3.org/2000/svg";
  const layer = svg.querySelector(".vf-body");
  const box = svg.querySelector(".vf-box");
  const played = svg.querySelector(".vf-played");
  const marks = { start: svg.querySelector(".vf-start"), end: svg.querySelector(".vf-end") };
  const out = {
    trunk: document.getElementById("ro-trunk"),
    knee: document.getElementById("ro-knee"),
    hand: document.getElementById("ro-hand"),
    time: document.getElementById("vf-time"),
    state: document.getElementById("vf-state"),
  };

  const lines = bones.map(() => {
    const l = layer.appendChild(document.createElementNS(NS, "line"));
    l.setAttribute("class", "vf-bone");
    return l;
  });
  const dots = Object.keys(squat).map((k) => {
    const c = layer.appendChild(document.createElementNS(NS, "circle"));
    c.setAttribute("class", "vf-joint");
    c.setAttribute("r", k === "head" ? 10 : 6.5);
    c.dataset.k = k;
    return c;
  });

  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const deg = (r) => (r * 180) / Math.PI;
  const angleAt = (a, b, c) => {
    const v1 = [a[0] - b[0], a[1] - b[1]], v2 = [c[0] - b[0], c[1] - b[1]];
    const cos = (v1[0] * v2[0] + v1[1] * v2[1]) / (Math.hypot(...v1) * Math.hypot(...v2));
    return deg(Math.acos(Math.max(-1, Math.min(1, cos))));
  };

  const T_START = 0.8, T_END = 2.2, T_ALL = 3.0;
  const X0 = 50, X1 = 250;
  const tx = (s) => X0 + (X1 - X0) * (s / T_ALL);
  marks.start.setAttribute("transform", `translate(${tx(T_START)},0)`);
  marks.end.setAttribute("transform", `translate(${tx(T_END)},0)`);

  function draw(sec) {
    sec = Math.max(0, sec);
    const p = Math.min(1, Math.max(0, (sec - T_START) / (T_END - T_START)));
    const t = ease(p);
    const pose = {};
    for (const k in squat) pose[k] = mix(squat[k], stand[k], t);
    bones.forEach(([a, b], i) => {
      lines[i].setAttribute("x1", pose[a][0]); lines[i].setAttribute("y1", pose[a][1]);
      lines[i].setAttribute("x2", pose[b][0]); lines[i].setAttribute("y2", pose[b][1]);
    });
    dots.forEach((c) => { c.setAttribute("cx", pose[c.dataset.k][0]); c.setAttribute("cy", pose[c.dataset.k][1]); });
    box.setAttribute("x", pose.wr[0] - 8);
    box.setAttribute("y", pose.wr[1] - 2);
    played.setAttribute("x2", tx(Math.min(sec, T_ALL)));
    marks.start.style.opacity = sec >= T_START ? 1 : 0.25;
    marks.end.style.opacity = sec >= T_END ? 1 : 0.25;

    const trunk = deg(Math.atan2(pose.sh[0] - pose.hip[0], pose.hip[1] - pose.sh[1]));
    out.trunk.textContent = `${Math.round(trunk)}°`;
    out.knee.textContent = `${Math.round(angleAt(pose.hip, pose.kn, pose.an))}°`;
    out.hand.textContent = `${Math.round((FLOOR - pose.wr[1]) / PX_PER_CM)} cm`;
    out.time.textContent = `${Math.min(sec, T_ALL).toFixed(2)} s`;
    const lifting = sec >= T_START && sec < T_END;
    out.state.textContent = lifting ? "Lifting" : sec >= T_END ? "Lift done" : "Not lifting";
    out.state.classList.toggle("on", lifting);
  }

  let raf = 0;
  function play() {
    cancelAnimationFrame(raf);
    const t0 = performance.now();
    const step = (now) => {
      const sec = (now - t0) / 1000;
      draw(sec);
      if (sec < T_ALL) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still) draw(T_ALL); else { draw(0); setTimeout(play, 500); }
  document.getElementById("vf-replay")?.addEventListener("click", play);
})();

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
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.removeAttribute("aria-current"));
      map.get(e.target.id)?.setAttribute("aria-current", "true");
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
})();

// Respect reduced motion for looping clips
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll("video[autoplay]").forEach((v) => { v.removeAttribute("autoplay"); v.pause(); v.controls = true; });
}
