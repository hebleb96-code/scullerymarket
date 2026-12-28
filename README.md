# SCULLERY — Website Mockup

Premium static mockup for **Scullery**, a Las Vegas wellness concept (prepared meals + drink bar first, mini market second).

## How to open

No build step required. The site lives at the repository root. Open `index.html` in a browser, or start a local server from this folder:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

GitHub Pages serves the same root at `https://hebleb96-code.github.io/scullerymarket/`. The empty `.nojekyll` file stops Jekyll from processing the site, so every asset is served as-is. Links and images use relative paths (`account.html`, `questionnaire.html`, `images/...`, `storefront.css`) so they keep working under the `/scullerymarket/` project path.

## Pages

| File | Purpose |
|------|---------|
| `index.html` | Pura Vida–style storefront: featured items, weekly packs, menus, drink bar, mini market |
| `storefront.css` | Storefront layout and type (does not replace `styles.css` or `store.css`) |
| `app.js` / `menu-data.js` | Storefront rendering, search, cart drawer, and locked menu prices |
| `images/*.webp` | Unified white-studio product photos for the storefront |
| `menu.html` | Redirect alias → `index.html#sec-comfort` |
| `drinks.html` | Drink bar collection + add-ons |
| `market.html` | Mini market preview |
| `standards.html` | Sourcing standards |
| `questionnaire.html` | **Centerpiece** — swipe meal vote + preferences questionnaire (demo) |
| `early-access.html` | Redirect alias → `questionnaire.html` |
| `account.html` | Founding account signup |
| `styles.css` | Styles for drinks, market, and standards pages |
| `store.css` | Styles still used by `account.html` |
| `script.js` | Mobile nav, menu tabs, swipe deck, demo forms |

## Notes

- Forms are **demo only** — they `preventDefault`, `console.log` the data, and show an on-page success state (no ugly alerts on the questionnaire).
- Google Fonts (Cormorant Garamond + DM Sans) load from the network; offline, system fallbacks apply.
