const slides = [...document.querySelectorAll(".hero-slide")];
const thumbs = [...document.querySelectorAll(".thumb")];
const title = document.querySelector("#hero-title");
const label = document.querySelector("#hero-label");
const button = document.querySelector("#hero-button");
const prev = document.querySelector(".slider-prev");
const next = document.querySelector(".slider-next");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
let current = 0;
let timer;

function showSlide(index) {
  current = (index + slides.length) % slides.length;

  slides.forEach((slide, i) => slide.classList.toggle("active", i === current));
  thumbs.forEach((thumb, i) => thumb.classList.toggle("active", i === current));

  const slide = slides[current];
  title.textContent = slide.dataset.title;
  label.textContent = slide.dataset.label;
  button.textContent = slide.dataset.button;

  const hrefs = ["#realisations", "#sur-mesure", "#boutique"];
  button.setAttribute("href", hrefs[current] || "#realisations");
}

function restartTimer() {
  clearInterval(timer);
  timer = setInterval(() => showSlide(current + 1), 6000);
}

prev.addEventListener("click", () => {
  showSlide(current - 1);
  restartTimer();
});

next.addEventListener("click", () => {
  showSlide(current + 1);
  restartTimer();
});

thumbs.forEach((thumb) => {
  thumb.addEventListener("click", () => {
    showSlide(Number(thumb.dataset.index));
    restartTimer();
  });
});

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelector(".newsletter").addEventListener("submit", (event) => {
  event.preventDefault();
  alert("Merci ! Le formulaire est prêt à connecter à ton service d’infolettre.");
});

restartTimer();
