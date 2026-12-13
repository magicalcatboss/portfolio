# Yingxuan Wang — Personal Homepage

Source for [www.soberwang.com](https://www.soberwang.com): the personal homepage of Yingxuan Wang, Computer Science & Statistics at the University of Waterloo.

It is a plain static site (HTML, CSS and a little JavaScript, no build step), based on the academic homepage template by [w-r-s/w-r-s.github.io](https://github.com/w-r-s/w-r-s.github.io).

## Layout

```
index.html                 all page content (profile, intro dialog, news, research, experience, projects, awards)
stylesheet.css             base template styles
assets/academic-glass.css  glass theme, dark mode, layout and section styles
assets/academic-glass.js   nav indicator, theme toggle, monogram, cursor ring, "Meet me" intro scenes
assets/ascii-ocean.js      ASCII whale background
assets/fonts/              Outfit (SIL OFL 1.1, see Outfit-OFL.txt)
images/me.jpg              portrait (800×800, used for the profile, intro and og:image)
images/scenery/            intro and footer background images
images/icon/               custom cursor icons
images/logos/              school and employer logos for Education and Experience
images/research/           research figures (click to enlarge on the page)
favicon.ico, icon.svg, apple-icon.png
vercel.json                tells Vercel to serve the repo root as-is (no install, no build)
```

## Editing content

Everything is in `index.html`:

- **Bio**: the `<div class="biography">` paragraphs.
- **News**: add an `<li class="news-entry">` to `#news .updates` with a `datetime="YYYY-MM"` on its `<time>`. Entries are sorted by that date; the five newest show on the page and "All news" shows everything.
- **Research**: one `<tr data-tags="…">` per project in `#publications`. The left cell holds either a figure (a `zoom-figure` button with an image from `images/research/`, which opens full size on click) or a small inline SVG sketch.
- **Experience / Projects / Awards**: copy an existing `<li>` in the matching section.
- **"Meet me" intro**: the `<section class="work-scene">` blocks in `#intro-story`. `data-seconds` sets each scene's length (the button's duration label is computed from these).

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

Pushing to the connected Git repository deploys on Vercel. `vercel.json` sets the framework preset to "Other" with no install or build step and serves the repository root.

## Acknowledgements

- The design and much of the CSS and JavaScript come from the academic homepage template by [w-r-s](https://github.com/w-r-s/w-r-s.github.io). Thank you for sharing it so generously.
- This site was built and maintained with help from [Claude](https://claude.ai) (Anthropic), which ported the content onto the template, made the icon, and handled the deploys.
