# THOMAS E. BELL — official website

Plain HTML, CSS, and vanilla JavaScript. Zero build tools.
Midnight-sapphire obsidian (#090C11 to #0D141D), Cinzel display type,
Plus Jakarta Sans UI copy.

## Structure
- Home hero: split editorial layout — name lockup and STANDING on the left,
  transparent cutout portrait on the right, hairline top and bottom bars.
- Subpages (Music, About, Booking, Partnerships, and the Standing route)
  are luxury-editorial Under Construction pages for now, built out one by one.
- Hash routing: `#/`, `#/music`, `#/music/standing`, `#/about`,
  `#/booking`, `#/partnerships` (alias `#/contact`).

## Files
- `index.html` — page shell
- `styles.css` — all styling
- `app.js` — routing and snippet player
- `releases.js` — edit here: snippet audio (`PREVIEW_AUDIO`),
  streaming/social URLs (`SOCIAL_LINKS`), Under Construction copy
- `assets/thomas-e-bell-hero-camel.png` — transparent hero cutout

## Host free on GitHub Pages
1. Create a GitHub repo and push these files to the `main` branch.
2. Repo **Settings → Pages → Build and deployment**: Source = "Deploy from a branch", Branch = `main`, folder = `/ (root)`.
3. Live at `https://<username>.github.io/<repo>/` — $0, no build step.

## Preview locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder.
