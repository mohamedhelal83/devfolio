const backToTop = document.querySelector(".back-to-top");

backToTop.addEventListener("click", function (e) {
  e.preventDefault();
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

window.addEventListener("scroll", (e) => {
  if (window.scrollY > 300) {
    backToTop.classList.remove("d-none");
    backToTop.classList.add("d-flex");
  } else {
    backToTop.classList.remove("d-flex");
    backToTop.classList.add("d-none");
  }
});


