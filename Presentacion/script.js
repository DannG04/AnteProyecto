// Datos que se repiten en la franja lateral de las láminas.
const AUTORES = ["Autores: Daniel González Ruiz", "Gael Eduardo García Pinacho"];
const FECHA = "Noviembre 2026";

document.querySelectorAll(".rail").forEach((rail) => {
  rail.innerHTML =
    `<span class="rail__who">${AUTORES.join("<br>")}</span>` +
    `<span class="rail__date">${FECHA}</span>`;
});

const deck = document.getElementById("deck");
const slides = [...document.querySelectorAll(".slide")];
const hud = document.getElementById("hud");
let current = 0;

function fit() {
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  deck.style.setProperty("--fit", scale);
}

function show(index) {
  current = Math.max(0, Math.min(slides.length - 1, index));
  slides.forEach((slide, i) => slide.classList.toggle("is-active", i === current));
  hud.textContent = `${current + 1} / ${slides.length}`;
  history.replaceState(null, "", `#${current + 1}`);
}

window.addEventListener("resize", fit);

document.addEventListener("keydown", (event) => {
  if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(event.key)) {
    event.preventDefault();
    show(current + 1);
  } else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(event.key)) {
    event.preventDefault();
    show(current - 1);
  } else if (event.key === "Home") {
    show(0);
  } else if (event.key === "End") {
    show(slides.length - 1);
  } else if (event.key.toLowerCase() === "f") {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen();
  }
});

document.addEventListener("click", (event) => {
  show(current + (event.clientX < window.innerWidth / 3 ? -1 : 1));
});

fit();
show((parseInt(location.hash.slice(1), 10) || 1) - 1);
