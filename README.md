# VitaCore

A responsive VitaCore care and specialist-finder website built with TanStack Start, React, and Tailwind CSS.

## Local development

Install [Bun](https://bun.sh/), then run:

```sh
bun install --frozen-lockfile
bun run dev
```

## GitHub Pages

Pushing to `main` builds and deploys a prerendered static site to GitHub Pages. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The production build writes the site, including its `index.html`, to `.output/public`.

The booking interactions are a front-end demo and do not submit or store data.
