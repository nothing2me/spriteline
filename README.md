# Spriteline

Spriteline is a browser-based pixel art and sprite sheet pipeline for indie game development. It runs as a single HTML file with vanilla JavaScript and the Canvas API, so artists can open it locally, host it on GitHub Pages, or drop it into a static site without a build step.

## Features

- Pixel editor with pencil, eraser, fill bucket, eyedropper, shape tools, select, move, copy, paste, mirror drawing, undo/redo, zoom, pan, onion skinning, and visible grid.
- Layer workflow with normal pixel layers, opacity, visibility, locking, merge/export, and palette shader layers.
- Trace overlay import with transform controls, opacity, and pixelization for drawing over references.
- Internal sprite library with PNG import.
- Sprite sheet composer with configurable grid, drag-and-drop placement, labels, rearranging, zoom, and pan.
- Exports sprite sheet PNG, TexturePacker-style JSON metadata, individual sprite ZIPs, and full project JSON.
- Imports full project JSON and spritesheet PNG plus JSON layouts.
- Persistent local autosave through `localStorage`.

## Quick Start

Open `index.html` in a browser.

For a local static server:

```bash
npm install
npm start
```

Then open the printed local URL.

## Project Export

Use `Export Project` to save a portable JSON file containing the editor, layers, sprite library, composer grid, cell tags, palettes, and trace overlay settings. Use `Import Project` on another device to continue work.

## Development Checks

```bash
npm test
```

The check extracts the inline JavaScript from `index.html` and verifies that it parses.

## Release Notes

This first release is intentionally compact: no framework, no backend, no account system, and no build pipeline. The source of truth is `index.html`.
