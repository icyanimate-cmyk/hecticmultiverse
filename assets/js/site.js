/* Hectic Multiverse: renders every page from content.js. No build step, no dependencies. */
(function () {
  "use strict";
  var C = window.HECTIC || {};
  var COMICS = window.HECTIC_COMICS || [];
  var page = document.body.dataset.page || "";
  document.documentElement.classList.add("js");

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function fill(sel, html) { var el = $(sel); if (el) el.innerHTML = html; return el; }
  function fmtDate(iso) {
    if (!iso) return "";
    var d = new Date(iso + (iso.length === 10 ? "T12:00" : ""));
    return isNaN(d) ? iso : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  }
  var ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l13-7.5z"/></svg>',
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M4 5c3-1.5 5.5-1.5 8 0v15c-2.5-1.5-5-1.5-8 0zM12 5c2.5-1.5 5-1.5 8 0v15c-3-1.5-5.5-1.5-8 0"/></svg>',
    video: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path fill="currentColor" d="M10 9v6l5-3z"/></svg>',
    people: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/><path fill="none" stroke="currentColor" stroke-width="2" d="M2.5 20c.8-3.6 3.3-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 4.8a3.5 3.5 0 010 6.4M18 14.8c1.8.7 3 2.4 3.5 5.2"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16"/></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2" fill="currentColor"/><path fill="none" stroke="currentColor" stroke-width="2" d="M8 10V7a4 4 0 018 0v3"/></svg>',
  };

  /* ---------- header, menu, tab bar, footer ---------- */
  var NAV = [
    ["home", "index.html", "Home"],
    ["comics", "comics.html", "Comics"],
    ["videos", "videos.html", "Animations"],
    ["characters", "characters.html", "Characters"],
    ["roblox", "roblox.html", "Games"],
    ["news", "news.html", "News"],
    ["membership", "membership.html", "Community"],
  ];
  function cur(id) { return id === page ? ' aria-current="page"' : ""; }

  function renderChrome() {
    var a = C.announcement || {};
    var bar = $("#announce");
    if (bar && a.text) {
      bar.className = "announce";
      bar.innerHTML = '<a href="' + esc(a.href || "#") + '"><span>' + esc(a.text) + "</span>" +
        (a.countdownTo ? '<span class="announce__count" data-countdown-inline="' + esc(a.countdownTo) + '"></span>' : "") +
        '<span class="announce__go" aria-hidden="true">' + esc(a.cta || "Read now") + ' &rarr;</span></a>';
    }

    fill("#site-header",
      '<div class="wrap">' +
        '<a class="brand-link" href="index.html"><img src="assets/img/logo.webp" alt="Hectic Multiverse home" width="160" height="88"></a>' +
        '<nav class="nav" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[1] + '"' + cur(n[0]) + ">" + n[2] + "</a>"; }).join("") + "</nav>" +
        '<a class="btn btn--primary" href="read.html#v1-c1-p1">Start Reading</a>' +
        '<button class="btn btn--ghost menu-btn" type="button" aria-expanded="false" aria-controls="menu-sheet">' + ICON.menu + "Menu</button>" +
      "</div>");

    var sheet = document.createElement("div");
    sheet.className = "menu-sheet";
    sheet.id = "menu-sheet";
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-modal", "true");
    sheet.setAttribute("aria-label", "Site menu");
    sheet.innerHTML = '<button class="menu-sheet__close" type="button" aria-label="Close menu">&times;</button>' +
      NAV.map(function (n) { return '<a href="' + n[1] + '"' + cur(n[0]) + ">" + n[2] + "</a>"; }).join("") +
      '<a href="about.html"' + cur("about") + ">About</a>" +
      '<a href="contact.html"' + cur("contact") + ">Contact</a>";
    document.body.appendChild(sheet);

    var tab = document.createElement("nav");
    tab.className = "tabbar";
    tab.setAttribute("aria-label", "Quick links");
    tab.innerHTML =
      '<a href="index.html"' + cur("home") + ">" + ICON.home + "Home</a>" +
      '<a href="comics.html"' + cur("comics") + ">" + ICON.book + "Comics</a>" +
      '<a href="videos.html"' + cur("videos") + ">" + ICON.video + "Watch</a>" +
      '<a href="characters.html"' + cur("characters") + ">" + ICON.people + "Cast</a>" +
      '<button type="button" aria-expanded="false" aria-controls="menu-sheet">' + ICON.menu + "Menu</button>";
    document.body.appendChild(tab);

    var openers = document.querySelectorAll('[aria-controls="menu-sheet"]');
    var lastFocus = null;
    function setMenu(open) {
      sheet.classList.toggle("is-open", open);
      openers.forEach(function (b) { b.setAttribute("aria-expanded", String(open)); });
      document.documentElement.style.overflow = open ? "hidden" : "";
      if (open) { lastFocus = document.activeElement; $(".menu-sheet__close").focus(); }
      else if (lastFocus) lastFocus.focus();
    }
    openers.forEach(function (b) { b.addEventListener("click", function () { setMenu(!sheet.classList.contains("is-open")); }); });
    $(".menu-sheet__close").addEventListener("click", function () { setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && sheet.classList.contains("is-open")) setMenu(false); });

    var L = C.links || {};
    var social = [["YouTube", L.youtube], ["TikTok", L.tiktok], ["Instagram", L.instagram], ["Discord", L.discord], ["Patreon", L.patreon], ["Roblox community", L.roblox], ["GlobalComix", L.globalcomix], ["Linktree", L.linktree], ["LinkMe", L.linkme]]
      .filter(function (s) { return s[1]; })
      .map(function (s) { return '<li><a href="' + esc(s[1]) + '" rel="noopener" target="_blank">' + s[0] + "</a></li>"; }).join("");
    fill("#site-footer",
      '<div class="wrap">' +
        '<div class="footer-top">' +
          '<div><img src="assets/img/logo.webp" alt="Hectic Multiverse" width="116" height="64" loading="lazy"><p>Comics, animation and Roblox stories, made by InkShade and the Hectic crew.</p><p>' + esc((C.brand || {}).handle) + '</p></div>' +
          '<div><h3>Watch and read</h3><ul><li><a href="comics.html">Comic library</a></li><li><a href="videos.html">Animations</a></li><li><a href="characters.html">Characters</a></li><li><a href="news.html">News</a></li></ul></div>' +
          '<div><h3>Support</h3><ul><li><a href="membership.html">Community</a></li>' + (shopOpen() ? '<li><a href="shop.html">Shop</a></li>' : '') + '<li><a href="roblox.html">Games</a></li><li><a href="about.html">About</a></li><li><a href="contact.html">Contact</a></li></ul></div>' +
          '<div><h3>Follow</h3><ul>' + (social || '<li><a href="contact.html">Get in touch</a></li>') + "</ul></div>" +
        "</div>" +
        '<div class="footer-legal"><span>&copy; ' + new Date().getFullYear() + " Hectic Multiverse. All characters and artwork belong to their creators.</span><span>Roblox is a trademark of Roblox Corporation. This site is not affiliated with Roblox. <a href=\"privacy.html\">Privacy</a> &middot; <a href=\"terms.html\">Terms</a></span></div>" +
      "</div>");
  }

  /* ---------- reading progress (this browser only) ---------- */
  var PKEY = "hectic.progress";
  function getProgress() { try { return JSON.parse(localStorage.getItem(PKEY)); } catch (e) { return null; } }
  function setProgress(c, p) { try { localStorage.setItem(PKEY, JSON.stringify({ c: c, p: p })); } catch (e) {} }

  function applyLinks() {
    var L = C.links || {};
    document.querySelectorAll("[data-link]").forEach(function (a) {
      var url = L[a.dataset.link];
      if (url) a.href = url; else (a.closest("li, dd, .btn") || a).hidden = true;
    });
    var prog = getProgress(), chs = chapters();
    if (prog && prog.c > 1 && chs.some(function (c) { return c.n === prog.c; })) {
      document.querySelectorAll("[data-continue]").forEach(function (a) {
        a.href = "read.html#v1-c" + prog.c + "-p" + prog.p;
        a.textContent = "Continue Chapter " + prog.c;
      });
    }
  }

  /* ---------- countdown ---------- */
  function parts(ms) {
    var s = Math.max(0, Math.floor(ms / 1000));
    return { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function countdownHTML(iso) {
    return '<div class="countdown" data-countdown="' + esc(iso) + '" role="timer" aria-label="Time until release">' +
      ["d", "h", "m", "s"].map(function (k) { return '<span><b data-k="' + k + '">--</b><small>' + { d: "days", h: "hrs", m: "min", s: "sec" }[k] + "</small></span>"; }).join("") + "</div>";
  }
  function tick() {
    var now = Date.now();
    document.querySelectorAll("[data-countdown]").forEach(function (el) {
      var p = parts(new Date(el.dataset.countdown) - now);
      el.querySelectorAll("[data-k]").forEach(function (b) { var v = b.dataset.k === "d" ? String(p.d) : pad(p[b.dataset.k]); if (b.textContent !== v) b.textContent = v; });
    });
    document.querySelectorAll("[data-countdown-inline]").forEach(function (el) {
      var p = parts(new Date(el.dataset.countdownInline) - now);
      el.textContent = p.d + "d " + pad(p.h) + ":" + pad(p.m) + ":" + pad(p.s);
    });
  }

  /* ---------- shared renderers ---------- */
  function releaseCard(r) {
    var dated = r.date && !isNaN(new Date(r.date));
    return '<article class="card release">' +
      '<div class="card__media ratio-16x9">' + (r.image ? '<img src="' + esc(r.image) + '" alt="" loading="lazy">' : "") + "</div>" +
      '<div class="card__body"><span class="tag">' + esc(r.kind) + "</span><h3>" + esc(r.title) + "</h3>" +
      '<p class="card__text">' + esc(r.text) + "</p>" +
      (dated ? '<p class="card__meta">Out ' + fmtDate(r.date.slice(0, 10)) + "</p>" + countdownHTML(r.date) : '<p class="tba">' + esc(r.status || "Date to be announced") + "</p>") +
      "</div></article>";
  }

  function chapters() {
    var vol = (C.comics || [])[0] || { chapters: {} };
    return COMICS.filter(function (c) { return c.volume === 1 && (vol.chapters[c.chapter] || {}).released; }).map(function (c) {
      var meta = vol.chapters[c.chapter] || {};
      var premium = meta.access === "premium";
      return { n: c.chapter, pages: c.pages, total: c.total || c.pages.length, premium: premium, buy: meta.buy || "", title: meta.title || "Chapter " + c.chapter, cover: meta.cover || c.pages[1] || c.pages[0] };
    });
  }
  function accessTag(ch) {
    return ch.premium ? '<span class="tag">Premium &middot; preview</span>' : '<span class="tag tag--gold">Free</span>';
  }
  function chapterCard(ch) {
    return '<a class="card" href="read.html#v1-c' + ch.n + '-p1">' +
      '<div class="card__media ratio-page"><img src="' + esc(ch.cover) + '" alt="" loading="lazy" width="425" height="550"></div>' +
      '<div class="card__body">' + accessTag(ch) + '<span class="card__meta">Chapter ' + ch.n + " &middot; " +
      (ch.premium ? ch.pages.length + " of " + ch.total + " pages free" : ch.pages.length + " pages") + "</span><h3>" + esc(ch.title) + "</h3></div></a>";
  }
  function upcomingCard(u, cover) {
    return '<article class="card card--upcoming">' +
      '<div class="card__media ratio-page"><img src="' + esc(cover) + '" alt="" loading="lazy" width="425" height="550"></div>' +
      '<div class="card__body"><span class="tag tag--line">Upcoming</span><span class="card__meta">' + esc(u.status) + "</span><h3>" + esc(u.label) + "</h3></div></article>";
  }
  function live(u) { return /^https:\/\//.test(u || "") ? u : ""; } // only real https product links become buttons
  /* ---------- shop (Fourthwall) ---------- */
  // Only products with a live https:// link AND a price are on sale. ?draft on this computer shows the rest for checking.
  var SHOP = C.shop || {};
  var draft = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) && /[?&]draft\b/.test(location.search);
  function onSale(p) { return !!(live(p.url) && p.price); }
  function liveProducts() { return (SHOP.products || []).filter(onSale); }
  function liveItems() { return (SHOP.items || []).filter(onSale); }
  function shopOpen() { return liveProducts().length > 0 || liveItems().length > 0; }
  function chapterRange(p) { var c = p.chapters; return c.length > 1 ? "Chapters " + c[0] + " to " + c[c.length - 1] : "Chapter " + c[0]; }
  function priced(label, p) { return label + ' <span class="btn__price">' + esc(p.price) + "</span>"; }
  // Opens Fourthwall (or Patreon) in a new tab, said out loud for screen readers.
  function extLink(href, label, cls) {
    return '<a class="btn ' + cls + '" href="' + esc(href) + '" target="_blank" rel="noopener">' + label + '<span class="sr-only"> (opens in a new tab)</span></a>';
  }
  function supportBtn(cls) { var u = live((C.links || {}).patreon); return u ? extLink(u, "Support the Creator on Patreon", cls) : ""; }

  function premiumLinks(ch) {
    var P = ((C.comics || [])[0] || {}).premium || {}, sale = liveProducts();
    function pick(set) { return sale.filter(function (p) { return (p.chapters.length > 1) === set && (!ch || p.chapters.indexOf(ch.n) > -1); })[0]; }
    return { chapter: ch && pick(false), set: pick(true), patreon: live(P.patreon) };
  }
  function premiumReady(ch) { var L = premiumLinks(ch); return !!(L.chapter || L.set || L.patreon); }
  // Where a premium chapter can be read in full (ch = a chapter in the reader, none = the library).
  // Store buttons appear only once a product is on sale; Patreon support is always offered, with no promised perks.
  function premiumOptions(primary, ch) {
    var L = premiumLinks(ch), first = true;
    function cls() { var c = primary && first ? "btn--primary" : "btn--secondary"; first = false; return c; }
    var btns = ch
      ? (L.chapter ? extLink(L.chapter.url, priced("Buy Full Chapter", L.chapter), cls()) : "") +
        (L.set ? extLink(L.set.url, priced("Get " + chapterRange(L.set), L.set), cls()) : "")
      : (shopOpen() ? '<a class="btn ' + cls() + '" href="shop.html">Buy the full chapters</a>' : "");
    btns += L.patreon ? extLink(L.patreon, "Read it on Patreon", cls()) : "";
    if (!btns) btns = '<a class="btn ' + cls() + '" href="contact.html?topic=patreon">Tell me when it opens</a>';
    return btns + (L.patreon ? "" : supportBtn("btn--ghost"));
  }

  function charCard(c, i) {
    return '<article class="card char-card" data-group="' + esc(c.group) + '">' +
      '<div class="card__media ratio-port">' + (c.image ? '<img src="' + esc(c.image) + '" alt="" loading="lazy">' : '<div class="placeholder-art" aria-hidden="true">?</div>') + "</div>" +
      '<div class="card__body"><span class="card__meta">' + esc(c.group) + "</span><h3>" + esc(c.name) + "</h3>" +
      '<p class="card__text">' + esc(c.role) + "</p>" + (c.confirmed ? "" : '<span class="tag tag--line">Profile in progress</span>') + "</div>" +
      '<button class="card__link" type="button" data-char="' + i + '"><span class="sr-only">Open profile: ' + esc(c.name) + "</span></button></article>";
  }

  function videoCard(v, i) {
    return '<a class="card video-card" href="videos.html#' + i + '" data-video="' + i + '">' +
      '<div class="card__media"><img src="' + esc(v.poster) + '" alt="" loading="lazy"><span class="play">' + ICON.play + "</span>" +
      (v.length ? '<span class="length">' + esc(v.length) + "</span>" : "") + "</div>" +
      '<div class="card__body"><span class="card__meta">' + esc(v.kind) + (v.date ? " &middot; " + fmtDate(v.date) : "") + "</span><h3>" + esc(v.title) + "</h3></div></a>";
  }

  function newsItem(n) {
    return '<article class="card news-item">' +
      '<div class="card__media"><img src="' + esc(n.image) + '" alt="" loading="lazy"></div>' +
      '<div class="card__body"><span class="card__meta">' + (n.date ? '<time datetime="' + esc(n.date) + '">' + fmtDate(n.date) + "</time> &middot; " : "") + esc(n.tag) + "</span>" +
      "<h3>" + (n.href ? '<a class="card__link" href="' + esc(n.href) + '">' + esc(n.title) + "</a>" : esc(n.title)) + "</h3>" +
      '<p class="card__text">' + esc(n.text) + "</p></div></article>";
  }

  function tierCard(t) {
    var url = (C.links || {}).patreon;
    return '<article class="tier' + (t.featured ? " tier--featured" : "") + '">' +
      (t.featured ? '<span class="tag tag--gold">Most picked</span>' : "") +
      "<h3>" + esc(t.name) + '</h3><p class="tier__price">' + (t.price ? esc(t.price) + " a month" : "Price at launch") + "</p>" +
      "<ul>" + t.perks.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" +
      (url ? '<a class="btn ' + (t.featured ? "btn--primary" : "btn--secondary") + '" href="' + esc(url) + '" target="_blank" rel="noopener">Join on Patreon</a>'
           : '<a class="btn btn--secondary" href="contact.html?topic=patreon">Get notified at launch</a>') +
      "</article>";
  }

  /* ---------- pages ---------- */
  function home() {
    var chs = chapters();
    var total = chs.reduce(function (s, c) { return s + c.total; }, 0);
    fill("#home-pages", String(total));
    fill("#home-chapter-count", String(chs.length));

    var last = chs[chs.length - 1];
    if (last) fill("#home-latest",
      '<a class="latest" href="read.html#v1-c' + last.n + '-p1"><img src="' + esc(last.cover) + '" alt="" width="425" height="550" loading="lazy">' +
      '<span class="latest__body">' + accessTag(last) + '<span class="card__meta">Latest &middot; Chapter ' + last.n + "</span><h3>" + esc(last.title) + '</h3><span class="latest__go">' + (last.premium ? "Read the preview" : "Read Chapter " + last.n) + " &rarr;</span></span></a>");
    fill("#home-chapters", chs.map(function (ch) {
      return '<li><a href="read.html#v1-c' + ch.n + '-p1"><img src="' + esc(ch.cover) + '" alt="" width="425" height="550" loading="lazy"><span><b>' + ch.n + "</b>" + esc(ch.title) + (ch.premium ? ' <i class="strip__tag">Preview</i>' : ' <i class="strip__tag strip__tag--free">Free</i>') + "</span></a></li>";
    }).join(""));
    var prog = getProgress();
    var pch = prog && chs.filter(function (c) { return c.n === prog.c; })[0];
    var cont = $("#home-continue");
    if (pch && cont) {
      prog.p = Math.min(prog.p, pch.pages.length); // a saved page may now sit past a premium preview
      cont.innerHTML = 'You stopped at <a class="link" href="read.html#v1-c' + pch.n + "-p" + prog.p + '">Chapter ' + pch.n + ", page " + prog.p + "</a>";
      cont.hidden = false;
    }

    fill("#home-timeline", (C.releases || []).map(function (r) {
      var dated = r.date && !isNaN(new Date(r.date));
      return '<li><span class="timeline__when">' + (dated ? fmtDate(r.date.slice(0, 10)) : esc(r.status || "To be confirmed")) + "</span>" +
        '<span class="timeline__what"><span class="card__meta">' + esc(r.kind) + "</span><h3>" + esc(r.title) + "</h3>" + (r.text ? "<p>" + esc(r.text) + "</p>" : "") + "</span>" +
        (r.image ? '<img src="' + esc(r.image) + '" alt="" loading="lazy">' : "") + "</li>";
    }).join(""));

    var vids = C.videos || [];
    if (vids.length) {
      var f = vids[0];
      fill("#home-watch",
        '<a class="watch__feature" href="videos.html#0"><span class="watch__media"><img src="' + esc(f.poster) + '" alt="" loading="lazy"><span class="play">' + ICON.play + "</span></span>" +
        '<span class="watch__body"><span class="card__meta">' + esc(f.kind) + (f.date ? " &middot; " + fmtDate(f.date) : "") + "</span><h3>" + esc(f.title) + "</h3></span></a>" +
        '<ol class="watch__next" aria-label="Up next">' + vids.slice(1, 5).map(function (v, k) {
          return '<li><a href="videos.html#' + (k + 1) + '"><img src="' + esc(v.poster) + '" alt="" loading="lazy"><span><span class="card__meta">' + esc(v.kind) + (v.length ? " &middot; " + esc(v.length) : "") + "</span><b>" + esc(v.title) + "</b></span></a></li>";
        }).join("") + "</ol>");
    }

    var list = C.characters || [];
    var cast = list.map(function (c, i) { return { c: c, i: i }; }).filter(function (x) { return x.c.accent && x.c.image; });
    var sel = $("#home-select");
    if (sel && cast.length) {
      sel.innerHTML = '<div class="select__stage" aria-live="polite"></div><div class="select__roster" role="group" aria-label="Characters">' +
        cast.map(function (x, k) {
          return '<button type="button" style="--accent:' + esc(x.c.accent) + '" aria-pressed="' + (k === 0) + '" data-pick="' + k + '"><img src="' + esc(x.c.image) + '" alt="" loading="lazy"><span>' + esc(x.c.name) + "</span></button>";
        }).join("") + "</div>";
      var stage = sel.querySelector(".select__stage");
      var pick = function (k) {
        var x = cast[k], c = x.c;
        stage.style.setProperty("--accent", c.accent);
        stage.innerHTML = '<img src="' + esc(c.image) + '" alt="' + esc(c.name) + ', character art">' +
          '<div class="select__info"><span class="card__meta">' + esc(c.group) + '</span><h3 class="outline">' + esc(c.name) + "</h3><p>" + esc(c.role) + "</p>" +
          '<button class="btn btn--secondary" type="button" data-char="' + x.i + '">Open profile</button></div>';
        if (stage.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
          stage.firstChild.animate([{ opacity: 0, transform: "translateX(-16px)" }, { opacity: 1, transform: "none" }], { duration: 220, easing: "cubic-bezier(.23,1,.32,1)" });
        }
      };
      pick(0);
      sel.querySelector(".select__roster").addEventListener("click", function (e) {
        var b = e.target.closest("[data-pick]");
        if (!b || b.getAttribute("aria-pressed") === "true") return;
        this.querySelectorAll("[data-pick]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        pick(+b.dataset.pick);
      });
    }

    var news = (C.news || []).slice(0, 4);
    fill("#home-news", news.map(function (n, k) {
      var title = n.href ? '<a class="card__link" href="' + esc(n.href) + '">' + esc(n.title) + "</a>" : esc(n.title);
      return '<article class="journal__item' + (k === 0 ? " journal__item--lead" : "") + '">' +
        (k === 0 && n.image ? '<img src="' + esc(n.image) + '" alt="" loading="lazy">' : "") +
        '<div><span class="card__meta">' + (n.date ? '<time datetime="' + esc(n.date) + '">' + fmtDate(n.date) + "</time> &middot; " : "") + esc(n.tag) + "</span><h3>" + title + "</h3><p>" + esc(n.text) + "</p></div></article>";
    }).join(""));

    var L = C.links || {};
    fill("#home-socials", [["YouTube", L.youtube], ["TikTok", L.tiktok], ["Instagram", L.instagram], ["Roblox", L.roblox], ["GlobalComix", L.globalcomix]]
      .filter(function (s) { return s[1]; })
      .map(function (s) { return '<li><a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + s[0] + "</a></li>"; }).join(""));
    bindCharacters();
  }

  function comics() {
    var vol = (C.comics || [])[0] || {};
    var chs = chapters();
    fill("#vol-title", esc(vol.title));
    fill("#vol-blurb", esc(vol.blurb));
    var free = chs.filter(function (c) { return !c.premium; }), prem = chs.filter(function (c) { return c.premium; });
    fill("#vol-facts", '<div><b>' + free.length + "</b>free chapters</div><div><b>" + prem.length + "</b>premium chapters</div><div><b>" + chs.reduce(function (s, c) { return s + c.total; }, 0) + "</b>pages</div>");
    fill("#chapter-grid", free.map(chapterCard).join(""));
    fill("#premium-grid", prem.map(chapterCard).join(""));
    fill("#premium-options", premiumOptions(false));
    if (premiumReady()) fill("#premium-note", "Read the first pages free, then get the full chapters below.");
    fill("#upcoming-grid", (vol.upcoming || []).map(function (u) { return upcomingCard(u, vol.cover); }).join(""));
    ["#chapter-grid", "#premium-grid", "#upcoming-grid"].forEach(function (id) { var g = $(id); if (g && !g.children.length) g.closest("[data-group]").hidden = true; });
  }

  function bindCharacters() {
    var list = C.characters || [];
    var dlg = $("#char-dialog");
    if (!dlg) return;
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-char]");
      if (!b) return;
      var c = list[+b.dataset.char];
      dlg.querySelector(".sheet__inner").innerHTML =
        '<div class="sheet__media">' + (c.image ? '<img src="' + esc(c.image) + '" alt="' + esc(c.name) + ', character art">' : '<div class="placeholder-art" aria-hidden="true">?</div>') + "</div>" +
        '<div class="sheet__body"><span class="card__meta">' + esc(c.group) + '</span><h2 id="char-name">' + esc(c.name) + "</h2><p>" + esc(c.bio) + "</p>" +
        '<dl class="stats"><dt>Role</dt><dd>' + esc(c.role) + "</dd><dt>First appears</dt><dd>" + esc(c.firstAppears) + "</dd></dl>" +
        (c.confirmed ? "" : '<span class="tag tag--line">Profile in progress</span>') + "</div>";
      dlg.showModal();
    });
    dlg.querySelector(".sheet__close").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  }

  function characters() {
    var list = C.characters || [];
    var groups = ["All"].concat(list.map(function (c) { return c.group; }).filter(function (g, i, a) { return a.indexOf(g) === i; }));
    fill("#char-filters", groups.map(function (g, i) { return '<button type="button" aria-pressed="' + (i === 0) + '" data-filter="' + esc(g) + '">' + esc(g) + "</button>"; }).join(""));
    fill("#char-grid", list.map(charCard).join(""));
    $("#char-filters").addEventListener("click", function (e) {
      var b = e.target.closest("[data-filter]");
      if (!b) return;
      this.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      document.querySelectorAll("#char-grid .char-card").forEach(function (card) {
        card.hidden = b.dataset.filter !== "All" && card.dataset.group !== b.dataset.filter;
      });
    });
    bindCharacters();
  }

  function playerHTML(v) {
    if (v.youtubeId) {
      return '<button class="lite-yt" type="button" data-yt="' + esc(v.youtubeId) + '" style="all:unset;display:block;position:relative;cursor:pointer;width:100%">' +
        '<img src="https://i.ytimg.com/vi/' + esc(v.youtubeId) + '/hqdefault.jpg" alt="" style="width:100%;aspect-ratio:16/9;object-fit:cover">' +
        '<span class="sr-only">Play ' + esc(v.title) + " on YouTube</span></button>";
    }
    return '<video controls playsinline preload="none" poster="' + esc(v.poster) + '"><source src="' + esc(v.file) + '" type="video/mp4"></video>';
  }

  function videos() {
    var list = C.videos || [];
    var feat = $("#featured");
    function show(i) {
      var v = list[i] || list[0];
      feat.innerHTML = '<div class="player' + (v.vertical ? " player--vertical" : "") + '">' + playerHTML(v) + "</div>" +
        '<div><span class="tag">' + esc(v.kind) + '</span><h2 id="featured-title">' + esc(v.title) + "</h2><p>" + [fmtDate(v.date), esc(v.length)].filter(Boolean).join(" &middot; ") + "</p>" +
        ((C.links || {}).youtube ? '<div class="btn-row" style="margin-top:24px"><a class="btn btn--secondary" href="' + esc(C.links.youtube) + '" target="_blank" rel="noopener">Open the YouTube channel</a></div>' : "") + "</div>";
    }
    show(+location.hash.slice(1) || 0);
    var kinds = ["All"].concat(list.map(function (v) { return v.kind; }).filter(function (k, i, a) { return a.indexOf(k) === i; }));
    fill("#video-filters", kinds.map(function (k, i) { return '<button type="button" aria-pressed="' + (i === 0) + '" data-filter="' + esc(k) + '">' + esc(k) + "</button>"; }).join(""));
    fill("#video-grid", list.map(videoCard).join(""));
    var kind = "All", q = "";
    function apply() {
      var shown = 0;
      document.querySelectorAll("#video-grid .video-card").forEach(function (card) {
        var v = list[+card.dataset.video];
        var ok = (kind === "All" || v.kind === kind) && v.title.toLowerCase().indexOf(q) > -1;
        card.hidden = !ok; if (ok) shown++;
      });
      $("#video-empty").hidden = shown > 0;
    }
    $("#video-filters").addEventListener("click", function (e) {
      var b = e.target.closest("[data-filter]");
      if (!b) return;
      kind = b.dataset.filter;
      this.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      apply();
    });
    $("#video-search").addEventListener("input", function () { q = this.value.trim().toLowerCase(); apply(); });
    $("#video-grid").addEventListener("click", function (e) {
      var a = e.target.closest("[data-video]");
      if (!a) return;
      e.preventDefault();
      history.replaceState(null, "", "#" + a.dataset.video);
      show(+a.dataset.video);
      feat.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      var vid = feat.querySelector("video"); if (vid) vid.play().catch(function () {});
    });
    feat.addEventListener("click", function (e) {
      var b = e.target.closest("[data-yt]");
      if (!b) return;
      b.outerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(b.dataset.yt) + '?autoplay=1" title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    });
  }

  function roblox() {
    var R = C.roblox || {};
    fill("#devlog", (R.devlog || []).map(function (d) {
      return "<li><time" + (d.date ? ' datetime="' + esc(d.date) + '"' : "") + ">" + (d.date ? fmtDate(d.date) : "Volume 1") + "</time><div><h3>" + esc(d.title) + "</h3><p>" + esc(d.text) + "</p></div></li>";
    }).join(""));
    var g = R.games || [];
    fill("#games", g.length ? '<div class="grid grid--3">' + g.map(function (x) {
      return '<a class="card" href="' + esc(x.url) + '" target="_blank" rel="noopener"><div class="card__media ratio-16x9"><img src="' + esc(x.image) + '" alt="" loading="lazy"></div><div class="card__body"><span class="card__meta">' + esc(x.status) + "</span><h3>" + esc(x.title) + "</h3></div></a>";
    }).join("") + "</div>" : '<div class="panel"><span class="tag tag--gold">In development</span><h3>No Hectic game is public yet</h3><p>When the first Hectic Roblox experience opens, it will be listed here with a link to play.</p>' +
      ((C.links || {}).roblox ? '<a class="btn btn--secondary" href="' + esc(C.links.roblox) + '" target="_blank" rel="noopener">Join the Hectic Roblox community</a>' : "") + "</div>");
  }

  function membership() {
    var M = C.membership || {}, url = (C.links || {}).patreon;
    // Proposed tiers stay off the page until membership.published is true in content.js.
    fill("#tiers", M.published ? (M.tiers || []).map(tierCard).join("")
      : '<div class="panel"><span class="tag tag--gold">Coming soon</span><h3>Tiers are being finalised</h3><p>Prices and benefits will be announced on Patreon. Follow the Hectic Patreon page to hear first.</p>' +
        (url ? '<a class="btn btn--primary" href="' + esc(url) + '" target="_blank" rel="noopener">Follow on Patreon</a>' : "") + "</div>");
    var L = C.links || {}, h = C.brand && C.brand.handle ? esc(C.brand.handle) : "";
    fill("#follow-list", [["YouTube", L.youtube, "Episodes and trailers", h], ["Discord", L.discord, "Chat with the crew", ""], ["TikTok", L.tiktok, "Shorts and clips", h], ["Instagram", L.instagram, "Art and updates", h],
      ["Roblox", L.roblox, "The Hectic ROBLOX community", ""], ["GlobalComix", L.globalcomix, "Hectic Adventures on GlobalComix", ""], ["Linktree", L.linktree, "Every link in one place", ""]]
      .filter(function (x) { return x[1]; })
      .map(function (x) { return '<li><a href="' + esc(x[1]) + '" target="_blank" rel="noopener"><b>' + x[0] + "</b><span>" + x[2] + (x[3] ? " &middot; " + x[3] : "") + "</span></a></li>"; }).join(""));
  }

  function news() { fill("#news-list", (C.news || []).map(newsItem).join("")); }

  function shop() {
    var byN = {}; chapters().forEach(function (c) { byN[c.n] = c; });
    var list = (SHOP.products || []).filter(function (p) { return onSale(p) || draft; });
    var items = (SHOP.items || []).filter(function (x) { return onSale(x) || draft; });
    function chs(p) { return p.chapters.map(function (n) { return byN[n]; }).filter(Boolean); }
    function buy(p, label) {
      return onSale(p) ? extLink(p.url, label, "btn--primary") : '<span class="btn btn--primary" aria-disabled="true">Not on sale yet</span>';
    }
    function price(p) { return '<p class="shop-price">' + (p.price ? esc(p.price) : '<span class="shop-price__tbc">Price to be set</span>') + "</p>"; }
    function preview(c) { return '<a class="btn btn--ghost" href="read.html#v1-c' + c.n + '-p1">Read the free preview</a>'; }

    var feat = list.filter(function (p) { return p.featured && chs(p).length; })[0];
    if (feat) {
      var fc = chs(feat), pages = fc.reduce(function (s, c) { return s + c.total; }, 0);
      fill("#shop-feature",
        '<article class="shop-feature" id="' + esc(feat.id) + '" aria-labelledby="feat-h">' +
          '<div class="shop-feature__covers" aria-hidden="true">' + fc.map(function (c) { return '<img src="' + esc(c.cover) + '" alt="" width="425" height="550">'; }).join("") + "</div>" +
          '<div class="shop-feature__body">' +
            '<span class="tag tag--gold">' + esc(feat.format) + "</span>" +
            '<h2 id="feat-h" class="outline">' + esc(chapterRange(feat)) + "</h2>" +
            '<p class="shop-feature__sub">' + esc((((C.comics || [])[0]) || {}).title || "Hectic Adventures") + " &middot; " + pages + " pages</p>" +
            '<ol class="shop-contents">' + fc.map(function (c) { return "<li><b>Chapter " + c.n + "</b> " + esc(c.title) + "<span>" + c.total + " pages</span></li>"; }).join("") + "</ol>" +
            price(feat) +
            '<div class="btn-row">' + buy(feat, "Get the Digital Edition") + preview(fc[0]) + "</div>" +
          "</div></article>");
    }

    var singles = list.filter(function (p) { return p !== feat && chs(p).length; });
    fill("#shop-chapters", singles.map(function (p) {
      var c = chs(p)[0];
      return '<article class="shop-row" id="' + esc(p.id) + '">' +
        '<a class="shop-row__cover" href="read.html#v1-c' + c.n + '-p1" tabindex="-1" aria-hidden="true"><img src="' + esc(c.cover) + '" alt="" loading="lazy" width="425" height="550"></a>' +
        '<div class="shop-row__info"><span class="card__meta">Chapter ' + c.n + " &middot; " + c.total + " pages</span>" +
          "<h3>" + esc(c.title) + "</h3>" +
          '<p class="card__text">The full chapter as a PDF. Pages 1 to ' + c.pages.length + " are free to read here first.</p></div>" +
        '<div class="shop-row__buy">' + price(p) + '<div class="btn-row">' + buy(p, "Buy Full Chapter") + preview(c) + "</div></div>" +
        "</article>";
    }).join(""));

    fill("#shop-items", items.length ? '<div class="grid grid--4">' + items.map(function (x) {
      return '<article class="card"><div class="card__media ratio-1x1"><img src="' + esc(x.image) + '" alt="" loading="lazy"></div><div class="card__body"><h3>' + esc(x.name) + "</h3>" + price(x) + buy(x, "Buy now") + "</div></article>";
    }).join("") + "</div>" : "");

    ["#shop-feature", "#shop-chapters", "#shop-items"].forEach(function (id) { var g = $(id); if (g && !g.children.length) g.closest("[data-group]").hidden = true; });
    var any = feat || singles.length || items.length;
    $("#shop-empty").hidden = !!any;
    $("#shop-draft").hidden = !draft;
    fill("#shop-support", supportBtn("btn--primary") + (live(SHOP.store) ? extLink(SHOP.store, "Visit the Fourthwall store", "btn--secondary") : "") + '<a class="btn btn--ghost" href="read.html#v1-c1-p1">Read Chapters 1 to 3 free</a>');
  }


  function contact() {
    var topic = new URLSearchParams(location.search).get("topic");
    var sel = $("#c-topic");
    if (topic && sel) sel.value = topic;
    fill("#contact-email", '<a class="link" href="mailto:' + esc((C.brand || {}).email) + '">' + esc((C.brand || {}).email) + "</a>");
    var form = $("#contact-form");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll("[required]").forEach(function (f) {
        var bad = !f.checkValidity();
        f.setAttribute("aria-invalid", String(bad));
        var err = $("#" + f.id + "-err");
        if (err) err.hidden = !bad;
        if (bad && ok) { f.focus(); ok = false; }
      });
      if (!ok) return;
      // shortcut: no backend yet, so the form opens the visitor's mail app; swap for Formspree or similar at launch.
      var body = "From: " + form.name.value + " <" + form.email.value + ">\n\n" + form.message.value;
      location.href = "mailto:" + (C.brand || {}).email + "?subject=" + encodeURIComponent("Website: " + form.topic.value) + "&body=" + encodeURIComponent(body);
      $("#form-status").textContent = "Your mail app should open with the message ready to send.";
    });
  }

  /* ---------- reader ---------- */
  function reader() {
    var chs = chapters();
    var img = $("#page-img"), sel = $("#page-select"), chSel = $("#chapter-select"), stage = $("#reader-stage");
    var state = { i: 0, p: 1 }; // i: index into released chapters, p: page number
    var reduce = matchMedia("(prefers-reduced-motion: reduce)");
    var patreonBtn = supportBtn("btn--secondary");
    if (!chs.length) { $("#reader-title").textContent = "No chapters are out yet"; return; }

    function hash(i, p) { return "#v1-c" + chs[i].n + "-p" + p; }
    function parse() {
      var m = /v1-c(\d+)-p(\d+)/.exec(location.hash), i = 0, p = 1;
      if (m) { // an unreleased or unknown chapter falls back to Chapter 1
        for (var k = 0; k < chs.length; k++) if (chs[k].n === +m[1]) { i = k; p = +m[2]; }
      }
      state.i = i;
      state.p = Math.min(Math.max(p, 1), chs[i].pages.length);
      if (location.hash !== hash(i, state.p)) history.replaceState(null, "", hash(i, state.p));
    }
    function render(dir) {
      var ch = chs[state.i], next = chs[state.i + 1], prev = chs[state.i - 1];
      $("#reader-title").textContent = "Chapter " + ch.n + ": " + ch.title + (ch.premium ? " (preview)" : "");
      document.title = "Chapter " + ch.n + ", page " + state.p + " | Hectic Adventures";
      sel.innerHTML = ch.pages.map(function (_, k) { return '<option value="' + (k + 1) + '"' + (k + 1 === state.p ? " selected" : "") + ">Page " + (k + 1) + " / " + ch.total + (ch.premium ? " (preview)" : "") + "</option>"; }).join("");
      chSel.value = String(state.i);
      img.alt = "Hectic Adventures Volume 1, Chapter " + ch.n + ", page " + state.p;
      img.src = ch.pages[state.p - 1];
      setProgress(ch.n, state.p);
      // Page turn: 24px slide plus fade, 180ms; opacity only when the reader asks for less motion.
      if (dir && img.animate) {
        img.animate(reduce.matches ? [{ opacity: 0 }, { opacity: 1 }]
          : [{ opacity: 0, transform: "translateX(" + 24 * dir + "px)" }, { opacity: 1, transform: "none" }],
          { duration: 180, easing: "cubic-bezier(.23,1,.32,1)" });
      }
      var last = state.p === ch.pages.length;
      $("#prev").disabled = !prev && state.p === 1;
      $("#next").disabled = last && !next;
      $("#prev-ch").disabled = !prev;
      $("#next-ch").disabled = !next;
      $("#chapter-end").hidden = !last;
      if (last && ch.premium) {
        $("#chapter-end").innerHTML = "<p><b>That's the free preview of Chapter " + ch.n + ".</b> The other " + (ch.total - ch.pages.length) +
          " pages are premium. " + (premiumReady(ch) ? "Continue the adventure with the full chapter." : "They'll be available to buy or through Patreon once those open.") + "</p><div class=\"btn-row\">" + premiumOptions(true, ch) +
          (next ? '<a class="btn btn--ghost" href="' + hash(state.i + 1, 1) + '">Preview Chapter ' + next.n + "</a>" : '<a class="btn btn--ghost" href="comics.html">Back to the library</a>') + "</div>";
      } else if (last) {
        $("#chapter-end").innerHTML = next
          ? "<p>End of Chapter " + ch.n + ".</p><div class=\"btn-row\"><a class=\"btn btn--primary\" href=\"" + hash(state.i + 1, 1) + "\">" + (next.premium ? "Preview" : "Start") + " Chapter " + next.n + ": " + esc(next.title) + "</a>" + patreonBtn + "</div>"
          : "<p>You are up to date. The next chapter is on the way.</p><div class=\"btn-row\">" + patreonBtn.replace("btn--secondary", "btn--primary") + '<a class="btn btn--ghost" href="comics.html">Back to the library</a></div>';
      }
      var after = ch.pages[state.p] || (next && next.pages[0]);
      if (after) (new Image()).src = after;
    }
    function goTo(i, p, dir) {
      history.replaceState(null, "", hash(i, p));
      state.i = i; state.p = p;
      render(dir);
      stage.scrollIntoView({ block: "start" });
    }
    function go(step) {
      var i = state.i, p = state.p + step;
      if (p > chs[i].pages.length) { if (!chs[i + 1]) return; i++; p = 1; }
      if (p < 1) { if (!chs[i - 1]) return; i--; p = chs[i].pages.length; }
      goTo(i, p, step);
    }
    chSel.innerHTML = chs.map(function (c, i) { return '<option value="' + i + '">Chapter ' + c.n + ": " + esc(c.title) + (c.premium ? " (preview)" : "") + "</option>"; }).join("");
    chSel.addEventListener("change", function () { goTo(+this.value, 1, 0); });
    sel.addEventListener("change", function () { history.replaceState(null, "", hash(state.i, this.value)); state.p = +this.value; render(0); });
    $("#prev").addEventListener("click", function () { go(-1); });
    $("#next").addEventListener("click", function () { go(1); });
    $("#prev-ch").addEventListener("click", function () { if (chs[state.i - 1]) goTo(state.i - 1, 1, -1); });
    $("#next-ch").addEventListener("click", function () { if (chs[state.i + 1]) goTo(state.i + 1, 1, 1); });
    img.addEventListener("click", function (e) { var r = img.getBoundingClientRect(); go(e.clientX - r.left < r.width / 3 ? -1 : 1); });
    document.addEventListener("keydown", function (e) {
      if (e.target.closest && e.target.closest("select, input, textarea, button")) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    });
    var x0 = null, y0 = null;
    stage.addEventListener("touchstart", function (e) { if (e.touches.length === 1) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; } else x0 = null; }, { passive: true });
    stage.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1); // horizontal swipes only, so scrolling never turns the page
    });
    window.addEventListener("hashchange", function () { parse(); render(0); });
    var fs = $("#fullscreen"), shell = $(".reader");
    if (fs && shell && shell.requestFullscreen) {
      fs.hidden = false;
      fs.addEventListener("click", function () {
        if (document.fullscreenElement) document.exitFullscreen(); else shell.requestFullscreen().catch(function () {});
      });
      document.addEventListener("fullscreenchange", function () {
        var on = !!document.fullscreenElement;
        fs.setAttribute("aria-pressed", String(on));
        fs.lastChild.textContent = on ? "Exit full screen" : "Full screen";
      });
    }
    parse(); render(0);
  }

  /* ---------- boot ---------- */
  if (shopOpen() || page === "shop") NAV.splice(6, 0, ["shop", "shop.html", "Shop"]);
  renderChrome();
  applyLinks();
  ({ home: home, comics: comics, characters: characters, videos: videos, roblox: roblox, membership: membership, news: news, shop: shop, contact: contact, read: reader }[page] || function () {})();
  tick();
  if (document.querySelector("[data-countdown], [data-countdown-inline]")) setInterval(tick, 1000);
})();
