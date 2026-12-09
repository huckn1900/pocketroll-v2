# POCKETROLL 35 — UI/UX DESIGN RESEARCH REPORT (Phases 1–2)

Branch: `ui-overhaul-preview` (isolated). Production (v65.1 / v65.1.1, `master`, Payhip, License
Worker, deployment config, storage schemas, logo master) is untouched by this work and by every
step described here. Mobile portrait is the only design target.

This report is the research layer that the design system (`docs/design-system.md`,
`ui/mobile.css`) and the prototype screens are built on. Every claim below carries its source
and source date. Where a source could not be read in full, that is stated.

---

## 1. Source register

| # | Source | Publisher / author | Date | URL |
|---|--------|--------------------|------|-----|
| S1 | Human Interface Guidelines — Design principles | Apple | reintroduced 2026-06-08 | https://developer.apple.com/design/human-interface-guidelines/design-principles |
| S2 | HIG — Layout (visual hierarchy, adaptability) | Apple | live page, 2026 | https://developer.apple.com/design/human-interface-guidelines/layout |
| S3 | HIG — Materials (Liquid Glass vs standard) | Apple | live page, 2026 | https://developer.apple.com/design/human-interface-guidelines/materials |
| S4 | HIG — What's new | Apple | entries 2025-12-16 → 2026-06-23 | https://developer.apple.com/design/whats-new/ |
| S5 | Material Design 3 (M3 Expressive) | Google | 2026-05-19 homepage | https://m3.material.io/ |
| S6 | What's new at Google I/O 2026 | Google Material Design | 2026-05-19 | https://m3.material.io/blog/whats-new-at-io26 |
| S7 | "Usability Hasn't Peaked: Exploring How Expressive Design Overcomes the Usability Plateau" (CHI '26) | Gallardo, Wang, Sheehan, Schmidt, Bentley | CHI '26, 2026-04-13→17, Barcelona | https://doi.org/10.1145/3772318.3790373 · https://research.google/pubs/usability-hasnt-peaked-exploring-how-expressive-design-overcomes-the-usability-plateau/ |
| S8 | User Experience for Mobile Applications and Websites, 5th ed. | Nielsen Norman Group | 5th edition (live report page) | https://www.nngroup.com/reports/mobile-website-and-application-usability/ |
| S9 | Beyond the Hamburger: What Makes Navigation Discoverable on Mobile | NN/g (+ WhatUsersDo) | live article | https://www.nngroup.com/articles/find-navigation-mobile-even-hamburger/ |
| S10 | WCAG 2.2 — SC 2.5.8 Target Size (Minimum), AA | W3C | Recommendation 2023-10-05; Understanding doc live | https://www.w3.org/TR/WCAG22/#target-size-minimum |
| S11 | WCAG 2.2 — SC 1.4.3 Contrast (Minimum), AA | W3C | same | https://www.w3.org/TR/WCAG22/#contrast-minimum |
| S12 | WCAG 2.2 — SC 2.3.3 Animation from Interactions, AAA | W3C | same | https://www.w3.org/TR/WCAG22/#animation-from-interactions |
| S13 | WCAG 2.2 — SC 2.4.11 Focus Not Obscured (Minimum), AA | W3C | same | https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum |
| S14 | An Event Apart: Designing for Touch (phone-grip observation) | Luke Wroblewski | live article | https://www.lukew.com/ff/1699/an-event-apart-designing-for-touch |
| S15 | Halide Mark III — Pro Camera, official site + App Store metadata | Lux Optics Incorporated | site live; App Store v3.4.1, 2026-11-20 | https://halide.cam/ · iTunes lookup (fetched 2026-12) |
| S16 | NOMO CAM — Point and Shoot, App Store metadata + ScreensDesign breakdown | Beijing Lingguang Zaixian / ScreensDesign | App Store v1.7.11, 2026-11-28 | https://apps.apple.com/app/id1362548649 · https://screensdesign.com/showcase/nomo-cam-point-and-shoot |
| S17 | Dazz Cam — Vintage Camera, App Store metadata + ScreensDesign breakdown + user review | DAZZ PTE. LTD. / ScreensDesign | App Store v2.18, 2026-11-09; review 2025-12-28 | https://apps.apple.com/app/id1422471180 · https://screensdesign.com/showcase/dazz-cam-vintage-camera |
| S18 | Lightroom (mobile) — camera workspace docs + App Store metadata | Adobe Inc. | docs updated 2026-06-05; App Store v12.0.11, 2026-11-25 | https://helpx.adobe.com/lightroom/mobile/add-and-capture-photos/capture-photos/camera-workspace.html |
| S19 | Darkroom — official site + updates page + App Store metadata | Bergen Co. | site live (7.7.1 · Dec 4); App Store v7.7.1, 2026-12-04 | https://darkroom.co/ · https://darkroom.co/updates |
| S20 | Halide Mark III interface screenshot (official) | Lux | 2026 marketing asset | https://halide.cam/static/media/ui_portrait.jpg (local copy `scratch/bench/halide-ui.jpg`) |

App versions/dates/ratings in §3 come from the iTunes Search API (`itunes.apple.com/search`),
fetched during this research pass; they are App Store metadata, not memory.

---

## 2. Research summary — what each source says and what it means here

### 2.1 Apple Human Interface Guidelines (2026 state)

**Design principles (S1, reintroduced 2026-06-08).** Apple re-published a principles page: the
enduring designs are "based on a deep understanding of how people think, feel, and interact with
the world", and the principles are "tools to help you weigh competing priorities", not rules.
*Relevance:* Pocketroll 35's core tension is ritual-vs-efficiency. The principles frame it
correctly: every control must serve how a person actually holds and thinks about a camera, and
competing priorities (information density vs. calm) are weighed, not averaged.

**Layout & visual hierarchy (S2).** Order content by relative importance in reading order; group
related items with negative space, containers or separators; use progressive disclosure so a
clean layout stays discoverable; **differentiate controls from content** — controls get a distinct
material/elevation treatment instead of opaque backgrounds painted under them.
*Relevance:* this is exactly the product's existing rule (viewfinder = content; housing/plates =
instrument; dock = controls). The HIG validates it and sharpening "controls vs content" into a
material/elevation distinction is a strategy input (see §5, D3).

**Materials / Liquid Glass (S3).** Liquid Glass is "a distinct functional layer for controls and
navigation elements — like tab bars and sidebars — that floats above the content layer"; Apple
explicitly says **"Don't use Liquid Glass in the content layer"** and reserves standard materials
for content surfaces; transient interactive controls (sliders, toggles) may take a glass
appearance only when activated. *Relevance:* the brief's instinct ("don't apply Liquid Glass
everywhere") is the guideline, not a style choice. Pocketroll 35 is a PWA on mixed platforms:
adopting platform glass chrome is optional; the transferable principle is **one functional layer
for controls, clearly separated from content**, which the cream-paper/housing-dark system already
expresses. We keep opaque paper/housing and do not add glass.

**What's new (S4).** 2025-12-16: Typography — emphasized weights added to Dynamic Type style
specs (legibility of headings via weight, not only size). 2026-03-24: Sheets — updated button
placement guidance. 2026-06-08: iOS/iPadOS 27 kits, SF Symbols 8, Icon Composer 2 (layered Liquid
Glass icons), refined app-icon and scroll-edge-effect guidance, tab-bar terminology/art updates;
"Design principles" reintroduced. *Relevance:* weight-led hierarchy (S4/typography) supports the
design system's rule that headings earn size with weight; sheet button placement supports keeping
the deck sheet's primary action anchored and obvious; scroll-edge effects reinforce "controls
float above content" (D3).

**Safe areas / notches (S2 + platform).** HIG layout guidance plus the platform safe-area model
(Dynamic Island, home indicator) is the reason the prototype applies `env(safe-area-inset-*)` on
body padding, dock and sheets rather than hard-coded gaps.

### 2.2 Google Material 3 Expressive (+ CHI '26 evidence)

**M3 Expressive (S5, May 2025; S6, I/O 2026-05-19).** Expressive is "emotion-driven UX": vibrant
color, intuitive (physics-based, token-driven) motion, adaptive components, flexible typography,
contrasting shapes; 14 new/updated components; a 35-shape library with morph motion; at I/O 2026
an expressive **layout scaffold** with a new **8dp spacing system**, expressive lists & menus, and
Compose-first Android. *Underlying principles to adapt (not the components):* (a) hierarchy and
emotion are design material, not decoration; (b) motion should be physics-tokenized and
purposeful; (c) spacing should be a system (theirs: 8dp), not per-screen taste; (d) lists/menus —
the selectors a camera app lives in — deserve expressive, vibrant treatment.

**CHI '26 study (S7).** 48 diverse participants, tasks across 10 applications, in-person
(Chicago): designs built to M3 Expressive guidelines made users **fixate on the correct screen
element 33% faster**, **complete tasks 20% faster**, and **rate the experience more positively**
than the previous Material versions. The paper argues mobile usability has not plateaued and that
returning to design fundamentals (clear hierarchy, salient controls) yields large gains, while
flagging the risk of "added flexibility" (too many options hurts).
*Relevance:* empirical support for two Pocketroll decisions — **few, salient, correctly placed
controls** (the three-ask thumb dock) beat feature-rich chrome, and **expressiveness must not
multiply choices** (Dazz's confusing-UX review, §3, is the cautionary case). It also justifies
investing in the selectors (film/body shelves) as first-class expressive surfaces, since M3's
evidence is strongest where hierarchy and salience were reworked.

### 2.3 NN/g mobile usability (S8, S9, S14)

**The report (S8, 5th ed.).** 713 pages, 374 guidelines from 21 moderated usability studies
(19 in-person + 2 remote) across 8 countries, 1000+ screenshot illustrations. Dedicated topics
include **touch targets — size and placement, tappability signifiers, accidental touches and
undo, icons and icon labels, buttons and button placement** — plus input, navigation, scanning
patterns. *Relevance:* the product already lives by several of these (thumb dock, no destructive
single-tap, physical confirmations); the report's touch-target taxonomy is the checklist used in
the QA pass (§6 of the prototype report) and in `docs/design-system.md` §Interaction.

**Navigation discoverability (S9).** NN/g with WhatUsersDo tested hidden vs visible vs combined
navigation: hidden (hamburger-only) navigation hurts discoverability; visible navigation wins for
finding things. *Relevance:* Pocketroll 35 hides almost everything behind two side entries + a
deck sheet. That is acceptable **only because** the app is a single-tool camera (one primary
task), not a content site — but it means the two side entries must be unmistakable (consistent
glyphs, ≥44px, stable position), and the deck's two tabs must be visible when open (they are).

**Grip and reach (S14).** LukeW's observed phone grips: three modes (one-thumb/one-hand,
two-hands/one-finger-or-thumb, two-hands/two-thumbs); ~49% of observed outdoor users were
one-thumb/one-hand. *Relevance:* the primary ritual action (shutter) and the roll state must sit
in the one-thumb zone — bottom of the screen, center-reachable; secondary entries flank it. The
existing dock (archive · shutter · camera) is exactly this; QA verifies geometry, not opinion.

### 2.4 WCAG 2.2 (S10–S13)

- **2.5.8 Target Size (Minimum), AA (S10):** pointer targets ≥ **24×24 CSS px**, except Spacing
  (a 24px-diameter circle centered on each target doesn't intersect another), Equivalent, Inline,
  User-Agent-Control, Essential. Note 1: spatial-selection controls (sliders) count as one target.
  The product baseline is 24×24 AA; the design target for thumb-important controls is 44–48px
  (brief + NN/g touch-target guidance).
- **1.4.3 Contrast (Minimum), AA (S11):** text ≥ **4.5:1**; large-scale text ≥ 3:1; exceptions for
  incidental text (inactive UI components, pure decoration) and logotypes. Contrast is computed
  without hue — lightness does the work.
- **2.3.3 Animation from Interactions, AAA (S12):** motion triggered by interaction must be
  disableable unless essential; vestibular reactions can be severe; recommended solutions include
  honoring the OS/user-agent **reduce-motion** feature.
- **2.4.11 Focus Not Obscured (Minimum), AA (S13):** a focused component must not be *entirely*
  hidden by author-created content; the named typical offenders are **sticky footers/headers** and
  non-modal dialogs.
- **3.3.1 Error Identification (A)** (WCAG 2.0 lineage, unchanged in 2.2): errors are identified
  in text — the product's physical-choice dialogs and toast slips satisfy the spirit (state is
  stated, never implied).

*Relevance:* 2.5.8/1.4.3 are the QA hard floor; 2.3.3 mandates a `prefers-reduced-motion` path
for the deck pulse and transitions (open item, §4); 2.4.11 is a concrete risk for the **fixed
thumb dock over scrolling sheet content** and is checked in QA.

---

## 3. Competitive benchmark — five current photography applications

Versions/ratings from App Store metadata fetched during this pass (Dec 2026). Design reading from
official sites/pages (S15–S20) and, for NOMO/Dazz, published UI breakdowns with video timestamps
(S16/S17). Halide's interface was additionally read from the official screenshot S20.

| Criterion | Halide Mark III 3.4.1 | NOMO CAM 1.7.11 | Dazz Cam 2.18 | Lightroom 12.0.11 | Darkroom 7.7.1 |
|---|---|---|---|---|---|
| Visual quality | Restrained pro: black chrome, full-bleed viewfinder, one accent (S20) | Deep skeuomorph: each camera a different printed world | Skeuomorphic camera models as the brand; polished marketing | Neutral pro tool chrome | Neutral pro chrome; award-winning polish (ADA 2020) |
| Typography | Custom typefaces based on **etched type on camera bodies/lenses** (S15) | Camera-face engraving per model | Clean sans UI; marketing-led | Adobe system sans | System sans; quiet |
| Camera interface | Full-bleed finder; floating pills: RAW, format, AF, zoom; ring shutter; last-shot + look thumbs (S20) | Per-camera physical UI: dials, viewfinders, shutter sounds (S16) | One-tap capture, "no post-editing" promise (S17) | Mode-based in-app camera workspace (S18) | Editor-first (no native camera focus) |
| Viewfinder | Edge-to-edge, minimal HUD; "XL" expanded finder on iPhone Duo (S15 notes) | The camera's own finder, rendered per model | Finder with camera-face framing | Standard finder + pro overlays | n/a (editor) |
| Interaction design | Dial-modeled gestures: swipe ↑↓ exposure, ←→ focus (S15) | Tactile sound + haptics; shake-to-develop ritual (S16) | Minimal editor; before/after compare rail (observed) | Gesture + slider editing; Quick Actions one-tap suggestions (S18 notes) | Non-destructive everything; masks; curves |
| Navigation | Finder-first; settings tucked | Persistent yellow "CAMERAS" store button; long vertical store list = friction (S16) | Camera model carousel; Photo/Video split | Bottom tab workspace | Library-first, iCloud-native |
| Image presentation | In-camera "Looks" change capture, not post-filter (S15) | Prints/polaroids as the product object (App Store art) | SAMPLE video previews before committing (S17) | Cloud library, presets | Preset collections (Kodak/Fuji/Leica/…), contact-sheet-like grid |
| Strengths | Clarity: one accent, one screen, real-camera ergonomics; Process Zero honesty | Ritual + anticipation (development delay) is unmatched; per-camera identity | Immersion: choosing a camera *is* choosing a look; lifetime purchase option | Depth + AI assistance at scale; 340k ratings | Non-destructive pro depth; bloom & halation as a feature (S19) |
| Weaknesses | Power features hidden behind gestures; sparse for beginners | Store list unfilterable; interface inconsistency is the point but taxes learning | User review 2025-12-28: "app UX … fairly confusing … most elements" (S17) | Not a camera experience; AI-forward branding may alienate film users | Editor, not shooter; no roll/ritual model |
| **Lesson for Pocketroll 35** | **One accent = one meaning; the finder is the page; controls float, never compete** | **Ritual (delay, sound, shake) creates perceived value; keep develop-latent-contact-sheet** | **Sell the camera, not the filter; but never let chrome multiply unexplained choices** | **Pro tools earn their density; keep instrument print quiet and separated** | **Halation/bloom as named craft features validates the engine's identity; presets-as-collections is a good shelf model** |

**Cross-benchmark synthesis.** The two apps that share Pocketroll's thesis (sell the *camera
experience*, not the look — Halide's "Looks change capture, not post-filter"; NOMO's per-camera
worlds) both win by **reducing the interface to the viewfinder plus a handful of salient
controls**, and by making **time and physicality part of the product** (NOMO's development delay;
Halide's manual gestures). The apps that fail on UX (Dazz review; NOMO's store list) fail by
**accumulating chrome and choices without hierarchy**. Pocketroll 35's differentiators — a real
36-exposure roll, latent frames, develop ritual, contact sheet, per-body finders — are exactly the
"NOMO-class" strengths; the redesign's job is to give them Halide-class restraint.

---

## 4. Existing product audit (v65.x production + prototype state at commit 31d386f)

Method: code inspection (`index.html`, `app.js`, `camera/viewfinder.js`, `ui/mobile.css`,
`storage/*`, `film/*`), the 30-round design history, and screenshot review
(`test/out/overhaul-before-main-390.png` = production before; `oh-*.png` = prototype after).

### 4.1 Found and fixed in the prototype (commit 31d386f)

| # | Finding | Root cause | Fix |
|---|---------|-----------|-----|
| A1 | **Duplicated Flash Logo** (the known issue) | Two independent writers printed the same fact in one region: `camera/viewfinder.js` lights the finder's physical `lamp-flash` (camera state) **and** `index.html` carried a bezel diagnostic `#hudFlash ⚡` written by `renderHud()` from the app's flash *option* | Deleted the bezel element, its CSS and the writer at the source. One function → one indicator → one location (finder lamp = camera state; the option keeps its control in Settings). QA asserts `.vf-flash` count = 0 on every viewport |
| A2 | **184px dead cream band** between filmstrip and dock at 390×844 | Glass height is capped by the body's true aspect (never stretched/cropped) while the housing hugged the glass; the remainder fell to page gap | Structural: the housing now measures the room every other block leaves and claims it; glass centres inside; leftover becomes camera face (with film-edge engraving when the band is real). Strip→dock gap now 2–3px, page never scrolls |
| A3 | Selected shelf card printed dark-on-dark | `.item.active` inverted the card but not all its print | Inverted print inverts with the card |
| A4 | Roll-count subline / card meta used housing-dim inks on cream | Token remap gap | Cream-safe inks (`--sub` on cream) |
| A5 | Inconsistent icon strokes/sizes across dock entries | Per-button ad-hoc SVGs | One language: inline SVG, stroke 1.75, round caps/joins, 22px (38×19 for the two-glyph deck mark), `currentColor` |
| A6 | Legacy token drift (two palettes fighting) | Inline `<style>` base + new decisions | `ui/mobile.css` remaps legacy tokens (`--dark/--ink/--red/…`) onto the new system so existing rules inherit instead of fight |

### 4.2 Open findings carried into the redesign pass (this report's strategy)

| # | Finding | Evidence | Severity |
|---|---------|----------|----------|
| O1 | Header SETTINGS pill `min-height:40px` and sheet close button `40×40` — below the 44px thumb floor for *important* controls (WCAG 2.5.8 floor is 24px AA, but brief + NN/g ask 44–48 for important controls) | `ui/mobile.css` `.headbtn`, `.closebtn` | Medium |
| O2 | Archive delete button `min-height:36px` — destructive action, should not be small | `.delbtn` | Medium |
| O3 | **No `prefers-reduced-motion` path**: deck ready-pulse (`animation:pulse 1.6s infinite`) and press transitions run regardless | `ui/mobile.css` `@keyframes pulse`; WCAG 2.3.3 (S12) names reduce-motion | High (accessibility) |
| O4 | **Focus can be obscured by the fixed dock** while tabbing inside scrolling sheets (2.4.11 names sticky footers as the typical offender) | fixed `.dock` + scrolling `.deckpage` | Medium — verify/fix with scroll padding + dock clearance |
| O5 | Lock state chip used a color emoji 🔒 inside an otherwise all-SVG icon family; emoji render in color in a monochrome chip | `stateChip()` / `.stchip.lock` | Low (icon consistency) — **fixed**: chips are now pure text (`Locked · Pro` / `Unlocked`); the state ink carries the meaning; `controls-check`'s validator accepts both prefixed and unprefixed forms, so no probe change was needed |
| O6 | Instrument print (7–10px) is intentional gauge print, but the boundary "gauges vs prose" is only documented in comments; a future edit can leak small type into prose | Round㉞ rule + `ui/mobile.css` comments | Low — encode the rule in `docs/design-system.md` (done) and keep the probe assertion |
| O7 | Two style sources of truth (inline `<style>` base + `ui/mobile.css` override layer) is a maintenance hazard for the eventual merge | `index.html` link order | Low for the prototype; documented as a merge-time task |
| O8 | Architecture constraints on UX: single-page with `?page=` hooks (no real routing/back-stack), deck tabs not deep-linkable, viewfinder marks must stay source-verified per body (Round㊷ iron rule). These bound what the UI can promise; the redesign must not invent navigation the engine doesn't have | `app.js`, `camera/viewfinder.js` | Info — design within them |

### 4.3 What the audit says is *right* and must survive

- Viewfinder = the body's own finder (per-body optics/frame/lamps/readouts, measured values, no
  invented marks) — the strongest identity asset; benchmarks validate it (Halide/NOMO).
- Roll as a persistent physical object (IndexedDB, 36 frames, latent → develop → archive) —
  nobody else has it; it is the product.
- Physical choices instead of generic confirm dialogs (back door fog, develop gate, arm-then-
  confirm delete) — error prevention per NN/g and WCAG 3.3.x spirit.
- Six-token discipline + two type roles + one accent meaning — now backed by CHI '26 salience
  evidence (S7) and HIG controls-vs-content (S2/S3).

---

## 5. Design strategy — the ten decisions, with their research backing

**D1. One accent, one meaning.** Film orange (`#FA7608`, refined from brand `#D94B37` for the
paper system) belongs only to: the shutter, the remaining-frames readout, capture feedback, the
selected state, and the single primary ritual action per screen. Everything else is paper,
housing, or functional state ink.
*Why:* S7 (salience → 33% faster fixation); Halide's single-yellow discipline (S20); the product's
existing red-semantics rule. *Usability:* the thumb learns one color = "this is the ask / this is
now". *Visual:* calm cream with one hot point reads as instrument, not dashboard.

**D2. The finder is the page; controls float on it or sit outside it.** Full-width dark housing
claims every pixel of vertical room; glass centres at the body's true aspect; the dock is the
only floating control layer over content.
*Why:* S2 (differentiate controls from content; order by importance), S3 (functional layer vs
content layer), Halide (S20: edge-to-edge finder, floating pills), S20/S15 (no HUD clutter).
*Usability:* composition happens in the biggest surface; no dead band (A2). *Visual:* the camera
face, not a web page with a video tag.

**D3. Materials, not shadows.** Depth comes from paper vs housing vs well surfaces and 1px
hairlines; press feedback is 1–2px travel; no drop shadows, no glass, no gradients beyond the
shutter's own inset light.
*Why:* S3 (materials create hierarchy; glass forbidden in content layer), brief's avoid-list,
HIG scroll-edge philosophy translated to a flat print system. *Usability:* state is legible by
surface, not by decoration. *Visual:* letterpress/industrial, not SaaS.

**D4. Weight-led hierarchy on a fixed scale.** 11 micro / 12 label / 13 meta / 15 body / 17 head /
20 page / 23 display; headings earn size with weight (700 condensed caps), instruments print mono
and tracked, prose uses the body role at 1.5–1.75 line height.
*Why:* S4 typography update (emphasized weights for legibility), S5 flexible typography,
Round㉞ token ladder. *Usability:* scanning speed; no 8–10px prose anywhere. *Visual:* two type
roles keep the camera-print character.

**D5. Selectors are expressive surfaces, not dropdowns.** Film and body shelves are paper cards
with engine-rendered look swatches / body silhouettes, one selected state (inverted card),
state chips in the functional inks, spec disclosure rows for depth (progressive disclosure).
*Why:* S6 expressive lists; S7 (fundamentals beat density); S17 (camera-as-look immersion) with
its caution (no unexplained chrome); S2 progressive disclosure. *Usability:* browsing feels like
picking hardware; depth is one tap away, never on the card face. *Visual:* the shelf is the
brand.

**D6. Ritual keeps its timing; motion is physics-quiet and disableable.** Shutter press = travel +
capture flash-in-finder; develop = staged reveal; deck pulse = the only looping motion, and it
stops under `prefers-reduced-motion`.
*Why:* S12 (2.3.3), S5/S6 (physics-tokenized motion as expression), S16 (NOMO's anticipation is
the value). *Usability:* motion confirms, never decorates; vestibular-safe by default.
*Visual:* the camera moves like mass, not like CSS.

**D7. Thumb geometry is law.** Dock = three asks in `1fr auto 1fr` (shutter 84, sides 56, all
centered in their half); every important control ≥44px; safe-area insets on body/dock/sheets;
one-thumb zone holds shutter + roll state (S14 grip evidence).
*Why:* S10 (2.5.8), S8 (touch-target placement), S14, brief. *Usability:* reachable, tappable,
undo-able (physical confirms). *Visual:* symmetry reads as engineered.

**D8. Instrument print stays instrument print.** Gauges (frame counter, edge print, finder
readouts) print mono, tracked, quiet, small *by design*; they never enter the prose scale and
never duplicate a fact printed elsewhere (A1's rule generalized).
*Why:* S2 (grouping/differentiation), S4 (weights for legibility in prose, not gauges),
Round㉓/㉔/㉞ history. *Usability:* one fact, one place. *Visual:* the dials look measured.

**D9. Accessibility is a design input, not a check.** Contrast computed per pair (body 12:1,
sub 5.6:1, orange-ink 4.6:1 on cream; cream-on-housing verified in QA), focus rings visible on
both grounds, focus never fully hidden by the dock (O4), reduced-motion path (O3), error and
state stated in text (3.3.1 spirit).
*Why:* S10–S13. *Usability:* more people can shoot it. *Visual:* the same ink discipline the
brand wants — contrast comes from lightness, exactly as S11 computes it.

**D10. Restraint is the brand.** No glass, no gradients-as-decoration, no rounded-card soup, no
random pictographs, no stock SaaS dashboard patterns; every element must justify its existence
(the brief's standard, now with evidence: S7 warns flexibility without hierarchy loses users;
S17's review is what that loss sounds like).
*Why:* brief §5 + S7 + S9 (visible, few, stable entries) + benchmark synthesis (§3).
*Usability:* one screen, one task, three asks. *Visual:* sophisticated simplicity.

---

## 6. Source-to-decision trace (acceptance check)

| Decision | Research that forces it |
|---|---|
| D1 | S7, S20, product red-semantics |
| D2 | S2, S3, S20 |
| D3 | S3, brief avoid-list |
| D4 | S4 (2025-12-16), S5 |
| D5 | S6, S7, S17, S2 |
| D6 | S12, S5/S6, S16 |
| D7 | S10, S8, S14 |
| D8 | S2, S4, product history |
| D9 | S10, S11, S12, S13 |
| D10 | S7, S9, S17, §3 synthesis |

No decision in `docs/design-system.md` or in the prototype exists outside this table or the
product's own iron rules (Round⑮/㊷ data-and-physics rules, which are product law, not style).