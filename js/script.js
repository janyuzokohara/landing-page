"use strict";

const WHATSAPP = "5521983510188";
const root = document.documentElement;
const theme = document.querySelector("#theme");
let savedTheme;
try {
  savedTheme = localStorage.getItem("theme");
} catch (_) {}
function applyTheme(light) {
  root.classList.toggle("dark", !light);
  theme.textContent = light ? "☾" : "☀";
  theme.setAttribute("aria-pressed", String(!light));
}
applyTheme(savedTheme !== "dark");
theme.addEventListener("click", () => {
  const light = root.classList.contains("dark");
  applyTheme(light);
  try {
    localStorage.setItem("theme", light ? "light" : "dark");
  } catch (_) {}
});
const menu = document.querySelector("#menu");
const nav = document.querySelector("#nav");
function closeMenu() {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}
menu.addEventListener("click", () =>
  menu.setAttribute("aria-expanded", String(nav.classList.toggle("open"))),
);
nav
  .querySelectorAll("a")
  .forEach((a) => a.addEventListener("click", closeMenu));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});
document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#whatsapp").addEventListener("click", () => {
  if (!/^\d{10,15}$/.test(WHATSAPP)) {
    document.querySelector("#status").textContent =
      "Contato ainda não configurado.";
    return;
  }
  const message = encodeURIComponent(
    "Olá! Gostaria de conversar sobre um projeto.",
  );
  window.open(
    `https://wa.me/${WHATSAPP}?text=${message}`,
    "_blank",
    "noopener,noreferrer",
  );
});

const stickyHeader = document.querySelector(".header");
if (stickyHeader) {
  const updateHeaderHeight = () => {
    document.documentElement.style.setProperty(
      "--header-height",
      `${stickyHeader.offsetHeight}px`,
    );
  };
  updateHeaderHeight();
  if ("ResizeObserver" in window) {
    new ResizeObserver(updateHeaderHeight).observe(stickyHeader);
  } else {
    window.addEventListener("resize", updateHeaderHeight);
  }
}
<<<<<<< HEAD
=======

>>>>>>> 7fcbfec7b23d57eef8e3eb60224d73aed8a7687c
