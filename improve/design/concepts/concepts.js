// Review-only vanilla UI. Same text and source media in all variants.
const names = { A: 'Engineering Atelier', B: 'Systems in Motion', C: 'Cinematic Dossier' };
const query = new URLSearchParams(location.search);
const variant = Object.hasOwn(names, query.get('variant')) ? query.get('variant') : 'A';
const section = ['home', 'work', 'experience'].includes(query.get('section')) ? query.get('section') : 'work';
const capture = query.get('capture') === '1';
const root = document.querySelector('#prototype-root');
document.body.dataset.variant = variant;
document.body.dataset.section = section;
document.title = `${variant} · ${names[variant]} · ${section} — concept study`;

const go = (nextVariant, nextSection = section) => `?variant=${nextVariant}&section=${nextSection}${capture ? '&capture=1' : ''}`;
const rail = () => `<nav class="study-rail" aria-label="Concept chapter navigation"><a class="rail-brand" href="${go(variant, 'home')}">ss<span>.</span></a><a href="${go(variant, 'work')}" ${section === 'work' ? 'aria-current="page"' : ''}>Work</a><a href="${go(variant, 'experience')}" ${section === 'experience' ? 'aria-current="page"' : ''}>Experience</a><span class="rail-label">Backend & full-stack</span><a href="mailto:sahilsameer.dev18@gmail.com">Contact ↗</a></nav>`;
const kicker = (label, detail) => `<div class="study-kicker"><span>${label}</span><span>${detail}</span></div>`;
const actions = () => `<div class="study-actions"><span class="study-case">Read case study <span aria-hidden="true">↗</span></span><a href="https://prepstack-ss.vercel.app/" target="_blank" rel="noopener noreferrer">Live demo <span aria-hidden="true">↗</span><span class="study-sr"> (opens in new tab)</span></a></div>`;
const supports = () => `<div class="study-supports"><article><span class="support-index">02</span><div><h3>InForge</h3><p>AI-assisted Gmail triage.</p></div><a href="https://inforge-s.vercel.app/" aria-label="InForge live demo (opens in new tab)" target="_blank" rel="noopener noreferrer">↗</a></article><article><span class="support-index">03</span><div><h3>VaultDrive</h3><p>File storage, organization, and recovery.</p></div><a href="https://vaultdrive-s.vercel.app/" aria-label="VaultDrive live demo (opens in new tab)" target="_blank" rel="noopener noreferrer">↗</a></article></div>`;
const projectText = () => `<div class="study-project-copy"><p class="study-eyebrow">01 / INTERVIEW PREPARATION</p><h2>PrepStack</h2><p class="study-benefit">Interview preparation that fits your schedule.</p><p class="study-description">A study-planning platform that brings interview preparation into one place and helps learners organize the time they have.</p>${actions()}</div>`;
const projectImage = () => `<figure class="study-product"><img src="/assets/prepstack.png" width="1434" height="896" alt="Existing PrepStack interface screenshot" fetchpriority="high"><figcaption>PREPSTACK <span>PLANNING · PREVIEW · ROLE ANALYSIS</span></figcaption></figure>`;

function workA() {
  return `<main class="study-work work-a">${kicker('SELECTED WORK', 'FULL-STACK / BACKEND')}<header class="study-work-header"><h1>Selected<br><em>projects.</em></h1><p>Three projects.<br>Different engineering problems.</p></header><div class="study-feature">${projectImage()}${projectText()}</div>${supports()}</main>`;
}
function workB() {
  return `<main class="study-work work-b">${kicker('SELECTED WORK', 'FULL-STACK / BACKEND')}<div class="system-layout"><header class="system-index"><p class="study-eyebrow">PROJECT INDEX</p><h1>Selected<br>projects<span>.</span></h1><p>Three projects.<br>Different engineering problems.</p><ol><li class="is-selected"><span>01</span> PrepStack <b>↗</b></li><li><span>02</span> InForge</li><li><span>03</span> VaultDrive</li></ol><span class="system-caption">PLANNING / EMAIL / STORAGE</span></header><div class="system-main">${projectImage()}${projectText()}<div class="system-foot"><span>Planning logic</span><span>Change previews</span><span>Role analysis</span></div></div></div>${supports()}</main>`;
}
function workC() {
  return `<main class="study-work work-c">${kicker('SELECTED WORK', 'FULL-STACK / BACKEND')}<header class="cinema-header"><p>Three projects.<br>Different engineering problems.</p><h1>Selected <em>projects.</em></h1></header><div class="cinema-feature">${projectText()}${projectImage()}</div>${supports()}</main>`;
}

const role = () => `<div class="study-role"><p class="study-eyebrow">OCTOBER 2026 — PRESENT</p><h2>Full Stack<br>Intern</h2><p class="study-employer">Wazirz SM Pvt. Ltd.</p><p class="study-description">I work on HR web modules using Node.js, Express.js, and MongoDB, supporting employee and admin workflows.</p><a class="study-resume" href="/assets/sameer-resume.pdf" target="_blank" rel="noopener noreferrer">View resume ↗<span class="study-sr"> (opens in new tab)</span></a></div>`;
const contributions = () => `<div class="study-contributions"><article><span>01</span><div><h3>Leave approval rules</h3><p>Worked on checks for overlapping leave requests and paid-leave balances during submission and approval.</p></div></article><article><span>02</span><div><h3>Shared file handling</h3><p>Worked on shared upload validation and access checks for documents and equipment photos across modules.</p></div></article></div>`;
function experienceA() {
  return `<main class="study-experience experience-a">${kicker('EXPERIENCE', 'THE WORK BEHIND THE INTERFACE')}<header class="experience-header"><h1>Building software<br>for <em>everyday workflows.</em></h1></header><div class="experience-layout"><div class="experience-date">OCT 2026<span class="date-rule"></span>PRESENT</div>${role()}${contributions()}</div><footer class="experience-footer"><span>NODE.JS / EXPRESS.JS / MONGODB</span><a href="mailto:sahilsameer.dev18@gmail.com">Let's talk ↗</a></footer></main>`;
}
function experienceB() {
  return `<main class="study-experience experience-b">${kicker('EXPERIENCE', 'THE WORK BEHIND THE INTERFACE')}<header class="experience-header"><span class="system-section">PROFESSIONAL<br>EXPERIENCE</span><h1>Building software<br>for everyday workflows<span>.</span></h1></header><div class="experience-layout">${role()}<div class="system-contribution-heading"><p class="study-eyebrow">CONTRIBUTIONS</p><p>Application logic.<br>Everyday use.</p></div>${contributions()}</div><footer class="experience-footer"><span>NODE.JS / EXPRESS.JS / MONGODB</span><a href="mailto:sahilsameer.dev18@gmail.com">Let's talk ↗</a></footer></main>`;
}
function experienceC() {
  return `<main class="study-experience experience-c">${kicker('EXPERIENCE', 'THE WORK BEHIND THE INTERFACE')}<header class="experience-header"><h1>Building software for<br><em>everyday workflows.</em></h1></header><div class="experience-layout"><figure class="dossier-photo"><img src="/assets/sahil-about.png" width="1086" height="1322" alt="Sahil Sameer Siddique, using the current About portrait"><figcaption>SAHIL SAMEER SIDDIQUE</figcaption></figure>${role()}${contributions()}</div><footer class="experience-footer"><span>NODE.JS / EXPRESS.JS / MONGODB</span><a href="mailto:sahilsameer.dev18@gmail.com">Let's talk ↗</a></footer></main>`;
}

async function render() {
  if (section === 'home') {
    const [hero, dock] = await Promise.all(['reference/hero.html', 'reference/dock.html'].map((file) => fetch(file).then((response) => response.text())));
    root.innerHTML = `${dock}${hero}`;
  } else {
    const views = { work: { A: workA, B: workB, C: workC }, experience: { A: experienceA, B: experienceB, C: experienceC } };
    root.innerHTML = `${rail()}${views[section][variant]()}`;
  }
  if (!capture) {
    const keys = Object.keys(names);
    const position = keys.indexOf(variant);
    const controls = document.createElement('aside');
    controls.className = 'prototype-controls';
    controls.setAttribute('aria-label', 'Review prototype controls');
    controls.innerHTML = `<a href="${go(keys[(position + 2) % 3])}" aria-label="Previous concept">←</a><span><b>${variant} · ${names[variant]}</b><small>REVIEW PROTOTYPE · STATIC STUDY</small></span><a href="${go(keys[(position + 1) % 3])}" aria-label="Next concept">→</a><select aria-label="Chapter to preview"><option value="home">Home reference</option><option value="work">Work</option><option value="experience">Experience</option></select><a href="gallery.html">All frames ↗</a>`;
    document.body.append(controls);
    const select = controls.querySelector('select');
    select.value = section;
    select.addEventListener('change', () => { location.href = go(variant, select.value); });
    document.addEventListener('keydown', (event) => {
      if (event.target.closest('input,textarea,select,[contenteditable]')) return;
      if (event.key === 'ArrowLeft') location.href = go(keys[(position + 2) % 3]);
      if (event.key === 'ArrowRight') location.href = go(keys[(position + 1) % 3]);
    });
  }
  document.documentElement.dataset.conceptReady = 'true';
}
render();
