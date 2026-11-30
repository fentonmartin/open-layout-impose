# AGENTS.md

Guidance for AI coding agents and automated tools working in this repository. Human contributors can read it too.

## What this project is

A browser-only print imposition tool. It lays namecard and sticker artwork on an A4 sheet, supports manual double-sided printing with a calibration step, and exports a print-ready PDF. Everything runs in the page; nothing is uploaded.

## Commands

| Task | Command |
|------|---------|
| Run structural tests | `npm test` |
| Serve locally | `npm run serve` (http://localhost:8080) |

There is no build step. The files in the repository are the deployed files.

## Constraints

- Plain HTML, CSS, and JavaScript. No frameworks, no bundler, no runtime dependencies.
- English only for code, comments, docs, and UI text.
- No network requests to third parties and no analytics. Do not load scripts from a CDN; use the local `vendor/` copies.
- Keep third-party licence headers intact. Record new third-party code in `NOTICE.md`.
- Keep the page working offline: a new file needed at first load must be added to the core list in `sw.js`.

## Before you change code

1. Read the section of `index.html` you will touch, and the test in `test/`.
2. Make the smallest change that solves the problem.
3. Run `npm test` and make sure every test passes.
4. Check the page in a browser, including the sample namecard and PDF export.
5. If user-facing behaviour changes, update `README.md`.

## Do not

- Do not add tracking, telemetry, or remote calls.
- Do not add a dependency to save a few lines of code.
- Do not commit generated PDFs, screenshots with personal artwork, or secrets.
- Do not change the licence.
