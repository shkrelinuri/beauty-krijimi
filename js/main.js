(function () {
  "use strict";
  var C = window.KRIJIMI, lang = "sq", current = 0, wanted = null, picked = [];
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var T = {
    sq: { open: "Hapur tani, deri në ", brk: "Pushim. Hapemi sot në ", today: "Mbyllur tani. Hapemi sot në ", tom: "Mbyllur tani. Hapemi nesër në ", day: "Mbyllur tani. Hapemi ", at: " në ",
      days: ["të dielën", "të hënën", "të martën", "të mërkurën", "të enjten", "të premten", "të shtunën"],
      add: "Shto", added: "U shtua", remove: "Hiq", shade: "Nuanca", empty: "Ende asgjë. Zgjidhni një shërbim ose një nuancë më sipër.",
      needS: "Shtoni të paktën një shërbim ose një nuancë.", needN: "Shkruani emrin tuaj.", closed: "Atë ditë salloni është i mbyllur. Zgjidhni një ditë tjetër.", past: "Zgjidhni një datë nga sot e tutje.",
      any: "Çdo orë", needTo: "Shkruani për kë është dhurata.", to: "Për ", from: "Nga ", ph: "dikë të veçantë", alt: "Balayage " },
    en: { open: "Open now, until ", brk: "On a break. Opens today at ", today: "Closed now. Opens today at ", tom: "Closed now. Opens tomorrow at ", day: "Closed now. Opens ", at: " at ",
      days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      add: "Add", added: "Added", remove: "Remove", shade: "Shade", empty: "Nothing yet. Choose a service or a shade above.",
      needS: "Add at least one service or shade.", needN: "Enter your name.", closed: "The salon is closed that day. Choose another day.", past: "Choose today or a later date.",
      any: "Any time", needTo: "Enter who the gift is for.", to: "For ", from: "From ", ph: "someone special", alt: "Balayage " },
    it: { open: "Aperto ora, fino alle ", brk: "In pausa. Riapre oggi alle ", today: "Chiuso ora. Apre oggi alle ", tom: "Chiuso ora. Apre domani alle ", day: "Chiuso ora. Apre ", at: " alle ",
      days: ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"],
      add: "Aggiungi", added: "Aggiunto", remove: "Togli", shade: "Tonalità", empty: "Ancora niente. Scegli un servizio o una tonalità qui sopra.",
      needS: "Aggiungi almeno un servizio o una tonalità.", needN: "Scrivi il tuo nome.", closed: "Quel giorno il salone è chiuso. Scegli un altro giorno.", past: "Scegli la data di oggi o una successiva.",
      any: "Qualsiasi ora", needTo: "Scrivi per chi è il regalo.", to: "Per ", from: "Da ", ph: "una persona speciale", alt: "Balayage " }
  };

  /* ---------- Gjuha: teksti shqip është në HTML, anglishtja te data-en ---------- */
  var texts = $$("[data-en]").map(function (e) { return { e: e, sq: e.innerHTML, en: e.getAttribute("data-en"), it: it(e.getAttribute("data-en")) }; });
  var alts = $$("[data-en-alt]").map(function (e) { return { e: e, sq: e.alt, en: e.getAttribute("data-en-alt"), it: it(e.getAttribute("data-en-alt")) }; });
  function it(en) { return window.IT[en] || en; }   // përkthimet janë te js/it.js
  function firstLang() {   // ?lang=it në link hap faqen direkt në italisht
    var q = (location.search.match(/[?&]lang=(sq|it|en)\b/) || [])[1], s = store();
    return q || (s === "en" || s === "it" ? s : "sq");
  }
  function store(v) { try { if (v) { localStorage.setItem("krijimi-lang", v); } return localStorage.getItem("krijimi-lang"); } catch (x) { return null; } }
  function setLang(l) {
    lang = l; document.documentElement.lang = l;
    texts.forEach(function (t) { t.e.innerHTML = t[l]; });
    alts.forEach(function (t) { t.e.alt = t[l]; });
    $("#lang").value = l;
    $("#error").textContent = $("#g-error").textContent = "";
    showShade(); showServices(); showTimes(); showCard(); showStatus();
  }
  $("#lang").addEventListener("change", function () { setLang(this.value); store(this.value); });

  /* ---------- Nuancat ---------- */
  C.shades.forEach(function (s, i) {
    var c = s.colors, l = document.createElement("label"), b = document.createElement("i"), r = document.createElement("input"), n = document.createElement("span");
    r.type = "radio"; r.name = "shade"; r.value = i; r.checked = i === 0;
    n.className = "sr"; n.textContent = s.name;
    b.style.backgroundImage = "repeating-linear-gradient(90deg," + c[1] + " 0 2px," + c[3] + " 2px 5px," + c[2] + " 5px 7px," + c[4] + " 7px 9px," + c[2] + " 9px 12px," + c[3] + " 12px 13px),none";
    b.style.setProperty("--root", c[0]);
    l.appendChild(r); l.appendChild(b); l.appendChild(n); $("#swatches").appendChild(l);
    r.addEventListener("change", function () { current = i; showShade(true); });
    new Image().src = "images/" + s.img + ".jpg";
  });
  function showShade(animate) {
    var s = C.shades[current], im = $("#shade-img");
    $("#shade-name").textContent = s.name; $("#shade-text").textContent = lang === "it" ? it(s.en) : s[lang];
    im.alt = T[lang].alt + s.name;
    document.documentElement.style.setProperty("--tint", s.tint);
    if (im.getAttribute("src").indexOf(s.img) < 0) {
      im.src = "images/" + s.img + ".jpg";
      if (animate && !still && im.animate) { im.animate([{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 700, easing: "cubic-bezier(.6,0,.15,1)" }); }
    }
    hairTo(s.colors);
  }
  $("#want").addEventListener("click", function () {
    wanted = current; if (picked.indexOf("Balayage") < 0) { picked.push("Balayage"); }
    showServices(); go("#takim", "#name");
  });
  function go(a, f) { $(a).scrollIntoView(); $(f).focus({ preventScroll: true }); }

  /* ---------- Fijet e flokut në sfond ---------- */
  var cv = $("#hair"), cx = cv.getContext("2d"), W, H, strands = [], from = [], to = [], mix = 1, sway = 1, visible = true, t0 = 0, raf = 0;
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function rnd(i) { var x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); }
  for (var i = 0; i < 190; i++) { strands.push({ p: i / 190 + rnd(i) * .02, c: rnd(i + 500) * 5 | 0, w: .6 + rnd(i + 900) * 2.6, a: .25 + rnd(i + 70) * .6, k: rnd(i + 33) }); }
  function hairTo(colors) {
    var n = colors.map(rgb);
    from = to.length ? now() : n; to = n; mix = still ? 1 : 0; sway = still ? 0 : 1; t0 = performance.now(); start();
  }
  function now() { return to.map(function (c, i) { return c.map(function (v, j) { return Math.round(from[i][j] + (v - from[i][j]) * mix); }); }); }
  function size() { var d = Math.min(window.devicePixelRatio || 1, 1.5), b = cv.getBoundingClientRect(); W = b.width; H = b.height; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0); draw(0); }
  function draw(t) {
    var col = now(), small = W < 780;
    cx.clearRect(0, 0, W, H);
    strands.forEach(function (s) {
      var m = Math.sin(t * .0011 + s.p * 5 + s.k) * 26 * sway, sp = s.p;
      var x0 = W * (small ? .25 + sp * .75 : .62 + sp * .36), x1 = W * (small ? .1 + sp * .95 : .52 + sp * .5) + m;
      var x2 = W * (small ? .35 + sp * .75 : .72 + sp * .34) - m, x3 = W * (small ? -.1 + sp * 1.1 : .3 + sp * .72) + m * 1.6;
      cx.beginPath(); cx.moveTo(x0, -10); cx.bezierCurveTo(x1, H * .34, x2, H * (.56 + s.k * .06), x3, H + 14);
      cx.strokeStyle = "rgba(" + col[s.c].join(",") + "," + s.a + ")"; cx.lineWidth = s.w; cx.stroke();
    });
  }
  function frame(t) {
    raf = 0; var e = t - t0;
    mix = Math.min(1, e / 900); sway = Math.max(0, 1 - e / 6000);   // lëkundet 6 sekonda, pastaj qetësohet
    draw(e); if (visible && (mix < 1 || sway > 0)) { start(); }
  }
  function start() { if (still) { draw(0); return; } if (!raf) { raf = requestAnimationFrame(frame); } }
  if ("IntersectionObserver" in window) { new IntersectionObserver(function (x) { visible = x[0].isIntersecting; if (visible) { start(); } }).observe(cv); }
  window.addEventListener("resize", size);

  /* ---------- Shërbimet dhe rezervimi ---------- */
  var adds = $$("[data-add]"), label = {};
  adds.forEach(function (b) {
    var k = b.getAttribute("data-add"); label[k] = b.parentNode.querySelector("b");
    b.addEventListener("click", function () { toggle(k); });
  });
  function toggle(k) { var i = picked.indexOf(k); if (i < 0) { picked.push(k); } else { picked.splice(i, 1); if (k === "Balayage") { wanted = null; } } showServices(); }
  function showServices() {
    var t = T[lang], u = $("#basket"); u.innerHTML = "";
    adds.forEach(function (b) { var on = picked.indexOf(b.getAttribute("data-add")) >= 0; b.textContent = on ? t.added : t.add; b.setAttribute("aria-pressed", on); b.setAttribute("aria-label", (on ? t.remove : t.add) + ": " + label[b.getAttribute("data-add")].textContent); });
    picked.forEach(function (k) {
      var li = document.createElement("li"), x = document.createElement("button"), txt = label[k].textContent + (k === "Balayage" && wanted !== null ? ", " + C.shades[wanted].name : "");
      li.textContent = txt; x.type = "button"; x.textContent = "×"; x.setAttribute("aria-label", t.remove + ": " + txt);
      x.addEventListener("click", function () { toggle(k); }); li.appendChild(x); u.appendChild(li);
    });
    if (!picked.length) { var e = document.createElement("li"); e.className = "none"; e.textContent = t.empty; u.appendChild(e); }
    $("#count").textContent = picked.length || "";
  }
  function clock(h) { return ("0" + Math.floor(h)).slice(-2) + ":" + (h % 1 ? "30" : "00"); }
  function dayOf(v) { var p = v.split("-"); return new Date(+p[0], p[1] - 1, +p[2]).getDay(); }
  function showTimes() {
    var s = $("#time"), keep = s.value, n = nowAL(), v = $("#date").value, d = v ? dayOf(v) : 1, first = v === n.iso ? n.h + .5 : 0;
    s.innerHTML = ""; s.add(new Option(T[lang].any, ""));
    C.hours[d].forEach(function (r) { for (var h = r[0]; h < r[1]; h += .5) { if (h >= first) { s.add(new Option(clock(h), clock(h))); } } });
    s.value = keep; if (s.selectedIndex < 0) { s.selectedIndex = 0; }
  }
  $("#date").addEventListener("change", showTimes);
  function send(m) { window.open("https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(m), "_blank", "noopener"); }
  $("#form").addEventListener("submit", function (e) {
    e.preventDefault();
    var t = T[lang], er = $("#error"), n = $("#name").value.trim(), v = $("#date").value, when = "";
    er.textContent = "";
    if (!picked.length) { er.textContent = t.needS; return; }
    if (!n) { er.textContent = t.needN; $("#name").focus(); return; }
    if (v) {
      if (v < nowAL().iso) { er.textContent = t.past; $("#date").focus(); return; }
      if (!C.hours[dayOf(v)].length) { er.textContent = t.closed; $("#date").focus(); return; }
      when = " Dita: " + v.split("-").reverse().join(".") + ($("#time").value ? ", ora " + $("#time").value : ", çdo orë") + ".";
    } else if ($("#time").value) { when = " Ora që më përshtatet: " + $("#time").value + "."; }
    // Mesazhi shkon gjithmonë shqip, sepse e lexon salloni.
    send("Përshëndetje! Jam " + n + " dhe dua të rezervoj: " + picked.map(function (k) { return k + (k === "Balayage" && wanted !== null ? " (" + C.shades[wanted].name + ")" : ""); }).join(", ") + "." + when);
  });

  /* ---------- Karta dhuratë ---------- */
  function showCard() {
    var t = T[lang], w = $("#g-what");
    $("#c-to").textContent = t.to + ($("#g-to").value.trim() || t.ph);
    $("#c-from").textContent = $("#g-from").value.trim() ? t.from + $("#g-from").value.trim() : "";
    $("#c-what").textContent = w.options[w.selectedIndex].text;
  }
  ["#g-to", "#g-from", "#g-what"].forEach(function (s) { $(s).addEventListener("input", showCard); });
  var gifts = ["çfarë të dojë vetë", "balayage", "fenë dhe stilim", "manikyr"];
  $("#gift").addEventListener("submit", function (e) {
    e.preventDefault(); var to = $("#g-to").value.trim(), f = $("#g-from").value.trim(), er = $("#g-error"); er.textContent = "";
    if (!to) { er.textContent = T[lang].needTo; $("#g-to").focus(); return; }
    send("Përshëndetje! Dua një kartë dhuratë. Për: " + to + "." + (f ? " Nga: " + f + "." : "") + " Për çfarë: " + gifts[$("#g-what").selectedIndex] + ".");
  });

  /* ---------- Hapur / mbyllur, me orën e Shqipërisë ---------- */
  function nowAL() {
    var p = {};
    new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Tirane", weekday: "short", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { d: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday), h: +p.hour + p.minute / 60, iso: p.year + "-" + p.month + "-" + p.day };
  }
  function showStatus() {
    var n = nowAL(), t = T[lang], r = C.hours[n.d], s = $("#status"), txt = "", open = false, i, h;
    r.forEach(function (x, j) {
      if (n.h >= x[0] && n.h < x[1]) { open = true; txt = t.open + clock(x[1]); }
      else if (!txt && n.h < x[0]) { txt = (j ? t.brk : t.today) + clock(x[0]); }
    });
    if (!txt) { for (i = 1; i < 8; i++) { h = C.hours[(n.d + i) % 7]; if (h.length) { break; } } txt = (i === 1 ? t.tom : t.day + t.days[(n.d + i) % 7] + t.at) + clock(h[0][0]); }
    s.textContent = txt; s.classList.toggle("is-open", open);
    $$("#hours tr").forEach(function (x) { x.classList.toggle("today", x.getAttribute("data-d").split(" ").indexOf(String(n.d)) >= 0); });
  }

  /* ---------- Menuja në telefon ---------- */
  var burger = $(".burger"), menu = $("#menu");
  function m(o) { menu.classList.toggle("open", o); burger.setAttribute("aria-expanded", String(o)); }
  burger.addEventListener("click", function () { m(!menu.classList.contains("open")); });
  menu.addEventListener("click", function (e) { if (e.target.tagName === "A") { m(false); } });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { m(false); } });

  $("#date").min = nowAL().iso; $("#year").textContent = nowAL().iso.slice(0, 4);
  setLang(firstLang()); size(); setInterval(showStatus, 60000);
})();
