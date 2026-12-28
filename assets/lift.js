// A side-view lift drawn the way a pose model sees it: joints, bones, and the
// two moments that matter for the NIOSH lifting equation (lift start, lift end).
(function () {
  const svg = document.getElementById("lift-svg");
  if (!svg) return;

  const squat = { head: [154, 136], sh: [140, 162], el: [162, 208], wr: [176, 254], hip: [98, 214], kn: [142, 246], an: [106, 298] };
  const stand = { head: [112, 64], sh: [110, 92], el: [124, 138], wr: [146, 164], hip: [104, 172], kn: [108, 232], an: [106, 298] };
  const bones = [["head", "sh"], ["sh", "el"], ["el", "wr"], ["sh", "hip"], ["hip", "kn"], ["kn", "an"]];

  const NS = "http://www.w3.org/2000/svg";
  const layer = svg.querySelector(".body");
  const box = svg.querySelector(".box");
  const played = svg.querySelector(".played");
  const startMark = svg.querySelector(".start");
  const endMark = svg.querySelector(".end");
  const readout = document.getElementById("lift-readout");

  const lines = bones.map(() => layer.appendChild(document.createElementNS(NS, "line")));
  lines.forEach((l) => l.setAttribute("class", "bone"));
  const dots = Object.keys(squat).map((k) => {
    const c = layer.appendChild(document.createElementNS(NS, "circle"));
    c.setAttribute("class", "jnt");
    c.setAttribute("r", k === "head" ? 9 : 6);
    c.dataset.k = k;
    return c;
  });

  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

  // timeline: 0.0 s hold, 0.6 s lift starts, 1.8 s lift ends, 2.4 s done
  const T_START = 0.6, T_END = 1.8, T_ALL = 2.4;
  const X0 = 50, X1 = 250;
  const tx = (s) => X0 + (X1 - X0) * (s / T_ALL);

  function draw(sec) {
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
    startMark.style.opacity = sec >= T_START ? 1 : 0;
    endMark.style.opacity = sec >= T_END ? 1 : 0;
    if (readout) {
      readout.textContent = sec < T_START ? "Waiting for the lift to begin"
        : sec < T_END ? "Lift started at 0.60 s" : "Lift from 0.60 s to 1.80 s";
    }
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
  if (still) draw(T_ALL); else { draw(0); setTimeout(play, 400); }
  const btn = document.getElementById("lift-replay");
  if (btn) btn.addEventListener("click", play);
})();
