# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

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

### Development Workflow
- Edit `.qmd` files in root, `docs/`, `blog/`, or `templates/` directories
- Use `quarto preview` for live development with auto-refresh
- The `chunks/` directory contains reusable content snippets included via `{{< include >}}`

## Architecture

### File Structure
- **_quarto.yml** - Main Quarto project configuration with website structure, navigation, and rendering options
- **docs/*.qmd** - Documentation pages covering surveydown features and usage
- **templates/*.qmd** - Live examples and templates for different survey types
- **blog/*.qmd** - Blog posts and announcements  
- **css/** - Custom styling (surveydown.css, templates.css, theme.scss)
- **chunks/** - Reusable content snippets included across pages
- **images/** - Static assets including logos, screenshots, and diagrams
- **_site/** - Generated website output (git-ignored)

### Key Architecture Concepts
- **Documentation structure**: Organized into logical sections (Survey Basics, Question Development, Survey Design Concepts, etc.) as defined in the sidebar navigation
- **Template system**: one page per template in `templates/`, with its GitHub repo, a live demo on Posit Connect Cloud where there is one, and its walkthrough video (served by jsDelivr from the template's repo)
- **Template banners**: drawn in code by the ph-image skill's hairline engine (`js/hairline.js`, a verbatim copy of the skill's `hairline/engine.js`) from `templates/banners/specs.js`. `Rscript make-banners.R [id ...]` shoots `templates/banners/{id}.png` and `{id}-dark.png`; the Templates page draws them live, moving under the pointer and following the appearance. A banner carries its template's title, whole (the listing card shows only the description and the categories), and the template's own questions and options where they fit. A new template needs a spec, a shot, and its name in the dark-twin list in `css/theme.scss`; a new category needs its banner color in that file's `$card-keys` too.
- **Content reuse**: Common content stored in `chunks/` and included via Quarto's include directive
- **R dependencies**: Listed in DESCRIPTION file, includes core packages like surveydown, dplyr, leaflet, plotly

### Navigation Structure
The site uses a two-sidebar approach:
1. **Documentation sidebar**: Hierarchical navigation for all docs content
2. **Templates sidebar**: Categorized examples (Basic, Randomization, Reactivity, Conjoint, Custom)

### Styling System
- Uses Quarto's theme system with Bootstrap 5
- Light/dark theme support via flatly/darkly themes; the appearance follows the system (`respect-user-color-scheme`) and the navbar toggle pins one
- Custom SCSS in `css/theme.scss`: tokens for both appearances at its top (page, panel, hairlines, the slate frame, the teal accent), then the navbar (the hex icon and the name, the live version, the page links, then one capsule of the GitHub pill, RSS, the appearance toggle and the search), the fixed footer (the lab, the package, the source) and the template grid, after pingfan.org's and emaki.lol's styling; the page colors are emaki.lol's
- `js/site.js`: the navbar's live version (latest GitHub release, else jsDelivr's latest tag) and GitHub pill (stars, forks, a menu), cached a few hours in localStorage, the footer's year, the template breadcrumb (Templates > the template), the cards' one-time reveal, the navbar link of the section a page is in, and the phone menu's slide. `templates/_metadata.yml` replaces the site's `include-after-body`, so it loads `js/site.js` again
- Template-specific styles in `css/templates.css`
- Documentation styles in `css/surveydown.css`

## Content Development

### Adding Documentation
1. Create new `.qmd` file in `docs/`
2. Add navigation entry to `_quarto.yml` sidebar
3. Use existing content structure and styling patterns
4. Include reusable chunks from `chunks/` when appropriate

### Adding Templates  
1. Create new `.qmd` file in `templates/`
2. Add metadata (title, date, categories, image, description)
3. Include link to live demo and GitHub repo 
4. Add iframe embed of live template
5. Update `_quarto.yml` templates sidebar navigation

### R Code Integration
- R code blocks are set to `eval: false` by default (see _quarto.yml execute settings)
- Use `#| eval: true` for blocks that should execute
- Common R setup in `_common.R` for shared functions
- Knitr options configured for clean output formatting
