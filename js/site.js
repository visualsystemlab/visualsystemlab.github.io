/* Visual System Lab: page behaviour. The publication data lives in data/publications.js, the members in data/team.js, the news in data/news.js, the research themes in data/research.js, the Join us text in data/join.js. */
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function card(p, i){
  /* Show the first three authors, then "et al." */
  const names = p.authors.split(", ");
  let a = esc(names.length > 3 ? names.slice(0,3).join(", ") + ", et\u00a0al." : p.authors);
  LAB_MEMBERS.forEach(n => { a = a.split(n).join("<b>" + n + "</b>"); });
  /* Button order: Project Page, DOI, then the rest. The HTML link is dropped when a DOI exists, since both lead to the same page. */
  const pill = l => '<a class="pill" href="' + esc(l.url) + '">' + esc(l.label) + '</a>';
  const all = (p.links || []).filter(l => !(p.doi && l.label === "HTML"));
  const doi = p.doi ? [{label:"DOI", url:"https://doi.org/" + p.doi}] : [];
  let list = [...all.filter(l => l.label === "Project Page"), ...doi, ...all.filter(l => l.label !== "Project Page")];
  if (!list.length) list = [{label:"Find on Scholar", url:"https://scholar.google.com/scholar?q=" + encodeURIComponent('"' + p.title + '"')}];
  const links = list.map(pill).join("")
    + (p.bib ? '<button class="pill bibbtn" type="button" aria-expanded="false">BibTeX</button>' : "");
  const bib = p.bib ? '<div class="bib" hidden><pre>' + esc(p.bib) + '</pre><button class="pill copy" type="button">Copy</button></div>' : "";
  const thumb = p.img ? '<button class="zoom" type="button" data-full="' + esc(p.img.replace("img/", "img/full/")) + '" aria-label="Show full image for ' + esc(p.title) + '"><img src="' + esc(p.img) + '" alt="" loading="lazy" data-i="' + i + '"></button>' : '<canvas width="240" height="160" data-gabor="' + i + '" aria-hidden="true"></canvas>';
  return '<article class="pub">' + thumb + '<div><h3>' + esc(p.title) + '</h3><div class="venue">' + esc(p.venue) +
    (p.award ? '<span class="award">' + esc(p.award) + '</span>' : '') + '</div><div class="authors">' + a + '</div><div class="pills">' + links + '</div></div>' + bib + '</article>';
}
function renderPubs(){
  document.getElementById("recent").innerHTML = HOME.map(t => PUBS.findIndex(p => p.title.startsWith(t))).filter(i => i >= 0).map(i => card(PUBS[i], i)).join("");
  /* Years up to OLDER_FROM are shown together under one heading. */
  const OLDER_FROM = 2023;
  const groups = [...new Set(PUBS.map(p => p.year > OLDER_FROM ? p.year : OLDER_FROM))].sort((a,b) => b-a);
  document.getElementById("publist").innerHTML = groups.map(y =>
    '<h2 class="year">' + (y === OLDER_FROM ? OLDER_FROM + " and earlier" : y) + '</h2><div class="pubs">' +
    PUBS.map((p,i) => (p.year > OLDER_FROM ? p.year === y : y === OLDER_FROM) ? card(p,i) : "").join("") + '</div>').join("");
  /* If a teaser image cannot load (for example in a preview that blocks outside images), show a Gabor patch instead. */
  document.querySelectorAll(".pub img").forEach(im => { const sw = () => { const c = document.createElement("canvas"); c.width = 240; c.height = 160; (im.closest(".zoom") || im).replaceWith(c); gabor(c, +im.dataset.i); }; im.addEventListener("error", sw); if (im.complete && !im.naturalWidth) sw(); });
  document.querySelectorAll("canvas[data-gabor]").forEach(c => gabor(c, +c.dataset.gabor));
}
/* Team cards. A small globe icon after the name opens the member's website; without a photo, the initials are shown. */
const GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9s1.3-6.4 3.8-9z"/></svg>';
function renderTeam(){
  document.getElementById("people").innerHTML = TEAM.map(m => {
    const pic = m.photo ? '<img class="avatar" src="' + esc(m.photo) + '" alt="' + esc(m.name) + '">'
      : '<div class="avatar" aria-hidden="true">' + esc(m.name.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase()) + '</div>';
    const link = m.url ? '<a class="plink" href="' + esc(m.url) + '" title="Website" aria-label="' + esc(m.name) + "'s website" + '">' + GLOBE + '</a>' : '';
    return '<article class="person">' + pic + '<b>' + esc(m.name) + link + '</b>' + (m.roles || []).map(r => '<span class="role">' + esc(r) + '</span>').join("") +
      (m.affil ? '<span class="affil">' + esc(m.affil) + '</span>' : '') + (m.bio ? '<p>' + esc(m.bio) + '</p>' : '') + '</article>';
  }).join("");
}
/* News list. Items after the first five start hidden. */
function renderNews(){
  const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"], SHOWN = 5;
  document.getElementById("newslist").innerHTML = NEWS.map((n, i) => {
    const [y, m] = n.date.split("-");
    return '<li' + (i >= SHOWN ? ' class="older" hidden' : '') + '><time datetime="' + esc(n.date) + '">' + MON[+m - 1] + ' ' + esc(y) + '</time><span>' + n.text + '</span></li>';
  }).join("");
  document.querySelector(".morenews").hidden = NEWS.length <= SHOWN;
}
/* Research themes on the home page. */
function renderResearch(){
  document.getElementById("themes").innerHTML = RESEARCH.map(r =>
    '<div class="theme"><span class="eyebrow">' + esc(r.tags) + '</span><h3>' + esc(r.title) + '</h3><p>' + esc(r.text) + '</p></div>').join("");
}
/* Join us text and the contact card on the Team page. */
function renderJoin(){
  const J = JOIN, set = (id, html) => { document.getElementById(id).innerHTML = html; };
  set("join-intro", esc(J.intro));
  set("join-who", J.who.map(w => '<li>' + esc(w) + '</li>').join(""));
  set("join-apply", esc(J.apply).replace("{email}", '<a class="mail" href="#join" data-u="' + esc(J.emailUser) + '" data-d="' + esc(J.emailDomain) + '">' + esc(J.contactName) + '</a>'));
  const row = (k, v) => '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>';
  set("contact", row("Email", esc(J.emailUser + " [at] " + J.emailDomain)) + row("Office", esc(J.office)) + row("Address", J.address.map(esc).join("<br>")));
}
/* Gabor patch: a sine grating under a Gaussian window, the standard stimulus in vision experiments. */
function gabor(c, i){
  const n = c.width, h = c.height, ctx = c.getContext("2d"), im = ctx.createImageData(n, h);
  const th = (i * 37 % 180) * Math.PI / 180, f = (4 + (i * 3) % 9) / n, s = h * 0.24;
  const cs = Math.cos(th), sn = Math.sin(th);
  for (let y = 0; y < h; y++) for (let x = 0; x < n; x++){
    const dx = x - n/2, dy = y - h/2;
    const v = 128 + 118 * Math.sin(2*Math.PI*f*(dx*cs + dy*sn)) * Math.exp(-(dx*dx + dy*dy)/(2*s*s));
    const k = (y*n + x) * 4; im.data[k] = im.data[k+1] = im.data[k+2] = v; im.data[k+3] = 255;
  }
  ctx.putImageData(im, 0, 0);
}
/* Views: #home, #team, #publications. #join opens Team at the Join us block. */
function route(){
  const ids = ["home","team","publications"], h = location.hash.slice(1);
  const id = h === "join" ? "team" : ids.includes(h) ? h : "home";
  ids.forEach(v => document.getElementById(v).classList.toggle("on", v === id));
  document.querySelectorAll("nav a").forEach(a => a.getAttribute("href") === "#" + id ? a.setAttribute("aria-current","page") : a.removeAttribute("aria-current"));
  if (h === "join") document.getElementById("join").scrollIntoView(); else window.scrollTo(0, 0);
}
/* Clicking a teaser opens the full image or animation in an overlay; click anywhere or press Esc to close. */
const box = document.getElementById("lightbox");
document.addEventListener("click", e => {
  const z = e.target.closest(".zoom");
  if (z) { box.querySelector("img").src = z.dataset.full; box.querySelector("img").alt = z.getAttribute("aria-label").replace("Show full image for ", ""); box.showModal ? box.showModal() : box.setAttribute("open", ""); }
  else if (box.open && e.target.closest("#lightbox")) { box.close ? box.close() : box.removeAttribute("open"); }
});
box.addEventListener("close", () => { box.querySelector("img").removeAttribute("src"); });
/* News: the first five items show; the button reveals or hides the older ones. */
document.querySelector(".morenews").addEventListener("click", e => {
  const older = document.querySelectorAll(".news .older"), open = older[0].hidden;
  older.forEach(li => { li.hidden = !open; });
  e.currentTarget.textContent = open ? "Show less" : "More news"; e.currentTarget.setAttribute("aria-expanded", String(open));
});
/* BibTeX: the button opens the entry under its card; Copy puts it on the clipboard. */
document.addEventListener("click", e => {
  const b = e.target.closest(".bibbtn"), c = e.target.closest(".copy");
  if (b) { const box = b.closest(".pub").querySelector(".bib"); box.hidden = !box.hidden; b.setAttribute("aria-expanded", String(!box.hidden)); }
  if (c) { const text = c.parentElement.querySelector("pre").textContent;
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => { c.textContent = "Copied"; }, () => { c.textContent = "Select the text and copy"; });
    setTimeout(() => { c.textContent = "Copy"; }, 2000); }
});
/* Each part is drawn on its own, so a data file that fails to load leaves only its own part empty. */
[renderPubs, renderTeam, renderNews, renderResearch, renderJoin].forEach(f => { try { f(); } catch (e) { console.error(e); } });
/* Email links are assembled here so the plain address is not in the page text for spam bots. */
document.querySelectorAll("a.mail").forEach(a => { a.href = "mailto:" + a.dataset.u + "@" + a.dataset.d; });
route();
window.addEventListener("hashchange", route);
