# Instructions for AI coding assistants

This is the portfolio website of Sam Rudd, a painter. The person asking you for
changes is usually Sam herself. She is not a programmer, so:

- Explain what you changed in plain English, without jargon.
- Before saying something is done, preview the site and check the change works
  (see "Previewing" below).
- Never publish a change unless she has asked you to.
- If a request is unclear, ask rather than guess. Never invent facts about Sam
  (dates, galleries, prices, biography).

`README.md` has the full technical background. This file is the short version.

## What the site is

A plain static site: HTML pages, one stylesheet, a little vanilla JavaScript.
There is no framework, no bundler and nothing to build. The files in this folder
are exactly what visitors' browsers receive. Do not add a framework or build step.

## Where the content lives

Most words and all the paintings come from **Sanity**, a CMS, not from these
files. Sam edits them herself at https://samrudd.sanity.studio, and the pages read
them in the browser each time they load.

- If Sam wants to change a painting, a course, an exhibition, or the text of a
  page, tell her to do it in the studio. Do not hard-code it into the HTML.
- Sanity project `3zrcphqr`, dataset `production`.

## The files

```
index.html paintings.html courses.html exhibitions.html
about.html studio.html contact.html 404.html   the pages
css/style.css     all the design: colours, fonts, spacing (variables at the top)
js/content.js     shared helper for asking Sanity for content
js/gallery.js     the paintings grid, its filter buttons and the full-screen viewer
js/pages.js       fills in About, Courses, Exhibitions, Contact and the footer
js/main.js        header behaviour, phone menu, home page carousel
js/visual-editing.js   only used inside the Sanity studio's Preview tab
studio/           the Sanity studio itself (its fields live in studio/schemaTypes/)
images/site/      site images, including the home page carousel (images/site/hero/)
originals/        full-size original photos, never published
vercel.json       hosting settings
```

## Things that are easy to get wrong

- **The header menu and footer are copied into all 8 HTML pages.** A change to
  the menu must be made in every one of them. `404.html` uses links starting with
  `/` (for example `/paintings.html`); the other pages do not.
- **Menu dropdowns** are a `<li class="has-submenu">` holding a `<ul class="submenu">`.
  They open on hover and keyboard focus with CSS only, no JavaScript.
- **Paintings menu links** use `paintings.html?show=available`, `?show=landscapes`,
  `?show=woodland` or `?show=coastline`. The list of filters is `FILTERS` in
  `js/gallery.js`. "Available" uses the painting's "Available to buy" tick box;
  the others use its Category.
- **Courses menu links** jump to sections on `courses.html`: `#one-to-one`,
  `#online` and `#in-person`. Courses go under Online or In person by their
  Format in the studio.
- **The home page carousel** is written directly in `index.html` (each slide is a
  `<picture class="hero__slide">`). To add a slide, make a web-sized copy of the
  photo (about 800px and full width, JPEG plus WebP) in `images/site/hero/`, keep
  the original in `originals/`, and add a slide to `index.html`. The dots are
  created automatically by `js/main.js`.
- **Never insert text from Sanity with `innerHTML`.** Build elements with
  `document.createElement` and set `textContent`, so nothing typed in the CMS can
  break the page.
- **Inside the studio's Preview tab, text from Sanity carries invisible marker
  characters.** Before comparing a value from Sanity (for example a category name),
  clean it with `window.SamRudd.clean(value)`, as `js/gallery.js` does.
- The header is white with near-black text, except on the home page, where it is
  transparent with white text over the carousel until the page scrolls.

## Previewing

From this folder run:

```
python3 -m http.server 8123
```

then open http://localhost:8123. Opening the HTML files directly does not work,
because the pages fetch their content over the network. Browsers cache the CSS
and JavaScript hard, so reload without the cache (Cmd+Shift+R) after a change.

## Publishing

The site is hosted on Vercel at https://sam-rudd.moveconsultingpartners.com.

- If this folder is connected to GitHub, anything that reaches the `main` branch
  goes live within a minute or so.
- Otherwise publish with the Vercel command-line tool: `vercel` gives a private
  test link, `vercel --prod` makes it live.

Only publish when Sam asks, and tell her afterwards that it is live.

## Changing the studio itself

Changing what Sam can fill in (a new field, a new category) means editing
`studio/schemaTypes/` and then deploying the studio:

```
cd studio
npm install
npx sanity deploy
```

That needs Node 22 or newer and a computer logged in to Sanity (`npx sanity login`).
Content already in Sanity is not affected by a studio deploy.
