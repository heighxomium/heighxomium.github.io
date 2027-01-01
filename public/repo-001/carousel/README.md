# Image carousel

Place future in-game preview screenshots in this folder. Supported formats are `.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`, and `.avif`.

Use descriptive filenames such as `hero-explorer.png` or `floating-guide.webp`; the website uses them to generate fallback alt text and captions.

Optionally add `manifest.json` entries keyed by filename to provide custom `alt` and `caption` values. Images without an entry continue to use the filename fallback.

After adding screenshots, run `npm run sync:content` from this repository. The script scans this folder and regenerates `src/data/repo001Carousel.ts`; no component changes are needed.
