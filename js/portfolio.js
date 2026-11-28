"use strict";
const grid = document.querySelector("#project-grid");
const status = document.querySelector("#portfolio-status");
const filters = [...document.querySelectorAll("[data-filter]")];
let projects = [],
  active = "todos";
function render() {
  const visible = projects.filter(
    (p) => active === "todos" || p.category === active,
  );
  grid.replaceChildren();
  for (const p of visible) {
    const card = document.createElement("article");
    const image = document.createElement("img");
    image.src = p.cover;
    image.alt = "Ilustração: " + p.title;
    image.loading = "lazy";
    image.className = "project-cover";
    const meta = document.createElement("p");
    meta.className = "tag";
    meta.textContent =
      p.category + " · " + p.year + (p.demo ? " · Exemplo" : "");
    const title = document.createElement("h3");
    title.textContent = p.title;
    const desc = document.createElement("p");
    desc.textContent = p.description;
    const link = document.createElement("a");
    link.href = "project.html?id=" + encodeURIComponent(p.slug);
    link.textContent = "Ver projeto ↗";
    card.append(image, meta, title, desc, link);
    grid.append(card);
  }
  status.textContent =
    visible.length + " " + (visible.length === 1 ? "projeto" : "projetos");
}
filters.forEach((b) =>
  b.addEventListener("click", () => {
    active = b.dataset.filter;
    filters.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    render();
  }),
);
fetch("data/projects.json")
  .then((r) => {
    if (!r.ok) throw Error();
    return r.json();
  })
  .then((data) => {
    projects = data.filter((p) => p.published);
    render();
  })
  .catch(() => {
    status.textContent =
      "Não foi possível carregar os projetos. Use um servidor HTTP.";
  });
