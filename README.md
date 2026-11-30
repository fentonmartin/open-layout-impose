# open-layout-impose

Print imposition for namecards and stickers, in your browser. Lay out artwork on an A4 sheet, calibrate double-sided printing once, and download a print-ready PDF.

**Live:** https://lab.fen.my.id/impose

> Your artwork never leaves your device. The page loads no third-party scripts, and PDFs are built in the browser.

[![License: MIT](https://img.shields.io/badge/License-MIT-111111.svg)](LICENSE)
[![CI](https://github.com/fentonmartin/open-layout-impose/actions/workflows/test.yml/badge.svg)](https://github.com/fentonmartin/open-layout-impose/actions/workflows/test.yml)
![Node](https://img.shields.io/badge/node-%3E%3D18-339933?logo=node.js&logoColor=white)
![Dependencies](https://img.shields.io/badge/runtime%20dependencies-0-brightgreen)

Part of **open-\*** — a collection of free, open source tools by Fenton Martin. Use, modify, and share them under the [MIT License](LICENSE).

## Features

- Default layout: 10 cards of 90 × 55 mm on A4, with 2 mm bleed. Other sheet sizes are supported.
- Vector PDF artwork stays sharp. PNG and JPG are placed as images.
- Manual double-sided printing: long-edge or short-edge flip, optional 180° back rotation.
- Calibration: two colour-coded test sheets and an offset calculator set the back shift.
- Presets saved in the browser, downloadable as `.json`, and shareable by link.
- Works offline once loaded (service worker). No account, no cookies, no tracking.

## Quick start

No installation is needed. To run it on your machine:

```bash
git clone https://github.com/fentonmartin/open-layout-impose.git
cd open-layout-impose
npm run serve
```

Open http://localhost:8080.

## Development

The project is one HTML file with inline scripts, plus local vendor libraries. There is no build step and no runtime dependency.

```bash
npm test     # structural checks (Node 18+)
```

## How it works

```
index.html               page, styles hook, and all logic (inline scripts)
assets/site.css          page styles
assets/pre.js            applies the saved theme before first paint
vendor/pdf-lib.min.js    PDF writing (MIT)
vendor/pdf.min.js        PDF reading and preview (Apache-2.0)
vendor/pdf.worker.min.js pdf.js worker (Apache-2.0)
fonts/                   Plus Jakarta Sans and Inter (SIL OFL 1.1)
sw.js                    offline cache
test/                    structural checks (node:test)
```

Third-party components and their licences are listed in [NOTICE.md](NOTICE.md).

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first. AI coding agents should read [AGENTS.md](AGENTS.md).

## Security

To report a vulnerability, see [SECURITY.md](SECURITY.md). Please do not open a public issue for security problems.

## License

Released under the [MIT License](LICENSE). Copyright (c) 2026 Fenton Martin.
