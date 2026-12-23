# Padmanabhan's New Tab

A customized personal Chrome extension for Padmanabhan, with a black, gray, and blue theme, top-right waves, clock and calendar, search, GitHub/LinkedIn/YouTube search buttons, and daily shortcuts.

## Build and load

Run `npm install`, then `npm run build`. In Chrome's extensions page, enable Developer mode, choose Load unpacked, and select the generated `build` folder. After future builds, reload the extension and open a fresh tab.

## Personalization

The name and extension title are defined in `src/static/personalBranding.ts`. Extension metadata is in `public/manifest.json`. The About panel links to https://github.com/padmanabhansb08, https://www.linkedin.com/in/padmanabhan-suresh-babu/.

Existing storage keys are retained for compatibility with saved settings, notes, spaces, and backups. Optional Google account features still use the existing OAuth configuration; this has not been replaced with a personal Google client.

[Privacy policy](privacy.html) · [Source notices](SOURCE_NOTICES.md) · [GPL v3 license](LICENSE)

