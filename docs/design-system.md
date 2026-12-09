# POCKETROLL 35 — MOBILE DESIGN SYSTEM (Phase 3)

Implementation: `ui/mobile.css` (loaded after the inline base sheet; the inline sheet stays the
structural base on the branch). This document is the written spec the CSS implements and the QA
pass checks against. Tokens live in one `:root` block; nothing else defines a color, size or
radius.

---

## 1. Typography

Two roles, one ladder. Roles are semantic, not stylistic:

| Role | Family | Weight | Use |
|---|---|---|---|
| Engraving | 'PC Cond' (Roboto Condensed subset, OFL, bundled offline) | 700, caps, tracked | brand, headings, buttons, tabs, state chips, plate labels |
| Instrument | 'PC Mono' (IBM Plex Mono subset) | 400, tracked | gauges: frame counter, edge print, finder readouts, codes, meta numerals |
| Prose | device sans (system-ui stack) | 400 | stories, manual body, hints — the only role allowed `--lh` line height |

Scale (the only sizes in the system; `--fs-*` tokens):

| Token | px | Role | Notes |
|---|---|---|---|
| `--fs-micro` | 11 | micro print | absolute floor for any readable text; hints, legal, deck hint |
| `--fs-label` | 12 | labels | chips, buttons, tab labels, plate labels on cream |
| `--fs-meta` | 13 | meta | card meta, input text, mono instrument text on cream |
| `--fs-body` | 15 | body | prose, stories, manual |
| `--fs-head` | 17 | section head | brand mark, section titles |
| `--fs-page` | 20 | page title | sheet/page titles |
| `--fs-display` | 23 | display | hero numerals (roll count LED) |

**Gauge exception (documented law, audit O6):** instrument print may go below the prose floor
*only* where it is a gauge, never prose: plate labels 9–10px, finder corner readouts 9–10px,
filmstrip edge print 9px, landscape counter foot 7px/.08em nowrap. These are dials; they are
exempt from `--fs-micro` and from prose line-height rules, and they must never wrap or be the
only carrier of a fact.

Line height: `--lh:1.75` prose default; `--lh-prose:1.5` for dense blocks; gauges set their own
(1.0–1.2) and never inherit prose leading. Letter spacing: engraving caps `.08–.16em`; instrument
print `.1–.24em`; prose `0`.

Numeric typography: all counters, ISO, frame numbers and codes use the Instrument role with
`font-variant-numeric: tabular-nums` where the font supports it, so readouts don't jitter as
values change.

## 2. Color system

Brand palette (refined from the production six-token set; logo master `assets/brand/
pocketroll-logo-master.png` untouched):

| Token | Hex | Role | Contrast (on named ground) |
|---|---|---|---|
| `--cream` | `#FEF4EB` | page ground — the paper | — |
| `--card` | `#FFFFFF` | clean surfaces: cards, inputs | — |
| `--well` | `#F4E6D6` | inset/pressed/track ground on cream | — |
| `--line` | `#E4D3BE` | hairlines on cream | — |
| `--brown` | `#642608` | brand brown: headings, active engravings on cream | ≥7:1 on cream |
| `--body` | `#3A2412` | body text on cream | ≈12:1 (WCAG AA/AAA) |
| `--sub` | `#6E5642` | secondary text on cream | ≈5.6:1 (AA) |
| `--housing` | `#2A1206` | dark camera bodies: finder housing, plates, strip, sheet-over-cream headers | — |
| `--housing2` | `#3D1D0B` | raised dark surface inside a housing | — |
| `--on-dark` | `#F3E7D6` | print on housing | ≈11:1 |
| `--dim-dark` | `#B49B82` | secondary print on housing | ≈6:1 |
| `--orange` | `#FA7608` | film orange: shutter, primaries, selected, active | on housing ≈5.5:1; on cream use `--orange-ink` |
| `--orange-ink` | `#B45309` | orange as small print on cream | ≈4.6:1 (AA) |
| `--olive` | `#5F7F46` | functional: available / developed / unlocked | on cream ≈4.6:1 |
| `--amber` | `#A8671C` | functional: locked | on cream ≈4.5:1 |
| `--fog` | `#8A7E6E` | functional: fogged / disabled | decorative-only or on housing |

Rules:
1. **Lightness carries contrast** (WCAG 1.4.3 computes hue-free). Text pairs are chosen by
   luminance, verified per pair in QA; hue never rescues a failing pair.
2. **Orange = the thumb's ask and the present state.** Nothing else carries meaning.
3. Functional inks are muted by design: olive/amber/fog appear only as state chips, legends and
   disabled states — never as decoration.
4. Legacy tokens (`--dark --ink --red --led --latent --dim --dimmer`) are **remapped** onto this
   system in `:root` so the inline base sheet inherits the new system instead of fighting it.
   Merge-time task (audit O7): collapse the two sheets into one; on the branch the remap is the
   bridge.
5. The logo and its derivatives are generated only from the master PNG by
   `scripts/make-brand.mjs`; this system never restyles the mark.

## 3. Surface, elevation, radii, spacing

- **Surfaces (three, that's all):** cream paper (page, sheets, cards-on-cream), white card
  (inputs, shelf cards), housing dark (finder housing, plates, filmstrip, sheet headers over
  cream, dark inputs). Elevation = surface order + 1px hairline, never shadow.
- **Press feedback:** 1–2px `translateY` travel + surface darkening. No shadow growth, no scale
  jumps beyond `.995` on cards.
- **Radii:** `--r-card:14px` (cards, housing, strip), `--r-ctl:10px` (buttons, inputs, dark
  panels), `--r-chip:999px` (chips, tabs, toast). The finder glass keeps 10px inside a 16px
  housing; sheet tops 20px.
- **Spacing:** 4px base scale `--s1..--s6` (4/8/12/16/20/24); block rhythm `--gap:
  clamp(8px,1.5vh,12px)`; dock `--dgap:12px`. Horizontal page padding 16px (12px ≤360px).
- **Hairlines:** `--hair:1px solid var(--line)` on cream; `--hair-dark:1px solid
  rgba(243,231,214,.14)` on housing.

## 4. Component dimensions (touch floor)

| Component | Size | Floor |
|---|---|---|
| Shutter | 84×84 | — |
| Side dock entries (archive / camera deck) | 56×56, centered in each `1fr` half | ≥44 ✓ |
| Tabs (deck) | ≥44 high, chip radius | 44 ✓ |
| Primary buttons (DEVELOP, GET PRO, darkbtn) | ≥44–48 high | ✓ |
| Switch rows (`.optsw`) | ≥44 high | ✓ |
| Header SETTINGS pill / sheet close | **44** (raised from 40 — audit O1) | 44 |
| Archive delete | **44** (raised from 36 — audit O2) | 44 |
| Filmstrip frames / spec disclosure rows | exempt: not thumb-primary; spacing exception WCAG 2.5.8 (24px circles don't intersect) | 24 ✓ |
| Finder tap target (whole stage) | full glass | ✓ |

`touch-action: manipulation` on all buttons/inputs (kills 300ms double-tap zoom delay);
`:focus-visible` = 2px `--orange` outline, 2px offset, on both grounds.

## 5. Iconography

One family, no exceptions: inline SVG in the markup (no icon font, no emoji as interface icons).
- Stroke 1.75, round caps and joins, `currentColor`, 22px in dock entries; the two-glyph deck mark
  renders 38×19 inside the same 56×56 button (viewBox 44×19).
- Body glyph = stroked camera silhouette; roll glyph = the brand can drawn as **can body only**
  (overhanging cap + cut-out label band; no sprockets, no "35" at 38px — Round㊲ law).
- State chips carry text, not icons; the lock sigil is being folded into the family (audit O5):
  text `LOCKED·PRO` in an amber chip, no color emoji in a monochrome chip.
- **No duplicated indicators, ever.** One fact = one writer = one location (A1's rule). The
  finder's own lamp is the flash indicator; the housing prints only the film ISO diagnostic.
- Viewfinder marks are the body's declared finder marks only (Round㊷ iron rule): no invented
  focus grids, exposure scales or corner brackets; values are measured, not scripted.

## 6. Interaction system

| State | Expression |
|---|---|
| Rest | surface per §3; hairline where structure needs it |
| Press | 1–2px travel + darken (`--housing2` on dark, `--well` on cream/white) |
| Selected | card inverts to housing dark + orange 1px ring; chip `sel` = orange fill, ink-on-orange text |
| Disabled | `--well` ground + `--fog` ink, opacity 1 (never ghosted to unreadable); pointer disabled |
| Loading | the ritual itself: develop = staged tank animation + stagger reveal; no spinners |
| Error / blocked | physical state stated in text (devnote, swapgate, toast slip); never a modal nag |
| Success | developed roll prints olive; capture prints the latent frame + orange frame number |
| Ready pulse | the single looping motion (deck button, full undeveloped roll); **stops under `prefers-reduced-motion: reduce`** (audit O3 / WCAG 2.3.3) |

Motion timings: press travel `.12s ease`; card select `.15s`; sheet entry one rise, no bounce;
develop stages carry their own ritual timing and are the product's signature motion. All
interaction-triggered motion is short, non-parallax, and disableable via the OS reduce-motion
preference; scrolling movement is left to the user (WCAG 2.3.3 intent).

Haptics: none added by this system. The PWA has no reliable haptic channel on iOS Safari;
NOMO-style tactile sound lives in the engine/sound layer where it already exists, not in CSS.

## 7. Safe areas & viewport rules

- `padding: calc(12px + env(safe-area-inset-top)) 16px calc(108px + env(safe-area-inset-bottom))`
  on body; dock and sheets add the bottom inset; sheets cap at their content with the inset.
- Portrait-only design target; landscape keeps the production layout rules (counter foot 7px
  nowrap, `--cw` overrides) untouched.
- The page never scrolls on the main camera view (`scrollHeight == innerHeight`); the housing
  claims the slack (A2). Sheets scroll inside themselves with dock clearance so focus is never
  fully hidden (WCAG 2.4.11 / audit O4): sheet content bottom padding ≥ dock height.
- Reference viewports for QA: 375×667, 390×844, 393×852, 402×874, 430×932 (dpr2), plus a
  notched-profile check of the insets.

## 8. Token map (single source of truth)

`ui/mobile.css :root` is the implementation of §1–§4. Any value not present as a token there is a
bug; any token added there must get a line in this document. Legacy remap block included per §2.4.
## v2 �� the darkroom language (phase 2.1)

Ground and materials (page):
- room        #161009  page ground, warm darkroom black
- face        #241A11 -> #1A120B  face slab gradient, 1px hairline top
- well2       #0D0906  film-edge well, insets
- hair2       rgba(243,231,214,.12)  hairline on dark
Ink on dark: cream #F3E7D6 primary / #A29079 secondary.
Accent unchanged: orange #FA7608 = shutter / selected / remaining / ready.
Paper (#FEF4EB family) = ritual only: inverted selection card, contact sheet, primary button.

Components:
- face slab: claims vertical room via finderSlack; glass centred; bezel ring
  (1px hair + 9px well2 + 1px hair); instruments in the chin on the face;
  edge print at the foot.
- control island: one translucent slab, blur 18px, hairline, soft drop;
  shutter 64px orange disc with cream iris glyph; side controls 48px ghost circles.
- selection: .item.active inverts to paper, dark print, no ring, no shadow.
- sheet: #191108 ground; active tab = cream pill; secondary = ghost hairline;
  primary = cream solid; ready = orange solid; state chips on room-safe inks.
- devmask exempt from the modal focus-clearance visibility rule (z 50 ritual).

Touch floors, reduced motion, focus clearance: unchanged from v1 (44px, 2.3.3, 2.4.11).

### v2 is the current language (owner-approved)

The v2 section below is the live visual language for this branch; the numbered sections
above describe the v1 base layer (structure, touch floors, safe areas, token discipline)
which v2 keeps and re-materials. Where the two disagree, v2 wins: it is loaded later in
`ui/mobile.css` and overrides by order. Do not restyle v2 again without a new owner brief.

## 9. Service Worker precache requirement (production integration gate)

`ui/mobile.css` is NOT yet in `sw.js` SHELL. On this branch that is fine (no service
worker is installed for the preview; the GH test line serves it as a plain asset). Before
any production integration, three things must happen together in ONE commit:

1. add `"ui/mobile.css"` to the `SHELL` array in `sw.js` (precache + network-first fetch);
2. bump `BUILD` in `app.js` and `CACHE` in `sw.js` to the same new value (the invariant:
   they are equal in every commit; cache-first assets only refresh under a new cache name);
3. let `scripts/deploy-cloudflare.mjs` derive the upload list from SHELL as it already does
   (never hardcode the list; CF Pages answers 200 + index.html for missing paths, so a
   forgotten CSS file fails silently in production and loudly nowhere else).

`test/deploy-surface-check.mjs` asserts index.html scripts are in SHELL and on disk; extend
it with the CSS assertion when the file joins SHELL. Until then, installing the PWA from a
production-shaped deploy would ship the dark ground without the darkroom skin.
