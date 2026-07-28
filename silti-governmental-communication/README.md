# Silti Woreda Governmental Communication — Website

A complete, static, production-ready website for the Silti Woreda Government
Office's public communication portal. Built with plain HTML5, CSS3, and
vanilla JavaScript (ES6) — no build step, no framework, no server required
to preview it.

## Quick start

1. Unzip / copy the `silti-governmental-communication` folder anywhere.
2. Open `index.html` in a browser, **or** serve the folder with any static
   file server for the most accurate preview (some browsers restrict
   `fetch`/module behavior on `file://`):
   ```bash
   cd silti-governmental-communication
   python3 -m http.server 8000
   # then visit http://localhost:8000
   ```
3. To deploy: upload the whole folder to any static host (GitHub Pages,
   Netlify, a government web server, etc.) with `index.html` as the entry
   point.

## Folder structure

```
silti-governmental-communication/
│
├── index.html              Homepage (all 14 sections from the brief)
├── about.html               History, mission, vision, structure, staff
├── news.html                 Searchable / filterable news listing
├── news-article.html         Sample news article detail page
├── announcements.html        Public notices, vacancies, procurement, etc.
├── projects.html              Development projects with budget/progress
├── services.html               Citizen services, complaint & feedback form
├── gallery.html                Filterable photo/video gallery + lightbox
├── downloads.html               Reports, forms, directives, policies
├── contact.html                  Contact form, office info, emergency line
├── privacy.html / terms.html / accessibility.html   Footer legal pages
├── 404.html                      Custom not-found page
│
├── css/
│   ├── style.css            Design tokens + all component styles
│   ├── responsive.css       Cross-cutting breakpoint adjustments
│   └── animations.css       Scroll-reveal and micro-interactions
│
├── js/
│   ├── main.js               Nav, search panel, reveal-on-scroll, counters,
│   │                          back-to-top, page loader (runs on every page)
│   ├── news.js                News search + category filter
│   ├── gallery.js              Gallery category filter + lightbox
│   └── contact.js               Form validation for contact/feedback forms
│
├── assets/
│   ├── images/ icons/ videos/ documents/   Drop real media/files in here
│
├── sitemap.xml
├── robots.txt
└── README.md
```

## Design notes

- **Palette is fixed** to the organization's identity: Government Green
  `#0B6E4F`, Gold `#D4AF37`, background `#F8F9FA`, text `#222222`, links
  `#0066CC` — all defined once as CSS custom properties in `css/style.css`
  under `:root`, so a rebrand only means editing values in one place.
- **Signature motif:** a small woven chevron pattern (`.weave-divider`),
  referencing Silti's tradition of hand-woven textile borders, is used only
  at section seams and in the footer — never as filler decoration.
- **Typography:** Poppins for headings (as requested in the brief), Inter
  for body copy, IBM Plex Mono for small data/label text (eyebrows, tags).
- **No AOS dependency:** scroll-reveal animation is implemented natively
  with `IntersectionObserver` in `main.js` (see `[data-reveal]` /
  `[data-reveal="stagger"]` attributes in the HTML) to avoid an extra
  library and HTTP request, and it fully respects
  `prefers-reduced-motion`.

## Content is placeholder

All news articles, announcements, project figures, staff names, and photos
are realistic **placeholder content** written for this brief. Before
launch:

1. Replace placeholder text in each page with real, approved content.
2. Add real photos/videos to `assets/images/` and `assets/videos/`, and
   swap the icon-based `.card-media` / `.gallery-item` placeholders for
   `<img>` tags with descriptive `alt` text.
3. Add real documents to `assets/documents/` and update the `href`
   attributes in `downloads.html` and `announcements.html`.
4. Replace the placeholder Google Map block in `contact.html` with a real
   embed once an API key / static map is available.
5. Update `sitemap.xml` and the `og:url` / `canonical` tags if the site's
   final domain differs from `siltiworeda.gov.et`.

## Editing content (for non-developers)

Every page is a self-contained HTML file with plain, readable markup.
To add a news article, copy one `<article class="card news-card">...</article>`
block in `news.html` and edit the text, date, and category — no build tools
required. The same copy-and-edit approach works for announcements table
rows, project cards, gallery items, and download rows.

## Forms

The contact, feedback/complaint, and newsletter forms currently validate
input in the browser only (`js/contact.js`) and do not submit anywhere.
Before launch, connect them to a real backend endpoint and add:
- Server-side validation and sanitization (never trust client-side checks)
- A CSRF token if the backend is session-based
- Basic rate limiting to reduce spam/abuse

## Accessibility

Semantic landmarks (`header`, `nav`, `main`, `footer`), a skip-to-content
link, visible keyboard focus rings, ARIA labels on icon-only buttons, and
alt-text placeholders are already in place. Run an automated check (e.g.
axe or Lighthouse) and a manual keyboard pass before launch, especially
after real images and a real map embed are added.
