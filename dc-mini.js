/*
 * dc-mini.js – kleine Laufzeit für die BabyBochum-Demo.
 *
 * Das Workshop-Design wurde als "Design Component" gebaut: HTML-Vorlage mit
 * {{ platzhaltern }}, <sc-if value="…"> und <sc-for list="…" as="x">, dazu eine
 * Klasse "Component extends DCLogic" mit state, setState() und renderVals().
 * Diese Datei macht daraus eine eigenständige Seite ohne Framework:
 *   1. Vorlage aus <template id="dc"> lesen,
 *   2. bei jeder Änderung neu aufbauen und in die Seite einarbeiten (morph),
 *   3. Klicks und Eingaben an die Funktionen aus renderVals() weiterreichen.
 * Für die echte App wird das durch das Framework des Entwicklers ersetzt.
 */
(function () {
  "use strict";

  var comp = null, scheduled = false, root = null, tpl = null;

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (patch) {
    var p = typeof patch === "function" ? patch(this.state) : patch;
    this.state = Object.assign({}, this.state, p);
    schedule();
  };
  window.DCLogic = DCLogic;

  /* Übersetzung: window.dcT(text) liefert den Text in der gewählten Sprache (siehe i18n.js).
     Leerraum am Rand bleibt erhalten, damit das Layout gleich bleibt. */
  var TR_ATTR = { "aria-label": 1, placeholder: 1, alt: 1, title: 1 };
  var noTr = 0; // > 0: innerhalb eines Elements mit eigenem lang= oder translate="no" (z. B. die Sprachknöpfe)
  function tr(s) {
    if (noTr > 0 || !window.dcT || typeof s !== "string" || !/[A-Za-zÄÖÜäöüß]/.test(s)) return s;
    var m = s.match(/^(\s*)([\s\S]*?)(\s*)$/);
    var out = window.dcT(m[2]);
    return out === m[2] ? s : m[1] + out + m[3];
  }

  var WHOLE = /^\{\{\s*([^}]+?)\s*\}\}$/;
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;

  function literal(p) {
    if (p === "true") return { v: true };
    if (p === "false") return { v: false };
    if (p === "null") return { v: null };
    if (/^-?\d+(\.\d+)?$/.test(p)) return { v: Number(p) };
    return null;
  }
  function lookup(scope, path) {
    var lit = literal(path);
    if (lit) return lit.v;
    var parts = path.split("."), v = scope;
    for (var i = 0; i < parts.length; i++) {
      if (v == null) return undefined;
      v = v[parts[i]];
    }
    return v;
  }
  function evalAttr(str, scope) {
    var m = str.match(WHOLE);
    if (m) return lookup(scope, m[1]);
    return str.replace(HOLE, function (_, p) { var v = lookup(scope, p); return v == null ? "" : String(v); });
  }

  /* Vorlage -> frische DOM-Knoten (noch nicht in der Seite) */
  function build(node, scope, out, key) {
    if (node.nodeType === 3) {
      var raw = node.nodeValue.indexOf("{{") < 0 ? node.nodeValue : evalAttr(node.nodeValue, scope);
      var t = document.createTextNode(tr(raw));
      t.__k = key; out.push(t); return;
    }
    if (node.nodeType !== 1) return;
    var tag = node.localName, i, c;
    if (tag === "sc-if") {
      if (evalAttr(node.getAttribute("value") || "", scope)) {
        var k = "if:" + node.getAttribute("value");
        for (i = 0; i < node.childNodes.length; i++) build(node.childNodes[i], scope, out, k);
      }
      return;
    }
    if (tag === "sc-for") {
      var list = evalAttr(node.getAttribute("list") || "", scope) || [];
      var as = node.getAttribute("as") || "item";
      for (var j = 0; j < list.length; j++) {
        var sc = Object.create(scope); sc[as] = list[j];
        for (i = 0; i < node.childNodes.length; i++) build(node.childNodes[i], sc, out, "for:" + node.getAttribute("list") + ":" + j);
      }
      return;
    }
    var keep = node.hasAttribute("lang") || node.getAttribute("translate") === "no";
    if (keep) noTr++;
    var el = document.createElementNS(node.namespaceURI, tag);
    el.__h = {}; el.__k = key;
    for (i = 0; i < node.attributes.length; i++) {
      var a = node.attributes[i], name = a.name;
      if (name.indexOf("hint-") === 0) continue;
      if (/^on[a-z]+$/.test(name)) {
        var fn = evalAttr(a.value, scope);
        if (typeof fn === "function") el.__h[name.slice(2)] = fn;
        continue;
      }
      var v = evalAttr(a.value, scope);
      if (v === false || v == null) continue;
      if (TR_ATTR[name] && typeof v === "string") v = tr(v);
      el.setAttribute(name, v === true ? "" : String(v));
    }
    var kids = [];
    for (i = 0; i < node.childNodes.length; i++) build(node.childNodes[i], scope, kids);
    for (i = 0; i < kids.length; i++) el.appendChild(kids[i]);
    if (tag === "input" || tag === "textarea") el.value = el.getAttribute("value") || "";
    if (keep) noTr--;
    out.push(el);
  }

  /* frische Knoten in die bestehende Seite einarbeiten: Fokus, Scrollstand und
     Eingaben bleiben erhalten, solange sich das Element nicht ändert */
  function same(o, n) {
    if (o.nodeType !== n.nodeType || o.__k !== n.__k) return false;
    return o.nodeType !== 1 || (o.namespaceURI === n.namespaceURI && o.localName === n.localName);
  }
  function morphChildren(parent, fresh) {
    var old = Array.prototype.slice.call(parent.childNodes);
    for (var i = 0; i < fresh.length; i++) {
      var n = fresh[i], o = old[i];
      if (!o) { parent.appendChild(n); continue; }
      if (!same(o, n)) { parent.replaceChild(n, o); continue; }
      if (o.nodeType === 3) { if (o.nodeValue !== n.nodeValue) o.nodeValue = n.nodeValue; continue; }
      morphEl(o, n);
    }
    for (var j = fresh.length; j < old.length; j++) parent.removeChild(old[j]);
  }
  function morphEl(o, n) {
    var i, a, attrs = Array.prototype.slice.call(o.attributes);
    for (i = 0; i < attrs.length; i++) if (!n.hasAttribute(attrs[i].name)) o.removeAttribute(attrs[i].name);
    for (i = 0; i < n.attributes.length; i++) {
      a = n.attributes[i];
      if (o.getAttribute(a.name) !== a.value) o.setAttribute(a.name, a.value);
    }
    o.__h = n.__h;
    if (o.localName === "input" || o.localName === "textarea") {
      var v = n.getAttribute("value") || "";
      if (o.value !== v) o.value = v;
    }
    morphChildren(o, Array.prototype.slice.call(n.childNodes));
  }

  function render() {
    scheduled = false;
    var vals = comp.renderVals();
    var fresh = [];
    var kids = tpl.content.childNodes;
    for (var i = 0; i < kids.length; i++) build(kids[i], vals, fresh);
    morphChildren(root, fresh);
    if (typeof comp.afterRender === "function") comp.afterRender();
  }
  function schedule() {
    if (scheduled || !comp) return;
    scheduled = true;
    (window.requestAnimationFrame || setTimeout)(render);
  }
  window.dcRerender = schedule;

  /* Ereignisse: ein Zuhörer an der Wurzel, Handler hängen an den Elementen */
  function handler(type) {
    return function (e) {
      var el = e.target;
      while (el && el !== root.parentNode) {
        if (el.__h && el.__h[type]) { el.__h[type](e); return; }
        el = el.parentNode;
      }
    };
  }
  function isTyping(t) {
    return t && (t.localName === "textarea" || (t.localName === "input" && !/^(checkbox|radio|file)$/.test(t.type)));
  }

  window.dcMount = function (Component, mountEl, props) {
    tpl = document.getElementById("dc");
    root = mountEl;
    comp = new Component(props || {});
    window.dcApp = comp; // zum Testen in der Konsole
    root.addEventListener("click", handler("click"));
    var onChange = handler("change");
    // wie bei React: onChange feuert bei Texteingaben schon beim Tippen
    root.addEventListener("input", function (e) { if (isTyping(e.target)) onChange(e); });
    root.addEventListener("change", function (e) { if (!isTyping(e.target)) onChange(e); });
    root.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && e.target.localName === "input" && e.target.__h && e.target.__h.enter) e.target.__h.enter(e);
    });
    render();
    return comp;
  };
})();
