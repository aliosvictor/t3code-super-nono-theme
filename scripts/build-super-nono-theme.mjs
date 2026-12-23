import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const themesDir = path.resolve(__dirname, '../themes');

const pinSvgUri = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 17v5'/%3E%3Cpath d='M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z'/%3E%3C/svg%3E")`;

const winkNonoSvgUri = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 230 230'%3E%3Cg opacity='.42' fill='none' stroke='%23fff' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M135 76C128 52 124 26 128 8C142 22 154 46 161 73' stroke-width='5.5'/%3E%3Cpath d='M74 75C50 56 30 34 18 16C44 26 78 44 108 66' stroke-width='5.5'/%3E%3Cpath d='M73 74C69 89 84 102 103 102C117 101 124 89 120 75C115 65 104 61 95 64' stroke-width='5.5'/%3E%3Cpath d='M90 100C78 122 80 156 98 179C120 207 162 213 191 192C217 172 222 132 204 102C188 76 154 67 124 75' stroke-width='6'/%3E%3Cpath d='M89 148L108 138L104 126L122 118' stroke-width='4.2'/%3E%3Cellipse cx='169' cy='128' rx='44' ry='43' transform='rotate(-12 169 128)' stroke-width='5.8'/%3E%3Crect x='150' y='111' width='17' height='31' rx='7' transform='rotate(-10 158 126)' fill='%23fff' stroke='none'/%3E%3Cpath d='M198 115L186 125L199 131' stroke-width='6.8'/%3E%3Cpath d='M108 197C102 208 98 216 105 220C112 222 120 214 124 203' stroke-width='4.8'/%3E%3Cpath d='M167 204C169 213 172 219 177 219C181 218 183 211 182 201' stroke-width='4.8'/%3E%3C/g%3E%3C/svg%3E")`;

const colCursorLight = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cg fill='%23080b12' stroke='%23ffffff' stroke-width='2.2' stroke-linejoin='round' paint-order='stroke'%3E%3Crect x='11' y='4.5' width='2' height='15' rx='1'/%3E%3Cpath d='M8.5 8.5L3.5 12L8.5 15.5V13.2H9.8V10.8H8.5Z'/%3E%3Cpath d='M15.5 8.5L20.5 12L15.5 15.5V13.2H14.2V10.8H15.5Z'/%3E%3C/g%3E%3C/svg%3E")`;
const colCursorDark = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cg fill='%23f5f9ff' stroke='%23080b12' stroke-width='2.2' stroke-linejoin='round' paint-order='stroke'%3E%3Crect x='11' y='4.5' width='2' height='15' rx='1'/%3E%3Cpath d='M8.5 8.5L3.5 12L8.5 15.5V13.2H9.8V10.8H8.5Z'/%3E%3Cpath d='M15.5 8.5L20.5 12L15.5 15.5V13.2H14.2V10.8H15.5Z'/%3E%3C/g%3E%3C/svg%3E")`;

const pinHeader = '[data-testid="sidebar-pinned-header"]';
const pinDivider = '[data-testid="sidebar-pinned-divider"]';
const pinnedItem = `:is(li[data-thread-item][data-sidebar-section="pinned"],${pinHeader}~li:has(>[data-sidebar-row^="group:pinned:"]):not(${pinDivider}~*))`;

const css = `/* Super NoNo Theme for T3 Code — Comic-Tech Core + Liquid Glass Polish (Zero Blur, 165Hz Safe) */
:root{
  --nono-ink:#080b12;
  --nono-cyan:#7ecbf0;
  --nono-gold:#ffbc32;
  --nono-hdr-bg:#eaf2fc;
  --nono-hdr-fg:#080b12;
  --nono-hdr-muted:#4a6080;
  --nono-hdr-sep:#c76e00;
  --nono-hdr-pill:#ffffff;
  --nono-hdr-pill-ring:#9eb4d1;
  --nono-hdr-border:inset 0 -1px #c3d4ea;
  --nono-hdr-rail:linear-gradient(90deg,#e08200 0%,#ffad24 24%,#d6eefb 36%,#3aa2d8 48%,rgba(58,162,216,.2) 78%,transparent 100%);
  --nono-h-line:linear-gradient(90deg,#e08200 0%,#ffad24 26%,#3aa2d8 48%,rgba(58,162,216,.28) 84%,transparent 100%);
  --nono-pips:radial-gradient(circle at 4px 3.5px,#e08200 0 3px,transparent 3.4px),radial-gradient(circle at 16px 3.5px,#3aa2d8 0 3px,transparent 3.4px),radial-gradient(circle at 28px 3.5px,rgba(58,162,216,.55) 0 3px,transparent 3.4px);
  --nono-hi:rgba(255,255,255,.92);
  --nono-sh:#9ec2e6;
  --nono-focus-sh:#9ec2e6;
  --nono-edge:0 0 0 1.5px var(--nono-ink),0 3px var(--nono-sh);
  --nono-inline:#003d66;
  --nono-inline-bg:#def0fb;
  --nono-inline-bd:rgba(0,61,102,.16);
  --nono-strong:#8a4900;
  --nono-bar:#dfe9f7;
  --nono-rest-ring:#78b7d5;
  --nono-pin-bg:#dceafb;
  --nono-pin-hover:#eaf4ff;
  --nono-pin-sep:rgba(16,42,76,.16);
  --nono-pin-icon:#c76e00;
  --nono-pin-label:#884900;
  --nono-working:#9c5200;
  --nono-ts:#243a59;
  --nono-sb-hover:#080b124d;
  --nono-sprite:var(--theme-background-image);
}
:root.dark{
  --nono-hdr-bg:#080b12;
  --nono-hdr-fg:#f4f9ff;
  --nono-hdr-muted:#b7c6de;
  --nono-hdr-sep:#ffbc32;
  --nono-hdr-pill:#1f2736;
  --nono-hdr-pill-ring:#3b4b68;
  --nono-hdr-border:none;
  --nono-hdr-rail:linear-gradient(90deg,#ffbc32 0%,#ffd56b 24%,#eef9ff 34%,#7ecbf0 46%,rgba(126,203,240,.22) 78%,transparent 100%);
  --nono-h-line:linear-gradient(90deg,#ffbc32 0%,#ffd56b 26%,#7ecbf0 48%,rgba(126,203,240,.32) 84%,transparent 100%);
  --nono-pips:radial-gradient(circle at 4px 3.5px,#ffbc32 0 3px,transparent 3.4px),radial-gradient(circle at 16px 3.5px,#7ecbf0 0 3px,transparent 3.4px),radial-gradient(circle at 28px 3.5px,rgba(126,203,240,.55) 0 3px,transparent 3.4px);
  --nono-hi:rgba(255,255,255,.16);
  --nono-sh:#070a10;
  --nono-focus-sh:#0a2a3f;
  --nono-edge:inset 0 0 0 1px #2b3e5c,0 0 0 1.5px var(--nono-ink),0 3px var(--nono-sh);
  --nono-inline:#9cdcf7;
  --nono-inline-bg:#153149;
  --nono-inline-bd:rgba(126,203,240,.22);
  --nono-strong:#ffd875;
  --nono-bar:#1a2232;
  --nono-rest-ring:#2b6e94;
  --nono-pin-bg:#1b2639;
  --nono-pin-hover:#263550;
  --nono-pin-sep:rgba(168,204,245,.16);
  --nono-pin-icon:#ffbc32;
  --nono-pin-label:#ffca54;
  --nono-working:#ffd166;
  --nono-ts:#d3e2f7;
  --nono-sb-hover:#ffffff52;
}

@keyframes nono-idle{0%,68%{background-position-x:0px;animation-timing-function:steps(6,end)}100%{background-position-x:-360px}}
@keyframes nono-f6{from{background-position-x:0px}to{background-position-x:-360px}}
@keyframes nono-f4{from{background-position-x:0px}to{background-position-x:-240px}}
@keyframes nono-f8{from{background-position-x:0px}to{background-position-x:-480px}}

/* Text selection & citation highlights */
::selection{background:#7ecbf04d}
.dark ::selection{background:#7ecbf04d}
[data-citation-highlighted]::highlight(t3-assistant-citation),[data-citation-highlighted] ::highlight(t3-assistant-citation){background-color:color-mix(in oklab,var(--app-theme-accent) calc(var(--assistant-citation-highlight-opacity,.22) * 100%),transparent)}
body[data-citation-comment-highlights] ::highlight(t3-assistant-citation-comment){background-color:color-mix(in oklab,var(--app-theme-accent) 34%,transparent)}

@media (forced-colors:none){
  /* Smooth solid sidebar with comic ink divider (no halftone dots) */
  [data-app-sidebar] [data-slot="sidebar-inner"]{
    background:var(--app-theme-sidebar);
    box-shadow:inset -1.5px 0 var(--nono-ink);
    backdrop-filter:none!important;
    -webkit-backdrop-filter:none!important;
  }

  /* Squircle project monograms with inner comic outline (never clipped by overflow:hidden) */
  [data-slot="project-monogram"]{
    position:relative;
    border-radius:38%!important;
    overflow:hidden;
    box-shadow:none!important;
  }
  [data-slot="project-monogram"]::after{
    content:"";
    position:absolute;
    inset:0;
    border-radius:inherit;
    pointer-events:none;
    box-shadow:inset 0 0 0 1.25px var(--nono-ink);
  }
  [data-slot="project-monogram"] svg{border-radius:38%!important}

  /* Sidebar thread rows: Sixth Street FM comic cards */
  [data-thread-item] [data-sidebar-row]{border-radius:16px 11px}
  [data-thread-item] [data-testid="sidebar-row-card"]{--sidebar-row-content-inset:.875rem}
  [data-thread-item] [data-testid="sidebar-row-card"]:not([aria-current]){
    box-shadow:inset 0 0 0 1.5px var(--nono-ink),inset 0 0 0 2.5px var(--app-theme-sidebar-border);
  }
  [data-thread-item] [data-testid="sidebar-row-card"]:not([aria-current]) span.text-sm[dir]{
    color:var(--app-theme-sidebar-foreground)!important;
    font-weight:600;
  }
  [data-thread-item] [data-testid="sidebar-row-card"]:not([aria-current]) .text-secondary-label{
    font-weight:500;
  }
  [data-thread-item] [data-testid="sidebar-row-card"]:not([aria-current]) .tabular-nums.text-secondary-label{
    color:var(--nono-ts);
    font-weight:550;
  }
  [data-thread-item] [data-testid="sidebar-row-card"]:not([aria-current]) .text-info-foreground{
    color:var(--nono-working)!important;
    font-weight:650;
  }
  [data-thread-item] [data-testid="sidebar-row-card"]:not([aria-current]) .text-warning-foreground{
    color:#c2410c!important;
    font-weight:650;
  }
  .dark [data-thread-item] [data-testid="sidebar-row-card"]:not([aria-current]) .text-warning-foreground{
    color:#ff944d!important;
  }
  [data-thread-item] [data-testid="sidebar-row-card"]:not([aria-current]):hover{
    box-shadow:inset 0 0 0 1.5px var(--nono-ink),inset 0 0 0 2.5px var(--nono-rest-ring);
  }
  [data-thread-item]{
    border-radius:16px 11px / 18px 13px;
    background-color:var(--app-theme-sidebar-control-surface);
    background-clip:content-box;
  }
  [data-thread-item] [aria-current]:not([aria-current="false"]){
    --contrast-foreground:var(--nono-ink);
    --contrast-sidebar-foreground:var(--nono-ink);
    --contrast-sidebar-muted-foreground:#0b2d40;
    --contrast-secondary-label:#0b2d40;
    --contrast-muted-foreground:#0b2d40;
    --sidebar-row-active:var(--nono-cyan);
    color:var(--nono-ink);
    background:${winkNonoSvgUri} right 36px bottom -9px / 64px 64px no-repeat,linear-gradient(115deg,#a2dff8 0%,#6ec0e8 100%);
    box-shadow:inset 0 0 0 1.5px var(--nono-cyan),inset 0 0 0 3px var(--nono-ink);
  }
  [data-thread-item] [aria-current]:not([aria-current="false"]) .tabular-nums.text-secondary-label{
    font-weight:600;
  }
  [data-thread-item] [aria-current]:not([aria-current="false"]) :is(.text-info-foreground,.text-success-foreground,[class*="text-emerald-"],.text-warning-foreground,[class*="text-indigo-"],.text-error,.text-error-foreground,[class*="text-red-"],.text-guest-foreground){
    background:var(--nono-ink);
    padding:1px 6px;
    border-radius:999px;
    font-weight:700;
    line-height:1.25;
  }
  [data-thread-item] [aria-current]:not([aria-current="false"]) .text-info-foreground{color:#ffcf56!important}
  [data-thread-item] [aria-current]:not([aria-current="false"]) :is(.text-success-foreground,[class*="text-emerald-"]){color:#4ade80!important}
  [data-thread-item] [aria-current]:not([aria-current="false"]) .text-warning-foreground{color:#ff9f5a!important}
  [data-thread-item] [aria-current]:not([aria-current="false"]) [class*="text-indigo-"]{color:#a5b4fc!important}
  [data-thread-item] [aria-current]:not([aria-current="false"]) :is(.text-error,.text-error-foreground,[class*="text-red-"]){color:#ff7b8a!important}
  [data-thread-item] [aria-current]:not([aria-current="false"]) .text-guest-foreground{color:#d8b4fe!important}
  [data-thread-item] [aria-current="page"] span[dir]{
    color:var(--nono-ink);
    font-weight:850;
    letter-spacing:-.018em;
  }
  [data-thread-item] [data-sidebar-row]:focus-visible{
    outline:2px solid var(--nono-gold);
    outline-offset:-2px;
  }

  /* Pinned threads: Comic-tech grouped tray (adapted from Liquid Glass grouping logic) */
  ${pinnedItem}{
    padding:var(--pin-pt,2px) 4px var(--pin-pb,2px)!important;
    padding-inline-start:var(--pin-ps,4px)!important;
    border:solid var(--nono-ink)!important;
    border-width:var(--pin-bt,0px) 1.5px var(--pin-bb,0px)!important;
    border-radius:var(--pin-r1,0px) var(--pin-r1,0px) var(--pin-r2,0px) var(--pin-r2,0px)!important;
    background:var(--nono-pin-bg)!important;
    background-clip:padding-box!important;
    box-shadow:var(--pin-sh1,0 0 #0000),var(--pin-sh2,0 0 #0000)!important;
  }
  ${pinnedItem}:not(:has(+[data-testid="sidebar-pinned-divider"])){
    --pin-pb:3px;
    margin-bottom:-1px!important;
  }
  [data-testid="sidebar-pinned-header"]~:is([data-thread-item],li:has(>[data-sidebar-row^="group:"])) + :is([data-thread-item],li:has(>[data-sidebar-row^="group:"])):not([data-testid="sidebar-pinned-divider"]~*){
    position:relative;
  }
  [data-testid="sidebar-pinned-header"]~:is([data-thread-item],li:has(>[data-sidebar-row^="group:"])) + :is([data-thread-item],li:has(>[data-sidebar-row^="group:"])):not([data-testid="sidebar-pinned-divider"]~*)::before{
    content:"";
    position:absolute;
    inset-inline:12px;
    top:0;
    height:1px;
    background:var(--nono-pin-sep);
    pointer-events:none;
  }
  [data-testid="sidebar-pinned-header"]~:is([data-thread-item],li:has(>[data-sidebar-row^="group:"])):is(:hover,:has([aria-current]:not([aria-current="false"]))) + :is([data-thread-item],li:has(>[data-sidebar-row^="group:"])):not([data-testid="sidebar-pinned-divider"]~*)::before,
  [data-testid="sidebar-pinned-header"]~:is([data-thread-item],li:has(>[data-sidebar-row^="group:"])) + :is([data-thread-item],li:has(>[data-sidebar-row^="group:"])):not([data-testid="sidebar-pinned-divider"]~*):is(:hover,:has([aria-current]:not([aria-current="false"])))::before{
    opacity:0;
  }
  ${pinnedItem} [data-sidebar-row]{
    border-radius:11px!important;
  }
  ${pinnedItem} [data-testid="sidebar-row-card"]:not([aria-current]){
    background:transparent;
    box-shadow:none;
  }
  ${pinnedItem} [data-testid="sidebar-row-card"]:not([aria-current]):hover{
    background:var(--nono-pin-hover)!important;
    box-shadow:inset 0 0 0 1.5px var(--nono-rest-ring),inset 0 1px 0 var(--nono-hi)!important;
  }
  [data-testid="sidebar-pinned-header"]+:is([data-thread-item],li:has(>[data-sidebar-row^="group:"])){
    --pin-pt:4px;
    --pin-bt:1.5px;
    --pin-r1:16px;
    --pin-sh1:inset 0 1px 0 var(--nono-hi);
  }
  [data-testid="sidebar-pinned-header"]+:is([data-thread-item],li:has(>[data-sidebar-row^="group:"])) [data-sidebar-row]{
    scroll-margin-top:29px;
  }
  :is([data-thread-item],li:has(>[data-sidebar-row^="group:"])):has(+[data-testid="sidebar-pinned-divider"]){
    --pin-pb:4px;
    --pin-bb:1.5px;
    --pin-r2:16px;
    --pin-sh2:0 3px var(--nono-sh);
  }
  :is([data-thread-item],li:has(>[data-sidebar-row^="group:"])):has(+[data-testid="sidebar-pinned-divider"]) [data-sidebar-row]{
    scroll-margin-bottom:5px;
  }
  [data-testid="sidebar-pinned-header"]:has(+[data-thread-item],+li>[data-sidebar-row^="group:"]){
    height:24px!important;
    margin-bottom:0;
    display:flex!important;
    align-items:center;
    gap:5px;
    padding:2px calc(var(--sidebar-row-content-inset,.625rem) + 2px) 0;
  }
  [data-testid="sidebar-pinned-header"]:has(+[data-thread-item],+li>[data-sidebar-row^="group:"])::before{
    content:"";
    flex:none;
    width:11px;
    height:11px;
    background:var(--nono-pin-icon);
    -webkit-mask:${pinSvgUri} center/contain no-repeat;
    mask:${pinSvgUri} center/contain no-repeat;
  }
  [data-testid="sidebar-pinned-header"]:has(+[data-thread-item],+li>[data-sidebar-row^="group:"])::after{
    content:"Pinned";
    font-size:11px;
    line-height:1;
    font-weight:850;
    font-style:italic;
    letter-spacing:.02em;
    color:var(--nono-pin-label);
  }
  ${pinHeader}:has(>.sidebar-drag-boundary-label)::before,${pinHeader}:has(>.sidebar-drag-boundary-label)::after{
    display:none;
  }
  :is([data-thread-item],li:has(>[data-sidebar-row^="group:"]))+[data-testid="sidebar-pinned-divider"]{
    height:18px!important;
    margin-bottom:0;
  }
  [data-testid="sidebar-pinned-header"]~[data-thread-item]:has(>[data-testid="sidebar-row-outline"]):not([data-testid="sidebar-pinned-divider"]~*){
    --pin-ps:1.5rem;
  }
  [data-testid="sidebar-pinned-header"]~[data-thread-item]:has(>[data-testid="sidebar-row-outline"]):not([data-testid="sidebar-pinned-divider"]~*)>span[aria-hidden]{
    inset-inline-start:1rem!important;
  }
  [data-testid="sidebar-pinned-divider"]+[data-testid="sidebar-project-folder"]{margin-top:0}

  /* Bottom-left CodeNoNo animated sprite (centered icon-only, 1536x1872 8x9 sheet, state-driven) */
  @media (min-width:900px) and (min-height:620px){
    [data-app-sidebar] [data-slot="sidebar-footer"]::before{
      content:"";
      display:block;
      flex:none;
      align-self:center;
      pointer-events:none;
      width:60px;
      height:65px;
      margin:4px auto 4px;
      contain:strict;
      overflow:hidden;
      background-image:var(--nono-sprite);
      background-repeat:no-repeat;
      background-size:480px 585px;
      background-position-x:0px;
      background-position-y:calc(var(--nono-row,0) * -65px);
      --nono-row:0;
      animation:nono-idle 5.6s linear infinite;
    }
    /* Thinking / Working -> Row 7 (running: calm blink & loading-ring eye) */
    :where([data-slot="sidebar-wrapper"]:has([data-chat-composer-form] button[type="button"].bg-destructive\\/90)) [data-app-sidebar] [data-slot="sidebar-footer"]::before,
    [data-app-sidebar]:where(:has([data-testid="sidebar-working-header"])) [data-slot="sidebar-footer"]::before{
      --nono-row:7;
      animation:nono-f6 2.6s steps(6,end) infinite;
    }
    /* Waiting / Approval banner -> Row 6 (waiting: slow head-tilt thinking) */
    :where([data-slot="sidebar-wrapper"]:has([data-composer-banner-surface="attached"])) [data-app-sidebar] [data-slot="sidebar-footer"]::before{
      --nono-row:6;
      animation:nono-f6 3.2s steps(6,end) infinite;
    }
    /* Error banner -> Row 5 (failed: dizzy/sad eyes) */
    :where([data-slot="sidebar-wrapper"]:has([data-composer-banner-surface="attached"][data-variant="error"])) [data-app-sidebar] [data-slot="sidebar-footer"]::before{
      --nono-row:5;
      animation:nono-f8 3.2s steps(8,end) infinite;
    }
    /* Hover -> Row 3 (gentle waving light-wings) */
    [data-app-sidebar] [data-slot="sidebar-footer"]:hover::before{
      --nono-row:3;
      animation:nono-f4 1.1s steps(4,end) infinite;
    }
    :is([data-state="collapsed"],[data-sidebar-state="collapsed"]) [data-slot="sidebar-footer"]::before{
      display:none!important;
      height:0!important;
      margin:0!important;
      animation:none!important;
    }
  }

  /* Chat header: adaptive light/dark cockpit bar + full-width S1 Gold->Pearl->Cyan fading energy rail */
  html[data-theme-id] [data-chat-header]{
    --contrast-foreground:var(--nono-hdr-fg);
    --contrast-muted-foreground:var(--nono-hdr-muted);
    --contrast-icon-muted:var(--nono-hdr-sep);
    background:var(--nono-hdr-rail) left bottom / 100% 2.5px no-repeat,var(--nono-hdr-bg);
    box-shadow:var(--nono-hdr-border);
    backdrop-filter:none!important;
    -webkit-backdrop-filter:none!important;
  }
  [data-chat-header] [data-slot="workspace-breadcrumb-text"]{
    color:var(--nono-hdr-fg);
    font-weight:850;
    letter-spacing:-.02em;
  }
  [data-chat-header] nav ol>li:first-child:not([aria-current]){
    border-radius:99px;
    background:var(--nono-hdr-pill);
    box-shadow:inset 0 1px 0 var(--nono-hi),0 0 0 1.5px var(--nono-hdr-pill-ring);
    padding:.35rem .7rem;
  }
  [data-chat-header] nav li[aria-hidden] [data-slot]{color:var(--nono-hdr-sep)}
  [data-chat-header] [aria-current] [data-slot="workspace-breadcrumb-text"]{
    font-size:1.075em;
    font-style:italic;
    padding-inline-end:.22em;
  }
  [data-chat-header] [data-panel-layout-controls]{
    border-radius:99px;
    background:var(--nono-hdr-pill);
    max-height:2rem;
    padding-inline:2px;
    box-shadow:inset 0 1px 0 var(--nono-hi),0 0 0 1.5px var(--nono-hdr-pill-ring);
  }
  [data-panel-layout-controls] [aria-pressed="true"]:not(:disabled),[data-workspace-titlebar-controls] [aria-pressed="true"]:not(:disabled){
    background-color:var(--nono-cyan)!important;
    color:var(--nono-ink)!important;
    border-radius:50%;
    box-shadow:0 0 0 1.5px var(--nono-ink);
  }

  /* Thread details card: comic card + 1px top highlight + T4 minimal NoNo status pips, 0 blur */
  [data-thread-details-card]{
    border-radius:20px;
    background-color:var(--app-theme-surface-overlay)!important;
    background-image:var(--nono-pips)!important;
    background-position:right 16px top 6px!important;
    background-size:34px 7px!important;
    background-repeat:no-repeat!important;
    box-shadow:inset 0 1px 0 var(--nono-hi),var(--nono-edge);
    backdrop-filter:none!important;
    -webkit-backdrop-filter:none!important;
  }

  /* User message bubbles: Light keeps ice-blue pearl (#ddf2ff), Dark uses D4 calm slate (#283244) */
  [data-user-message-bubble]{
    --contrast-message-foreground:#081628;
    border:0!important;
    border-radius:23px 8px 23px 23px;
    box-shadow:inset 0 0 0 1.5px var(--nono-ink),0 2px var(--nono-sh);
    font-weight:560;
    backdrop-filter:none!important;
    -webkit-backdrop-filter:none!important;
  }
  .dark [data-user-message-bubble]{
    --contrast-message-foreground:#edf4ff;
    box-shadow:inset 0 0 0 1px #4c5f80,0 0 0 1.5px var(--nono-ink),0 2px var(--nono-sh);
  }
  :root:not(.dark) [data-user-message-bubble][class~="bg-message"]{
    --contrast-foreground:#080b12;
    --contrast-muted-foreground:#354b69;
    --contrast-secondary-label:#354b69;
    --contrast-icon-muted:#354b69;
  }
  .dark [data-user-message-bubble][class~="bg-message"]{
    --contrast-foreground:#edf4ff;
    --contrast-muted-foreground:#b7c9e3;
    --contrast-secondary-label:#b7c9e3;
    --contrast-icon-muted:#b7c9e3;
  }
  [data-user-message-bubble]:not([class~="bg-message"],[class~="bg-guest-surface"]){
    background:none!important;
    border:0!important;
    box-shadow:none!important;
  }
  :root:not(.dark) [data-user-message-bubble][class~="bg-message"] [data-markdown-copy][data-thread-find-ignore="true"]{
    background-color:rgba(10,60,107,.11)!important;
    color:#354b69!important;
    box-shadow:inset 3px 0 0 #0088cc,inset 0 0 0 1px rgba(10,60,107,.22);
  }
  :root:not(.dark) [data-user-message-bubble][class~="bg-message"] [data-markdown-copy][data-thread-find-ignore="true"]:hover{
    background-color:rgba(10,60,107,.16)!important;
  }
  :root:not(.dark) [data-user-message-bubble][class~="bg-message"] [data-markdown-copy][data-thread-find-ignore="true"] mark{
    background-color:#ffe599!important;
    color:#080b12!important;
    border-radius:4px;
    padding:0 3px;
  }
  .dark [data-user-message-bubble][class~="bg-message"] [data-markdown-copy][data-thread-find-ignore="true"]{
    background-color:rgba(255,255,255,.07)!important;
    color:#c8d8ee!important;
    box-shadow:inset 3px 0 0 #7ecbf0,inset 0 0 0 1px rgba(126,203,240,.2);
  }
  .dark [data-user-message-bubble][class~="bg-message"] [data-markdown-copy][data-thread-find-ignore="true"]:hover{
    background-color:rgba(255,255,255,.11)!important;
  }
  .dark [data-user-message-bubble][class~="bg-message"] [data-markdown-copy][data-thread-find-ignore="true"] mark{
    background-color:rgba(255,188,50,.28)!important;
    color:#ffe7a8!important;
    border-radius:4px;
    padding:0 3px;
  }
  :root:not(.dark) [data-user-message-bubble] :not(pre)>code{
    color:#003d66!important;
    background:#def0fb!important;
    border:1px solid rgba(0,61,102,.16);
    border-radius:5px;
    padding:.08rem .35rem;
    font-weight:550;
  }
  .dark [data-user-message-bubble] :not(pre)>code{
    color:#9cdcf7!important;
    background:#1a2230!important;
    border:1px solid rgba(126,203,240,.22);
    border-radius:5px;
    padding:.08rem .35rem;
    font-weight:550;
  }
  :root:not(.dark) [data-user-message-bubble] a[href]{
    color:#00669d!important;
    text-decoration:underline;
    text-underline-offset:.16em;
  }
  .dark [data-user-message-bubble] a[href]{
    color:#7ecbf0!important;
    text-decoration:underline;
    text-underline-offset:.16em;
  }
  [data-user-message-bubble] .chat-markdown-codeblock{
    border-radius:12px;
    box-shadow:0 0 0 1.5px var(--nono-ink);
  }

  /* Assistant markdown */
  .chat-markdown{line-height:1.6}
  :root:not(.dark) [data-message-role="assistant"] .chat-markdown{color:var(--app-theme-text)!important}
  [data-message-role="assistant"] .chat-markdown :is(h1,h2,h3){
    width:fit-content;
    max-width:100%;
    font-weight:820;
    font-style:normal;
    letter-spacing:-.015em;
    color:var(--app-theme-text);
    padding-bottom:4px;
    background:var(--nono-h-line) left bottom / 100% 2.5px no-repeat;
  }
  [data-message-role="assistant"] .chat-markdown :is(strong,b){
    color:var(--nono-strong);
    font-weight:720;
  }
  [data-message-role="assistant"] .chat-markdown :is(h1,h2,h3,h4,a) :is(strong,b){
    color:inherit;
  }
  [data-message-role="assistant"] .chat-markdown a[href]{
    color:var(--app-theme-focus);
    text-decoration:underline;
    text-underline-offset:.18em;
  }
  [data-message-role="assistant"] .chat-markdown li::marker{
    color:var(--app-theme-focus);
    font-weight:800;
  }
  [data-message-role="assistant"] .chat-markdown :not(pre)>code{
    color:var(--nono-inline)!important;
    background:var(--nono-inline-bg)!important;
    border:1px solid var(--nono-inline-bd);
    border-radius:5px;
    font-weight:550;
  }

  /* Code blocks: crisp 0px hard shadow + T4 3-dot pips on left of header (zero label overlap), zero blur */
  html[data-theme-id] .chat-markdown .chat-markdown-codeblock{
    border-radius:17px;
    box-shadow:var(--nono-edge);
    backdrop-filter:none!important;
    -webkit-backdrop-filter:none!important;
  }
  html[data-theme-id] .chat-markdown .chat-markdown-codeblock-header{
    padding-bottom:3px;
    background:var(--nono-bar);
    color:var(--app-theme-code-foreground);
    box-shadow:inset 0 -1.5px var(--nono-ink);
  }
  html[data-theme-id] .chat-markdown .chat-markdown-codeblock-header>:first-child{
    display:inline-flex;
    align-items:center;
  }
  html[data-theme-id] .chat-markdown .chat-markdown-codeblock-header>:first-child::before{
    content:"";
    flex:none;
    width:34px;
    height:7px;
    margin-inline-end:4px;
    background:var(--nono-pips) left center / 34px 7px no-repeat;
  }

  /* Composer: zero blur + C2 clean resting/focused borders (no black-blue-black sandwich) + T4 status pips */
  [data-slot="composer-shell"]::before,[data-slot="composer-host"]::before{
    backdrop-filter:none!important;
    -webkit-backdrop-filter:none!important;
    background-color:var(--app-theme-surface-raised)!important;
    border-radius:23px!important;
  }
  [data-chat-composer-main-surface]{
    border-radius:23px;
    background-color:var(--app-theme-surface-raised);
    box-shadow:inset 0 1px 0 var(--nono-hi),0 0 0 1.5px var(--nono-ink),0 3px var(--nono-sh);
    backdrop-filter:none!important;
    -webkit-backdrop-filter:none!important;
  }
  [data-chat-composer-main-surface]:focus-within{
    box-shadow:inset 0 1px 0 var(--nono-hi),0 0 0 2px var(--app-theme-focus),0 3px var(--nono-focus-sh);
  }
  [data-chat-composer-surface]{
    border-radius:inherit;
    background-image:var(--nono-pips);
    background-position:right 20px top 7px;
    background-size:34px 7px;
    background-repeat:no-repeat;
  }

  /* Attached composer banners (approval/question/warning/error): single crisp comic drawer */
  [data-slot="composer-host"]:has([data-composer-banner-surface="attached"]){
    box-shadow:none!important;
  }
  [data-composer-banner-surface="attached"]::before{
    backdrop-filter:none!important;
    -webkit-backdrop-filter:none!important;
    background-color:var(--app-theme-surface)!important;
    border:1.5px solid var(--nono-ink)!important;
    border-bottom:0!important;
    border-radius:18px 18px 0 0!important;
  }
  [data-composer-banner-surface="attached"]:is([data-variant="warning"],[data-variant="error"])::before{
    border-color:var(--chat-composer-attached-outline,var(--nono-ink))!important;
  }
  [data-slot="composer-banner-attachment"]+[data-slot="composer-banner-attachment"] [data-composer-banner-surface="attached"]::before{
    border-radius:0!important;
  }

  /* Composer controls, Send (enabled/disabled) & Stop (destructive) + 165Hz transform-only motion */
  [data-chat-composer-footer-controls] button[aria-haspopup]:not(:disabled){
    border-radius:99px;
    font-weight:730;
    box-shadow:inset 0 1px 0 var(--nono-hi),inset 0 0 0 1px var(--app-theme-input);
  }
  :is([data-chat-header] [data-slot="button"],[data-chat-composer-form] [data-slot="button"]:not([type="submit"]),[data-workspace-titlebar-controls] [data-slot="toggle"]){
    transition:transform 70ms cubic-bezier(.2,.8,.2,1);
  }
  :is([data-chat-header] [data-slot="button"],[data-chat-composer-form] [data-slot="button"]:not([type="submit"]),[data-workspace-titlebar-controls] [data-slot="toggle"]):not(:disabled):active{
    transform:scale(.95);
  }
  [data-chat-composer-form] button[type="submit"]{
    background-color:var(--nono-cyan)!important;
    color:var(--nono-ink)!important;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.65),0 0 0 1.5px var(--nono-ink),0 1.5px var(--nono-ink);
    transition:transform 120ms cubic-bezier(.2,.8,.2,1);
  }
  [data-chat-composer-form] button[type="submit"]:not(:disabled):hover{transform:scale(1.04)}
  [data-chat-composer-form] button[type="submit"]:not(:disabled):active{transform:scale(.96)}
  [data-chat-composer-form] button[type="submit"]:disabled{
    color:var(--nono-ink)!important;
    background-color:#8e98a8!important;
    box-shadow:0 0 0 1.5px var(--nono-ink),0 1.5px var(--nono-ink);
    transform:none!important;
  }
  [data-chat-composer-form] button[type="submit"]:focus-visible{
    outline:2px solid var(--app-theme-focus);
    outline-offset:2px;
  }
  [data-chat-composer-form] button[type="submit"] svg.lucide{stroke-width:2.8}
  [data-chat-composer-form] button[type="button"][class*="bg-destructive"]{
    background-color:#c62838!important;
    color:#ffffff!important;
    box-shadow:0 0 0 1.5px var(--nono-ink),0 1.5px var(--nono-ink);
    transition:transform 100ms cubic-bezier(.2,.8,.2,1);
  }
  [data-chat-composer-form] button[type="button"][class*="bg-destructive"]:not(:disabled):hover{transform:scale(1.04)}
  [data-chat-composer-form] button[type="button"][class*="bg-destructive"]:not(:disabled):active{transform:scale(.95)}

  /* Terminal drawer */
  [data-thread-terminal-drawer]{
    border-top:1.5px solid var(--nono-ink);
    backdrop-filter:none!important;
    -webkit-backdrop-filter:none!important;
  }

  /* Vertical panel & sidebar resize handles: high-contrast Light/Dark hover, drag feedback & adaptive col-resize cursor */
  :root:not(.dark) :is(.cursor-col-resize,body[style*="col-resize"],body[style*="col-resize"] *){
    cursor:${colCursorLight} 12 12,col-resize!important;
  }
  :root.dark :is(.cursor-col-resize,body[style*="col-resize"],body[style*="col-resize"] *){
    cursor:${colCursorDark} 12 12,col-resize!important;
  }
  [role="separator"][aria-orientation="vertical"].cursor-col-resize:hover>span[aria-hidden="true"],
  [role="separator"][aria-orientation="vertical"].cursor-col-resize:hover::after,
  [data-slot="sidebar-rail"]:hover::after{
    width:2px!important;
    background-color:var(--app-theme-focus)!important;
  }
  [role="separator"][aria-orientation="vertical"].cursor-col-resize:is(:active,:focus-visible)>span[aria-hidden="true"],
  [role="separator"][aria-orientation="vertical"].cursor-col-resize:is(:active,:focus-visible)::after,
  [data-slot="sidebar-rail"]:is(:active,:focus-visible)::after{
    width:3px!important;
    background-color:var(--nono-hdr-sep)!important;
  }

  /* Switches: crisp comic cyan */
  [data-slot="switch"]{
    border:1.5px solid var(--nono-ink);
  }
  [data-slot="switch"]:is([data-checked],[aria-checked="true"]){
    background:var(--nono-cyan)!important;
  }
  [data-slot="switch"]:focus-visible{
    outline:2px solid var(--app-theme-focus);
    outline-offset:2px;
  }

  /* Overlays: 100% opaque comic surfaces (zero transparency bleed, 0 blur), cyan highlighted items */
  :is([data-slot="menu-popup"],[data-slot="select-popup"],[data-slot="popover-popup"],[data-slot="dialog-popup"],[data-slot="alert-dialog-popup"],[data-slot="command-dialog-popup"],[data-slot="tooltip-popup"],[data-slot="combobox-popup"],.dropdown-glass,.alert-glass){
    background-color:var(--app-theme-surface-overlay)!important;
    border-radius:16px;
    box-shadow:inset 0 1px 0 var(--nono-hi),var(--nono-edge);
    backdrop-filter:none!important;
    -webkit-backdrop-filter:none!important;
  }
  :is([data-slot="menu-item"],[data-slot="select-item"],[data-slot="combobox-item"])[data-highlighted]:not([data-disabled],[data-variant="destructive"],[class*="text-destructive"]){
    border-radius:1.25rem;
    color:var(--nono-ink)!important;
    background-color:var(--nono-cyan)!important;
  }
  :is([data-slot="menu-item"],[data-slot="select-item"],[data-slot="combobox-item"])[data-highlighted]:not([data-disabled],[data-variant="destructive"],[class*="text-destructive"]) :is(svg,span,kbd){
    color:var(--nono-ink)!important;
  }

  /* Settings left navigation rail: crisp ink/snow text + clear active highlight */
  [data-settings-section]{
    color:var(--app-theme-sidebar-foreground)!important;
    font-weight:500;
  }
  [data-settings-section][aria-current="page"]{
    font-weight:750;
    background-color:var(--app-theme-sidebar-row-active)!important;
    box-shadow:inset 0 0 0 1.5px var(--nono-ink);
  }
  .dark [data-settings-section][aria-current="page"]{
    color:#9cdcf7!important;
    box-shadow:inset 0 0 0 1.5px var(--nono-cyan);
  }

  /* Slim pill scrollbars (native + Base UI scroll-area) */
  ::-webkit-scrollbar{width:10px;height:10px}
  ::-webkit-scrollbar-track{background:none}
  ::-webkit-scrollbar-thumb{background:#080b1233;border:2.5px solid #0000;background-clip:padding-box;border-radius:999px}
  .dark ::-webkit-scrollbar-thumb{background-color:#ffffff2e}
  ::-webkit-scrollbar-thumb:hover{background-color:var(--nono-sb-hover);background-clip:padding-box}
  [data-slot="scroll-area-thumb"]{border-radius:999px!important;background:#080b1233!important}
  .dark [data-slot="scroll-area-thumb"]{background:#ffffff36!important}
}

@media (prefers-reduced-motion:reduce){
  [data-app-sidebar] [data-slot="sidebar-footer"]::before{
    animation:none!important;
    background-position-x:0px!important;
  }
  :is([data-chat-header] [data-slot="button"],[data-chat-composer-form] [data-slot="button"],[data-chat-composer-form] button[type="submit"],[data-chat-composer-form] button[type="button"][class*="bg-destructive"],[data-workspace-titlebar-controls] [data-slot="toggle"]){
    transition:none!important;
    transform:none!important;
  }
}
`;

// Minify whitespace lightly while preserving readability & keeping well under 100k chars
let depth = 0, minDepth = 0;
for (const ch of css) {
  if (ch === '{') depth++;
  else if (ch === '}') { depth--; if (depth < minDepth) minDepth = depth; }
}
console.log('CSS length:', css.length, '/ 100000');
console.log('Brace depth:', depth, '| minDepth:', minDepth);
console.log('Has backdrop-filter: blur:', /backdrop-filter\s*:\s*blur/i.test(css));
console.log('Has *:has( :', /\*:has\(/.test(css));
console.log('Has transition: all :', /transition\s*:\s*\.?\d/.test(css));
console.log('Has CJK chars:', /[\u4e00-\u9fff]/.test(css));

if (depth !== 0 || minDepth < 0) throw new Error('Unbalanced CSS braces!');
if (css.length > 99000) throw new Error('CSS exceeds 100,000 char limit!');

const darkColors = {
  canvas: '#161b24',
  chrome: '#10141d',
  toolbar: '#080b12',
  toolbarForeground: '#f4f9ff',
  toolbarBorder: '#05070c',
  toolbarControl: '#1f2736',
  toolbarControlForeground: '#f4f9ff',
  toolbarControlHover: '#2b364a',
  surface: '#1d2534',
  surfaceRaised: '#20293a',
  surfaceOverlay: '#1c2433',
  text: '#dce6f5',
  textMuted: '#a6bad9',
  border: '#334056',
  input: '#42536e',
  focus: '#7ecbf0',
  accent: '#7ecbf0',
  accentForeground: '#080b12',
  secondary: '#242e40',
  secondaryForeground: '#edf4ff',
  muted: '#1d2534',
  mutedForeground: '#a6bad9',
  placeholder: '#879ec0',
  secondaryLabel: '#b6c9e6',
  iconMuted: '#9db4d6',
  error: '#e54858',
  errorForeground: '#ff99a4',
  errorSurface: '#36171d',
  warning: '#ffbc32',
  warningForeground: '#ffd67a',
  warningSurface: '#382b14',
  update: '#7ecbf0',
  updateForeground: '#9cdcf7',
  updateSurface: '#133245',
  accentSurface: '#123647',
  accentSurfaceForeground: '#9cdcf7',
  messageSurface: '#283244',
  messageForeground: '#edf4ff',
  messageAction: '#7ecbf0',
  messageActionForeground: '#080b12',
  messageActionHover: '#9edcf7',
  codeBackground: '#0d1119',
  codeForeground: '#edf4ff',
  searchMatchBackground: '#4a3714',
  searchMatchForeground: '#ffe9b3',
  searchMatchActiveBackground: '#7ecbf0',
  searchMatchActiveForeground: '#080b12',
  sidebar: '#10141d',
  sidebarForeground: '#f5f9ff',
  sidebarMutedForeground: '#adc2e0',
  sidebarControlSurface: '#1d2433',
  sidebarRowHover: '#253045',
  sidebarRowActive: '#163d4d',
  sidebarRowSelected: '#1e334d',
  sidebarBorder: '#334056',
  terminalBackground: '#0d1119',
  terminalForeground: '#edf4ff',
  terminalCursor: '#7ecbf0',
  terminalSelection: '#1d4666',
  terminalScrollbar: '#3c4e6b',
  terminalScrollbarHover: '#5a7399',
};

const lightColors = {
  canvas: '#f2f7fd',
  chrome: '#e3ecf8',
  toolbar: '#eaf2fc',
  toolbarForeground: '#080b12',
  toolbarBorder: '#b8cbe3',
  toolbarControl: '#ffffff',
  toolbarControlForeground: '#080b12',
  toolbarControlHover: '#d7e8fb',
  surface: '#ffffff',
  surfaceRaised: '#ffffff',
  surfaceOverlay: '#ffffff',
  text: '#080b12',
  textMuted: '#3b506e',
  border: '#c4d3e8',
  input: '#96acc9',
  focus: '#007fb8',
  accent: '#007fb8',
  accentForeground: '#ffffff',
  secondary: '#e3ecf8',
  secondaryForeground: '#0b1322',
  muted: '#e8f0fa',
  mutedForeground: '#3b506e',
  placeholder: '#556c8c',
  secondaryLabel: '#334866',
  iconMuted: '#3d5270',
  error: '#c62838',
  errorForeground: '#a61b2a',
  errorSurface: '#fde8ea',
  warning: '#c76e00',
  warningForeground: '#884900',
  warningSurface: '#fff3d6',
  update: '#00669d',
  updateForeground: '#005482',
  updateSurface: '#dcf2ff',
  accentSurface: '#daf2ff',
  accentSurfaceForeground: '#00527a',
  messageSurface: '#ddf2ff',
  messageForeground: '#081628',
  messageAction: '#7ecbf0',
  messageActionForeground: '#080b12',
  messageActionHover: '#6abde6',
  codeBackground: '#fbfdff',
  codeForeground: '#101b2e',
  searchMatchBackground: '#ffe8a3',
  searchMatchForeground: '#3d2500',
  searchMatchActiveBackground: '#7ecbf0',
  searchMatchActiveForeground: '#080b12',
  sidebar: '#e3ecf8',
  sidebarForeground: '#080b12',
  sidebarMutedForeground: '#334866',
  sidebarControlSurface: '#f9fcff',
  sidebarRowHover: '#edf5ff',
  sidebarRowActive: '#d0ebf9',
  sidebarRowSelected: '#d4e9fb',
  sidebarBorder: '#b3c5df',
  terminalBackground: '#fbfdff',
  terminalForeground: '#101b2e',
  terminalCursor: '#007fb8',
  terminalSelection: '#c4e9fc',
  terminalScrollbar: '#a8bdd9',
  terminalScrollbarHover: '#7d99bf',
};

const themeObj = {
  version: 1,
  name: 'super-nono',
  appearance: 'dark',
  colors: darkColors,
  variants: { light: lightColors },
  css,
};

fs.mkdirSync(themesDir, { recursive: true });
const outPath = path.join(themesDir, 'super-nono.json');
fs.writeFileSync(outPath, JSON.stringify(themeObj, null, 2) + '\n', 'utf8');
console.log('Generated:', outPath);
