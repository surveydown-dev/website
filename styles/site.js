// ---- Template breadcrumb ----
// Quarto builds a page's breadcrumb from the sidebar, so a template page's
// first crumb was its sidebar section (Reactivity, Conjoint, ...), which
// linked to that section's first template. Its parent is the Templates page:
// the first crumb names it and goes there.
(function () {
  function fixCrumbs() {
    if (!/^\/templates\/[^/]+$/.test(window.location.pathname)) return;
    document.querySelectorAll('.quarto-page-breadcrumbs ol.breadcrumb').forEach(function (ol) {
      var first = ol.querySelector('li.breadcrumb-item');
      if (!first || ol.querySelectorAll('li.breadcrumb-item').length < 2) return;
      first.innerHTML = '<a href="/templates.html">Templates</a>';
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fixCrumbs);
  } else {
    fixCrumbs();
  }
})();

// ---- Categories on the breadcrumb's line ----
// A page's category chips stand at the right end of its breadcrumb's line (styles/theme.scss): the chips themselves on the wide screen's line over the title, a copy in the phone's bar under the navbar. Quarto turns each chip into a link to its listing once it has found the listing, after the page has loaded, so the copy follows the chips. A page with no breadcrumb (a blog post) keeps them over its title.
(function () {
  function place() {
    var cats = document.querySelector('#title-block-header .quarto-categories');
    var wide = document.querySelector('#title-block-header .quarto-title-breadcrumbs');
    var bar = document.querySelector('.quarto-secondary-nav .container-fluid');
    if (!cats || (!wide && !bar)) return;
    cats.classList.add('crumb-categories');
    if (bar) {
      var copy = cats.cloneNode(true);
      bar.appendChild(copy);
      new MutationObserver(function () {
        copy.replaceChildren.apply(copy, Array.prototype.map.call(cats.childNodes, function (n) { return n.cloneNode(true); }));
      }).observe(cats, { childList: true, subtree: true });
    }
    if (wide) wide.appendChild(cats);
    else cats.hidden = true;
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', place);
  } else {
    place();
  }
})();

// ---- Back to top ----
// Quarto puts Back to top in the page's words, and it is fixed to the window; nothing fixed belongs inside main, where a browser can lift the page into a layer with it. At the body's end it is still held to main's middle (styles/theme.scss, Footer). In WebKit the button itself is a few layers while it shows.
(function () {
  var button = document.getElementById('quarto-back-to-top');
  if (button && button.parentNode !== document.body) document.body.appendChild(button);
})();

// ---- Template title ----
// A template's title is followed by a short hairline and its pills on its line (styles/theme.scss): GitHub, its glyph alone, then "Live Demo" in the accent where the template has one, a glyph before its word. The page names them in `#template-links`.
(function () {
  var data = document.getElementById('template-links');
  var h1 = document.querySelector('#title-block-header h1.title');
  if (!data || !h1) return;
  var repo = data.getAttribute('data-repo');
  var demo = data.getAttribute('data-demo');
  if (!repo && !demo) return;
  var wrap = document.createElement('div');
  wrap.className = 'title-actions';
  function add(href, cls, text, label) {
    var a = document.createElement('a');
    a.href = href;
    a.className = 'pill pill-sm ' + cls;
    a.target = '_blank';
    a.rel = 'noopener';
    if (text) {
      var word = document.createElement('span');
      word.className = 'pill-word';
      word.textContent = text;
      a.appendChild(word);
    }
    if (label) { a.setAttribute('aria-label', label); a.title = label; }
    wrap.appendChild(a);
  }
  if (repo) add(repo, 'pill-icon i-github-mark', '', 'GitHub');
  if (demo) add(demo, 'pill-accent i-app-window', 'Live Demo');
  var row = document.createElement('div');
  row.className = 'title-row';
  h1.before(row);
  var bar = document.createElement('span');
  bar.className = 'title-divider';
  bar.setAttribute('aria-hidden', 'true');
  row.append(h1, bar, wrap);
})();

// ---- Copy pills ----
// A prompt's Copy pill (`.skp-copy`, the prompts table on Agentic Skill) copies the prompt beside it and says "Copied!" for a moment; both words stand in the pill at once, one hidden, so its width never changes.
(function () {
  document.querySelectorAll('.skp-outer .skp-copy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cell = btn.closest('.skp-prompt');
      var el = cell ? cell.querySelector('.skp-text') : null;
      var text = el ? el.innerText.trim() : '';
      function done() {
        btn.classList.add('copied');
        setTimeout(function () { btn.classList.remove('copied'); }, 1500);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(done);
      } else {
        done();
      }
    });
  });
})();

// ---- Scroll Animations ----
// A template card rises and fades in as it comes into view, once. When its
// fade has ended, the classes are dropped so they stop owning the card's
// `transform` and `transition`, which the hover and the press use.
(function () {
  function init() {
    var targets = document.querySelectorAll('.quarto-grid-item');
    if (!targets.length || !window.IntersectionObserver) return;
    targets.forEach(function (el, i) {
      el.classList.add('animate-on-scroll');
      el.style.setProperty('--anim-delay', Math.min(i * 22, 100) + 'ms');
    });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add('is-visible');
        obs.unobserve(el);
        var cleanup = function () {
          el.removeEventListener('transitionend', cleanup);
          el.classList.remove('animate-on-scroll', 'is-visible');
          el.style.removeProperty('--anim-delay');
        };
        el.addEventListener('transitionend', cleanup);
        setTimeout(cleanup, 1200);
      });
    }, { threshold: 0.08 });
    targets.forEach(function (el) { obs.observe(el); });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

// ---- Copyable callouts ----
// A callout marked `.copyable` (the suggested citation on About) gets a copy
// button at its top right, as a code block has: it copies the callout's
// words, flashes a tick and says "Copied!" as Quarto's own button does.
// Quarto's script answers every `.code-copy-button` and looks for code
// beside it, so this button has a class of its own.
(function () {
  document.querySelectorAll('.callout.copyable').forEach(function (callout) {
    var body = callout.querySelector('.callout-body-container') || callout.querySelector('.callout-body');
    if (!body) return;
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'callout-copy-button';
    button.title = 'Copy to Clipboard';
    button.setAttribute('aria-label', 'Copy to Clipboard');
    button.innerHTML = '<i class="bi bi-clipboard"></i>';
    button.addEventListener('click', function () {
      var text = body.innerText.trim();
      var done = function () {
        button.blur();
        button.innerHTML = '<i class="bi bi-check2"></i>';
        var tip = window.bootstrap ? new bootstrap.Tooltip(button, { title: 'Copied!', trigger: 'manual', placement: 'left', customClass: 'code-copy-button-tooltip', offset: [0, -8] }) : null;
        if (tip) tip.show();
        setTimeout(function () {
          if (tip) tip.dispose();
          button.innerHTML = '<i class="bi bi-clipboard"></i>';
        }, 1000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done);
      } else {
        var area = document.createElement('textarea');
        area.value = text;
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        area.remove();
        done();
      }
    });
    callout.appendChild(button);
  });
})();

// ---- Switching the appearance ----
// Quarto switches light and dark by turning the other appearance's stylesheets on, and the body's class with them. A stylesheet that was off has not been fetched, so for a moment the page has the dark class over the light stylesheet's colors; and whatever has a transition eases from the old color to the new. So the other appearance's stylesheets are fetched once the page is in, into the cache, and while the appearance switches (the toggle, or the system's setting), transitions are off.
(function () {
  window.addEventListener('load', function () {
    document.querySelectorAll('link.quarto-color-scheme[rel="disabled-stylesheet"]').forEach(function (l) {
      fetch(l.href).catch(function () {});
    });
  });
  var root = document.documentElement, timer;
  var still = function () {
    root.classList.add('theme-switching');
    clearTimeout(timer);
    timer = setTimeout(function () {
      requestAnimationFrame(function () { root.classList.remove('theme-switching'); });
    }, 300);
  };
  document.addEventListener('click', function (e) {
    if (e.target.closest('.quarto-color-scheme-toggle')) still();
  }, true);
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    if (mq.addEventListener) mq.addEventListener('change', still);
  }
})();

// ---- Live questions ----
// A page that shows live questions (sd_question() output, or an sd_redirect() button) draws them as a survey does, with the surveydown package's own stylesheet and its layout.js (which spreads choice buttons that need more than one line evenly over the lines), both fetched from its repository. The sheet also styles a whole survey page (body, headings, links), so it is wrapped in @scope: it reaches only the chunks' output, and its :root tokens are set there. Its paper, ink and accent are the site's. Without Shiny and a survey's Bootstrap 3, three things are done here: a choice button is marked pressed when clicked (shinyWidgets' part), its radio or checkbox is hidden (Bootstrap 3's rule), and a select takes the field's classes (Shiny would make it a selectize box). The questions are hidden until the sheet is in, to spare a flash.
(function () {
  var PKG = 'https://cdn.jsdelivr.net/gh/surveydown-dev/surveydown@main/inst/';
  var SCOPE = '.cell-output-display';
  if (!document.querySelector(SCOPE + ' :is(.question-container, .sd-wrapper)')) return;
  var root = document.documentElement;
  root.classList.add('sd-css-loading');
  document.querySelectorAll(SCOPE + ' select.shiny-input-select').forEach(function (s) {
    s.classList.add('form-control', 'form-select');
  });
  document.addEventListener('click', function (e) {
    var btn = e.target.closest(SCOPE + ' .btn-group-container-sw .btn');
    var input = btn && btn.querySelector('input');
    if (!input) return;
    if (input.type === 'radio') {
      btn.closest('.btn-group-container-sw').querySelectorAll('.btn').forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      input.checked = true;
    } else {
      input.checked = btn.classList.toggle('active');
    }
  });
  var done = function () { root.classList.remove('sd-css-loading'); };
  fetch(PKG + 'css/surveydown.css')
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then(function (css) {
      var style = document.createElement('style');
      style.id = 'surveydown-css';
      style.textContent = '@scope (' + SCOPE + ') {\n' +
        css.replace(/:root\b/g, ':scope') +
        '\n:scope { --theme-color: var(--accent); --sd-paper: var(--sheet);' +
        ' --sd-ink: var(--ink); --sd-on-accent: var(--on-accent); }\n' +
        '[data-toggle="buttons"] .btn input { position: absolute; clip: rect(0 0 0 0); pointer-events: none; }\n}';
      document.head.appendChild(style);
      var layout = document.createElement('script');
      layout.src = PKG + 'js/layout.js';
      document.head.appendChild(layout);
    })
    .catch(function () {})
    .then(done);
  setTimeout(done, 3000);
})();

// ---- Navbar Section Highlighting ----
// Quarto marks the navbar link active only for its own page. On a page under
// /<section>/ (a template, a doc, a post), the link to <section>.html is
// marked active too.
(function () {
  function highlightSectionNav() {
    var match = window.location.pathname.match(/^\/([^\/]+)\/.+/);
    if (!match) return;
    var section = match[1];
    document.querySelectorAll('.navbar-nav .nav-link').forEach(function (link) {
      var href = link.getAttribute('href') || '';
      var basename = href.split('/').pop().split('?')[0].split('#')[0].replace(/\.html$/, '');
      if (basename === section) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', highlightSectionNav);
  } else {
    highlightSectionNav();
  }
})();

// ---- Phone Menu ----
// The hamburger's menu slides out from under the bar by `transform` (see
// styles/theme.scss, the collapsed navbar), and the header keeps its height
// while it moves. The page moves with it here: the content, and the
// sidebar's bar under the navbar on a page that has one (it is in the
// header, so the header's height does not move it), slide down by the
// menu's height, with the same time and easing, also by `transform`.
// At the motion's end the real layout is taken once: the body's top padding
// is set to the header's new height and the slide is dropped in the same
// task, so nothing jumps. Closing is the reverse.
(function () {
  var menu = document.getElementById('navbarCollapse');
  var header = document.getElementById('quarto-header');
  var content = document.getElementById('quarto-content');
  if (!menu || !header || !content || !content.animate) return;
  var root = document.documentElement;
  var bar = header.querySelector('.quarto-secondary-nav');
  var slides = [];

  function collapsed() {
    var toggler = header.querySelector('.navbar-toggler');
    return !!toggler && getComputedStyle(toggler).display !== 'none';
  }
  function timing() {
    var cs = getComputedStyle(menu);
    return {
      duration: (parseFloat(cs.transitionDuration) || 0) * 1000,
      easing: cs.transitionTimingFunction.split(/,(?![^(]*\))/)[0].trim() || 'ease'
    };
  }
  function drop() { slides.forEach(function (a) { a.cancel(); }); slides = []; }
  function move(frames, t, fill) {
    [content, bar].forEach(function (el) {
      if (!el || !el.offsetParent) return;
      slides.push(el.animate(frames, fill ? { duration: t.duration, easing: t.easing, fill: 'forwards' } : { duration: t.duration, easing: t.easing }));
    });
  }
  function offset(px) { document.body.style.paddingTop = px + 'px'; }

  menu.addEventListener('show.bs.collapse', function (e) {
    if (e.target !== menu || !collapsed()) return;
    root.classList.add('menu-in-play');
    queueMicrotask(function () {
      var nav = menu.offsetParent;
      if (!nav) return;
      var h = menu.offsetTop + menu.offsetHeight - nav.offsetHeight;
      var t = timing();
      drop();
      if (h > 0 && t.duration > 0) move([{ transform: 'none' }, { transform: 'translateY(' + h + 'px)' }], t, true);
    });
  });
  menu.addEventListener('shown.bs.collapse', function (e) {
    if (e.target !== menu) return;
    offset(header.clientHeight);
    drop();
  });
  menu.addEventListener('hide.bs.collapse', function (e) {
    if (e.target !== menu || !collapsed()) return;
    var open = header.clientHeight;
    queueMicrotask(function () {
      var h = open - header.clientHeight;
      var t = timing();
      offset(header.clientHeight);
      drop();
      if (h > 0 && t.duration > 0) move([{ transform: 'translateY(' + h + 'px)' }, { transform: 'none' }], t, false);
    });
  });
  menu.addEventListener('hidden.bs.collapse', function (e) {
    if (e.target !== menu) return;
    drop();
    root.classList.remove('menu-in-play');
  });
})();

// ---- Navbar: the version and the GitHub pill; the footer's year ----
// After emaki.lol. The navbar's second word is the package's latest
// version: asked of GitHub's latest release, then, when GitHub refuses (it
// answers 60 requests an hour to a network that is not signed in), of
// jsDelivr's latest tag, then the last one this browser saw; each is kept a
// few hours. The GitHub link in the capsule becomes the repository's stars
// and forks, kept as long, with a menu; until the counts are known it is
// the mark alone. The footer's year is this year.
(function () {
  var CACHE_MS = 4 * 60 * 60 * 1000;
  function cacheGet(key, stale) {
    try {
      var v = JSON.parse(localStorage.getItem(key) || "null");
      return v && (stale || Date.now() - v.timestamp < CACHE_MS) ? v : null;
    } catch (e) { return null; }
  }
  function cacheSet(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
  function json(url) {
    return fetch(url, { headers: { Accept: "application/vnd.github+json" } }).then(function (r) {
      if (!r.ok) throw new Error(url + " " + r.status);
      return r.json();
    });
  }
  function count(n) {
    if (n >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, "") + "M";
    if (n >= 1e3) return (n / 1e3).toFixed(1).replace(/\.0$/, "") + "k";
    return String(n);
  }

  var svg = function (d, size) { return '<svg viewBox="0 0 16 16" width="' + size + '" height="' + size + '" fill="currentColor" aria-hidden="true"><path d="' + d + '"/></svg>'; };
  var GH = "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z";
  var STAR = "M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z";
  var FORK = "M5 3.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm0 2.122a2.25 2.25 0 10-1.5 0v.878A2.25 2.25 0 005.75 8.5h1.5v2.128a2.251 2.251 0 101.5 0V8.5h1.5a2.25 2.25 0 002.25-2.25v-.878a2.25 2.25 0 10-1.5 0v.878a.75.75 0 01-.75.75h-4.5A.75.75 0 015 6.25v-.878zm3.75 7.378a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm3-8.75a.75.75 0 100-1.5.75.75 0 000 1.5z";
  var ARROW = "M4.427 7.427l3.396 3.396a.25.25 0 00.354 0l3.396-3.396A.25.25 0 0011.396 7H4.604a.25.25 0 00-.177.427z";
  var ISSUE = "M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM8 0a8 8 0 100 16A8 8 0 008 0zM1.5 8a6.5 6.5 0 1113 0 6.5 6.5 0 01-13 0z";
  var PR = "M7.177 3.073L9.573.677A.25.25 0 0110 .854v4.792a.25.25 0 01-.427.177L7.177 3.427a.25.25 0 010-.354zM3.75 2.5a.75.75 0 100 1.5.75.75 0 000-1.5zm-2.25.75a2.25 2.25 0 113 2.122v5.256a2.251 2.251 0 11-1.5 0V5.372A2.25 2.25 0 011.5 3.25zM11 2.5h-1V4h1a1 1 0 011 1v5.628a2.251 2.251 0 101.5 0V5A2.5 2.5 0 0011 2.5zm1 10.25a.75.75 0 111.5 0 .75.75 0 01-1.5 0zM3.75 12a.75.75 0 100 1.5.75.75 0 000-1.5z";
  var REPO = "M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z";
  var RSS = "M2.002 2.725a.75.75 0 01.797-.699C8.79 2.42 13.58 7.21 13.974 13.201a.75.75 0 01-1.497.098 10.502 10.502 0 00-9.776-9.776.747.747 0 01-.7-.798zM2.84 7.05h-.002a7.002 7.002 0 016.113 6.111.75.75 0 01-1.49.178 5.503 5.503 0 00-4.8-4.8.75.75 0 01.179-1.489zM2 13a1 1 0 112 0 1 1 0 01-2 0z";

  function githubPill() {
    var tools = document.querySelector(".quarto-navbar-tools");
    var link = tools && tools.querySelector('a[href*="github.com/"]');
    var m = link && link.href.match(/github\.com\/([^/]+)\/([^/#?]+)/);
    if (!m) return;
    var owner = m[1], repo = m[2], url = "https://github.com/" + owner + "/" + repo;
    var feed = tools.querySelector('a[href$="blog.xml"]');
    var item = function (href, d, label, badge, cls) {
      return '<a href="' + href + '" class="gh-dropdown-item' + (cls ? " " + cls : "") + '" role="menuitem"' + (/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : "") + ">" +
        svg(d, 16) + label + (badge ? '<span class="gh-badge ' + badge + '"></span>' : "") + "</a>";
    };
    var w = document.createElement("div");
    w.id = "github-widget";
    w.className = "gh-unknown";
    w.innerHTML =
      '<button type="button" class="gh-widget-trigger" aria-haspopup="true" aria-expanded="false" aria-label="surveydown on GitHub">' +
      '<span class="gh-icon">' + svg(GH, 16) + "</span>" +
      '<span class="gh-stats"><span class="gh-stat" title="Stars">' + svg(STAR, 13) + '<span class="gh-count" data-stat="stars"></span></span>' +
      '<span class="gh-stat" title="Forks">' + svg(FORK, 13) + '<span class="gh-count" data-stat="forks"></span></span></span>' +
      '<span class="gh-dropdown-arrow">' + svg(ARROW, 14) + "</span></button>" +
      '<div class="gh-dropdown" role="menu">' +
      item(url, REPO, "Repository") + item(url + "/issues", ISSUE, "Issues") + item(url + "/pulls", PR, "Pull Requests") +
      '<div class="gh-dropdown-divider"></div>' +
      item(url, STAR, "Add a Star", "gh-stars-total") + item(url + "/fork", FORK, "Create a Fork", "gh-forks-total") +
      (feed ? '<div class="gh-dropdown-divider gh-narrow"></div>' + item(feed.getAttribute("href"), RSS, "RSS Feed", null, "gh-narrow") : "") +
      "</div>";
    link.replaceWith(w);

    function show(st) {
      if (st == null || st.stars == null) return;
      w.classList.remove("gh-unknown");
      w.querySelector('[data-stat="stars"]').textContent = count(st.stars);
      w.querySelector('[data-stat="forks"]').textContent = count(st.forks);
      w.querySelector(".gh-stars-total").textContent = count(st.stars);
      w.querySelector(".gh-forks-total").textContent = count(st.forks);
    }
    var key = "sd-github-stats-" + owner + "-" + repo, fresh = cacheGet(key);
    if (fresh) show(fresh);
    else json("https://api.github.com/repos/" + owner + "/" + repo)
      .then(function (d) { var st = { stars: d.stargazers_count, forks: d.forks_count, timestamp: Date.now() }; cacheSet(key, st); show(st); })
      .catch(function () { show(cacheGet(key, true)); });

    var trigger = w.querySelector(".gh-widget-trigger");
    // A state already there is not written again: a press anywhere on the page would otherwise rewrite the closed menu.
    function open(on) {
      if (on === w.classList.contains("gh-widget-open")) return;
      trigger.setAttribute("aria-expanded", String(on));
      w.classList.toggle("gh-widget-open", on);
    }
    trigger.addEventListener("click", function (e) { e.stopPropagation(); open(trigger.getAttribute("aria-expanded") !== "true"); });
    document.addEventListener("click", function (e) { if (!w.contains(e.target)) open(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") open(false); });
  }

  function version() {
    var el = document.getElementById("nav-version"), link = el && el.closest("a");
    var m = link && link.href.match(/github\.com\/([^/]+)\/([^/#?]+)/);
    if (!m) return;
    var owner = m[1], repo = m[2], key = "sd-latest-version-" + owner + "-" + repo;
    var show = function (v) { if (v && v.tag) el.textContent = v.tag; };
    var keep = function (tag) { var v = { tag: /^v/.test(tag) ? tag : "v" + tag, timestamp: Date.now() }; cacheSet(key, v); show(v); };
    var fresh = cacheGet(key);
    if (fresh) { show(fresh); return; }
    json("https://api.github.com/repos/" + owner + "/" + repo + "/releases/latest")
      .then(function (d) { keep(d.tag_name); })
      .catch(function () {
        return json("https://data.jsdelivr.com/v1/packages/gh/" + owner + "/" + repo + "/resolved?specifier=latest")
          .then(function (d) { if (!d.version) throw new Error("no version"); keep(d.version); });
      })
      .catch(function () { show(cacheGet(key, true)); });
  }

  function year() {
    document.querySelectorAll(".foot-year").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
  }

  function init() { githubPill(); version(); year(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

// ---- Listing Authors ----
// A blog card's foot names its authors in one run, "A, B". Each name is put
// in a box of its own (with its comma), so where the run takes two lines it
// breaks between names and never inside one (theme.scss, Blog list), as on
// pingfan.org.
(function () {
  function init() {
    document.querySelectorAll('.quarto-post .listing-author').forEach(function (el) {
      if (el.children.length) return;
      var names = el.textContent.trim().split(/,\s*/).filter(Boolean);
      if (names.length < 2) return;
      el.textContent = '';
      names.forEach(function (name, i) {
        var box = document.createElement('span');
        box.className = 'listing-author-name';
        box.textContent = name + (i < names.length - 1 ? ',' : '');
        el.appendChild(box);
        if (i < names.length - 1) el.appendChild(document.createTextNode(' '));
      });
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
