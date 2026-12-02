
function createProjectCard(
  project,
  {
    basePath = "projetos/",
    headingTag = "h3"
  } = {}
) {
  const heading =
    headingTag === "h2" ? "h2" : "h3";

  const assetBase =
    basePath === "" ? "../" : "";

  const unavailableCaseLabel =
    project.statusKey === "desenvolvimento"
      ? "Case em desenvolvimento"
      : "Case em planejamento";

  const projectImage = project.image
    ? `
      <figure class="project-card-media">

        <img
          src="${assetBase}${project.image}"
          alt="${project.imageAlt || project.name}"
          loading="lazy"
          decoding="async"
        >

      </figure>
    `
    : "";

  const projectAction = project.slug
    ? `
      <a
        class="text-link"
        href="${basePath}${project.slug}"
        aria-label="Ver case do projeto ${project.name}"
      >
        Ver case
        <span aria-hidden="true">→</span>
      </a>
    `
    : `
      <span class="project-roadmap-label">
        ${unavailableCaseLabel}
      </span>
    `;

  const liveAction = project.liveUrl
    ? `
      <a
        class="text-link project-live-link"
        href="${project.liveUrl}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visitar ${project.name} em nova aba"
      >
        Visitar projeto
        <span aria-hidden="true">↗</span>
      </a>
    `
    : "";

  return `
    <article class="project-card">

      ${projectImage}

      <div class="project-card-top">

        <span class="project-category">
          ${project.type}
        </span>

        <span
          class="status-badge ${project.statusClass}"
        >
          ${project.status}
        </span>

      </div>

      <${heading}>
        ${project.name}
      </${heading}>

      <div class="project-problem">

        <span class="project-label">
          Problema
        </span>

        <p>
          ${project.problem}
        </p>

      </div>

      <ul
        class="project-stack"
        aria-label="Tecnologias utilizadas ou planejadas"
      >
        ${project.stack
          .map(
            (technology) =>
              `<li>${technology}</li>`
          )
          .join("")}
      </ul>

      <div class="project-footer">
        ${projectAction}
        ${liveAction}
      </div>

    </article>
  `;
}
