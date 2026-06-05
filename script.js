// ─── STARFIELD CANVAS ──────────────────────────────────────────────────────
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');
let W = canvas.width = window.innerWidth;
let H = canvas.height = window.innerHeight;
const mouse = { x: null, y: null };

window.addEventListener('resize', () => {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
});
window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
window.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });

const STAR_COUNT = 145;
const LINK_DIST = 155;
const HOVER_RADIUS = 130;

const STAR_COLORS = [
  [117, 255, 176],   // green-teal accent
  [90,  200, 255],   // sky blue
  [175, 120, 255],   // soft purple
  [220, 255, 235],   // near-white
  [60,  255, 210],   // cyan-teal
];

class Star {
  constructor() { this.init(); }
  init() {
    this.x    = Math.random() * W;
    this.y    = Math.random() * H;
    this.vx   = (Math.random() - 0.5) * 0.32;
    this.vy   = (Math.random() - 0.5) * 0.32;
    this.r    = Math.random() * 1.3 + 0.4;
    this.col  = STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];
    this.base = Math.random() * 0.45 + 0.35;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (mouse.x !== null) {
      const dx = mouse.x - this.x, dy = mouse.y - this.y;
      const d2 = dx * dx + dy * dy;
      if (d2 < HOVER_RADIUS * HOVER_RADIUS) {
        const d = Math.sqrt(d2);
        const f = (HOVER_RADIUS - d) / HOVER_RADIUS * 0.022;
        this.x -= dx * f;
        this.y -= dy * f;
      }
    }
    if (this.x < 0)  this.x += W;
    if (this.x > W)  this.x -= W;
    if (this.y < 0)  this.y += H;
    if (this.y > H)  this.y -= H;
  }
  draw() {
    let glow = this.base, radius = this.r;
    if (mouse.x !== null) {
      const dx = mouse.x - this.x, dy = mouse.y - this.y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < HOVER_RADIUS) {
        const boost = 1 - d / HOVER_RADIUS;
        glow   = Math.min(1, this.base + boost * 0.75);
        radius = this.r + boost * 2;
      }
    }
    const [r, g, b] = this.col;
    ctx.save();
    ctx.beginPath();
    ctx.arc(this.x, this.y, radius, 0, Math.PI * 2);
    ctx.fillStyle    = `rgba(${r},${g},${b},${glow})`;
    ctx.shadowBlur   = glow * 14 + 3;
    ctx.shadowColor  = `rgba(${r},${g},${b},${glow * 0.85})`;
    ctx.fill();
    ctx.restore();
  }
}

const stars = Array.from({ length: STAR_COUNT }, () => new Star());

function drawLinks() {
  for (let i = 0; i < stars.length; i++) {
    for (let j = i + 1; j < stars.length; j++) {
      const dx = stars[i].x - stars[j].x;
      const dy = stars[i].y - stars[j].y;
      const d2 = dx * dx + dy * dy;
      if (d2 < LINK_DIST * LINK_DIST) {
        const t = 1 - Math.sqrt(d2) / LINK_DIST;
        let boost = 0;
        if (mouse.x !== null) {
          const dmi = Math.hypot(mouse.x - stars[i].x, mouse.y - stars[i].y);
          const dmj = Math.hypot(mouse.x - stars[j].x, mouse.y - stars[j].y);
          const nearest = Math.min(dmi, dmj);
          if (nearest < HOVER_RADIUS) boost = (1 - nearest / HOVER_RADIUS) * 0.35;
        }
        const alpha = t * (0.15 + boost);
        const [r, g, b] = stars[i].col;
        ctx.beginPath();
        ctx.moveTo(stars[i].x, stars[i].y);
        ctx.lineTo(stars[j].x, stars[j].y);
        ctx.strokeStyle = `rgba(${r},${g},${b},${alpha})`;
        ctx.lineWidth   = t * 1.1;
        ctx.stroke();
      }
    }
  }
}

function animateStarfield() {
  ctx.clearRect(0, 0, W, H);
  drawLinks();
  stars.forEach(s => { s.update(); s.draw(); });
  requestAnimationFrame(animateStarfield);
}
animateStarfield();

// ─── TYPING ANIMATION ──────────────────────────────────────────────────────
const typingElement = document.querySelector(".typing");
const text = "AI Engineer · Backend Systems · LLMs · Intelligent Products";
let i = 0;
function typeEffect() {
  if (i < text.length) {
    typingElement.textContent += text.charAt(i);
    i++;
    setTimeout(typeEffect, 50);
  }
}
typeEffect();

// ─── TERMINAL LOGIC ────────────────────────────────────────────────────────
const input  = document.getElementById("terminal-input");
const output = document.getElementById("terminal-output");
let fetchedRepos = [];

const commands = {
  help:     `Available commands: <span style="color:#75ffb0">about · projects · skills · github · linkedin · clear</span>`,
  skills:   `Python · FastAPI · LLMs · RAG · AI Agents · PostgreSQL · Redis · Docker · Vector DBs · Prompt Engineering`,
  github:   `<a href="https://github.com/aman-motwani" target="_blank" style="color:#75ffb0">→ github.com/aman-motwani</a>`,
  linkedin: `<a href="https://www.linkedin.com/in/aman-motwani-0b1a54149" target="_blank" style="color:#75ffb0">→ linkedin.com/in/aman-motwani</a>`,
};

output.innerHTML = `
  <div>Welcome to <span style="color:#75ffb0">Aman Motwani</span>'s CLI portfolio.</div>
  <div>Type <span style="color:#75ffb0">'help'</span> to view available commands.</div>
`;

input.addEventListener("keydown", function (e) {
  if (e.key !== "Enter") return;
  const command = input.value.trim().toLowerCase();
  output.innerHTML += `<div><span class="prompt">aman@portfolio:~$</span> ${command}</div>`;

  if (command === "clear") {
    output.innerHTML = "";

  } else if (command === "about") {
    output.innerHTML += `
      <div style="margin-top:4px">
        <span style="color:#75ffb0;font-weight:bold">Aman Motwani</span> — Software &amp; AI Engineer based in India.
      </div>
      <div style="margin-top:8px;line-height:1.85;color:rgba(220,255,235,0.9)">
        I build end-to-end intelligent systems: LLM pipelines, multi-agent architectures,
        and production-grade RAG systems that go beyond prototypes. Backend-first by nature —
        I design scalable, observable APIs with Python &amp; FastAPI, wired up to PostgreSQL,
        Redis, and Docker-based infra that actually holds up under load.
      </div>
      <div style="margin-top:8px;line-height:1.85;color:rgba(220,255,235,0.9)">
        My core interest is closing the gap between an impressive AI demo and a system you
        can trust in production. That means investing in evaluation pipelines, structured
        outputs, fallback strategies, and making LLM behaviour explainable — not just fast.
        I've shipped across the stack: from fine-tuning models to writing the infra that
        serves them reliably at scale.
      </div>
      <div style="margin-top:8px;line-height:1.85;color:rgba(200,245,216,0.75)">
        When I'm not deep in a codebase, I'm following the frontier — new architectures,
        reasoning models, agent frameworks — and thinking about what becomes possible next.
        Open to collabs on AI tooling, agentic systems, and infra that matters.
      </div>
    `;

  } else if (command === "projects") {
    if (fetchedRepos.length === 0) {
      output.innerHTML += `<div style="color:rgba(255,200,100,0.85)">Projects still loading — try again in a moment.</div>`;
    } else {
      output.innerHTML += `<div style="color:#75ffb0;margin-top:4px;letter-spacing:0.05em">── ${fetchedRepos.length} Projects ──</div>`;
      fetchedRepos.forEach((repo, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        const desc = repo.description || 'No description provided.';
        output.innerHTML += `
          <div style="margin-top:10px">
            <span style="color:#75ffb0">${num}. ${repo.name}</span><br>
            <span style="color:rgba(200,245,216,0.7);padding-left:18px">↳ ${desc}</span>
          </div>
        `;
      });
    }

  } else if (commands[command]) {
    output.innerHTML += `<div>${commands[command]}</div>`;

  } else {
    output.innerHTML += `<div style="color:rgba(255,100,100,0.8)">command not found: '${command}' — type 'help'</div>`;
  }

  input.value = "";
  output.scrollTop = output.scrollHeight;
});

// ─── GITHUB PROJECTS FETCH ────────────────────────────────────────────────
const username    = "aman-motwani";
const projectList = document.getElementById("project-list");

fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`)
  .then(res => res.json())
  .then(repos => {
    fetchedRepos = repos.filter(
      repo => !repo.fork && repo.name !== `${username}.github.io`
    );
    projectList.innerHTML = "";
    fetchedRepos.slice(0, 6).forEach(repo => {
      const div = document.createElement("div");
      div.className = "project";
      div.innerHTML = `
        <h3>${repo.name}</h3>
        <p>${repo.description || "No description provided."}</p>
        <a href="${repo.html_url}" target="_blank">View on GitHub →</a>
      `;
      projectList.appendChild(div);
    });
  })
  .catch(() => {
    projectList.innerText = "Failed to load projects.";
  });
