"use strict";
const detail = document.querySelector("#detail"),
  message = document.querySelector("#detail-status");
const id = new URLSearchParams(location.search).get("id");
function add(tag, text, parent = detail) {
  const el = document.createElement(tag);
  el.textContent = text;
  parent.append(el);
  return el;
}
fetch("data/projects.json")
  .then((r) => {
    if (!r.ok) throw Error();
    return r.json();
  })
  .then((data) => {
    const p = data.find((x) => x.slug === id && x.published);
    if (!p) {
      message.textContent = "Projeto não encontrado.";
      return;
    }
    message.textContent = p.demo
      ? "Projeto demonstrativo — não representa trabalho executado."
      : "";
    document.title = p.title + " | Jan Yuzo Kohara";
    add("p", p.category + " · " + p.year).className = "tag";
    add("h1", p.title);
    add("p", p.description);
    add("h2", "Metodologia");
    add("p", p.methodology);
    add("h2", "Tecnologias");
    add("p", p.technologies.join(" · "));
    add("h2", "Galeria");
    const gallery = add("div", "");
    gallery.className = "detail-gallery";
    p.gallery.forEach((src, i) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = p.title + " — ilustração " + (i + 1);
      gallery.append(img);
    });
  })
  .catch(() => {
    message.textContent =
      "Não foi possível carregar o projeto. Use um servidor HTTP.";
  });
