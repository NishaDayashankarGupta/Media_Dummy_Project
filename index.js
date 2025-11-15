
var header = document.querySelector("header");

function scrollFunction() {
  if (document.documentElement.scrollTop >= 100) {
    header.classList.add("your-active-class");
  }
  else {
    header.classList.remove("your-active-class");
  }

}
window.onscroll = function () {
  scrollFunction();
};
