"use strict";
let selectedTemplate = "modern";
let skills    = [];
let expCount  = 0;
let eduCount  = 0;
let projCount = 0;
let certCount = 0;
let langCount = 0;
let achCount  = 0;
let refCount  = 0;

const $  = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

document.addEventListener("DOMContentLoaded", () => {
  bindNav();
  bindTemplates();
  bindAddButtons();
  bindSkills();
  bindPrint();
  bindClear();
  bindSummaryCounter();
  bindProgress();
  loadDemo();
});


function bindNav() {
  $$(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      $$(".nav-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const sec = btn.dataset.section;
      $("editorPanel").style.display  = sec === "editor"  ? "" : "none";
      $("previewPanel").style.display = sec === "preview" ? "" : "none";
      if (sec === "preview") generateResume();
    });
  });
}


function bindTemplates() {
  $$(".template-thumb").forEach(t => {
    t.addEventListener("click", () => {
      $$(".template-thumb").forEach(x => x.classList.remove("active"));
      t.classList.add("active");
      selectedTemplate = t.dataset.template;
      toast(`Template switched to "${t.dataset.template}"`);
    });
  });
}

 
function bindAddButtons() {
  $("addExp").addEventListener("click", addExp);
  $("addEdu").addEventListener("click", addEdu);
  $("addProject").addEventListener("click", addProject);
  $("addCert").addEventListener("click", addCert);
  $("addLang").addEventListener("click", addLang);
  $("addAchievement").addEventListener("click", addAchievement);
  $("addRef").addEventListener("click", addRef);
  $("generateBtn").addEventListener("click", () => {
    generateResume();
    toast("Resume generated! 🎉");
    // Switch to preview on mobile
    if (window.innerWidth < 1024) switchToPreview();
  });
}

function switchToPreview() {
  $$(".nav-btn").forEach(b => b.classList.remove("active"));
  $$(".nav-btn")[1].classList.add("active");
  $("editorPanel").style.display  = "none";
  $("previewPanel").style.display = "";
}


function addExp() {
  expCount++;
  const id = `exp_${expCount}`;
  const div = document.createElement("div");
  div.className = "repeat-item"; div.id = id;
  div.innerHTML = `
    <button class="item-delete" onclick="removeItem('${id}')"><i class="fas fa-times"></i></button>
    <div class="form-grid">
      <div class="form-group"><label>Job Title *</label><input type="text" id="${id}_role" placeholder="Software Engineer"/></div>
      <div class="form-group"><label>Company *</label><input type="text" id="${id}_company" placeholder="Acme Corp"/></div>
      <div class="form-group"><label>Start Date</label><input type="text" id="${id}_start" placeholder="Jan 2022"/></div>
      <div class="form-group"><label>End Date</label><input type="text" id="${id}_end" placeholder="Present"/></div>
      <div class="form-group"><label>Location</label><input type="text" id="${id}_loc" placeholder="New Delhi, India"/></div>
      <div class="form-group"></div>
      <div class="form-group full"><label>Key Responsibilities / Achievements</label>
        <textarea id="${id}_desc" rows="3" placeholder="• Led development of X, resulting in 30% improvement in Y&#10;• Collaborated with cross-functional teams to deliver Z on time"></textarea>
      </div>
    </div>`;
  $("expList").appendChild(div);
  updateProgress();
}

function addEdu() {
  eduCount++;
  const id = `edu_${eduCount}`;
  const div = document.createElement("div");
  div.className = "repeat-item"; div.id = id;
  div.innerHTML = `
    <button class="item-delete" onclick="removeItem('${id}')"><i class="fas fa-times"></i></button>
    <div class="form-grid">
      <div class="form-group"><label>Degree / Qualification *</label><input type="text" id="${id}_degree" placeholder="B.Tech Computer Science"/></div>
      <div class="form-group"><label>Institution *</label><input type="text" id="${id}_school" placeholder="IIT Delhi"/></div>
      <div class="form-group"><label>Year</label><input type="text" id="${id}_year" placeholder="2018 – 2022"/></div>
      <div class="form-group"><label>GPA / Grade</label><input type="text" id="${id}_grade" placeholder="8.5 / 10"/></div>
      <div class="form-group full"><label>Relevant Coursework / Activities</label><input type="text" id="${id}_extra" placeholder="Data Structures, Machine Learning, Club President"/></div>
    </div>`;
  $("eduList").appendChild(div);
  updateProgress();
}

function addProject() {
  projCount++;
  const id = `proj_${projCount}`;
  const div = document.createElement("div");
  div.className = "repeat-item"; div.id = id;
  div.innerHTML = `
    <button class="item-delete" onclick="removeItem('${id}')"><i class="fas fa-times"></i></button>
    <div class="form-grid">
      <div class="form-group"><label>Project Name *</label><input type="text" id="${id}_name" placeholder="E-Commerce Platform"/></div>
      <div class="form-group"><label>Tech Stack</label><input type="text" id="${id}_tech" placeholder="React, Node.js, MongoDB"/></div>
      <div class="form-group"><label>Project URL</label><input type="url" id="${id}_url" placeholder="https://github.com/..."/></div>
      <div class="form-group"><label>Duration</label><input type="text" id="${id}_duration" placeholder="3 months"/></div>
      <div class="form-group full"><label>Description</label><textarea id="${id}_desc" rows="2" placeholder="Brief description of what the project does and your contributions..."></textarea></div>
    </div>`;
  $("projectList").appendChild(div);
  updateProgress();
}

function addCert() {
  certCount++;
  const id = `cert_${certCount}`;
  const div = document.createElement("div");
  div.className = "repeat-item"; div.id = id;
  div.innerHTML = `
    <button class="item-delete" onclick="removeItem('${id}')"><i class="fas fa-times"></i></button>
    <div class="form-grid">
      <div class="form-group"><label>Certificate Name *</label><input type="text" id="${id}_name" placeholder="AWS Solutions Architect"/></div>
      <div class="form-group"><label>Issuing Organisation</label><input type="text" id="${id}_org" placeholder="Amazon Web Services"/></div>
      <div class="form-group"><label>Date Issued</label><input type="text" id="${id}_date" placeholder="March 2024"/></div>
      <div class="form-group"><label>Credential ID</label><input type="text" id="${id}_id" placeholder="ABC-12345"/></div>
    </div>`;
  $("certList").appendChild(div);
  updateProgress();
}

function addLang() {
  langCount++;
  const id = `lang_${langCount}`;
  const div = document.createElement("div");
  div.className = "repeat-item"; div.id = id;
  div.innerHTML = `
    <button class="item-delete" onclick="removeItem('${id}')"><i class="fas fa-times"></i></button>
    <div class="form-grid">
      <div class="form-group"><label>Language *</label><input type="text" id="${id}_name" placeholder="Hindi"/></div>
      <div class="form-group"><label>Proficiency</label>
        <select id="${id}_level">
          <option>Native</option><option>Fluent</option><option>Professional</option>
          <option>Intermediate</option><option>Basic</option>
        </select>
      </div>
    </div>`;
  $("langList").appendChild(div);
  updateProgress();
}

function addAchievement() {
  achCount++;
  const id = `ach_${achCount}`;
  const div = document.createElement("div");
  div.className = "repeat-item"; div.id = id;
  div.innerHTML = `
    <button class="item-delete" onclick="removeItem('${id}')"><i class="fas fa-times"></i></button>
    <div class="form-group full">
      <label>Achievement / Award / Honor</label>
      <textarea id="${id}_text" rows="2" placeholder="Won National Hackathon 2023 — 1st place out of 500+ teams..."></textarea>
    </div>`;
  $("achievementList").appendChild(div);
  updateProgress();
}

function addRef() {
  refCount++;
  const id = `ref_${refCount}`;
  const div = document.createElement("div");
  div.className = "repeat-item"; div.id = id;
  div.innerHTML = `
    <button class="item-delete" onclick="removeItem('${id}')"><i class="fas fa-times"></i></button>
    <div class="form-grid">
      <div class="form-group"><label>Name *</label><input type="text" id="${id}_name" placeholder="Dr. Priya Sharma"/></div>
      <div class="form-group"><label>Job Title</label><input type="text" id="${id}_role" placeholder="Head of Engineering"/></div>
      <div class="form-group"><label>Company</label><input type="text" id="${id}_company" placeholder="Tech Solutions Ltd."/></div>
      <div class="form-group"><label>Relationship</label><input type="text" id="${id}_rel" placeholder="Direct Manager"/></div>
      <div class="form-group"><label>Email</label><input type="email" id="${id}_email" placeholder="priya@company.com"/></div>
      <div class="form-group"><label>Phone</label><input type="tel" id="${id}_phone" placeholder="+91 98765 43210"/></div>
    </div>`;
  $("refList").appendChild(div);
  updateProgress();
}

function removeItem(id) {
  const el = $(id);
  if (el) { el.style.opacity = "0"; el.style.transform = "scale(.95)"; el.style.transition = "all .25s"; setTimeout(() => el.remove(), 250); }
  setTimeout(updateProgress, 300);
}


function bindSkills() {
  $("addSkill").addEventListener("click", addSkillTag);
  $("skillInput").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); addSkillTag(); } });
}

function addSkillTag() {
  const input = $("skillInput"); const lvlSel = $("skillLevel");
  const name = input.value.trim();
  if (!name) return;
  const lvlVal = parseInt(lvlSel.value);
  const lvlLabel = lvlSel.options[lvlSel.selectedIndex].text;
  skills.push({ name, level: lvlVal, label: lvlLabel });
  renderSkillTags();
  input.value = "";
  input.focus();
  updateProgress();
}

function renderSkillTags() {
  const list = $("skillsList");
  list.innerHTML = skills.map((s, i) => `
    <div class="skill-tag">
      <span>${s.name}</span>
      <span class="lvl">${s.label}</span>
      <i class="fas fa-times del-skill" onclick="removeSkill(${i})"></i>
    </div>`).join("");
}

function removeSkill(i) {
  skills.splice(i, 1);
  renderSkillTags();
  updateProgress();
}


function bindProgress() {
  document.querySelectorAll("input, textarea, select").forEach(el => {
    el.addEventListener("input", updateProgress);
  });
}

function updateProgress() {
  const fields = ["fullName","jobTitle","email","summary","phone","location"];
  let filled = fields.filter(f => { const el = $(f); return el && el.value.trim(); }).length;
  filled += Math.min(skills.length, 3);
  filled += $$(".repeat-item").length > 0 ? 2 : 0;
  const pct = Math.min(Math.round((filled / 11) * 100), 100);
  $("progressBar").style.width = pct + "%";
  $("progressLabel").textContent = pct + "% Complete";
}

function bindSummaryCounter() {
  $("summary").addEventListener("input", function() {
    const l = this.value.length;
    $("summaryCount").textContent = `${l} / 400`;
    if (l > 400) this.value = this.value.slice(0, 400);
  });
}


function bindPrint() {
  [$("printBtn"), $("printBtn2")].forEach(btn => {
    if (btn) btn.addEventListener("click", () => { generateResume(); setTimeout(window.print, 300); });
  });
}


function bindClear() {
  $("clearBtn").addEventListener("click", () => {
    if (!confirm("Clear all data? This cannot be undone.")) return;
    $$("input, textarea").forEach(el => el.value = "");
    $$(".repeat-item").forEach(el => el.remove());
    skills = [];
    $("skillsList").innerHTML = "";
    $("resumeOutput").style.display = "none";
    $("resumePlaceholder").style.display = "";
    updateProgress();
    toast("Cleared!");
  });
}


function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2500);
}


function val(id) { const el = $(id); return el ? el.value.trim() : ""; }

function collectExp() {
  return Array.from($$('[id^="exp_"]')).filter(el => el.classList.contains("repeat-item")).map(el => {
    const id = el.id;
    return { role: val(`${id}_role`), company: val(`${id}_company`), start: val(`${id}_start`), end: val(`${id}_end`), loc: val(`${id}_loc`), desc: val(`${id}_desc`) };
  }).filter(e => e.role || e.company);
}

function collectEdu() {
  return Array.from($$('[id^="edu_"]')).filter(el => el.classList.contains("repeat-item")).map(el => {
    const id = el.id;
    return { degree: val(`${id}_degree`), school: val(`${id}_school`), year: val(`${id}_year`), grade: val(`${id}_grade`), extra: val(`${id}_extra`) };
  }).filter(e => e.degree || e.school);
}

function collectProjects() {
  return Array.from($$('[id^="proj_"]')).filter(el => el.classList.contains("repeat-item")).map(el => {
    const id = el.id;
    return { name: val(`${id}_name`), tech: val(`${id}_tech`), url: val(`${id}_url`), duration: val(`${id}_duration`), desc: val(`${id}_desc`) };
  }).filter(p => p.name);
}

function collectCerts() {
  return Array.from($$('[id^="cert_"]')).filter(el => el.classList.contains("repeat-item")).map(el => {
    const id = el.id;
    return { name: val(`${id}_name`), org: val(`${id}_org`), date: val(`${id}_date`), credId: val(`${id}_id`) };
  }).filter(c => c.name);
}

function collectLangs() {
  return Array.from($$('[id^="lang_"]')).filter(el => el.classList.contains("repeat-item")).map(el => {
    const id = el.id;
    return { name: val(`${id}_name`), level: val(`${id}_level`) || "Fluent" };
  }).filter(l => l.name);
}

function collectAchievements() {
  return Array.from($$('[id^="ach_"]')).filter(el => el.classList.contains("repeat-item")).map(el => {
    const id = el.id;
    return { text: val(`${id}_text`) };
  }).filter(a => a.text);
}

function collectRefs() {
  return Array.from($$('[id^="ref_"]')).filter(el => el.classList.contains("repeat-item")).map(el => {
    const id = el.id;
    return { name: val(`${id}_name`), role: val(`${id}_role`), company: val(`${id}_company`), rel: val(`${id}_rel`), email: val(`${id}_email`), phone: val(`${id}_phone`) };
  }).filter(r => r.name);
}


function generateResume() {
  const data = {
    name:     val("fullName"),
    title:    val("jobTitle"),
    email:    val("email"),
    phone:    val("phone"),
    location: val("location"),
    website:  val("website"),
    linkedin: val("linkedin"),
    github:   val("github"),
    summary:  val("summary"),
    skills,
    exp:          collectExp(),
    edu:          collectEdu(),
    projects:     collectProjects(),
    certs:        collectCerts(),
    langs:        collectLangs(),
    achievements: collectAchievements(),
    refs:         collectRefs(),
  };

  if (!data.name) { toast("⚠️ Please enter your name first!"); return; }

  const tpl = selectedTemplate;
  let html = "";

  if (tpl === "modern")  html = buildModern(data);
  if (tpl === "classic") html = buildClassic(data);
  if (tpl === "bold")    html = buildBold(data);
  if (tpl === "minimal") html = buildMinimal(data);

  const out = $("resumeOutput");
  out.className = `tpl-${tpl}`;
  out.innerHTML = html;
  out.style.display = "";
  $("resumePlaceholder").style.display = "none";
}

// ── Shared builders ────────────────────────────────────────────
function contactItem(icon, text) {
  if (!text) return "";
  return `<div class="r-contact-item"><i class="${icon}"></i><span>${text}</span></div>`;
}

function buildBullets(descText) {
  if (!descText) return "";
  const lines = descText.split("\n").map(l => l.replace(/^[•\-▸■·]+\s*/, "").trim()).filter(Boolean);
  if (!lines.length) return "";
  return `<ul class="exp-bullets">${lines.map(l => `<li>${l}</li>`).join("")}</ul>`;
}

// ── MODERN template ────────────────────────────────────────────
function buildModern(d) {
  const sidebar = `
    ${d.summary ? `<div class="r-section"><div class="r-section-title">About</div><p class="r-summary">${d.summary}</p></div>` : ""}
    ${d.skills.length ? `<div class="r-section"><div class="r-section-title">Skills</div>${d.skills.map(s => `
      <div class="skill-bar-item">
        <div class="skill-bar-label"><span>${s.name}</span><span>${s.label}</span></div>
        <div class="skill-bar-track"><div class="skill-bar-fill" style="width:${s.level}%"></div></div>
      </div>`).join("")}</div>` : ""}
    ${d.edu.length ? `<div class="r-section"><div class="r-section-title">Education</div>${d.edu.map(e => `
      <div class="edu-item">
        <div class="edu-degree">${e.degree}</div>
        <div class="edu-school">${e.school}</div>
        <div class="edu-year">${e.year}</div>
        ${e.grade ? `<div class="edu-grade">GPA: ${e.grade}</div>` : ""}
        ${e.extra ? `<div style="font-size:.75rem;color:#64748b;margin-top:.2rem">${e.extra}</div>` : ""}
      </div>`).join("")}</div>` : ""}
    ${d.langs.length ? `<div class="r-section"><div class="r-section-title">Languages</div>${d.langs.map(l => `
      <div class="lang-item"><span class="lang-name">${l.name}</span><span class="lang-level">${l.level}</span></div>`).join("")}</div>` : ""}
    ${d.certs.length ? `<div class="r-section"><div class="r-section-title">Certifications</div>${d.certs.map(c => `
      <div class="cert-item"><div class="cert-dot"></div><div><div class="cert-name">${c.name}</div><div class="cert-org">${c.org}${c.date ? " · " + c.date : ""}</div></div></div>`).join("")}</div>` : ""}
  `;

  const main = `
    ${d.exp.length ? `<div class="r-section"><div class="r-section-title">Experience</div>${d.exp.map(e => `
      <div class="exp-item">
        <div class="exp-header">
          <div><div class="exp-role">${e.role}</div><div class="exp-company">${e.company}</div></div>
          <div class="exp-dates">${[e.start, e.end].filter(Boolean).join(" – ")}</div>
        </div>
        ${e.loc ? `<div class="exp-loc"><i class="fas fa-map-marker-alt"></i> ${e.loc}</div>` : ""}
        ${buildBullets(e.desc)}
      </div>`).join("")}</div>` : ""}
    ${d.projects.length ? `<div class="r-section"><div class="r-section-title">Projects</div>${d.projects.map(p => `
      <div class="proj-item">
        <div class="proj-name">${p.name}${p.url ? ` <a href="${p.url}" style="font-size:.72rem;color:#06b6d4;text-decoration:none" target="_blank"><i class="fas fa-external-link-alt"></i></a>` : ""}</div>
        ${p.tech ? `<div class="proj-tech">${p.tech}${p.duration ? " · " + p.duration : ""}</div>` : ""}
        ${p.desc ? `<div class="proj-desc">${p.desc}</div>` : ""}
      </div>`).join("")}</div>` : ""}
    ${d.achievements.length ? `<div class="r-section"><div class="r-section-title">Achievements</div>${d.achievements.map(a => `
      <div class="ach-item"><i class="fas fa-trophy ach-icon"></i><div class="ach-text">${a.text}</div></div>`).join("")}</div>` : ""}
    ${d.refs.length ? `<div class="r-section"><div class="r-section-title">References</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:.6rem">${d.refs.map(r => `
      <div class="ref-item">
        <div class="ref-name">${r.name}</div>
        ${r.role ? `<div class="ref-role">${r.role}${r.company ? " · " + r.company : ""}</div>` : ""}
        ${r.rel ? `<div class="ref-rel">${r.rel}</div>` : ""}
        ${r.email ? `<div class="ref-contact"><i class="fas fa-envelope" style="font-size:.7rem"></i> ${r.email}</div>` : ""}
        ${r.phone ? `<div class="ref-contact"><i class="fas fa-phone" style="font-size:.7rem"></i> ${r.phone}</div>` : ""}
      </div>`).join("")}</div></div>` : ""}
  `;

  return `
    <div class="resume-header">
      <div class="r-name">${d.name}</div>
      ${d.title ? `<div class="r-title">${d.title}</div>` : ""}
      <div class="r-contacts">
        ${contactItem("fas fa-envelope", d.email)}
        ${contactItem("fas fa-phone", d.phone)}
        ${contactItem("fas fa-map-marker-alt", d.location)}
        ${contactItem("fas fa-globe", d.website)}
        ${contactItem("fab fa-linkedin", d.linkedin)}
        ${contactItem("fab fa-github", d.github)}
      </div>
    </div>
    <div class="resume-body">
      <div class="resume-sidebar">${sidebar}</div>
      <div class="resume-main">${main}</div>
    </div>`;
}

// ── CLASSIC template ───────────────────────────────────────────
function buildClassic(d) {
  return `
    <div class="resume-header">
      <div class="r-name">${d.name}</div>
      ${d.title ? `<div class="r-title">${d.title}</div>` : ""}
      <div class="r-contacts">
        ${contactItem("fas fa-envelope", d.email)}
        ${contactItem("fas fa-phone", d.phone)}
        ${contactItem("fas fa-map-marker-alt", d.location)}
        ${contactItem("fas fa-globe", d.website)}
        ${contactItem("fab fa-linkedin", d.linkedin)}
        ${contactItem("fab fa-github", d.github)}
      </div>
    </div>
    <div class="resume-body">
      ${d.summary ? `<div class="r-section"><div class="r-section-title">Professional Summary</div><p class="r-summary">${d.summary}</p></div>` : ""}
      ${d.exp.length ? `<div class="r-section"><div class="r-section-title">Work Experience</div>${d.exp.map(e => `
        <div class="exp-item" style="margin-bottom:1rem">
          <div class="exp-header"><div><span class="exp-role">${e.role}</span> — <span class="exp-company">${e.company}</span>${e.loc ? `, <span class="exp-loc">${e.loc}</span>` : ""}</div><span class="exp-dates">${[e.start,e.end].filter(Boolean).join(" – ")}</span></div>
          ${buildBullets(e.desc)}
        </div>`).join("")}</div>` : ""}
      ${d.edu.length ? `<div class="r-section"><div class="r-section-title">Education</div>${d.edu.map(e => `
        <div class="edu-item"><span class="edu-degree">${e.degree}</span> — <span class="edu-school">${e.school}</span><span class="edu-year" style="float:right">${e.year}</span>${e.grade ? ` <em style="font-size:.75rem;color:#059669">GPA: ${e.grade}</em>` : ""}${e.extra ? `<div style="font-size:.75rem;color:#6b7280">${e.extra}</div>` : ""}</div>`).join("")}</div>` : ""}
      ${d.skills.length ? `<div class="r-section"><div class="r-section-title">Skills</div><div>${d.skills.map(s => `<span class="skill-tag-r">${s.name}</span>`).join("")}</div></div>` : ""}
      ${d.projects.length ? `<div class="r-section"><div class="r-section-title">Projects</div>${d.projects.map(p => `
        <div class="proj-item"><span class="proj-name">${p.name}</span>${p.tech ? ` <span class="proj-tech">· ${p.tech}</span>` : ""}${p.desc ? `<div class="proj-desc">${p.desc}</div>` : ""}</div>`).join("")}</div>` : ""}
      ${d.certs.length ? `<div class="r-section"><div class="r-section-title">Certifications</div>${d.certs.map(c => `
        <div style="margin-bottom:.5rem"><span class="cert-name">${c.name}</span> <span class="cert-org">— ${c.org}${c.date ? ", " + c.date : ""}</span></div>`).join("")}</div>` : ""}
      ${d.langs.length ? `<div class="r-section"><div class="r-section-title">Languages</div><div>${d.langs.map(l => `<span class="skill-tag-r">${l.name} (${l.level})</span>`).join("")}</div></div>` : ""}
      ${d.achievements.length ? `<div class="r-section"><div class="r-section-title">Achievements</div>${d.achievements.map(a => `<div class="ach-item"><i class="fas fa-star ach-icon"></i><span class="ach-text">${a.text}</span></div>`).join("")}</div>` : ""}
      ${d.refs.length ? `<div class="r-section"><div class="r-section-title">References</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:.8rem">${d.refs.map(r => `
        <div><div class="ref-name">${r.name}</div><div class="ref-role">${r.role}${r.company ? " · " + r.company : ""}</div>${r.email ? `<div class="ref-contact" style="font-size:.75rem;color:#64748b">${r.email}</div>` : ""}${r.phone ? `<div class="ref-contact" style="font-size:.75rem;color:#64748b">${r.phone}</div>` : ""}</div>`).join("")}</div></div>` : ""}
    </div>`;
}


function buildBold(d) {
  const sidebar = `
    ${d.skills.length ? `<div class="r-section"><div class="r-section-title">Skills</div>${d.skills.map(s => `
      <div class="skill-bar-item">
        <div class="skill-bar-label">${s.name}</div>
        <div class="skill-bar-track"><div class="skill-bar-fill" style="width:${s.level}%"></div></div>
      </div>`).join("")}</div>` : ""}
    ${d.edu.length ? `<div class="r-section"><div class="r-section-title">Education</div>${d.edu.map(e => `
      <div class="edu-item">
        <div class="edu-degree">${e.degree}</div>
        <div class="edu-school">${e.school}</div>
        <div class="edu-year">${e.year}</div>
        ${e.grade ? `<div style="font-size:.73rem;color:#6ee7b7">GPA: ${e.grade}</div>` : ""}
      </div>`).join("")}</div>` : ""}
    ${d.langs.length ? `<div class="r-section"><div class="r-section-title">Languages</div>${d.langs.map(l => `
      <div class="lang-item"><span class="lang-name">${l.name}</span><span class="lang-level">${l.level}</span></div>`).join("")}</div>` : ""}
    ${d.certs.length ? `<div class="r-section"><div class="r-section-title">Certifications</div>${d.certs.map(c => `
      <div style="margin-bottom:.55rem"><div class="cert-name">${c.name}</div><div class="cert-org">${c.org}${c.date ? " · " + c.date : ""}</div></div>`).join("")}</div>` : ""}
  `;

  const main = `
    ${d.summary ? `<div class="r-section"><div class="r-section-title">Profile</div><p class="r-summary">${d.summary}</p></div>` : ""}
    ${d.exp.length ? `<div class="r-section"><div class="r-section-title">Experience</div>${d.exp.map(e => `
      <div class="exp-item" style="margin-bottom:1.1rem">
        <div class="exp-header"><div><div class="exp-role">${e.role}</div><div class="exp-company">${e.company}${e.loc ? " · " + e.loc : ""}</div></div><div class="exp-dates">${[e.start,e.end].filter(Boolean).join(" – ")}</div></div>
        ${buildBullets(e.desc)}
      </div>`).join("")}</div>` : ""}
    ${d.projects.length ? `<div class="r-section"><div class="r-section-title">Projects</div>${d.projects.map(p => `
      <div class="proj-item"><div class="proj-name">${p.name}</div>${p.tech ? `<div class="proj-tech">${p.tech}</div>` : ""}${p.desc ? `<div class="proj-desc">${p.desc}</div>` : ""}</div>`).join("")}</div>` : ""}
    ${d.achievements.length ? `<div class="r-section"><div class="r-section-title">Achievements</div>${d.achievements.map(a => `<div class="ach-item"><i class="fas fa-trophy ach-icon"></i><div class="ach-text">${a.text}</div></div>`).join("")}</div>` : ""}
    ${d.refs.length ? `<div class="r-section"><div class="r-section-title">References</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:.6rem">${d.refs.map(r => `
      <div class="ref-item"><div class="ref-name">${r.name}</div><div class="ref-role">${r.role}${r.company ? " · " + r.company : ""}</div>${r.email ? `<div class="ref-contact" style="font-size:.74rem;color:#9ca3af">${r.email}</div>` : ""}</div>`).join("")}</div></div>` : ""}
  `;

  return `
    <div class="resume-header">
      <div class="r-name">${d.name}</div>
      ${d.title ? `<div class="r-title">${d.title}</div>` : ""}
      <div class="r-contacts">
        ${contactItem("fas fa-envelope", d.email)}
        ${contactItem("fas fa-phone", d.phone)}
        ${contactItem("fas fa-map-marker-alt", d.location)}
        ${contactItem("fas fa-globe", d.website)}
        ${contactItem("fab fa-linkedin", d.linkedin)}
        ${contactItem("fab fa-github", d.github)}
      </div>
    </div>
    <div class="resume-body">
      <div class="resume-sidebar">${sidebar}</div>
      <div class="resume-main">${main}</div>
    </div>`;
}


function buildMinimal(d) {
  const left = `
    ${d.summary ? `<div class="r-section"><div class="r-section-title">Summary</div><p class="r-summary">${d.summary}</p></div>` : ""}
    ${d.edu.length ? `<div class="r-section"><div class="r-section-title">Education</div>${d.edu.map(e => `
      <div class="edu-item">
        <div class="edu-degree">${e.degree}</div>
        <div class="edu-school">${e.school}</div>
        <div class="edu-year">${e.year}</div>
        ${e.grade ? `<div style="font-size:.72rem;color:#059669">GPA: ${e.grade}</div>` : ""}
      </div>`).join("")}</div>` : ""}
    ${d.skills.length ? `<div class="r-section"><div class="r-section-title">Skills</div><div>${d.skills.map(s => `<span class="skill-tag-r">${s.name}</span>`).join("")}</div></div>` : ""}
    ${d.langs.length ? `<div class="r-section"><div class="r-section-title">Languages</div>${d.langs.map(l => `<div class="lang-item"><span class="lang-name">${l.name}</span><span class="lang-level">${l.level}</span></div>`).join("")}</div>` : ""}
    ${d.certs.length ? `<div class="r-section"><div class="r-section-title">Certifications</div>${d.certs.map(c => `<div style="margin-bottom:.55rem"><div class="cert-name">${c.name}</div><div class="cert-org">${c.org}${c.date ? " · " + c.date : ""}</div></div>`).join("")}</div>` : ""}
  `;
  const right = `
    ${d.exp.length ? `<div class="r-section"><div class="r-section-title">Experience</div>${d.exp.map(e => `
      <div style="margin-bottom:1rem">
        <div class="exp-header"><div><span class="exp-role">${e.role}</span> · <span class="exp-company">${e.company}</span></div><span class="exp-dates">${[e.start,e.end].filter(Boolean).join(" – ")}</span></div>
        ${e.loc ? `<div style="font-size:.75rem;color:#9ca3af;margin-bottom:.2rem">${e.loc}</div>` : ""}
        ${buildBullets(e.desc)}
      </div>`).join("")}</div>` : ""}
    ${d.projects.length ? `<div class="r-section"><div class="r-section-title">Projects</div>${d.projects.map(p => `
      <div class="proj-item"><div class="proj-name">${p.name}</div>${p.tech ? `<div class="proj-tech">${p.tech}</div>` : ""}${p.desc ? `<div class="proj-desc">${p.desc}</div>` : ""}</div>`).join("")}</div>` : ""}
    ${d.achievements.length ? `<div class="r-section"><div class="r-section-title">Achievements</div>${d.achievements.map(a => `<div class="ach-item"><i class="fas fa-star ach-icon"></i><div class="ach-text">${a.text}</div></div>`).join("")}</div>` : ""}
    ${d.refs.length ? `<div class="r-section"><div class="r-section-title">References</div>${d.refs.map(r => `
      <div class="ref-item" style="margin-bottom:.7rem"><div class="ref-name">${r.name}</div><div class="ref-role">${r.role}${r.company ? " · " + r.company : ""}</div>${r.rel ? `<div class="ref-rel" style="font-style:italic;font-size:.73rem;color:#9ca3af">${r.rel}</div>` : ""}${r.email ? `<div class="ref-contact" style="font-size:.74rem;color:#9ca3af">${r.email}</div>` : ""}</div>`).join("")}</div>` : ""}
  `;
  return `
    <div class="resume-header">
      <div class="r-name">${d.name}</div>
      ${d.title ? `<div class="r-title">${d.title}</div>` : ""}
      <div class="r-contacts">
        ${contactItem("fas fa-envelope", d.email)}
        ${contactItem("fas fa-phone", d.phone)}
        ${contactItem("fas fa-map-marker-alt", d.location)}
        ${contactItem("fas fa-globe", d.website)}
        ${contactItem("fab fa-linkedin", d.linkedin)}
        ${contactItem("fab fa-github", d.github)}
      </div>
    </div>
    <div class="resume-body">
      <div>${left}</div>
      <div>${right}</div>
    </div>`;
}

