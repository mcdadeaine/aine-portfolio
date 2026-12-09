// Work page: 3-up slideshow + expandable project collection
const track = document.getElementById("track");
const modal = document.getElementById("modal");
const sheet = document.getElementById("sheet");
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt = s => esc(s).replace(/\*(.+?)\*/g, "<em>$1</em>").replace(/\n/g, "<br>");
let idx = 0;

track.innerHTML = WORKS.map((w, i) => `
  <button class="card" data-i="${i}">
    ${w.images && w.images.length
      ? `<img class="pic" src="${esc(w.images[0])}" alt="${esc(w.title)}"${w.pos ? ` style="object-position:${esc(w.pos)}"` : ""}>`
      : `<div class="ph">Image</div>`}
    <h3>${esc(w.title)}</h3><span class="muted">${esc(w.cat)}</span>
  </button>`).join("");

const perView = () => innerWidth <= 760 ? 1 : 3;

function slide(){
  const max = Math.max(0, WORKS.length - perView());
  idx = Math.max(0, Math.min(idx, max));
  const card = track.children[0];
  track.style.transform = `translateX(${-idx * (card.offsetWidth + 20)}px)`;
  document.getElementById("prev").disabled = idx === 0;
  document.getElementById("next").disabled = idx >= max;
  document.getElementById("count").textContent =
    `Showing ${idx + 1}–${Math.min(idx + perView(), WORKS.length)} of ${WORKS.length}`;
}
document.getElementById("prev").onclick = () => { idx--; slide(); };
document.getElementById("next").onclick = () => { idx++; slide(); };
addEventListener("resize", slide);

function openModal(i){
  const w = WORKS[i], imgs = w.images || [];
  sheet.innerHTML = `<button class="x" aria-label="Close" id="close">×</button>
    <h2>${fmt(w.title)}</h2>
    <p class="muted">${esc(w.cat)}</p>
    <p>${fmt(w.desc)}</p>
    ${imgs.length
      ? `<div class="collection">${imgs.map((s, n) => `<img src="${esc(s)}" alt="${esc(w.title)}, image ${n + 1} of ${imgs.length}">`).join("")}</div>`
      : `<div class="ph">Image</div>`}
    ${w.case ? `<a class="btn fill" href="case-study.html?project=${w.case}">View Case Study</a>` : ""}`;
  modal.classList.add("open");
  document.getElementById("close").onclick = closeModal;
}
function closeModal(){ modal.classList.remove("open"); }

let moved = false;
track.addEventListener("click", e => {
  if (moved) return;
  const c = e.target.closest(".card");
  if (c) openModal(+c.dataset.i);
});
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
// Drag / swipe to slide
const view = document.querySelector(".view");
const step = () => track.children[0].offsetWidth + 20;
let dragging = false, startX = 0, startIdx = 0, dx = 0;

track.querySelectorAll("img").forEach(img => img.draggable = false);

view.addEventListener("pointerdown", e => {
  if (e.pointerType === "mouse" && e.button !== 0) return;
  dragging = true; moved = false; dx = 0;
  startX = e.clientX; startIdx = idx;
  track.style.transition = "none";
  view.classList.add("dragging");
});

addEventListener("pointermove", e => {
  if (!dragging) return;
  dx = e.clientX - startX;
  if (Math.abs(dx) > 5) moved = true;
  const max = Math.max(0, WORKS.length - perView());
  const x = Math.min(0, Math.max(-max * step(), -startIdx * step() + dx));
  track.style.transform = `translateX(${x}px)`;
});

function endDrag(){
  if (!dragging) return;
  dragging = false;
  view.classList.remove("dragging");
  track.style.transition = "";
  if (moved){
    let target = Math.round(startIdx - dx / step());
    if (target === startIdx && Math.abs(dx) > 50) target = startIdx + (dx < 0 ? 1 : -1);
    idx = target;
  }
  slide();
}
addEventListener("pointerup", endDrag);
addEventListener("pointercancel", endDrag);
slide();