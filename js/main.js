// Shared header + footer (edit once, updates every page)
const NAV = [["home","index.html","Home"],["work","work.html","Work"],["about","about.html","About"],["resume","resume.html","Resume"]];
const page = document.body.dataset.page;

document.getElementById("site-header").innerHTML =
  `<header><div class="wrap"><a class="logo" href="index.html" aria-label="Home"><img src="images/personal logo smoothed simple.png" alt="Áine logo"></a><nav>` +
  NAV.map(([k,href,label]) => `<a href="${href}"${k===page?' class="on"':''}>${label}</a>`).join("") +
  `</nav></div></header>`;

const footerEl = document.getElementById("site-footer");
if (footerEl) footerEl.innerHTML =
  `<footer><div class="wrap"><h3>Let’s Connect</h3><p class="muted">mcdadeaine@gmail.com</p>
   <a class="btn" href="https://www.linkedin.com/in/%C3%A1ine-mcdade-718165303/">LinkedIn</a><a class="btn" href="https://app.joinhandshake.com/profiles/czye65">Handshake</a></div></footer>`;


   // Moving gradient: drifts on its own, gets nudged when the cursor brushes past
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const root = document.documentElement;
  let x = innerWidth * .5, y = innerHeight * .35, vx = 0, vy = 0, px = null, py = null;

  addEventListener("pointermove", e => {
    if (px !== null){
      const dist = Math.hypot(e.clientX - x, e.clientY - y);
      const reach = Math.max(0, 1 - dist / 450);          // only matters near the glow
      vx += (e.clientX - px) * reach * .25;
      vy += (e.clientY - py) * reach * .25;
    }
    px = e.clientX; py = e.clientY;
  });

  (function frame(t){
    const ax = innerWidth  * (.5 + .25 * Math.sin(t / 6000));   // slow ambient drift
    const ay = innerHeight * (.4 + .20 * Math.cos(t / 7500));
    vx += (ax - x) * .0015;  vy += (ay - y) * .0015;            // gentle pull back
    vx *= .94;               vy *= .94;                         // friction
    x += vx;                 y += vy;
    root.style.setProperty("--mx", x + "px");
    root.style.setProperty("--my", y + "px");
    requestAnimationFrame(frame);
  })(0);
})();