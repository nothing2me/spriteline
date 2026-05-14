# First GitHub Release Checklist

## Done In This Folder

- [x] Copied the current sprite pipeline into a standalone `index.html`.
- [x] Renamed the app branding and exported metadata to `Spriteline`.
- [x] Added project README with quick start, feature list, export/import notes, and development checks.
- [x] Added a Node-based parse check for the single-file app.
- [x] Added `package.json` scripts for local serving and test validation.
- [x] Added `.gitignore` for dependency folders, logs, and OS/editor noise.
- [x] Added GitHub Pages friendly static structure.
- [x] Added GitHub Actions workflow for Pages deployment from `main`.
- [x] Initialized Git metadata and pointed `origin` at `https://github.com/nothing2me/spriteline.git`.
- [x] Created an initial local release commit.

## Before Publishing The Release

- [ ] Open `index.html` in Chrome, Edge, and Firefox and smoke-test drawing, layers, project export/import, PNG export, JSON export, and ZIP export.
- [ ] Capture at least one screenshot or short GIF for the GitHub README.
- [ ] Decide on a license before accepting outside contributions.
- [ ] Push the folder to GitHub.
- [ ] In GitHub repository settings, set Pages source to GitHub Actions if it is not already selected.
- [ ] Create a `v1.0.0` GitHub release with a short changelog and attach a zipped copy of the folder.

## Good Next Polish

- [ ] Add keyboard shortcut reference in the README.
- [ ] Add a small sample project JSON for users to import.
- [ ] Add browser smoke tests for layer drawing and project import/export.
- [ ] Add README images once the UI is final.
