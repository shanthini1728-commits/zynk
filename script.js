const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const STAGES = ["Not tracked","Saved","Applied","Interview","Offer"];
const CITIES = ["All locations", ...new Set(COMPANIES.flatMap(c => c.cities))].sort();
let state = { city: "", status: {}, skills: "", project: "" };
try { Object.assign(state, JSON.parse(localStorage.getItem("zynk")) || {}); } catch {}
const save = () => { try { localStorage.setItem("zynk", JSON.stringify(state)); } catch {} };
let tab = "Companies";
const options = (list, chosen) => list.map(x => `<option ${x === chosen ? "selected" : ""}>${x}</option>`).join("");

const card = c => `<article class="card"><h3>${c.name}</h3><p>${c.cities.join(", ")}</p>
<p><a href="${c.url}" target="_blank" rel="noopener">${c.careers ? "Careers page" : "Official website"}</a></p>
<p>HR email: ${c.hrEmail ? `<a href="mailto:${c.hrEmail}">${c.hrEmail}</a>` : "not added, apply on the official site"}</p>
<select data-firm="${c.name}" aria-label="${c.name} status">${options(STAGES, state.status[c.name] || STAGES[0])}</select></article>`;

const views = {
  Companies() {
    const list = COMPANIES.filter(c => !state.city || state.city === "All locations" || c.cities.includes(state.city));
    return `<h1>IT companies</h1><label>Preferred location <select id="city">${options(CITIES, state.city || "All locations")}</select></label>
<p>${list.length} companies. Confirm office locations and openings on the official site. Never pay to apply.</p><div class="grid">${list.map(card).join("")}</div>`;
  },
  Tracker() {
    const list = COMPANIES.filter(c => state.status[c.name] && state.status[c.name] !== STAGES[0]);
    return `<h1>My applications</h1><div class="grid">${list.map(card).join("") || "<p>Set a company's status and it appears here.</p>"}</div>`;
  },
  Profile() {
    return `<h1>My profile</h1><div class="card"><label>Skills<input id="skills" value="${esc(state.skills)}" placeholder="Java, SQL"></label>
<label>Best project<textarea id="project" rows="3">${esc(state.project)}</textarea></label>
<button class="primary" id="draft">Draft application note</button><textarea id="note" rows="8" aria-label="Application note"></textarea></div>`;
  }
};

function render() {
  $("view").innerHTML = views[tab]();
  $("nav").innerHTML = Object.keys(views).map(n => `<button data-tab="${n}" ${n === tab ? 'aria-current="page"' : ""}>${n}</button>`).join("");
}
document.addEventListener("click", e => {
  if (e.target.dataset.tab) { tab = e.target.dataset.tab; render(); }
  if (e.target.id === "go") { state.city = $("pref").value; save(); $("ask").close(); render(); }
  if (e.target.id === "draft") $("note").value = `Dear Hiring Team,\n\nI am a fresher interested in an entry-level role.\nSkills: ${state.skills}\nProject: ${state.project}\n\nRegards,\n[Your name]`;
});
document.addEventListener("change", e => {
  if (e.target.id === "city") { state.city = e.target.value; save(); render(); }
  if (e.target.dataset.firm) { state.status[e.target.dataset.firm] = e.target.value; save(); render(); }
});
document.addEventListener("input", e => {
  if (e.target.id === "skills" || e.target.id === "project") { state[e.target.id] = e.target.value; save(); }
});
render();
if (!state.city) { $("pref").innerHTML = options(CITIES, "All locations"); $("ask").showModal(); }
