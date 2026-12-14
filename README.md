# Pixel_City — Midnight Circuit

A phone-first Minecraft-inspired city theme for the current Revenge UI.

## Install directly as a theme (recommended)

In Discord, open **Settings → Revenge → Themes** and tap **+**. In the **Install a theme** dialog, paste this complete URL:

`https://raw.githubusercontent.com/Rakuu27/Test_revneg/main/Pixel_City.json`

This is a valid legacy/Vendetta theme JSON with `spec: 2`. Do not paste the repository's old `index.json` URL.

## Optional: install through the Plugins screen

In **Settings → Revenge → Plugins**, tap **+**. In the **Install a plugin** dialog, paste this base folder URL, including the final slash:

`https://raw.githubusercontent.com/Rakuu27/Test_revneg/main/Pixel_City-Installer/`

The current plugin loader appends `manifest.json` to the base URL, then fetches the `index.js` specified in that manifest. The installer plugin then installs the theme JSON above. The plugin URL is a folder URL, not a manifest URL and not an `index.json` repository.

## Included

- **Midnight Circuit**: midnight navy backgrounds, ice-blue text, cyan links and interactive accents.
- **Phone background**: 128 × 284 portrait pixel-art GIF, 30 frames at 90 ms (2.7-second loop), 5,779 bytes.
- **Android chat background**: set by the theme JSON using the raw GIF URL.

## Compatibility notes

This repository now targets the direct legacy/Vendetta-compatible installer shown in the current Revenge UI. It does not use the newer native Revenge Themes API plugin repository index.

This install path supports theme colors and a background image. It does not register a native Revenge API font pack, and the public theme JSON format does not provide text-shadow/glow controls. GIF playback should be checked on the device, since the Android background uses the native image loader.

## Source files

- `Pixel_City.json` — theme JSON, spec 2.
- `Pixel_City-Installer/manifest.json` and `index.js` — optional URL installer plugin.
- `pixel-city-phone.gif` — animated portrait wallpaper.
