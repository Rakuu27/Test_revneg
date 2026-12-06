# Reze — Violet Afterglow (Discord Android / Revenge)

A Vendetta/Bunny `spec: 2` JSON theme for the Legacy Themes importer in Revenge Classic.

## Target build

- Revenge: `0980cfc-main`
- Discord Android: `356.11 (356011)`
- Target base: Dark / Ash (first color in two-value theme palettes)

## Install

In Discord, open **Settings → Revenge → Themes**.

1. Open the Legacy Themes importer (install/manage it from **Manage theme plugins** if needed).
2. Add this raw theme URL:
   `https://raw.githubusercontent.com/Rakuu27/Test_revneg/main/reze.json`
3. Select **Reze — Violet Afterglow** in the Colors picker.
4. Set the background option to **From theme**, then reload Discord.

If an older Reze entry is already installed, remove it first. This is a new repository and therefore a new raw URL, which avoids reusing the previous theme URL's cache entry.

## Themes+ support

This theme includes the Themes+ version 0 extension for recolored icons, custom icon overlays, and a violet message mention line. Install the Themes+ plugin separately from its official link: https://revenge.nexpid.xyz/themes-plus/ . The extension does not add text shadows or character glow; it recolors icon layers and other supported hard-coded UI assets.

## Palette coverage

The JSON preserves the original Reze background URL and includes older semantic aliases plus newer Discord Android token families: text and icon roles, interactive text/icon roles, channel labels, mobile controls, cards, reactions, embeds, borders, and raw palette values.

The first palette value targets Dark/Ash; the second value is a lighter fallback. Message-body text remains near-white for readability, while headings, channel labels, interactive controls, links, and icons receive violet, lavender, and pink accents.

## Limitations and verification

This is a color/background theme, not a UI plugin. It cannot create animated text glow, pulsing text, or tap-spark effects. Those require separate UI patching.

The JSON has been structurally validated, but it has not been live-tested on a device running Discord 356.11. Discord/Revenge ignore unknown tokens, so on-device verification is still necessary. A screenshot after installation is the final test for which specific UI surfaces are recolored.
