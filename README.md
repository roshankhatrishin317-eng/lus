# The Lums Charms – Portfolio Website Blueprint

## Overview
The Lums Charms is a modern, whimsical nail salon seeking a polished, responsive portfolio website that showcases artistry, streamlines booking, and nurtures long-term client relationships. This repository aggregates discovery research, UX planning, UI design documentation, implementation roadmaps, and tooling guidance to deliver a premium experience across mobile and desktop.

## Objectives
- Establish a distinctive digital presence that reflects The Lums Charms’ playful luxury brand.
- Inspire confidence through transparent portfolios, testimonials, and hygiene standards.
- Deliver frictionless booking and inquiry flows, optimized for all devices.
- Enable scalable content management for services, case studies, and blog stories.

## Tech Stack Decisions
| Layer | Recommendation | Notes |
| --- | --- | --- |
| Framework | Next.js 14 (App Router) | SEO-friendly SSG/SSR with fast routing. |
| Styling | Tailwind CSS with custom theme tokens | Rapid iteration, themeable design system. |
| UI Docs | Storybook 8 | Maintain component specs and review states. |
| CMS | Sanity | Flexible schemas for services, testimonials, blog posts. |
| Booking | GlossGenius embed | Trusted salon scheduling platform with customizable widgets. |
| Analytics | GA4, Meta Pixel, Hotjar | Track conversions, retargeting, UX insights. |

## Quick Links
- Discovery research: `docs/discovery/`
- UX flows & wireframes: `docs/ux/`
- UI system & motion: `docs/ui/`
- Delivery schedule: `docs/delivery/`
- Asset briefs: `docs/assets/`
- Project management: `project-management/`
- Integration notes: `src/integrations/`

## Getting Started
1. Review discovery documents in `docs/discovery/` for brand foundations.
2. Audit UX plans and wireframes in `docs/ux/` to align on structure.
3. Confirm design tokens and component specs from `docs/ui/` prior to development.
4. Populate backlog items into your chosen PM tool using `project-management/backlog.csv`.
5. Follow `tools/setup-guide.md` to configure the development environment.

## Directory Structure
```text
lums-charms/
├─ README.md
├─ docs/
│  ├─ discovery/
│  ├─ ux/
│  ├─ ui/
│  ├─ delivery/
│  └─ assets/
├─ project-management/
├─ src/
│  ├─ app/
│  │  ├─ (marketing)/
│  │  └─ shared-components.md
│  ├─ styles/
│  └─ integrations/
└─ tools/
```

## Contact
For questions or updates, coordinate with the UX lead and technical architect to maintain alignment across content, design, and engineering streams.
