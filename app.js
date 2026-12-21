const CATS = {"geld": {"label": "Geld", "color": "#F6CB6B", "sub": "Elterngeld, Kindergeld, Sparen", "img": "img/geld.png"}, "aemter": {"label": "Ämter", "color": "#C9B9F7", "sub": "Papiere, Briefe, Urkunden, Aufenthalt", "img": "img/aemter.png"}, "gesund": {"label": "Gesundheit", "color": "#F79E9B", "sub": "Hebamme, Ärzte, Krankenhaus", "img": "img/gesundheit.png"}, "freunde": {"label": "Treffen", "color": "#8FDDB9", "sub": "Andere Eltern kennenlernen", "img": "img/treffen.png"}, "baby": {"label": "Baby", "color": "#95D1F7", "sub": "Kurse, Betreuung,\nSpiel", "img": "img/baby.png"}, "beratung": {"label": "Beratung", "color": "#FBC69B", "sub": "Schwangerschaft, Sorgen, Rechte", "img": "img/schwanger.png"}};
const CK = ["gesund", "geld", "freunde", "aemter", "baby", "beratung"];
const SHORT = { gesund: "Gesundheit", geld: "Geld", freunde: "Treffen", aemter: "Ämter", baby: "Baby", beratung: "Beratung" };
/* Lage auf der schematischen Demo-Karte (x/y in Prozent) aus echten Koordinaten.
   Ausschnitt Bochum: Länge 7,10–7,35, Breite 51,39–51,53. Online-Angebote haben keine Lage. */
function mapX(lon) { return Math.round((lon - 7.10) / 0.25 * 1000) / 10; }
function mapY(lat) { return Math.round((51.53 - lat) / 0.14 * 1000) / 10; }
const OFFERS = window.BB_ANGEBOTE.map((o) => Object.assign({ week: true, stop: "" }, o, { langs: o.langs || "Deutsch" },
  o.lat == null ? { x: null, y: null, online: true } : { x: mapX(o.lon), y: mapY(o.lat), gx: mapX(o.lon), gy: mapY(o.lat), online: false }));
// Viele Angebote liegen im selben Haus (z. B. St. Elisabeth-Hospital): Stecknadeln im Kreis auffächern
(function spreadPins() {
  const groups = [];
  OFFERS.filter((o) => !o.online).forEach((o) => {
    const g = groups.find((gr) => Math.hypot(gr[0].x - o.x, gr[0].y - o.y) < 3);
    if (g) g.push(o); else groups.push([o]);
  });
  groups.filter((g) => g.length > 1).forEach((g) => {
    const cx = g.reduce((a, o) => a + o.x, 0) / g.length, cy = g.reduce((a, o) => a + o.y, 0) / g.length;
    const r = 3 + g.length * 0.5;
    g.forEach((o, i) => { const a = (i / g.length) * 2 * Math.PI - Math.PI / 2; o.x = Math.round((cx + r * Math.cos(a)) * 10) / 10; o.y = Math.round((cy + r * 0.7 * Math.sin(a)) * 10) / 10; });
  });
})();
const FACILITIES = [
  { type: "wickel", x: 48, y: 52 }, { type: "wickel", x: 70, y: 40 }, { type: "wickel", x: 30, y: 30 }, { type: "wickel", x: 62, y: 62 },
  { type: "still", x: 56, y: 44 }, { type: "still", x: 40, y: 60 }, { type: "still", x: 74, y: 70 },
  { type: "wc", x: 44, y: 46 }, { type: "wc", x: 58, y: 56 }, { type: "wc", x: 24, y: 48 }, { type: "wc", x: 66, y: 28 }
];
// Wickelräume, Stillräume und WCs sind in der Demo nur Beispiele (keine echten Orte)
const LAYERS = [["angebote", "Angebote", "#3A1E1E", "A"], ["wickel", "Wickelraum (Beispiel)", "#2C4F86", "W"], ["still", "Stillraum (Beispiel)", "#B4462F", "S"], ["wc", "Barrierefreies WC (Beispiel)", "#1E6B43", "WC"]];
// Stadtteil-Mittelpunkte (ungefähr), umgerechnet auf die Demo-Karte
const DISTRICTS = Object.fromEntries(Object.entries({ "Mitte": [51.4818, 7.2162], "Wattenscheid": [51.4812, 7.1386], "Langendreer": [51.4745, 7.3240], "Linden": [51.4270, 7.1650],
  "Weitmar": [51.4560, 7.1950], "Querenburg": [51.4450, 7.2600], "Gerthe": [51.5200, 7.2700], "Hamme": [51.4930, 7.1920], "Riemke": [51.5110, 7.2210], "Werne": [51.4860, 7.3020] })
  .map(([k, [lat, lon]]) => [k, [mapX(lon), mapY(lat)]]));
const LANGS = [["Deutsch", "de", "Deutsch"], ["English", "en", "Englisch"], ["العربية", "ar", "Arabisch"], ["Türkçe", "tr", "Türkisch"], ["Українська", "uk", "Ukrainisch"], ["Русский", "ru", "Russisch"], ["Kurdî", "ku", "Kurdisch"], ["فارسی", "fa", "Farsi"], ["Français", "fr", "Französisch"], ["Română", "ro", "Rumänisch"]];
const CHIPS = [["free", "Kostenlos"], ["mylang", "In meiner Sprache"], ["near", "Ganz nah (2 km)"], ["easy", "Ohne Anmeldung"]];
const FLANGS = ["Deutsch", "Englisch", "Arabisch", "Türkisch", "Ukrainisch", "Russisch", "Farsi"];
const TODS = [["morgens", "Morgens"], ["mittags", "Mittags"], ["abends", "Abends"]];
const DAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
// [Anzeige, Text, ab Woche bzw. ab Monat]
const TIMELINE_PREG = [["früh", "Hebamme suchen – am besten gleich am Anfang", 0], ["ab Woche 12", "Mutterpass und Vorsorge bei der Frauenärztin", 12], ["ab Woche 25", "Geburtsvorbereitungskurs", 25], ["ab Woche 30", "Klinik anschauen, Kreißsaal-Infoabend", 30], ["ab Woche 34", "Tasche für die Klinik packen", 34]];
const TIMELINE_BABY = [["0–8 Wochen", "Hebamme kommt nach Hause, Geburtsurkunde holen", 0], ["ab 3 Monate", "Babyschwimmen, Krabbelgruppe", 3], ["ab 6 Monate", "Kita-Platz suchen und anmelden", 6], ["12 Monate", "Kita oder Tagesmutter, Spielgruppen", 12]];
const ASKS = window.BB_CHAT;
const RULES = window.BB_CHAT_REGELN;
const SCREENS = ["sprache", "lebenslage", "wohnort", "themen", "liste", "karte", "detail", "merkliste", "chat", "zeit", "menue", "notfall"];
// Leiste unten (in der Mitte sitzt fest "Frag uns"): [Screen, Text, Symbol]
const NAV = [["liste", "Liste", "M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"], ["karte", "Karte", "M3.5 6.5L9 4l6 2.5L20.5 4v13.5L15 20l-6-2.5-5.5 2.5zM9 4v13.5M15 6.5V20"],
  ["zeit", "Zeitplan", "M4 6h16v14H4zM4 10.5h16M8.5 3.5v4M15.5 3.5v4"], ["menue", "Menü", "M4 7h16M4 12h16M4 17h10"]];
const ON = "3px solid #3A1E1E", OFF = "3px solid transparent";

// Luftlinie in km: 1 % Kartenbreite ≈ 0,174 km, 1 % Kartenhöhe ≈ 0,156 km. Online-Angebote zählen als 0 km.
function km(o, me) { const x = o.gx ?? o.x, y = o.gy ?? o.y; return x == null ? 0 : Math.hypot((x - me[0]) * 0.174, (y - me[1]) * 0.156); }
const STORE = "babybochum-demo-v1";
const KEEP = ["lang", "stage", "ssw", "months", "name", "gps", "district", "km", "kmAll", "topics", "saved", "big", "calm", "done"];
function fmtKm(v) { return v < 1 ? Math.max(100, Math.round(v * 10) * 100) + " m" : v.toFixed(1).replace(".", ",") + " km"; }
function tail(n) { const t = (n || "").trim(); return t ? t.charAt(0).toUpperCase() + t.slice(1) : "Bochum"; }

class Component extends DCLogic {
  constructor(props) {
    super(props);
    const base = this.initial();
    // Gespeicherte Angaben (nur auf diesem Gerät, localStorage). Wer schon fertig war, landet direkt bei der Liste.
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(STORE) || "null"); } catch (e) { saved = null; }
    if (saved && !props.start) { KEEP.forEach((k) => { if (k in saved) base[k] = saved[k]; }); base.months = Math.min(12, base.months); if (base.done) base.screen = "liste"; }
    // ?start=chat usw. öffnet einen Screen direkt (Einstiegslinks für die Übergabe), mit Beispieldaten
    if (props.lang) base.lang = props.lang;
    if (SCREENS.includes(props.start)) {
      const st = props.start;
      base.screen = st;
      base.offer = Number(props.offer) || 1;
      base.sheet = props.sheet || null;
      if (st !== "sprache") base.name = base.name || "Noa";
      if (st === "karte") { base.mapSel = 1; base.layers = { angebote: true, wickel: true, wc: true }; }
      if (st === "merkliste" && !Object.keys(base.saved).length) base.saved = { 1: true, 7: true };
      if (st === "chat") base.msgs = [this.startMsg(base.name), { from: "me", text: ASKS[0].q }, { from: "bot", text: ASKS[0].a, id: ASKS[0].id }];
    }
    this.state = base;
  }
  // nach jedem Neuzeichnen: Angaben merken, App-Namen überall setzen
  afterRender() {
    const s = this.state;
    if (s.screen === "liste" && !s.done) { this.setState({ done: true }); return; }
    const keep = {}; KEEP.forEach((k) => { keep[k] = s[k]; });
    try { localStorage.setItem(STORE, JSON.stringify(keep)); } catch (e) { /* privat-Modus: dann eben nicht */ }
    if (window.bbSetAppName) window.bbSetAppName("Baby" + tail(s.name));
    // Arabisch (und später Farsi) von rechts nach links
    const app = document.getElementById("app"), rtl = s.lang === "ar" || s.lang === "fa";
    if (app.getAttribute("dir") !== (rtl ? "rtl" : "ltr")) { app.setAttribute("dir", rtl ? "rtl" : "ltr"); app.setAttribute("lang", s.lang); document.documentElement.lang = s.lang; }
  }
  startMsg(n) { return { from: "bot", text: "Hallo! Ich bin Baby" + tail(n) + ". Was möchtest du wissen? Du kannst schreiben, sprechen oder eine Frage antippen." }; }
  initial() {
    return { screen: "sprache", hist: [], lang: "de", stage: "preg", ssw: 20, months: 3, name: "", gps: false, district: "Mitte", km: 5, kmAll: false,
      topics: {}, chips: {}, fl: {}, fcost: "", ftod: {}, fday: {}, saved: {}, offer: 2, mapSel: null, sheet: null, edit: false,
      layers: { angebote: true }, msgs: null, draft: "", toast: "", read: false, mapView: "map", big: false, calm: false };
  }
  componentWillUnmount() { clearTimeout(this._t); }
  go(to, extra) {
    const s = this.state;
    if (to === s.screen && !extra) { this.setState({ sheet: null }); return; }
    this.setState(Object.assign({ screen: to, hist: s.hist.concat([s.screen]).slice(-40), sheet: null, edit: to === "notfall" && s.edit }, extra || {}));
  }
  back() {
    const h = this.state.hist;
    if (!h.length) { this.setState({ screen: this.state.screen === "sprache" ? "sprache" : "liste", sheet: null }); return; }
    this.setState({ screen: h[h.length - 1], hist: h.slice(0, -1), sheet: null, edit: this.state.screen === "notfall" && this.state.edit });
  }
  toast(msg) {
    this.setState({ toast: msg });
    clearTimeout(this._t);
    this._t = setTimeout(() => this.setState({ toast: "" }), 2800);
  }
  me() { const s = this.state; return s.gps ? DISTRICTS["Mitte"] : (DISTRICTS[s.district] || [50, 50]); }
  myLang() { return (LANGS.find((l) => l[1] === this.state.lang) || LANGS[0])[2]; }
  filtered() {
    const s = this.state, me = this.me();
    const tp = CK.filter((k) => s.topics[k]);
    const fl = FLANGS.filter((l) => s.fl[l]);
    const td = TODS.map((t) => t[0]).filter((t) => s.ftod[t]);
    const dy = DAYS.filter((d) => s.fday[d]);
    const lim = s.chips.near ? 2 : s.km;
    const mine = this.myLang();
    return OFFERS.filter((o) => (!tp.length || tp.includes(o.cat))
      && (!s.stage || o.for.includes(s.stage))
      && (!s.chips.free || o.free) && (!s.chips.easy || o.easy)
      && (!s.chips.mylang || o.langs.includes(mine))
      && (!fl.length || fl.some((l) => o.langs.includes(l)))
      && (!s.fcost || (s.fcost === "free" ? o.free : !o.free))
      && (!td.length || td.includes(o.tod))
      && (!dy.length || !o.day || dy.includes(o.day))
      && (!s.district && !s.gps && !s.chips.near ? true : (s.kmAll && !s.chips.near) || km(o, me) <= lim))
      .sort((a, b) => (a.online - b.online) || (km(a, me) - km(b, me)));
  }
  toggleSave(id) {
    const sv = Object.assign({}, this.state.saved);
    const on = !sv[id];
    if (on) sv[id] = true; else delete sv[id];
    this.setState({ saved: sv });
    this.toast(on ? "Gemerkt. Du findest es in deiner Merkliste." : "Aus der Merkliste entfernt.");
  }
  deco(o) {
    const s = this.state, me = this.me(), sel = s.mapSel === o.id, saved = !!s.saved[o.id];
    const size = sel ? 50 : 38;
    return Object.assign({}, o, {
      color: CATS[o.cat].color, img: CATS[o.cat].img, catLabel: CATS[o.cat].label, catShort: SHORT[o.cat],
      dist: o.online ? "online" : fmtKm(km(o, me)),
      priceBg: o.free ? "#DDF3E6" : "#EFE7FB", priceFg: o.free ? "#1E6B43" : "#4B3A8C",
      onsite: !o.online, mapsUrl: o.online ? "" : "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(o.addr),
      open: () => this.go("detail", { offer: o.id }),
      toggleSave: () => this.toggleSave(o.id),
      savedS: saved ? "true" : "false", heartFill: saved ? "currentColor" : "none", saveLabel: saved ? "Aus Merkliste entfernen" : "Merken",
      pinPick: () => this.setState({ mapSel: o.id }), pinSize: size, pinOff: -size / 2, pinImg: sel ? 36 : 28,
      pinBorder: sel ? "3px solid #3A1E1E" : "3px solid " + CATS[o.cat].color,
      good: o.good.map((g) => ({ txt: g }))
    });
  }
  answer(q, id) {
    let hit = id;
    if (!hit) { const r = RULES.find((x) => x[0].test(q)); hit = r ? r[1] : null; }
    const o = OFFERS.find((x) => x.id === hit);
    const ask = ASKS.find((a) => a.q === q);
    const text = ask ? ask.a : (o ? "Das könnte dir helfen:" : "Danke für deine Frage! Dazu habe ich in der Demo noch keine Antwort. Probier eine der Fragen unten.");
    const msgs = this.state.msgs || [this.startMsg(this.state.name)];
    this.setState({ msgs: msgs.concat([{ from: "me", text: q }, { from: "bot", text, id: o ? o.id : null }]), draft: "" });
  }
  renderVals() {
    window.BB_LANG = window.BB_I18N[this.state.lang] ? this.state.lang : "de";
    const s = this.state;
    const scr = {}, go = {};
    SCREENS.forEach((k) => { scr[k] = s.screen === k; go[k] = () => this.go(k); });
    const list = this.filtered().map((o) => this.deco(o));
    const tp = CK.filter((k) => s.topics[k]);
    const preg = s.stage === "preg", baby = s.stage === "baby";
    const val = preg ? s.ssw : s.months;
    const cur = this.deco(OFFERS.find((o) => o.id === s.offer) || OFFERS[1]);
    const similar = OFFERS.filter((o) => o.id !== cur.id && (o.cat === cur.cat || o.where === cur.where)).slice(0, 2);
    const savedList = OFFERS.filter((o) => s.saved[o.id]).map((o) => this.deco(o));
    const nFilter = Object.keys(s.chips).filter((k) => s.chips[k]).length + FLANGS.filter((l) => s.fl[l]).length + (s.fcost ? 1 : 0)
      + Object.keys(s.ftod).filter((k) => s.ftod[k]).length + Object.keys(s.fday).filter((k) => s.fday[k]).length;
    const me = this.me();
    const sel = s.mapSel ? OFFERS.find((o) => o.id === s.mapSel) : null;
    const n = list.length;
    const demoCall = (what) => () => this.toast("Demo: Hier würde dein Telefon " + what + " anrufen.");
    const langs = {};
    LANGS.forEach(([name, code], i) => { const o = code === s.lang; langs["l" + i] = { on: o, pressed: o ? "true" : "false", border: o ? ON : "1.5px solid #3A1E1E", shadow: o ? "0 4px 0 #3A1E1E" : "0 3px 0 rgba(58,30,30,.25)", pick: () => (code === "de" || window.BB_I18N[code]) ? this.setState({ lang: code }) : this.toast("Diese Sprache kommt bald. Die Demo gibt es erst auf Deutsch und Arabisch.") }; });
    const pill = (o) => ({ pressed: o ? "true" : "false", bg: o ? "#3A1E1E" : "#FFFFFF", fg: o ? "#FFF8EE" : "#3A1E1E" });
    const ring = Math.min(600, 2 * s.km * 22);
    const tl = (preg ? TIMELINE_PREG : TIMELINE_BABY).concat(preg ? [["nach der Geburt", "Elterngeld und Kindergeld beantragen", 99]] : []);
    const nowI = tl.reduce((a, z, i) => z[2] <= val ? i : a, 0);
    const msgs = s.msgs || [this.startMsg(s.name)];
    const nearD = (f) => Object.keys(DISTRICTS).sort((a, b) => Math.hypot(DISTRICTS[a][0] - f.x, DISTRICTS[a][1] - f.y) - Math.hypot(DISTRICTS[b][0] - f.x, DISTRICTS[b][1] - f.y))[0];
    const fac = FACILITIES.filter((f) => s.layers[f.type]).map((f) => { const L = LAYERS.find((x) => x[0] === f.type); const d = km(f, me);
      return { label: L[1], dot: L[2], sym: L[3], where: "Bochum-" + nearD(f), dist: fmtKm(d), _d: d, mapsUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(L[1] + " Bochum " + nearD(f)) }; })
      .sort((a, b) => a._d - b._d);
    const navItem = ([id, label, d]) => { const o = s.screen === id; return { label, d, go: go[id], cur: o ? "page" : "false", bg: o ? "#FFF0CC" : "transparent", fg: o ? "#3A1E1E" : "#6E5B55" }; };
    return {
      s: scr, go,
      back: () => this.back(),
      // Einzelne Angabe ändern (aus Liste, Karte, Zeitplan, Menü): "Fertig" führt zurück, ohne alle Schritte
      first: !s.edit, ctaNext: s.edit ? "Fertig" : "Weiter", ctaStart: s.edit ? "Fertig" : "Los",
      editOrt: () => this.go("wohnort", { edit: true }), editBaby: () => this.go("lebenslage", { edit: true }), editSprache: () => this.go("sprache", { edit: true }),
      nextSprache: () => s.edit ? this.back() : this.go("lebenslage"), nextLebenslage: () => s.edit ? this.back() : this.go("wohnort"), nextWohnort: () => s.edit ? this.back() : this.go("themen"),
      navL: NAV.slice(0, 2).map(navItem), navR: NAV.slice(2).map(navItem),
      appTail: tail(s.name), name: s.name, typeName: (e) => this.setState({ name: e.target.value.replace(/[^\p{L} -]/gu, "").slice(0, 20) }),
      toggleRead: () => { this.setState({ read: !s.read }); this.toast(s.read ? "Vorlesen ist aus." : "Vorlesen ist an. Tippe auf einen Text, dann wird er vorgelesen."); },
      readS: s.read ? "true" : "false", trackBg: s.read ? "#3A1E1E" : "#E6DCCF", knobPos: s.read ? "flex-end" : "flex-start",
      langs, langName: (LANGS.find((l) => l[1] === s.lang) || LANGS[0])[0],
      installHint: () => { const msg = window.bbInstall ? window.bbInstall() : ""; if (msg) this.toast(msg); },
      pick_preg: () => this.setState({ stage: "preg" }), pick_baby: () => this.setState({ stage: "baby" }),
      p_preg: preg ? "true" : "false", p_baby: baby ? "true" : "false", b_preg: preg ? ON : OFF, b_baby: baby ? ON : OFF, o_preg: preg, o_baby: baby,
      stageQ: preg ? "In welcher Woche bist du?" : "Wie alt ist dein Baby?",
      stageVal: val, stageUnit: preg ? "Woche" : (val === 1 ? "Monat" : "Monate"),
      dec: () => preg ? this.setState({ ssw: Math.max(1, s.ssw - 1) }) : this.setState({ months: Math.max(0, s.months - 1) }),
      inc: () => preg ? this.setState({ ssw: Math.min(42, s.ssw + 1) }) : this.setState({ months: Math.min(12, s.months + 1) }),
      stageShort: preg ? s.ssw + ". Woche" : "Baby, " + s.months + " Mon.",
      useGps: () => { this.setState({ gps: !s.gps, district: s.gps ? s.district : "Mitte" }); if (!s.gps) this.toast("Demo: Dein Standort wurde gefunden (Bochum-Mitte)."); },
      gpsS: s.gps ? "true" : "false", gpsBorder: s.gps ? ON : "3px solid transparent", gpsLabel: s.gps ? "Standort: Bochum-Mitte" : "Meinen Standort nutzen",
      districts: Object.keys(DISTRICTS).map((d) => { const o = d === s.district && !s.gps; return Object.assign({ name: d, pick: () => this.setState({ district: d, gps: false }) }, pill(o)); }),
      km: s.km, setKm: (e) => { const v = Math.max(1, Math.min(15, Math.round(Number(e.target.value) || 1))); this.setState({ km: v, kmAll: false }); },
      ringSize: s.kmAll ? 420 : Math.min(104, 14 + s.km * 6), ringOff: -(s.kmAll ? 420 : Math.min(104, 14 + s.km * 6)) / 2,
      kmAllP: pill(!!s.kmAll), toggleKmAll: () => this.setState({ kmAll: !s.kmAll }),
      ringLabel: (s.kmAll ? "Alle Entfernungen ab " : "Umkreis " + s.km + " km um ") + (s.gps ? "Bochum-Mitte" : (s.district ? "Bochum-" + s.district : "ganz Bochum")),
      placeLabel: s.gps ? "Bochum-Mitte" : (s.district ? "Bochum-" + s.district : "ganz Bochum"),
      radiusLabel: !s.district && !s.gps ? "alle Stadtteile" : (s.kmAll && !s.chips.near ? "alle Entfernungen" : "bis " + (s.chips.near ? 2 : s.km) + " km"),
      topicTiles: CK.map((k) => { const o = !!s.topics[k];
        return { label: CATS[k].label, short: SHORT[k], sub: CATS[k].sub, img: CATS[k].img, color: CATS[k].color, on: o, pressed: o ? "true" : "false", border: o ? ON : OFF,
          ring: o ? "3px solid #3A1E1E" : "2px solid " + CATS[k].color, toggle: () => this.setState({ topics: Object.assign({}, s.topics, { [k]: !o }) }) }; }),
      themenCta: tp.length ? n + (n === 1 ? " Angebot" : " Angebote") + " zeigen" : "Alle Angebote zeigen",
      offers: list, noOffers: n === 0, countLabel: n + (n === 1 ? " Angebot" : " Angebote"),
      mapOffers: s.layers.angebote ? list.filter((o) => !o.online) : [],
      chips: CHIPS.map(([id, label]) => { const o = !!s.chips[id]; return { label: id === "mylang" ? "In meiner Sprache (" + this.myLang() + ")" : label, pressed: o ? "true" : "false", bg: o ? "#FFF0CC" : "#FFFFFF",
        toggle: () => this.setState({ chips: Object.assign({}, s.chips, { [id]: !o }) }) }; }),
      filterBadge: nFilter ? " · " + nFilter : "",
      activeFilters: [].concat(
        CHIPS.filter(([id]) => s.chips[id]).map(([id, label]) => ({ label: id === "mylang" ? "In meiner Sprache (" + this.myLang() + ")" : label, remove: () => this.setState({ chips: Object.assign({}, s.chips, { [id]: false }) }) })),
        FLANGS.filter((l) => s.fl[l]).map((l) => ({ label: l, remove: () => this.setState({ fl: Object.assign({}, s.fl, { [l]: false }) }) })),
        s.fcost ? [{ label: s.fcost === "free" ? "Kostenlos" : "Kostet etwas", remove: () => this.setState({ fcost: "" }) }] : [],
        TODS.filter(([id]) => s.ftod[id]).map(([id, label]) => ({ label, remove: () => this.setState({ ftod: Object.assign({}, s.ftod, { [id]: false }) }) })),
        DAYS.filter((d) => s.fday[d]).map((d) => ({ label: d, remove: () => this.setState({ fday: Object.assign({}, s.fday, { [d]: false }) }) }))),
      noActive: nFilter === 0,
      fQuick: CHIPS.filter(([id]) => id === "easy").map(([id, label]) => Object.assign({ label: id === "mylang" ? "In meiner Sprache (" + this.myLang() + ")" : label, toggle: () => this.setState({ chips: Object.assign({}, s.chips, { [id]: !s.chips[id] }) }) }, pill(!!s.chips[id]))),
      openFilter: () => this.setState({ sheet: "filter" }), closeSheet: () => this.setState({ sheet: null }),
      sheetFilter: s.sheet === "filter", sheetKontakt: s.sheet === "kontakt",
      resetFilters: () => this.setState({ chips: {}, topics: {}, fl: {}, fcost: "", ftod: {}, fday: {} }),
      fLangs: FLANGS.map((l) => Object.assign({ label: l, toggle: () => this.setState({ fl: Object.assign({}, s.fl, { [l]: !s.fl[l] }) }) }, pill(!!s.fl[l]))),
      fCost: [["free", "Kostenlos"], ["paid", "Kostet etwas"]].map(([id, label]) => Object.assign({ label, toggle: () => this.setState({ fcost: s.fcost === id ? "" : id }) }, pill(s.fcost === id))),
      fTod: TODS.map(([id, label]) => Object.assign({ label, toggle: () => this.setState({ ftod: Object.assign({}, s.ftod, { [id]: !s.ftod[id] }) }) }, pill(!!s.ftod[id]))),
      fDays: DAYS.map((d) => Object.assign({ label: d, toggle: () => this.setState({ fday: Object.assign({}, s.fday, { [d]: !s.fday[d] }) }) }, pill(!!s.fday[d]))),
      layers: LAYERS.map(([id, label, dot, sym]) => { const o = !!s.layers[id]; return { label, dot, sym, pressed: o ? "true" : "false", bg: o ? "#FFF0CC" : "#FFFFFF",
        toggle: () => this.setState({ layers: Object.assign({}, s.layers, { [id]: !o }) }) }; }),
      facilities: FACILITIES.filter((f) => s.layers[f.type]).map((f) => { const L = LAYERS.find((x) => x[0] === f.type); return { x: f.x, y: f.y, dot: L[2], sym: L[3], label: L[1] }; }),
      me: { x: me[0], y: me[1] }, mapRing: ring, mapRingOff: -ring / 2,
      hasMapSel: !!sel, noMapSel: !sel, mapSel: sel ? this.deco(sel) : cur, closeMapSel: () => this.setState({ mapSel: null }),
      d: Object.assign({}, cur, { similar: similar.map((o) => this.deco(o)) }),
      toggleSaveD: () => this.toggleSave(cur.id),
      share: () => this.toast("Demo: Link kopiert. Du kannst ihn jetzt z. B. per WhatsApp schicken."),
      report: () => this.toast("Danke! Wir prüfen das Angebot. (Demo)"),
      openKontakt: () => this.setState({ sheet: "kontakt" }),
      kCall: () => this.toast(cur.tel ? "Demo: Hier würdest du " + cur.tel + " anrufen." : "Für dieses Angebot ist keine Telefonnummer hinterlegt."),
      kMail: () => this.toast("Demo: Hier würde sich dein E-Mail-Programm öffnen."),
      kWeb: () => { if (cur.url) window.open(cur.url, "_blank", "noopener"); else this.toast("Für dieses Angebot ist keine Website hinterlegt."); },
      savedOffers: savedList, hasSaved: savedList.length > 0, noSaved: savedList.length === 0,
      savedLabel: savedList.length ? savedList.length + (savedList.length === 1 ? " gemerktes Angebot" : " gemerkte Angebote") : "Hier sammelst du Angebote für später.",
      timeline: tl.map(([when, what], i) => ({ when, what, now: i === nowI, bg: i === nowI ? "#3A1E1E" : "#FFF0CC", fg: i === nowI ? "#FFF8EE" : "#3A1E1E", card: i === nowI ? "#FFF0CC" : "#FFFFFF", line: i === nowI ? "1.5px solid #3A1E1E" : "1.5px solid #ECE3D8" })),
      msgs: msgs.map((m) => { const o = m.id ? OFFERS.find((x) => x.id === m.id) : null;
        return { me: m.from === "me", bot: m.from === "bot", text: m.text, card: !!o, title: o ? o.t : "", meta: o ? SHORT[o.cat] + " · " + o.when + " · " + o.where + " · " + o.price : "",
          color: o ? CATS[o.cat].color : "#FFFFFF", img: o ? CATS[o.cat].img : "", open: () => o && this.go("detail", { offer: o.id }) }; }),
      asks: ASKS.map((a) => ({ q: a.q, send: () => this.answer(a.q, a.id) })),
      draft: s.draft, typed: (e) => this.setState({ draft: e.target.value }),
      sendDraft: () => { const t = (s.draft || "").trim(); if (t) this.answer(t); },
      mic: () => this.toast("Demo: Sprich jetzt. In der fertigen App wird deine Frage aufgeschrieben."),
      about: () => this.toast("Baby" + tail(s.name) + ": Angebote rund um Schwangerschaft, Geburt und das erste Jahr in Bochum."),
      legal: () => this.toast("Demo: Diese Seite gibt es in der fertigen App."),
      impressum: () => { location.href = "impressum.html"; }, datenschutz: () => { location.href = "datenschutz.html"; },
      restart: () => { try { localStorage.removeItem(STORE); } catch (e) { /* egal */ } this.setState(this.initial()); },
      call112: demoCall("112"), call117: demoCall("116 117"), callHT: demoCall("das Hilfetelefon 0800 40 40 020"), call110: demoCall("110"), call116: demoCall("116 016"),
      callKlinik: () => this.toast("Demo: Hier würdest du das St. Elisabeth-Hospital anrufen (0234 509-8264)."),
      hasToast: !!s.toast, toast: s.toast,
      mvMap: s.mapView !== "list", mvList: s.mapView === "list",
      mvMapS: s.mapView !== "list" ? "true" : "false", mvListS: s.mapView === "list" ? "true" : "false",
      mvMapBg: s.mapView !== "list" ? "#3A1E1E" : "transparent", mvMapFg: s.mapView !== "list" ? "#FFF8EE" : "#3A1E1E",
      mvListBg: s.mapView === "list" ? "#3A1E1E" : "transparent", mvListFg: s.mapView === "list" ? "#FFF8EE" : "#3A1E1E",
      showMap: () => this.setState({ mapView: "map" }), showList: () => this.setState({ mapView: "list" }),
      mapOfferCount: s.layers.angebote ? list.filter((o) => !o.online).length : 0,
      facList: fac, hasFac: fac.length > 0, facCount: fac.length,
      toggleBig: () => this.setState({ big: !s.big }), bigS: s.big ? "true" : "false", bigTrack: s.big ? "#3A1E1E" : "#E6DCCF", bigKnob: s.big ? "flex-end" : "flex-start",
      toggleCalm: () => this.setState({ calm: !s.calm }), calmS: s.calm ? "true" : "false", calmTrack: s.calm ? "#3A1E1E" : "#E6DCCF", calmKnob: s.calm ? "flex-end" : "flex-start",
      motionAttr: s.calm ? "off" : "on",
      zoomV: s.big ? 1.3 : 1, zW: s.big ? 300 : 390, zH: Math.round((window.BB_APP_H || 844) / (s.big ? 1.3 : 1)), zOver: "auto"
    };
  }
}

