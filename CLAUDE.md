# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Marketing website for Flarelines, a chronic illness journaling app with on-device AI. Part of a master's thesis in Speculative Software Design at FH Potsdam. The site is a static Astro site with no JavaScript frameworks.

## Commands

```bash
pnpm dev      # Start dev server (localhost:4321)
pnpm build    # Build for production (outputs to dist/)
pnpm preview  # Preview production build locally
```

No tests or linting configured yet.

## Architecture

**Stack:** Astro 5, TypeScript (strict), pnpm 10, Node 22

**Source structure:**
- `src/pages/` - Route pages (index, research, beta, privacy, terms)
- `src/layouts/Layout.astro` - Base HTML wrapper with meta tags
- `src/components/Nav.astro` - 3x2 CSS grid navigation
- `src/styles/global.css` - CSS custom properties, typography, reset

**Design system:**
- Light theme with coral accent (`#ff6347` / `rgb(255, 107, 91)`)
- Dashed borders for dividers
- `<mark>` tags with gradient background for key term highlighting
- Max-width 640px centered layout
- System font stack

**Path alias:** `@/*` maps to `src/*`
