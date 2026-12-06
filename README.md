# Borgateo's Blog

## Technologies

- [Eleventy](https://www.11ty.dev/)
- [Alpine.js](https://github.com/alpinejs/alpine)
- [Tailwind CSS](https://tailwindcss.com/)
- [Nunjucks](https://mozilla.github.io/nunjuck)
- [Prism](https://prismjs.com/)
- [Generate Social Media Images Using Cloudinary](https://github.com/jlengstorf/get-share-image)

## Typography

Font: **[Crimson Pro](https://github.com/Fonthausen/CrimsonPro)** (SIL Open Font License), self-hosted in `src/static/fonts/`.
Variable woff2 files (weights 200-900), normal and italic, `latin` and `latin-ext` subsets, taken from Google Fonts and served from borgateo.com so no request goes to a third party.
The `@font-face` rules and a Georgia fallback tuned to limit layout shift live in `src/static/css/tailwind.css`.

Until 2026-11 the blog used freight-text-pro from Adobe Fonts (Typekit).

## Cover images

Covers are my own photos with a monochrome Gaussian grain, so they all look alike. `tools/cover.js` resizes the photo to 1125 px wide, adds the grain and saves a WebP to `src/static/img/<slug>.webp`:

```bash
NODE_PATH=~/Projects/matteoborgato.com/node_modules node tools/cover.js ~/Downloads/photo.jpg il-mercato-dei-bidoni
```

- Defaults: grain sigma 12, WebP quality 55. Both are optional arguments: `... <slug> 16 60`.
- The output line shows the grain measured on the result (about 18) next to the photo's own. Higher sigma, more grain. Expect 200-300 KB.
- sharp is not a dependency of this repo, so `NODE_PATH` borrows it from the matteoborgato.com checkout. Any `node_modules` with sharp works.
- Then add to the post front matter `cover: <slug>.webp` and `coverTitle:` (the caption, shown on hover). The layout shows the cover in greyscale and in colour on hover.

## Tips

- Use Smart Quotes / Curly Quotes: "..." -> “...”
