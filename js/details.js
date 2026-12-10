window.addEventListener("DOMContentLoaded", function() {

  // 1. Get project ID from the URL
  const params = new URLSearchParams(window.location.search);
  const projectId = params.get("id");

  console.log("Project ID:", projectId);

  // 2. Find the project in our database
  let selectedProject = null;

  for (let i = 0; i < studentProjects.length; i++) {

    if (studentProjects[i].id === projectId) {
      selectedProject = studentProjects[i];
    }

  }

  // 3. Find the HTML container
  const target = document.getElementById("project-detail");

  if (!selectedProject) {
    target.textContent = "Project not found.";
    return;
  }

  // 4. Create the project showcase
  let imagePath = selectedProject.image;

  if (imagePath && !imagePath.startsWith("http")) {
    imagePath = "../" + imagePath;
  }

  let html = "";

  html += `
    <div class="project-showcase">

      <div class="project-showcase-image">
        ${imagePath ? `
          <img src="${imagePath}" alt="${selectedProject.title}">
        ` : ""}
      </div>

      <div class="project-showcase-content">

        <p class="eyebrow">
          ${selectedProject.category.toUpperCase()}
        </p>

        <h1>${selectedProject.title}</h1>

        <p>${selectedProject.description}</p>

        <div class="project-information">
          <p><strong>Age:</strong> ${selectedProject.age}</p>
          <p><strong>Date:</strong> ${selectedProject.date}</p>
        </div>

        ${selectedProject.link ? `
          <a class="button button-light"
             href="${selectedProject.link}"
             target="_blank"
             rel="noopener noreferrer">
             Open Student Project ↗
          </a>
        ` : ""}

      </div>

    </div>
  `;

  target.innerHTML = html;

  document.title = selectedProject.title + " | Advan Student Projects";

  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

});
