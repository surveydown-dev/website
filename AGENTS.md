# AGENTS.md

This file provides guidance to coding agents working with code in this repository.

## Project Overview

This is the source code for the [surveydown.org](https://surveydown.org/) website, which documents the surveydown R package for creating online surveys. The site is built using **Quarto** and deployed via **Netlify**.

**surveydown** is a platform that combines:
- **Quarto** for designing surveys using markdown and R code
- **Shiny** for rendering surveys as interactive web applications  
- **PostgreSQL/Supabase** for storing survey response data

## Common Commands

### Building and Previewing
- `quarto render` - Render the entire website to `_site/` directory
- `quarto preview` - Start local development server (port 5678 by default)
- `quarto preview --port 5678` - Preview with specific port (as configured in _quarto.yml)
- Never run `quarto render` while `quarto preview` is running: the two write the same files and collide (failed copies, stray `about.html` or `docs_files/` in the root, a stopped preview). With a preview running, check pages through it

### Development Workflow
- Edit `.qmd` files in root, `docs/`, `blog/`, or `templates/` directories
- Use `quarto preview` for live development with auto-refresh
- The `resources/chunks/` directory contains reusable content snippets included via `{{< include >}}`

## Architecture

### File Structure
- **_quarto.yml** - Main Quarto project configuration with website structure, navigation, and rendering options
- **docs/*.qmd** - Documentation pages covering surveydown features and usage
- **templates/*.qmd** - Live examples and templates for different survey types
- **blog/*.qmd** - Blog posts and announcements. A post that is also on pingfan.org is written there only: its page here holds the front matter and one chunk that reads the post from pingfan.org's public repository (raw.githubusercontent.com/pingfan-hu/website) at render time, leaves out its front matter and its link buttons, points its images at the same folder there, swaps its R mark for this site's `{{< var r >}}`, and shows its code unrun (`blog/2026-12-06-surveydown-version-1-4`). Its banner is read from there too, and its components (`.sdr-*`, under The v1.4.0 post in `styles/theme.scss`) are drawn on this site's tokens. A change to the post on pingfan.org reaches this site at its next render (on a push, or the weekly build). Every post's banner is drawn by the hairline engine (`styles/hairline.js`) from `blog/banners/specs.js`, keyed by the post's folder, shot to `blog/banners/{id}.png` and `{id}-dark.png` by `Rscript resources/R/make-banners.R [id ...]` (which shoots the template banners too), and named in the post's front matter as `image: "/blog/banners/{id}.png"`; a new post gets a spec, drawn from the whole post by the ph-image skill's hairline rules, with surveydown's hexagon at its top left before the title (sdstudio's post takes its own; the CRAN banner's picture is the hexagon), and its id in `$blog-banners` in `styles/theme.scss` (the dark twins). The blog list is pingfan.org's: each post a card whose layout follows its own width (under 576 wide the words, the banner at the card's full width, then the date and the authors on one line; wider, the words at the left over that line and the banner at the right, 240 to 280 wide), the banners drawn live, the card's edge taking its banner's color under the pointer, the authors wrapped between names by `styles/site.js` (Listing Authors). Each post names all its authors in its own front matter, in order: `blog/_metadata.yml` sets no author, since Quarto puts a folder default ahead of a post's own list, so a default John Paul Helveston always came first. An author is a plain `name` with a `url`, never a Markdown link in the name, which put a link inside the card's link and broke its foot.
- **styles/** - Custom styling (templates.css, theme.scss), the landing page's hero template (`_hero.ejs.html`) and the site's scripts (`site.js`, `hairline.js`)
- **resources/** - What the pages draw on: `chunks/` (reusable content snippets included across pages), `files/` (data read by the docs' live examples), `images/` (logos, screenshots and diagrams) and `R/` (the scripts that redraw the template banners and the question screenshots, run from the repo root)
- **_site/** - Generated website output (git-ignored)
- File and folder names are kebab-case. The names that start with an underscore are Quarto's (`_quarto.yml`, `_variables.yml`, `_metadata.yml`, `_hero.ejs.html`: config, or files never rendered as pages). A template page lists its earlier snake_case address under `aliases:`, so links to it from papers and courses still arrive; a template's `sd_create_survey()` name and its GitHub repository (`template_<name>`) stay as the package and GitHub have them

### Key Architecture Concepts
- **Documentation structure**: Organized into logical sections (Survey Basics, Question Development, Survey Design Concepts, etc.) as defined in the sidebar navigation
- **Template system**: one page per template in `templates/`, with its GitHub repo, a live demo on Posit Connect Cloud where there is one, and its walkthrough video (served by jsDelivr from the template's repo)
- **Template banners**: drawn in code by the ph-image skill's hairline engine (`styles/hairline.js`, a verbatim copy of the skill's `hairline/engine.js`; `resources/R/make-banners.R` refuses to shoot when they differ, so a change to one is copied to the other). from `templates/banners/specs.js`. `Rscript resources/R/make-banners.R [id ...]` shoots `templates/banners/{id}.png` and `{id}-dark.png`; the Templates page draws them live, moving under the pointer and following the appearance. A banner carries its template's title, whole (the listing card shows only the description and the categories), and the template's own questions and options where they fit. A new template needs a spec, a shot, and its name in the dark-twin list in `styles/theme.scss`; a new category needs its banner color in that file's `$card-keys` too.
- **Content reuse**: Common content stored in `resources/chunks/` and included via Quarto's include directive
- **R dependencies**: Listed in DESCRIPTION file, includes core packages like surveydown, dplyr, leaflet, plotly

### Navigation Structure
The site uses a two-sidebar approach:
1. **Documentation sidebar**: Hierarchical navigation for all docs content
2. **Templates sidebar**: Categorized examples (Basic, Randomization, Reactivity, Conjoint, Custom)

### Styling System
- Uses Quarto's theme system with Bootstrap 5
- Light/dark theme support via flatly/darkly themes; the appearance follows the system (`respect-user-color-scheme`) and the navbar toggle pins one
- The layout and type follow emaki.lol (`~/Documents/alkaline/emaki.lol`, its `docs/design.md`), with surveydown's teal accent, slate frame and own faces: Raleway for the words with Roboto for numerals, at 17 px (16 below 600 wide); the titles and headings in Optima Bold at 700 (the name's face; Apple's systems have it, Windows takes Candara; at 800 Optima takes its ExtraBlack); the system sans for the navbar and the footer, JetBrains Mono for the version, Source Serif 4 for the copyright, Maple Mono for the chips and the category list, Optima for the name; no rule under a heading, a soft fading line between a docs page's sections, hairline bullets and tables, quiet callouts washed in their kind's color, the title block in one layout at every width (a page's categories as chips (rectangles with round corners in Maple Mono, as on the template cards) at the right end of its breadcrumb's line, over the title on a wide screen and in the bar under the navbar on a phone (where the trail keeps to one line, a long name cut short), or over the title on a page with no breadcrumb (a blog post); the title and the line under it scaling with the window; a template's pills, GitHub then Live Demo, on the title's line past a short hairline, by its middle, Live Demo its glyph alone in a narrow block (a container query); a post's authors and date in a row under the line), close to Quarto's spacing. The page grid follows emaki.lol's (`grid` in `_quarto.yml`: 300 menu, so no entry in either menu wraps, 804 words, 240 contents). Both menus (docs and templates) are docked on Quarto's light panel, a group's label and the page showing in bold; Quarto takes one style for every sidebar from the first, so the two must stay alike. In the dark the menus take the dark panel with a hairline at its edge. The light page, panels and hairlines are tinted with the frame's slate (not emaki.lol's cream), so code panels and the banners' colors stand clear of the page. Each docs and template page ends with the way to the page before and after
- Custom SCSS in `styles/theme.scss`: tokens for both appearances at its top (page, panel, hairlines, the slate frame, the teal accent and its deep shade `--link` for words, the code inks), the page and its type, then the navbar (56px: the hex icon and the name, which light together under the pointer, the live version, the page links, then one capsule of the GitHub pill, RSS, the appearance toggle and the search), the fixed footer (38.25px: the lab, the package, the source), then the elements: pills in emaki.lol's and pingfan.org's language (`.pill`, a full round in the chrome's face with an icon before its word; `.pill-accent` for the one thing a page is for; `.pill-sm` beside a title or in a line of words; `.i-<name>` for a glyph, as on a template title's Live Demo; `.pill-icon` for a pill that is its glyph alone, a round with its name as the tooltip, as on a template title's GitHub), tool links after pingfan.org's (`.tool`: a glyph in the tool's color before its name under one drawn underline, written once in `_variables.yml` (`quarto`, `shiny`, `postgres`, `supabase`, `shinyapps`, `rstudio_ide`, `vscode`, `positron`) or in place as `[[]{.glyph .glyph-<name> aria-hidden="true"}Name](url){.tool}` (GitHub, Posit Connect, Hugging Face Spaces, Google Cloud Run, Claude Code, Quarto Pub); `rproject` and `r` are R's logo alone, in color, linked to CRAN or not (never followed by the letter R). Shiny, PostgreSQL and Positron take their official logos in full color, as files: `resources/images/logo-shiny.svg` (Posit's hex sticker), `resources/images/logo-postgresql.svg` (Slonik, from PostgreSQL's press kit) and `resources/images/logo-positron.svg` (the icon in Positron's repository). A new tool takes Tabler's brand icon where there is one, else one drawn on Tabler's grid and stroke from the official mark, added to `$glyphs`, the `.glyph-<name>` list and `$tool-tints` in its maker's color), the landing page's hero (drawn by `styles/_hero.ejs.html`, index.qmd's own about template, which puts the logo before the words; one layout at every width, no wider than 58rem, after pingfan.org's masthead, so the page changes smoothly as the window does: the logo floats at the right and the words flow around its hexagon (`shape-outside`), not the square picture, the logo, the title and the room above them scaling with the window, the description held to a reading measure; no breakpoints in it) the package sites under the description (`resources/chunks/description.qmd`, also on About: the label, a short hairline, then the two sites, each its hex before its name in the ink, underlined only under the pointer; on one line down to a 393-wide phone, the label on a line of its own in a narrower column), the Get started pill in the accent (`.home-actions`), and four cards (`.home-pill`, each in a banner key: About slate, Templates mauve, Docs sage, FAQ ochre; the icon in a washed circle beside the name and a line on what the section holds; two by two at every width, all four one size, no wider than 38em; each line is two lines on a wide screen (keep a new one about 50 to 60 characters) and may take more on a narrow one, where all four stay one size; below 480 wide the icon stands beside the name and the line runs under both, beside the logo while they fit and under it after), a video in a card (`.video-card`, as on About), code, callouts, tables, tabsets, the blog list, the Docs page's cards (`.docs-card`), the menus (`#quarto-sidebar.docked`, light and dark), the table of contents, the page navigation, and the template grid. The navbar and footer heights match emaki.lol's, and so does their one hover: every link in the frame rests at 0.88 opacity and comes to full under the pointer (`frame-link`)
- `styles/site.js`: the navbar's live version (latest GitHub release, else jsDelivr's latest tag) and GitHub pill (stars, forks, a menu), cached a few hours in localStorage, the footer's year, the template breadcrumb (Templates > the template), a page's category chips moved onto its breadcrumb's line (a copy in the phone's bar that follows the chips as Quarto links them), the template cards' one-time reveal, a copy button on a callout marked `.copyable` (the suggested citation on About), the package stylesheet for live questions, the appearance switch (the other appearance's stylesheets fetched ahead, transitions off while it switches, so no color lags), the navbar link of the section a page is in, and the phone menu's slide. `templates/_metadata.yml` replaces the site's `include-after-body`, so it loads `styles/site.js` again
- Template-specific styles in `styles/templates.css`
- Live questions (`sd_question()` output in a chunk, on the docs pages and a blog post) take the package's own `inst/css/surveydown.css`, fetched from its repository by `styles/site.js` and wrapped in `@scope (.cell-output-display)` so its page rules stay off the site; its paper, ink and accent are mapped to the site's tokens. The package's `inst/js/layout.js` comes with it, and `styles/site.js` stands in for what Shiny and Bootstrap 3 do in a survey (pressing a choice button, hiding its radio). No page needs a `css:` line for it, and no page sets `shiny::shinyOptions(bootstrapTheme = ...)`: without it, `sd_question()` writes a survey's own markup, which the package's CSS is written for. A page whose questions bring a widget's scripts (shinyWidgets' button groups, selectize for a select) includes `resources/chunks/live-questions.qmd` after its setup chunk: those scripts need jQuery and Shiny, which the site does not load, so the chunk writes the questions' HTML without them

## Content Development

### Adding Documentation
1. Create new `.qmd` file in `docs/`
2. Add navigation entry to `_quarto.yml` sidebar
   - The Docs page (`docs.qmd`) draws one card per sidebar section from `_quarto.yml`, linking to the section's first page; a section's icon (a Bootstrap icon) and one-sentence brief are in the `sections` list in `docs.qmd`, so a new section needs its line there
3. Use existing content structure and styling patterns
4. Include reusable chunks from `resources/chunks/` when appropriate

### Adding Templates  
1. Create new `.qmd` file in `templates/`
2. Add metadata (title, date, categories, image, description)
3. Include link to live demo and GitHub repo 
4. Add iframe embed of live template
5. Update `_quarto.yml` templates sidebar navigation

### R Code Integration
- R code blocks are set to `eval: false` by default (see _quarto.yml execute settings)
- Use `#| eval: true` for blocks that should execute
- Knitr options configured for clean output formatting
