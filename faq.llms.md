# Frequently Asked Questions

> **NOTE:**
>
> Have a question but don’t see an answer here? Feel free to make a post on GitHub:
>
> - Post a bug report or documentation issue on the [GitHub repo issues page](https://github.com/surveydown-dev/surveydown/issues).
> - Ask a question, make a feature request, start a discussion, or show off your project on the [discussion board](https://github.com/orgs/surveydown-dev/discussions).

## Is surveydown right for me?

surveydown might be a good fit for you today if…

- you are comfortable using [Quarto](https://quarto.org/) for rendering markdown into html outputs and [R](https://CRAN.R-project.org/) for basic coding (you certainly don’t need to be an R / coding “expert” to use surveydown!)
- you are frustrated with alternative survey platforms that require expensive licenses or have limited features.
- you want to collaborate on surveys with others using reproducible tools like Git.
- you don’t mind using a project that is not fully polished or finished (but certainly good enough for proper research projects).

surveydown might not be a good fit for you today if…

- you need stable, polished software that is mature and completely bug-free.
- you need a product with a guaranteed security level, such as HIPAA compliance (see our [security page](docs/security.llms.md) for more details).
- you prefer a platform that uses a graphic interface to define survey content.

## Why is my survey app so slow when starting?

The first time you run a surveydown survey, it renders your **survey.qmd** file and saves the result in a **\_survey** folder, which can take a bit. But this only happens once, and afterwards the app launches from the saved content in the **\_survey** folder, which should load almost instantly. As of v1.6.0, it only re-renders your survey if a file in your project folder has changed, such as your **survey.qmd** file, a data file, or an image (the console will tell you which one). Changes to your **app.R** file don’t trigger a re-render, since that code runs every time you launch the app anyway. So if your app launches slowly, just close it and launch it again and you should immediately load. If you still see a slow launch, consider [posting an issue](https://github.com/surveydown-dev/surveydown/issues) to let us know that something might be wrong.

Also, it is important that you run your survey locally **at least once** before deploying it live. This will render all your survey content into the **\_survey** folder, which has to be uploaded when you deploy it (see [Deploying Your Survey](docs/deployment.llms.md) for details).

## Why does my survey re-render every time I launch it?

Something in your project folder is probably changing each time, like a file that your app writes to while it runs. Check the console when you launch your survey, as it will list the files that changed since the last render.

To ignore those files, create a file named **.surveyignore** in your project folder and list them, one per line. You can use `*` to match any characters, and a `/` at the end to ignore a whole folder:

    # Files my app writes while it runs
    results.csv
    output/

    # Files that aren't part of the survey
    notes.docx
    *.xlsx

You don’t need to list common things like **preview_data.csv**, SQLite databases, log files, or the **renv** and **rsconnect** folders, as those are already ignored.

## How do I customize the look and feel of my survey?

Please see our [Survey Settings](docs/survey-settings.llms.md) page for a full walkthrough of all available customization options, including themes, colors, progress bar settings, and survey behaviors.

## Installation issues

Make sure you have all of the required software for surveydown - see the [installation instructions](docs/getting-started.llms.md#install) for details.

> **NOTE:**
>
> Sometimes the R packages like `surveydown` may not install properly, often because your path is managed by some package managing system like [Anaconda](https://www.anaconda.com). In this case, a third alternative is to download the zip file of the package source code and then install it locally.
>
> To download the zip file, go the the [surveydown repo](https://github.com/surveydown-dev/surveydown), click on the green “Code” button and click on “Download Zip”, or simplify click on [this link](https://github.com/surveydown-dev/surveydown/archive/refs/heads/main.zip).
>
> Unzip this repo, then open the unzipped folder in Positron (File → Open Folder). In your R Console, run this code to install:
>
> ``` downlit
> # install.packages("pak")
> pak::local_install(ask = FALSE)
> ```

Some useful links:

- [surveydown CRAN Page](https://cran.r-project.org/web/packages/surveydown/index.html)
- [surveydown GitHub repo](https://github.com/surveydown-dev/surveydown/)

## I’m having trouble with the database connection

You might encounter connection problem caused by failure of GSSAPI (Generic Security Services Application Program Interface). It is a a protection layer for data security supported by PostgreSQL. In SQL management, it is controlled by the `gssencmode` argument.

In previous versions of **surveydown** (before `v0.12.5`), the `sd_db_connect()` and `sd_dashboard()` functions have a `gssencmode` default to `"prefer"`, which enables GSSAPI, but may cause connection failure under some network conditions (VPN, for example). Our previous solution is to manually change `gssencmode` from `"prefer"` to `"disable"`, but it is less intuitive and causes more trouble than efficiency.

Therefore, our current solution (versions after `v0.12.5`) is to remove the `gssencmode` argument from these functions, in which the GSSAPI is set to `"prefer"` by default, but if the connection errors due to network problem, it will auto-switch to `"disable"` and leave a message.

## I’m having trouble deploying my survey to shinyapps.io

If your shinyapps deployment fails, you should firstly make sure your database credentials are correctly defined, including your Supabase project settings and password settings (if you’re using Supabase). The password defined by `sd_db_config()` should be the same as your Supabase project / database password. Access the [Storing Data](docs/storing-data.llms.md) page for how to set all database credentials.

Then, make sure your survey runs on your local machine and can successfully link with your database table. With these confirmed, your shinyapps deployment should work without problem.

If you still encounter an error (e.g., the page shows the app failed to start, or you see the page but it doesn’t run properly), try clearing your cache. The simplest way to do so is to **reboot your computer**. It may also help if you delete previously generated files, such as the `survey.html` file if you rendered it and the `rsconnect` folder. After re-rendering, you should be able to deploy the app without error.

Back to top
