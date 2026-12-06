// The top-level pages' banners, each the page's picture in link previews
// (resources/banners/{id}.png), after the old site banner
// (resources/images/banner.png, the hexagon over survey.qmd, the survey and
// PostgreSQL). Drawn by styles/hairline.js, a verbatim copy of the ph-image
// skill's hairline engine, and shot by resources/R/make-banners.R. Each
// carries surveydown's hexagon before its title and R's mark in the corner.

window.HAIRLINE_SPECS = Object.assign(window.HAIRLINE_SPECS || {}, {
  // The site, for the home page, About, 404 and any page without its own:
  // the text the designer writes, the survey it is rendered as, and the
  // database the answers go to.
  "page-home": {
    key: "slate", layout: "top",
    mark: { fig: "hex" }, title: ["surveydown"], lang: "r",
    items: [
      { id: "qmd", k: "win", file: true, at: [0, 0.2], span: [1.596, 2.05], body: "qmd", head: "# Hello", label: "survey.qmd" },
      { id: "survey", k: "win", at: [1.865, 0], span: [2.365, 2.4], body: "survey", title: "Hello", key: true },
      { id: "db", k: "fig", fig: "db", at: [4.5, 0.2], span: [1.5, 2.05], label: "PostgreSQL" }
    ],
    links: [["qmd", "survey", "flow"], ["survey", "db", "flow"]]
  },
  // The blog: an open book, a line being written.
  "page-blog": {
    key: "mauve", layout: "top",
    mark: { fig: "hex" }, title: ["Blog"], lang: "r",
    items: [
      { id: "book", k: "fig", fig: "book", at: [1.2, 0], span: [3.6, 2.4], key: true }
    ]
  },
  // The documentation: the guide to a survey's parts, its questions, its
  // data and where it is put online.
  "page-docs": {
    key: "sage", layout: "top",
    mark: { fig: "hex" }, title: ["Documentation"], lang: "r",
    items: [
      { id: "guide", k: "win", at: [0, 0.1], span: [6, 2.3], body: "host", key: true, depth: 0.4 },
      { id: "questions", k: "fig", fig: "module", of: "widget", type: "mc", name: "Questions", at: [0.125, 0.4], span: [1.942, 1.8], depth: 0.85 },
      { id: "data", k: "fig", fig: "module", of: "db", name: "Data", at: [2.029, 0.4], span: [1.942, 1.8], depth: 0.85 },
      { id: "deploy", k: "fig", fig: "module", of: "cloud", name: "Deploy", at: [3.933, 0.4], span: [1.942, 1.8], depth: 0.85 }
    ]
  },
  // The FAQ: questions in rows, the first open with its answer.
  "page-faq": {
    key: "ochre", layout: "top",
    mark: { fig: "hex" }, lead: "Frequently Asked", title: ["Questions"], lang: "r",
    items: [
      { id: "list", k: "win", bare: true, at: [0.4, 0.2], span: [5.2, 2.2], body: "accordion", q: "Is surveydown right for me?", n: 3, key: true }
    ]
  },
  // The templates: surveys to start from, each its own kind of question in a
  // template's own words (a choice, the Leaflet template's map of the
  // United States, a dropdown).
  // US is that template's, from templates/banners/specs.js, loaded first.
  "page-templates": {
    key: "rose", layout: "top",
    mark: { fig: "hex" }, title: ["Templates"], lang: "r",
    items: [
      { id: "basic", k: "win", at: [0, 0.2], span: [1.8, 2.2], body: "form", q: "Fruit", options: ["Apple", "Pear"], pick: 0, next: "Next", words: true },
      { id: "map", k: "win", at: [1.95, 0], span: [2.1, 2.4], body: "map", key: true,
        box: US.box, land: US.land, borders: US.borders, picks: US.states },
      { id: "select", k: "win", at: [4.2, 0.2], span: [1.8, 2.2], body: "select", q: "Year", items: ["2025", "2024", "2023", "2022"], pick: 1, bars: true }
    ]
  }
});
