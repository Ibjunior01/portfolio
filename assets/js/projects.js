
function renderFeaturedProjects() {
  const grid =
    document.querySelector("#projects-grid");

  if (!grid) return;

  const featuredProjects =
    portfolioProjects.filter(
      (project) => project.featured
    );

  grid.innerHTML =
    featuredProjects
      .map((project) =>
        createProjectCard(project, {
          basePath: "projetos/",
          headingTag: "h3"
        })
      )
      .join("");
}

document.addEventListener(
  "DOMContentLoaded",
  renderFeaturedProjects
);
