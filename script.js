const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");
const overlay = document.getElementById("overlay");

burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  mobileMenu.classList.toggle("active");
  overlay.classList.toggle("active");
});

overlay.addEventListener("click", () => {
  burger.classList.remove("active");
  mobileMenu.classList.remove("active");
  overlay.classList.remove("active");
});
