# POCKETROLL 35 — VISUAL DIRECTION v2 · THE DARKROOM LANGUAGE

Phase 2.1. Owner review of v1 returned one verdict: v1 was a CSS restyle of the
old interface — new ink on the same composition — and composition is the thing
that must change. This document is the direction v2 commits to, and the record
of why each choice was made. Screens, not tokens, are the unit of design here.

## 0. What v1 got right and wrong

Kept: the type ladder (PC Cond / PC Mono), the six-token discipline, the
touch floors, reduced-motion and focus-clearance rules, the flash-dedup fix.
Rejected: the cream page as ground. A cream page around a letterboxed finder
reads as *a document with a video tag on it*. Every premium camera application
puts the image in the dominant material and lets chrome go quiet; v1 did the
opposite. v2 flips the ground and recomposes every screen around it.

## 1. The language

**Ground.** Warm darkroom black `#161009` — not pure black: a darkroom is lit,
not void. The face slab sits one step above it (`#241A11 → #1A120B` vertical
gradient, 1px cream hairline), the film-edge well one step below (`#0D0906`).
Three materials, three depths, no fourth.

**Ink.** Cream `#F3E7D6` primary print, `#A29079` secondary, hairlines at
`rgba(243,231,214,.12)`. Orange `#FA7608` keeps its v1 semantics and nothing
gains them: shutter, selected, remaining frames, ready states. On dark, orange
is heat; on cream selection cards it disappears (cream cards carry dark print).

**Paper is ritual, not ground.** Cream appears exactly where something is
physically paper: the selected shelf card (inversion), the contact sheet, the
primary button. Paper emerging from the dark room is the product's oldest
ritual — develop, archive, print — and now it is also the selection signal.

**One inversion rule.** The selected card inverts to paper with dark print
(`.item.active`). One card, one meaning, maximum signal — no orange rings, no
borders shouting. (M3 Expressive's lesson: expressiveness earns its place by
carrying meaning once, loudly, not by every element moving.)

**Depth is evaluated, not rejected.** The control island is one translucent
slab (`rgba(30,22,15,.86)`, 18px blur, hairline top-light, soft drop): it floats
over the thumb zone like a physical key cluster and never competes with the
finder. The face slab carries a machined bezel ring around the glass (1px
hairline + 9px well + outer hairline). Rejected: glass sheen layers on the
finder (the engine's matte bars already read as glass; a sheen would fake
optics), page-wide gradients, shadow stacks.

**Type.** Unchanged ladder, new roles: instruments are mono orange (FRAMES
LEFT) against cream condensed caps (labels); section caps in the shelves are
secondary dim, never louder than a card's name.

## 2. Composition per screen

**Main camera.** Stage-first. No masthead bar: the brand row rides the top of
the face slab; the finder glass is centred in the face the way an LCD sits
centred in a wide body (the housing claims the vertical room exactly as v1's
`finderSlack` did — the claim is face material now, not void); the instrument
row lives in the chin *on the face* (FRAMES LEFT + roll arithmetic left, body
nameplate + loaded can right); the body's edge print sits at the face's foot;
the film edge is a dark well with orange frame numbers; the three thumb
controls float in one island. The page never scrolls; the strip rests above the
thumb zone; no dead band at any viewport in the matrix.

**Viewfinder.** The instrument itself is the engine's per-body drawing and
stays untouched (iron rules: no invented marks, contained feed, bars pure).
v2 changes its presentation: bezel ring, the chin instruments below it, ISO
corner print unchanged. `?hud=full` readouts keep their engine typography.

**Sheets (deck, settings, archive, shelves).** Dark sheets, cream print,
hairline wells, ghost-circle close, cream pill for the active tab, ghost
hairline buttons for secondary actions, cream solid for primary, orange solid
only for the shutter's family (ready/develop). State chips keep their vocabulary
on room-safe inks. The journal and notes become dark wells, not paper on paper.

**Darkroom.** The develop ritual (`#devMask`: stop-bath print + progress bar)
is deliberately pixel-identical between production and v2 — it is the product's
shared instrument, not chrome. It is exempt from the focus-clearance visibility
rule so it stays visible over whatever sheet opened it (v2 bug, fixed).

**Contact sheet.** Paper ritual preserved: lab paper with sprockets and orange
frame numbers, sitting inside the dark room as the one cream object on screen.

## 3. Iron rules held

No crop, no stretch of the sensor feed; no invented finder marks; one fact in
one place (film identity lives in the chin, once); BUILD == CACHE invariant
untouched; `sw.js` SHELL untouched (O9 still open: `ui/mobile.css` must join
SHELL with a BUILD/CACHE bump at production integration); production branch,
deploy config, licensing, Payhip and brand assets untouched; nothing merged,
nothing deployed.

## 4. Evidence

`test/out/` and the zip's `evidence/` carry 390×844 pairs: main, viewfinder
(`?hud=full`), film selector, darkroom (ritual + developed state), archive —
production worktree (master @ 088f01c) versus this branch — plus the new
interface screens (deck, camera bag, settings, film shelf, contact sheet).