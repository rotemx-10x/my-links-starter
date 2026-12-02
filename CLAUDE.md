# Project rules

A Hebrew personal links page (`lang="he"`, `dir="rtl"`).

- **Plain files only.** HTML, CSS and JavaScript (ES modules). No framework, no build step, no new npm packages. `serve` (already a dev dependency) is the only tool, run with `npm start`.
- **Relative paths only** (`./style.css`, `./src/app.js`, `./data/links.js`). The site is published under a sub-path on GitHub Pages, so never use paths starting with `/`.
- **Data only through `getLinks()`.** Links live in `src/data/links.js` as mock data. All other code reads them only via the async `getLinks()`, never by importing `mockLinks` directly. In a real app `getLinks()` would fetch from a server backed by a database.
- All styles go in `style.css`. The main color is the CSS variable `--accent`; keep both light and dark themes working.
- The page must not scroll sideways at a width of 360px; long text such as URLs must wrap.
- Keep the visible "נתוני דמה" label next to the title while the data is mock data.
