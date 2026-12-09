// Fills the case study template from ?project=id
const params = new URLSearchParams(location.search);
const id = params.get("project");
const fromHome = params.get("from") === "home";
const back = fromHome ? ["index.html", "Back to home"] : ["work.html", "Back to work"];
const f = FEATURED.find(x => x.id === id) || FEATURED[0];

const imgs = list => list && list.length
  ? `<div class="imgs">${list.map(i => i.src
      ? `<img src="${i.src}" alt="${i.alt || ""}">`
      : `<div class="ph" style="aspect-ratio:16/10">${i.alt || "Image"}</div>`).join("")}</div>`
  : "";

const slider = list => `<div class="slider">
  <div class="slides">${list.map(i => `<div class="slide">${i.src
    ? `<img src="${i.src}" alt="${i.alt || ""}">`
    : `<div class="ph" style="aspect-ratio:16/10">${i.alt || "Image"}</div>`}</div>`).join("")}</div>
  <button class="s-btn l" aria-label="Previous">←</button>
  <button class="s-btn r" aria-label="Next">→</button>
</div>`;

const blocks = list => list && list.length
  ? `<div class="cols">${list.map(b => `<div class="box"><h3>${b.heading}</h3>
      <ul>${b.bullets.map(x => `<li>${x}</li>`).join("")}</ul></div>`).join("")}</div>`
  : "";

const defaultSections = ["Overview","Problem","Research","Process","Solution","Outcome"].map(s => ({
  title: s,
  text: `Text for ${s.toLowerCase()}. Describe this stage of the project.`,
  images: [{src:"", alt:"Image / diagram"}]
}));

const sections = f.sections || defaultSections;

document.title = (f.heading || f.title) + " – Case Study";
document.getElementById("caseBody").innerHTML = `
  <div class="page-title"><a class="muted" href="${back[0]}">← ${back[1]}</a>
    <h1 style="margin-top:20px">${f.heading || f.title}</h1><p class="muted">${f.short}</p></div>
  ${f.hero ? `<img class="hero-img" src="${f.hero}" alt="${f.heading || f.title}">` : `<div class="ph hero-img" style="aspect-ratio:16/8">Hero image</div>`}
  ${sections.map(s => `<div class="row${s.slider ? " full" : ""}"><h3>${s.title}</h3><div>
    ${s.text ? `<p>${s.text}</p>` : ""}
    ${s.slider ? slider(s.images) : imgs(s.images, s.size)}
    ${blocks(s.blocks)}
    ${s.link ? `<a class="btn fill" href="${s.link.url}" target="_blank" rel="noopener">${s.link.label} →</a>` : ""}
  </div></div>`).join("")}`;

  document.querySelectorAll(".slider").forEach(s => {
  const track = s.querySelector(".slides");
  s.querySelector(".l").onclick = () => track.scrollBy({left: -track.clientWidth, behavior: "smooth"});
  s.querySelector(".r").onclick = () => track.scrollBy({left: track.clientWidth, behavior: "smooth"});
});