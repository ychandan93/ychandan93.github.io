const screen = document.getElementById('screen');
const form = document.getElementById('line');
const input = document.getElementById('cmd');
const history = [];
let historyIndex = -1;

const projects = [
  ['01', 'Amozit', 'Multi-service booking platform with customer and service-provider apps, company and super-admin portals, and ecommerce booking.', 'Laravel · APIs · Payments'],
  ['02', 'Wedzy', 'Wedding services platform and backend workflows.', 'PHP · Laravel · MySQL'],
  ['03', 'Traders Circuit', 'Trading platform integrations including payments, OTP and market data APIs.', 'Razorpay · Kaleyra · Upstox'],
  ['04', 'Reforma Directa', 'Web application development and backend features.', 'PHP · Laravel'],
  ['05', 'Harita Insurance', 'Insurance application development and integrations.', 'PHP · APIs'],
  ['06', 'Vivansu', 'Backend development and application enhancements.', 'Laravel · MySQL'],
  ['07', 'TVS CRM Lead Management', 'CRM lead-management workflows.', 'PHP · Laravel'],
  ['08', 'Seezun Ecommerce', 'Ecommerce features and product workflows.', 'PHP · MySQL']
];

const commands = {
  help() {
    return `<h2>help</h2><p>Available commands</p><div class="list">
      ${cmd('about', 'who I am')}
      ${cmd('skills', 'backend toolkit')}
      ${cmd('projects', 'selected work')}
      ${cmd('experience', 'where I have worked')}
      ${cmd('collab', 'people I build with')}
      ${cmd('contact', 'email and profiles')}
      ${cmd('whoami', 'short system card')}
      ${cmd('clear', 'clear the screen')}</div>`;
  },
  about() {
    return `<h2>about</h2>
      <p>I'm a Mumbai-based PHP Laravel Developer with 4 years of IT experience. I work across backend development, database-driven applications, REST API design and third-party integrations.</p>
      <p>I enjoy understanding how a business works and translating that into maintainable features — from booking and management workflows to payment integrations and admin portals.</p>
      <p><a href="https://github.com/ychandan93" target="_blank" rel="noopener noreferrer">GitHub profile ↗</a></p>`;
  },
  skills() {
    const rows = [
      ['Backend', 'PHP · Laravel 8–12 · REST APIs · JWT'],
      ['Database', 'MySQL · PostgreSQL · SQLyog'],
      ['Frontend', 'JavaScript · jQuery · AJAX · Bootstrap · HTML · CSS'],
      ['Integrations', 'Stripe · Razorpay · OTP/SMS · Web APIs'],
      ['Development', 'Git · Debugging · API testing · Secure workflows'],
      ['Platforms', 'React · Flutter ecosystems · Admin portals']
    ];
    return `<h2>skills</h2><table>${rows.map(([k, v]) => `<tr><td>${k}</td><td class="v">${v}</td></tr>`).join('')}</table>`;
  },
  projects() {
    return `<h2>projects</h2><div class="list">${projects.map(([n, name, text, tags]) =>
      `<div class="item"><small>${n}</small><div><b>${name}</b></div><p>${text}</p><small>${tags}</small></div>`).join('')}</div>`;
  },
  experience() {
    return `<h2>experience</h2>
      <div class="item"><b>Senior Laravel Developer</b>
      <p>Website Developers India Pvt. Ltd. (WDIPL)</p>
      <p>Backend development, API integrations, database-driven features, debugging and delivery of production application workflows.</p>
      <small>PHP · Laravel</small></div>`;
  },
  collab() {
    return `<h2>collab</h2><p>Backend work lands better when it is reviewed with another engineer and checked by QA.</p>
      <div class="list">
        <div class="item"><b>Abhishek Goud</b><p>Senior Laravel Developer · Backend Engineer. Backend architecture, REST APIs, database design and integrations.</p>
        <a href="https://abhishekrgoud.github.io/" target="_blank" rel="noopener noreferrer">View portfolio ↗</a></div>
        <div class="item"><b>Sagar Rajaram Khandekar</b><p>Software Tester · Manual, API & Automation QA. Test scenarios, API checks, defect reports and Playwright / Selenium automation.</p>
        <a href="https://sagarkhandekar012-cmyk.github.io/sagarkhandekar/" target="_blank" rel="noopener noreferrer">View portfolio ↗</a></div>
      </div>`;
  },
  team() { return commands.collab(); },
  contact() {
    return `<h2>contact</h2><table>
      <tr><td>email</td><td><a href="mailto:chandankumaryadav.dev@gmail.com">chandankumaryadav.dev@gmail.com</a></td></tr>
      <tr><td>github</td><td><a href="https://github.com/ychandan93" target="_blank" rel="noopener noreferrer">github.com/ychandan93</a></td></tr>
      <tr><td>linkedin</td><td><a href="https://www.linkedin.com/in/chandankumar-yadav-2b5b9a240/" target="_blank" rel="noopener noreferrer">LinkedIn profile</a></td></tr>
      <tr><td>location</td><td class="v">Mumbai, India · open to opportunities</td></tr>
    </table>`;
  },
  whoami() {
    return `<h2>whoami</h2><table>
      <tr><td>name</td><td class="v">Chandankumar S. Yadav</td></tr>
      <tr><td>role</td><td class="v">PHP & Laravel Developer</td></tr>
      <tr><td>location</td><td class="v">Mumbai, India</td></tr>
      <tr><td>experience</td><td class="v">4+ years in IT</td></tr>
      <tr><td>focus</td><td class="v">Backend · REST APIs · business workflows</td></tr>
      <tr><td>stack</td><td class="v">PHP, Laravel, MySQL, PostgreSQL</td></tr>
      <tr><td>status</td><td class="v">Open to opportunities</td></tr>
    </table>`;
  },
  clear() {
    screen.replaceChildren();
    return '';
  }
};

function cmd(name, text) {
  return `<div><button type="button" data-run="${name}">${name}</button> <span class="k">— ${text}</span></div>`;
}

function welcome() {
  return `<div class="banner">Welcome to chandan@backend</div>
    <p>Chandankumar S. Yadav · PHP & Laravel Developer · Mumbai<br>I build dependable web applications, REST APIs and business workflows.</p>
    <div class="grid">
      <div class="card"><b>Quick start</b><p>Type <button type="button" data-run="help">help</button> for commands.<br>Try <button type="button" data-run="whoami">whoami</button>, <button type="button" data-run="projects">projects</button>, <button type="button" data-run="collab">collab</button>.</p></div>
      <div class="card"><b>Keys</b><p>↑ ↓ command history<br>Tab completes a command<br>Enter runs it</p></div>
    </div>`;
}

function printPrompt(text) {
  const row = document.createElement('div');
  row.className = 'row';
  const label = document.createElement('span');
  label.innerHTML = '<span class="user">chandan</span>@<span class="host">backend</span>:<span class="path">~</span>$ ';
  const typed = document.createElement('span');
  typed.textContent = text;
  row.append(label, typed);
  screen.append(row);
}

function printHtml(html) {
  if (!html) return;
  const block = document.createElement('div');
  block.className = 'out';
  block.innerHTML = html;
  screen.append(block);
}

function run(raw) {
  const text = raw.trim();
  if (!text) return;
  printPrompt(text);
  history.push(text);
  historyIndex = history.length;
  const [name] = text.toLowerCase().split(/\s+/);
  const handler = commands[name];
  printHtml(handler ? handler() : `<p>command not found: ${escapeHtml(name)}. Type <button type="button" data-run="help">help</button>.</p>`);
  screen.scrollTop = screen.scrollHeight;
  input.focus();
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  run(input.value);
  input.value = '';
});

input.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowUp') {
    event.preventDefault();
    if (!history.length) return;
    historyIndex = Math.max(0, historyIndex - 1);
    input.value = history[historyIndex] || '';
  }
  if (event.key === 'ArrowDown') {
    event.preventDefault();
    if (!history.length) return;
    historyIndex = Math.min(history.length, historyIndex + 1);
    input.value = history[historyIndex] || '';
  }
  if (event.key === 'Tab') {
    event.preventDefault();
    const typed = input.value.trim().toLowerCase();
    const match = Object.keys(commands).find((name) => name.startsWith(typed));
    if (match) input.value = match;
  }
});

document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-run]');
  if (!button) return;
  run(button.dataset.run);
});

printHtml(welcome());
input.focus();
