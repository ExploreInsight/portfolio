# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: founders, small-business owners and product teams who need a full-stack developer. They arrive from a referral, a GitHub link or LinkedIn, usually on a phone or a work laptop, and decide within a minute or two whether this person can ship.

Secondary: peers and recruiters reading the résumé route.

## Product Purpose

A personal portfolio that proves Chirag Chandel can take a web product from interface to API to data, and makes it easy to start a conversation. Success is an inbound LinkedIn message or call.

It is not a job-application site today. Chirag is employed, and the site makes no claim about availability for work.

## Positioning

One person across the whole stack, with shipped apps a visitor can open and use rather than screenshots or tutorials. Eight projects, five of them live.

## Operating Context

Visitors judge by opening the live apps and skimming the project pages. The résumé route doubles as a print artefact for people who forward it. All content is edited in `content.ts`; no other file carries copy.

## Capabilities and Constraints

- Next.js 16.3.8 App Router, React 19, TypeScript, plain CSS in `app/globals.css`. No Tailwind, no database, no API keys, no analytics.
- Routes: `/`, `/projects/[slug]`, `/resume` (print-friendly), `robots.ts`, `sitemap.ts`, `opengraph-image.tsx`.
- `content.ts` is the content authority: profile, projects, experience, skill groups, open source. Copy changes need Chirag's approval; claims are never invented.
- Contact is LinkedIn DM only. No public email and no booking link — confirmed by Chirag as the intended state for now.
- `prefers-reduced-motion` is honoured, and the résumé has an A4 print stylesheet.
- Vercel production builds read `NEXT_PUBLIC_SITE_URL` for canonical links and the sitemap; local builds stay unindexed.

## Brand Commitments

- Name: Chirag Chandel. Title: Full-Stack Developer. Location: Bilaspur, Himachal Pradesh, India.
- Voice: plain and factual. Project copy states what was built and how it works. No hype.
- Existing visual world is to be extended, not replaced.

## Evidence on Hand

- Eight projects in `content.ts`: Chit Chat, supperFastShop, be2gether, Media Sphere and AI Notes each have a live URL; Chess, Snapper and UI Audit are repository-only.
- Live apps, all confirmed live by Chirag: `chit-chat-tgog.onrender.com`, `supperfastshop.onrender.com`, `be2gether.vercel.app`, `media-sphere.onrender.com`, `ainotes-rho.vercel.app`.
- Open-source contribution: TableCraft PR #39, timezone and locale formatting for CSV and XLSX exports.
- Employment is described without employer-specific detail (logistics platform, desktop time tracking, digital publishing); the employer is named as Peacock India in the page's structured data.
- Cover artwork in `public/projects/` (SVG, PNG, WebP).

Absent, and must not be fabricated: testimonials, client names or logos, metrics of any kind (users, revenue, performance), rates, availability for work, a public email, exact employment dates, degree details.

## Product Principles

1. Proof over claims: a live app a visitor can open beats any sentence about capability.
2. Show the whole stack: interface, API and data are one person's job.
3. Never invent: no metrics, no testimonials, no availability, no client names.
4. One conversation path: LinkedIn DM, until Chirag changes it.
5. The work leads; the interface recedes.

## Accessibility & Inclusion

No product-specific standard was established. Existing practice to preserve: visible focus rings, a skip link, semantic landmarks, `prefers-reduced-motion` support, and the print stylesheet for the résumé.
