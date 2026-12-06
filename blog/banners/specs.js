// The blog posts' banners, one to a post, keyed by the post's folder name
// (blog/banners/{id}.png and {id}-dark.png). Like the template banners they
// are drawn by styles/hairline.js, a verbatim copy of the ph-image skill's
// hairline engine: shot to PNGs by resources/R/make-banners.R, and live in
// the blog list, where they move under the pointer and follow the
// appearance. Each says in one picture what its post says; the ph-image
// skill's hairline.md has the rules. The two release posts that are also on
// pingfan.org (v1.0.0 and v1.4.0) keep that site's banners.

window.HAIRLINE_SPECS = Object.assign(window.HAIRLINE_SPECS || {}, {
  // The v1.4.0 redesign: the same survey page before and after, the old one
  // small, faded and gray, the new one forward in the theme's color.
  "2026-12-06-surveydown-version-1-4": {
    key: "sage", layout: "top",
    mark: { fig: "hex" }, title: ["surveydown"], lang: "r", tag: "v1.4.0",
    items: [
      { id: "old", k: "win", body: "sdpage", old: true, dim: true, at: [0, 0.3], span: [2.25, 2.1], depth: 0.4 },
      { id: "go", k: "fig", fig: "advance", at: [2.35, 0.975], span: [0.6, 0.6], depth: 0.7 },
      { id: "new", k: "win", body: "sdpage", sparkle: true, at: [3.05, 0], span: [2.95, 2.4], key: true }
    ]
  },
  // v1.0.0: the mark, name and version large, and what the package does:
  // a text file with `# Hello` becomes a survey with Hello typeset.
  "2025-11-21-announcing-surveydown-version-1": {
    key: "slate", layout: "scene", words: "nw", inset: [0, 46], room: 490,
    mark: { fig: "hex", size: 300 }, title: ["surveydown"], lang: "r", tag: "v1.0.0",
    items: [
      { id: "qmd", k: "win", file: true, at: [2.558, 0.5885], span: [1.404, 2.385], body: "qmd", head: "# Hello", label: "survey.qmd" },
      { id: "survey", k: "win", at: [4.106, 0.3], span: [1.933, 2.654], body: "survey", title: "Hello", progress: 0.4, key: true }
    ],
    links: [["qmd", "survey", "flow"]]
  },
  // v0.14.0: the same two pages written with fences, each opened and closed
  // by `:::`, and with the shorthand, one `--- id` line before each page.
  "2025-11-15-shorthand-page-syntax": {
    key: "mauve", layout: "top",
    mark: { fig: "hex" }, lead: "Shorthand", title: ["Page Syntax"], lang: "r", tag: "v0.14.0",
    items: [
      { id: "old", k: "win", file: true, body: "code", bars: true, dim: true, at: [0, 0.2], span: [2.4, 2.2], depth: 0.4,
        lines: [":::", "Welcome to our", ":::", ":::", "Please tell us", ":::"], hi: [0, 2, 3, 5] },
      { id: "go", k: "fig", fig: "advance", at: [2.55, 1.0], span: [0.6, 0.6], depth: 0.7 },
      { id: "new", k: "win", file: true, body: "code", bars: true, sparkle: true, at: [3.35, 0.55], span: [2.65, 1.85], key: true,
        lines: ["--- welcome", "Welcome to our", "--- questions", "Please tell us"], hi: [0, 2] }
    ]
  },
  // The studio is one app with three tabs: build the survey from blocks,
  // preview it as rendered, read the responses.
  "2025-06-29-sdstudio": {
    key: "accent", layout: "top",
    mark: { fig: "hex", inner: "studio" }, lead: "Introducing", title: ["sdstudio"], lang: "r",
    items: [
      { id: "app", k: "win", at: [0, 0.22], span: [6, 2.18], body: "host", key: true, depth: 0.4 },
      { id: "build", k: "fig", fig: "module", of: "blocks", name: "Build", at: [0.125, 0.65], span: [1.942, 1.6], depth: 0.85 },
      { id: "preview", k: "fig", fig: "module", of: "preview", name: "Preview", at: [2.029, 0.65], span: [1.942, 1.6], depth: 0.85 },
      { id: "responses", k: "fig", fig: "module", of: "grid", name: "Responses", at: [3.933, 0.65], span: [1.942, 1.6], depth: 0.85 }
    ]
  },
  // The gadgets live in RStudio: its mark and name, and its four-pane
  // window with the page gadget open over it (Cancel, the title and Done
  // over the page ID's field and the Create Page button). Not joined: the
  // gadget does not come from RStudio, it opens in it.
  "2025-04-08-surveydown-gadgets": {
    key: "ochre", layout: "top",
    mark: { fig: "hex" }, title: ["Gadgets"], lang: "r",
    items: [
      { id: "rstudio", k: "fig", fig: "rstudio", at: [0, 0.3], span: [1.4, 1.8], label: "RStudio" },
      { id: "ide", k: "win", body: "ide", at: [1.6, 0], span: [4.4, 2.4], depth: 0.3 },
      { id: "gadget", k: "win", body: "gadget", title: "Add Page", value: "welcome", at: [2.4, 0.25], span: [2.8, 2.15], key: true }
    ]
  },
  // On CRAN: the one line that installs it, and the package it installs.
  "2024-12-20-surveydown-on-cran": {
    key: "rose", layout: "top",
    title: ["surveydown is on CRAN"], lang: "r", tag: "v0.7.2",
    items: [
      { id: "cmd", k: "win", at: [0, 0.4], span: [4.63, 1.6], body: "prompt", cmd: "install.packages(\"surveydown\")", hot: true },
      { id: "pkg", k: "fig", fig: "hex", at: [4.93, 0.3], span: [1.07, 1.8], key: true }
    ],
    links: [["cmd", "pkg"]]
  },
  // v0.3.0: the survey is written in survey.qmd and its logic in app.R,
  // and the two together make the survey: a sum, not a flow.
  "2024-09-18-new-app-design": {
    key: "sage", layout: "top",
    mark: { fig: "hex" }, title: ["New Architecture"], lang: "r", tag: "v0.3.0",
    items: [
      { id: "qmd", k: "win", file: true, at: [0, 0.2], span: [1.45, 2.05], body: "qmd", head: "# Hello", label: "survey.qmd" },
      { id: "plus", k: "fig", fig: "op", of: "plus", at: [1.45, 0.875], span: [0.4, 0.4] },
      { id: "app", k: "win", file: true, at: [1.85, 0.2], span: [1.85, 2.05], body: "code", bars: true, label: "app.R",
        lines: ["server <-", "sd_server()", "shinyApp("], hi: [1] },
      { id: "equals", k: "fig", fig: "op", of: "equals", at: [3.7, 0.875], span: [0.4, 0.4] },
      { id: "survey", k: "win", at: [4.1, 0], span: [1.9, 2.4], body: "survey", title: "Hello", progress: 0.4, key: true }
    ]
  },
  // A conjoint survey: one choice question as a respondent sees it, three
  // apples at three prices and freshness (the conjoint template's banner).
  "2024-08-28-choice-based-conjoint-surveys-with-surveydown": {
    key: "rose", layout: "top",
    mark: { fig: "hex" }, lead: "Choice-based", title: ["Conjoint Surveys"], lang: "r",
    items: [
      { id: "q", k: "win", bare: true, at: [0, 0.15], span: [6, 2.25], body: "offers", key: true,
        icons: ["apple", "apple", "apple"], max: 3,
        cells: [["$4", 3], ["$2.50", 2], ["$1.50", 1]] }
    ]
  },
  // The package: a text file becomes a survey, whose answers are stored in
  // a database.
  "2024-08-21-introducing-surveydown": {
    key: "slate", layout: "top",
    mark: { fig: "hex" }, lead: "Introducing", title: ["surveydown"], lang: "r",
    items: [
      { id: "qmd", k: "win", file: true, at: [0, 0.35], span: [1.596, 1.9], body: "qmd", head: "# Hello", label: "survey.qmd" },
      { id: "survey", k: "win", at: [1.865, 0.15], span: [2.365, 2.25], body: "survey", title: "Hello", key: true },
      { id: "db", k: "fig", fig: "db", at: [4.5, 0.35], span: [1.5, 1.9], label: "Supabase" }
    ],
    links: [["qmd", "survey", "flow"], ["survey", "db", "flow"]]
  }
});
