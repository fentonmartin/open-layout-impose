# Changelog

## v26.0.3

Sync with the live tool at <https://lab.fen.my.id/impose>, and the first release of the current design.

- Full-screen preview with zoom (buttons, `Ctrl` + wheel, `+` / `−` / `0`, Fit), for reviewing the sheet before printing.
- Export groups: the combined job PDF and each side, plus the duplex calibration sheets, each in its own 3-column row with the main action highlighted.
- Disclaimer on first use, a consent line that can reopen it, and **Hapus Data** to clear the stored presets and settings.
- Shared chrome with the other `open-*` tools (same palette, card and buttons).
- Printers note: `vendor/` is pinned byte-for-byte by `.gitattributes`, because the PDF libraries are loaded with SRI hashes.

## v26.0.1

First public release of Impose.

- Namecard and sticker imposition on A4, with 2 mm bleed and crop marks.
- Manual double-sided printing with calibration sheets and an offset calculator.
- Presets saved in the browser, downloadable as JSON, and shareable by link.
- Offline use through a service worker. No third-party network requests.
