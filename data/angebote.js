/*
 * Angebote für die BabyBochum-Demo.
 * Stand: 15.12.2026. Öffentlich zugängliche Angaben, Quelle steht bei jedem Eintrag ("quelle").
 * Ohne Gewähr: Zeiten und Nummern können sich ändern. Vor einem echten Einsatz prüfen.
 *
 * Felder (für die Übergabe):
 *   id        eindeutige Nummer
 *   t         Titel des Angebots
 *   cat       Kategorie: gesund | beratung | geld | aemter | freunde | baby
 *   org       Anbieter
 *   addr      Adresse ("Online" = kein Ort)
 *   where     Stadtteil
 *   lat, lon  ungefähre Lage (von Hand gesetzt, nicht geokodiert)
 *   when      kurze Zeitangabe für die Liste;  whenLong  ausführlich
 *   day       Wochentag für den Filter (Mo..So, leer = mit Termin / verschieden)
 *   tod       Tageszeit für den Filter: morgens | mittags | abends
 *   price     Kostenangabe als Text;  free  kostenlos ja/nein
 *   easy      ohne Anmeldung ja/nein
 *   for       Zielgruppe für den Filter: preg (schwanger) und/oder baby
 *   forTxt    Zielgruppe als Text;  langs  Sprachen als Text (leer = nicht angegeben)
 *   desc      Beschreibung in einfacher Sprache;  good  "Gut zu wissen"-Punkte
 *   stop      Hinweis zum Weg
 *   url, tel  Kontakt laut Quelle
 *   quelle    Seite, von der die Angaben stammen
 * x/y (Lage auf der schematischen Demo-Karte) rechnet app.js aus lat/lon.
 */
window.BB_STAND = "15.12.2026";

window.BB_ANGEBOTE = [
  { id: 1, t: "Kreißsaal-Infoveranstaltung „Geburt im Eli“", cat: "gesund", org: "St. Elisabeth-Hospital (Katholisches Klinikum Bochum)",
    addr: "Bleichstraße 15, 44787 Bochum", where: "Mitte", lat: 51.4787, lon: 7.2205,
    when: "Di 16:00", day: "Di", tod: "mittags", whenLong: "1., 3. und 4. Dienstag im Monat um 16 Uhr vor Ort; 2. Dienstag um 19 Uhr online",
    price: "Kostenlos", free: true, easy: false, for: ["preg"], forTxt: "Werdende Eltern", langs: "",
    desc: "Die Geburtsklinik stellt sich vor: Kreißsaal, Frauenklinik und die Station für Frühgeborene. Du kannst alle Fragen zur Geburt stellen. Die Anmeldung läuft über das Familienforum Ruhr.",
    good: ["Auch online möglich", "Anmeldung nötig", "Begleitperson willkommen"],
    stop: "Mitten in der Innenstadt", url: "https://www.klinikum-bochum.de/geburt.html", tel: "0234 509-8264",
    quelle: "https://www.klinikum-bochum.de/geburt.html" },

  { id: 2, t: "Hebammensprechstunde", cat: "gesund", org: "St. Elisabeth-Hospital (Katholisches Klinikum Bochum)",
    addr: "Bleichstraße 15, 44787 Bochum", where: "Mitte", lat: 51.4790, lon: 7.2199,
    when: "Mit Termin", day: "", tod: "morgens", whenLong: "Termin kurz telefonisch vereinbaren",
    price: "Kostenlos", free: true, easy: false, for: ["preg"], forTxt: "Schwangere mit Fragen zu Schwangerschaft und Geburt", langs: "",
    desc: "Eine Hebamme berät dich persönlich oder am Telefon zu Schwangerschaft und Geburt. Ruf einfach an und mach einen Termin. Eine Liste mit Hebammen bekommst du per E-Mail.",
    good: ["Auch am Telefon", "Hebammenliste per E-Mail", "Kostenlos"],
    stop: "Mitten in der Innenstadt", url: "https://www.klinikum-bochum.de/geburt.html", tel: "0234 509-8264",
    quelle: "https://www.klinikum-bochum.de/geburt.html" },

  { id: 3, t: "Hebamme finden: Hebammen in Bochum", cat: "gesund", org: "Verzeichnis der Hebammen in Bochum",
    addr: "Online", where: "ganz Bochum", lat: null, lon: null,
    when: "Online", day: "", tod: "morgens", whenLong: "Jederzeit online",
    price: "Kostenlos", free: true, easy: true, for: ["preg", "baby"], forTxt: "Schwangere und Eltern mit Baby", langs: "",
    desc: "Hier findest du Hebammen in Bochum. Such dir am besten früh in der Schwangerschaft eine Hebamme. Sie hilft dir auch nach der Geburt zu Hause.",
    good: ["Früh suchen lohnt sich", "Hebamme zahlt die Krankenkasse", "Auch für die Zeit nach der Geburt"],
    stop: "Online", url: "https://www.hebammen-in-bochum.de", tel: "",
    quelle: "https://www.klinikum-bochum.de/geburt.html (Verweis)" },

  { id: 4, t: "Stillambulanz", cat: "gesund", org: "St. Elisabeth-Hospital (Katholisches Klinikum Bochum)",
    addr: "Station 17, Bleichstraße 15, 44787 Bochum", where: "Mitte", lat: 51.4784, lon: 7.2210,
    when: "Mo–Fr 8:00", day: "", tod: "morgens", whenLong: "Montag bis Freitag, 8 bis 13 Uhr",
    price: "30 € (kostenlos nach Geburt im Eli)", free: false, easy: false, for: ["baby"], forTxt: "Mütter mit Fragen zum Stillen", langs: "",
    desc: "Die Stillambulanz hilft bei Fragen und Problemen beim Stillen und bei Babynahrung. Wer im St. Elisabeth-Hospital entbunden hat, zahlt nichts. Alle anderen zahlen einmal 30 Euro.",
    good: ["Hilfe bei Stillproblemen", "Auch zu Babynahrung", "Station 17"],
    stop: "Mitten in der Innenstadt", url: "https://www.klinikum-bochum.de/geburt.html", tel: "",
    quelle: "https://www.klinikum-bochum.de/geburt.html" },

  { id: 5, t: "Geburtshilfe im Augusta", cat: "gesund", org: "Augusta-Kranken-Anstalt, Frauenheilkunde und Geburtshilfe",
    addr: "Bergstraße 26, 44791 Bochum", where: "Mitte", lat: 51.4895, lon: 7.2240,
    when: "Mit Termin", day: "", tod: "morgens", whenLong: "Termine und Infoabende bitte direkt erfragen",
    price: "Kasse zahlt", free: true, easy: false, for: ["preg"], forTxt: "Schwangere, die eine Klinik für die Geburt suchen", langs: "",
    desc: "Eine Geburtsklinik in der Bochumer Innenstadt. Frag dort nach einem Termin zum Kennenlernen. So weißt du vorher, wohin du zur Geburt fährst.",
    good: ["Klinik vorher anschauen", "Anmeldung zur Geburt", "Begleitperson fragen"],
    stop: "Nördliche Innenstadt", url: "", tel: "0234 517-2701",
    quelle: "https://dkgev-en.deutsches-krankenhaus-verzeichnis.de/app/portrait/c19b80c703363b69/department/5/start" },

  { id: 6, t: "Babylotsinnen in der Geburtsklinik", cat: "beratung", org: "St. Elisabeth-Hospital mit der Universitätskinderklinik Bochum",
    addr: "Entbindungsstation, Bleichstraße 15, 44787 Bochum", where: "Mitte", lat: 51.4782, lon: 7.2200,
    when: "Täglich", day: "", tod: "mittags", whenLong: "Täglich auf der Entbindungsstation",
    price: "Kostenlos", free: true, easy: true, for: ["preg", "baby"], forTxt: "Eltern rund um die Geburt", langs: "",
    desc: "Babylotsinnen helfen dir bei Alltagsfragen rund um die Geburt. Zum Beispiel bei der Suche nach einer Hebamme, beim Elterngeld oder Kindergeld und bei Kursen. Das Gespräch ist freiwillig.",
    good: ["Hilfe bei Elterngeld und Kindergeld", "Direkt in der Klinik", "Freiwillig und kostenlos"],
    stop: "Mitten in der Innenstadt", url: "https://www.klinikum-bochum.de/geburt.html", tel: "",
    quelle: "https://www.klinikum-bochum.de/geburt.html" },

  { id: 7, t: "Schwangerschaftsberatung", cat: "beratung", org: "donum vitae Bochum e. V.",
    addr: "Dorstener Straße 135–137, 44809 Bochum", where: "Hamme", lat: 51.4980, lon: 7.2050,
    when: "Mit Termin", day: "", tod: "morgens", whenLong: "Mo–Do 8 bis 16 Uhr, Fr 8 bis 13 Uhr, Termin per Telefon oder E-Mail",
    price: "Kostenlos", free: true, easy: false, for: ["preg", "baby"], forTxt: "Schwangere, Mütter, Väter und Co-Mütter", langs: "",
    desc: "Hier bekommst du Beratung zu Schwangerschaft, Familie und Kinderwunsch. Das Gespräch ist vertraulich und auf Wunsch anonym. Melde dich per Telefon oder E-Mail.",
    good: ["Auf Wunsch anonym", "Vertraulich", "Auch für Väter"],
    stop: "Dorstener Straße", url: "https://www.donumvitae-bochum.de/allgemeine-schwangerenberatung/", tel: "0234 6408904",
    quelle: "https://www.donumvitae-bochum.de/" },

  { id: 8, t: "Beratung bei pro familia", cat: "beratung", org: "pro familia Beratungsstelle Bochum",
    addr: "Bongardstraße 25, 44787 Bochum", where: "Mitte", lat: 51.4819, lon: 7.2163,
    when: "Mit Termin", day: "", tod: "mittags", whenLong: "Termine bitte direkt erfragen",
    price: "Kostenlos", free: true, easy: false, for: ["preg", "baby"], forTxt: "Schwangere, Eltern und Paare", langs: "Deutsch, Englisch",
    desc: "pro familia berät vertraulich zu Schwangerschaft, Partnerschaft und Familie. Die Beratung gibt es auf Deutsch und Englisch. Ruf an oder schreib eine E-Mail für einen Termin.",
    good: ["Vertraulich", "Auch auf Englisch", "In der Innenstadt"],
    stop: "Nahe Bochum Hauptbahnhof", url: "https://www.profamilia.de/angebote-vor-ort/nordrhein-westfalen/beratungsstelle-bochum", tel: "0234 12320",
    quelle: "https://www.profamilia.de/beratung/unsere-beratungsstellen" },

  { id: 9, t: "Geld aus der Bundesstiftung Mutter und Kind", cat: "geld", org: "donum vitae Bochum e. V.",
    addr: "Dorstener Straße 135–137, 44809 Bochum", where: "Hamme", lat: 51.4983, lon: 7.2044,
    when: "Mit Termin", day: "", tod: "morgens", whenLong: "Mo–Do 8 bis 16 Uhr, Fr 8 bis 13 Uhr, Termin vereinbaren",
    price: "Kostenlos", free: true, easy: false, for: ["preg"], forTxt: "Schwangere mit wenig Geld", langs: "",
    desc: "Wenn du in der Schwangerschaft wenig Geld hast, kannst du Geld aus der Bundesstiftung Mutter und Kind bekommen. Den Antrag stellst du bei einer Beratungsstelle. Dort helfen sie dir auch bei anderen Familienleistungen.",
    good: ["Antrag vor der Geburt stellen", "Hilfe beim Ausfüllen", "Kostenlos"],
    stop: "Dorstener Straße", url: "https://www.donumvitae-bochum.de/", tel: "0234 6408904",
    quelle: "https://www.donumvitae-bochum.de/" },

  { id: 10, t: "Elterngeld beantragen", cat: "geld", org: "Gemeinsames Versorgungsamt der Städte Dortmund, Bochum und Hagen",
    addr: "Online", where: "ganz Bochum", lat: null, lon: null,
    when: "Online", day: "", tod: "morgens", whenLong: "Antrag online oder auf Papier, nach der Geburt",
    price: "Kostenlos", free: true, easy: true, for: ["preg", "baby"], forTxt: "Alle, die Elterngeld beantragen", langs: "",
    desc: "Für Bochum ist das gemeinsame Versorgungsamt in Dortmund zuständig. Den Antrag stellst du nach der Geburt. Du brauchst dafür die Geburtsurkunde deines Babys.",
    good: ["Nach der Geburt beantragen", "Geburtsurkunde bereithalten", "Hilfe: Babylotsinnen und Beratungsstellen"],
    stop: "Online", url: "https://www.dortmund.de/services/elterngeld.html", tel: "",
    quelle: "https://www.dortmund.de/themen/kinder-jugendliche-und-familie/elterngeld/" },

  { id: 11, t: "Familienbüro der Stadt Bochum", cat: "aemter", org: "Stadt Bochum, Familienbüro",
    addr: "Historisches Rathaus, Willy-Brandt-Platz 2–6, 44787 Bochum", where: "Mitte", lat: 51.4818, lon: 7.2124,
    when: "Mit Termin", day: "", tod: "morgens", whenLong: "Beratung vor Ort, am Telefon oder per Video",
    price: "Kostenlos", free: true, easy: false, for: ["preg", "baby"], forTxt: "Familien mit Fragen an die Stadt", langs: "",
    desc: "Das Familienbüro hilft bei Fragen an die Stadt, zum Beispiel zum Kita-Platz und zu Hilfen für Familien. Die Beratung geht auch am Telefon oder per Video. Sie ist kostenlos.",
    good: ["Auch am Telefon", "Auch per Video", "Im Historischen Rathaus"],
    stop: "Haltestelle Rathaus", url: "", tel: "0234 910-1100",
    quelle: "https://www.bochum.de/C125830C0042AB74/vwContentByKey/W2CF9GQB370BOCMDE/$FILE/Bochum_Familienbuero_LS.pdf (Faltblatt 2022)" },

  { id: 12, t: "Still- und Babytreff", cat: "freunde", org: "St. Elisabeth-Hospital (Katholisches Klinikum Bochum)",
    addr: "Seminarraum 4. Stock, Bleichstraße 15, 44787 Bochum", where: "Mitte", lat: 51.4792, lon: 7.2212,
    when: "Di 13:30", day: "Di", tod: "mittags", whenLong: "Dienstags, 13:30 bis 16:30 Uhr (bitte vorher nachfragen)",
    price: "Kostenlos", free: true, easy: false, for: ["baby"], forTxt: "Mütter mit Baby", langs: "",
    desc: "Ein Treff für Mütter mit Baby. Hier kannst du andere Mütter kennenlernen und Fragen zum Stillen stellen. Bitte frag vorher nach, ob der Treff stattfindet.",
    good: ["Andere Mütter kennenlernen", "Fragen zum Stillen", "Vorher nachfragen"],
    stop: "Mitten in der Innenstadt", url: "https://www.klinikum-bochum.de/geburt.html", tel: "",
    quelle: "https://www.klinikum-bochum.de/geburt.html (Angaben ungeprüft)" },

  { id: 13, t: "Pflege- und Wickelschulung", cat: "baby", org: "Familienforum Ruhr",
    addr: "Seminarraum 3, St. Elisabeth-Hospital, Bleichstraße 15, 44787 Bochum", where: "Mitte", lat: 51.4785, lon: 7.2196,
    when: "Do 17:30", day: "Do", tod: "abends", whenLong: "Donnerstag, 17.12.2026, 17:30 Uhr",
    price: "Siehe Kursseite", free: false, easy: false, for: ["preg"], forTxt: "Werdende Eltern", langs: "",
    desc: "In diesem Kurs lernst du, wie du dein Baby pflegst. Ihr übt Wickeln und Baden. Die Anmeldung läuft über die Kursseite.",
    good: ["Praktische Übungen", "Für beide Eltern", "Anmeldung nötig"],
    stop: "Mitten in der Innenstadt", url: "https://www.familienforum-ruhr.de/kurse/werdende-eltern/kurs/Pflege--und-Wickelschulung/264-4A3", tel: "",
    quelle: "https://www.familienforum-ruhr.de/kurse/werdende-eltern" },

  { id: 14, t: "Geburtsvorbereitung: Crashkurs für Paare", cat: "baby", org: "Familienforum Ruhr",
    addr: "Seminarraum 3, St. Elisabeth-Hospital, Bleichstraße 15, 44787 Bochum", where: "Mitte", lat: 51.4781, lon: 7.2215,
    when: "Sa 13:00", day: "Sa", tod: "mittags", whenLong: "Samstag, 19.12.2026, 13 Uhr",
    price: "Siehe Kursseite", free: false, easy: false, for: ["preg"], forTxt: "Werdende Eltern als Paar", langs: "",
    desc: "Ein kurzer Kurs für werdende Paare. Ihr erfahrt, was bei der Geburt passiert und wie ihr euch vorbereiten könnt. Kosten und Anmeldung stehen auf der Kursseite.",
    good: ["Für Paare", "An einem Tag", "Anmeldung nötig"],
    stop: "Mitten in der Innenstadt", url: "https://www.familienforum-ruhr.de/kurse/werdende-eltern/kurs/Geburtsvorbereitung-Crashkurs-fuer-Paare/264-5C8", tel: "",
    quelle: "https://www.familienforum-ruhr.de/kurse/werdende-eltern" },

  { id: 15, t: "Stillvorbereitung vor der Geburt", cat: "baby", org: "Familienforum Ruhr",
    addr: "Seminarraum 3, St. Elisabeth-Hospital, Bleichstraße 15, 44787 Bochum", where: "Mitte", lat: 51.4794, lon: 7.2192,
    when: "Di 19:00", day: "Di", tod: "abends", whenLong: "Dienstag, 05.01.2027, 19 Uhr",
    price: "Siehe Kursseite", free: false, easy: false, for: ["preg"], forTxt: "Schwangere und werdende Eltern", langs: "",
    desc: "Ein Abend über das Stillen, schon bevor das Baby da ist. Du lernst die Grundlagen und kannst Fragen stellen. Anmeldung über die Kursseite.",
    good: ["Grundlagen zum Stillen", "Partner willkommen", "Anmeldung nötig"],
    stop: "Mitten in der Innenstadt", url: "https://www.familienforum-ruhr.de/kurse/werdende-eltern/kurs/Vorgeburtliche-Stillberatung/271-4A4", tel: "",
    quelle: "https://www.familienforum-ruhr.de/kurse/werdende-eltern" },

  { id: 16, t: "Rückbildung: Training nach der Geburt", cat: "gesund", org: "Familienforum Ruhr",
    addr: "Turnhalle KAZ, Bochum (Familienforum: Alexandrinenstraße 5, 44791 Bochum)", where: "Mitte", lat: 51.4835, lon: 7.2290,
    when: "Mo 17:00", day: "Mo", tod: "abends", whenLong: "Montag, 04.01.2027, 17 Uhr, oder Dienstag, 05.01.2027, 13 Uhr",
    price: "Siehe Kursseite", free: false, easy: false, for: ["baby"], forTxt: "Frauen nach der Geburt", langs: "",
    desc: "Ein Training für Beckenboden, Bauch und Rücken nach der Geburt. Es gibt zwei Termine im Januar. Anmeldung und Kosten stehen auf der Kursseite.",
    good: ["Zwei Termine zur Wahl", "Nach der Rückbildung", "Anmeldung nötig"],
    stop: "Östliche Innenstadt", url: "https://www.familienforum-ruhr.de/kurse/werdende-eltern/kurs/Fortfuehrende-Rueckbildung-Postnatales-Training-fuer-Frauen-nach-der-Rueckbildung/271-5I6F", tel: "",
    quelle: "https://www.familienforum-ruhr.de/kurse/werdende-eltern" }
];

/* Demo-Chat: feste Fragen und Antworten. Die echte Chat-Funktion baut der Entwickler. */
window.BB_CHAT = [
  { q: "Ich finde keine Hebamme", a: "Auf hebammen-in-bochum.de findest du Hebammen in Bochum. Im St. Elisabeth-Hospital gibt es außerdem eine kostenlose Hebammensprechstunde.", id: 3 },
  { q: "Wo bekomme ich Hilfe beim Elterngeld?", a: "Für Bochum ist das Versorgungsamt in Dortmund zuständig. Hilfe beim Antrag bekommst du zum Beispiel bei den Babylotsinnen oder in einer Beratungsstelle.", id: 10 },
  { q: "In welches Krankenhaus zur Geburt?", a: "Im St. Elisabeth-Hospital gibt es regelmäßig Infoveranstaltungen zum Kreißsaal. Im Notfall findest du die Klinik auch unter SOS.", id: 1 },
  { q: "Ich habe wenig Geld in der Schwangerschaft", a: "Bei einer Schwangerschaftsberatung kannst du Geld aus der Bundesstiftung Mutter und Kind beantragen. Das musst du vor der Geburt tun.", id: 9 },
  { q: "Wo treffe ich andere Eltern?", a: "Im St. Elisabeth-Hospital gibt es einen Still- und Babytreff. Frag vorher kurz nach, ob er stattfindet.", id: 12 },
  { q: "Ich habe Fragen an die Stadt", a: "Das Familienbüro der Stadt Bochum berät dich kostenlos, auch am Telefon oder per Video.", id: 11 }
];
window.BB_CHAT_REGELN = [
  [/kranken|klinik|kreiß|kreiss|geburt/i, 1], [/hebamm/i, 3], [/still/i, 4], [/elterngeld|kindergeld|antrag/i, 10],
  [/geld|stiftung|arm/i, 9], [/treff|freund|mama|mütter|eltern|allein|vater|papa/i, 12], [/amt|ämter|stadt|kita|brief|formular/i, 11],
  [/kurs|wickel|baden|pflege/i, 13], [/beratung|sorge|angst|schwanger|anonym/i, 7]
];
