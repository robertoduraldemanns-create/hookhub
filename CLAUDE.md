# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server at localhost:3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

No test framework is configured yet.

## Architecture

Next.js 16 app using the **App Router** with TypeScript and Tailwind CSS v4.

- `app/layout.tsx` — Root layout; sets up Geist fonts, metadata, and CSS variable-based theming (light/dark)
- `app/page.tsx` — Home page (`/` route)
- `app/globals.css` — Global styles; imports Tailwind and defines CSS custom properties for theme colors

Path alias `@/*` resolves to the project root (configured in `tsconfig.json`).

The project is in early stages — currently only the default Next.js template content exists.
