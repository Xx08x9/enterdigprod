document.addEventListener("DOMContentLoaded", function(){

  const burger = document.getElementById("burger");
  const mobileMenu = document.getElementById("mobileMenu");
  const overlay = document.getElementById("overlay");

  if(!burger) return;

  burger.addEventListener("click", function(){
    burger.classList.toggle("active");
    mobileMenu.classList.toggle("active");
    overlay.classList.toggle("active");
  });

  overlay.addEventListener("click", function(){
    burger.classList.remove("active");
    mobileMenu.classList.remove("active");
    overlay.classList.remove("active");
  });

});


