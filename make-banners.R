# Regenerate the template banners in templates/banners/ that the Templates
# page shows on each card. Each banner is a 4:3 shot of the template's survey,
# taken at a 640 x 480 window (2.5 times the pixels, 1600 x 1200): narrow enough
# that the survey text reads at card size, and wider than the phone layout
# (575 px and below).
#
# Run from the website repo root, with the current surveydown version
# installed and the template repos checked out next to this one:
#   Rscript make-banners.R [templates_dir] [template ...]
# templates_dir defaults to ../templates; name templates to redo only those.
# Requires: surveydown, shiny, chromote, processx, Google Chrome, and the
# packages each template's app.R loads. live_polling needs its .env.

library(chromote)

args <- commandArgs(trailingOnly = TRUE)
templates_dir <- normalizePath(if (length(args) >= 1) args[1] else "../templates", mustWork = TRUE)
only <- if (length(args) >= 2) args[-1] else character(0)
out_dir <- normalizePath("templates/banners", mustWork = TRUE)
port <- 8131
width <- 640
height <- 480
scale <- 2.5

# -- Steps that bring a survey to the state its banner shows --------------
# Most banners show the first page. The rest show what the template is about:
# a conjoint question, a clicked map or chart, the live results.

ev <- function(b, js) {
  b$Runtime$evaluate(js, awaitPromise = TRUE, returnByValue = TRUE)$result$value
}

settle <- function(b, secs = 1) {
  Sys.sleep(secs)
  for (i in 1:60) {
    if (!isTRUE(ev(b, "document.documentElement.classList.contains('shiny-busy')"))) break
    Sys.sleep(0.25)
  }
  Sys.sleep(0.5)
}

# Click what holds a control (its label or button), as a respondent would
click <- function(b, sel, secs = 0.6) {
  ok <- ev(b, sprintf(
    "(() => { const el = document.querySelector(%s); if (!el) return false;
       (el.closest('button, label') || el).click(); return true; })()",
    jsonlite::toJSON(sel, auto_unbox = TRUE)
  ))
  if (!isTRUE(ok)) stop("nothing matches ", sel)
  settle(b, secs)
}

type_text <- function(b, id, value) {
  ev(b, sprintf(
    "(() => { const el = document.getElementById(%s); el.value = %s;
       el.dispatchEvent(new Event('input', {bubbles: true}));
       el.dispatchEvent(new Event('change', {bubbles: true})); return true; })()",
    jsonlite::toJSON(id, auto_unbox = TRUE), jsonlite::toJSON(value, auto_unbox = TRUE)
  ))
  settle(b, 0.4)
}

# A real mouse click at the center of an element (maps and charts listen
# for pointer events, not click())
mouse_click <- function(b, sel) {
  xy <- ev(b, sprintf(
    "(() => { const r = document.querySelector(%s).getBoundingClientRect();
       return {x: r.left + r.width / 2, y: r.top + r.height / 2}; })()",
    jsonlite::toJSON(sel, auto_unbox = TRUE)
  ))
  b$Input$dispatchMouseEvent(type = "mouseMoved", x = xy$x, y = xy$y)
  for (type in c("mousePressed", "mouseReleased")) {
    b$Input$dispatchMouseEvent(type = type, x = xy$x, y = xy$y, button = "left", clickCount = 1)
  }
  settle(b, 1.5)
}

opt <- function(id, value) sprintf('input[name="%s"][value="%s"]', id, value)

to_conjoint <- function(b) {
  click(b, "#welcome_next")
  click(b, opt("consent_age", "yes"))
  click(b, opt("consent_understand", "yes"))
  click(b, "#consent_next")
  click(b, opt("like_fruit", "yes"))
  type_text(b, "fav_fruit", "Mango")
  click(b, "#favorite_fruit_next")
  click(b, opt("screenout", "red"))
  click(b, "#screening_next")
  click(b, "#educational_next")
  click(b, opt("cbc_practice", "option_1"))
  click(b, "#cbc_practice_page_next")
  click(b, "#cbc_intro_next")
}

steps <- list(
  conjoint_buttons = to_conjoint,
  conjoint_tables = to_conjoint,
  custom_leaflet_map = function(b) {
    Sys.sleep(3) # map tiles
    mouse_click(b, "#usa_map")
    Sys.sleep(1)
  },
  custom_plotly_chart = function(b) {
    Sys.sleep(1.5)
    # A point in view, near the middle, so its label shows on the banner
    ev(b, "(() => {
      const pts = [...document.querySelectorAll('#scatter_plot .scatterlayer .points path')];
      const mid = innerWidth / 2;
      const seen = pts.filter(p => { const r = p.getBoundingClientRect(); return r.top > 150 && r.top < innerHeight - 140; });
      seen.sort((a, b) => Math.abs(a.getBoundingClientRect().left - mid) - Math.abs(b.getBoundingClientRect().left - mid));
      seen[0].classList.add('sd-banner-pick'); return true; })()")
    mouse_click(b, "#scatter_plot .sd-banner-pick")
  },
  live_polling = function(b) {
    click(b, opt("penguins", "adelie"))
    click(b, "#welcome_next", secs = 2)
    Sys.sleep(5) # the plot refreshes every 5 s
  },
  option_shuffling = function(b) {
    click(b, "#welcome_next")
    click(b, "#education_next")
    click(b, opt("fruit_mc", "apple"))
    click(b, '#fruit_mc_buttons input[value="banana"]')
    click(b, opt("fruit_mc_multiple", "apple"))
    click(b, '#fruit_mc_multiple_buttons input[value="mango"]')
    click(b, "#question_types_next")
  }
)

# -- Shoot each template --------------------------------------------------

shoot <- function(name) {
  dir <- file.path(templates_dir, paste0("template_", name))
  if (!dir.exists(dir)) stop("no template folder ", dir)
  # A fresh render with the installed surveydown
  unlink(file.path(dir, c("_survey", "preview_data.csv")), recursive = TRUE)
  log <- tempfile("banner_app_", fileext = ".log")
  app <- processx::process$new(
    "Rscript", c("-e", sprintf("shiny::runApp(%s, port = %d, launch.browser = FALSE)", deparse(dir), port)),
    stdout = log, stderr = "2>&1",
    # In the C locale knitr writes accented text ("Adélie") as "Ad<U+00E9>lie"
    env = c("current", LANG = "en_US.UTF-8", LC_ALL = "en_US.UTF-8")
  )
  on.exit({
    app$kill_tree()
    unlink(file.path(dir, c("_survey", "preview_data.csv")), recursive = TRUE)
  })
  url <- sprintf("http://127.0.0.1:%d/", port)
  up <- FALSE
  for (i in 1:90) {
    up <- tryCatch(curl::curl_fetch_memory(url)$status_code == 200, error = function(e) FALSE)
    if (up || !app$is_alive()) break
    Sys.sleep(2)
  }
  if (!up) stop(name, ": the app did not start:\n", paste(readLines(log, warn = FALSE), collapse = "\n"))

  b <- ChromoteSession$new(width = width, height = height)
  on.exit(b$close(), add = TRUE)
  b$Emulation$setDeviceMetricsOverride(width = width, height = height, deviceScaleFactor = scale, mobile = FALSE)
  b$Page$navigate(url)
  Sys.sleep(4)
  settle(b)
  if (!is.null(steps[[name]])) steps[[name]](b)
  # The preview-mode strip is for the survey's designer, not part of the survey
  ev(b, "(() => { const s = document.createElement('style');
           s.textContent = '.sd-mode-banner { display: none !important; }';
           document.head.appendChild(s);
           // the room kept for the strip under the footer
           document.body.classList.remove('sd-banner');
           window.scrollTo(0, 0); return true; })()")
  ev(b, "document.fonts.ready.then(() => true)")
  Sys.sleep(1.5) # transitions (a new page fades in)
  out <- file.path(out_dir, paste0(name, ".png"))
  writeBin(jsonlite::base64_dec(b$Page$captureScreenshot(format = "png")$data), out)
  cat("wrote", out, "\n")
}

names <- sub("^template_", "", basename(list.dirs(templates_dir, recursive = FALSE)))
names <- names[file.exists(file.path(out_dir, paste0(names, ".png")))]
if (length(only)) names <- intersect(names, only)
for (name in names) {
  cat("--", name, "\n")
  tryCatch(shoot(name), error = function(e) cat("FAILED", name, ":", conditionMessage(e), "\n"))
}
