// Typing animation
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

// Terminal logic
const input = document.getElementById("terminal-input");
const output = document.getElementById("terminal-output");

const commands = {
  help: "Available commands: about, projects, skills, clear, github, linkedin",
  about: "Software & AI Engineer building intelligent, explainable systems.",
  skills: "Python, FastAPI, LLMs, RAG, AI Agents, PostgreSQL, Docker",
  github: "https://github.com/aman-motwani",
  linkedin: "Add your LinkedIn URL here"
};

output.innerHTML = `<div>Welcome to Aman Motwani's CLI portfolio.</div><div>Type 'help' to view commands.</div>`;
output.scrollTop = output.scrollHeight;

input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    const command = input.value.trim().toLowerCase();
    output.innerHTML += `<div><span class="prompt">aman@portfolio:~$</span> ${command}</div>`;

    if (command === "clear") {
      output.innerHTML = "";
    } else if (commands[command]) {
      output.innerHTML += `<div>${commands[command]}</div>`;
    } else if (command === "projects") {
      document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
    } else {
      output.innerHTML += `<div>Command not found. Type 'help'</div>`;
    }

    input.value = "";
    output.scrollTop = output.scrollHeight;
  }
});

// GitHub Projects Fetch (Filtered)
const username = "aman-motwani";
const projectList = document.getElementById("project-list");

fetch(`https://api.github.com/users/${username}/repos?sort=updated`)
  .then(res => res.json())
  .then(repos => {
    projectList.innerHTML = "";

    repos
      .filter(repo =>
        !repo.fork &&
        repo.name !== `${username}.github.io`
      )
      .slice(0, 6)
      .forEach(repo => {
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
