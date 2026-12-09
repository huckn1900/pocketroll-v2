# POCKETROLL 35 — Mobile UI/UX Overhaul · Prototype Report

Branch: `ui-overhaul-preview` (isolated). Master, production surfaces, the License Worker,
Payhip, storage schemas and the logo assets are untouched. Nothing here is merged or deployed.
Mobile is the only design target; desktop was deliberately not worked on.

---

## 1. Isolation & protection

- Work happened on `ui-overhaul-preview`, cut from master with no reset/clean/stash.
- Production files, deployment configs, licensing/payment logic and storage structures: unchanged.
- The prototype runs from the repo as-is; the production build never reads `ui/mobile.css`.

## 2. Design system (ui/mobile.css)

One token block drives every screen; the inline `<style>` remains the structural base and the
overhaul layer wins on phones.

- **Colour**: cream `#FEF4EB` paper · white cards · `#F4E6D6` wells · `#E4D3BE` hairlines ·
  brown `#642608` engravings · body `#3A2412` · sub `#6E5642` · housing `#2A1206` (all dark
  camera bodies: finder housing, plates, strip, sheet headers) · `#F3E7D6` print on housing ·
  film orange `#FA7608` (shutter, primaries, selected, active) · `#B45309` orange as small print.
  Functional state inks only: olive `#5F7F46` ready/available, amber `#A8671C` locked,
  fog `#8A7E6E` unavailable. Legacy tokens (`--dark/--ink/--red/…`) are remapped so existing
  rules inherit the new system instead of fighting it.
- **Type**: PC Cond 700 caps = engravings, headings, buttons · PC Mono 400 = instrument print
  and numerals · device sans 400 = prose. Scale: 11 micro / 12 label / 13 meta / 15 body /
  17 head / 20 page / 23 display. Instrument exceptions stay small by design (plate labels,
  edge print) — they are gauges, not prose.
- **Spacing/radius**: 4px base scale; 14 cards · 10 controls · 999 chips; 1px hairlines;
  press feedback = 1–2px travel, never shadows.
- **Touch**: 44px floor on every thumb control (shutter 84, side entries 56, tabs 44,
  switches/buttons ≥44); `touch-action:manipulation`; orange focus-visible rings.
- **Safe areas**: top inset on body padding, bottom inset on dock and sheet padding.

## 3. Viewfinder — the flash duplication, root cause and fix

The ⚡ appeared twice because **two independent writers printed the same fact in one region**:

1. `camera/viewfinder.js` lights the finder's own `lamp-flash` — the camera's physical state.
2. `index.html` carried a bezel diagnostic `<div class="vf-flash" id="hudFlash">⚡</div>`,
   written by `renderHud()` in `app.js` from the app's flash *option*.

Fix at the source, not by hiding: the bezel element, its CSS (`.vf-flash*`, the peeking
selector) and the `renderHud` writer are **deleted**. The finder lamp is now the single flash
indicator (camera state), and the option keeps its control where it belongs — the Settings
switch. One function, one indicator, one location. QA confirms `document.querySelectorAll(
".vf-flash").length === 0` on every viewport.

Other viewfinder refinements: housing radius 16 with an inset top light; glass radius 10;
meta/ISO/AE-lock print re-tracked; and the housing now **claims its measured room** with the
glass centred inside at its true shape — the band the glass cannot fill carries a film-edge
engraving (`35 MM · POCKETROLL 35`, only when the band is real) so it reads as the camera's
face instead of empty space.

## 4. The dead space between shutter and film roll — root cause and fix

Root cause: the glass height is capped by the body's true aspect (it may never stretch or
crop), while the housing hugged the glass; on tall phones the remainder fell between the
filmstrip and the fixed dock — measured **184px** of dead cream at 390×844 (see
`test/out/overhaul-before-main-390.png`).

Fix (structural, in `renderViewfinder`): the housing measures the room every other block
leaves and claims it; the glass centres inside; leftover becomes housing, never page gap.
Result across 375/390/393/402/430: strip→dock gap **2–3px**, `scrollHeight == innerHeight`
(no scroll), no horizontal overflow.

## 5. Page-by-page

- **Main camera**: engraved head + pill SETTINGS; dark housing face; two matched instrument
  plates (FRAMES LEFT / CAMERA+can); filmstrip in housing brown with orange frame numbers;
  dock = archive · orange shutter · camera deck, all ≥56px, orange pulse rides the deck.
- **Film / camera selectors**: white paper cards, brown names, mono meta, olive Available /
  amber Locked / orange Selected chips; the selected card inverts to housing dark with its
  print inverted (fixed a dark-on-dark regression found in QA); spec disclosure rows quiet.
- **Darkroom / develop**: deck sheet is cream paper; roll count prints orange on cream with a
  cream-safe sub-line (fixed); DEVELOP / BACK DOOR are housing-dark primaries; journal rows
  stay the dark input language with 10px radius.
- **Contact sheet / archive**: white record cards, hairline meta, arm-then-confirm delete
  keeps the cream-on-ink inversion (never red/amber).
- **Settings / Pro**: white switch cards, orange GET PRO primary, mono code row on housing;
  trademark print stays small and quiet.
- **Manual**: housing cover with sprocket bands, orange `35`, prose body, orange step numbers.
- **License activation**: same code row language; states reuse the switch/button system.

## 6. Iconography audit

One language everywhere: inline SVG, `stroke-width 1.75`, round caps/joins, 22px in dock
entries (38×19 for the two-glyph deck mark), `currentColor`. Duplicates removed (flash).
No decorative pictographs added; viewfinder marks remain the body's own declared finder marks.

## 7. Fixed-element list (duplicated / misaligned / unnecessary)

1. `#hudFlash` bezel ⚡ — duplicate flash indicator (deleted at source).
2. `.vf-flash` CSS + peeking selector — orphan rules (deleted).
3. 184px dead band strip→dock — structural layout fix (see §4).
4. Selected camera/film card printed dark-on-dark — inverted print fixed.
5. Roll-count sub-line and card meta used housing-dim inks on cream — remapped to cream-safe.
6. Inconsistent icon strokes/sizes — unified (§6).

## 8. Mobile QA (headless Chrome, device metrics, dpr2)

| viewport | overflow-X | scroll | strip→dock | shutter | side | flash els |
|---|---|---|---|---|---|---|
| 375×667 | none | none | 3px | 84 | 56 | 0 |
| 390×844 | none | none | 2px | 84 | 56 | 0 |
| 393×852 | none | none | 2px | 84 | 56 | 0 |
| 402×874 | none | none | 2px | 84 | 56 | 0 |
| 430×932 | none | none | 2px | 84 | 56 | 0 |

No visible button under 44px on the main screen; safe-area insets applied on body/dock/sheets.
Screenshots: `test/out/overhaul-before-main-390.png` (production, before) vs
`overhaul-final-main-390.png` (after); `oh-settings-390`, `oh-deckroll-390`,
`overhaul-final-bag-390`, `oh-manual-390`, `oh-preview-390`, `oh-gallery-390`.

## 9. Modified files (branch only)

- `ui/mobile.css` — new: the mobile design system.
- `index.html` — link the overhaul layer; delete `#hudFlash` markup + `.vf-flash` rules.
- `app.js` — `renderHud` flash writer removed; `renderViewfinder` housing-claims-room + banded class.
- `scratch/static-serve.mjs` — new local preview server (dev tool).
- `docs/ui-overhaul-report.md` — this report.
- Screenshots under `test/out/` (untracked, review artefacts).

## 10. Local preview

```
node scratch/static-serve.mjs 8123 .
→ http://127.0.0.1:8123/
```
Hooks: `?page=roll|bag|gallery|settings|manual`, `?preview=<film>`, `?autoshot=1&shots=N`,
`?dev=1`, `?cam=&film=`. iPhone Safari / Android Chrome on a real device remains the final
word; simulators were supplementary.

## 11. Design rationale (short)

The app already behaved like a camera; the overhaul makes it *look* like one on a phone.
Everything the thumb asks for is film orange and nothing else carries meaning; dark brown is
reserved for objects that are physically dark (bodies, plates, strip, sheets-over-cream);
cream paper carries print. Instruments print like instruments (mono, tracked, quiet), prose
reads like prose, and the viewfinder is the body's own finder — no shared chrome, no second
indicator for the same fact. Empty space is either the camera's face or nothing at all.

## 12. If this is approved for production

Merge only after owner approval. On merge: add `ui/mobile.css` to `sw.js` SHELL, bump
BUILD/CACHE together, and re-run the deploy-surface + pwa + features regressions. Until then
production stays exactly at v65.2.