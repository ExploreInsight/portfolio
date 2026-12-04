---
title: "Project tiles are drawn in each app's own look, not shown as cover screenshots"
author: Chirag
date: 2026-12-04
branch: redesign-work-bento
id: l-e76d7664
scope: repo
status: active
src: agent
touches:
  - PRODUCT.md
  - components/work.tsx
  - components/work.css
  - app/layout.tsx
---

## Decided
The work bento draws each live app as a small animated screen in that app's real palette, type and layout (dark blue chat, orange hang tag, mocha feed, pink feed). One beat per tile, played once on scroll-in. Display type is Geist at 600 weight.

## Tried and ruled out
- Cropping the SVG/PNG covers into tiles: read as flat screenshots, and the owner disliked them.
- The earlier generic stageshow set: one template recoloured, so the tiles did not look like the projects.
- Bricolage Grotesque at 800 with tight tracking: cramped and heavy.

## Watch out
Screens use sample names, posts and prices. PRODUCT.md forbids invented metrics, so keep the sample-data note under the grid.

In the code: components/work.tsx, components/work.css, app/layout.tsx.
