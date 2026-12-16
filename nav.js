/* Box di navigazione tra le pagine di Pensionato Camperista.
   Per aggiungere o cambiare una pagina modifica SOLO l'elenco qui sotto
   (questo file sta nel repository diario-camper e tutte le pagine lo caricano da qui). */
(function () {
  var BASE = "https://catal-gio.github.io/";
  var SITI = [
    { nome: "🚐 Diario di bordo",                      url: BASE + "diario-camper/" },
    { nome: "📍 Soste camper Italia",                  url: BASE + "soste-camper/" },
    { nome: "🏖️ Itinerario Abruzzo e Molise · luglio 2026", url: BASE + "itinerario-luglio-2026/" },
    { nome: "🏔️ Itinerario Friuli · luglio 2026",      url: BASE + "itinerario-friuli-2026/" }
  ];
  function crea() {
    if (document.getElementById("nav-camper")) return;
    var qui = location.href.split("#")[0].split("?")[0];
    var voci = SITI.map(function (s) {
      var corrente = qui.indexOf(s.url) === 0;
      return corrente ? '<span class="qui" aria-current="page">' + s.nome + ' <small>(sei qui)</small></span>'
                      : '<a href="' + s.url + '" target="_blank" rel="noopener">' + s.nome + '</a>';
    }).join("");
    var host = document.createElement("div");
    host.id = "nav-camper";
    var r = host.attachShadow({ mode: "open" });
    r.innerHTML =
      '<style>' +
      ':host{all:initial}' +
      '.box{position:fixed;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:2147483000;font:15px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;display:flex;flex-direction:column;align-items:flex-end;gap:8px}' +
      'button{font:inherit;font-weight:600;color:#fff;background:#1f4e5f;border:2px solid #e0a82e;border-radius:999px;padding:8px 16px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.3)}' +
      '.riga{display:flex;align-items:center;gap:8px}' +
      'button[hidden]{display:none}' +
      '#t{width:42px;height:42px;padding:0;font-size:20px;line-height:1}' +
      'button:focus-visible,a:focus-visible{outline:3px solid #e0a82e;outline-offset:2px}' +
      'nav{background:#fff;border:1px solid #d3dde1;border-top:4px solid #e0a82e;border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,.25);padding:6px;display:flex;flex-direction:column;min-width:230px;max-width:min(86vw,340px)}' +
      'nav[hidden]{display:none}' +
      'a,.qui{display:block;padding:9px 12px;border-radius:8px;color:#1b2a33;text-decoration:none}' +
      'a:hover{background:#fff4d6}' +
      '.qui{background:#e3edf0;color:#1f4e5f;font-weight:600}.qui small{font-weight:400;color:#5d6f78}' +
      '@media print{.box{display:none}}' +
      '</style>' +
      '<div class="box"><nav id="p" hidden aria-label="Altre pagine">' + voci + '</nav>' +
      '<div class="riga"><button id="t" hidden aria-label="Torna su" title="Torna su">↑</button>' +
      '<button id="b" aria-expanded="false" aria-controls="p">Vai a ▴</button></div></div>';
    var b = r.getElementById("b"), p = r.getElementById("p");
    function apri(v) { p.hidden = !v; b.setAttribute("aria-expanded", v); b.textContent = v ? "Chiudi ▾" : "Vai a ▴"; }
    b.addEventListener("click", function (e) { e.stopPropagation(); apri(p.hidden); });
    document.addEventListener("click", function () { apri(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") apri(false); });
    var t = r.getElementById("t");
    function su() { t.hidden = (window.scrollY || document.documentElement.scrollTop) < 300; }
    t.addEventListener("click", function () {
      var ridotto = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: ridotto ? "auto" : "smooth" });
    });
    window.addEventListener("scroll", su, { passive: true }); su();
    /* nasconde il vecchio pulsante «Torna su» delle pagine itinerario, ora c'è la freccia qui */
    var st = document.createElement("style");
    st.textContent = 'a[href="#top"][title="Torna su"]{display:none!important}';
    document.head.appendChild(st);
    document.body.appendChild(host);
  }
  if (document.body) crea(); else document.addEventListener("DOMContentLoaded", crea);
})();
