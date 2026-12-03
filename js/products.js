/**
 * =============================================================================
 * MY STYLE – Zentraler B2B-Produktkatalog
 * =============================================================================
 *
 * Diese Datei ist die einzige Stelle, an der Sie Artikel anlegen, ändern
 * oder entfernen. Nach dem Speichern die Website im Browser neu laden.
 *
 * -------------------------------------------------------------------------
 * BILDER ERSETZEN (JPG / WebP)
 * -------------------------------------------------------------------------
 * 1. Legen Sie echte Fotos in den Ordner  images/products/  (und analog
 *    images/hero/  für den Startseiten-Slider,  images/about/  für Über uns).
 * 2. Empfohlene Formate: .webp (klein) oder .jpg. Dateinamen z. B.
 *    kleid-01-a.jpg  und  kleid-01-b.jpg
 * 3. Passen Sie unten die Einträge in  images: [...]  an, z. B.:
 *      images: [
 *        "images/products/kleid-01-a.jpg",
 *        "images/products/kleid-01-b.jpg"
 *      ]
 * 4. Die mitgelieferten .svg-Dateien sind nur Platzhalter und können
 *    danach gelöscht werden. Alt-Texte in  imageAlts  bitte auf Deutsch
 *    und beschreibend halten (SEO + Barrierefreiheit).
 *
 * -------------------------------------------------------------------------
 * NEUEN ARTIKEL HINZUFÜGEN
 * -------------------------------------------------------------------------
 * Kopieren Sie einen bestehenden Block in PRODUCTS, vergeben Sie eine
 * eindeutige id (z. B. "p9") und articleNumber (z. B. "MS-4003"),
 * setzen Sie category auf einen der Werte:
 *   "kleider" | "blusen-tops" | "maentel-blazer" | "accessoires"
 * featured: true  zeigt den Artikel auf der Startseite.
 *
 * -------------------------------------------------------------------------
 * ARTIKEL BEARBEITEN / LÖSCHEN
 * -------------------------------------------------------------------------
 * Bearbeiten: Felder im betreffenden Objekt ändern und speichern.
 * Löschen: den kompletten Objekt-Block (inkl. Komma) entfernen.
 *
 * Es werden KEINE öffentlichen Verkaufspreise ausgegeben.
 * Großhandelspreise, Mindestmengen und Konditionen nur nach Anfrage.
 * =============================================================================
 */
(function (global) {
  "use strict";

  var CATEGORIES = [
    { id: "alle", label: "Alle" },
    { id: "kleider", label: "Kleider" },
    { id: "blusen-tops", label: "Blusen & Tops" },
    { id: "maentel-blazer", label: "Mäntel & Blazer" },
    { id: "accessoires", label: "Accessoires" }
  ];

  var SIZES = ["XS", "S", "M", "L", "XL"];

  var PRODUCTS = [
    {
      id: "p1",
      articleNumber: "MS-1001",
      title: "Seidenkleid Firenze",
      category: "kleider",
      featured: true,
      shortDescription: "Fließendes Midi-Kleid in italienischer Seidenoptik – für Boutiquen mit Abend- und Eventsortiment.",
      description:
        "Das Seidenkleid Firenze verbindet einen schlichten A-Schnitt mit einem weichen Fall. Geeignet als Kernartikel für Damenboutiquen, die italienische Abendmode führen. Futter leicht, Saum präzise verarbeitet. Großhandelsmengen und Farbstaffeln klären wir telefonisch.",
      fabric: "Seidenoptik-Mischgewebe, leichtes Futter, unsichtbarer Reißverschluss.",
      fit: "A-Linie, Midi-Länge, taillenbetont ohne einzuengen. Größenlauf XS–XL.",
      sizes: SIZES.slice(),
      images: [
        "images/products/kleid-01-a.svg",
        "images/products/kleid-01-b.svg"
      ],
      imageAlts: [
        "Seidenkleid Firenze, Vorderansicht, Platzhalterbild",
        "Seidenkleid Firenze, Detailansicht, Platzhalterbild"
      ]
    },
    {
      id: "p2",
      articleNumber: "MS-1002",
      title: "Midi-Kleid Milano",
      category: "kleider",
      featured: false,
      shortDescription: "Strukturiertes Jersey-Kleid mit klarer Linie – Alltagstauglich für den gehobenen Einzelhandel.",
      description:
        "Milano ist ein vielseitiges Midikleid mit dezentem Strukturjersey. Der Schnitt sitzt nah am Körper, bleibt aber bewegungsfreundlich. Ideal als Nachorder-Artikel für Stammkundinnen im stationären Handel.",
      fabric: "Feiner Strukturjersey, pflegeleicht, formstabil.",
      fit: "Schmaler Mittelsitz, Midi. Bitte Größensatz XS–XL in der Anfrage angeben.",
      sizes: SIZES.slice(),
      images: [
        "images/products/kleid-02-a.svg",
        "images/products/kleid-02-b.svg"
      ],
      imageAlts: [
        "Midi-Kleid Milano, Vorderansicht, Platzhalterbild",
        "Midi-Kleid Milano, Detailansicht, Platzhalterbild"
      ]
    },
    {
      id: "p3",
      articleNumber: "MS-2001",
      title: "Seidenbluse Como",
      category: "blusen-tops",
      featured: true,
      shortDescription: "Lockere Bluse mit verdeckter Knopfleiste – italienische Leichtigkeit für die Tageskollektion.",
      description:
        "Die Bluse Como ist ein Wholesale-Klassiker: glatte Front, weicher Kragen, Manschetten mit dezentem Knopf. Sie lässt sich zu Hosen und Röcken kombinieren und eignet sich für Capsule-Sortimente.",
      fabric: "Seidenoptik-Crêpe, leicht transparent – Futter optional nach Absprache.",
      fit: "Gerade, etwas weiter. Schulter betont, Länge hüftbedeckend.",
      sizes: SIZES.slice(),
      images: [
        "images/products/bluse-01-a.svg",
        "images/products/bluse-01-b.svg"
      ],
      imageAlts: [
        "Seidenbluse Como, Vorderansicht, Platzhalterbild",
        "Seidenbluse Como, Detailansicht, Platzhalterbild"
      ]
    },
    {
      id: "p4",
      articleNumber: "MS-2002",
      title: "Jersey-Top Roma",
      category: "blusen-tops",
      featured: false,
      shortDescription: "Figurnahes Basic-Top in edler Optik – Nachorder-Artikel für den täglichen Abverkauf.",
      description:
        "Roma ist ein hochwertiges Basic für Boutiquen, die italienische Basics neben Statement-Teilen führen. Der Stoff hält die Form und eignet sich als Layer unter Blazern.",
      fabric: "Feiner Viskose-Jersey mit Elasthan-Anteil, blickdicht.",
      fit: "Tailliert, normale Länge. Größen XS–XL im Satz.",
      sizes: SIZES.slice(),
      images: [
        "images/products/top-01-a.svg",
        "images/products/top-01-b.svg"
      ],
      imageAlts: [
        "Jersey-Top Roma, Vorderansicht, Platzhalterbild",
        "Jersey-Top Roma, Detailansicht, Platzhalterbild"
      ]
    },
    {
      id: "p5",
      articleNumber: "MS-3001",
      title: "Wollmantel Venezia",
      category: "maentel-blazer",
      featured: true,
      shortDescription: "Langer Mantel in warmer Wolloptik – Saisonware für gehobene Damenboutiquen.",
      description:
        "Venezia ist ein langer, gerader Mantel mit verdeckter Knopfleiste und durchgehendem Futter. Die Silhouette ist klar und zurückhaltend – geeignet als Leitartikel der Herbst-/Winterkollektion.",
      fabric: "Wollmischgewebe, sattes Futter, Hornoptik-Knöpfe.",
      fit: "Gerade, knielang plus. Schulter betont, Gürtel optional nach Absprache.",
      sizes: SIZES.slice(),
      images: [
        "images/products/mantel-01-a.svg",
        "images/products/mantel-01-b.svg"
      ],
      imageAlts: [
        "Wollmantel Venezia, Vorderansicht, Platzhalterbild",
        "Wollmantel Venezia, Detailansicht, Platzhalterbild"
      ]
    },
    {
      id: "p6",
      articleNumber: "MS-3002",
      title: "Blazer Torino",
      category: "maentel-blazer",
      featured: false,
      shortDescription: "Taillierter Blazer mit weicher Schulter – Business- und Boutique-Alltag.",
      description:
        "Torino bringt italienische Schneidertradition in ein tragbares Wholesale-Modell. Die weiche Schulter und der Ein-Knopf-Verschluss machen ihn vielseitig für Hosenanzüge und Kleider.",
      fabric: "Leichtes Twill-Gewebe, Halbfutter, Stretch-Anteil.",
      fit: "Tailliert, normale Ärmellänge. Größenlauf XS–XL.",
      sizes: SIZES.slice(),
      images: [
        "images/products/blazer-01-a.svg",
        "images/products/blazer-01-b.svg"
      ],
      imageAlts: [
        "Blazer Torino, Vorderansicht, Platzhalterbild",
        "Blazer Torino, Detailansicht, Platzhalterbild"
      ]
    },
    {
      id: "p7",
      articleNumber: "MS-4001",
      title: "Seidenschal Capri",
      category: "accessoires",
      featured: true,
      shortDescription: "Leichter Schal mit warmem Druck – Impulsartikel an der Boutique-Kasse.",
      description:
        "Capri ist als Accessoire mit hoher Marge und geringem Platzbedarf gedacht. Der Schal lässt sich farblich zur Kleidungskollektion staffeln. Mindestmengen und Farbkarten besprechen wir nach Ihrer Anfrage.",
      fabric: "Seidenoptik-Voile, gerollter Saum.",
      fit: "Einheitsgröße im Accessoire-Sinn; Größenwahl XS–XL dient der internen Positionsführung.",
      sizes: SIZES.slice(),
      images: [
        "images/products/schal-01-a.svg",
        "images/products/schal-01-b.svg"
      ],
      imageAlts: [
        "Seidenschal Capri, Gesamtansicht, Platzhalterbild",
        "Seidenschal Capri, Detailansicht, Platzhalterbild"
      ]
    },
    {
      id: "p8",
      articleNumber: "MS-4002",
      title: "Ledergürtel Siena",
      category: "accessoires",
      featured: false,
      shortDescription: "Schmaler Gürtel in Cognac-Tönen – Abschluss für Kleider und Blazer im Sortiment.",
      description:
        "Siena ergänzt Kleider und Mäntel der Kollektion. Das Leder ist weich und formstabil, die Schließe zurückhaltend. Größen XS–XL entsprechen den Gürtellängen der Konfektionsgrößen.",
      fabric: "Glattleder-Optik, metallfreie Optik-Schließe in Altgold.",
      fit: "Schmal, für Kleider und Hosen. Größe analog Konfektion XS–XL wählen.",
      sizes: SIZES.slice(),
      images: [
        "images/products/guertel-01-a.svg",
        "images/products/guertel-01-b.svg"
      ],
      imageAlts: [
        "Ledergürtel Siena, Gesamtansicht, Platzhalterbild",
        "Ledergürtel Siena, Detailansicht, Platzhalterbild"
      ]
    }
  ];

  global.MY_STYLE_CATALOG = {
    categories: CATEGORIES,
    sizes: SIZES,
    products: PRODUCTS
  };
})(window);
