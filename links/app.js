(function () {
  "use strict";
  if (!matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
  var root = document.documentElement;
  root.classList.add("motion");

  // cards light up as they come into view (a white shine passes once)
  var cards = [].slice.call(document.querySelectorAll(".link"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        io.unobserve(e.target);
      });
    }, { threshold: 0.35 });
    cards.forEach(function (c) { io.observe(c); });
  } else {
    cards.forEach(function (c) { c.classList.add("in"); });
  }

  // the framed photo leans toward the mouse (desktop only)
  var hero = document.querySelector(".hero");
  if (hero && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var frame = hero.querySelector(".frame");
    var raf = 0, rx = 0, ry = 0;
    hero.addEventListener("pointermove", function (e) {
      var box = hero.getBoundingClientRect();
      ry = ((e.clientX - box.left) / box.width - 0.5) * 10;
      rx = ((e.clientY - box.top) / box.height - 0.5) * -10;
      if (!raf) raf = requestAnimationFrame(apply);
    });
    hero.addEventListener("pointerleave", function () {
      rx = ry = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    });
    function apply() {
      raf = 0;
      frame.style.setProperty("--rx", rx.toFixed(2) + "deg");
      frame.style.setProperty("--ry", ry.toFixed(2) + "deg");
    }
  }
})();
