# LabsConnect v2.1.0 End-User Documentation

Published documentation site: **https://centralpiedmont.github.io/labsconnect-docs/**

This repository hosts the standalone, searchable VitePress end-user documentation site for **LabsConnect v2.1.0**, featuring task-oriented guides and live UI screenshots captured with `labcast`.

## Audience Sections

- **Getting Started** (`getting-started/`): Core concepts, sign-in, passkeys, SSO, display/accessibility preferences, and LMS launch overview.
- **Student Guide** (`student/`): Reserving and launching labs, lab workspace and serial/CLI consoles, graphical desktops and browser IDE, lab guides and AI coach, saving work, captures, worksheets, team labs, help queue, and Open Badges.
- **Instructor & TA Guide** (`instructor/`): Courses and rosters, scheduling and accommodations, Topology Studio, Packet Tracer import and conversion, automated grading and rubrics, worksheets and CTF challenges, Live Class Wall, proctored exams, and analytics.
- **Administrator Guide** (`admin/`): First-boot setup and communities, users/roles/SSO/SCIM/API keys, LTI 1.3 and xAPI LRS, compute backends and BYOI images, pod lifecycle and automation, security/FERPA privacy/egress policies, and Packet Tracer evaluation modes.
- **Reference & Troubleshooting** (`reference/`): Role capabilities matrix, keyboard shortcuts and accessibility, troubleshooting and FAQs, what's new in v2.1.0, and glossary.

## Local Development & Build

Requires Node.js 22+:

```bash
npm ci
npm run docs:dev
```

To build the static site with the GitHub Pages base path:

```bash
DOCS_BASE=/labsconnect-docs/ npm run docs:build
npm run docs:preview
```
