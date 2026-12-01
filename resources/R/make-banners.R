# Shoot the template banners in templates/banners/ from their specs
# (templates/banners/specs.js): {id}.png and {id}-dark.png for each, drawn
# by the hairline engine of the ph-image skill (styles/hairline.js is a verbatim
# copy of it), which the Templates page also runs live.
#
# Run from the website repo root: Rscript resources/R/make-banners.R [id ...]
# With no ids, every banner. Requires the ph-image skill (its hairline
# shooter, hairline/shoot.R), Google Chrome, and the fonts Optima and
# Maple Mono installed.

shoot <- path.expand("~/.claude/skills/ph-image/hairline/shoot.R")
if (!file.exists(shoot)) stop("make-banners.R: no ", shoot, " (the ph-image skill)", call. = FALSE)
engine <- path.expand("~/.claude/skills/ph-image/hairline/engine.js")
if (!identical(unname(tools::md5sum(engine)), unname(tools::md5sum("styles/hairline.js")))) {
  stop("make-banners.R: styles/hairline.js differs from the skill's engine; copy ", engine, " over it first", call. = FALSE)
}
ids <- commandArgs(trailingOnly = TRUE)
status <- system2("Rscript", c(shoot, "--specs", "templates/banners/specs.js", "--out", "templates/banners", ids))
if (status != 0) stop("make-banners.R: the shooter failed", call. = FALSE)
