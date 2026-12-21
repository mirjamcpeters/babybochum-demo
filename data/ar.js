/* Arabisch (Hocharabisch, einfache Sprache) für die BabyBochum-Demo.
   Von Claude (KI) übersetzt, Stand 15.12.2026. MUSS vor echtem Einsatz von einer
   arabischsprachigen Person geprüft werden (Fachbegriffe, Ton, Verständlichkeit).
   Schlüssel = deutscher Text genau so, wie er in der App steht.
   Straßen, Einrichtungen und Stadtteile bleiben bewusst in lateinischer Schrift,
   damit man sie auf Schildern, Briefen und in Google Maps wiederfindet. */
(function () {
  var T = function (s) { return window.dcT(s); };
  var DAY = { Mo: "الاثنين", Di: "الثلاثاء", Mi: "الأربعاء", Do: "الخميس", Fr: "الجمعة", Sa: "السبت", So: "الأحد" };
  var unit = function (d) { return d.replace(/ km$/, " كم").replace(/ m$/, " م"); };
  var plural = function (n, one, two, few, many) { n = Number(n); return n === 1 ? one : n === 2 ? two : (n >= 3 && n <= 10 ? few.replace("N", n) : many.replace("N", n)); };

  var words = {
    // Allgemein und Navigation
    "Zurück": "رجوع", "Weiter": "التالي", "Los": "ابدأ", "Schließen": "إغلاق", "Mehr": "المزيد", "Weniger": "أقل",
    "Liste": "القائمة", "Karte": "الخريطة", "Merkliste": "المحفوظات", "Menü": "المزيد", "Frag uns": "اسألنا",
    "Navigation": "التنقل", "Notfall": "طوارئ", "Vorlesen": "قراءة بصوت عالٍ", "Teilen": "مشاركة", "Merken": "حفظ",
    "Aus Merkliste entfernen": "إزالة من المحفوظات", "Ansicht": "العرض", "Ansehen": "عرض", "Senden": "إرسال",
    "Impressum": "بيانات الناشر", "Datenschutz": "حماية البيانات", "Demo neu starten": "إعادة تشغيل النسخة التجريبية",
    "Als App speichern": "حفظ كتطبيق", "Bochum": "Bochum", "(freiwillig)": "(اختياري)",
    "Bochum: Förderturm vom Bergbau-Museum, Planetarium, Stadtparkturm und Ruhr-Universität": "بوخوم: برج متحف التعدين، القبة السماوية، برج الحديقة وجامعة الرور",
    "Vier Menschen: eine Schwangere, eine Frau mit Locken, eine Frau mit Kopftuch und ein Vater mit Kind": "أربعة أشخاص: امرأة حامل، امرأة بشعر مجعد، امرأة بحجاب، وأب مع طفله",

    // 0 Sprache
    "Tippe auf dein „Hallo“": "اضغطي على «مرحبا» الخاصة بك", "Dann sprechen wir deine Sprache.": "وسنتحدث بلغتك.",
    "Sprache": "اللغة", "Diese Sprache kommt bald. Die Demo gibt es erst auf Deutsch und Arabisch.": "هذه اللغة قادمة قريبًا. النسخة التجريبية متوفرة الآن بالألمانية والعربية فقط.",
    "Deutsch": "الألمانية", "Englisch": "الإنجليزية", "Arabisch": "العربية", "Türkisch": "التركية", "Ukrainisch": "الأوكرانية",
    "Russisch": "الروسية", "Kurdisch": "الكردية", "Farsi": "الفارسية", "Französisch": "الفرنسية", "Rumänisch": "الرومانية",
    "Deutsch, Englisch": "الألمانية، الإنجليزية",

    // 1 Lebenslage
    "Schritt 1 von 3": "الخطوة 1 من 3", "Schritt 2 von 3": "الخطوة 2 من 3", "Schritt 3 von 3": "الخطوة 3 من 3",
    "Was trifft auf dich zu?": "ما الذي ينطبق عليكِ؟", "Ich bin": "أنا", "schwanger": "حامل", "Ich habe": "لديّ", "ein Baby": "طفل رضيع",
    "In welcher Woche bist du?": "في أي أسبوع من الحمل أنتِ؟", "Woche": "أسبوع", "Wie alt ist dein Baby?": "كم عمر طفلك؟",
    "Monat": "شهر", "Monate": "أشهر", "Wie heißt dein Baby?": "ما اسم طفلك؟", "z. B. Sophia oder Tim": "مثلًا: Sophia أو Tim",
    "Deine App heißt dann:": "سيكون اسم تطبيقك:",

    // 2 Wohnort
    "Wo wohnst du?": "أين تسكنين؟", "So können wir dir Kurse, Beratung und Treffen in deiner Nähe zeigen.": "هكذا يمكننا أن نعرض لكِ دورات واستشارات ولقاءات قريبة منكِ.",
    "Meinen Standort nutzen": "استخدام موقعي", "oder Stadtteil wählen": "أو اختاري الحي", "Wie weit darf es sein?": "ما المسافة المناسبة لكِ؟",
    "Kilometer selbst eingeben": "أدخلي الكيلومترات بنفسك", "selbst eingeben": "إدخال يدوي", "km": "كم", "1 km": "1 كم", "15 km": "15 كم",
    "Entfernung egal – alles zeigen": "المسافة لا تهم – اعرض الكل",
    "Demo: Dein Standort wurde gefunden (Bochum-Mitte).": "تجريبي: تم العثور على موقعك (Bochum-Mitte).",

    // 3 Themen
    "Womit können wir dir helfen?": "كيف يمكننا مساعدتك؟", "Tippe an, was passt. Mehrere gehen.": "اضغطي على ما يناسبك. يمكنك اختيار أكثر من واحد.",
    "Gesundheit": "الصحة", "Geld": "المال", "Treffen": "لقاءات", "Ämter": "الدوائر الحكومية", "Baby": "الرضيع", "Beratung": "استشارة",
    "Hebamme, Ärzte, Krankenhaus": "القابلة، الأطباء، المستشفى", "Elterngeld, Kindergeld, Sparen": "إعانة الوالدين، إعانة الطفل، التوفير",
    "Andere Eltern kennenlernen": "التعرف على آباء وأمهات آخرين", "Papiere, Briefe, Urkunden, Aufenthalt": "أوراق، رسائل، وثائق، إقامة",
    "Kurse, Betreuung,\nSpiel": "دورات، رعاية،\nلعب", "Schwangerschaft, Sorgen, Rechte": "الحمل، المخاوف، الحقوق",
    "Alle Angebote zeigen": "اعرض كل العروض",

    // 4 Liste, Filter, Karte
    "Angebote": "العروض", "Ort ändern": "تغيير المكان", "Filter": "تصفية", "Filter schließen": "إغلاق التصفية", "Zurücksetzen": "إعادة ضبط",
    "Filter zurücksetzen": "إعادة ضبط التصفية", "Noch keine Filter gewählt": "لم تختاري أي تصفية بعد", "Keine Angebote mit diesen Filtern.": "لا توجد عروض بهذه التصفية.",
    "Kostenlos": "مجاني", "Kostet etwas": "بمقابل", "In meiner Sprache": "بلغتي", "Ganz nah (2 km)": "قريب جدًا (2 كم)", "Ohne Anmeldung": "بدون تسجيل",
    "ohne Anmeldung": "بدون تسجيل", "Sprache des Angebots": "لغة العرض", "Kosten": "التكلفة", "Anmeldung": "التسجيل", "Tageszeit": "وقت اليوم",
    "Morgens": "صباحًا", "Mittags": "ظهرًا", "Abends": "مساءً", "Wochentag": "يوم الأسبوع",
    "Mo": "ن", "Di": "ث", "Mi": "ر", "Do": "خ", "Fr": "ج", "Sa": "س", "So": "ح",
    "Online": "عبر الإنترنت", "online": "عبر الإنترنت", "ganz Bochum": "كل Bochum", "ganz Bochum · online": "كل Bochum · عبر الإنترنت",
    "Als Liste": "كقائمة", "Tippe auf einen Punkt – oder nutze „Als Liste“.": "اضغطي على نقطة – أو استخدمي «كقائمة».",
    "Wickelraum (Beispiel)": "غرفة تغيير الحفاضات (مثال)", "Stillraum (Beispiel)": "غرفة الرضاعة (مثال)", "Barrierefreies WC (Beispiel)": "دورة مياه بدون عوائق (مثال)",
    "Weg zeigen": "عرض الطريق", "Ruhr-Uni": "Ruhr-Uni",
    "Gemerkt. Du findest es in deiner Merkliste.": "تم الحفظ. ستجدينه في المحفوظات.", "Aus der Merkliste entfernt.": "تمت الإزالة من المحفوظات.",

    // 5 Detail und Kontakt
    "Gut zu wissen": "من المفيد معرفته", "So kommst du hin": "كيف تصلين إلى هناك", "Weg in Google Maps öffnen": "افتحي الطريق في Google Maps",
    "Google Maps": "Google Maps", "Das könnte dich auch interessieren": "قد يهمك أيضًا", "Stimmt etwas nicht? Melden": "هل هناك خطأ؟ أبلغينا",
    "Kontakt aufnehmen": "تواصلي معهم", "Anrufen": "اتصال", "E-Mail schreiben": "كتابة بريد إلكتروني", "Website ansehen": "زيارة الموقع",
    "Demo: Link kopiert. Du kannst ihn jetzt z. B. per WhatsApp schicken.": "تجريبي: تم نسخ الرابط. يمكنك إرساله الآن مثلًا عبر WhatsApp.",
    "Danke! Wir prüfen das Angebot. (Demo)": "شكرًا! سنراجع العرض. (تجريبي)",
    "Für dieses Angebot ist keine Telefonnummer hinterlegt.": "لا يوجد رقم هاتف لهذا العرض.",
    "Demo: Hier würde sich dein E-Mail-Programm öffnen.": "تجريبي: هنا سيُفتح برنامج البريد الإلكتروني.",
    "Für dieses Angebot ist keine Website hinterlegt.": "لا يوجد موقع إلكتروني لهذا العرض.",

    // 6 Merkliste
    "Hier sammelst du Angebote für später.": "هنا تجمعين العروض لوقت لاحق.", "Noch nichts gemerkt.": "لم تحفظي شيئًا بعد.",
    "Tippe bei einem Angebot auf das Herz.": "اضغطي على القلب عند أي عرض.",

    // 7 Chat
    "Ich helfe dir, Angebote zu finden. Medizinische Fragen kann ich nicht beantworten.": "أساعدك في العثور على العروض. لا أستطيع الإجابة عن الأسئلة الطبية.",
    "Demo: feste Antworten": "تجريبي: إجابات ثابتة", "Schreib deine Frage …": "اكتبي سؤالك …", "Deine Frage": "سؤالك", "Frage sprechen": "قولي سؤالك",
    "Das könnte dir helfen:": "قد يساعدك هذا:",
    "Danke für deine Frage! Dazu habe ich in der Demo noch keine Antwort. Probier eine der Fragen unten.": "شكرًا على سؤالك! ليس لدي إجابة عنه في النسخة التجريبية. جربي أحد الأسئلة في الأسفل.",
    "Demo: Sprich jetzt. In der fertigen App wird deine Frage aufgeschrieben.": "تجريبي: تكلمي الآن. في التطبيق النهائي سيُكتب سؤالك تلقائيًا.",
    "Ich finde keine Hebamme": "لا أجد قابلة", "Wo bekomme ich Hilfe beim Elterngeld?": "أين أجد مساعدة في إعانة الوالدين؟",
    "In welches Krankenhaus zur Geburt?": "إلى أي مستشفى أذهب للولادة؟", "Ich habe wenig Geld in der Schwangerschaft": "لدي القليل من المال أثناء الحمل",
    "Wo treffe ich andere Eltern?": "أين ألتقي بآباء وأمهات آخرين؟", "Ich habe Fragen an die Stadt": "لدي أسئلة للبلدية",
    "Auf ammely.de findest du Hebammen in deiner Nähe. Im St. Elisabeth-Hospital gibt es außerdem eine kostenlose Hebammensprechstunde.": "على موقع ammely.de تجدين قابلات قريبات منكِ. وفي مستشفى St. Elisabeth-Hospital توجد أيضًا استشارة مجانية مع قابلة.",
    "Für Bochum ist das Versorgungsamt in Dortmund zuständig. Hilfe beim Antrag bekommst du zum Beispiel bei den Babylotsinnen oder in einer Beratungsstelle.": "مكتب Versorgungsamt في Dortmund هو المسؤول عن Bochum. يمكنك الحصول على مساعدة في الطلب مثلًا من مرشدات الأطفال (Babylotsinnen) أو في مركز استشارة.",
    "Im St. Elisabeth-Hospital gibt es regelmäßig Infoveranstaltungen zum Kreißsaal. Im Notfall findest du die Klinik auch unter SOS.": "في مستشفى St. Elisabeth-Hospital توجد لقاءات تعريفية منتظمة عن غرفة الولادة. في حالة الطوارئ تجدين المستشفى أيضًا تحت SOS.",
    "Bei einer Schwangerschaftsberatung kannst du Geld aus der Bundesstiftung Mutter und Kind beantragen. Das musst du vor der Geburt tun.": "في مركز استشارات الحمل يمكنك طلب مال من المؤسسة الاتحادية «الأم والطفل». يجب أن تفعلي ذلك قبل الولادة.",
    "Im St. Elisabeth-Hospital gibt es einen Still- und Babytreff. Frag vorher kurz nach, ob er stattfindet.": "في مستشفى St. Elisabeth-Hospital يوجد لقاء للرضاعة والأطفال. اسألي قبلها إن كان اللقاء قائمًا.",
    "Das Familienbüro der Stadt Bochum berät dich kostenlos, auch am Telefon oder per Video.": "مكتب العائلة في بلدية Bochum يقدم لك استشارة مجانية، أيضًا بالهاتف أو بالفيديو.",

    // 8 Menü
    "Zeitplan": "الجدول", "Ändern": "تغيير", "Jetzt": "الآن", "Fertig": "تم",
    "Diese App zeigt dir Hilfe und Angebote in Bochum: Hebammen, Kurse, Beratung, Geld und Treffen. Drei kurze Fragen, dann geht es los.": "يعرض لكِ هذا التطبيق المساعدة والعروض في Bochum: قابلات، دورات، استشارات، مال ولقاءات. ثلاثة أسئلة قصيرة ثم نبدأ.",
    "Was kommt wann?": "ماذا يأتي ومتى؟", "Sprache ändern": "تغيير اللغة", "Mein Baby & App-Name": "طفلي واسم التطبيق",
    "Neues Angebot melden": "اقتراح عرض جديد", "Problem mit Angebot melden": "الإبلاغ عن مشكلة في عرض",
    "So ist es für dich leichter": "هكذا يصبح الأمر أسهل لكِ", "Texte vorlesen": "قراءة النصوص بصوت عالٍ", "Große Schrift": "خط كبير",
    "Alles wird größer": "يصبح كل شيء أكبر", "Bewegungen aus": "إيقاف الحركة", "Keine Animationen": "بدون رسوم متحركة",
    "Vorlesen ist aus.": "القراءة بصوت عالٍ متوقفة.", "Vorlesen ist an. Tippe auf einen Text, dann wird er vorgelesen.": "القراءة بصوت عالٍ مفعّلة. اضغطي على نص ليُقرأ لكِ.",
    "Demo: Diese Seite gibt es in der fertigen App.": "تجريبي: هذه الصفحة ستكون في التطبيق النهائي.",
    "früh": "مبكرًا", "ab Woche 12": "من الأسبوع 12", "ab Woche 25": "من الأسبوع 25", "ab Woche 30": "من الأسبوع 30", "ab Woche 34": "من الأسبوع 34",
    "0–8 Wochen": "0–8 أسابيع", "ab 3 Monate": "من 3 أشهر", "ab 6 Monate": "من 6 أشهر", "12 Monate": "12 شهرًا", "nach der Geburt": "بعد الولادة",
    "Hebamme suchen – am besten gleich am Anfang": "ابحثي عن قابلة – الأفضل من البداية", "Mutterpass und Vorsorge bei der Frauenärztin": "دفتر الأمومة والفحوصات عند طبيبة النساء",
    "Geburtsvorbereitungskurs": "دورة التحضير للولادة", "Klinik anschauen, Kreißsaal-Infoabend": "زيارة المستشفى، أمسية تعريفية عن غرفة الولادة",
    "Tasche für die Klinik packen": "تجهيز حقيبة المستشفى", "Elterngeld und Kindergeld beantragen": "طلب إعانة الوالدين وإعانة الطفل",
    "Hebamme kommt nach Hause, Geburtsurkunde holen": "القابلة تزورك في البيت، استلام شهادة الميلاد", "Babyschwimmen, Krabbelgruppe": "سباحة الرضع، مجموعة الحبو",
    "Kita-Platz suchen und anmelden": "البحث عن مكان في الحضانة والتسجيل", "Kita oder Tagesmutter, Spielgruppen": "حضانة أو مربية نهارية، مجموعات لعب",

    // SOS
    "Notfall oder kann es warten?": "طوارئ أم يمكن الانتظار؟", "Alle Nummern sind kostenlos.": "كل الأرقام مجانية.", "Lebensgefahr": "خطر على الحياة",
    "Starke Blutung, starke Schmerzen, Baby atmet schlecht": "نزيف شديد، ألم شديد، الطفل يتنفس بصعوبة", "Ärztlicher Bereitschaftsdienst": "خدمة الطبيب المناوب",
    "Wenn die Praxis zu ist, nachts oder am Wochenende": "عندما تكون العيادة مغلقة، ليلًا أو في عطلة نهاية الأسبوع",
    "Hilfetelefon Schwangere in Not": "هاتف المساعدة للحوامل في ضائقة", "Anonym, Tag und Nacht, viele Sprachen": "بدون ذكر الاسم، ليلًا ونهارًا، بلغات كثيرة",
    "Hilfetelefon Gewalt gegen Frauen": "هاتف المساعدة: العنف ضد المرأة", "Anonym, Tag und Nacht": "بدون ذكر الاسم، ليلًا ونهارًا",
    "Polizei": "الشرطة", "Wenn du in Gefahr bist": "إذا كنتِ في خطر", "Krankenhaus mit Kreißsaal": "مستشفى فيه غرفة ولادة",
    "St. Elisabeth-Hospital · Bleichstraße 15 · Innenstadt": "St. Elisabeth-Hospital · Bleichstraße 15 · وسط المدينة",
    "Demo: Hier würdest du das St. Elisabeth-Hospital anrufen (0234 509-8264).": "تجريبي: هنا ستتصلين بمستشفى St. Elisabeth-Hospital (0234 509-8264).",

    // Angebote: Titel
    "Kreißsaal-Infoveranstaltung „Geburt im Eli“": "لقاء تعريفي بغرفة الولادة «الولادة في Eli»", "Hebammensprechstunde": "استشارة مع قابلة",
    "Hebamme finden mit Ammely": "ابحثي عن قابلة مع Ammely", "Stillambulanz": "عيادة الرضاعة", "Geburtshilfe im Augusta": "قسم الولادة في Augusta",
    "Babylotsinnen in der Geburtsklinik": "مرشدات الأطفال في مستشفى الولادة", "Schwangerschaftsberatung": "استشارات الحمل", "Beratung bei pro familia": "استشارة لدى pro familia",
    "Geld aus der Bundesstiftung Mutter und Kind": "مال من المؤسسة الاتحادية «الأم والطفل»", "Elterngeld beantragen": "طلب إعانة الوالدين",
    "Familienbüro der Stadt Bochum": "مكتب العائلة في بلدية Bochum", "Still- und Babytreff": "لقاء الرضاعة والأطفال", "Pflege- und Wickelschulung": "دورة العناية بالطفل وتغيير الحفاض",
    "Geburtsvorbereitung: Crashkurs für Paare": "التحضير للولادة: دورة مكثفة للأزواج", "Stillvorbereitung vor der Geburt": "التحضير للرضاعة قبل الولادة",
    "Rückbildung: Training nach der Geburt": "تمارين ما بعد الولادة",

    // Angebote: Anbieter und Orte
    "St. Elisabeth-Hospital (Katholisches Klinikum Bochum)": "St. Elisabeth-Hospital (Katholisches Klinikum Bochum)",
    "St. Elisabeth-Hospital mit der Universitätskinderklinik Bochum": "St. Elisabeth-Hospital مع مستشفى الأطفال الجامعي في Bochum",
    "Deutscher Hebammenverband": "الاتحاد الألماني للقابلات", "Augusta-Kranken-Anstalt, Frauenheilkunde und Geburtshilfe": "Augusta-Kranken-Anstalt، قسم أمراض النساء والولادة",
    "Gemeinsames Versorgungsamt der Städte Dortmund, Bochum und Hagen": "Versorgungsamt المشترك لمدن Dortmund وBochum وHagen",
    "Stadt Bochum, Familienbüro": "بلدية Bochum، مكتب العائلة", "Familienforum Ruhr": "Familienforum Ruhr", "donum vitae Bochum e. V.": "donum vitae Bochum e. V.",
    "pro familia Beratungsstelle Bochum": "مركز استشارات pro familia في Bochum",
    "Online (ganz Bochum, online)": "عبر الإنترنت (كل Bochum)", "Mitten in der Innenstadt": "في وسط المدينة", "In der Innenstadt": "في وسط المدينة",
    "Nahe Bochum Hauptbahnhof": "قرب محطة القطار الرئيسية في Bochum", "Haltestelle Rathaus": "محطة Rathaus", "Dorstener Straße": "Dorstener Straße",
    "Im Historischen Rathaus": "في مبنى البلدية التاريخي", "Nördliche Innenstadt": "شمال وسط المدينة", "Östliche Innenstadt": "شرق وسط المدينة",
    "Direkt in der Klinik": "داخل المستشفى مباشرة", "Station 17": "Station 17",

    // Angebote: Zeiten
    "Mit Termin": "بموعد", "Täglich": "يوميًا", "Jederzeit online": "عبر الإنترنت في أي وقت", "An einem Tag": "في يوم واحد", "Zwei Termine zur Wahl": "موعدان للاختيار",
    "1., 3. und 4. Dienstag im Monat um 16 Uhr vor Ort; 2. Dienstag um 19 Uhr online": "الثلاثاء الأول والثالث والرابع من كل شهر الساعة 16 في المكان؛ الثلاثاء الثاني الساعة 19 عبر الإنترنت",
    "Termin kurz telefonisch vereinbaren": "احجزي موعدًا بالهاتف", "Täglich auf der Entbindungsstation": "يوميًا في قسم الولادة",
    "Termine und Infoabende bitte direkt erfragen": "اسألي مباشرة عن المواعيد والأمسيات التعريفية", "Termine bitte direkt erfragen": "اسألي مباشرة عن المواعيد",
    "Mo–Do 8 bis 16 Uhr, Fr 8 bis 13 Uhr, Termin per Telefon oder E-Mail": "الاثنين–الخميس 8 حتى 16، الجمعة 8 حتى 13، موعد بالهاتف أو البريد الإلكتروني",
    "Mo–Do 8 bis 16 Uhr, Fr 8 bis 13 Uhr, Termin vereinbaren": "الاثنين–الخميس 8 حتى 16، الجمعة 8 حتى 13، احجزي موعدًا",
    "Antrag vor der Geburt stellen": "قدّمي الطلب قبل الولادة", "Antrag online oder auf Papier, nach der Geburt": "الطلب عبر الإنترنت أو على الورق، بعد الولادة",
    "Montag bis Freitag, 8 bis 13 Uhr": "الاثنين حتى الجمعة، 8 حتى 13", "Dienstags, 13:30 bis 16:30 Uhr (bitte vorher nachfragen)": "أيام الثلاثاء، 13:30 حتى 16:30 (اسألي قبلها من فضلك)",
    "Donnerstag, 17.12.2026, 17:30 Uhr": "الخميس 17.12.2026، الساعة 17:30", "Samstag, 19.12.2026, 13 Uhr": "السبت 19.12.2026، الساعة 13",
    "Dienstag, 05.01.2027, 19 Uhr": "الثلاثاء 05.01.2027، الساعة 19", "Montag, 04.01.2027, 17 Uhr, oder Dienstag, 05.01.2027, 13 Uhr": "الاثنين 04.01.2027 الساعة 17، أو الثلاثاء 05.01.2027 الساعة 13",

    // Angebote: Kosten
    "Kasse zahlt": "التأمين الصحي يدفع", "Siehe Kursseite": "انظري صفحة الدورة", "30 € (kostenlos nach Geburt im Eli)": "30 € (مجانًا بعد الولادة في Eli)",

    // Angebote: Für wen
    "Schwangere und werdende Eltern": "الحوامل والآباء المنتظرون", "Schwangere mit Fragen zu Schwangerschaft und Geburt": "الحوامل اللواتي لديهن أسئلة عن الحمل والولادة",
    "Schwangere und Eltern mit Baby": "الحوامل والآباء مع رضيع", "Mütter mit Fragen zum Stillen": "الأمهات اللواتي لديهن أسئلة عن الرضاعة",
    "Schwangere, die eine Klinik für die Geburt suchen": "الحوامل اللواتي يبحثن عن مستشفى للولادة", "Eltern rund um die Geburt": "الآباء والأمهات حول وقت الولادة",
    "Schwangere, Mütter, Väter und Co-Mütter": "الحوامل والأمهات والآباء والأمهات الشريكات", "Schwangere, Eltern und Paare": "الحوامل والآباء والأزواج",
    "Schwangere mit wenig Geld": "الحوامل ذوات الدخل المحدود", "Alle, die Elterngeld beantragen": "كل من يطلب إعانة الوالدين",
    "Familien mit Fragen an die Stadt": "العائلات التي لديها أسئلة للبلدية", "Mütter mit Baby": "الأمهات مع رضيع", "Werdende Eltern": "الآباء المنتظرون",
    "Werdende Eltern als Paar": "الآباء المنتظرون كزوجين", "Frauen nach der Geburt": "النساء بعد الولادة",

    // Angebote: Beschreibungen
    "Die Geburtsklinik stellt sich vor: Kreißsaal, Frauenklinik und die Station für Frühgeborene. Du kannst alle Fragen zur Geburt stellen. Die Anmeldung läuft über das Familienforum Ruhr.": "مستشفى الولادة يعرّف بنفسه: غرفة الولادة، قسم النساء، وقسم الأطفال الخُدّج. يمكنك طرح كل أسئلتك عن الولادة. التسجيل عبر Familienforum Ruhr.",
    "Eine Hebamme berät dich persönlich oder am Telefon zu Schwangerschaft und Geburt. Ruf einfach an und mach einen Termin. Eine Liste mit Hebammen bekommst du per E-Mail.": "قابلة تقدم لك استشارة شخصيًا أو بالهاتف عن الحمل والولادة. اتصلي واحجزي موعدًا. ستحصلين على قائمة بالقابلات عبر البريد الإلكتروني.",
    "Auf ammely.de findest du Hebammen in deiner Nähe. Such dir am besten früh in der Schwangerschaft eine Hebamme. Sie hilft dir auch nach der Geburt zu Hause.": "على موقع ammely.de تجدين قابلات قريبات منكِ. الأفضل أن تبحثي عن قابلة في وقت مبكر من الحمل. ستساعدك أيضًا في البيت بعد الولادة.",
    "Die Stillambulanz hilft bei Fragen und Problemen beim Stillen und bei Babynahrung. Wer im St. Elisabeth-Hospital entbunden hat, zahlt nichts. Alle anderen zahlen einmal 30 Euro.": "عيادة الرضاعة تساعد في الأسئلة والمشاكل المتعلقة بالرضاعة وتغذية الرضيع. من ولدت في St. Elisabeth-Hospital لا تدفع شيئًا. الأخريات يدفعن 30 يورو مرة واحدة.",
    "Eine Geburtsklinik in der Bochumer Innenstadt. Frag dort nach einem Termin zum Kennenlernen. So weißt du vorher, wohin du zur Geburt fährst.": "مستشفى ولادة في وسط مدينة Bochum. اسألي هناك عن موعد للتعارف. هكذا تعرفين مسبقًا إلى أين تذهبين للولادة.",
    "Babylotsinnen helfen dir bei Alltagsfragen rund um die Geburt. Zum Beispiel bei der Suche nach einer Hebamme, beim Elterngeld oder Kindergeld und bei Kursen. Das Gespräch ist freiwillig.": "مرشدات الأطفال (Babylotsinnen) يساعدنك في أسئلة الحياة اليومية حول الولادة. مثلًا في البحث عن قابلة، وفي إعانة الوالدين أو إعانة الطفل، وفي الدورات. الحديث اختياري.",
    "Hier bekommst du Beratung zu Schwangerschaft, Familie und Kinderwunsch. Das Gespräch ist vertraulich und auf Wunsch anonym. Melde dich per Telefon oder E-Mail.": "هنا تحصلين على استشارة عن الحمل والعائلة والرغبة في الإنجاب. الحديث سري ويمكن أن يكون بدون ذكر الاسم. تواصلي بالهاتف أو البريد الإلكتروني.",
    "pro familia berät vertraulich zu Schwangerschaft, Partnerschaft und Familie. Die Beratung gibt es auf Deutsch und Englisch. Ruf an oder schreib eine E-Mail für einen Termin.": "pro familia تقدم استشارات سرية عن الحمل والعلاقة الزوجية والعائلة. الاستشارة متوفرة بالألمانية والإنجليزية. اتصلي أو اكتبي بريدًا إلكترونيًا لحجز موعد.",
    "Wenn du in der Schwangerschaft wenig Geld hast, kannst du Geld aus der Bundesstiftung Mutter und Kind bekommen. Den Antrag stellst du bei einer Beratungsstelle. Dort helfen sie dir auch bei anderen Familienleistungen.": "إذا كان لديك القليل من المال أثناء الحمل، يمكنك الحصول على مال من المؤسسة الاتحادية «الأم والطفل». تقدمين الطلب في مركز استشارة. هناك يساعدونك أيضًا في إعانات عائلية أخرى.",
    "Für Bochum ist das gemeinsame Versorgungsamt in Dortmund zuständig. Den Antrag stellst du nach der Geburt. Du brauchst dafür die Geburtsurkunde deines Babys.": "مكتب Versorgungsamt المشترك في Dortmund هو المسؤول عن Bochum. تقدمين الطلب بعد الولادة. تحتاجين لذلك شهادة ميلاد طفلك.",
    "Das Familienbüro hilft bei Fragen an die Stadt, zum Beispiel zum Kita-Platz und zu Hilfen für Familien. Die Beratung geht auch am Telefon oder per Video. Sie ist kostenlos.": "مكتب العائلة يساعد في الأسئلة الموجهة للبلدية، مثلًا عن مكان في الحضانة والمساعدات للعائلات. الاستشارة ممكنة أيضًا بالهاتف أو بالفيديو. وهي مجانية.",
    "Ein Treff für Mütter mit Baby. Hier kannst du andere Mütter kennenlernen und Fragen zum Stillen stellen. Bitte frag vorher nach, ob der Treff stattfindet.": "لقاء للأمهات مع رضعهن. هنا يمكنك التعرف على أمهات أخريات وطرح أسئلة عن الرضاعة. اسألي قبلها من فضلك إن كان اللقاء قائمًا.",
    "In diesem Kurs lernst du, wie du dein Baby pflegst. Ihr übt Wickeln und Baden. Die Anmeldung läuft über die Kursseite.": "في هذه الدورة تتعلمين كيف تعتنين بطفلك. تتدربون على تغيير الحفاض والاستحمام. التسجيل عبر صفحة الدورة.",
    "Ein kurzer Kurs für werdende Paare. Ihr erfahrt, was bei der Geburt passiert und wie ihr euch vorbereiten könnt. Kosten und Anmeldung stehen auf der Kursseite.": "دورة قصيرة للأزواج المنتظرين. تعرفون ماذا يحدث أثناء الولادة وكيف تستعدون لها. التكلفة والتسجيل على صفحة الدورة.",
    "Ein Abend über das Stillen, schon bevor das Baby da ist. Du lernst die Grundlagen und kannst Fragen stellen. Anmeldung über die Kursseite.": "أمسية عن الرضاعة، حتى قبل أن يولد الطفل. تتعلمين الأساسيات ويمكنك طرح الأسئلة. التسجيل عبر صفحة الدورة.",
    "Ein Training für Beckenboden, Bauch und Rücken nach der Geburt. Es gibt zwei Termine im Januar. Anmeldung und Kosten stehen auf der Kursseite.": "تمارين لقاع الحوض والبطن والظهر بعد الولادة. هناك موعدان في يناير. التسجيل والتكلفة على صفحة الدورة.",

    // Angebote: Gut zu wissen
    "Anmeldung nötig": "التسجيل ضروري", "Begleitperson willkommen": "المرافق مرحب به", "Klinik vorher anschauen": "زيارة المستشفى مسبقًا",
    "Kostenlos": "مجاني", "Auch am Telefon": "أيضًا بالهاتف", "Hebammenliste per E-Mail": "قائمة القابلات بالبريد الإلكتروني",
    "Früh suchen lohnt sich": "البحث المبكر مفيد", "Hebamme zahlt die Krankenkasse": "التأمين الصحي يدفع أجر القابلة", "Auch für die Zeit nach der Geburt": "أيضًا لفترة ما بعد الولادة",
    "Hilfe bei Stillproblemen": "مساعدة في مشاكل الرضاعة", "Auch zu Babynahrung": "أيضًا عن تغذية الرضيع", "Anmeldung zur Geburt": "التسجيل للولادة",
    "Begleitperson fragen": "اسألي عن المرافق", "Freiwillig und kostenlos": "اختياري ومجاني", "Hilfe bei Elterngeld und Kindergeld": "مساعدة في إعانة الوالدين وإعانة الطفل",
    "Auf Wunsch anonym": "بدون ذكر الاسم عند الرغبة", "Vertraulich": "سري", "Auch für Väter": "أيضًا للآباء",
    "Auch auf Englisch": "أيضًا بالإنجليزية", "Auch per Video": "أيضًا بالفيديو", "Für Paare": "للأزواج",
    "Nach der Geburt beantragen": "الطلب بعد الولادة", "Geburtsurkunde bereithalten": "جهزي شهادة الميلاد", "Hilfe: Babylotsinnen und Beratungsstellen": "مساعدة: مرشدات الأطفال ومراكز الاستشارة",
    "Antrag vor der Geburt stellen": "قدّمي الطلب قبل الولادة", "Hilfe beim Ausfüllen": "مساعدة في تعبئة الطلب",
    "Auch online möglich": "ممكن أيضًا عبر الإنترنت", "Andere Mütter kennenlernen": "التعرف على أمهات أخريات", "Fragen zum Stillen": "أسئلة عن الرضاعة",
    "Vorher nachfragen": "اسألي قبلها", "Praktische Übungen": "تمارين عملية", "Für beide Eltern": "للأب والأم", "Partner willkommen": "الشريك مرحب به",
    "Grundlagen zum Stillen": "أساسيات الرضاعة", "Nach der Rückbildung": "بعد التعافي", "Beratung vor Ort, am Telefon oder per Video": "استشارة في المكان أو بالهاتف أو بالفيديو",

    // Stadtteile bleiben lateinisch
    "Mitte": "Mitte", "Wattenscheid": "Wattenscheid", "Langendreer": "Langendreer", "Linden": "Linden", "Weitmar": "Weitmar",
    "Querenburg": "Querenburg", "Gerthe": "Gerthe", "Hamme": "Hamme", "Riemke": "Riemke", "Werne": "Werne", "Bochum-Mitte": "Bochum-Mitte",
    "A": "A", "S": "S", "W": "W", "WC": "WC"
  };

  var patterns = [
    [/^(\d+) Angebote zeigen$/, function (_, n) { return "اعرض " + n + " " + plural(n, "عرض", "عرضين", "عروض", "عرضًا").replace(/^\d+ /, ""); }],
    [/^(\d+) Angebote?$/, function (_, n) { return plural(n, "عرض واحد", "عرضان", "N عروض", "N عرضًا"); }],
    [/^(\d+) gemerkte Angebote$|^(\d+) gemerktes Angebot$/, function (_, a, b) { var n = a || b; return plural(n, "عرض محفوظ واحد", "عرضان محفوظان", "N عروض محفوظة", "N عرضًا محفوظًا"); }],
    [/^Filter · (\d+)$/, "تصفية · $1"],
    [/^Entfernung: bis (\d+) km$/, "المسافة: حتى $1 كم"],
    [/^Umkreis (\d+) km um Bochum-(.+)$/, "دائرة $1 كم حول Bochum-$2"],
    [/^in Bochum-(.+) · bis (\d+) km$/, "في Bochum-$1 · حتى $2 كم"],
    [/^in Bochum-(.+) · alle Entfernungen$/, "في Bochum-$1 · كل المسافات"],
    [/^Baby(\S*) · (\d+)\. Woche$/, "Baby$1 · الأسبوع $2"],
    [/^Baby(\S*) · Baby, (\d+) Mon\.$/, "Baby$1 · رضيع، $2 أشهر"],
    [/^(\d+)\. Woche$/, "الأسبوع $1"],
    [/^Baby, (\d+) Mon\.$/, "رضيع، $1 أشهر"],
    [/^Hallo! Ich bin Baby(\S*)\. Was möchtest du wissen\? Du kannst schreiben, sprechen oder eine Frage antippen\.$/, "مرحبًا! أنا Baby$1. ماذا تريدين أن تعرفي؟ يمكنك الكتابة أو التحدث أو الضغط على سؤال."],
    [/^Frag Baby(\S*)$/, "اسألي Baby$1"],
    [/^Über Baby(\S*)$/, "عن Baby$1"],
    [/^Baby(\S*): Angebote rund um Schwangerschaft, Geburt und das erste Jahr in Bochum\.$/, "Baby$1: عروض حول الحمل والولادة والسنة الأولى في Bochum."],
    [/^In meiner Sprache \((.+)\)$/, function (_, l) { return "بلغتي (" + T(l) + ")"; }],
    [/^(.+) – Filter entfernen$/, function (_, x) { return T(x) + " – إزالة التصفية"; }],
    [/^(.+) ansehen$/, function (_, x) { return "عرض: " + T(x); }],
    [/^Demo: Hier würde dein Telefon (.+) anrufen\.$/, "تجريبي: هنا سيتصل هاتفك بـ $1."],
    [/^Demo: Hier würdest du (.+) anrufen\.$/, "تجريبي: هنا ستتصلين بالرقم $1."],
    [/^(Mo|Di|Mi|Do|Fr|Sa|So)(–(Mo|Di|Mi|Do|Fr|Sa|So))? (\d{1,2}:\d{2})$/, function (_, a, r, b, t) { return DAY[a] + (b ? "–" + DAY[b] : "") + " " + t; }],
    [/^(\d+(,\d+)?) (k?m)$/, function (s) { return unit(s); }],
    // Adresse mit Entfernung: Adresse bleibt, Klammer wird übersetzt
    [/^(.+) \(([^(),]+), (\d+(?:,\d+)? k?m)\)$/, function (_, a, d, k) { return a + " (" + T(d) + "، " + unit(k) + ")"; }],
    // Zusammengesetzte Zeilen "A · B · C": jedes Stück einzeln
    [/^.+ · .+$/, function (s) { return s.split(" · ").map(function (p) { return T(p); }).join(" · "); }]
  ];

  window.BB_I18N = window.BB_I18N || {};
  window.BB_I18N.ar = { words: words, patterns: patterns };

  // Chat: arabische Stichwörter zusätzlich zu den deutschen
  if (window.BB_CHAT_REGELN) window.BB_CHAT_REGELN.push(
    [/مستشف|ولادة|غرفة الولادة/, 1], [/قابلة|قابلات/, 3], [/رضاع/, 4], [/إعانة|طلب|كيندرغلد|إلترنغلد/, 10],
    [/مال|فلوس|مؤسسة/, 9], [/لقاء|أمهات|آباء|أصدقاء/, 12], [/بلدية|حضانة|رسالة|ورق/, 11],
    [/دورة|حفاض|استحمام/, 13], [/استشارة|خوف|قلق|حامل/, 7]
  );
})();
