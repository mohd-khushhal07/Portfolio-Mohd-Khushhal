const toggle = document.getElementById("themeToggle");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
});

AOS.init({
  duration: 800,
  easing: "ease-in-out",
  once: true,
});
