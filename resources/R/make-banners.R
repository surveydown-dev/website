# Shoot the banners from their specs: the template banners
# (templates/banners/specs.js into templates/banners/), the top-level pages'
# banners (resources/banners/specs.js into resources/banners/) and the blog posts'
# banners (blog/banners/specs.js into blog/banners/), {id}.png and
# {id}-dark.png for each, drawn by the hairline engine of the ph-image skill
# (styles/hairline.js is a verbatim copy of it), which the Templates page and
# the blog list also run live.
#
# Run from the website repo root: Rscript resources/R/make-banners.R [id ...]
# With no ids, every banner of the three sets. Requires the ph-image skill (its
# hairline shooter, hairline/shoot.R), Google Chrome, and the fonts Optima
# and Maple Mono installed.

shoot <- path.expand("~/.claude/skills/ph-image/hairline/shoot.R")
if (!file.exists(shoot)) stop("make-banners.R: no ", shoot, " (the ph-image skill)", call. = FALSE)
engine <- path.expand("~/.claude/skills/ph-image/hairline/engine.js")
if (!identical(unname(tools::md5sum(engine)), unname(tools::md5sum("styles/hairline.js")))) {
  stop("make-banners.R: styles/hairline.js differs from the skill's engine; copy ", engine, " over it first", call. = FALSE)
}
sets <- c(templates = "templates/banners", blog = "blog/banners", pages = "resources/banners")
# The page banners take the US map from the template specs, loaded before theirs.
lend <- c(pages = "templates/banners/specs.js")
ids <- commandArgs(trailingOnly = TRUE)
for (set in names(sets)) {
  dir <- sets[[set]]
  specs <- file.path(dir, "specs.js")
  own <- sub('^  "([^"]+)": \\{.*', "\\1", grep('^  "[^"]+": \\{', readLines(specs), value = TRUE))
  pick <- if (length(ids)) intersect(ids, own) else own
  if (!length(pick)) next
  status <- system2("Rscript", c(shoot, "--specs", paste(c(if (!is.na(lend[set])) lend[[set]], specs), collapse = ","), "--out", dir, pick))
  if (status != 0) stop("make-banners.R: the shooter failed on ", specs, call. = FALSE)
}
unknown <- setdiff(ids, unlist(lapply(sets, function(d) sub('^  "([^"]+)": \\{.*', "\\1", grep('^  "[^"]+": \\{', readLines(file.path(d, "specs.js")), value = TRUE)))))
if (length(unknown)) stop("make-banners.R: no spec for ", paste(unknown, collapse = ", "), call. = FALSE)
