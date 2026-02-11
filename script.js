const username = "aman-motwani";
const projectList = document.getElementById("project-list");

fetch(`https://api.github.com/users/${username}/repos?sort=updated`)
  .then(res => res.json())
  .then(repos => {
    projectList.innerHTML = "";

    repos
      .filter(repo => !repo.fork)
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
