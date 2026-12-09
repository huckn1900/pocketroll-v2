# POCKETROLL 35 — V2 FINAL POLISH & ACCEPTANCE REPORT

Branch `ui-overhaul-preview` · 2026-12-09 · owner-approved v2 darkroom direction, not redesigned again.
Production (master / CF Pages / GH `pocketroll` line) untouched: no deploy, no merge, evidence worktree removed.

## P0 — mobile browser & PWA appearance

- `index.html:6` theme-color `#D8C9A9` → `#161009`.
- `manifest.webmanifest` theme_color & background_color `#fef5eb` → `#161009`.
- `app.js` BUILD and `sw.js` CACHE bumped together `pocketroll-v65.2` → `pocketroll-v65.3`
  (manifest is a cache-first asset: without a new cache name installed clients keep the old splash).
- Verified: matrix probe reports `theme=#161009` on all 37 viewports; manifest values in file;
  `pwa-check` SW activated + offline navigation PASS after the bump.
- Honest limit: the browser chrome tint and the installed-PWA splash are platform-rendered,
  not page-capturable; they are verified by value (meta + manifest), not by screenshot.

## P1 — touch target audit

- SETTINGS chip: `.stagebar .headbtn` min-height 36px → 44px; pill radius, padding and
  in-stagebar alignment untouched (proportions preserved).
- Audit method: device-matrix reports the smallest visible button edge per viewport plus a
  `tapSmall` list of offenders. Result: **minTap 44 on all 37 viewports, tapSmall empty**,
  and inside the sheets (deck / gallery / settings) the smallest tap is 44 on all five
  acceptance viewports. Prod baseline for comparison printed `openSettings 99x33` —
  the fix addresses a real sub-44 control that still exists on master.
- Floors kept from v1: shutter 64, side entries 48, close/tab/delete 44, switches 44.

## P1 — visual evidence (test/out, 390×844 unless noted)

| # | subject | file |
|---|---------|------|
| 1 | contact sheet (developed roll artifact, 1056×522 jpg) | `v2-contactsheet-390.jpg` |
| 2 | full-screen viewfinder (`?hud=full`) | `new-vf-390.png` |
| 3 | viewfinder close-up (glass region crop, dpr2) | `v2-vf-closeup-390.png` |
| 4 | main camera | `v2-main-390f.png` |
| 5 | film selector | `new-filmshelf-390.png` |
| 6 | camera bag | `v2-bag-390.png` |
| 7 | darkroom (develop ritual, shared instrument, pixel-identical to prod by design) | `new-darkroom-390.png` |
| 8 | developed roll (deck state) | `new-contact-390.png` |
| 9 | archive with a developed roll | `v2-archive-developed-390.png` |
| 10 | settings (incl. pro block) | `v2-settings-390b.png` |

Plus: five 390×844 before/after pairs vs prod worktree (master @ 088f01c) in the zip
`evidence/`, and the full 37-viewport matrix record `matrix-v2-final2.txt`.

## P1 — mobile QA, five acceptance viewports

375×667 · 390×844 · 393×852 · 402×874 · 430×932 (dpr2/3, iPhone safe-area insets emulated):

- no unintended scroll on the camera screen: `scrollH == innerH` on all five.
- no overlap: pairwise stagebar/stage/chin/island intersection tests empty on all five.
- no clipped controls: deck, gallery and settings sheets fit and scroll internally on all five.
- no unsafe-area collisions: insetClash 0 on all five (notch 50 / home indicator 34 emulated).
- no duplicate indicators: `.status`×1, `#counterPlate`×1, `#filmLine`×1, `.vf-flash`×0 on all five.
- no unreadable text: smallest print 9px = instrument engravings (edge print, counter foot);
  prose floor 11px; contrast pairs per design-system §2 unchanged from v1 verification.
- contact sheet fully usable: sheet jpg generated (84.8 KB), CONTACT SHEET button visible after
  develop, archive record shows the contact strip; the matrix's 5 s wait simply ends before the
  develop ritual finishes, so contact state is verified by the dedicated run, not by the matrix.
- glass shape invariant: aspect 1.333 on all five (the short-viewport fix below).

Whole-matrix stats: 37 viewports, 0 layout problems except the four known limitations below,
0 shape failures, 0 sub-44 taps.

### Known limitation (documented, out of acceptance scope)

Four extreme variants — landscape with browser bars at 874×340, 780×300, 667×320, 640×300 —
scroll ~59px on the camera screen in v2 while prod does not scroll there (measured: prod
scrollH == innerH on the same devices). Cause: the v2 face slab carries the stagebar and the
instrument chin, so at rotated heights ≤340px the face min-content exceeds the claimed room.
Landscape is not in the owner's five-portrait acceptance set; plain landscape viewports pass.
Follow-up candidate: move the chin out of the face (or collapse it to one line) under
`@media (orientation:landscape) and (max-height:360px)`.

### Short-viewport shape fix (this round)

On short viewports the glass went flat (aspect up to 2.32): the claim math subtracted a stale
list of chrome and missed the v2 stagebar, so the width cap over-claimed and the shrinkable
flex stage letterboxed. `app.js` now measures the glass as the housing's real leftover
(housing height − padding − stagebar − chin − meta), and `ui/mobile.css` compacts stagebar/chin
under `max-height:700px` and in landscape. Result: shape failures 37→0; SE3 glass 313×182 (1.72)
→ 273×205 (1.333).

### Emulation vs real device

All numbers above are headless-Chrome CDP emulation (device metrics + safe-area insets + dpr).
**No real device was available in this environment; no real-device verification was performed.**
On-device checks still owed: camera permission flow, PWA install splash tint, Safari bar heights.

## Regression

| suite | result |
|-------|--------|
| controls-check | 68 checks · 0 failed (shutter, counter, deck, develop archives one 36-frame roll + contact sheet) |
| features-check | PASS flash brightens centre · date stamp 1125 orange px · contact sheet 1056×522 |
| viewfinder-check | 18 bodies, drawn==declared everywhere, failures [] |
| mobile-check | clean shot pass |
| roll-check | ALL GREEN (film switch, camera switch keeps 1 live track, storage note survives refresh+offline) |
| license-check | 0 failed (legacy key offline/online/dead paths) |
| pwa-check | SW activated, manifest ok, offline navigation PASS (BUILD==CACHE after bump) |

Owner list mapping: capture+flash (features/controls) · film switching (roll-check + shelf) ·
camera switching (roll-check sensor track) · exposure count (controls + matrix foot/plate) ·
development (controls one-roll-one-archive) · contact sheet (features + artifact jpg) ·
archive (roll-check storage + matrix gallery + shot 9) · settings (matrix settings fits + shot 10) ·
pro entry (settings pro block, shot 10) · license activation (license-check F1–F4).

## P2 — cleanup done

- `ui/mobile.css` header rewritten: v1 base layer vs v2 layer, order-of-wins documented.
- `docs/design-system.md`: "v2 is the current language" note + new §9 Service Worker precache
  requirement (the O9 gate: add `ui/mobile.css` to `sw.js` SHELL, bump BUILD+CACHE in the same
  commit, let deploy-cloudflare derive the list from SHELL, extend deploy-surface-check).
- `start.cmd` + `server.mjs` now exist at repo root and inside the zip; zip README text matches
  reality (start.cmd runs `node server.mjs 8123 .`, Node on PATH required).

## Modified files (this round, on top of the v2 delivery)

`index.html` · `manifest.webmanifest` · `app.js` · `sw.js` · `ui/mobile.css` ·
`test/device-matrix.mjs` · `test/probe-device-fit.txt` · `server.mjs` (new) · `start.cmd` (new) ·
`docs/design-system.md` · `docs/v2-qa-report.md` (new) · `test/out/` (evidence + matrix records).

## Local running

From the repo root or the unpacked zip: `node server.mjs 8123 .` then open
http://127.0.0.1:8123/ (or double-click `start.cmd`). Never open index.html from file://.
Test line for phones: https://huckn1900.github.io/pocketroll-v2/ (append `?key=<owner key>` for pro).

## Production safety

master untouched · no deploy · no merge · Payhip/licensing/user data untouched ·
evidence worktree removed · integration gated on owner approval + the §9 precache step.