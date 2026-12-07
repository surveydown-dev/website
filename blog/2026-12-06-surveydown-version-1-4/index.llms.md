# surveydown v1.4.0: A New Look

package

feature

A redesigned look with question cards and phone-friendly matrices, faster pages, and database setup from a single URL.

Authors

Pingfan Hu

John Paul Helveston

Published

2026-12-06

Before we start, here's some good news: the Posit team chose surveydown as the engine for their recent Positron survey!

It asks Positron users how the IDE is working for them. The survey is made with surveydown, Quarto, and Shiny, and it's hosted on Posit Connect Cloud. If you use Positron, feel free to take it and share your thoughts.

[survey.positron.posit.co](https://survey.positron.posit.co) [![](https://raw.githubusercontent.com/pingfan-hu/website/main/blog/2026-12-06-surveydown-version-1-4/images/positron-survey.png)](https://survey.positron.posit.co)

We are thrilled to announce the v1.4.0 release of surveydown, now on CRAN! This release is mostly about how your survey looks. We redesigned the default style from the page background down to the buttons, and every color in it now comes from your Quarto theme. Surveys also load faster, and connecting a database takes one line.

## Installation

Upgrade from CRAN:

``` downlit
install.packages("surveydown")
```

Your existing surveys don’t need any changes. Run them again and they pick up the new look.

All of our survey templates already run on v1.4.0, so the quickest way to see the new look is to start a survey from one with `sd_create_survey()`:

[![The surveydown Templates page: a sidebar of template categories and cards for the Default Template, Question Types, Questions Defined with YAML, and Conditional Showing templates.](https://raw.githubusercontent.com/pingfan-hu/website/main/blog/2026-12-06-surveydown-version-1-4/images/survey-templates.png)surveydown.org/templates](https://surveydown.org/templates)

Now, let’s check out what’s new!

## A New Look

The old style put a lot of color on the page: a tinted background, a box around every question, and solid buttons everywhere. In v1.4.0 the page is a plain white sheet, and the theme color is saved for what the respondent does: the option they chose, the field they’re typing in, the progress bar, and the Next button.

v1.3.0 v1.4.0 ![A survey page in surveydown v1.3.0: a pale blue page, question boxes, solid blue buttons, and a matrix with a box around each row.](https://raw.githubusercontent.com/pingfan-hu/website/main/blog/2026-12-06-surveydown-version-1-4/images/desktop-v1-3-0.png) ![The same page in surveydown v1.4.0: a white page, questions as cards with a hairline border, the chosen option tinted and outlined in blue, and a matrix that reaches the card's edges.](https://raw.githubusercontent.com/pingfan-hu/website/main/blog/2026-12-06-surveydown-version-1-4/images/desktop-v1-4-0.png)

**Questions are cards.** Each question now sits in a card with a hairline border. A question that hasn’t been answered yet is lightly tinted, and the tint clears once it’s answered. Required and invalid questions are tinted red.

**Options are rows.** In `mc` and `mc_multiple` questions, each option fills the card’s width, and you can click anywhere on the row to select it. Radio buttons and check boxes now look the same in every browser. Button questions got the same care: `mc_buttons` options form one joined block, while `mc_multiple_buttons` options stay separate, so you can tell single choice from multiple choice at a glance. When the buttons take more than one line, they’re spread evenly across the lines.

**Matrices work on phones.** In v1.3.0, a matrix on a phone squeezed every column beside the row labels, and the circles got small. Now each row reads on its own: the label sits above its options, and every option shows its name under it. If a matrix has more columns than the screen can fit, it scrolls sideways while the row labels stay in place.

v1.3.0 v1.4.0 ![On a phone in v1.3.0: the buttons stack one per line, and the matrix squeezes four columns of small circles beside the row labels.](https://raw.githubusercontent.com/pingfan-hu/website/main/blog/2026-12-06-surveydown-version-1-4/images/phone-v1-3-0.png) ![On a phone in v1.4.0: the buttons share even lines, and each matrix row has its label above its options, each option named under its circle.](https://raw.githubusercontent.com/pingfan-hu/website/main/blog/2026-12-06-surveydown-version-1-4/images/phone-v1-4-0.png)

**One color drives it all.** Every color in the survey is now derived from three theme colors: the page color, the text color, and the primary color. That means all 25 Bootswatch themes restyle the whole survey, dark ones included. Links and code take two shades of the primary color, so when you change the theme color, all three change together.

default minty darkly ![The survey in the default theme, with its choices in blue.](https://raw.githubusercontent.com/pingfan-hu/website/main/blog/2026-12-06-surveydown-version-1-4/images/theme-default.png)![The survey in the minty theme, with its choices in mint green.](https://raw.githubusercontent.com/pingfan-hu/website/main/blog/2026-12-06-surveydown-version-1-4/images/theme-minty.png)![The survey in the dark darkly theme, with dark cards and its choices outlined in blue.](https://raw.githubusercontent.com/pingfan-hu/website/main/blog/2026-12-06-surveydown-version-1-4/images/theme-darkly.png)

To try one, set the theme in the YAML header of `survey.qmd`:

``` yaml
---
theme-settings:
  theme: minty
---
```

**Other changes.** The Next button is solid and the Previous button is outlined, so the main action stands out. On a phone, if the button labels don’t fit on one line, Previous and Restart shrink to square icon buttons. The progress bar is thinner. The footer has its own shade and wraps long text instead of cutting it off. The exit and warning dialogs now match the rest of the survey. New pages fade in, and all motion is off for respondents who set their system to reduce motion.

**Custom CSS.** If you styled your survey with your own CSS, three things changed:

- The question card is now the `.question-container` element. It used to be the `.form-group` inside it.
- The content column is 720px wide, down from 800px, for a more readable line length. Set `--sd-content-width` to change it.
- The page background follows the theme’s `--bs-body-bg`. Set `--body-background-color` to override it.

## Faster Pages

Surveys also load faster and do less work in the respondent’s browser. Fonts are no longer embedded in every page. They now live as files in `_survey/fonts` and are fetched only when used. We also removed Font Awesome’s extra script (the icons still show), and answering a question now restyles far less of the page. On your side, rendering a survey starts R once instead of once per file.

## Database From URL

If you use Supabase, or most other PostgreSQL hosts, you get a connection URL. Now you can pass it to `sd_db_config()` as it is, in the R console:

``` downlit
sd_db_config(url = "postgresql://user:[YOUR-PASSWORD]@host:6543/postgres")
```

surveydown reads the host, port, database name, and user from the URL, then asks for the password and the table name (`responses` unless you give another one). It saves them in a `.env` file and adds that file to `.gitignore`. Any argument you pass yourself still wins over the URL.

> **WARNING:**
>
> Keep `[YOUR-PASSWORD]` in the URL and type the password when asked. Never write your password in `app.R`, where it can end up on GitHub.

## Safer Restart

The Restart button from `sd_close(show_restart = TRUE)` now asks for confirmation before it restarts the survey, just like the Exit button. You can change its wording with two new keys under `system-messages`:

``` yaml
---
system-messages:
  confirm-restart: Confirm Restart
  sure-restart: Are you sure you want to restart the survey?
---
```

## Bug Fixes

- A survey with a `date` question no longer stops with `missing value where TRUE/FALSE needed` when the respondent comes back to that page.
- The rating label in the exit dialog no longer shows two colons.

For the full list, check out the [release notes](https://github.com/surveydown-dev/surveydown/releases/tag/v1.4.0). And in case you missed v1.3.0, it added image choices (`mc_image` and `mc_multiple_image`), where each option is a picture, and `matrix_multiple`, a matrix that takes several answers in a row.

## Feedback

As always, if you run into a problem or have an idea, feel free to [open an issue](https://github.com/surveydown-dev/surveydown/issues), [start a discussion](https://github.com/orgs/surveydown-dev/discussions), or send a pull request.

Happy surveying!

Back to top
