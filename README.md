# Super NoNo Theme for T3 Code (`t3code-super-nono-theme`)

Comic-Tech **Super NoNo** (赛尔号超能 NoNo) theme for [T3 Code](https://t3.codes), pairing crisp comic ink borders and soft mist-sky blue + warm gold accents with a state-driven animated **CodeNoNo** sidebar companion — engineered with **zero `backdrop-filter: blur()`** for smooth 165Hz desktop rendering.

Also includes **`liquid-glass-perf`**, a 165Hz-friendly zero-blur performance edition of T3 Code's Liquid Glass theme.

---

## Included Themes

| Theme | Files | Highlights |
|---|---|---|
| **`super-nono`** | `themes/super-nono.json`<br>`themes/super-nono.webp` | - **Light & Dark adaptive**: Clean ice-pearl Light mode and deep charcoal-navy Dark mode with unified Mist Sky Blue (`#7ecbf0`) + Warm Gold (`#ffbc32`) palette<br>- **State-driven animated CodeNoNo pet**: Bottom-left 8×9 WebP spritesheet reacting to Idle, Thinking/Working, Approval/Waiting, Error, and Hover states (respects `prefers-reduced-motion` and collapsed sidebar)<br>- **Comic-Tech + Liquid Glass polish**: Crisp `1.5px` ink framing, grouped Pinned thread tray with subtle auto-hiding dividers, full-width Gold→Cyan header energy rail, minimal 3-dot status pips, and 100% opaque overlays/tooltips<br>- **165Hz-safe rendering**: Zero `backdrop-filter: blur`, zero `transition: all`, transform-only tactile button feedback |
| **`liquid-glass-perf`** | `themes/liquid-glass-perf.json` | - Retains Liquid Glass aesthetics & Pinned thread grouping<br>- Removes heavy real-time blur layers and expensive hover/scroll repaints for smooth high-refresh-rate performance |

---

## Installation / 安装方法

Copy the files from `themes/` into your local T3 Code themes directory, then pick **`super-nono`** (or **`liquid-glass-perf`**) in **Settings → Appearance**.

> **Important:** For `super-nono`, copy **both** `super-nono.json` and `super-nono.webp` into the same `themes` folder so T3 Code loads the animated CodeNoNo spritesheet via `var(--theme-background-image)`.

### Windows (PowerShell)
```powershell
Copy-Item .\themes\* "$env:USERPROFILE\.t3\userdata\themes\" -Force
```

### macOS / Linux
```bash
mkdir -p ~/.t3/userdata/themes
cp ./themes/* ~/.t3/userdata/themes/
```

---

## Customizing & Rebuilding

`scripts/build-super-nono-theme.mjs` is the source generator for `themes/super-nono.json`. After tweaking CSS or color tokens inside the script, run:

```bash
node scripts/build-super-nono-theme.mjs
```

It automatically validates balanced braces, CSS size (`< 100,000` chars), zero `backdrop-filter: blur`, and writes the updated `themes/super-nono.json`.

---

## Repository Structure

```text
t3code-super-nono-theme/
├── README.md
├── LICENSE
├── .gitignore
├── themes/
│   ├── super-nono.json          # Super NoNo theme (Dark & Light)
│   ├── super-nono.webp          # CodeNoNo 8×9 animated spritesheet
│   └── liquid-glass-perf.json   # Zero-blur performance edition of Liquid Glass
└── scripts/
    └── build-super-nono-theme.mjs
```

---

## Credits & License

- **Visual inspiration**: Built upon layout & styling ideas from T3 Code's built-in **Sixth Street FM** (comic borders & sharp accents) and **Liquid Glass** (pinned thread grouping & tactile details).
- **Character spritesheet**: `themes/super-nono.webp` is sourced from [codex-pets.net — CodeNoNo](https://codex-pets.net/#/pets/codenono) (inspired by *Seer / 赛尔号* Super NoNo). All character artwork rights belong to their respective creators and rights holders; included here strictly for personal, non-commercial theme use.
- **Theme code & scripts**: Licensed under the [MIT License](./LICENSE).
