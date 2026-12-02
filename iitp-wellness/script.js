// Mobile menu toggle
var toggle = document.querySelector(".nav-toggle");
var nav = document.getElementById("nav");

toggle.addEventListener("click", function () {
  var open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});

// Close the menu after tapping a link (on phones)
nav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  });
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Highlight the nav link of the section currently in view
var links = Array.prototype.slice.call(nav.querySelectorAll("a"));
var targets = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
function setActive() {
  var y = window.scrollY + 140, current = 0;
  targets.forEach(function (t, i) { if (t && t.offsetTop <= y) current = i; });
  links.forEach(function (a, i) { a.classList.toggle("active", i === current); });
}
window.addEventListener("scroll", setActive, { passive: true });
setActive();
