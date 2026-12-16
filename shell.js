/*
 * shell.js – alles rund um die Demo, was nicht im Workshop-Design steckt:
 * Größe an den Bildschirm anpassen, "Als App speichern", App-Name nach dem Baby.
 */
(function () {
  "use strict";

  /* ---- Größe ---------------------------------------------------------- */
  // Handy: volle Breite, Höhe = Bildschirmhöhe. Großer Bildschirm: Handy in der Mitte.
  window.bbFit = function () {
    var W = document.documentElement.clientWidth || window.innerWidth, H = window.innerHeight;
    var desk = W >= 640;
    var s, h;
    if (desk) { s = Math.min(1, (H - 90) / 844); h = 844; }
    else { s = W / 390; h = Math.max(480, Math.floor(H / s)); }
    document.documentElement.style.setProperty("--s", String(s));
    document.documentElement.style.setProperty("--app-h", h + "px");
    document.body.classList.toggle("desk", desk);
    window.BB_APP_H = h;
    if (window.dcRerender) window.dcRerender();
  };
  window.addEventListener("resize", function () { window.bbFit(); });

  /* ---- Als App speichern ---------------------------------------------- */
  var deferred = null;
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; });
  window.bbInstall = function () {
    if (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone) return "Die App ist schon auf deinem Startbildschirm.";
    if (deferred) { deferred.prompt(); deferred = null; return ""; }
    if (/iphone|ipad|ipod/i.test(navigator.userAgent)) return "Tippe unten auf „Teilen“ und dann auf „Zum Home-Bildschirm“.";
    return "Öffne das Menü deines Browsers und tippe auf „App installieren“ oder „Zum Startbildschirm hinzufügen“.";
  };

  /* ---- App-Name nach dem Baby: BabyNoel, BabyNoa … -------------------- */
  var current = "BabyBochum";
  window.bbSetAppName = function (name) {
    if (name === current) return;
    current = name;
    document.title = name;
    var apple = document.getElementById("appletitle");
    if (apple) apple.setAttribute("content", name);
    // Neues Manifest mit dem Namen, damit "Als App speichern" diesen Namen nimmt
    var base = location.href.replace(/[?#].*$/, "").replace(/[^/]*$/, "");
    var manifest = {
      name: name, short_name: name, lang: "de",
      start_url: base, scope: base, display: "standalone",
      background_color: "#F6CB6B", theme_color: "#F6CB6B",
      icons: [
        { src: base + "img/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any maskable" },
        { src: base + "img/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" }
      ]
    };
    var link = document.getElementById("manifest");
    if (link) link.setAttribute("href", "data:application/manifest+json;charset=utf-8," + encodeURIComponent(JSON.stringify(manifest)));
  };

  /* ---- Sonstiges ------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    var st = document.getElementById("stand");
    if (st) st.textContent = window.BB_STAND || "";
  });
  // Service Worker: holt immer zuerst die neueste Version, offline die gespeicherte
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(function () { /* ohne geht es auch */ });
  }
})();
