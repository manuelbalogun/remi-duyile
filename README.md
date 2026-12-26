# Remi Duyile — Framer Companion Codebase

Companion repository for the **Remi Duyile** Framer project.

- **Framer Project:** [Remi Duyile](https://framer.com/projects/vgKextaJJMkHkKulEOGW)
- **Framer Project ID:** `vgKextaJJMkHkKulEOGW`
- **Repository:** https://github.com/manuelbalogun/remi-duyile

## Structure

```text
remi-duyile/
├── src/
│   ├── components/   # Framer-ready React + TypeScript code components
│   ├── overrides/    # Framer code overrides
│   └── tokens/       # Design tokens (colors, typography, spacing)
├── content/          # Site copy, structured CMS data, Markdown
└── assets/           # Brand assets, SVGs, imagery
```

## Workflow

- **Code Components & Overrides:** Author React/TypeScript components in `src/components/` and overrides in `src/overrides/`. You can paste them into Framer or sync two-way using a Framer plugin such as **GitHub Link**.
- **Design Tokens:** Keep shared colors, typography, and spacing tokens in `src/tokens/tokens.ts` aligned with Framer Styles.
- **Content & Assets:** Store structured copy/CMS drafts in `content/` and source media in `assets/`.

## Local Development (Optional)

If you want to type-check or preview components locally:

```bash
npm install
npm run typecheck
```
