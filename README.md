# Ayrton Porto | Personal website

Portfolio for my work in formal methods, verifier-backed AI, autoformalization, and applied verification.

The site is plain HTML and CSS, published through GitHub Pages.

## Structure

- `site-shell.css` owns the shared header, navigation, footer, and skip-link behavior used on every page.
- `portfolio.css` and `portfolio.js` power the home page and the complete work index.
- `main.css` styles the profile, contact, and individual project pages.
- `style.css` is retained for the long-form ManaProof article only; the shared shell still comes from `site-shell.css`.

There is no build step. Internal navigation should point to `work/index.html` (or `work/` from the published site), not to a `#projects` fragment on the home page.

- Website: https://ayrtonporto.github.io
- Contact: ayrporto@gmail.com
