# heighxomium.github.io — Organization Website

## Goal
React-based landing page showcasing heighxomium's open-source repositories (repo.001 "MLBB Plus" first, more later).

## Stack
- **React 18 + TypeScript + Vite** — fast, modern, static build output for GitHub Pages
- Plain CSS with CSS variables for the dark theme (no UI library needed)

## Page structure (single page, organization overview + repository showcase)
1. **Header** — org name + nav (Overview, Repositories, GitHub link)
2. **Organization overview** — org name, description, and links to repositories/GitHub
3. **Repository showcase** — horizontally scrolling card row, data-driven from a `repos.ts` config file
4. **Footer** — GitHub org link, copyright

## Design
- Modern dark theme: near-black background, subtle borders, accent color (e.g. indigo/violet)
- Card-based repo display: name, description, language badge, topics, GitHub link
- Horizontal scrolling keeps the showcase usable as more repositories are added

## Extensibility
- Repositories defined in `src/data/repos.ts` — add new entries as repos are created
- Component-based: `Header`, `OrganizationOverview`, `RepoCard`, `RepoGrid`, `Footer`

## Deployment
- `vite build` → `dist/` static files served by GitHub Pages
