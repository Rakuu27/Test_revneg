# Pixel_City — Midnight Circuit

A bright, phone-first neon voxel city theme for the Revenge Android UI.

## 1. Install the theme

Open **Settings → Revenge → Themes**, tap **+**, and paste the complete URL into **Install a theme**:

`https://raw.githubusercontent.com/Rakuu27/Test_revneg/main/Pixel_City.json`

Select **Pixel_City — Midnight Circuit**. The theme now uses a much brighter cyan/violet palette for headings, channel names, and brand text, with the background at full brightness.

## 2. Install the text glow plugin

Open **Settings → Revenge → Plugins**, tap **+**, and paste this folder URL, including the trailing slash:

`https://raw.githubusercontent.com/Rakuu27/Test_revneg/main/Pixel_City-Installer/`

Enable **Pixel_City Glow**. It adds a restrained cyan text shadow to React Native text and selects the Pixel_City theme. It preserves existing text colors and weights. Some message rows are rendered by Discord's native message renderer and may not receive the effect on every build.

## 3. Install the custom Pixelify Sans font

The theme JSON also embeds a `fonts` map for Pixelify Sans. If your build has **Extract fonts from theme** in the Fonts page, use that.

Otherwise, use the Legacy Themes font importer (available through the Themes plugin manager) and import:

`https://raw.githubusercontent.com/Rakuu27/Test_revneg/main/Pixel_City-Font.json`

Then choose **Pixel_City — Pixelify Sans** in the Fonts picker. Pixelify Sans is by Stefie Justprince and is licensed under the SIL Open Font License 1.1. [Font source and license](https://github.com/google/fonts/tree/main/ofl/pixelifysans).

## Wallpaper details

- REDMAGIC 9S Pro display: **1116 × 2480**, 20:9.
- Master preview: 1116 × 2480.
- Animated wallpaper: **480 × 1067**, 24 frames at 100 ms each (2.4-second loop).
- The animation gently pulses cyan and violet lights; it does not flash or move the whole city.

## Compatibility notes

This repository is intentionally using the legacy/Vendetta-compatible formats confirmed in the current install screen: theme JSON `spec: 2`, plugin manifest plus `index.js`, and font-pack JSON `spec: 1`. It does not use the modern plugin repository `index.json` format.

The text glow plugin can only style React Native text elements. Native-rendered message rows can differ between Discord builds. Username and channel-name colors depend on which Discord semantic color token each component uses, but the theme now sets the primary heading/name tokens to saturated cyan and violet rather than near-white.
