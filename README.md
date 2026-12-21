# estelle lee

A playful personal portfolio for Estelle Lee: psychology, film making, and website design. It is a static site built with plain HTML, CSS, and JavaScript. It has no build step.

## What is in the site

- **Home** (`index.html`): the animated face, the three project tiles, the About panel, and the iMessage-style Contact view.
- **Project pages** (`book.html`, `insta.html`, `kvcomm.html`): single scrolling pages with a browser-style frame and section tabs.
- **Notes**: a view kept in `index.html` and `script.js`. It is hidden from the nav.

## Main files

| File | Purpose |
| --- | --- |
| `index.html` | Home page, About panel, Contact view |
| `book.html` | "no one told me" book project page |
| `insta.html` | Instagram project page |
| `kvcomm.html` | KV comM project page |
| `styles.css` | All styles for every page |
| `script.js` | Home page logic: nav, panels, contact view, tile burst |
| `doll.js` | Eye tracking and face lean for the animated face |
| `project.js` | Project page tabs, scroll spy, and footer year |
| `assets/` | Images: face, eyes, matcha logo, KV comM wordmark |
| `favicon.png` | Browser tab icon |

## Open it locally

You need only a local web server. There is no install or build step.

```sh
python3 -m http.server 3000 --bind 0.0.0.0
```

Then open <http://localhost:3000/> in a browser.

You can also open `index.html` directly in a browser, but the local server is closer to the live site.
