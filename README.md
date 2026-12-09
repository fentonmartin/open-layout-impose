# Impose

[![Release](https://img.shields.io/github/v/release/fentonmartin/open-layout-impose?style=flat-square&color=111111)](https://github.com/fentonmartin/open-layout-impose/releases)
[![License: MIT](https://img.shields.io/badge/license-MIT-111111?style=flat-square)](LICENSE)
[![CI](https://github.com/fentonmartin/open-layout-impose/actions/workflows/test.yml/badge.svg)](https://github.com/fentonmartin/open-layout-impose/actions/workflows/test.yml)
![Node](https://img.shields.io/badge/node-%3E%3D18-339933?style=flat-square&logo=node.js&logoColor=white)
![Dependencies](https://img.shields.io/badge/runtime-vendored%20(no%20CDN)-brightgreen?style=flat-square)
[![Live](https://img.shields.io/badge/live-lab.fen.my.id%2Fimpose-111111?style=flat-square)](https://lab.fen.my.id/impose)

A simple tool designed for **browser (web) users**: lay out namecards and stickers for printing, entirely on the device. No account, no upload, no server.

**Live:** https://lab.fen.my.id/impose

![Impose](docs/screenshot.png)

Part of **open-\***, a collection of free, open source tools by Fenton Martin. Use, modify and share them under the [MIT License](LICENSE).

> Your artwork never leaves the page. The PDF libraries are served from this repository, and the page loads nothing from other origins.

## Features

- **Imposition.** 90 × 55 mm namecards on A4 at 100 % scale, with bleed and crop marks; stickers and custom sizes too, plus Auto-Fit.
- **Artwork.** PDF (kept as vectors), PNG and JPG; 2-page PDFs are read as front and back, multi-page PDFs as one card per page.
- **Double-sided.** Long-edge and short-edge flip, optional 180° back rotation, and a Front / Back / Overlay preview.
- **Calibration.** Two colour-coded test sheets and an offset calculator fill in the back shift, so front and back line up.
- **Preview in full screen.** Zoom the sheet (buttons, `Ctrl` + wheel, `+`/`−`/`0`) to check details before printing.
- **Export.** A print-ready PDF at the exact page size, or single sides; plus duplex calibration sheets.
- **Presets.** Save settings in the browser, or as a `.json` file and a shareable `?preset=` link.
- **Disclaimer on first use**, reopenable from the data section; **Hapus Data** clears the stored presets and settings.
- **Bilingual** Indonesian/English, installable and offline (service worker).

## Quick start

No installation is needed to use the tool. To run it locally:

```bash
git clone https://github.com/fentonmartin/open-layout-impose.git
cd open-layout-impose
npm run serve      # http://localhost:8080
```

Open `http://localhost:8080` (a plain static server; the service worker is skipped on non-HTTPS).

## Development

Plain HTML, CSS and ES modules with a single inline app script. The PDF libraries are vendored, so there is no build step and no CDN at runtime.

```bash
npm test           # structural checks (node:test), Node 18+
```

## How it works

```
index.html                     the app: markup, styles and script in one file
assets/site.css                shared chrome (the same file as the other open-* tools)
vendor/                        pdf-lib 1.17.1 (MIT) and pdf.js 3.11.174 (Apache-2.0), loaded with SRI
fonts/                         Plus Jakarta Sans + Inter (SIL OFL 1.1, from Fontsource)
sw.js, manifest.webmanifest    offline cache and install metadata
namecard-90x55-a4.json         sample preset (schema impose-preset)
test/structure.test.mjs        no external requests, local files exist, scripts parse
```

`vendor/` is pinned byte-for-byte by `.gitattributes` (`-text`), because the loaded files are checked with SRI hashes; a line-ending conversion would break them.

## Notes

- Print at **100 % / Actual Size**; "Fit to page" changes the card size and the trim lines.
- Colour marks are functional: trim (magenta), bleed (cyan), printable area (grey), calibration (blue and orange).
- Storage keys: `impose:v1:active`, `impose:v1:presets`, `impose:ack:v1`; the theme and language use `fen-theme` and `tools-lang`.

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first; AI coding agents should read [AGENTS.md](AGENTS.md).

## Security

To report a vulnerability, see [SECURITY.md](SECURITY.md). Please do not open a public issue for security problems.

## License

Released under the [MIT License](LICENSE). Copyright (c) 2026 Fenton Martin. Third-party components keep their own licences, see [NOTICE.md](NOTICE.md).
