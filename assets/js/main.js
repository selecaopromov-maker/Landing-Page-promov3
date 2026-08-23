(function () {
  "use strict";

  /* ---------- WhatsApp ---------- */
  var WA_NUMBER = "5511975081233";
  var WA_BASE_MSG = "Olá! Vim pelo Google Ads e estou pesquisando móveis corporativos. Gostaria de falar com a Projeto Promov sobre meu projeto.";
  var UTM = "utm_source=google&utm_medium=cpc&utm_campaign=landing";
  function waURL(msg) { return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg) + "&" + UTM; }

  Array.prototype.forEach.call(document.querySelectorAll("[data-wa]"), function (a) {
    var msg = a.getAttribute("data-msg") || WA_BASE_MSG;
    a.setAttribute("href", waURL(msg));
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener");
  });

  /* ---------- Formulário -> WhatsApp ---------- */
  var form = document.getElementById("leadForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nome = (form.nome.value || "").trim();
      var empresa = (form.empresa.value || "").trim();
      var fone = (form.fone.value || "").trim();
      var nec = form.necessidade.value || "";
      var msg = (form.msg.value || "").trim();
      if (!nome || !fone) { (nome ? form.fone : form.nome).focus(); return; }
      var lines = ["Olá! Vim pelo Google Ads e gostaria de falar sobre mobiliário corporativo.", ""];
      lines.push("Nome: " + nome);
      if (empresa) lines.push("Empresa: " + empresa);
      lines.push("Contato: " + fone);
      lines.push("Necessidade: " + nec);
      if (msg) lines.push("Detalhes: " + msg);
      sendLead(lines.join("\n"));
    });
  }
  function sendLead(text) {
    // Ponto único de envio. Para integrar CRM/e-mail, dispare aqui um fetch()
    // para o seu endpoint antes de abrir o WhatsApp.
    window.open(waURL(text), "_blank", "noopener");
  }

  /* ---------- Ano ---------- */
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();

  /* ---------- Carrossel genérico ---------- */
  function initCarousel(root) {
    var track = root.querySelector(".car-track");
    if (!track) return;
    var slides = Array.prototype.slice.call(track.querySelectorAll(".car-slide"));
    var dotsWrap = root.querySelector(".car-dots");
    var dots = dotsWrap ? Array.prototype.slice.call(dotsWrap.querySelectorAll(".car-dot")) : [];
    var prev = root.querySelector(".car-prev");
    var next = root.querySelector(".car-next");
    function current() {
      var c = track.scrollLeft + track.clientWidth / 2, best = 0, bd = 1e9;
      slides.forEach(function (s, i) { var mid = s.offsetLeft + s.offsetWidth / 2, d = Math.abs(mid - c); if (d < bd) { bd = d; best = i; } });
      return best;
    }
    function go(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      var s = slides[i];
      track.scrollTo({ left: s.offsetLeft - (track.clientWidth - s.offsetWidth) / 2, behavior: "smooth" });
    }
    function sync() { var i = current(); dots.forEach(function (d, j) { d.setAttribute("aria-selected", j === i ? "true" : "false"); }); }
    if (prev) prev.addEventListener("click", function () { go(current() - 1); });
    if (next) next.addEventListener("click", function () { go(current() + 1); });
    dots.forEach(function (d, j) { d.addEventListener("click", function () { go(j); }); });
    var t; track.addEventListener("scroll", function () { clearTimeout(t); t = setTimeout(sync, 90); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(current() + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(current() - 1); }
    });
    sync();
  }
  Array.prototype.forEach.call(document.querySelectorAll(".carousel"), initCarousel);

  /* ---------- Cases: seletor de clientes ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".case-tab"));
  var panels = Array.prototype.slice.call(document.querySelectorAll(".case-panel"));
  function selectCase(slug) {
    tabs.forEach(function (t) { t.setAttribute("aria-selected", t.dataset.case === slug ? "true" : "false"); });
    panels.forEach(function (p) { p.classList.toggle("active", p.dataset.case === slug); });
  }
  tabs.forEach(function (t) { t.addEventListener("click", function () { selectCase(t.dataset.case); }); });

  /* ---------- Reveal on scroll ---------- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    Array.prototype.forEach.call(items, function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
  }
})();
