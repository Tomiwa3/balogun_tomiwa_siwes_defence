// Slide datasets: speaker notes, hardware ports, OS steps, protocols, lookups, BI, and SDLC
const NOTES = [
  'Greet the panel, introduce yourself (SCI23CSC040), host organization, and 6-month window.',
  'Summarize Sam Precise services in Lokoja, client sectors, and IT Support & Data Admin role.',
  'Click 2–3 ports to inspect specs, then walk through the 5-step Windows clean install.',
  'Contrast TCP/IP vs HTTPS/TLS, the 4 Zero Trust pillars, and Firewall/DDoS/IPS layers.',
  'Demo live IF/IFS grading, VLOOKUP FALSE (including #N/A), and mention Alt + N + V Pivots.',
  'Explain repeatable Power Query ETL; toggle Append (vertical) vs Merge (horizontal key join).',
  'Switch Report, Table, and Star Schema Model views; contrast Reports vs Dashboards.',
  'Present the online-presence gap, portal value addition, and 5-phase Agile SDLC sprints.',
  'Review stack and switch Desktop/Tablet/Mobile widths; trigger contact form validation.',
  'Share confidentiality, messy CSV, and CSS overflow challenges tied to concrete skills gained.',
  'Deliver focused recommendations for FULokoja, ITF, and Sam Precise.',
  'Connect CS theory to engineering practice, thank the panel, and invite questions.'
];
const PORTS = [
  ['USB-A', 'Up to 10 Gbps (3.x)', 'Data + 5V Power', 'Keyboards, flash drives, printers, legacy peripherals.'],
  ['USB-C', '10–40 Gbps (Reversible)', 'Data, Video & PD', 'Modern laptops, fast charging, docking hubs, displays.'],
  ['HDMI', '18–48 Gbps (2.0/2.1)', 'Digital A/V Out', 'Projectors, conference displays, monitors with audio.'],
  ['Ethernet RJ-45', '100 Mbps – 10 Gbps', 'Wired LAN (Cat5e/6)', 'Stable office networking, domain logins, low latency.'],
  ['VGA', 'Analog RGB (15-pin)', 'Video Only', 'Legacy lecture-hall projectors and older monitors.'],
  ['3.5mm Audio', 'TRS / TRRS Analog', 'Stereo / Mic', 'Headsets, training-room speakers, external mics.'],
  ['SD Card', 'UHS-I/II Flash', 'Removable Storage', 'Camera transfers, quick backups, media diagnostics.']
];
const WIN_STEPS = [
  ['Backup Data', 'Verify user files, browser profiles, and license keys are safely backed up before wiping.'],
  ['BIOS/UEFI Setup', 'Create bootable USB media, confirm UEFI mode, enable Secure Boot, and check TPM 2.0.'],
  ['Partition NTFS', 'Remove stale partitions cleanly, keep EFI/System space, and format primary drive as NTFS.'],
  ['OS Installation', 'Copy Windows image from boot media, allow restarts, and monitor drive integrity.'],
  ['OOBE & Updates', 'Finish account setup, install chipset/network drivers, run Windows Update, harden basics.']
];
const PROTOS = [
  ['TCP/IP', 'Foundation Suite · Transport/Network', 'Provides reliable packet ordering (TCP), IP addressing, and routing across LANs and the Internet.'],
  ['HTTP/HTTPS + TLS', 'Ports 80 / 443 · Application', 'Serves web pages; HTTPS wraps HTTP in TLS encryption to stop eavesdropping and tampering.'],
  ['FTP', 'Ports 20 / 21 · File Transfer', 'Moves bulk files; prefer SFTP/FTPS in production so credentials stay encrypted.'],
  ['DHCP', 'Ports 67 / 68 · Dynamic Config', 'Automatically leases IP addresses, subnet masks, gateways, and DNS settings to hosts.'],
  ['DNS', 'Port 53 · Name Resolution', 'Translates human-readable domain names into routable IP addresses for fast lookups.']
];
const RECORDS = {
  'SP-101': ['Laptop Tune-Up', 'Systems Support', '₦25,000'],
  'SP-102': ['LAN Setup (8 Nodes)', 'Networking', '₦120,000'],
  'SP-103': ['Excel Analytics Class', 'Training', '₦45,000'],
  'SP-104': ['Power BI Dashboard', 'BI Analytics', '₦95,000'],
  'SP-105': ['Zero Trust Audit', 'Security', '₦150,000']
};
const PBI_VIEWS = {
  report: '<div class="grid-3"><div class="kpi"><span class="meta-k">Revenue</span><strong>₦4.2M</strong></div><div class="kpi"><span class="meta-k">Clients</span><strong>64</strong></div><div class="kpi"><span class="meta-k">Completion</span><strong>94%</strong></div></div><div class="bar-chart"><div class="bar" style="height:45%"><span>May</span></div><div class="bar" style="height:62%"><span>Jun</span></div><div class="bar" style="height:58%"><span>Jul</span></div><div class="bar" style="height:78%"><span>Aug</span></div><div class="bar" style="height:90%"><span>Sep</span></div><div class="bar" style="height:100%"><span>Oct</span></div></div>',
  table: '<table class="mini-table" style="width:100%"><thead><tr><th>Date</th><th>Client</th><th>Service</th><th>Amount</th></tr></thead><tbody><tr><td>2026-09-12</td><td>First Bank Branch</td><td>Network Audit</td><td>₦150,000</td></tr><tr><td>2026-09-19</td><td>Adankolo Pharmacy</td><td>POS Support</td><td>₦35,000</td></tr><tr><td>2026-10-03</td><td>Apex Law Chambers</td><td>BI Report</td><td>₦95,000</td></tr></tbody></table>',
  model: '<div class="star-grid"><div class="schema-box"><strong>DimDate</strong><br>DateKey (1)</div><div class="schema-box fact"><strong>FactSales</strong><br>DateKey (*), ClientID (*)<br>ServiceID (*), Amount</div><div class="schema-box"><strong>DimClient</strong><br>ClientID (1)</div></div><p class="muted mt-sm" style="text-align:center">One-to-many (1 : *) Star Schema keeps DAX measures fast and unambiguous.</p>'
};
const SDLC = [
  ['Requirements', 'Sprint 1: Gathered stakeholder goals, service list, personas, and inquiry form fields.'],
  ['Design', 'Sprint 2: Wireframed responsive layouts, color hierarchy, and clear navigation flow.'],
  ['Implementation', 'Sprint 3: Built modular HTML5, CSS/Tailwind, and React/JS components with Vite.'],
  ['Testing', 'Sprint 4: Verified validation, breakpoints (375px–1920px), and contrast accessibility.'],
  ['Deployment Prep', 'Sprint 5: Bundled production build, verified assets, and prepared handoff guide.']
];

// Core DOM references and state
const slides = Array.from(document.querySelectorAll('.slide'));
const total = slides.length;
const $ = id => document.getElementById(id);
let idx = 0;

// Switch active slide and sync counter, progress bar, nav buttons, notes, and overview
function go(n) {
  idx = Math.max(0, Math.min(total - 1, n));
  slides.forEach((s, i) => s.classList.toggle('active', i === idx));
  const num = String(idx + 1).padStart(2, '0');
  $('slideCounter').textContent = `${num} / ${total}`;
  $('progressFill').style.width = `${((idx + 1) / total) * 100}%`;
  $('slideTitlePill').textContent = slides[idx].dataset.title;
  $('btnPrev').disabled = idx === 0;
  $('btnNext').disabled = idx === total - 1;
  $('notesTitle').textContent = `Speaker Notes · Slide ${num} — ${slides[idx].dataset.title}`;
  $('notesBody').textContent = NOTES[idx]; $('deck').scrollTop = 0;
  document.querySelectorAll('.ov-item').forEach((el, i) => el.classList.toggle('active', i === idx));
}

// Toggle Light/Dark theme, Speaker Notes drawer, and Overview jump modal
function toggleTheme() {
  const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  $('themeLabel').textContent = next === 'light' ? 'Dark' : 'Light';
}
function toggleNotes(force) {
  const open = typeof force === 'boolean' ? force : $('notesDrawer').hidden;
  $('notesDrawer').hidden = !open;
  $('btnNotes').setAttribute('aria-expanded', String(open));
}
function toggleOverview(force) {
  $('overviewModal').hidden = typeof force === 'boolean' ? !force : !$('overviewModal').hidden;
}

// Build reusable switcher tabs/steppers and wire overview tiles
function initSwitcher(id, items, cls, labelFn, renderFn) {
  const box = $(id);
  items.forEach((item, i) => {
    const b = Object.assign(document.createElement('button'), { type: 'button', className: cls + (i ? '' : ' active'), innerHTML: labelFn(item, i) });
    b.onclick = () => { box.querySelectorAll('button').forEach(x => x.classList.remove('active')); b.classList.add('active'); renderFn(item, i); };
    box.appendChild(b);
  });
  renderFn(items[0], 0);
}
slides.forEach((s, i) => {
  const b = Object.assign(document.createElement('button'), { type: 'button', className: 'ov-item', innerHTML: `<span>${String(i + 1).padStart(2, '0')}</span>${s.dataset.title}` });
  b.onclick = () => { go(i); toggleOverview(false); };
  $('overviewGrid').appendChild(b);
});

// Initialize Slides 3, 4, and 8 interactive pills and steppers
initSwitcher('portPills', PORTS, 'pill', p => p[0], p => { $('portDetail').innerHTML = `<div class="detail-meta"><span>${p[1]}</span><span>·</span><span>${p[2]}</span></div><p>${p[3]}</p>`; });
initSwitcher('winStepper', WIN_STEPS, 'step-btn', (s, i) => `<span class="step-num">${i + 1}</span><span>${s[0]}</span>`, (s, i) => { $('winDetail').innerHTML = `<div class="detail-meta"><span>Step ${i + 1} of 5 · ${s[0]}</span></div><p>${s[1]}</p>`; });
initSwitcher('protoPills', PROTOS, 'pill', p => p[0], p => { $('protoDetail').innerHTML = `<div class="detail-meta"><span>${p[1]}</span></div><p>${p[2]}</p>`; });
initSwitcher('sdlcStepper', SDLC, 'step-btn', (s, i) => `<span class="step-num">${i + 1}</span><span>${s[0]}</span>`, (s, i) => { $('sdlcDetail').innerHTML = `<div class="detail-meta"><span>Phase ${i + 1} of 5 · ${s[0]}</span></div><p>${s[1]}</p>`; });

// Slide 5: Live Excel IF/IFS grade calculator and exact-match VLOOKUP simulator
function updateGrade() {
  const v = Math.max(0, Math.min(100, Number($('scoreInput').value) || 0));
  const grade = v >= 70 ? 'A' : v >= 60 ? 'B' : v >= 50 ? 'C' : v >= 45 ? 'D' : 'F';
  $('gradeOut').textContent = grade;
  $('passOut').textContent = v >= 45 ? 'PASS' : 'FAIL';
  $('passOut').className = `status-pill ${v >= 45 ? 'pass' : 'fail'}`;
  $('ifFormula').textContent = `=IFS(${v}>=70,"A", ${v}>=60,"B", ${v}>=50,"C", ${v}>=45,"D", TRUE,"F") -> "${grade}"`;
}
function updateLookup() {
  const id = $('lookupSelect').value.trim().toUpperCase(), r = RECORDS[id];
  $('vlFormula').textContent = `=VLOOKUP("${id}", A2:D6, 3, FALSE)`;
  $('lookupOut').innerHTML = r
    ? `<div class="kpi"><span class="meta-k">Item</span><strong>${r[0]}</strong></div><div class="kpi"><span class="meta-k">Dept</span><strong>${r[1]}</strong></div><div class="kpi"><span class="meta-k">Price</span><strong>${r[2]}</strong></div>`
    : '<span class="status-pill fail">#N/A — Exact match not found</span>';
}
$('scoreInput').addEventListener('input', updateGrade);
$('lookupSelect').addEventListener('input', updateLookup);
updateGrade(); updateLookup();

// Slide 6: Append vs Merge ETL visual diagram toggle
function renderEtl(mode) {
  const app = mode === 'append';
  $('etlDesc').textContent = app ? 'Append stacks rows vertically from tables with matching columns (e.g., May + June logs).' : 'Merge joins tables horizontally using a matching key column (e.g., ID).';
  $('etlDiagram').innerHTML = app
    ? '<table class="mini-table"><tr><th>Month</th><th>Client</th></tr><tr><td>May</td><td>Bank A</td></tr></table><span class="etl-op">+</span><table class="mini-table"><tr><th>Month</th><th>Client</th></tr><tr><td>Jun</td><td>School B</td></tr></table><span class="etl-op">=</span><table class="mini-table"><tr><th>Month</th><th>Client</th></tr><tr><td>May</td><td>Bank A</td></tr><tr><td>Jun</td><td>School B</td></tr></table>'
    : '<table class="mini-table"><tr><th class="key-col">ID</th><th>Client</th></tr><tr><td class="key-col">101</td><td>Bank A</td></tr></table><span class="etl-op">⋈</span><table class="mini-table"><tr><th class="key-col">ID</th><th>Fee</th></tr><tr><td class="key-col">101</td><td>₦95k</td></tr></table><span class="etl-op">=</span><table class="mini-table"><tr><th class="key-col">ID</th><th>Client</th><th>Fee</th></tr><tr><td class="key-col">101</td><td>Bank A</td><td>₦95k</td></tr></table>';
}
function bindGroup(attr, fn) {
  const els = document.querySelectorAll(`[${attr}]`);
  els.forEach(b => b.onclick = () => { els.forEach(x => x.classList.remove('active')); b.classList.add('active'); fn(b.getAttribute(attr)); });
}
bindGroup('data-etl', renderEtl); renderEtl('append');

// Slide 7 Power BI tabs and Slide 9 viewport toggle + contact form validation
bindGroup('data-pbi', v => { $('pbiStage').innerHTML = PBI_VIEWS[v]; }); $('pbiStage').innerHTML = PBI_VIEWS.report;
bindGroup('data-vp', vp => { $('previewFrame').className = `preview-frame vp-${vp}`; });
$('demoForm').addEventListener('submit', e => {
  e.preventDefault();
  const n = $('cfName').value.trim(), em = $('cfEmail').value.trim(), m = $('cfMsg').value.trim(), fb = $('cfFeedback');
  const valid = n && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em) && m.length >= 5;
  fb.className = `form-msg ${valid ? 'ok' : 'err'}`;
  fb.textContent = valid ? `Thanks, ${n}! Inquiry validated and ready to send.` : 'Enter a name, valid email, and message (5+ chars).';
  if (valid) e.target.reset();
});

// Global button handlers and keyboard shortcuts (← → G N T Esc)
$('btnPrev').onclick = () => go(idx - 1); $('btnNext').onclick = () => go(idx + 1);
$('btnStart').onclick = () => go(1); $('btnRestart').onclick = () => go(0);
$('btnOpenGridEnd').onclick = () => toggleOverview(true); $('btnOverview').onclick = () => toggleOverview();
$('btnCloseOverview').onclick = () => toggleOverview(false); $('overviewModal').onclick = e => { if (e.target.id === 'overviewModal') toggleOverview(false); };
$('btnNotes').onclick = () => toggleNotes(); $('btnCloseNotes').onclick = () => toggleNotes(false); $('btnTheme').onclick = toggleTheme;
document.addEventListener('keydown', e => {
  if (/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
  const k = e.key.toLowerCase();
  if (e.key === 'ArrowRight') go(idx + 1); else if (e.key === 'ArrowLeft') go(idx - 1);
  else if (k === 'g') toggleOverview(); else if (k === 'n') toggleNotes(); else if (k === 't') toggleTheme();
  else if (e.key === 'Escape') { toggleOverview(false); toggleNotes(false); }
});
go(0);
