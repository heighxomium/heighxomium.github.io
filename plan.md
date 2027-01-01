# heighxomium.github.io — Organization Website

## Goal
React-based website showcasing heighxomium's open-source repositories, starting with repo.001 "MLBB Plus" and repo.cdn release/skill distribution.

## Stack
- **React 18 + TypeScript + Vite** — fast, modern, static build output for GitHub Pages
- **React Router 7 + HashRouter** — static-hosting-friendly routes without server rewrites
- Plain CSS with CSS variables; no UI library required

## Home page
1. **Header** — org name + nav (Overview, Repositories, GitHub link)
2. **Organization overview** — org name, description, and links to repositories/GitHub
3. **Repository showcase** — horizontally scrolling semantic card list, data-driven from `repos.ts`
4. **Footer** — GitHub org link, copyright

## Repo.001 page
- Route: `repo001Meta.detailsPath` (`/repos/repo.001`, available as `#/repos/repo.001` on static hosting)
- Hero with app summary, GitHub CTA, dataset counts, and an interactive phone preview
- Preview tabs for Home, Heroes, Items, Patch notes, and the floating guide
- Feature cards linking to interactive previews with lazy-loaded screenshot artwork
- Role-aware guide widget with Full, Simplified, and Mini modes
- Detail-tab and provenance panels using bundled repo.001 snapshot data
- Responsive image carousel with previous/next controls, direct slide selection, arrow-key navigation, live captions, safe fallbacks, and an empty state when no screenshots exist
- Technology stack, source CTA, access note, and asset attribution

## Repo.cdn page
- Route: `repoCdnMeta.detailsPath` (`/repos/repo.cdn`, available as `#/repos/repo.cdn` on static hosting)
- Full-tree overview covering `releases/`, `skills/`, and the empty README placeholder
- Release metadata for the repo.001 artifact: tag, version, source revision, SDK levels, and rollback policy
- Searchable and category-filterable library of all 48 `SKILL.md` entries with GitHub links
- Empty search results state and responsive release/skill layouts

## Design and UX
- Modern dark theme with indigo organization accents and gold MLBB Plus accents
- Responsive layouts, semantic lists, visible focus states, keyboard-operable controls, and reduced-motion support
- Fluid `clamp()` spacing and typography, wrapping 48px navigation targets, scrollable phone previews, and narrow-screen grid adjustments
- Safe image fallbacks for showcase artwork and screenshots
- Horizontal repository scrolling remains ready for additional repositories

## Core values
- **Efficient:** reuse local WebP/JPEG assets, lazy-load preview images, and avoid new dependencies.
- **Robust:** use safe image fallbacks, empty states, semantic controls, and responsive layouts.
- **Future proof:** keep metadata and showcase copy in data modules; synchronize carousel slides without component edits.
- **Flexible:** use reusable preview/carousel components, optional image manifests, and filename-based fallbacks for new assets.
- **Quality:** cover routes, assets, accessibility states, and touch targets with automated tests.

## Extensibility
- `src/data/repo001Meta.ts` and `src/data/repoCdn.ts` are generated sources for repository routes, counts, metadata, descriptions, and URLs.
- `src/data/repo001Carousel.ts` is generated from this repository's `public/repo-001/carousel/` folder; Vite serves screenshots directly, while optional `manifest.json` entries provide custom alt text and captions with filename-based fallbacks.
- `src/data/repo001Content.ts` and `src/data/repoCdnContent.ts` keep showcase copy separate from page components.
- Run `npm run sync:content` after repository content changes. It reads the sibling `repo.001` and `repo.cdn` clones for metadata and this repository's `public/repo-001/carousel/` folder for screenshots, without embedding artifact URLs or cryptographic hashes.
- Use `--repo001 <path>`, `--repocdn <path>`, `REPO_001_PATH`, or `REPO_CDN_PATH` when source clones are elsewhere.
- Repositories are defined in `src/data/repos.ts`; add `detailsPath` for a dedicated page. Routine dataset, release, and skill updates should require a sync; showcase copy changes stay in content modules.
- Showcase sample data and artwork live in `src/data/` and `public/`; components are split into page, preview, guide, card, and safe-image modules.
- The Knowledge Base count is derived from `KnowledgeBase.kt` (18 entries in the current source); `docs/main` still says 19, so source code is the count authority until that documentation is updated.

## Verification
- `npm run sync:content` — regenerate repository metadata and carousel slide data
- `npm run build` — TypeScript and Vite production build
- `npm test` — 11 metadata, local asset, image fallback, carousel render, route render, repo.cdn library, security, and responsive CSS tests using Vite SSR and Node's test runner
- `npm audit --json` — dependency vulnerability check

## Deployment
- `vite build` → `dist/` static files
- `.github/workflows/pages.yml` runs `npm ci`, tests, and the production build before deploying `dist/` on pushes to `main` and manual dispatch
- GitHub Pages must use the **GitHub Actions** publishing source; legacy branch source serving does not run the Vite build
