let span = document.querySelector("span");

window.onscroll = function () {
  if (this.scrollY >= 500) {
    span.style.display = "block";
  } else {
    span.style.display = "none";
  }
};

span.onclick = function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};
