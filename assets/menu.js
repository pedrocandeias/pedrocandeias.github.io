// Menu em meio círculo: abre ao passar o rato, com um toque ou com o teclado
(function () {
  var menu = document.getElementById("menu");
  var button = menu.querySelector("button");
  var links = [].slice.call(menu.querySelectorAll("a"));
  var targets = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  var pointer = "mouse", timer;

  function set(open) {
    clearTimeout(timer);
    menu.classList.toggle("open", open);
    button.setAttribute("aria-expanded", open);
  }

  menu.addEventListener("pointerenter", function (e) {
    // Pequena espera, para não abrir a quem só vai a caminho da barra de scroll
    if (e.pointerType === "mouse") timer = setTimeout(set, 80, true);
  });
  menu.addEventListener("pointerleave", function (e) {
    if (e.pointerType === "mouse") set(false);
  });
  document.addEventListener("pointerdown", function (e) {
    pointer = e.pointerType;
    if (!menu.contains(e.target)) set(false);
  });
  button.addEventListener("click", function (e) {
    var keyboard = e.detail === 0;
    set(keyboard || pointer !== "mouse" ? !menu.classList.contains("open") : true);
  });
  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) set(false);
  });
  menu.addEventListener("focusout", function (e) {
    if (e.relatedTarget && !menu.contains(e.relatedTarget)) set(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("open")) { set(false); button.focus(); }
  });

  // Assinala o projeto que está no ecrã
  var waiting = false;
  function mark() {
    waiting = false;
    var current = -1;
    targets.forEach(function (t, i) { if (t.getBoundingClientRect().top < innerHeight / 3) current = i; });
    links.forEach(function (a, i) {
      if (i === current) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }
  addEventListener("scroll", function () {
    if (!waiting) { waiting = true; requestAnimationFrame(mark); }
  }, { passive: true });
  mark();
})();
