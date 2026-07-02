let nav = document.querySelector("nav");
window.addEventListener("scroll", function () {
  if (window.scrollY == 0) {
    nav.style.boxShadow = "none";
  } else {
    nav.style.boxShadow = "0 4px 2px -2px gray";
  }
});
