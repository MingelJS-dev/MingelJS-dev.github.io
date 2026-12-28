# Miguel Jara · Portfolio

Personal portfolio of Miguel Jara, Full Stack Developer based in Santiago, Chile.

**Live site:** https://mingeljs-dev.github.io

## Stack

- **React 19 + TypeScript** (strict mode), bundled with **Vite**
- **Vitest + Testing Library** for tests
- **GitHub Actions** to test, build and deploy to **GitHub Pages**
- Plain CSS with custom properties: light/dark themes follow the system, no UI framework

## Decisions

- **Content is data.** Everything the page says lives in `src/data/profile.ts`. Components only render it, so adding a section (for example, projects) means adding data and one component, not rewriting the layout.
- **Tests check what a visitor sees.** They query by role and visible text (headings, links, regions), not by implementation details. One test also guards privacy: it fails if a phone number or employer name ever reaches the page.
- **Deploys are gated by tests.** The workflow publishes only from `main` and only after `npm test` and `npm run build` pass. Pull requests run the same checks without deploying.
- **Accessible by default.** Semantic landmarks, a skip link, visible focus styles, WCAG AA contrast, and `prefers-reduced-motion` stops the blinking cursor.

## AI-assisted development

This site was built with an AI coding agent (Claude) as part of the workflow. Changes are covered by tests and reviewed before shipping.

## Run locally

```bash
npm install
npm run dev       # local server
npm test          # run the tests once
npm run build     # type-check and build to dist/
```
