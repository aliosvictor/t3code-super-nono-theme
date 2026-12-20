# Super NoNo Theme for T3 Code

A Comic-Tech **Super NoNo** theme for [T3 Code](https://t3.codes), pairing crisp comic ink borders, mist-sky blue and warm gold accents, and a state-driven animated **CodeNoNo** sidebar companion — engineered with zero real-time blur for smooth 165Hz desktop rendering.

Also includes **`liquid-glass-perf`**, a zero-blur performance edition of T3 Code's Liquid Glass theme.

---

## Preview

### Dark Mode

![Super NoNo Dark Mode Preview](./assets/preview-dark.gif)

### Light Mode

![Super NoNo Light Mode Preview](./assets/preview-light.gif)

---

## Included Themes

| Theme | Files | Highlights |
|---|---|---|
| **`super-nono`** | `themes/super-nono.json`<br>`themes/super-nono.webp` | - **Adaptive Light & Dark modes**: Clean ice-pearl Light canvas and deep charcoal-navy Dark canvas with unified Mist Sky Blue `#7ecbf0` and Warm Gold `#ffbc32` accents<br>- **State-driven animated CodeNoNo companion**: Bottom-left 8x9 WebP spritesheet reacting to Idle, Working, Waiting, Error, and Hover states, with `prefers-reduced-motion` and collapsed-sidebar support<br>- **Comic-Tech + Liquid Glass polish**: Crisp `1.5px` ink borders, grouped Pinned thread tray with auto-hiding dividers, full-width Gold-to-Blue header energy rail, 3-dot status pips, high-contrast ink status badges, and 100% opaque overlays<br>- **165Hz-safe rendering**: Zero `backdrop-filter: blur`, zero `transition: all`, transform-only tactile button feedback |
| **`liquid-glass-perf`** | `themes/liquid-glass-perf.json` | - Preserves Liquid Glass aesthetics and Pinned thread grouping<br>- Removes heavy real-time blur layers and expensive scroll/hover repaints for smooth high-refresh-rate performance |

---

## Installation

Copy the files from `themes/` into your local T3 Code themes directory, then select **`super-nono`** or **`liquid-glass-perf`** under **Settings → Appearance**.

> **Note:** For `super-nono`, copy both `super-nono.json` and `super-nono.webp` into the same `themes` folder so T3 Code loads the animated CodeNoNo spritesheet via `--theme-background-image`.

### Windows

```powershell
Copy-Item .\themes\* "$env:USERPROFILE\.t3\userdata\themes\" -Force
```

### macOS & Linux

```bash
mkdir -p ~/.t3/userdata/themes
cp ./themes/* ~/.t3/userdata/themes/
```

---

## Customizing & Rebuilding

`scripts/build-super-nono-theme.mjs` generates `themes/super-nono.json`. After editing CSS or color tokens inside the script, run:

```bash
node scripts/build-super-nono-theme.mjs
```

The script validates balanced braces, CSS size under 100,000 characters, and zero `backdrop-filter: blur`, then writes `themes/super-nono.json`.

---

## Repository Structure

```text
t3code-super-nono-theme/
├── README.md
├── LICENSE
├── .gitignore
├── assets/
│   ├── preview-dark.gif         # Dark mode animated preview
│   └── preview-light.gif        # Light mode animated preview
├── themes/
│   ├── super-nono.json          # Super NoNo theme, Dark & Light
│   ├── super-nono.webp          # CodeNoNo 8x9 animated spritesheet
│   └── liquid-glass-perf.json   # Zero-blur performance edition of Liquid Glass
└── scripts/
    └── build-super-nono-theme.mjs
```

---

## Credits & License

- **Design inspiration**: Draws from T3 Code's built-in **Sixth Street FM** comic framing and **Liquid Glass** pinned thread grouping.
- **Character spritesheet**: `themes/super-nono.webp` is sourced from [codex-pets.net — CodeNoNo](https://codex-pets.net/#/pets/codenono), inspired by Seer's Super NoNo. All character artwork rights remain with their respective creators and rights holders; included here strictly for personal, non-commercial use.
- **Theme code & scripts**: Released under the [MIT License](./LICENSE).
