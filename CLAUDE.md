# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Static marketing website for **HarperCarroll AI** — an AI education business. The site is a single `index.html` file with inline CSS (no build step, no JavaScript framework). It is deployed on **Vercel**.

## Architecture

- **`index.html`** — The entire site: markup, styles (inline `<style>` block), and content. No separate CSS/JS files.
- **`hero.png`** / **`logo.svg`** — Static image assets referenced by `index.html`.
- **No build process** — There is no bundler, transpiler, or static site generator. Edit `index.html` directly.
- **No tests** — The `npm test` script is a placeholder.

## Deployment

Hosted on Vercel (project: `session-4`). Deploy with:

```
npx vercel          # preview deployment
npx vercel --prod   # production deployment
```

The only npm dependency is the `vercel` CLI itself.

## Key Design Details

- Font: Inter (loaded from Google Fonts)
- Color scheme uses CSS custom properties defined in `:root` (blue `#0030ff`, accent orange `#ff5c17`, warm off-white background `#fffcf5`)
- Responsive: mobile breakpoint at 768px hides nav links and switches to single-column layout
- Sections: Hero, What We Offer (cards), About (stats), CTA, Footer

## Operating Mode: 70/30 Rule

Allocate 70% of effort to the task at hand, 30% to self-reflection:
- After completing each task, briefly reflect:
  Was this the most efficient path? Any wasted steps?
- Save learnings to memory/ so future sessions benefit.
- Keep self-reflection concise — a few bullet points, not an essay.

## Context Architecture

CLAUDE.md is a receptionist, not an encyclopedia.
Keep it under 80 lines. Link to detail with @imports:

- Conventions: @.claude-docs/conventions.md
- API patterns: @.claude-docs/api.md
- Deploy guide: @.claude-docs/deploy.md
(add more as your project grows)

File-scoped rules live in .claude/rules/ —
they auto-load based on what files you're editing.
