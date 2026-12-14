# Sam Rudd, portfolio site

A plain static site: HTML, one stylesheet, a little vanilla JavaScript. No
framework, no bundler, no CMS and nothing to compile. What is in the folder is
exactly what visitors' browsers receive.

Changes are made by editing the files, usually by asking an AI coding assistant
(Codex or Claude). [AGENTS.md](AGENTS.md) is the short guide those assistants
read first, and it is the best place to start.

**Running it locally** needs a web server, because the gallery reads
`content/paintings.json` over the network and browsers block that from a
`file://` page:

```bash
python3 -m http.server 8123
```

then open http://localhost:8123.

---

## Where the content lives

| What | Where |
| --- | --- |
| Paintings (titles, details, order, categories, "available", "featured") | `content/paintings.json` |
| Painting photos, in ready-made sizes | `images/paintings/<slug>/` |
| Full-size original photos (never published) | `originals/` |
| Page wording: headings, About text, contact details, footer | the HTML pages themselves |
| Courses and exhibitions | written into `courses.html` and `exhibitions.html` (each has a commented template to copy) |
| Home page carousel | `index.html`, images in `images/site/hero/` |
| Design: colours, fonts, spacing | `css/style.css`, variables at the top |

The content was moved out of Sanity (a CMS) in December 2026. A full export of
what was in Sanity at the time lives in the git history and in `originals/`.

### A painting in `content/paintings.json`

```json
{
  "slug": "spring-field",
  "title": "Spring Field",
  "year": "2025",
  "medium": "Acrylic on canvas",
  "dimensions": "80 x 80 cm",
  "category": "Landscape",
  "featured": false,
  "available": false,
  "description": "A longer description of the painting.",
  "image": "images/paintings/spring-field/spring-field",
  "widths": [400, 800, 1066],
  "width": 1066,
  "height": 1074
}
```

- The order in the file is the order on the site.
- `category` is one of `Landscape`, `Woodland` or `Coastal`. These drive the
  Landscapes, Woodland and Coastline menu links and filter buttons.
- `available: true` lists it under Available Work. `featured: true` puts it on
  the home page.
- `image` plus each number in `widths` names a file: for the example above,
  `spring-field-400.jpg`, `spring-field-800.jpg` and `spring-field-1066.jpg`,
  each with a `.webp` twin. `width` and `height` are those of the largest size.
- Leave out any detail that is not known. Never invent one.

---

## Before this goes live properly

- [ ] **The About page biography** is a general holding text. Replace it with
      Sam's own words. Do not add places, dates or galleries she has not said.
- [ ] **There is no photograph of Sam.** The About page shows one of her
      paintings in that slot instead.
- [ ] **The email address** `hello@samrudd.co.uk` is a placeholder. It appears three
      times in `contact.html`: the address, the "Email directly" link and the
      form script.
- [ ] **The Instagram link** on the contact page points at instagram.com generally.
- [ ] **The contact form** opens the visitor's email app. To have messages
      arrive as email instead, create a free form endpoint (Formspree or
      Web3Forms) and paste its URL into `ENDPOINT` near the bottom of
      `contact.html`.
- [ ] **`robots.txt` blocks all search engines**, deliberately, while the
      placeholder text is up. Reverse it (instructions are in the file) as the
      last step, or the site will be invisible to Google.
- [x] **The domain** is `https://sam-rudd.moveconsultingpartners.com` across the
      canonical tags, social tags, `sitemap.xml` and `robots.txt`. If it moves,
      run `python3 scripts/set_domain.py newdomain.com` rather than editing by hand.

---

## Layout of the files

```
index.html paintings.html courses.html exhibitions.html
about.html studio.html contact.html 404.html   the pages
css/style.css            all the design
js/gallery.js            paintings grid, filter buttons and full-screen viewer
js/main.js               header behaviour, phone menu, home page carousel
content/paintings.json   the list of paintings
images/paintings/        painting photos, web sizes
images/site/             other site images, incl. the carousel (images/site/hero/)
brand/                   the logo master as supplied (the site now uses a text name)
fonts/                   Fraunces + Inter, self-hosted (licence included)
favicon/                 tab icons
originals/               full-size masters, not published (not in git)
scripts/set_domain.py    points canonical/social/sitemap URLs at a domain
vercel.json              caching and security headers
```

---

## Hosting

The site is on Vercel at https://sam-rudd.moveconsultingpartners.com, with no
build step. Either:

- push to the `main` branch of the connected GitHub repository, and it goes live
  within a minute; or
- run `vercel` (private test link) or `vercel --prod` (live) from this folder
  with the Vercel command-line tool.

`vercel.json` is strict JSON and rejects comments, so the reasoning behind its
cache rules lives here:

| Path | Cache | Why |
| --- | --- | --- |
| `/fonts/` | 1 year, immutable | The font files never change. |
| `/images/` | 1 day | A replaced photo keeps its filename, so a longer cache would keep serving the old one. |
| `/content/` | never | `paintings.json` changes whenever a painting does. |
