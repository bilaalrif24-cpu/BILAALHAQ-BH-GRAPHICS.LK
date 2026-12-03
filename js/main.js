(() => {
"use strict";
const S = window.SITE, root = document.documentElement;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- icons (simple line icons in the Lucide style) ---------- */
const ICONS = {
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19"/>',
  moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
  monitor:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  pen:'<path d="M12 19l7-7 3 3-7 7zM18 13l-1.500-7.500L2 2l3.500 14.500L13 18zM2 2l7.600 7.600"/><circle cx="11" cy="11" r="2"/>',
  shapes:'<path d="M12 2l5 8H7z"/><rect x="3" y="14" width="7" height="7" rx="1"/><circle cx="17.500" cy="17.500" r="3.500"/>',
  layers:'<path d="M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  palette:'<path d="M12 2a10 10 0 1 0 0 20c1.700 0 2-1.300 1.200-2.300-.9-1.200-.2-2.700 1.300-2.700H18a4 4 0 0 0 4-4c0-6-4.500-11-10-11z"/><path d="M7 12h.01M9 7.500h.01M14.500 7h.01"/>',
  braces:'<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>',
  devices:'<path d="M12 17H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v1M6 21h6"/><rect x="15" y="10" width="7" height="11" rx="1.500"/>',
  layout:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
  spark:'<path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/>',
  compass:'<circle cx="12" cy="12" r="10"/><path d="m16 8-2 6-6 2 2-6z"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
  bulb:'<path d="M9 18h6M10 22h4M15 14c.2-1 .7-1.700 1.500-2.500a6 6 0 1 0-9 0c.8.8 1.300 1.500 1.500 2.500"/>',
  book:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  chat:'<path d="M7.900 20A9 9 0 1 0 4 16.100L2 22z"/>',
  camera:'<path d="M14.500 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',
  mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  up:'<path d="m5 12 7-7 7 7M12 19V5"/>',
  arrow:'<path d="M7 17 17 7M7 7h10v10"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>'
};
const icon = (n, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ICONS.spark}</svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));

/* ---------- render content from data.js ---------- */
$("#skillList").innerHTML = S.skills.map(s =>
  `<li class="skill glass reveal" data-group="${esc(s.group)}" ${s.level ? `style="--level:${s.level/100}"` : ""}>
    ${icon(s.icon)}<h3>${esc(s.name)}</h3><p>${esc(s.note)}</p><span class="bar" aria-hidden="true"><i></i></span></li>`).join("");

$("#projectList").innerHTML = S.projects.map((p, i) =>
  `<article class="project glass reveal">
    <div class="shot"><img src="${esc(p.image)}" alt="${esc(p.name)} project image" width="600" height="375" loading="lazy" decoding="async"></div>
    <div class="body">
      <p class="meta"><span class="badge" data-s="${esc(p.status)}">${esc(p.status)}</span><span>${esc(p.category)}</span></p>
      <h3>${esc(p.name)}</h3><p class="desc">${esc(p.description)}</p>
      <button type="button" class="btn" data-project="${i}" aria-haspopup="dialog" aria-label="View project: ${esc(p.name)}">View Project</button>
    </div></article>`).join("");

$("#serviceList").innerHTML = S.services.map(s =>
  `<li class="reveal"><a href="#contact" data-service="${esc(s.name)}">${icon(s.icon)}<span><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p></span>${icon("arrow","go")}</a></li>`).join("");

const select = $("#service");
[...S.services.map(s => s.name), ...S.projects.map(p => "About " + p.name)]
  .forEach(n => select.add(new Option(n, n)));

$$("[data-icon]").forEach(el => el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon)));
$("#year").textContent = new Date().getFullYear();

/* ---------- theme ---------- */
const light = matchMedia("(prefers-color-scheme: light)");
let pref = root.dataset.pref || "system";
function applyTheme() {
  const t = pref === "system" ? (light.matches ? "light" : "dark") : pref;
  root.dataset.theme = t; root.dataset.pref = pref;
  $('meta[name="theme-color"]').content = t === "light" ? "#f5f7ff" : "#050816";
  $$(".theme button").forEach(b => b.setAttribute("aria-pressed", b.dataset.set === pref));
}
$$(".theme button").forEach(b => b.addEventListener("click", () => {
  pref = b.dataset.set;
  try { localStorage.setItem("theme", pref); } catch (e) {}
  if (document.startViewTransition && !reduced.matches) document.startViewTransition(applyTheme);
  else applyTheme();
}));
light.addEventListener("change", applyTheme);
applyTheme();

/* ---------- loader + intro ---------- */
let started = false;
const start = () => { if (started) return; started = true; $("#loader").classList.add("done"); document.body.classList.add("ready"); };
addEventListener("load", () => setTimeout(start, 500));
setTimeout(start, 2500);

/* ---------- mobile menu ---------- */
const nav = $("#nav"), burger = $("#burger");
function setMenu(open) {
  nav.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
$("#menu").addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); burger.focus(); } });
document.addEventListener("click", e => { if (!nav.contains(e.target)) setMenu(false); });

/* ---------- scroll effects ---------- */
const progress = $("#progress"), toTop = $("#toTop"), timeline = $("#timeline");
const sections = $$("main section[id]"), menuLinks = $$("#menu a");
let lastY = scrollY, queued = false;
function onScroll() {
  queued = false;
  const y = scrollY, max = root.scrollHeight - innerHeight;
  nav.classList.toggle("scrolled", y > 20);
  nav.classList.toggle("hidden", y > lastY && y > 500);
  lastY = y;
  progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  toTop.classList.toggle("show", y > 700);
  const r = timeline.getBoundingClientRect();
  timeline.style.setProperty("--p", Math.min(1, Math.max(0, (innerHeight * .75 - r.top) / r.height)));
  let current = "";
  sections.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) current = s.id; });
  if (max - y < 4) current = "contact";
  menuLinks.forEach(a => a.hash === "#" + current ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
}
addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener("resize", onScroll);
onScroll();
toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: reduced.matches ? "auto" : "smooth" }));

/* ---------- scroll reveal ---------- */
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: .12 });
  $$(".reveal").forEach(el => io.observe(el));
} else $$(".reveal").forEach(el => el.classList.add("in"));

/* ---------- skill filter ---------- */
$$("[data-filter]").forEach(b => b.addEventListener("click", () => {
  $$("[data-filter]").forEach(x => x.setAttribute("aria-pressed", x === b));
  $$(".skill").forEach(s => { s.hidden = b.dataset.filter !== "all" && s.dataset.group !== b.dataset.filter; if (!s.hidden) s.classList.add("in"); });
}));

/* ---------- project dialog ---------- */
const modal = $("#modal");
$("#projectList").addEventListener("click", e => {
  const card = e.target.closest(".project"); if (!card) return;
  const p = S.projects[$("[data-project]", card).dataset.project];
  $("#m-img").src = p.image; $("#m-img").alt = p.name + " project image";
  $("#m-title").textContent = p.name; $("#m-desc").textContent = p.description;
  $("#m-cat").textContent = p.category;
  $("#m-status").textContent = p.status; $("#m-status").dataset.s = p.status;
  $("#m-actions").innerHTML =
    (p.url ? `<a class="btn primary" href="${esc(p.url)}" target="_blank" rel="noopener">Visit website ${icon("arrow")}</a>` : "") +
    `<a class="btn ${p.url ? "ghost" : "primary"}" href="#contact" data-service="About ${esc(p.name)}">Ask about this project</a>`;
  modal.showModal();
});
$("#m-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", e => { if (e.target === modal || e.target.closest("a[href='#contact']")) modal.close(); });
document.addEventListener("click", e => {
  const a = e.target.closest("[data-service]"); if (a) select.value = a.dataset.service;
});

/* ---------- contact form ---------- */
const form = $("#form"), status = $("#status"), send = $("#send");
const rules = {
  name: v => v.length >= 2 ? "" : "Enter your name (at least 2 characters).",
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Enter an email address like name@example.com.",
  message: v => v.length >= 10 ? "" : "Describe your idea in at least 10 characters."
};
function check(id) {
  const el = $("#" + id), msg = rules[id](el.value.trim());
  $("#" + id + "-err").textContent = msg;
  el.setAttribute("aria-invalid", !!msg);
  el.setAttribute("aria-describedby", id + "-err");
  return !msg;
}
Object.keys(rules).forEach(id => {
  const el = $("#" + id);
  el.addEventListener("blur", () => { if (el.value) check(id); });
  el.addEventListener("input", () => { if (el.getAttribute("aria-invalid") === "true") check(id); });
});
function fallback(d, lead) {
  const subject = "Website enquiry: " + (d.service || "General");
  const body = `Name: ${d.name}\nEmail: ${d.email}\nTopic: ${d.service || "General enquiry"}\n\n${d.message}`;
  status.innerHTML = `<p>${esc(lead)}</p><div class="actions">
    <a class="btn primary" target="_blank" rel="noopener" href="https://wa.me/${S.contact.whatsapp}?text=${encodeURIComponent(body)}">Send on WhatsApp</a>
    <a class="btn ghost" href="mailto:${S.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}">Send by email</a></div>`;
}
form.addEventListener("submit", async e => {
  e.preventDefault();
  const bad = Object.keys(rules).filter(id => !check(id));
  if (bad.length) { status.textContent = ""; $("#" + bad[0]).focus(); return; }
  if (form.botcheck.checked) return;
  const d = Object.fromEntries(["name","email","service","message"].map(k => [k, $("#" + k).value.trim()]));
  if (!S.web3formsKey) return fallback(d, "Your message is ready but not sent yet. Choose how to send it:");
  send.disabled = true; send.textContent = "Sending…"; status.textContent = "";
  const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 12000);
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST", signal: ctrl.signal,
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: S.web3formsKey, subject: "Portfolio enquiry from " + d.name, from_name: "Bilaal Haq website", ...d })
    });
    const out = await res.json();
    if (!res.ok || !out.success) throw new Error("rejected");
    form.reset(); status.textContent = "Message sent. Thank you, I'll reply by email.";
  } catch (err) {
    fallback(d, "The message could not be sent. Your text is kept, so you can send it another way:");
  } finally {
    clearTimeout(timer); send.disabled = false; send.textContent = "Send message";
  }
});

/* ---------- desktop cursor ---------- */
const fine = matchMedia("(hover: hover) and (pointer: fine)");
if (fine.matches && !reduced.matches) {
  const dot = $("#dot"), ring = $("#ring");
  let x = 0, y = 0, rx = 0, ry = 0, running = false;
  const loop = () => {
    rx += (x - rx) * .2; ry += (y - ry) * .2;
    ring.style.transform = `translate(${rx}px,${ry}px)`;
    if (Math.abs(x - rx) + Math.abs(y - ry) > .2) requestAnimationFrame(loop); else running = false;
  };
  addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    x = e.clientX; y = e.clientY;
    if (!root.classList.contains("has-cursor")) { rx = x; ry = y; root.classList.add("has-cursor"); }
    dot.style.transform = `translate(${x}px,${y}px)`;
    ring.classList.toggle("on", !!e.target.closest("a,button,select,.project"));
    if (!running) { running = true; requestAnimationFrame(loop); }
  }, { passive: true });
  root.addEventListener("mouseleave", () => root.classList.remove("has-cursor"));
  const portrait = $("#portrait"), hero = $("#home");
  hero.addEventListener("pointermove", e => {
    portrait.style.setProperty("--ry", ((e.clientX / innerWidth - .5) * 10) + "deg");
    portrait.style.setProperty("--rx", ((.5 - e.clientY / innerHeight) * 8) + "deg");
  });
}

/* ---------- hero background: floating 3D wireframe solids ---------- */
const cv = $("#scene"), ctx = cv.getContext("2d");
const P = 1.618;
const ico = [[-1,P,0],[1,P,0],[-1,-P,0],[1,-P,0],[0,-1,P],[0,1,P],[0,-1,-P],[0,1,-P],[P,0,-1],[P,0,1],[-P,0,-1],[-P,0,1]];
const octa = [[1.9,0,0],[-1.9,0,0],[0,1.9,0],[0,-1.9,0],[0,0,1.9],[0,0,-1.9]];
const edges = v => {
  const d = (a, b) => Math.hypot(a[0]-b[0], a[1]-b[1], a[2]-b[2]);
  let min = Infinity; v.forEach((a, i) => v.slice(i + 1).forEach(b => min = Math.min(min, d(a, b))));
  const out = []; v.forEach((a, i) => v.forEach((b, j) => { if (j > i && d(a, b) < min * 1.05) out.push([i, j]); }));
  return out;
};
const solids = [
  { v: ico,  x: .56, y: .17, mx: .86, my: .075, s: 30, k: 1 },
  { v: octa, x: .08, y: .86, s: 22, k: -1.4 },
  { v: ico,  x: .92, y: .80, s: 19, k: 1.7 }
].map(o => ({ ...o, e: edges(o.v) }));
let W = 0, H = 0, visible = true, frame = 0;
function size() {
  const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
  W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
  draw(performance.now());
}
function draw(t) {
  ctx.clearRect(0, 0, W, H);
  const lightMode = root.dataset.theme === "light", scale = W < 700 ? .65 : 1;
  solids.forEach((o, n) => {
    const a = t * .00018 * o.k + n, b = t * .00012 * o.k + n * 2;
    const pts = o.v.map(([x, y, z]) => {
      const x1 = x * Math.cos(a) - z * Math.sin(a), z1 = x * Math.sin(a) + z * Math.cos(a);
      const y1 = y * Math.cos(b) - z1 * Math.sin(b), z2 = y * Math.sin(b) + z1 * Math.cos(b);
      const f = 6 / (6 + z2);
      const cx = W < 900 && o.mx ? o.mx : o.x, cy = W < 900 && o.my ? o.my : o.y;
      return [cx * W + x1 * o.s * f * scale, cy * H + y1 * o.s * f * scale + Math.sin(t * .0007 + n * 2) * 10, z2];
    });
    o.e.forEach(([i, j]) => {
      const depth = (pts[i][2] + pts[j][2]) / 2;
      ctx.strokeStyle = `rgba(${lightMode ? "70,70,210" : "130,160,255"},${.5 - depth * .17})`;
      ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[j][0], pts[j][1]); ctx.stroke();
    });
    ctx.fillStyle = lightMode ? "#5b45d6" : "#b9a4ff";
    pts.forEach(p => ctx.fillRect(p[0] - 2, p[1] - 2, 4, 4));
  });
}
function tick(t) { draw(t); frame = requestAnimationFrame(tick); }
function sync() {
  cancelAnimationFrame(frame);
  if (visible && !document.hidden && !reduced.matches) frame = requestAnimationFrame(tick);
}
new ResizeObserver(size).observe(cv);
new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }).observe(cv);
document.addEventListener("visibilitychange", sync);
new MutationObserver(() => draw(performance.now())).observe(root, { attributeFilter: ["data-theme"] });
})();
