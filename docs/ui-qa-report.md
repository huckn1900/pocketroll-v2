# POCKETROLL 35 — UI OVERHAUL: REGRESSION & MOBILE QA REPORT (Phase 7)

Branch `ui-overhaul-preview`. All runs are headless-Chrome CDP probes against the repo served
locally (`scratch/static-serve.mjs`, port 8123), device scale factor 2, portrait emulation.
**No real-device testing was performed** (no physical iPhone/Android was attached to this
machine); everything below was executed in headless Chrome with emulated viewports.

## 1. Viewports swept (main camera screen)

| Viewport | Screenshot |
|---|---|
| 375×667 | `test/out/qa-main-375.png` |
| 390×844 | `test/out/qa-main-390.png` |
| 393×852 | `test/out/qa-main-393.png` |
| 402×874 | `test/out/qa-main-402.png` |
| 430×932 | `test/out/qa-main-430.png` |

Sheet screens at 390×844: `qa-roll-390.png` (THE ROLL page), `qa-bag-390.png` (CAMERA BAG),
`qa-gallery-390.png` (archive), `qa-settings-390.png`, plus the ritual states:
`qa-develop-390.png` (developed roll: "roll developed · archived · load a fresh roll", four-state
legend, CONTACT SHEET action), `qa-gallery-dev-390.png` (archive record card with developed
contact prints), `qa-preview-390.png` (film preview with engine-rendered samples),
`qa-manual-390.png` (user manual, text-only cover).
Before/after pair for the main screen: `test/out/overhaul-before-main-390.png` (production
v65.x visuals) vs `qa-main-390.png` (prototype).

## 2. Touch-target & layout probe (390×844)

`scratch/qa-targets-main.js` → shutter **84×84**, side entries **56×56 / 56×56**, header
SETTINGS pill **99×44**, `.vf-flash` count **0** (no duplicated flash logo anywhere),
page scroll **844 == 844** (main view never scrolls).
`scratch/qa-targets-deck.js` (deck open) → close button **44×44**, tabs **86×44**, state chips
read as pure text (`Selected / Available / Unlocked / Locked · Pro / Coming Soon`), `.vf-flash`
**0**. Every thumb-primary control now meets the 44px floor; the only sub-44 targets are
non-primary (filmstrip frames, spec rows) which ride the WCAG 2.5.8 Spacing exception.

## 3. Regression suites

| Suite | Result |
|---|---|
| `test/controls-check.mjs` | **68 checks · 0 failed** |
| `test/roll-check.mjs` | 0 failures (run clean) |
| `test/mobile-check.mjs` | clean at 390×844 |
| `test/viewfinder-check.mjs` | 18 bodies · drawn == declared marks on every body · `failures: []` |
| `test/features-check.mjs` | flash brightens centre · date stamp 1118 orange px · contact sheet 1056×522 |

Harness note (cost a misleading 44-FAIL scare, recorded so it never repeats): the check
suites build URLs as `${base}/index.html`. Passing the base **with a trailing slash** produces
`//index.html`; the local static server answers double-slash paths with the index HTML
(SPA-fallback behaviour), so app.js/sw.js arrive as `text/html` and every eval dies with
`ReferenceError: state is not defined`. Single-slash base = green. The product was never broken.

## 4. Accessibility checks added this pass

- **WCAG 2.5.8 / brief 44px floor:** header pill, sheet close, archive delete raised 40/36 → 44.
- **WCAG 2.3.3 (AAA):** `@media (prefers-reduced-motion: reduce)` collapses the deck pulse and
  all transitions; state changes still occur, without movement.
- **WCAG 2.4.11 (AA):** `body:has(.modal.open) > *:not(.modal){visibility:hidden}` removes the
  fixed dock and page chrome from the tab order while a sheet is open, so focus can never hide
  behind author content (the sticky-footer offender the SC names).
- **WCAG 1.4.3:** contrast pairs documented in `docs/design-system.md` §2 (body ≈12:1,
  sub ≈5.6:1, orange-ink ≈4.6:1 on cream); lightness carries the ratio, hue never rescues it.
- **Icon family:** the color-emoji lock sigil is gone; chips are text and the state ink carries
  meaning. `controls-check`'s chip validator (prefix-optional regex) passes unchanged.

## 5. Visual review (looked at, not just asserted)

- Main 390: housing claims all vertical slack (no dead cream band); finder glass centred at the
  body's true aspect; edge engraving prints in the claimed band; FRAMES LEFT + plate read as
  instruments; filmstrip edge print intact; dock symmetric around the shutter.
- Roll page: tabs as dark pills, orange frame counter, physical-choice back-door button, journal
  card on white over cream, four-state legend at the foot. Paper surfaces, 1px hairlines, no
  glass, no shadows, no gradients beyond the shutter's own inset light.

## 6. Not tested / known limits

- Real Safari iOS / Chrome Android rendering (headless Chrome only).
- `prefers-reduced-motion` visual state (CSS-only guarantee; the probe harness cannot flip the
  OS media preference through the current CDP wrapper).
- Haptics (none exist in this PWA; motion/sound carry the feedback).

## 7. Local run & production safety

- Run the prototype: `node scratch/static-serve.mjs 8123 .` then open
  `http://127.0.0.1:8123/` (any free port; the app is a static PWA, no build step).
  Branch: `ui-overhaul-preview`.
- Test hooks: `?page=roll|bag|gallery|settings|manual`, `?cam=&film=&autoshot=1&shots=N&dev=1`,
  `?preview=<film id>`, `?feed=<aspect>`, `?hud=full`.
- **Production-safety confirmation:** this pass touched only the isolated branch (commits
  31d386f and 94b8fbc). `master` (v65.1 / v65.1.1), deployment config, `sw.js` SHELL/CACHE,
  License Worker, Payhip settings, storage schemas and `assets/brand/` are untouched; nothing
  was merged or deployed; BUILD == CACHE still holds (neither side changed). No production
  integration happens without owner approval.
- **Integration open item O9:** `ui/mobile.css` is linked from `index.html` but is **not** in
  `sw.js`'s SHELL list, and the CF upload manifest is derived from SHELL. At production
  integration it must be added to SHELL with a BUILD/CACHE bump together, or the deploy will
  silently omit the stylesheet (the 2026-12-02 bug class). The preview branch and the
  shareable zip build are unaffected — both serve the file directly.
- **Shareable test build:** `scratch/pocketroll35-ui-preview.zip` (gitignored) is a
  self-contained copy of the runtime set (SHELL + `ui/mobile.css` + `server.mjs` + launcher +
  bilingual README). Verified by extracting to a clean folder, serving it and probing: app
  boots, `--cream` token applied, `.vf-flash` count 0, shutter 84px. Not a deployment — it
  runs only on the receiver's own machine.
## v2 regression and evidence (phase 2.1)

Suites on http://127.0.0.1:8123 (no trailing slash): controls-check 68/0;
roll-check ALL GREEN; mobile-check shot clean; viewfinder-check 18 bodies,
failures []; features-check PASS with ?autoshot=1&date=1&cam=af35m (flash,
date stamp, contact sheet 1056x522).

Evidence: test/out/ and zip evidence/ hold 390x844 pairs from the production
worktree (git worktree, master @ 088f01c, served on :8124) versus this branch:
01 main, 02 viewfinder (?hud=full), 03 film selector, 04 darkroom ritual
(pixel-identical by design �� shared instrument) + 04b developed state,
05 archive; plus 06-09 new interface screens (deck, camera bag, settings,
film shelf) and the contact sheet.

v2 bug found and fixed by evidence: the focus-clearance rule
(body:has(.modal.open) > *:not(.modal)) hid #devMask (the develop ritual,
z 50) whenever a sheet was open �� now :not(.devmask).

Shareable build: scratch/pocketroll35-ui-preview-v2.zip �� prototype + evidence/
(16 screenshots) + server.mjs; launch from inside the folder:
node server.mjs 8123 .  (verified: extracted copy boots, --room token live).

Production safety (v2 pass): branch-only commits (435325d, b9cf5ea); master,
sw.js, deploy config, licensing, Payhip, brand assets untouched; worktree was
read-only evidence (removed before delivery); nothing merged or deployed.
