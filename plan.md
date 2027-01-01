# heighxomium.github.io — Organization Website

## Goal
React-based landing page showcasing heighxomium's open-source repositories (repo.001 "MLBB Plus" first, more later).

## Stack
- **React 18 + TypeScript + Vite** — fast, modern, static build output for GitHub Pages
- Plain CSS with CSS variables for the dark theme (no UI library needed)

## Page structure (single page, About + Repos)
1. **Header** — org name + nav (About, Repositories, GitHub link)
2. **Hero** — org name, tagline, CTA to repositories
3. **About** — short description of the organization
4. **Repositories** — responsive card grid, data-driven from a `repos.ts` config file
5. **Footer** — GitHub org link, copyright

## Design
- Modern dark theme: near-black background, subtle borders, accent color (e.g. indigo/violet)
- Card-based repo display: name, description, language badge, topics, GitHub link

## Extensibility
- Repositories defined in `src/data/repos.ts` — add new entries as repos are created
- Component-based: `Header`, `Hero`, `About`, `RepoCard`, `RepoGrid`, `Footer`

## Deployment
- `vite build` → `dist/` static files served by GitHub Pages
