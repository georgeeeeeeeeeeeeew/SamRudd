# Instructions for AI coding assistants

This is the portfolio website of Sam Rudd, a painter. The person asking you for
changes is usually Sam herself. She is not a programmer, so:

- Explain what you changed in plain English, without jargon.
- Before saying something is done, preview the site and check the change works
  (see "Previewing" below).
- Never publish a change unless she has asked you to.
- If a request is unclear, ask rather than guess. Never invent facts about Sam
  (dates, galleries, prices, biography, painting details).

`README.md` has the full technical background. This file is the short version.

## What the site is

A plain static site: HTML pages, one stylesheet, a little vanilla JavaScript.
There is no framework, no bundler, no CMS and nothing to build. The files in this
folder are exactly what visitors' browsers receive. Do not add a framework, CMS or
build step.

## Where the content lives

Everything is in these files. There is no CMS: every change, including adding a
painting or a course, is an edit here.

- **Paintings:** `content/paintings.json`, one entry each, in the order they
  appear on the site. Their photos are in `images/paintings/<slug>/`.
- **Page wording** (headings, About text, contact details, footer): written
  directly in the HTML pages.
- **Courses and exhibitions:** written directly in `courses.html` and
  `exhibitions.html`. Each page has a commented-out template for one entry;
  copy it into the `<ul class="listing">` and remove the "no courses" (or
  "no exhibitions") sentence.

### Adding or changing a painting

1. Keep the full-size photo in `originals/paintings/<slug>.jpg`. `<slug>` is the
   title in lower case with hyphens, for example `spring-field`.
2. Make web sizes in `images/paintings/<slug>/`: `<slug>-400.jpg`, `-800`,
   `-1200` and `-1600` (only the sizes smaller than the photo, plus the photo's
   own width if it is under 1600px), each as JPEG (quality about 82) and WebP.
   On a Mac, `sips` resizes and `cwebp` makes the WebP.
3. Add an entry to `content/paintings.json`, copying an existing one. `widths`
   lists the sizes you made; `width` and `height` are those of the largest.
   `category` must be exactly `Landscape`, `Woodland` or `Coastal`.
   `available: true` lists it under Available Work; `featured: true` shows it on
   the home page. Leave out any detail Sam has not given.
4. Check the JSON is still valid (`python3 -m json.tool content/paintings.json`),
   because one stray comma empties the whole gallery.

## The files

```
index.html paintings.html courses.html exhibitions.html
about.html studio.html contact.html 404.html   the pages
css/style.css     all the design: colours, fonts, spacing (variables at the top)
js/gallery.js     the paintings grid, its filter buttons and the full-screen viewer
js/main.js        header behaviour, phone menu, home page carousel
content/paintings.json   the list of paintings
images/paintings/ painting photos in web sizes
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
  `js/gallery.js`. "Available" uses a painting's `available`; the others use its
  `category`.
- **Courses menu links** jump to sections on `courses.html`: `#one-to-one`,
  `#online` and `#in-person`. Put each course in the right section.
- **The home page carousel** is written directly in `index.html` (each slide is a
  `<picture class="hero__slide">`). To add a slide, make a web-sized copy of the
  photo (about 800px and full width, JPEG plus WebP) in `images/site/hero/`, keep
  the original in `originals/`, and add a slide to `index.html`. The dots are
  created automatically by `js/main.js`.
- **The gallery builds its cards with `document.createElement` and
  `textContent`**, never `innerHTML`, so odd characters in a title cannot break
  the page. Keep it that way.
- **The contact email address** appears three times in `contact.html`: the
  address, the "Email directly" link, and `CONTACT_EMAIL` in the form script.
- The header is white with near-black text, except on the home page, where it is
  transparent with white text over the carousel until the page scrolls.

## Previewing

From this folder run:

```
python3 -m http.server 8123
```

then open http://localhost:8123. Opening the HTML files directly does not work,
because the gallery reads `content/paintings.json` over the network. Browsers cache the CSS
and JavaScript hard, so reload without the cache (Cmd+Shift+R) after a change.

## Publishing

The site is hosted on Vercel at https://sam-rudd.moveconsultingpartners.com.

- If this folder is connected to GitHub, anything that reaches the `main` branch
  goes live within a minute or so.
- Otherwise publish with the Vercel command-line tool: `vercel` gives a private
  test link, `vercel --prod` makes it live.

Only publish when Sam asks, and tell her afterwards that it is live.
