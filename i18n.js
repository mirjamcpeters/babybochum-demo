/* Übersetzung der Demo. Deutsch ist die Grundsprache; für andere Sprachen
   steht in window.BB_I18N[code] ein Wörterbuch "deutscher Text" -> Übersetzung
   und eine Liste von Mustern für Texte mit Zahlen. Fehlt eine Übersetzung,
   bleibt der deutsche Text stehen. */
(function () {
  window.BB_I18N = window.BB_I18N || {};
  window.BB_LANG = "de";
  window.BB_SEEN = new Set(); // nur zum Sammeln fehlender Texte (Entwicklung)
  window.dcT = function (s) {
    if (window.BB_LANG === "de") { if (window.BB_COLLECT) window.BB_SEEN.add(s); return s; }
    var d = window.BB_I18N[window.BB_LANG];
    if (!d) return s;
    if (Object.prototype.hasOwnProperty.call(d.words, s)) return d.words[s];
    for (var i = 0; i < d.patterns.length; i++) {
      var p = d.patterns[i], m = s.match(p[0]);
      if (m) return typeof p[1] === "function" ? p[1].apply(null, m) : s.replace(p[0], p[1]);
    }
    if (window.BB_COLLECT) window.BB_SEEN.add(s);
    return s;
  };
})();
