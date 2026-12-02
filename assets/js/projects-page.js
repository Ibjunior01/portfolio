
const projectsCatalog =
  document.querySelector("#projects-catalog");

const filterButtons =
  document.querySelectorAll("[data-project-filter]");

function renderProjectsCatalog(filter = "todos") {
  if (!projectsCatalog) return;

  const filteredProjects =
    filter === "todos"
      ? portfolioProjects
      : portfolioProjects.filter(
          (project) =>
            project.statusKey === filter
        );

  projectsCatalog.innerHTML =
    filteredProjects
      .map((project) =>
        createProjectCard(project, {
          basePath: "",
          headingTag: "h2"
        })
      )
      .join("");

  updateProjectCounter(filteredProjects.length);
}

function updateProjectCounter(total) {
  const counter =
    document.querySelector("#project-counter");

  if (!counter) return;

  counter.textContent =
    `${total} ${
      total === 1 ? "projeto" : "projetos"
    }`;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) =>
      item.classList.remove("is-active")
    );

    button.classList.add("is-active");

    const filter =
      button.dataset.projectFilter;

    renderProjectsCatalog(filter);
  });
});

document.addEventListener(
  "DOMContentLoaded",
  () => renderProjectsCatalog()
);
