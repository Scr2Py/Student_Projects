function makeProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-card";

  const visual = document.createElement("div");
  visual.className = "project-visual";
  visual.style.setProperty("--visual", project.color || "#dcebe4");

  const label = document.createElement("span");
  label.className = "visual-label";
  label.textContent = project.category.toUpperCase();

  visual.appendChild(label);

  if (project.image) {
    const img = document.createElement("img");


    let imagePath = project.image;

    if (window.location.pathname.includes("/pages/")) {
      imagePath = "../" + imagePath;
    }

    img.src = imagePath;




    img.alt = project.title;
    img.className = "project-image";

    visual.appendChild(img);

  } else {
    const symbol = document.createElement("span");

    symbol.className = "visual-symbol";
    symbol.textContent = project.symbol || "✳";

    visual.appendChild(symbol);
  }

  const content = document.createElement("div");
  content.className = "project-content";

  const meta = document.createElement("div");
  meta.className = "project-meta";
  meta.innerHTML = `<span>${project.category}</span><span>Age ${project.age}</span>`;

  const title = document.createElement("h3");
  title.textContent = project.title;

  const description = document.createElement("p");
  description.textContent = project.description;

  const footer = document.createElement("div");
  footer.className = "project-footer";

  const date = document.createElement("span");
  date.textContent = project.date || "Student project";


  const link = document.createElement("a");
  link.className = "project-link";
  link.textContent = "View showcase ↗";

  // Find the correct detail page path
  let detailPage = "pages/project.html";

  if (window.location.pathname.includes("/pages/")) {
    detailPage = "project.html";
  }

  link.href = detailPage + "?id=" + encodeURIComponent(project.id);

footer.appendChild(date);
footer.appendChild(link);
content.appendChild(meta);
content.appendChild(title);
content.appendChild(description);
content.appendChild(footer);
card.appendChild(visual);
card.appendChild(content);
return card;
}

function renderProjects(target, projects) {
  if (!target) return;
  target.innerHTML = "";
  for (let i = 0; i < projects.length; i++) {
    target.appendChild(makeProjectCard(projects[i]));
  }
}

window.addEventListener("DOMContentLoaded", function () {
  const latestTarget = document.getElementById("latest-projects");
  if (latestTarget) {
    const sortedProjects = studentProjects.slice().sort(function (a, b) {
      return (b.date || "").localeCompare(a.date || "");
    });
    renderProjects(latestTarget, sortedProjects.slice(0, 3));
  }

  const categoryTarget = document.getElementById("category-projects");
  if (categoryTarget) {
    const category = categoryTarget.dataset.category;
    const categoryProjects = studentProjects.filter(function (project) {
      return project.category === category;
    });
    renderProjects(categoryTarget, categoryProjects);
    const count = document.getElementById("project-count");
    if (count) count.textContent = categoryProjects.length + " PROJECTS";
    const empty = document.getElementById("empty-state");
    if (empty && categoryProjects.length === 0) empty.hidden = false;
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
  }
});
