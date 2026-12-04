# Plan 2 — Motion Clone Library (HyperFrames-style templates)

**Status: STARTED 3 Dec 2026 — Plan 1 + re-audit cycle are complete and clean. Video #4 (HyperFrames ad) is DONE: all 7 scenes cloned and verified. Video #3 (fomo.family promo) is DONE: 1 scene cloned and verified. Video #1 (crypto spot) is DONE: all 3 scenes cloned and verified. Video #2 (Island) is DONE: all 7 scenes cloned and verified (see docs/PLAN-1-FIX-LOG.md). Catalog total is now 101 templates (66 clips + 35 full, read from the running app — the earlier hand-counted 92 was wrong; see docs/PLAN-1-FIX-LOG.md, "stale label" fix). Next: find more motion-design videos online and clone them the same way.**
Daniel's rule, 3 Dec 2026: "If the system is not polished and well put together, what's the point of adding new templates?" Fix Plan 1 first, then build this.

## The idea

Clone modern motion-design videos **exactly** — backgrounds, motion, timing, easing, everything moving the same — and turn **each scene/frame into an editable template** inside DemoPage, so users can add it to their project and interact with it (swap text, images, brand, device) instead of just watching it.

## The tool: reanimate skill

- **Repo:** `NiazMorshed2007/reanimate` — ★3,115 (verified 3 Dec 2026)
- **What it is:** "A Claude Code skill that reverse-engineers any animation frame by frame, then proves the copy moves the same."
- **Job in this plan:** install the skill, master it, and convert it into DemoPage's own motion-cloning workflow — train the product end to end on it, so cloning a motion design becomes a repeatable pipeline, not a one-off. Verify every clone the way the skill does: frame-by-frame comparison, prove the copy moves the same.

## Reference videos (saved — do not lose these)

All four are in `~/workspace/user/media_library/video/`. Study them when Plan 2 starts.

| # | File | Dur | What it is | Scenes/motion to clone |
|---|---|---|---|---|
| 1 | `5d/5d9ceed376ae971b33f35de7a69fecd2dfc0ae27e73c97ae5b8ea5d7ae38accb.mp4` | 5.7s, 1280×720 | Dark cinematic crypto/fintech spot | Red line chart drawing itself ("But selling means losing"), "Your keys", "Pay anywhere", "You hold Assets" + hand-held iPhone wallet; split-screen quadrants, glossy black orb backgrounds |
| 2 | `d4/d4c5fa1f30811a72866359a99741e18e48c1d57423d339b8ce8c88b5096500a7.mp4` | 21.1s, 1276×720 | "Island — The future of work is on Island" corporate spot | Big stat cards sliding/highlighting in sequence ("16 of the largest Manufacturing Companies", "12 Healthcare & Pharmacy", "12 Retailers") over a pastoral landscape with desk + chair; clean editorial motion |
| 3 | `e5/e53f1c7c4f3e9e50d4d00f1681a520d6c43a91f83ecad33ffdceae500581b99c.mp4` | 4.0s, 1920×1620 | "fomo.family/fomo" crypto trading app promo (screen-record style) | Fast-cut phone mockups with trading activity feeds, "232 referred", rewards "$4,925.70", floating coin icons, "follow" end card |
| 4 | `d4/d42de8bc33d561b11e35b8f5bbcdac53c48821fa2f41c15f5b82151a357d3369.mp4` | 51.3s, 1280×720 | **HyperFrames Studio ad** (hyperframes.studio) | Green balloon "Hyper Effects" 3D type; Instagram Reels editor; comments flying in ("How did you get that hook?", "what app is this??"); "100+ effects" card fan; "Built from videos that went viral"; desktop app walkthrough; "Hyper Effects" end card |

## Method (when Plan 2 starts)

1. **Install + master the reanimate skill.** Read it end to end, run it on video #4 first (the longest, most scenes), and prove the workflow: frame-by-frame reverse-engineer → rebuild as code → verify the copy moves the same.
2. **Convert the skill into the product.** The clone pipeline becomes part of DemoPage's workflow (not a side script): ingest a reference video → extract per-scene motion specs (background, elements, keyframes, easing, timing) → generate an editable template (device, text, images, brand swappable) → verify against the reference.
3. **Clone the 4 saved videos scene by scene.** Every scene becomes its own template in the Templates drawer, named after what it is, with the motion array intact.
4. **Then go find more.** Watch motion-design videos online (product launches, fintech spots, creator-tool ads, kinetic-type pieces), clone each one the same way, and keep adding editable templates. Prioritise: (a) scenes that sell a phone app, (b) kinetic typography, (c) stat/count reveals, (d) 3D device hero shots.
5. **Keep checking while building.** Daniel's instruction: build and keep checking it over and over and over again against the reference — the copy must move exactly like the original.

## Non-negotiables

- Each template must be **editable** (swap the text, the screenshot, the brand, the device) — not a baked video.
- Backgrounds and motion arrays are part of the template, not decoration.
- Verify every clone frame-by-frame (the reanimate proof step). No "looks similar" — it moves the same or it doesn't ship.
- Plan 1 first. No new templates until the system is polished to 80%.

## Editability rule (Daniel, 3 Dec 2026 ~07:31 WAT — answers the §5.8 clip-locking question: NOTHING is locked)

Every single part of every template must be editable — every aspect of the
design, not just the text and the screenshots. The motion itself, the
shapes that form the motions, flat shapes, gradients, every dynamic part:
the user must be able to change it all. Nothing baked, nothing locked,
no preset that cannot be opened up and reworked. This is the hard gate for
every template before it ships: an editability check (list every visual
element in the scene and confirm each one is changeable through the UI)
alongside the frame-by-frame motion check.

**Creative-freedom rule (Daniel, 3 Dec 2026 ~16:31 WAT, after watching the
Plan 2 demo video):** the user must be able to do whatever they want with
a template — literally. Every card is individually editable: click a card
and swap in a different image, add an effect, an icon, or a motion
graphic to that card alone, rearrange the cards, reorganise the animation
itself. A card that is an image card must take a new image; a mosaic of
cards must not be one fused block. If a template's structure blocks any
of that (cards baked into one SVG or group), restructure it — the
editability check fails until each card stands alone and can be reworked.

**Re-verification rule (Daniel, same message):** do not trust the first
pass. Re-watch the original video for every shipped template and compare
again, pixel by pixel, until it matches the reference — the first
verification round missed a real overlap (Funding Count-Up: the "Haven"
logo overlaps "Announcing" and elements at the top/bottom of the logo)
and decorative lines/shapes that sit separate from the design instead of
integrated into it. A template is not done when it is close; it is done
when a fresh comparison against the original finds nothing left to fix.

**Gaps found against this rule in Scene 1 ("Balloon Type + Phone Rise", 3 Dec):**
- The `zoomOut` overlay entrance is a baked preset (scale 2.5→1.0 lives in
  code): the user can pick a different entrance and change easing/speed,
  but cannot edit the zoom's own shape. **FIXED 3 Dec (see
  `.reanimate/hyperframes-ad/spec.md`, "Re-verification after the entrance
  fix"):** entrances decompose into editable keyframe tracks
  (`src/studio/entranceDecompose.js`); picking an entrance — or turning
  Kinetic Motion off, which makes a stored entrance live — stores
  `animation: 'none'` + explicit clips, and overlay clips are first-class
  editable (timeline strips, clip-editor pose fields, capture/split/drag).
  Deliberately not decomposed: 'none', 'typewriter', kinetic overlays (the
  picker is hidden for them, with a note), word/character-animated text
  (the preset drives the progressive reveal, which is not a pose). Re-verified
  live: motion PASS (10 checkpoints, 1px edge-halo diffs only), editability
  PASS (Duration/Scale edits stick and visibly change the motion; strip drag
  retimes; kinetic-off decomposes the dormant fadeUp). Tests 37/37.
- The balloon 3D letters are flat text in the clone (documented residual
  deviation). The type itself IS editable (font/size/color/position), but
  the balloon look is not built as an editable shape at all. A true
  balloon/inflated-letter primitive (extruded or inflated text the user
  can restyle) is a feature to build, not a lock to remove — log it as
  such; do not fake it with a baked effect. **Still open.**
- Backgrounds: the template uses a flat color; wherever a scene's
  background is a gradient (or any dynamic fill), that gradient's stops,
  angle and animation must be editable, same as any other part.

**Scene 2 ("Desk + Comments Burst", video #4 0:05.4–0:12.5) — DONE 3 Dec:**
template `full-clone-desk-comments-burst`, verified in 4 probe rounds
(motion + editability, both pass — see docs/PLAN-1-FIX-LOG.md and
`.reanimate/hyperframes-ad/scene2-spec.md`). Two editability notes from
the build: (1) shape/SVG/bento/chart/drawn overlays silently ignored
scale/opacity keyframes until `demoLayersRenderer.js` was fixed to pass
`animScale`/`animAlpha` through — a scale or fade clip on those layers
looked set but did nothing; (2) the '●' text glyph renders black in every
font, so avatar placeholders are real `circle` shapes. The balloon-letter
primitive (Scene 1) is still the one open feature to build.

**Scene 3 ("Effects Fan · App to Viral Card", video #4 0:12.5–0:20.5) —
DONE 3 Dec:** template `full-clone-effects-fan`, verified in 5 probe rounds
(motion + editability, both pass — see docs/PLAN-1-FIX-LOG.md and
`.reanimate/hyperframes-ad/scene3-spec.md`). The big lesson: **2D overlays
are screen-space — the 3D camera does not move, scale or zoom them** — so
zooms/dives are faked with scale + position clips and the template has no
camera clips. Two more engine lessons: literal opacity must be the resting
value 1 (a clip that does not key a property leaves the literal — 27
literals fixed); `createProjectFromTemplate` now passes `hideDevices`
through (an empty devices array otherwise becomes a default Screenshot
device). Dot-grid helpers `dotGridSvg`/`dotClustersSvg` added; dot sizes
are empirical (dense gap 68, r 14; clusters r 5–8). The balloon-letter
primitive (Scene 1) is still the one open feature to build.

**Scene 4 ("Generate · Bloom · Three Cards", video #4 0:20.5–0:29.9) —
DONE 3 Dec:** template `full-clone-generate-bloom-cards`, verified in 2
probe rounds (motion + editability, both pass — see docs/PLAN-1-FIX-LOG.md
and `.reanimate/hyperframes-ad/scene4-spec.md`). Engine lessons: the
compositor's smart-contrast flips black text on a light card to white
(contrast is computed vs the slide bg — fix is `autoContrast: false`);
a shrink-about-centre clip must scale x AND y; a 'pill' wider than its
card bulges past it; centred labels need `align: 'center'`. Helpers added:
`flowerSvg`, `emblemSvg`, `gradientBgSvg`, `edInOut`. The balloon-letter
primitive (Scene 1) is still the one open feature to build.

**Scene 5 ("Tunnel · Built From Viral", video #4 0:29.9–0:35.9) —
DONE 3 Dec:** template `full-clone-tunnel-built-viral`, verified in 5
probe rounds (motion + editability, both pass — see docs/PLAN-1-FIX-LOG.md
and `.reanimate/hyperframes-ad/scene5-spec.md`). Engine lessons: SVG
stroke width is `(ov.strokeWidth ?? 2.4) × (viewBoxWidth/100)` (the XML
value is ignored — a missing `strokeWidth` turned the grid into a
checkerboard); a full-frame rect scaled > 1 hides its border off-stage;
shapes floor at 36×28 canvas px (probe at 2560×1440 for small shapes);
the path sampler mangles `A` arcs (use M/L + circle/ellipse for icons);
shape strokes are smart-contrasted (set `autoContrast: false` for a
coloured stroke, same as Scene 4's text); a shrink-about-centre clip
must scale x AND y. Helpers added: `gridSvg`, `flowerOutlineSvg`. The
balloon-letter primitive (Scene 1) is still the one open feature to
build.

**Scene 6 ("Globe · Browser · Earth Zoom", video #4 0:35.9–0:40.9) —
DONE 3 Dec 2026.** Template `full-clone-globe-browser-earth` (5.0s,
16:9, dark). "around the" curls off, a globe grows and morphs into an
app icon, a browser window slides in over an Earth photo, the camera
dives into the browser's top-left (crossfade to a close-up), the
browser shrinks away and the camera zooms into Earth with a Dock.
Verified live (5 probe rounds, zero page errors): browser matches
reference frame 0027 at 2.6s, close-up matches frame 0035 at 3.4s,
Earth + Dock + white cursor at 5.0s; every spec row within ±80ms.
Editability: 90 keyframe strips; clip editor shows Duration, From/To
pose, Set Start / Set End. Engine lessons: text is centred on x
regardless of align (compositor.js:818) — left-aligned text x =
left edge + width/2; overlays render in array order (panels first,
cursor last); a loose splice anchor silently moved the cursor into
the NEXT template's cameraAnimations — always verify line position
after a move. Residuals: globe's turn not modelled; browser is a flat
panel; Earth is a procedural SVG.

**Scene 7 ("Desktop App · Hyper Effects", video #4 0:41.0–0:48.1) —
DONE 3 Dec 2026. VIDEO #4 COMPLETE.** Template
`full-clone-desktop-app-hyper-effects` (7.1s, 16:9, dark). Earth
close-up + Dock, the app window dives in (scale + blur close-up),
settles into a macOS desktop with "and in the desktop app" below it,
then shrinks out as a sky-blue photo card grows in, "Hyper Effects"
slides in over it, two blur pulses (5.3–5.8s, 6.2–6.4s), fade to
black at 7.1s. Verified live (3 probe rounds, zero page errors):
dive-in close-up at 0.6s vs frame 0007, settled desktop at 1.8s vs
frame 0019, window shrinking under the growing photo card at 3.4s
vs frame 0035, photo + "Hyper Effects" at 4.1s vs frame 0041, blur
pulse 1 at 5.5s, nearly black at 7.0s vs frame 0071; every spec row
within ±80ms. Editability: 137 keyframe strips; clip editor shows
Duration, From/To pose, Set Start / Set End. Engine lessons: a helper
that builds clips takes the pose as an argument — a separate copy
from the overlay's literal `x:` — so moving an overlay means updating
the literal AND every helper-call argument (the first fix missed the
calls and the shoulders stayed at the old x); a 'pill' is exactly
`boxW` wide (shapesAndClippingEngine.js:234–237), so a shoulder
poking out of its card is a wrong x, not a wider shape. Residuals:
photo card is flat colours + person placeholders, not a photo; Earth
is a procedural SVG; the blur pulses are clip-keyed Gaussian blur,
not a true focus pull. **The video's last 3.2s (48.1–51.3s) are
black — there is no Scene 8. Video #4 is done: 7 scenes, 0–48.1s,
81 templates total in the catalog (58 clips + 23 full, 7 of the
full ones from Plan 2).**

## Video #5 — Creator Studio (apple-creator-studio.mp4, 35.05s, content 0–29.9s)

Full 14-scene map + frame measurements: `.reanimate/creator-studio/spec.md`.
Per-scene specs: `.reanimate/creator-studio/sceneN-spec.md`.

**Scenes 1–3 — DONE 3 Dec 2026.** Scene 1 "Logo Scramble-In"
(`full-clone-logo-scramble-in`, 1.4s); Scene 2 "Content Collage
Burst" (`full-clone-content-collage-burst`, 1.8s); Scene 3 "One ·
Endless Creativity" (`full-clone-one-endless-creativity`, 2.3s).
All verified frame-by-frame + editability. Catalog after Scene 3:
104 templates (66 clips + 38 full).

**Scene 4 ("Dock Strip · Make a Beat", 5.7–7.7s) — DONE 3 Dec 2026.**
Template `full-clone-dock-strip-make-a-beat` (2.0s, 16:9, black).
Dock pill centre-out entrance, 10 glyph icons (centre-out pop),
collapse to the disc, blue-ring zoom to full frame, "Make a beat."
fade-in + scatter. Verified live (5 probe rounds, zero page
errors): 67 keyframe clip bars, 9/9 seeks land, clip editor opens;
frame-by-frame vs ref 0058–0077 (pill mid-entrance at 0.1s, settled
dock at 0.5s, collapse at 1.2s, ring + slate annulus + black hole +
text at 1.4s, text only at 1.5s, fragments at 1.95s). Editability:
every element its own overlay with decomposed keyframe tracks.
Engine lessons (recorded in the template comment + scene4-spec.md):
sizes are per-mille of the shorter side — catalog = ref px × 1.389
for 16:9 (the 0.72 error made the pill too narrow in round 1);
every shape/svg overlay needs an explicit `animation: 'none'` or
the compositor's pro branch multiplies its opacity by animP after
startTime (the centre hole rendered at 27% in round 4 because of
this); SVG math path: stroke width is ov.strokeWidth ×
(viewBox/100), one width per SVG, every filled element needs an
explicit matching stroke. Residuals: pill grow is a uniform scale
(no scaleX keyframes); letter scatter has no rotation; the 10 app
icons are simplified line-art stand-ins; the disc dot renders
larger than the 7px reference (shape floor, see below).

**Scene 5 ("Sequencer Stack", 7.8–9.6s) — DONE 3 Dec 2026.**
Template `full-clone-sequencer-stack` (1.9s, 16:9, black). A DAW
sequencer: green drum track brightens in, then purple bass,
magenta harmony (waveform) and orange vox (waveform) tracks slide
in below it; the stack is a centred column of equal-height rows
that shrinks and reflows upward as tracks arrive (measured stage
table in scene5-spec.md); floating note bars fall into each
arriving track. Verified live (6 probe rounds, zero page errors):
49 keyframe clip bars, 5/5 seeks land, clip editor opens;
frame-by-frame vs ref 0078–0096 (intro strip + floating bars at
0s, bright green track at 0.3s, purple sliding in at 0.7s,
magenta arriving at 1.2s, settled 4-track stack at 1.8s and 1.9s).
Editability: each track = body shape + content SVG + label text
sharing one pose timeline (cs5TrackOverlays); waveforms are seeded
pseudo-random SVG rects; note patterns are measured data arrays.
Engine lessons (recorded in the template comment + scene5-spec.md):
FINAL-FRAME RULE — when the playhead sits exactly on the
template/slide duration, a late-arriving overlay can vanish (the
orange track did at t=1.8 when the duration was 1.8s); extending
overlay durations did NOT fix it, a hold clip did NOT fix it —
making the template duration 0.1s LONGER than the last content
(1.9s here) fixed it, so the settled frame is interior. Apply to
every future template: duration = last content + 0.1s. SHAPE
FLOOR — shape overlays floor at 36×28 canvas px, so any element
smaller than that (the 8×30 floating notes) must be an SVG
overlay, not a shape, or it renders fatter than designed.
Content SVGs use the raster path (each carries a <linearGradient>
for its header band / sheen), so thin grid lines and waveform
bars render exactly. Residuals: strip→full-width entrance is a
cross-fade, not a width wipe; label fontSize fixed at 12 ref px
(ref: 14 early, 10 settled); waveforms are a seeded envelope, not
the reference's real audio; floating notes fall straight down.
Catalog after Scene 5: 106 templates (66 clips + 40 full, read
from the app drawer — never hand-count).

**Scene 6 ("Edit a Video · Filmstrip", 9.7–11.7s) — DONE 3 Dec 2026.**
Template `full-clone-edit-a-video-filmstrip` (2.1s, 16:9, black).
The line "Edit a video." swaps its words, "Edit a" rises into a
purple glow with a typing cursor, the line settles all white, a
filmstrip grows between the words and pushes them apart, the
words fly off, the clip changes, and the strip morphs into a
laptop playing the video. Verified live (5 probe rounds, zero
page errors): 46 keyframe clip bars, 8/8 seeks land, clip editor
opens; frame-by-frame vs ref 0098–0117 (swapped line all white
at 0.1s, glow + grey "video." at 0.3s, cursor before "video." at
0.9s, settled white line at 1.1s, filmstrip up at 1.3s, outdoor
clip + words flying off at 1.6s, laptop scaling in at 1.9s,
settled at 2.1s). Editability: "Edit a" is three text overlays
sharing one pose timeline (blurred violet halo + lavender +
white crossfade copy); the strip is a shape panel + glow border
+ two SVG clip scenes + waveform; the laptop is shapes + one SVG
screen. Engine lessons: a text colour cannot be keyframed — a
colour change is a crossfade between two text overlays (the
white copy flies in white at the swap, fades out as the glow
takes over, fades back in at settle); RASTER PRE-WARM — a
raster-path SVG draws blank on the first render after a
seek-jump into its window (async Image, no re-render on load),
so a late-appearing large raster SVG gets startTime 0 + literal
opacity 0 so its image is cached before its entrance clip.
Residuals: the strip→laptop morph is a crossfade + scale-in, not
a continuous panel morph; the three photo scenes are stylised
flat SVG scenes, not the reference's real photos; the strip
grows as a uniform scale (no scaleX keyframes). Catalog after
Scene 6: 107 templates (66 clips + 41 full, read from the app
drawer — never hand-count).

**Scene 7 ("Take Your Design Anywhere", 11.8–16.0s) — DONE 3 Dec 2026.**
Template `full-clone-take-your-design-anywhere` (4.3s, 16:9,
black). The laptop from Scene 6 stays; its screen becomes a
design app and "Take your design anywhere." is typed inside it
with a weight pulse (bold-huge → thin-huge → small-bold +
selection box), the screen colour-shifts dark → red → magenta
→ green, the laptop morphs into a tablet, the text reflows into
a 4-line cascade, a stylus drops on top, and a hand grabs +
lifts the tablet. Verified live (2 probe rounds, zero page
errors): 55 keyframe clip bars, 10/10 seeks land, clip editor
opens; frame-by-frame vs ref 0119–0160 (bold-huge + cursor at
0.1s, thin-huge weight pulse at 0.3s, small-bold + box at 0.9s,
"Take your" + two boxes at 1.2s, tablet morph + red screen at
1.6s, cascade forming on purple at 2.0s, green fading in at
2.6s, stylus at 3.4s, hand + lift + green cascade settled at
4.3s). Editability: 25 overlays — laptop (lid/base/lip shapes),
tablet (bezel + 5 screen SVGs), 3 "Take" copies crossfaded for
the weight pulse, "your"/"design"/"anywhere." texts, cursor,
4 selection-box SVGs, toolbar, stylus, hand SVG. Engine lessons:
TEXT COLOUR — `makeTextOv` defaults `color` to `#09090B`
(near-black), so always pass an explicit `color: '#FFFFFF'` +
`autoContrast: false` (round 1 rendered all text black);
RASTER CACHE COLLISION — `getTransparentSvgRaster` keys on
`inkColor::length::first-120-chars`, and same-generator SVGs
with equal length collide (purple == green, dark == red-laptop)
— the green screen rendered the purple image. Template-side
fix: a unique `id` on each screen SVG's root element (char ~5),
so every key differs; the engine key itself is weak and a
future fix should key on the full SVG or a hash. Residuals: the
tablet tilt (~−8°) is faked as a lift (no rotation keys); the
hand is a stylised flat SVG, not the reference's real photo;
the weight pulse skips the medium state; the morph is a
crossfade + scale; the type-in is a whole-word fade, not
per-letter. Catalog after Scene 7: 108 templates (66 clips +
42 full, read from the app drawer — never hand-count).

**Scene 8 ("Prompt It · Pixel Dissolve", 16.1–17.7s) — DONE 3 Dec 2026.**
Template `full-clone-prompt-it-pixel-dissolve` (1.7s, 16:9,
black). The tablet from Scene 7 falls away and "Prompt it."
fades in white, then dissolves through three materials —
daisies (35 flowers along the letter skeletons), water (blue
type + seeded bubbles drifting outward), stone (brown type +
crack polylines + dust haze) — with a particle-flare dissolve
at each transition. Verified live (3 probe rounds, zero page
errors): 23 keyframe clip bars, 7/7 seeks land, clip editor
opens; frame-by-frame vs ref 0161–0177 (tablet falling + white
fading in at 0.1s, white at 0.3s, daisies at 0.6s, water +
bubbles at 0.9s, water holding at 1.2s, stone forming at 1.4s,
stone settled at 1.7s). Editability: 17 overlays — black
background shape, tablet outro (bezel + green screen + 4 text
lines), white/water/stone texts, daisy SVG (positions in
`CS8_DAISY_SPOTS`), bubble SVG (seed 31), crack SVG (point
lists in `CS8_CRACKS`), dust SVG, 3 burst SVGs. Engine
lessons: BACKGROUND — a template whose content does not cover
the stage needs an explicit full-stage background shape, or
the base slide's dashboard shows through; FILLOPACITY —
shape `fillOpacity` is a 0–100 percentage (engine divides by
100), so `fillOpacity: 1` is 1% (invisible) — this also exposed
that Scene 7's five shapes were at 1% and not rendering; fixed
all 7 (Scene 7 + 8) to 100 and re-verified Scene 7 (bezel,
laptop base, stylus now solid). Residuals: the three materials
are stylised SVG builds, not the reference's photoreal photos;
the dissolve is a particle flare + crossfade, not a per-pixel
dissolve. Catalog after Scene 8: 109 templates (66 clips + 43
full, read from the app drawer — never hand-count).

**Scene 9 ("Perform It · Launchpad", 17.8–19.4s) — DONE 3 Dec 2026.**
Hands press launchpad pads and "Perform it." types in letter by
letter, each glowing in its own colour (P/e green, r/f/o blue,
r/m purple, i/t/. orange), settling to white; then a cut to
"Loop it.", which scatters and re-forms twice before settling.
Spec: `.reanimate/creator-studio/scene9-spec.md`. Template
`full-clone-perform-it-launchpad`, 1.7s, 28 overlays, 79 keyframe
clip bars (pads 4×4, hands 4+6, Perform letters 10×2, white
"Perfor" 2, Loop letters 7×4, stone outro 3). Verified
frame-by-frame at 0.1/0.3/0.6/0.8/1.0/1.2/1.5/1.7 vs ref
0178–0194 — t=0.8 matches ref 0186 exactly ("Perfor" white,
"m" purple, "it." orange). Editability check: every element is
a separate overlay with its own clips (per-letter text, pads,
hands, stone, cracks, dust). Round 1–4 fixes: text blur 4→2
(blur 4 turned letters into unreadable blobs — keep text blur
≤ 2); the hand SVG redrawn as an open hand with four spread
fingers (the first version read as a rude gesture); the hands
vanishing on a single direct seek to 0.6 is the raster
pre-warm probe artifact, not a template defect (startTime 0,
cached in playback). Residuals: hands are stylised flat SVGs,
not the reference's real photos; the glow is a blur halo, not
true bloom; the pad press is a scale dip (a fill cannot be
keyframed); the Loop scatter offsets are deterministic
approximations. Commit ee3edf9. Catalog after Scene 9: 110
templates (66 clips + 44 full, read from the app drawer — never
hand-count).

**Scene 10 ("Select It · Write It Arc", 19.5–21.2s) — DONE 3 Dec 2026.**
"Select it." fades in grey, lights up lime #C0FF2F L→R, then
cuts to a cursor line; "Write it." types in warm white with an
orange glow, bends into an arc (parabola: the middle letters
rise 10%), and flies off up-right, leaving a teal squiggle.
Spec: `.reanimate/creator-studio/scene10-spec.md`. Template
`full-clone-select-it-write-it-arc`, 1.8s, 31 overlays, 68
keyframe clip bars (Loop outro 1, Select grey 9×2, Select lime
9×2, cursor circle 2, cursor line 4, Write letters 8×3,
squiggle 1). Verified frame-by-frame at 0.1/0.4/0.6/0.8/1.0/
1.3/1.6/1.8 vs ref 0195–0212. Editability check: every element
is a separate overlay with its own clips (per-letter grey and
lime, per-letter Write with arc/fly-off, cursor ring, cursor
line, squiggle). Round 1 fix: the lime letters ghosted against
a single grey line (font kerning vs measured x) — the grey line
is now 9 per-letter overlays at the same x as the lime letters.
Lesson: when a per-letter colour change crossfades over a line,
the base line must be per-letter too. Residuals: the "Write
it." orange glow is a warm tint + blur edge, not true bloom;
the arc is a parabola approximation; the squiggle is a stylised
wavy path; the cursor line stays at a fixed x (the reference
cursor moves right as the letters type). Commit 8372ee9.
Catalog after Scene 10: 111 templates (66 clips + 45 full,
read from the app drawer — never hand-count).

**Scene 11 ("Scrap It · Trash Bin", 21.3–23.3s) — DONE 3 Dec 2026.**
"Scrap it." + a trash bin fade in; a crumpled paper ball hops
up and drops into the bin; the bin fills with colourful
crumpled paper. Spec: `.reanimate/creator-studio/scene11-spec.md`.
Template `full-clone-scrap-it-trash-bin`, 2.2s, 10 overlays,
11 keyframe clip bars (squiggle outro 1, Scrap text 1, bin 1,
paper ball 4, fill blobs 4×1). Verified frame-by-frame at
0.1/0.5/1.0/1.3/1.6/2.1/2.2 vs ref 0213–0233. Editability
check: every element is a separate overlay with its own clips
(text, bin SVG, paper ball SVG, 4 coloured fill blobs).
Round 1–3 fixes: the fill blobs stuck out of the bin (shrunk
83→55, tucked inside the rim); the BLUE fill blob vanished at
exactly t=2.1 (present at 2.05) — the compositor excludes an
overlay when `time > start + duration` and 1.4+0.7 =
2.0999… in floating-point, but extending the blob's duration
alone did NOT fix it; extending the TEMPLATE duration to 2.2
(and the background/text/bin windows to 2.2) did. Lesson:
never let an overlay window — or the template itself — end
exactly on a frame you need to show; keep 0.1s of headroom
past the last content. Residuals: the paper ball and bin fill
are stylised SVGs, not the reference's real crumpled paper;
the paper's hop arc is approximated from 3 frames. Commit
84c6320. Catalog after Scene 11: 112 templates (66 clips +
46 full, read from the app drawer — never hand-count).

**Scene 12 ("Move · Upscale · Share", 23.4–25.8s) — DONE 3 Dec 2026.**
Three beats in one: "Move it." tumbles in scattered and
settles (a crosshair flashes at 24.0); "Upscale it." wipes in
over it ("Ups" lime #AFEB28, a vertical edge sweeps L→R);
"Share it." scatters in blue, then dissolves into 8 blue paint
strokes that fly apart. Spec:
`.reanimate/creator-studio/scene12-spec.md`. Template
`full-clone-move-upscale-share`, 2.5s, 40 overlays, 73 keyframe
clip bars (bin outro 1, Scrap outro 1, Move letters 7×2,
crosshair 2, wipe edge 3, Upscale letters 10×2, Share letters
8×2, strokes 8×2). Verified frame-by-frame at
0.1/0.3/0.6/1.1/1.5/1.9/2.2/2.4/2.5 vs ref 0234–0258.
Editability check: every element is a separate overlay with its
own clips (per-letter Move/Upscale/Share, wipe edge, crosshair,
8 paint strokes). Round 1 fix: the final frame was pure black
(the strokes faded to 0 exactly at 2.5) — the fling now ends at
opacity 0.15 so the last frame shows the dispersed strokes.
Residuals: the wipe is a per-letter reveal + moving edge, not a
true mask wipe; the paint strokes are stylised blue blobs; the
tumble has no rotation; the crosshair is a simple + shape.
Commit 13e4ac9. Catalog after Scene 12: 113 templates (66
clips + 47 full, read from the app drawer — never hand-count).

**Scene 13 ("Get It · Price", 25.9–27.2s) — DONE 3 Dec 2026.**
"Get it for " appears white; the price "$12.99/mo." types in
one rainbow colour per glyph (sampled: red/yellow at 26.4,
blue at 26.5), then settles to white by 27.2. Spec:
`.reanimate/creator-studio/scene13-spec.md`. Template
`full-clone-get-it-price`, 1.4s, 33 overlays, 42 keyframe clip
bars (strokes outro 4×1, "Get it for " 8×1, rainbow price
10×2, white price 10×1). Verified frame-by-frame at
0.1/0.4/0.6/0.8/1.1/1.4 vs ref 0259–0272 — the rainbow
type-in and the staggered L→R settle to white both match.
Editability check: every element is a separate overlay with
its own clips (per-letter white, per-letter rainbow, per-letter
white price, 4 stroke outros). No round-1 defects. Residuals:
the rainbow is one colour per glyph (a stepped rainbow, not a
continuous gradient); the settle timing is approximated
(rainbow visible 26.4–26.5, white by 27.2). Commit f800abe.
Catalog after Scene 13: 114 templates (66 clips + 48 full,
read from the app drawer — never hand-count).

**Scene 14 ("App Stack · Lockup", 27.3–29.9s) — DONE 3 Dec 2026.**
The app stack cascades in (four generic DemoPage apps, each
with a rounded-square icon and its own colour, the middle row
the largest), then resolves into the final lockup (the white
circle mark + "Creator Studio", exactly Scene 1's lockup, so
Scenes 1 and 14 bookend the video). Spec:
`.reanimate/creator-studio/scene14-spec.md`. Template
`full-clone-app-stack-lockup`, 2.7s, 11 overlays, 19 keyframe
clip bars ("Get it" outro 1, app rows 4×2×2=16, lockup mark 1,
lockup text 1). Verified frame-by-frame at 0.1/0.5/1.0/1.6/2.0/2.7
vs ref 0273–0299. Editability check: every element is a
separate overlay with its own clips (4 icon+name rows, the
"Get it" outro, the lockup mark and text). App names
genericised to DemoPage apps (Clip Studio, Motion, Pixel
Studio, Page Flow). Round 1 fix: the names shared one centre
x, so the widest ("Pixel Studio") overlapped its icon — each
row now has its own text centre x. Probe fix (shared tooling):
verify.cjs now re-checks for the late modal right before the
drawer click (three straight runs had failed there). Residuals:
the stack is a clean vertical stack, not a 3D carousel; the
app icons are simple generic glyphs, not the reference's real
app icons. Commit e14e2f0. Catalog after Scene 14: 115
templates (66 clips + 49 full, read from the app drawer —
never hand-count).

**VIDEO #5 COMPLETE 3 Dec 2026.** All 14 scenes cloned
(Logo Scramble-In, Content Collage Burst, One · Endless
Creativity, Dock Strip · Make a Beat, Sequencer Stack, Edit a
Video · Filmstrip, Take Your Design Anywhere, Prompt It ·
Pixel Dissolve, Perform It · Launchpad, Select It · Write It
Arc, Scrap It · Trash Bin, Move · Upscale · Share, Get It ·
Price, App Stack · Lockup). Catalog now 115 templates (66
clips + 49 full). Next: video #6 Nothing Ear, then video #7
Slack Work Simplified.

## Video #6 — Nothing Ear (nothing-ear-note.mp4, 25.13s, 1280×720)

Full 11-scene map + frame measurements: `.reanimate/nothing-ear/spec.md`.
Per-scene specs: `.reanimate/nothing-ear/sceneN-spec.md`.
A slow, cinematic 3D product film: a dark metal earbuds case + two
buds, no text, no voiceover — slow camera drifts, LED pulses, a
buds-rise, an exploded view and a reassemble. The product is built
as procedural SVG art (the case/buds are not in DemoPage's 3D device
library); rotation is faked with scale/position clips and crossfades.
Measurement note: global PIL bboxes are useless here (dark-on-dark
+ grey gradient floor) — measurements are sheet reads + targeted
local scans + full-frame reads (frames 0001, 0027, 0098, 0105).

**Scene 1 ("Case Corner · LED Pulse", 0.0–1.2s) — DONE 3 Dec 2026.**
Template `full-clone-case-corner-led` (1.3s, 16:9, black). The case
corner fills the frame; the LED pill on the front face stays lit
while the whole case drifts right +2.7% (measured: top edge
highlight (586,160) → (620,160) over 1.2s). Spec:
`.reanimate/nothing-ear/scene1-spec.md`. Verified live (2 probe
rounds — round 1 failed on the known late-modal drawer-click
flake, retry passed): 3 keyframe clip bars, 3/3 seeks land, clip
editor opens, zero page errors; LED drift measured +2.8% (spec
+2.7%), LED position exact (0.582 of width). Editability: 4
overlays (background, case body SVG, LED pill, brand text).
Residuals: the case is a flat 2D illustration, not a 3D model;
the brand mark is plain Geist, not the reference's dotted-matrix
face; the LED pill is solid, not the 3-segment pill. Commit
e45288f. Catalog after Scene 1: 116 templates (66 clips + 50
full, read from the app drawer — never hand-count).

**Next:** video #6 Scene 2 "Case Edge · LED Strip" (1.3–2.5s) —
REBUILT + VERIFIED 4 Dec 2026 (see below).

**Scene 2 ("Case Edge · LED Strip", 1.3–2.5s) — REBUILT + VERIFIED
4 Dec 2026.** Template `full-clone-case-edge-led-strip` (1.3s,
16:9, black→grey). The first spec and the WIP commit ea68d30 were
wrong on every count (re-measured 4 Dec from frames at
1.3–2.5s): the shot PANS DOWN the case edge — LED pill rides
frame y 120 → 347 (linear, ~189 ref px/s), the sheen band rides
down with it (subject y ~−27), the panels' gradient is
subject-fixed and dims ~20%, the background is STATIC; the dots
do NOT fade (the fixed strip box tracked the panel dimming as
the pill moved out of it) — they stay white 255, and dot 3
switches on between 1.6–1.7s; there is NO silver edge strip
(x<310 is background). Rebuilt: tall panels SVG (subject
−223..737, y −14.3 → +16.7, opacity 1 → 0.8), separate sheen
SVG, LED slot + 3 dot shapes (dot 3 = unlit + lit copies),
`aspectRatio: 'youtube-16-9'` (the WIP rendered 4:3).
Verified live (verify.cjs + canvas-shot, zero page errors):
9 keyframe clip bars, 3/3 seeks land, clip editor opens;
pill centre y within ±1 ref px at t=0/0.6/1.2 (121/233/346 vs
ref 120/234/347), 2 lit dots at t=0, 3 lit at t=0.6/1.2,
seam dark (10–13), panel brightness within ±8. Editability:
8 overlays, each with its own clips. Residuals: panels are
flat 2D, the dim is an opacity clip (blends the panel bottom
toward the light floor), the sheen is a flat soft-edged band.
Spec: `.reanimate/nothing-ear/scene2-spec.md` (corrected).
Catalog after Scene 2: 117 templates (66 clips + 51 full, read
from the app drawer — never hand-count).

**Next:** video #6 Scene 3 "Talk Button · Red Dot" (2.6–4.4s) —
DONE 4 Dec 2026 (see below).

**Scene 3 ("Talk Button · Red Dot", 2.6–4.4s) — DONE 4 Dec 2026.**
Template `full-clone-talk-button-red-dot` (1.9s, 16:9). Diagonal
case corner: the whole case slides down-left as it slowly turns
(red dot (760,323) → (495,459), linear, measured; every case
overlay shares the (−20.7,+18.9) slide); the 3D turn is faked
as a crossfade (USB-C strip → wide panel 0.6–1.2s) and the bud
well turns away (fades 0.9–1.5s). Verified live (verify.cjs +
canvas-shot, zero page errors): 11 keyframe clip bars, 3/3
seeks land, clip editor opens; red dot centre exact at t=0/0.9/
1.8; TALK letter boxes within 9px at t=0; USB zone mean R
52/87/118 vs ref 78/132/142. Editability: 11 overlays, each
with its own clips. Residuals: flat 2D case (no true turn —
TALK pill ends ~45px too far left, right face does not widen,
second bud well top-right not modelled). Spec:
`.reanimate/nothing-ear/scene3-spec.md`. Catalog after Scene 3:
118 templates (66 clips + 52 full, read from the app drawer —
never hand-count).

**Next:** video #6 Scene 4 "Buds Float · Settle" (4.5–6.0s) —
DONE 4 Dec 2026 (see below).

**Scene 4 ("Buds Float · Settle", 4.5–6.0s) — DONE 4 Dec 2026.**
Template `full-clone-buds-float-settle` (1.6s, 16:9). Two buds
seated in their wells, seen from above. The spec map's "buds
float / slowly rotating" was wrong — the composition is STATIC
(well-rim centroids stable within ~13px); the motion is a LIGHT
RAMP (case surface 52 → 160, opacity 0.30 → 1.0 inOutQuad)
with the cavities catching the light late (wells 0.15 → 1.0,
buds 0 → 1.0). Verified live (verify.cjs + canvas-shot, zero
page errors): 5 keyframe clip bars, 3/3 seeks land, clip editor
opens; surface 46/98/151 vs ref 52/~114/160, bud 40/87/114 vs
ref 1/70/101. Editability: 6 overlays, each with its own clips.
Residuals: wells are tilted ellipses, not true teardrops; buds
are dome + tip + ring, not 3D; the ramp is an opacity crossfade.
Spec: `.reanimate/nothing-ear/scene4-spec.md`. Catalog after
Scene 4: 119 templates (66 clips + 53 full, read from the app
drawer — never hand-count).

**Next:** video #6 Scene 5 "Buds Dock · Case Recedes" (6.1–7.9s) —
DONE 4 Dec 2026 (see below).

**Scene 5 ("Buds Dock · Case Recedes", 6.1–7.9s) — DONE 4 Dec 2026.**
Template `full-clone-buds-dock-case-recedes` (1.9s, 16:9). A
dramatic zoom-out from the wells close-up to the full open case,
small in frame, front-on, on a grey floor. Measured from frames
at 6.1/6.5/6.9/7.5/7.9s: L well (300,400) → (340,345) → (565,330)
→ (550,270), width 520 → 460 → 190 → 140 (scale 1.0 → 0.88 →
0.37 → 0.27, slow-fast-slow). Faked as a two-group crossfade
(Scene 7 morph pattern): Group A (Scene 4 close-up art) scales
1.0 → 0.87 and fades out 0.5–0.9s; Group B (wide case drawn at
the 7.9s pose — top slab x 430–850 y 220–390, lid seam, front
face y 402–480 with TALK pill ~(740,455) and red-dot pill
~(800,455)) scales 1.25 → 1.0 and fades in 0.5–0.9s; the front
details are separate overlays scaled about the group centre
(640,350), fading in later (0.8–1.2s). An opaque black shape
under everything — the first crossfade leaked the base slide's
dashboard through the semi-transparent overlays. ENGINE FINDING:
an overlay WITH clips is HIDDEN whenever no clip is active
(gap = hidden, not literal values) — the first build's 0.3–0.5s
gap rendered t=0.4/0.5 all black; clips must be contiguous
(hold clips where nothing moves). Same finding implies a latent
Scene 3 defect (bud-well and USB overlays hidden before their
clips start at 0.9/0.6s) — left for the fix phase. Verified live
(verify.cjs + canvas-shot, zero page errors): 21 keyframe clip
bars, 4/4 seeks land (0/0.5/0.9/1.8s), clip editor opens;
t=0 close-up = Scene 4 end frame, t=0.4 wells slightly shrunk
(matches ref 6.5s), t=0.7 mid-crossfade reads as a zoom blur,
t=1.8 wide case in the right place/size with TALK + red dot
(matches ref 7.9s). Editability: 13 overlays, each with its own
clips. Residuals: flat 2D case, no true 3D turn; mid-crossfade
double image; wide-shot wells are plain ellipses; brand mark
omitted at the wide shot. **Fix 4 Dec 2026 (commit e50db01):**
Group A durations 0.9 → 1.9 — the opening frame was black (an
overlay whose duration equals its last clip's endTime is hidden
at t=0; see Scene 6). Spec:
`.reanimate/nothing-ear/scene5-spec.md`. Catalog after Scene 5:
120 templates (66 clips + 54 full, read from the app drawer —
never hand-count).

**Next:** video #6 Scene 6 "Case Opens · Buds Rise" (8.0–9.7s) —
DONE 4 Dec 2026 (see below).

**Scene 6 ("Case Opens · Buds Rise", 8.0–9.7s) — DONE 4 Dec 2026.**
Template `full-clone-case-opens-buds-rise` (1.8s, 16:9). Two beats:
the lid swings open (closed slab → vertical panel, top edge rising
with the hinge fixed at y ~290) and the buds sit revealed in the
tray; then the buds rise out and float, tilted, as the camera
pushes in and the lid turns to glass. Measured from frames at
8.0/8.4/8.8/9.2/9.7s: lid closed x 480–790 y 215–350; lid open
y 175–290 → 150–290 → 130–290; body tray x 470–810 y 290–420,
front face y 420–490, TALK (760,465), red dot (800,465); buds
seated L ear tip (520,350) + stem (600,350), R ear tip (760,350)
+ stem (680,350); buds risen L centre (535,400) tilted +40°,
R centre (740,450) tilted +15°; glass lid x 480–800 y 340–650.
Faked with a lid crossfade 0–0.4s, a hinge-scale grow 0.4–1.2s,
a seated→tilted bud crossfade 1.2–1.5s, and a body scale 1 → 1.35
+ drop 1.2–1.8s (TALK / red dot ride the same transform).
ENGINE FINDINGS (new): (1) full-stage viewBox SVGs anchor on the
viewBox centre — the overlay's x/y positions (640,360), not the
drawn art; the first build rendered the lid cut off at the top and
the buds outside the tray until the overlays were re-centred on
(0,0); rotation is about the overlay centre, so rotating art needs
a tight viewBox (the buds use 180×120); (2) an overlay whose
`duration` exactly equals its last clip's `endTime` is hidden at
exactly t=0 — Scene 6's lid-closed and Scene 5's Group A both had
black opening frames until their durations were extended to the
template duration (Scene 5 fixed in commit e50db01); always set
overlay duration to the template duration; (3) positive rotation
is clockwise — the L bud needed +40°, not −40°. Verified live
(verify.cjs + canvas-shot, zero page errors): 25 keyframe clip
bars, 5/5 seeks land (0/0.4/0.8/1.2/1.7s), clip editor opens;
t=0 closed case, t=0.8 lid open with buds seated, t=1.7 buds
risen and tilted with the glass lid behind (all match the ref).
Editability: 14 overlays, each with its own clips. Residuals:
flat 2D lid swing; buds are ear-tip + stem + red dot, not 3D;
glass lid is a flat panel; the risen L bud's tilt is approximate.
Spec: `.reanimate/nothing-ear/scene6-spec.md`. Catalog after
Scene 6: 121 templates (66 clips + 55 full, read from the app
drawer — never hand-count).

**Next:** video #6 Scene 7 "Earbud Hero · Slow Turn" (9.8–11.9s) —
DONE 4 Dec 2026 (see below).

**Scene 7 ("Earbud Hero · Slow Turn", 9.8–11.9s) — DONE 4 Dec 2026.**
Template `full-clone-earbud-hero-slow-turn` (2.2s, 16:9). One bud
turns on its vertical axis: 3/4 view → frontal (ear-tip ring, stem
front with white dot and dotted label) → side view (ear-tip dome
left, finned driver circle right). Measured from frames at
9.8/10.3/10.8/11.4/11.9s. Faked with three state SVGs crossfaded
(A→B 0.3–0.8s, B→C 1.6–2.1s) over a slow shared push-in (scale
1.0 → 1.08, y 0 → −2%, interpolated identically across the states
so the bud does not jump size). The stem's dotted label is
genericised to NOTE (1) as a separate rotated text overlay whose
y follows the bud's scale about (0,0). Verified live (verify.cjs +
canvas-shot, zero page errors): 9 keyframe clip bars, 4/4 seeks
land (0/0.5/1.2/2.1s), clip editor opens; t=0 three-quarter view,
t=1.2 frontal, t=2.1 driver side (all match the ref). Editability:
6 overlays, each with its own clips. Residuals: flat 2D turn; the
dome is flat white with no shading or blur; the driver fins are
schematic; the housing crescent needed two reshapes before it read
as one bud. Spec: `.reanimate/nothing-ear/scene7-spec.md`.
Catalog after Scene 7: 122 templates (66 clips + 56 full, read
from the app drawer — never hand-count).

**Next:** video #6 Scene 8 "Exploded View · Driver · Reassemble" (12.0–14.9s) —
DONE 4 Dec 2026 (see below).

**Scene 8 ("Exploded View · Driver · Reassemble", 12.0–14.9s) — DONE 4 Dec 2026.**
Template `full-clone-exploded-view-driver-reassemble` (3.0s, 16:9).
The bud flies apart (tip left, driver centre, shell + stem right),
the driver holds alone as the hero, then the parts fly back and the
bud reassembles. Measured from frames at 12.0/12.5/13.0/13.5/14.0/
14.5/14.9s. Five part overlays (tight viewBoxes) fly on x/y +
opacity clips; the driver is the through-line (centres 0–0.5s,
holds 0.5–1.5s, moves left, fades out 2.0–2.5s); a whole-bud
overlay crossfades in 2.5–2.9s as the parts fade out. ENGINE
FINDINGS (new): (1) the compositor ignores `transform` on SVG
elements — rotated rects do not render; diagonal fins must be
`<polygon>` points in absolute coordinates; (2) `<g>` presentation
attributes (fill/stroke) are ignored — set them on each element;
(3) stroke width scales with the viewBox — `<line>` fins did not
render in a tight 300-unit viewBox (sub-pixel) while the same
lines rendered in a 1280-unit viewBox (Scene 7); use filled
shapes, not strokes, for fine detail in tight viewBoxes. Verified
live (verify.cjs + canvas-shot, zero page errors): 19 keyframe
clip bars, 4/4 seeks land (0/1.0/2.0/2.9s), clip editor opens;
t=0 exploded, t=1.0 driver hero with bright radial fins, t=2.9
reassembled bud (all match the ref). Editability: 7 overlays,
each with its own clips. Residuals: flat 2D parts; the driver
does not slowly turn during its hold; 8 bold fin spokes, not the
ref's ~20 fine fins; the shell is a plain dark blob. Spec:
`.reanimate/nothing-ear/scene8-spec.md`. Catalog after Scene 8:
123 templates (66 clips + 57 full, read from the app drawer —
never hand-count).

**Scene 9 ("Case Corner · Ports · LEDs", 15.0–17.1s) — DONE 4 Dec 2026.**
Template `full-clone-case-corner-ports-leds` (2.2s, 16:9).
Close-up of the case corner: TALK + red dot on the left face,
USB-C port + mic holes on the right face, printed text on the
dark bottom panel. The case turns a touch toward the camera
(shared drift x +1.5%, scale 1.0 → 1.02) and the two corner
LEDs switch on (top green, bottom red) between 0.5s and 1.0s.
Measured from frames at 15.0/15.5/16.0/16.5/17.1s. The case is
one full-stage SVG of flat polygons (no transform — Scene 8
finding); TALK pill/text, red-dot pill, red dot are separate
overlays sharing the drift clip; the LEDs are unlit grey copies
with lit green/red copies fading in 0.5–1.0s. Verified live
(verify.cjs + canvas-shot, zero page errors): 13 keyframe clip
bars, 3/3 seeks land (0/1.0/2.1s), clip editor opens; canvas vs
ref (connected-component measurement): TALK pill (444,431) vs
ref (430,430), red-dot pill (576,370) vs ref (560,370), USB
strip (1009,442) vs ref ~(1000,435), green LED (674,319) vs ref
(655,320), red dot exact (559,360), corner edge at ref 677 vs
ref ~660–700; LEDs off at t=0, on at t=1.0/2.1. Editability: 12
overlays, each with its own clips. Residuals: flat 2D faces (no
brushed-metal texture, no true 3D turn); printed text is three
grey bars; mic holes are plain dark discs, not mesh. Spec:
`.reanimate/nothing-ear/scene9-spec.md`. Catalog after Scene 9:
124 templates (66 clips + 58 full, read from the app drawer —
never hand-count).

**Scene 10 ("Case Edge · Recede · Flip", 17.2–20.0s) — DONE 4 Dec 2026.**
Template `full-clone-case-edge-recede-flip` (2.9s, 16:9).
The case recedes (scales down) and flips forward toward the
camera, revealing its white bottom panel with two bud wells.
Measured from frames at 17.2/18.5/20.0s. Two states (Scene 7
pattern): A = the big frontal case at 17.2s (top slab, lid seam,
port strip with USB-C slot + two mic holes, bottom rim),
shrinking 1.0 → 0.27 as it recedes and fading out 0.9–1.9s;
C = the small flipped case at 20.0s (thin top face, port strip,
white bottom panel with two dark wells + printed marks),
fading in 0.9–1.9s. Verified live (verify.cjs + canvas-shot,
zero page errors): 6 keyframe clip bars, 3/3 seeks land
(0/1.3/2.8s), clip editor opens; t=0 big frontal case (matches
ref 17.2s), t=1.3 mid-crossfade double image at ~0.5 scale with
the bottom panel appearing (matches ref 18.5s), t=2.8 small
flipped case with white bottom panel and two wells (matches ref
20.0s). Editability: 4 overlays, each with its own clips.
Residuals: flat 2D flip (crossfade, no true 3D rotation);
mid-crossfade double image; wells are plain dark ellipses.
Spec: `.reanimate/nothing-ear/scene10-spec.md`. Catalog after
Scene 10: 125 templates (66 clips + 59 full, read from the app
drawer — never hand-count).

**Scene 11 ("Floating Case · Bud Rise · Settle", 20.1–25.1s) — DONE 4 Dec 2026.**
Template `full-clone-floating-case-bud-rise-settle` (5.1s, 16:9).
The final scene: the open case floats above a grey floor with a
soft shadow, one bud risen above its well; it turns front-on
with both buds seated, then closes and settles as the closed
case with its two domes on top and the brand mark at the
bottom-left. Measured from frames at 20.1/21.0/22.0/23.0/25.0s.
Three states (Scene 7 pattern): A (20.1s) → B (21.0s) 0.5–1.2s,
B → C (23.0s) 1.5–2.2s, C settles with a slow push-in (scale
1.0 → 1.05, y 0 → −1%) 2.2–5.0s. The floor + shadow is a shared
static SVG; the brand mark is a separate text overlay ("NOTE",
genericised) whose settle clip follows the case's scale about
the stage centre. Verified live (verify.cjs + canvas-shot, zero
page errors): 14 keyframe clip bars, 4/4 seeks land
(0/0.8/1.8/5.0s), clip editor opens; t=0 open case with a
seated bud and a risen bud with red dot (matches ref 20.1s),
t=0.8 mid-crossfade A→B, t=1.8 mid-crossfade B→C reading as the
case closing, t=5.0 closed case with two domes + NOTE mark
(matches ref 25.0s; case bbox 501–777 × 230–469 vs ref 510–770
× 240–470). Editability: 6 overlays, each with its own clips.
Residuals: flat 2D turn/close (crossfades, no true 3D); the
domes are round ellipses, not tilted teardrops; the TALK
letters are omitted on the small front face; mid-crossfade
double images. Spec: `.reanimate/nothing-ear/scene11-spec.md`.
Catalog after Scene 11: 126 templates (66 clips + 60 full,
read from the app drawer — never hand-count).

**Video #6 (Nothing Ear) is now COMPLETE — all 11 scenes cloned and probe-verified.**

## Video #7 — Slack "Work Simplified" (slack-work-simplified.mp4, 53.79s, 1280×720, 24fps)

Flat-illustration ad: one continuous camera pan right through a
huge illustrated world (parallax: foreground moves faster than
background). Palette sampled from frames: purple `#422446`, gold
`#E3AE06`, teal `#74D5DB`, magenta `#D1005E`. No hard cuts —
scenes are time ranges over the one continuous pan. Full scene
map: `.reanimate/slack/spec.md`. Per-scene specs live there too.

**Scene 1 ("Alarm Phone · Morning Hand", 0–6.5s) — DONE 4 Dec 2026.**
Template `full-clone-alarm-phone-morning` (6.1s, 16:9). Fade in
from solid purple (1.2–1.5s); a gold hand holds a teal phone on
a 45° purple/white diagonal split (edge x = 894 − y, measured);
glass of water + gold sun at right; the phone shows "6:00 /
Alarm!" with slider + green dot, then crossfades at 3.5–3.8s to
a notification list (8 new chats / 17 new emails / 3 new texts /
6 meetings today / 2 missed calls / 5 new comments) that scrolls
up ~110 ref px by 6.0s. Parallax pan is an ease-in (inQuad):
phone/hand −16.5%, glass −11.3%, sun −4%, split −12% — measured
phone left edge 497 (2s) → ~432 (4s) → 267 (6s). Verified live
(verify.cjs + canvas-shot, zero page errors): 142 keyframe clip
bars, 6/6 seeks land (0/1.4/2/3.6/4.5/6s), clip editor opens;
canvas vs ref: phone teal (405,57)–(765,619) vs ref ~(420,60)–
(770,600); split edge 820 @ y=5 and 298 @ y=470 vs ref 894−y
(894/174); sun gold x 917–1279 y 5–333 vs ref centre (1170,80)
r 250; t=0 solid purple; t=6 cards match (top card "17 new
emails", "8 new chats" just scrolling off). Editability: 29
overlays, each with its own clips; every notification card is
its own shape + text + icon (individually editable). Engine
lessons: clip x/y are ABSOLUTE poses, not deltas — a clip's
from/to must include the overlay's literal base position (the
first build's cards jumped to x=0); the pan accelerates, so the
scroll is split into two linear segments (x follows the ease
curve, y stays linear). Residuals: hand/thumb/magenta are
stylised flat polygons (thumb capsule approximated, magenta
sleeve right edge ~67px short); the phone's thin outline is a
separate polygon, not a true 3D slab edge. Catalog after Scene 1:
127 templates (66 clips + 61 full, read from the app drawer —
never hand-count).

**Next:** video #7 is now COMPLETE — all 10 scenes cloned and probe-verified (Scenes 1 + 10 by Worker I, Scenes 2–9 by Worker J).

**Scene 9 ("White Drift · Clouds", 44–48s) — DONE 4 Dec 2026.**
Template `full-clone-white-drift-clouds` (4.0s, 16:9). The golden
hill drifts left with three people working at an outdoor desk
(teal woman, white-shirt man with laptop, magenta woman drinking)
under floating "S" notification cards; a teal curve, a gold frame
outline, a cloud and leaf outlines drift through the white field.
Measured from frames at 45/47s. Verified live (verify.cjs +
canvas-shot, zero page errors): 14 keyframe clip bars, 3/3 seeks
land (1/3/3.9s), clip editor opens; canvas vs ref: t=3 magenta
dress (426,490) vs ref (427,491) and teal woman (228,292) vs ref
(229,294) — exact; t=1 hill gold (94,120)–(622,356) vs ref
(98,118)–(590,354) and teal woman exact. Editability: 6 overlays,
each with its own clips (hill, desk, cards, curve/frame/cloud,
leaves). Residuals: at t=1 the magenta woman sits ~69 ref px left
of the ref (she is at a slightly different depth than the teal
woman, who lands exactly); the fourth "S" card at the right edge
at 45s is omitted. Catalog after Scene 9: 136 templates (66 clips
+ 70 full, read from the app drawer — never hand-count).

**Video #7 (Slack "Work Simplified") is now COMPLETE — all 10 scenes cloned and probe-verified.**

**Scene 8 ("Hillside Work · Outdoor Desks", 38–44s) — DONE 4 Dec 2026.**
Template `full-clone-hillside-work-outdoor-desks` (6.0s, 16:9). A
tablet with the channel list (teal sidebar with checkboxes, message
rows, file/chat/doc/video cards, input bar, green dot, gold hands)
slides in from the right and is swiped left by a gold hand; a
golden hill rises with a walking man (white shirt, green pants),
a woman working at an outdoor desk under floating "S" notification
cards, plants and leaf outlines; the blue hill and gold sun from
Scene 7 pan off left. Measured from frames at 39/41/43s. Verified
live (verify.cjs + canvas-shot, zero page errors): 10 keyframe clip
bars, 3/3 seeks land (1/3/5s), clip editor opens; canvas vs ref:
t=3 tablet full with channel list matches frame 41; t=5 tablet
exiting (frame right edge canvas 393–410 vs expected ~409), gold
hill + woman teal (14264 px) + walking man white (6420 px on gold)
match frame 43. Editability: 5 overlays, each with its own clips
(blue hill, gold hill, tablet, swipe hand). Residuals: the swipe
hand is a separate overlay from the tablet's hands (it tracks the
tablet's right edge, ~250 ref px off the ref hand at 43s); the
walking man's white shirt is partly invisible against the white
sky above the hill. Catalog after Scene 8: 135 templates (66 clips
+ 69 full, read from the app drawer — never hand-count).

**Scene 7 ("Tablet Swipe · Hillside", 32–38s) — DONE 4 Dec 2026.**
Template `full-clone-tablet-swipe-hillside` (6.0s, 16:9). The
hand-held phone shows the four-colour mark full-screen (gold/green/
magenta quadrants + white centre + "S"), then crossfades to the
channel list (teal header, "S"-icon rows) as it pans left and off;
a big screen with text lines, a man seen from behind (teal shirt,
gold hair), a woman at a desk and a walking man (white shirt, green
pants) appear over a blue hill and gold sun with plants and a cloud.
Measured from frames at 33/35/37s. Verified live (verify.cjs +
canvas-shot, zero page errors): 18 keyframe clip bars, 3/3 seeks
land (1/3/5s), clip editor opens; canvas vs ref: t=1 S phone centre
with mark; t=3 crossfade mid-point, manback shirt teal (407,297)–
(589,473), walker panel (745,133)–(797,238); t=5 hill teal
(392,236)–(837,409) vs expected (393,230)–(838,408), sun gold
(550,120)–(669,243). Engine lesson (new): `<text>` inside an SVG
overlay does NOT render in the compositor — the "S" was invisible
(0 dark px in the square) until it was rebuilt as a real text
overlay (1036 dark px after the fix). The same applies to the small
"31" glyphs in Scenes 3/6 and the "S" on Scene 6's mark tile (all
still read as cards/tiles without the glyph). Editability: 7
overlays, each with its own clips (hills/screen, woman, man from
behind, S phone, list phone, "S" letter). Residuals: the crossfade
mid-point shows a double phone image (as in the ref's fast pan);
the walking man glides with the hills group. Catalog after Scene 7:
134 templates (66 clips + 68 full, read from the app drawer —
never hand-count).

**Scene 6 ("Channel List · Calm Desk", 27–32s) — DONE 4 Dec 2026.**
Template `full-clone-channel-list-calm-desk` (5.0s, 16:9). The
purple wall pans through with two teal diagonal panels at different
parallax depths (A −31% then −60%, B −18% then −45%); four workers
sit calmly at a white table with small envelope/chat/video cards
and a tilted calendar "31"; a teal phone with a 15-tile app grid
(video/mail/chat/list + the four-colour "S" tile, red dots, green
home dot, gold hand) enters from the right. Measured from frames at
29/31s. Verified live (verify.cjs + canvas-shot, zero page errors):
10 keyframe clip bars, 3/3 seeks land (2/4/4.9s), clip editor opens;
canvas vs ref: t=2 workers + panels + cards match frame 29; t=4.9
phone app grid with "S" tile matches frame 31. Fix during verify:
the panels' purple diagonal was too shallow (teal triangle only
reached mid-height) — re-measured from frame 29 pixel sampling
(teal = bottom-right triangle, diagonal top-right → bottom-left)
and corrected; re-probed: teal (244,30)–(624,356) vs expected
(238,26)–(622,237) + workers. Editability: 6 overlays, each with
its own clips (wall, panel A, panel B, table, phone). Residuals:
workers are big flat trapezoids with small heads (no legs visible
below the desk line); the calendar "31" pans with the table group
(~300 ref px left of the ref at 31s); S5's wall panels carry the
same shallow-diagonal residual (not re-opened). Catalog after
Scene 6: 133 templates (66 clips + 67 full, read from the app
drawer — never hand-count).

**Scene 5 ("App Grid · Mark Reveal", 22–27s) — DONE 4 Dec 2026.**
Template `full-clone-app-grid-mark-reveal` (5.0s, 16:9). The phone
slides off left; a grid of seven workers at desks pans through on
magenta/teal/gold/purple panels with small video/chat/mail cards and
green clocks; the bottom band pans faster (foreground); a purple
wall with teal diagonal panels enters from the right with a
green-suited walker with a gold briefcase and a seated woman in a
magenta dress. Measured from frames at 24/25/26/27s. Verified live
(verify.cjs + canvas-shot, zero page errors): 11 keyframe clip bars,
3/3 seeks land (2/4/4.9s), clip editor opens; canvas vs ref:
walker torso green (552,199)–(696,316) vs expected (560,197)–
(697,303) at t=2; briefcase gold (424,318)–(481,362) vs expected
(427,316)–(485,362) at t=4.9; dress magenta (709,265)–(767,429)
vs expected (707,250)–(766,429). Editability: 6 overlays, each
with its own clips (phone, grid, bottom band, wall, walker).
Residuals: workers are a repeated seated-figure helper (same pose,
7 colour/hair variants); the walker glides rather than walking;
the wall's teal panels are flat triangles, not the ref's framed
panels. Catalog after Scene 5: 132 templates (66 clips + 66 full,
read from the app drawer — never hand-count).

**Scene 4 ("Email Ping-Pong · Phone Messages", 17–22s) — DONE 4 Dec 2026.**
Template `full-clone-email-pingpong-phone-messages` (5.0s, 16:9).
The magenta meeting table pans off left; cards fly between desks
(purple panel with small cards, desk table with gold/teal/green
workers, white door panel); a big gold hand brings a teal phone in
from the right in the last second and it lands centre showing the
email thread — "I'll send you an email" / "Here's that email" /
"5 missed calls" / "Get my email?" — each card its own shape + text
+ icon, flying in staggered 4.0–5.0s. Measured from frames at
19/21/22s: phone (490–860 × 0–600) at 22s, door (850–1050) at 21s →
(310–490) at 22s, table (300–700) at 21s. Verified live (verify.cjs
+ canvas-shot, zero page errors): 35 keyframe clip bars, 3/3 seeks
land (2/4/4.9s), clip editor opens; canvas vs ref: t=4.9 phone +
4 cards + green clock + magenta/teal panels match frame 22; t=2
all teal blobs (phone edge, teal woman, monitor, blue-man shirt)
land within measurement tolerance of the pan math. Editability: 15
overlays, each with its own clips (4 cards × shape + text, icons,
phone/hand, door, table, purple panel, meeting). Residuals: the
green top-down circle figure at 19s is omitted (transitional); the
thumb is a stylised ellipse that reads slightly detached from the
palm; card text is smaller than the ref. Catalog after Scene 4: 131
templates (66 clips + 65 full, read from the app drawer —
never hand-count).

**Scene 3 ("Notification Chaos · Buried Workers", 11–17s) — DONE 4 Dec 2026.**
Template `full-clone-notification-chaos-buried-workers` (6.0s, 16:9).
The office door exits left; stairs + stacked notification cards
(magenta/teal/gold/purple, clock icons) pan off; a big green-suited
man runs across with a gold briefcase; a worker is buried in a pile
of small cards at a desk (gold floor, woman at a laptop); a magenta
meeting table enters from the right with three people and a
foreground blue figure. Measured from frames at 11/13/15/17s.
Verified live (verify.cjs + canvas-shot, zero page errors): 17
keyframe clip bars, 4/4 seeks land (0/2/4/5.9s), clip editor opens;
canvas vs ref: t=2 runner centre with gold briefcase, stairs +
card pile at left; t=4 buried worker + card pile + gold floor +
woman at laptop; t=5.9 three table heads land within ~10 canvas px
of ref (586/685/471 vs expected 584/695/482). Editability: 7
overlays, each with its own clips (door, dress woman, stairs/pile,
runner, buried desk, meeting table). Residuals: figures are
stylised flat polygons (no walk cycle — the runner glides; the
buried man's spread arms are small nubs); the runner's head is
clipped at the top edge at t=2 as in the ref. Catalog after Scene 3:
130 templates (66 clips + 64 full, read from the app drawer —
never hand-count).

**Scene 2 ("Street Walk · Office Door", 6.5–11s) — DONE 4 Dec 2026.**
Template `full-clone-street-walk-office-door` (4.5s, 16:9). The
phone/hand slide off left (0–1.5s); the gold sun sweeps across
(centre 1150 → 655 → 140); the glass of water exits left; three
walkers (green-suited man with gold briefcase, woman in white/red,
gold man with phone) stride past; the office entrance (magenta
counter band, door, gold wall, coffee cup, calendar "31" card,
magenta-dress woman) enters from the right. Each layer pans in two
linear segments (7s→9s, 9s→11s) so checkpoints land exactly.
Measured from frames at 7/9/11s: sun centre (1050,115) → (655,120)
→ (140,115); glass left 710 → 85 → off; door left 920 → 350;
walkers at 9s: green man 390–500, woman 490–590, gold man 710–770;
dress woman 1130–1230 → 430–560. Verified live (verify.cjs +
canvas-shot, zero page errors): 22 keyframe clip bars, 3/3 seeks
land (0.5/2.5/4.4s), clip editor opens; canvas vs ref: sun gold
(277,3)–(580,129) vs ref (278,3)–(580,129) at t=2.5 (exact);
walkers green (257,219)–(500,356) vs ref (256,197)–(505,356);
door/dress magenta within ~30 ref px at t=4.4. Editability: 10
overlays, each with its own clips (sun, walkers, glass, door,
dress woman, calendar card + text, phone, hand). Residuals: the
three walkers are stylised flat polygons (heads small, no walk
cycle — they glide); the dress woman's pan is a separate clip
(~130 ref px faster than the door at 11s in the ref, matched
here); the phone exit reuses the Scene 1 phone/hand SVGs.
Catalog after Scene 2: 129 templates (66 clips + 63 full, read
from the app drawer — never hand-count).

**Scene 10 ("Logo Lockup · Dots to Mark", 48.0–53.8s) — DONE 4 Dec 2026.**
Template `full-clone-logo-lockup-dots-to-mark` (5.9s, 16:9). Four
coloured dots (magenta/green/gold/teal) converge on the mark
centre and fade 0.3–0.9s; four pill bars grow in staggered
0.5–1.2s into a tilted hash mark; the wordmark forms from
coloured stroke segments (1.0–1.8s) and crossfades to the dark
wordmark (2.0–2.8s), holding to 5.9s; a gold hill slides away
bottom-left (0–1.0s) and two clouds drift. Wordmark genericised
to "chat" (product UI never carries the source brand). Measured
from frames at 48/49/50/51/52/53.5s: mark ref (439,302)–(556,417),
word ref (576,292)–(849,390), dots at 48s (560,190)/(655,175)/
(675,170)/(655,215). Verified live (verify.cjs + canvas-shot,
zero page errors): 36 keyframe clip bars, 4/4 seeks land
(0.2/1.5/2.4/5.8s), clip editor opens; canvas vs ref: mark
(428,296)–(551,425) vs ref (439,302)–(556,417); word
(562,315)–(790,390) vs ref (576,292)–(849,390) (narrower —
4 letters, genericised). Editability: 14 overlays, each with its
own clips (4 dots, 4 bars, segments, word, hill, 2 clouds, bg).
Engine lesson (new): the compositor MULTIPLIES the literal scale
by the clip scale — a literal `scale: 0` zeroes an overlay
forever (the four bars were invisible until their literals were
set to 1; clips carry the 0→1). Residuals: the mark is a flat
4-bar build (the ref's bars are two-tone halves); the wordmark
segments are straight-line letter approximations; the hill is a
flat polygon. Catalog after Scene 10: 128 templates (66 clips +
62 full, 127 + 1).

**Next:** video #7 Scene 2 "Street Walk · Office Door" (6.5–11s) — still open; Scenes 2–9 not yet cloned.

## Video #8 — Topo Kinetic Reel (StoreGlaze "Topography Kinetic" preview, 12.0s, 480×480 square)

Source: https://www.storeglaze.com/motion/previews/topo-kinetic-reel.webm
(public StoreGlaze template-preview file, no login/paywall; local copy
`.reanimate/video8/topo-kinetic-reel.webm`). A "Taskly" app promo in the
topo-contour style — living green contour-relief backgrounds, elastic
kinetic typography, a 4-card bento grid, a light-tunnel logo lockup.
Product UI uses generic copy only (no source brand in template names/text).
Scene boundaries from 4fps frame-diffs: ~3.0s, ~6.25–6.5s, ~9.75–10.25s.
Full scene map + Scene 1 spec: `.reanimate/topo-kinetic/spec.md`.

**Scene 1 ("Plan Your Day · Kinetic Type", 0–3.0s) — DONE 4 Dec 2026.**
Template `full-clone-plan-your-day-kinetic` (3.1s, square-1-1). Green
topo field (seeded procedural contours, #3BC7A2 on #002919); "Plan your
day in seconds" pops in word by word (Plan 0–0.15, your 0.25–0.375,
day 0.625–0.75, in 0.875–1.0, seconds 1.125–1.375, measured from 8fps
x-max growth); "Your day, beautifully organized" fades in 1.1–1.5s;
whole line slowly zooms (scale 1→1.04). Verified live (verify.cjs +
canvas-shot, zero page errors): 18 keyframe clip bars, 6/6 seeks land,
clip editor opens; canvas vs ref at t=2.5: headline x 23–453 vs ref
28–453, y 197–225 vs 196–229; subtitle x 98–381 vs ref 101–385,
y 291–310 vs 288–310; word-reveal checkpoints at 0.5 ("Plan your")
and 1.0 ("Plan your day in") match. Editability: 8 overlays, each
with its own clips (topo SVG, 5 word texts, subtitle). Round 1 fixes:
headline fontSize 70→68, y −6.5→−5.8; subtitle 40→48; topo density
14→22 centres (green px 3888→10552). Engine lesson: the topo SVG's
`<linearGradient>` forces the compositor's raster path, so XML
stroke-widths are honoured (math path would rescale them). Residuals:
topo is a seeded procedural contour field, not the ref's live shader
morph (slow scale/drift stands in); pop-ins are whole-word fades +
rises, not per-letter staggers. Catalog after
Scene 1: 137 templates (66 clips + 71 full, read from the app drawer
— never hand-count).

**Scene 2 ("Faster Sharper · Stay on Track", 3.0–6.25s) — DONE 4 Dec 2026.**
Template `full-clone-faster-sharper-stay-on-track` (3.35s, square-1-1).
Light topo field (`topoContourSvgLight`, #A9AED6 on #DBDEEF→#C6C9DE);
"PLANLY / FASTER. / SHARPER." stacked type fades in line by line
(0.45–0.95s, 24fps-measured); white card scales in 0.55–0.7s, then
icon, title, subtitle and "v2.0 Live" pill fade in 0.65–1.05s.
Verified live (verify.cjs + canvas-shot, zero page errors): 31
keyframe clip bars, 3/3 seeks land, clip editor opens; canvas vs ref
at t=2.0 (ref 5.0s): PLANLY x 179–305 vs ref 176–304, y 72–96 vs
72–99; FASTER. x 172–308 vs 172–309, y 119–144 vs 120–147; title
x 60–245 vs 58–247, y 321–336 vs 321–338; subtitle x 57–183 vs
57–182, y 346–356 vs 347–356; mid-entrance at 0.7s vs ref 3.75s:
typeDark 3117 vs 3101. Editability: 12 overlays, each with its own
clips (bg, topo, 3 type lines, card, icon tile, diamond, title,
subtitle, pill, pill text). Round 1 fix: shape boxW/boxH are DESIGN
px (0–1000), not percent units — the card/icon/pill first rendered
as 10×-too-small slivers; cornerRadius is design px too. Brand is
generic by rule ("PLANLY" for the reference's app name). Residuals:
Geist cap runs ~2–3 ref px shorter than the reference font at
matched width (fontSize 76 kept for the width match); the 3.0–3.5s
crossfade is a between-scene transition, not in the template; card
drop shadow not modelled; topo is a seeded procedural field. Catalog
after Scene 2: 138 templates (66 clips + 72 full, read from the app
drawer — never hand-count).

**Scene 3 ("Bento Grid · Four Cards", 6.25–9.75s) — DONE 4 Dec 2026.**
Template `full-clone-bento-grid-four-cards` (3.6s, square-1-1). Green
topo field; 4 dark cards (#082826) slide in from the left + fade,
staggered (TL 0.15, TR 0.20, BL 0.25, BR 0.30, each 0.15s,
24fps-measured); bottom strip of green tiles (#28BC8B) drifts right
and a white pill hops right with label changes (AI Studio → Camera
→ Shaders → Export, measured hop times/positions). Verified live
(verify.cjs + canvas-shot, zero page errors): 118 keyframe clip bars
(= expected count: 60 card + 1 topo + 30 strip + 9 pill + 18 labels),
4/4 seeks land, clip editor opens; canvas vs ref at t=2.25 (ref
8.5s): TL title x 47–182 vs ref 46–182, y 158–171 vs 158–171; TR
263–383 vs 262–383; BL 47–164 vs 46–167, y 286–302 vs 287–304; BR
263–353 vs 262–353; pill white x 212–267 vs 212–267, y 349–365 vs
348–367 (exact). Editability: 36 overlays — each card is 5 separate
overlays (body, icon tile, glyph SVG, stat, title), each strip tile
is tile + icon, pill + 4 label overlays. Round 1 fixes: title
fontSize 38→44 (Geist runs narrower than the reference font at
matched cap), strip tiles 108→125 design px, card entrance 0.2→0.15s.
Engine note: glyph SVGs carry a dummy <linearGradient> so the
compositor takes the raster path (isComplexHierarchicalSvg) and
honours XML fills. Residuals: stat-text colours are estimates from
noisy samples; the marquee's exact wrap/step mechanics are a slow
drift + hops; topo is a seeded procedural field. Catalog after
Scene 3: 139 templates (66 clips + 73 full, read from the app drawer
— never hand-count).

**Scene 4 ("Light Tunnel · Logo Lockup", 9.75–12.0s) — DONE 4 Dec 2026.**
Template `full-clone-light-tunnel-logo-lockup` (2.35s, square-1-1).
White flash (peaks ~10.0s) clears into a dark purple radial tunnel
with a cyan-white centre glow; a pink ring expands (radius ~115→170
ref px, 24fps-measured) with a fainter outer purple ring; the app
icon pops in 0.35–0.5s, the wordmark fades in 0.45–0.7s, the
"Download free" pill pops in 0.6–0.75s. Verified live (verify.cjs +
canvas-shot, zero page errors): 25 keyframe clip bars (= expected
count), 3/3 seeks land, clip editor opens; canvas vs ref at t=1.25
(ref 11.0s): wordmark x 178–305 vs ref 183–307, y 245–267 vs
245–274; pill sat-blue x 129–351 vs 126–353, y 347–382 vs ~348–382;
ring right edge x 359 vs ref 357; flash at 0.25s mean 252.7 vs ref
~213–247 at peak. Editability: 10 overlays, each with its own clips
(bg, tunnel glow, 2 rings, icon, star, wordmark, pill, pill text,
flash). Round 1 fix: wordmark fontSize 60→65 + letterSpacing 10
(the reference tracks the wordmark wide — Geist at matched cap ran
42 ref px narrower). Engine note: ring/star SVGs carry a dummy
<linearGradient> so the compositor takes the raster path. Residuals:
the tunnel's multi-ring pulse is one pink + one purple ring; the
icon gradient is a flat fill; the post-flash glow pulse is not
modelled; bg corner asymmetry not modelled. Catalog after Scene 4:
140 templates (66 clips + 74 full, read from the app drawer — never
hand-count).

**Video #8 COMPLETE: all 4 scenes cloned and verified.**

## Re-verification pass (Daniel, 3 Dec 2026 ~16:31 WAT — after the demo video)

Five read-only analysts re-compared all 32 shipped templates
(videos #1–#5) pixel by pixel against the originals + the new
creative-freedom check. Fixes are applied centrally afterwards,
one commit per fix, never pushed. **Video #6 is PAUSED at Scene
2 (WIP commit ea68d30, canvas check still pending) until this
pass is done.** (Update 4 Dec 2026: video #6 resumed — Scene 2
rebuilt + verified, see the video #6 section; Scenes 3–11 remain.)

**Video #3 fomo — ANALYSED 3 Dec 2026 (1 template). Verdict: NOT
clean. 13 deviations, 4 major.** Probe: 177 clip bars == 177
clips, 11/11 seeks land, editor opens, zero errors.
- D1 (opening frame): ref frame 0001 BR shows the alex Thesis
  phone; the template opens with the HYPE chart phone (the spec's
  frame read was wrong). Fix: alex phone 0.0–0.1s scrolling out,
  HYPE rising in 0.0–0.1s.
- D2 MAJOR (HYPE candles broken): `fomoCandlesSvg(200,150)` draws
  in a 560×300 space inside a 200×150 viewBox — fat green bars
  spill outside the phone and print through the axis labels;
  green:red 3254:270 vs 10:10 intent. Fix: call at native
  560×300 with matching boxW/boxH, or rescale coords into
  200×150; verify candles stay inside the phone and clear of the
  axis text.
- D3 MAJOR (phone text overlaps at normal studio scale): the
  compositor's 10px font floor doubles small-text line heights;
  Kain/Activity rows, alex thesis, Rewards "+$423.45" and "Claim
  rewards" (text 2× wider than its pill) all collide. Fix:
  y-gaps ≥5% stage height per 2-line block; thesis fontSize
  13→11; separate Referrals/Creator cards; Claim pill boxW
  90→120.
- D4 (Kain name overlaps avatar): name text centres on x
  regardless of align:left — "@BigTrades22" runs through the
  avatar. Fix: name x 20→24.
- D5 (display text too big, per-element): "refer users" 48→~29,
  "pulse" 64→~40, "follow every move" 48→~28, "and the thinking
  behind it" 40→~29 (canvas 1.4–2.2× wider than ref).
- D6 (TR exit ~0.3s late): ref TR gone by 2.7s; template exits
  2.9–3.2. Fix: exit 2.6–2.7.
- D7 (MR swap ~0.3s late): ref alex settled by 2.6s; template
  shows Kain #2 at ~87% overlapping alex mid-rise at 2.7. Fix:
  Kain #2 exit 2.3–2.6, alex rise 2.3–2.6.
- D8 (edge coin covers thesis text): move coin-d2 x≈3, y≈−10
  (mostly fixed by D3).
- D9 (rewards total ~80ms late, at the ±80ms edge): $4,925.70
  fade-in 1.85–1.93.
- D10 (count tail ~15% too wide): count fontSize 60→~52.
- D11 (shine dot 0.1s late): shift 2.7–3.1 → 2.6–3.0.
- D12 (BTC chart colour balance): canvas green:red 33:1 vs ref
  1.4:1 — same family as D2 (`fomoCandlesTallSvg` draws to y≈420
  in a 300-high viewBox; red fills do not survive). Fix: fit
  coords inside 200×300, confirm red #EF4444 renders, re-count
  ≈1:1.
- D13 (decorative): ref mark-trade card wipes in with a blue
  glow; template slides it in plain. Fix: blue glow shape behind
  the card 2.6–2.9s.
- CREATIVE FREEDOM: structure PASS — 132 separate overlays, no
  fused mosaic block; every card clickable/movable/retimeable.
  FAIL (2 counts): (a) charts (HYPE/BTC candles, bar charts,
  dotted line) are one fused SVG each — individual candles/bars
  not UI-editable; fix by splitting into per-candle/per-bar
  shapes or a chart primitive. (b) Avatars (17) + coins (8) are
  flat colour circles + letter text — no image slot to swap in a
  real photo/token art; fix by converting to image overlays with
  a placeholder slot. Also known: count-up is stepped text swaps
  (no count control); Kain inner scroll is a crossfade, not a
  scroll.
- Spec errors found (not template defects): BR 0.0 is the alex
  phone, not HYPE; BL 0.0 shows $3,302.21, not $0.00; Kain exits
  by 2.7, not 2.9–3.2.
- Fix order: D2+D12 (charts) → D3+D4 (phone text) → D5
  (fontSizes) → D6+D7 (retime 2.3–3.2s block) → D8–D11+D13 →
  creative-freedom FAILs (charts split; avatar/coin image slots
  — needs a scope call).

**Video #5 Creator Studio — ANALYSED 3 Dec 2026 (14 templates).
Verdict: 2 clean (S5, S10), the rest have at least one deviation;
majors in S7, S8, S11, S12, S13, S14.** Full working notes:
~/workspace/reverify-v5/REPORT-DRAFT.md. Probe caveat: 5 analysts
sharing 1.5 CPUs — drawer/card clicks timed out under contention,
so S7/S8/S10–S14 have no fresh probe shots; findings rest on
ref-frame PIL measurements + old canvas shots + code reads. A
re-run when the machine is quiet is the remaining gap-closer.
Editor-ghosting note (probe artifact, not a template defect): a
selected overlay paints while paused even outside its time window
(compositor.js:276) — ignore the first overlay in a shot.
- G1 (aspectRatio): scenes 7–14 ALL lack it (the queued note
  "only scene 10" was wrong — confirmed in code and at runtime:
  S1/S2 canvas 838×475 16:9, S7/S8/S9 716×534 4:3). Fix: add
  `aspectRatio: 'youtube-16-9'` to templates 7–14 (video #6 has
  the same defect).
- G2 (systemic): Geist is wider per cap height than the ref face
  ("Prompt it." +42% wide, "Take"/"your" overlap, "Creator
  Studio" −9% wide). Fix per template by checking width AND
  height, never by blind fontSize scaling.
- S1 (minor): settled lockup ~9% narrower, ~12% shorter than
  ref. Fix: lockup fontSize 118→~130, mark 64→~70.
- S2 (moderate): tiles are FLAT SOLID COLOURS (ref: real photos/
  app UIs) and sparse (~43% coverage vs ref ~85%, black holes
  between rows). Fix: minimal content per tile as separate
  overlays; scale tiles ~1.3×, tighten layout.
- S3 (minor, ~0.1s late): "One" slide, "subscription." and
  "creativity." fades all ~0.1s late. Fix: shift the three
  word-in clips ~0.1s earlier.
- S4 (minor, known residuals confirmed): pill grow is uniform
  scale (ref grows non-uniformly); letter scatter has no
  rotation; disc centre dot renders larger than ref 7px (shape
  floor). Fixes: two-stage scale or boxW/boxH animation;
  per-letter rotation keys; render the dot as SVG.
- S5: CLEAN — green track geometry exact (x 0.294–0.707 vs ref
  0.294–0.703, y 0.133–0.291 vs 0.131–0.294).
- S6 (minor): bridge→outdoor clip swap is a crossfade; ref CUTS
  hard at frame 0111. Fix: opacity step. Creative-freedom
  PARTIAL FAIL: each photo band is ONE SVG with 3 frames baked
  in. Fix: split each frame into its own SVG overlay.
- S7 MAJOR (white background + overlap): NO background field and
  NO bg shape — `normalizeSlide` defaults to white; old shots
  show a white surround around the laptop. Fix: add black
  background + aspectRatio. "Take" and "your" OVERLAP by ~1.5
  letters (Geist 188 at centres −10.5/+9.5; ref gap 0.035).
  Fix: fontSize 188→~150 and/or spread centres to −13/+13;
  verify gap ≥0.03 in a fresh shot. Also: hand SVG needs
  pre-warm (startTime 0 + opacity 0); tablet tilt is an engine
  limitation (no rotation keys), not a template fix.
- S8 MAJOR (wrong size): "Prompt it." 42% too wide, 27% taller
  than ref (787 vs 555 ref-px wide); daisy field inherits the
  error. Fix: letterSpacing ≈ −4 to −6 at fontSize 186, or
  fontSize ~150 with letterSpacing 0 — verify width 555 ref-px
  AND cap height 96px. Decorative-not-integrated: water bubbles
  float AROUND the text (ref droplets drip FROM the letters);
  stone cracks float near the letters (ref cracks are IN the
  stone). Fix: attach bubbles to glyph strokes; draw cracks
  across the letterforms. Creative-freedom PARTIAL FAIL: daisy
  SVG is ONE fused SVG (~35 daisies); bubbles/cracks/dust each
  one fused SVG. Fix: split into per-daisy / per-element
  overlays (or per-letter daisy groups).
- S9 (minor): the 4 pads READ AS ONE GREY BAR (gaps ~0.3% of
  stage; pads boxW 196, centres 11.3% apart; ref has ~8 ref-px
  gaps). Fix: boxW 196→~180 and/or spread centres to ±18.5.
  Hands are flat cartoon mittens (ref: real photo hands) —
  stylised stand-in.
- S10: CLEAN on timing (the first-pass spec was wrong: frame
  0199 is NOT fully bright — "Selec" lime + "t it." dark grey +
  cursor ring matches the clone at t=0.4; fully lit only at
  0201). Minor: cursor ring is static top-left (ref tracks the
  light-up position); ref lime letters have a dashed outline,
  clone uses a blur halo. Fix: key the ring x to the lit letter.
- S11 MAJOR (missing fade-out + wrong material): "Scrap it."
  FADES OUT 22.0–22.3s (text-band bright px 15719→9713→322→0);
  clone holds it at full opacity to 2.2s. Fix: fade-out clip
  0.7–1.0s. Bin is opaque dark grey #3A3A3E; ref is frosted
  translucent white with a vertical gradient (rim #848484, mid
  #6F6E71, bottom #BCBCBC). Fix: rebuild as frosted translucent
  white, fill-opacity ~0.85, rim as its own overlay. The 4 fill
  blobs sit ON the rim like gumballs (Daniel's decorative-separate
  complaint); ref has crumpled paper INSIDE the translucent bin
  + bits poking above the rim. Fix: clip blobs inside the bin
  body, render as crumpled paper. Paper ball: ref angular
  crumpled white, clone a circle with 3 curved lines.
- S12 MAJOR (crosshair): ref frame 0241 shows FULL-FRAME thin
  yellow-green lines (vertical x≈640 full height, horizontal
  y≈360 full width). Clone is a 139×139 grey #888888 "+" at
  centre. Fix: full-frame crosshair SVG 1778×1000, vertical line
  x=889, horizontal y=500, ~2–3px, colour #717623, same timing.
- S13 MAJOR (rainbow behaviour): ref is a HUE SWEEP — the whole
  price cycles hue together over ~0.3s (26.4 red+yellow, 26.5
  cyan on "$", magenta on "99"). Clone assigns STATIC colours
  per glyph with staggered fades. Fix: hue-cycling treatment
  (all glyphs shift hue together 0.3–0.6s), keep the white
  fade-in. "/mo." STAYS WHITE in the ref — clone rainbows it
  too. Fix: delete the rainbow copies for slash, m, o, dot2.
  MISSING: "Subscription required." small grey caption at bottom
  centre (frames 0264–0273). Fix: add ~28px centred caption,
  visible 0.3–1.1s only.
- S14 MAJOR (wrong motion + content): ref is a 10-app VERTICAL
  CAROUSEL scrolling upward (Final Cut Pro → Motion → Pixelmator
  Pro → Pages → Compressor → Numbers → MainStage → Freeform →
  Keynote → Logic Pro; middle row largest; rows enter bottom,
  exit top). Clone is a STATIC 4-row stack sliding in from the
  right and sitting still. Fix: rebuild as a vertical carousel —
  10 rows with the real Apple app names/icons, scrolling upward,
  middle row largest, rows entering bottom / exiting top over
  0–1.7s; stack gone by scene-local 1.7s. Lockup re-settle lacks
  the scramble (ref scrambles with colourful glyphs 29.0–29.3).
  Fix: scramble-in like S1 at 1.7–2.2s. Stack fade 1.5–1.7s vs
  ref gone by ~28.7 — fade out by 1.7s.
- Creative-freedom tally: PASS S1, S2, S3, S4, S5, S7, S9, S10,
  S12, S13, S14 (S11 mostly pass — fused bin rim only).
  PARTIAL FAIL: S6 (fused photo bands), S8 (fused daisy/bubble/
  crack/dust SVGs).

**Video #1 crypto spot — ANALYSED 3 Dec 2026 (3 templates).
Verdict: none clean; 4 cross-cutting findings + 8/11/10
deviations.** Probes: S1 26 clip bars (27 incl. device), S2 30
(31 incl. device), S3 35 — all seeks land, editor opens, zero
errors. Probe patch recommended by the analyst (adopt in
`.reanimate/probe/`): dispatch-clicks for title/modal/rail
buttons + CDP `Page.captureScreenshot` (Playwright's
`page.screenshot` hangs 30s on "waiting for fonts to load").
- X1 (HIGH, all 3 — stage dims mid-template): the whole stage
  dims mid-playback — S1 78% at t=0.4, S2 66% at t=0.3 / 87%
  at 0.5, S3 49% at t=0.2 / ~50% at 1.3 / 78% at 1.6 — while
  the reference has no such dip (BR mean brightness 226–253
  across all 57 frames). Fix: ENGINE-LEVEL investigation
  (slide/global opacity evaluation dipping after t=0 and around
  big crossfades). Must confirm by playing in real time, not
  just seeking, to rule out a seek artifact.
- X2 (HIGH, both pill scenes): the reward pill is ~50% too wide
  — S1 spans +10.2 to +37.5 (boxW 486) vs ref ≈+17 to +35.5;
  S3 closing pill boxW 598 (33.6% wide) vs ref 19.2% wide
  centred (−24.8, +25.0); coin/amount text inherit the error.
  Fix: pill boxW → ~340 in both scenes; S1 x 23.8→26.2; S3
  x −28.5→−24.8; re-anchor coin/text.
- X3 (systematic): cards sit ~4–5.5% too far left (S1 card
  −32 vs ref −28.1; S3 closing card 18.75 vs ref +24.2;
  "Credit" +7 vs +11.5; flat beige card 19.1 vs 24.0). Fix:
  shift BR/BL card groups ~+4–5% in x (per-template values
  below).
- X4 (MODERATE, all scenes — decorative-not-integrated):
  `csRocksSvg` is a flat black zigzag of uniform triangles; ref
  rocks are photographic with texture and the card leans INTO
  them. Fix: redraw with organic irregular peaks + varied facet
  shading; seat the card so its lower edge overlaps the rocks.
- S1 "Spend Your Crypto": (a) HIGH — card flip wrong in timing
  AND end state: template card gone at t=1.0, ends on a blank
  mid-grey back (#8E8E8E) 1.4–1.9; ref is front → edge-on (1.2)
  → FRONT face with VISA + xplace + Credit (the spec's "card
  back" was a misread). Fix: flip 0.8–1.0 → 1.0–1.2 (keep the
  edge-on slab visible, opacity 1); flip back 1.2–1.4 to the
  front face + its 3 texts; delete the grey back. (b) HIGH —
  "VISA" floats alone: its flip clip is 1.1–1.3 while the card
  flips 0.8–1.0. Fix: `cs1-visa-flip` → 0.8–1.0. (c) HIGH —
  coin dot 8.1% too far left (template +12.8 vs ref +20.9).
  Fix: x 12.9→20.9, y −27.5→−25.3. (d) HIGH — amount text ~7%
  left (centre +19.5 vs ref +26.6). Fix: x 21.9→26.6. (e)
  MODERATE — phone 38% too big (12.4% vs ref 9.0%) and too far
  left, and inconsistent with S2's pose (2.65, −2.0, scale 0.4)
  vs S1 (2.1, −1.3, scale 0.55) — it would jump at the 1.9s
  boundary. Fix: rest pose → (2.65, −2.0, scale 0.4). (f)
  MODERATE — "Non custodial" reveals L→R in ref ("Non" bright,
  "custodial" dim at 1.0); template uniform fade from 1.0. Fix:
  start fade 0.8–0.9 or split the words. (g) MODERATE — phone
  screen too dark (ref is light-grey → dark-teal gradient).
  (h) MINOR — "your" grey vs "stablecoins." dark (template all
  dark); "Cash Mode spends" reveals word-by-word; wordmark
  shows full "xpay" from t=0 (ref assembles "xp" at t=0).
- S2 "Chart Draw · You Hold Assets": (a) HIGH — settled chart
  geometry wrong: template seg3 ends at viewBox (640,10) (line
  off the top-right corner); ref settled line ends at (497,71)
  with a small down-hook; dip at x=300 is 42px too deep; left
  end x=0 vs ref x=135. Fix: re-trace from frame 0030 — start
  (135,250) → (200,227) → (300,218) → (400,176) → (450,90) →
  end (497,71) + hook; keep the mid-draw overshoot only as a
  transient (draws up, settles/scales down 0.5–1.0). (b) HIGH —
  chart draw ~0.2s late (ref spans x 0–520 at 0.3; template
  only to x=360). Fix: seg3 0.4–0.7 → 0.2–0.5, move head hops
  to match. (c) HIGH — draw head ~4–5× too big (42×41 canvas
  px vs ref ~14px) and wrong end point. Fix: head ~17 design
  px; end hop 3 at the settled tip (−11.2, −40.1). (d) HIGH —
  phone screen cover does not work: the 2D dark cover cannot
  hide a 3D device screen (device layer renders above
  overlays); ref screen is dark until ~0.5 then wallet UI
  ($2,325 → $3,000). Fix: ENGINE-LEVEL (hold the device screen
  dark until 0.5s — screen-preset change mid-template, or cover
  in the 3D layer). (e) MODERATE — swirl is a flat grey ring +
  dark-navy blob, not the ref's bright blue-white chrome sweep.
  Fix: rebuild `csSwirlSvg` with brighter, wider multi-streak
  chrome from the right edge; drop the big dark blob. (f)
  MODERATE — range row ~4% too far left (centre −28.3 vs ref
  −23.9; 1D pill −34.4 vs −31.25). Fix: x −28→−23.9;
  pill −34.4→−31.25. (g) MODERATE — BL wipe + "Pay anywhere"
  ~0.2s late (ref settled at 1.0; template mid-slide). Fix:
  slide 0.8–1.1 → 0.7–1.0; fade 1.0–1.4 → 0.8–1.1. (h)
  MODERATE — "Assets" lavender flash missing (ref flashes pale
  lavender mid-slide). Fix: lavender "Assets" overlay
  crossfading to the dark one. (i) MODERATE — "You hold"
  two-tone missing ("You" dark + "hold" grey). Fix: split into
  two text overlays. (j) HIGH — "Borrow against them and spent"
  VANISHES on the final frame (present 1.6, absent 1.8; ref
  frame 0038 shows it) — overlay ends exactly at the 1.8s
  template duration. Fix: duration 1.8→1.9, borrow overlay to
  1.9. (k) MINOR — "Your keys" fade ~0.1s late; gear icon
  missing (documented).
- S3 "Globe · 160+ Countries · Don't Sell It": (a) HIGH —
  closing pill far too wide (see X2): boxW 598→~340, x
  −28.5→−24.8, coin →−30.2, amount text −33→−24.4. (b) HIGH —
  TR wipe ~0.2–0.3s late (ref white→black 0.6–0.7; template
  holds white + "Spend" until 0.8–1.0). Fix: white-out
  0.9–1.0→0.6–0.7; black-in 0.9–1.1→0.6–0.8; "Spend" out
  0.8–1.0→0.6–0.7. (c) HIGH — "Don't sell it" ~0.2s late (ref
  appears 0.8, settled 1.0; template fades 1.0–1.3). Fix: fade
  →0.8–1.1. (d) HIGH — globe ~34% too small (560 design px vs
  ref ≈540 ref px diameter, 42% of stage) and landmass
  misplaced (~9% left, ~10% low). Fix: globe 560→~750 design
  px, centre →(−18.75, +38.2); redraw the lit landmass as
  Europe at the sphere's upper-right. (e) MODERATE — "160+"
  and "Country" ~3–4% too low. Fix: "160+" y→21.9; "Country"
  y→29.2. (f) MODERATE — flag dots ~4% too far left AND fused
  (one group overlay; the 0.05s stagger is lost). Fix: shift
  rects +4% x; restructure into 6 separate overlays (the 40px
  SVG floor forces the grouping today — needs the per-dot
  large-box workaround or an engine fix for the floor). (g)
  MODERATE — BL wipe ~0.15s early (1.2–1.4 → 1.3–1.6). (h)
  MODERATE — TL white wipe late (1.2–1.4 → 1.1–1.3). (i)
  MODERATE — closing card + "Credit" ~5% too far left (card x
  18.75→24.2; "Credit" 7→11.5). (j) MINOR — "Spend your
  portfolio" drifts up 3.2% during its hold (template static);
  "your position" types letter-by-letter in ref; globe rise
  slightly slow; "Country" slide ~0.1s late.
- Creative-freedom: PASS on separateness for all three
  (quadrants/pill/card/texts/chart segments/swirls/phone are
  separate overlays). FAILS (documented class): flag dots fused
  (S3); chart path points XML-only; swirl streaks XML-only;
  phone screen preset baked (wallet balance not editable); hand
  missing; "Assets" colour flash not representable as a clip.
- First-pass spec errors caught by re-measuring: S1 "card back"
  (it is the front face); S3 TR wipe timing (0.6–0.7, not
  0.9–1.0); "Don't sell it" fade starts 0.8, not 1.0; settled
  chart shape (ends (497,71), not the corner); pill widths
  (both scenes).

**Video #2 Island — ANALYSED 3 Dec 2026 (7 templates). Verdict:
none clean; THE OVERLAP confirmed in S1, majors in S1, S3, S5,
S7.** Full working notes: ~/workspace/reverify-island/REPORT.md;
shots in ~/workspace/reverify-island/ (`islNc-canvas-t*.png`).
Probes (sequential runs, all passed on retry): S1 33/33, S2 10/10,
S3 24/24, S4 22/22, S5 285/285, S6 12/12, S7 2/2 clip bars; all
seeks land, editors open, zero errors. First-run failures were
probe flakiness (drawer/modal timeouts, one SIGTERM under the
parallel batch), not template defects. Measurement basis: canvas
shots 838×476, scaleUnit 0.476, centre (419,238); ref content
rect x34–1242, y34–618, centre (638,326). Text renders ~+0.6–1.6
units right of nominal x — corrected x values below allow for
that.
- S1 "Funding Count-Up · $400M" — THE OVERLAP, CONFIRMED (frame
  0021): canvas at t=1.2 — mark x367–396, y214–243 (centre
  −4.5, −2.9); "Haven" x404–452, bottom y235; "Announcing"
  x457–508, bottom y235; green "$400M" x327–509, y240–289
  (centre −0.1, +5.6). **The mark's bottom (y243) overlaps the
  "$400M" top (y240) by 3px**; "Haven"/"Announcing" clear it by
  only ~5px. Ref (frames 0013/0021): logo line centre (+0.5,
  −1.5), mark Ø~20px (3.4% of content H), "Island" cap ~15px;
  "$400M" centre (0.0, +8.5), height ~67px; logo-bottom →
  "$400M"-top gap 11–14px — a clean gap. Fix (exact corrected
  geometry): mark boxW/boxH 60→**34** (template is 1.76× too
  big — the main cause), x −4.5→−6.7, y −2→−1.5; "Haven"
  fontSize 40 keep, x +0.5→−3.3, y −2→−1.5; "Announcing"
  fontSize 30→35, x +6→+3.3, y −2→−1.5; "$400M" fontSize
  110→~125, y +5.6→+8.5. Result: logo bottom (+0.2) vs
  "$400M" top (+2.5) → ~2.3 units ≈ 11px clearance, matching
  the ref. Also: the ref logo SHRINKS between t=0 (mark Ø43px,
  centre (0, +1.1)) and t=1.2 (Ø20px) — the spec's "holds at
  fontSize ~40" is wrong; the template doesn't model the shrink
  (minor). Strips MAJOR: template boxH 60, pitch 5.5, all boxW
  500, flat colours, fused (adjacent strips overlap ~2.6px);
  ref is a photo fan — boxH ~128, pitch ~11–15 with visible
  gaps, widths taper 640→385 design px, top fan spans stage
  −50 to −9.4 (template only −44.7 to −22). Fix: boxH 60→~128;
  centres top −45/−32/−21/−12, bottom +12/+21/+32/+45; taper
  widths; photo fills (documented residual). Giant counter:
  inconclusive at t=0.4 (mid-fade + blur) — re-check at t=0.25
  at full opacity before fixing. Minor timing: at exactly t=0
  the template renders empty (fade-in 0–0.1s) while the ref
  already shows "$396M". Matches: count steps 0.2s, strips in
  0.95–1.3s, green→dark 1.6–2.0s, exit 2.9–3.15s. Per-digit blur
  is a documented residual.
- S2 "Series F Rows": rows fontSize 150, y −34/−17/+17/+34
  (pitch 17), width 40.3% W, glyph 14.3% H; ref frame 0037: row
  2 centre (−10.0, −21.0), row 4 (+10.7, +30.9), pitch ~26,
  width 49.4% W, glyph 15.8% H; **outer rows are CUT OFF at the
  frame edges** (template's fit inside with margins). Fix:
  fontSize 150→~195; y → −52/−26/+26/+52. Rows are
  horizontally staggered in the ref (row 2 −10, row 4 +10.7) —
  flag, could be mid-drift. Band: template spans stage −13.9
  to +14.1 (28% H, centre 0); ref −12.1 to +23.0 (35% H,
  centre +5.5). Fix: boxH 280→~360, y 0→+5.5; hairlines ±8.5
  → −12/+23; white "Series F" y 0→+5.5. Logo: ref centre
  (+28.5, +7.5); template mark (+22,0), "Haven" (+26,0). Fix:
  mark →(+26,+7.5), Haven →(+30,+7.5). Template logo sits on
  pale sky (white-on-pale, low contrast) instead of the
  mid-tone river.
- S3 "Valuation · $6.4B": big "$6.4B" fontSize 260, glyph
  19.3% H; ref "6" is 223px = 38.2% H — **half size**. Fix:
  fontSize 260→~500 (compromise: height wants ~630, width
  ~410). Dots boxW 572 → ~295px vs solid text ~430px — the
  0.5s crossfade jumps size; ref dots == solid text. Fix: boxW
  572→~950. Grid: solid, spacing 55px (6.6% W); ref DASHED,
  ~120px (9.4% W) — spacing +43%, dashed (documented
  residual). End line (frame 0060, PIL-measured): ref "$6.4"
  centre −12.5, "B" −1.5, "valuation" +11.4, line centre
  (−0.2, +7.4), gaps 13px/27px. Template: −16.0/−1.4/+13.8 at
  y=0, gaps **80px/50px — fragmented**. Fix: x −16→−12.5,
  +1.5→−1.5, +14→+11.4, y 0→+7.4. End logo: ref centre
  (−7.5, −1.0), centred over "$6.4B" not the line. Fix: mark x
  −4→−10.5, "Haven" +2→−4.5, y −9→−1. Leader+label: code puts
  the label at +2/+7/+14.2, overlapping the card's right edge
  (+5.7); ref label sits at +23/+28/+33 with the leader
  spanning +6.8→+22.1. Fix: leader x +5→+14.5; mark +2→+23,
  "Haven" +7→+28, "valuation" +14.2→+33. (Label position is
  code-vs-reference — probe shots couldn't verify it cleanly;
  the selection box covers it in every shot.) Card itself
  roughly right (52.7% W × 92% H vs ref ~57% W × ~full H;
  centre (−21,0) ✓).
- S4 "Future of Work · Pastoral": headline block ~6 units too
  high — template logo (−0.7,−14.6), line 1 (−0.3,−4.4), line
  2 (−0.1,+5.5); ref frame 0098: logo (−0.1,−11.4), line 1
  (−0.04,+1.2), line 2 (−0.2,+11.5). Fix: logo y −13→−11,
  line 1 y −4→+1, line 2 y +6→+11.5. Headline too small:
  fontSize 70, line-2 width 29.5% W vs ref 38.5% W. Fix:
  fontSize 70→~90. Typing text (frame 0089): ref "The future
  of" spans >100% W, **cut off at both edges**, tight ~30px
  word gaps. Template at t=0.9: "The future" spans 60% W with
  a **102px gap** between the words, fully inside the frame.
  Fix: typing fontSize 220→~380; re-spread centres so the line
  bleeds off both edges (stage-2 approx: "The" ~−35, "future"
  ~+9, "of" ~+38). Pastoral landscape NOT INTEGRATED
  (decorative flag): flat clip-art — circle-on-stick trees,
  floating mist oval, tiny desk — vs the ref photo. Same shared
  `pastoralSvg` as S2 and S5. White headline over the pale
  horizon band is low-contrast in places.
- S5 "Customer Stats · Scrolling List": numbers and labels
  ~HALF size. Template number fontSize 150 → cap 57px (12.0%
  H); ref "12" cap 140px (24.0% H). Label fontSize 26 → cap
  ~9px (1.9% H); ref ~20px (3.4% H). Fix: numbers 150→~300,
  labels 26→~48, number x −39→−42 (ref number starts 26px from
  the card edge; template's starts 63px), card boxH 278→~315.
  Matches: highlight system verified at t=1.5
  (Healthcare/12 active), t=4.0 (Financial/10), t=5.5
  (Travel/9) — correct active row, others grey, 16 looping in;
  highlight windows match the spec; list/panel split 36%/62%
  vs ref 32%/65% ✓; pitch 33 ✓. Active cards are flat
  dark-green panels + abstract accent blobs, not the ref's
  photos (documented residual; the Travel accent circle at
  t=5.5 protrudes to the card edge and reads as a stray ball).
- S6 "Agentic Control Plane" — closest template so far: whole
  lockup ~8 units too high. Template line 1 y−6, line 2 y+6;
  ref frame 0165: line 1 centre (+0.1, +2.3), line 2 (+0.2,
  +15.0). Fix: line 1 y −6→+2, line 2 y +6→+15, logo y −16→−9
  (ref logo centre (−0.04, −9.1); template logo crowds line 1
  — gap 2.1 units vs ref 4.4). Mark boxW 50 is right (ref
  Ø~27px); total logo width matches; fontSize 90 is right
  (glyph height 9.5% vs 9.6% H). Entrance at t=0.2 (huge
  blurred slide-in) matches ref frames 0159/0162 ✓. Fade-out
  2.6–2.8s vs ref hard cut at 2.8s (documented residual).
- S7 "Logo End Card": logo ~2× too small. Template at t=0.6:
  mark boxW 70 → Ø33px (7.0% H); "Haven" fontSize 34 → ~50px
  wide. Ref frame 0195: mark Ø73px (12.7% H), "Haven" 167px
  wide, "H" cap 58px; lockup centre (−2.2, +4.4), mark centre
  −10.1, "Haven" centre +1.8. Fix: mark boxW 70→~130; "Haven"
  fontSize 34→~115; mark x −4→−10, "Haven" x +2 keep, y
  0→+4.4. Otherwise matches (fade/scale-in 0.05–0.35s, holds
  to end). Residual: ref logo arrives with a brief green tint;
  template fades straight to white.
- Cross-cutting: **spec fontSizes are systematically too small**
  (S2, S3, S4, S5, S7 — some by 2×). Treat every spec fontSize
  number in this video as suspect. **Logo-mark size disease:**
  S1 60→34; S6 50 ✓ correct; S7 70→130; S2 50→~43 roughly
  right; S3's small logo (~50) is unmeasured against frame
  0060's ~19px mark — likely too big. **Decorative-not-
  integrated:** shared `pastoralSvg` (S2/S4/S5), flat-colour
  strips (S1), solid grid (S3), accent blobs (S5). **Timing:**
  all checkpoints within ±80ms; no timing deviations beyond
  S1's t=0 empty frame and S6's fade-out vs hard cut.
- Creative-freedom: PASS in structure EVERYWHERE — no card is
  baked into one fused SVG/group (S1 18 separate overlays; S2
  10; S3 14; S4 15; S5 7 rows × 7–9 overlays each, each card
  stands alone; S6 6; S7 2). Caveats (documented class): SVG-
  internal artwork (logo mark, pastoral, grid, dot-matrix) has
  no UI editor; motion presets (band grow, counter stages,
  S5's highlight windows/drift) are code-level, not UI fields;
  S5 active/inactive text are DUPLICATE overlays (editing a
  number means editing two).

**Video #4 HyperFrames — ANALYSED 3 Dec 2026 (7 templates).
Verdict: no template is fully clean; S5 is closest on motion.
Every checkpoint was compared against the reference frame at the
same time, not against the first pass.** Evidence:
~/workspace/reverify-hf4/ (canvas shots `s1rv…s7rv-canvas-*.png`,
side-by-sides `sbs/*.png`, `diff.py`/`measure.py`/`measure2.py`,
`rv.cjs`). Probes: S1 4 bars 11/11 seeks, S2 52 11/11, S3 183
14/14, S4 159 14/14, S5 81 11/11, S6 90 10/10, S7 137 8/8 — all
seeks land, editors open, zero page errors. Caveats: UI-chrome
contamination in every canvas shot (left tool rail x<70,
"Flat / Front" pill, white selection-handle boxes — masked out
of measurements); the first pass's S1 "re-verification" was
canvas-vs-canvas (pixelmatch 2.4–4.8% against old captures in
`compare-1/`), not canvas-vs-reference — its PASS was a
regression check only. S1 t=1.0 and t=1.5 canvas shots are
byte-identical (md5 19897e526fb0004fad5de4b9c9c160bb) — plausible,
phone rise starts exactly at 1.5s.
- CROSS-TEMPLATE (needs investigation before fixing): render-vs-
  spec opacity/scale lag — three independent shape/SVG overlays
  render at ~30–50% of their specified value at checkpoints
  where their clips should be mostly complete, and the value
  arrives ~0.6–0.8s late: S3 card 38% opaque at t=0.1 (still
  38% after a 3s wait; white by 0.4); S6 close-up bg (30,55,126)
  ≈ 50% blend at t=3.4 (still 50% after 3s; ~95% at 3.8,
  exactly (30,30,30) at 4.2); S4 emblem ~44% of specified size
  and faint at 5.1 while its clip says scale 0.92 / opacity
  0.81. Text overlays do NOT show this (S1 text full brightness
  at 0.1). Prime suspect: the compositor's clip evaluation for
  shape/SVG overlays (animP / pro-branch opacity
  multiplication). **Confirm in real-time playback** — the
  analyst's attempt was inconclusive (Space did not advance the
  playhead; no Play button found by label search).
- S1 "Balloon Type + Phone Rise": (a) MAJOR — settled type far
  too small: green-text bbox at t=1.0 and t=2.5: clone x
  22.9–77.2%, y 23.8–71.4% (54% wide × 48% tall, centre
  50.1%/47.6%); ref balloon letters fill the frame edge-to-
  edge, cropped on all sides (~100%×100%). Fix: fontSize
  220 → ~400–420 (×~1.85 width, ×~2.1 height), re-measure.
  Same cause at t=0.1: ref shows only right-side letters
  ("f","p","e","t"); clone shows the whole block. (b) MAJOR —
  phone at 4.8–5.0 too big / wrong position / spin late: at 4.8
  ref phone is compact at top-centre (x ~31–62%, y 0–44%),
  tilted −12°; clone phone is a huge dark slab at the left edge
  (x 0–39%, y 0–91%), mostly off-frame — the camera dive
  (posZ 8.6→4.5) doubles the device while the ref phone stays
  compact. At 5.0 ref phone is edge-on (silver edge, centre
  ~43–48%); clone is still face-on, tilted, at the left edge —
  spin is ~0.3–0.4s late (must run ~4.7–5.0s, not 5.0–5.4s).
  Matches: dolly-out direction (huge cropped type at 0.1s);
  phone rise/centring at 2.5s (~94% tall vs ref ~84%, roughly
  centred); screen swap at 3.2s. Phone screen is the documented
  placeholder, not the "New reel" grid. Balloon look remains
  flat text (documented open feature, not a lock).
  Creative-freedom: PASS — 2 text overlays + 2 devices (iPhone
  A/B), all separate.
- S2 "Desk + Comments Burst": (a) MAJOR — pills fan at 3.6
  wrong: ref hero pill is large, horizontal, centred, readable
  ("Instagram — priya.films commented: How did you get that
  hook?"), other pills radiating readably; clone pills are
  small narrow tilted strips clustered around the phone,
  overlapping each other and the phone, hero pill small/tilted
  (~−15°). Paper at 3.6 is oversized with text running off the
  right frame edge. (b) MAJOR — phone at 1.8 wrong position +
  wrong size: ref phone centre ~(47%, 25%), length ~31% of
  frame width, tilt ~47°; clone phone centre ~(36%, 48%),
  length ~38% of width — ~11% too far left, ~23% too low, ~22%
  too long. Note the spec's own target (−8%, −13%) →
  (42%, 37%) is itself ~12% off the ref in y — re-measure the
  pose from ref frame 0073, don't trust the spec's number.
  (c) MODERATE — paper text overflows at 1.8 (body text spills
  below the paper rect onto the desk); at 6.9 the paper peeks
  out from behind the comments card with text sliced mid-word
  at the card edge; ref shows no paper at 6.9. (d) MODERATE —
  headphones too small / off-frame: ref headphones dominate the
  top-left quarter at 1.8 and are large at the left at 6.9;
  clone shows a small tan cup at mid-left, mostly cut off.
  (e) Phone-corner peek at 6.9–7.1 not confirmed in the ref;
  clone shows a grey box at the card's top-right corner.
  Matches: final card size MATCHES (measured, earlier visual
  estimate withdrawn): white-column profile at t=7.1 — ref card
  x 28.9–75.8% (46.9% wide, centre 52.4%); clone x 27.8–73.0%
  (45.2% wide, centre 50.4%). Row pitch matches (~14.9% clone
  vs ~15.4% ref); all 7 comments present, no row overlap at
  7.1s. Reply posted ("Oh, I just used DemoPage Studio") at
  6.9s. Creative-freedom: PARTIAL FAIL — pills ×6 separate
  (PASS), avatars 7 separate circles (PASS), panel/mascot/desk
  props separate (PASS), BUT the 7 comments live in 2 fused
  text overlays (`txt-hf2-rows-top`, `txt-hf2-rows-rest`) and
  hearts in 2 fused overlays (`txt-hf2-hearts-top`,
  `txt-hf2-hearts-rest`). A single comment cannot be
  clicked/swapped/moved alone. Fix: split into 7 per-comment
  text overlays (+ 7 heart texts), replicating the
  scroll/pull-back clips per row. Same fused-rows issue is
  inherited by S3.
- S3 "Effects Fan · App to Viral Card": (a) MAJOR — card
  renders mid-grey at t=0.1, confirmed real, not a seek
  transient: centre-box mean RGB ref 242 (median 252, bright
  white) vs clone 99 (median 98, ~38% opacity); still 99 after
  a 3s wait; white by 0.4s. Panel code says `fillColor
  #FFFFFF, fillOpacity 100`, zoom clip opacity 1→1, `speed:
  0.85`. S1's green text is full brightness at 0.1, ruling out
  a global slide fade-in. See cross-template opacity-lag note.
  (b) MAJOR — fade-out too fast: at t=0.7 clone card mean 93
  vs ref 224; clone fade-out clip 0.6–0.9s outCubic is already
  at ~30% opacity at 0.7s; ref is ~85% (mid-crossfade at 0.8s).
  Fix: fade-out 0.6→1.0s, linear or outSine. (c) MAJOR —
  "100+ effects" title too small and too far left: white-glyph
  runs at t=4.5: ref x 27.9–72.1% (44.2% wide, centre 50.0%);
  clone x 22.6–53.5% (30.9% wide, centre 38.0%); height 6.3%
  vs ref ~11%. The spec's claim "reference 38%" is wrong — ref
  centre is 50%. Fix: enlarge title (~×1.4 width, ×~1.75
  height) and re-centre to x 50%. (d) MODERATE — fan too low:
  clone fan card tops at ~34% of height vs ref ~15–25%; fan
  reads as cards peeking from the bottom rather than a full arc
  over the lower 2/3. (e) MODERATE — viral card too low/tall
  at 7.9: blue-card bbox clone x 31.9–55.5% (centre 43.7% ✓),
  y 4.2–70.9% — centre y ~45% vs ref 37.5%; ~7.5% too low and
  ~10% taller than ref. (An earlier blue-mask ref bbox
  12.4–77.3% was contaminated by the dot grid; the visual ref
  card is x 410–710/1280 = 32–55.5%.) (f) MODERATE — dot grid
  wrong scale, decorative-not-integrated: ref is small dense
  halftone dots (~6–8px diameter, ~12px pitch on 1280) plus
  white dots forming soft shapes on the left; clone
  `dotGridSvg(68, 14, '#10B981')` renders as big sparse polka
  dots (~3× too big/sparse) with no white halftone shapes.
  Sparse clusters render as big green blobs at the edges vs
  ref's fine dots. Matches: card zoom (panel fills frame at
  0.4s), window at 1.0s, strip scroll/blur, fan formation,
  viral card x-centre (43.7%). Creative-freedom: PASS for strip
  cards (9 separate shapes + 9 separate labels), fan cards (8
  separate shapes), viral card (card + head + shoulders + "go"
  + "viral" separate); FAIL (inherited from S2) for the
  comments rows/hearts fused blocks; minor: sidebar/chat text
  are fused single text blocks; dot-grid spacing is baked into
  the SVG.
- S4 "Generate · Bloom · Three Cards": (a) MAJOR — orbs are
  decorative-not-integrated: at 5.9s and 7.4s the 5 orbs render
  as huge flat translucent discs spread across the whole frame
  including the centre, overlapping the cards and washing out
  the gradient; ref orbs are 4 large soft orbs only at the
  sides/edges, subtle, behind the cards. (b) MAJOR — flower
  wrong: at 4.5 ref flower is a huge kaleidoscopic bloom
  filling the frame edge-to-edge (~900px), 5 translucent
  gradient-filled overlapping circles; clone flower is 5 flat
  opaque solid-colour discs, ~60% wide, on black. Fix needs
  gradient-filled translucent circles (a flower-primitive
  change), not just timing. (c) MAJOR — emblem tiny/faint at
  5.1 (render-vs-spec mismatch): ref emblem ~300px (23% wide),
  solid, centred; clone emblem ~95px (~11% wide, ~17% of
  height vs ~39% expected) and faint, although its code says
  `boxW: 420`, `animStyle: 'none'`, clip `hf4-emblem-in`
  4.8–5.5s outCubic from scale 0.6/opacity 0 to scale 1/opacity
  1 (should be ~scale 0.92, opacity ~0.81 at 5.1s). Pale discs
  visible at 5.1 are the flower50 crossfade (`hf4-flower50-in`
  5.0–5.3). See cross-template opacity-lag note. (d) MODERATE
  — gradient wrong: clone pink band is very hot/saturated
  magenta vs ref's softer pink; gradient fade-in runs 4.5–5.5s
  in code (`hf4-gradient-in`) but ref has the gradient
  full-frame by 4.5s (bleeds in 4.0–4.5) — at 4.5 the clone
  background is still black. Fix: move gradient fade-in to
  ~4.0–4.5s. Note ref background gradient appears to
  shift/flip over time (green top at 5.1 vs pink top at 4.5)
  while the clone gradient is static. (e) MODERATE — "Okay"
  card translucent/slow at 5.9: ref card is fully settled and
  opaque at 5.9s (frame 0060); clone card is ~50% transparent,
  washed out (centre-box mean RGB clone (193,124,140) vs ref
  (131,119,105) — bright pink gradient showing through). Rise
  clip is 5.8–6.2s (0.4s); ref rise completes by ~5.9–6.0s.
  Fix: shorten rise to ~5.8–6.0s. "okay" text also smaller than
  ref. (f) MODERATE — profile-card text overflow: at 7.4s the
  left card's "Suggested for you" is cut off at both sides
  ("uggested for yo") — text overflows its white profile card;
  ref fits fully. (g) MAJOR — end state at 9.4 wrong: ref
  shrinks the whole composition into a small centred card
  inside a big mint-green frame (black rect x 13–68%, y
  14–51%, 3 cards tiny in the centre); clone keeps the 3 cards
  large on a black background (x 27–60%, y 36–80%) with the
  gradient faded out and only small green diamonds at the
  edges. The 9.0–9.4s shrink beat does not produce the ref's
  end state. (h) Minor: "NOVA" is solid white in the clone vs
  outlined text in the ref. Matches: 3-card row positions/sizes
  roughly right (centres ~17%/50%/82%, widths ~13–14%,
  heights ~14–86.5% vs ref 12.5–87.5%). Creative-freedom:
  PASS — editor parts (20+ separate), flower ×3 rotation
  variants, emblem, gradient, orbs ×5, "okay" card group, row
  cards ×3 with separate heads/shoulders/texts/profile card,
  grid lines, green frame + diamonds all separate overlays.
  Minor: editor sidebar/drop-zone texts are fused blocks;
  gradient stops live in SVG XML (no gradient UI).
- S5 "Tunnel · Built From Viral" — closest to clean on motion:
  (a) MAJOR — text too small: white-glyph runs: ref text spans
  x 18.3–80.9% (62.6% wide, centre 49.6%) at both t=2.5 and
  t=4.7; clone x 30.7–68.6% (37.9% wide, centre 49.6%) at t=2.5
  and 30.7–69.5% (38.8%) at t=4.7. Height also ~half (y-run
  3.0% vs 5.9%). Fix: fontSize 48 → ~80 (width needs ×1.66,
  height ×~1.97; the differing ratios suggest the clone font is
  also narrower than the ref's grotesque). Vertical position
  actually matches (t=2.5 centre ~50% both; t=4.7 ref centre
  29.6% vs clone 27.1%) — an earlier "17% too low" reading was
  wrong. (b) MODERATE — X icon half off-frame: at 4.7 the X
  sits at the very bottom-left corner (~2%, ~92%), half
  clipped; spec places it at (−38,+35) → (12%, 85%). Note icon
  at the right edge (~96%, ~60%) vs spec (+40,0) → (90%, 50%).
  (c) MODERATE — white frame / circles / grid at 0.7 too small
  and too fast: ref white frame spans x ~10–84% (74% wide) at
  0.7s — a large filled white area with the grid visible in a
  central window; clone frame is a thin-outline rect spanning x
  30–70% (40% wide). Ref green circle outlines are large,
  overlapping the frame edges; clone circles are small/faint.
  Grid too faint. The outCubic shrink/grow easings front-load
  the motion vs the ref's more gradual collapse. The white frame
  is modelled as a border-only rect (`shp-hf5-frame-white`,
  fillOpacity 0, stroke white sw 10, shrink 0.5–1.2s) — the ref
  reads as a filled white card, not an outline. Circles
  `svg-hf5-circles` scale 0.5→2.0 over 0.6–1.7s. Matches: tunnel
  collapse to black by ~1.8s, text typing, row at 4.7 (6 cards:
  width ~12% ✓, pitch ~13.1% ✓, height ~34% vs ref 40%,
  centre y ~57% vs 60%), labels readable, empty frame at 6.0s
  (diff 3.8%). Creative-freedom: PASS — mini composition
  (gradient + 3 cards + orb), frames/grid/circles, text, icons
  ×4 (camera/play/note SVGs + X as text, all separate), creator
  cards ×6 each with separate card + head + shoulders + label
  (4 overlays per card). Typewriter is the documented per-word
  exception.
- S6 "Globe · Browser · Earth Zoom": (a) MAJOR — Earth
  background is the weakest visual in the set,
  decorative-not-integrated: ref is a realistic Earth photo
  (dark ocean, green/brown continents, white clouds,
  starfield); clone `earthBgSvg()` is flat saturated blue
  (#1D4ED8/#2563EB) with a giant green semicircle "continent"
  and flat white cloud ellipses — reads as a child's drawing /
  abstract flag. At 5.0 the zoomed Earth is flat blue + green
  semicircle. Same Earth SVG is reused in S7. Fix: replace the
  SVG with a real Earth photo (or a much better procedural
  Earth) — the flat SVG cannot be tuned into the ref.
  (b) MAJOR — Dock pill too narrow + icons too big: ref Dock
  pill spans ~3–93% wide (~90%); clone pill is 800 design px =
  45% wide (x 27.5–72.5%). Dock icons (40×40) are ~8.4% tall
  vs pill height 7% — icons overflow the pill and cover ~95%
  of it, so the pill is barely visible as slivers (0.0%
  dark-grey pixels in the dock band at t=5.0). Fix: widen pill
  to ~90% (boxW ~1600) and shrink icons 40 → ~22. Ref icons:
  12 icons spanning x 4.8–76.6%, pitch ~6.5%; clone has 8
  icons. (c) MAJOR — close-up at 3.4 is broken: ref is a
  coherent 1.8× zoom of the browser top-left (traffic lights
  large, tab, URL "hyperframes.studio", big "HyperFrames" logo,
  "Framey" card). Clone shows the Earth bg dominating, the
  close-up bg (`shp-hf6-cu-bg`, 1780×700, #1E1E1E, y −15)
  rendering at ~50% opacity (uniform (30,55,126) across the
  whole area; only 216 pixels near (30,30,30) in the top 70%),
  traffic lights missing/tiny at the left edge, URL pill
  "demopage.studio" and "DemoPage" logo (twice) too low/small
  and floating over the Earth. The cu-bg reaches full opacity
  only ~4.0–4.2s (95% at 3.8, exactly (30,30,30) at 4.2) — its
  0.2s fade-in (3.2–3.4) renders ~4× slow. Also the cu-bg is
  only 700 tall (covers top 70%), so the bottom 30% can never
  be covered — the close-up bg must be full-frame height. See
  cross-template opacity-lag note. (d) MODERATE — cursor final
  position wrong + move too early: clone cursor ends at (60%,
  94%) per its spec (+10,+44); ref cursor at 5.0 is at
  ~(74–76%, ~91–95%) over a Dock icon. At 4.8 the ref cursor is
  still mid-flight at ~(60%, 42%) over the ocean while the
  clone cursor is already at the Dock — the close-up→Dock move
  (3.8–4.4s) is ~0.6s too early; the ref's cursor dives to the
  Dock between ~4.8–5.0s. (e) MODERATE — browser window ~10%
  too wide: clone ~85% vs ref ~75% wide at 2.6; "NEW DISCORD"
  card missing (empty dark space top-right); thumbnails are
  empty flat rects (1 teal rect visible at 2.6; pop-in staggered
  2.5–2.9s). (f) S6 Dock pill at exactly t=5.0: the template
  duration is 5.0s, so the final-frame rule (overlay excluded
  when time == start+duration) may also contribute — but S7's
  pill at t=1.8 (interior, duration 3.3s) also showed ~0%
  pill-grey, so the icon-coverage explanation dominates.
  Matches: browser window at 2.6 roughly right in layout
  (sidebar/chat/hero/"REVERSE ANY VIDEO"/"Motion Effects").
  Creative-freedom: PASS for play/globe/app icon, browser
  window + parts (dots/tab/URL/sidebar/chat/hero/CTA/4 thumbs
  separate), close-up group, Dock icons, cursor. Minor: Earth
  artwork is one fused SVG (starfield+planet+continents+clouds
  not separately editable). Dock pill issue is a size/z-order
  question, not fusion.
- S7 "Desktop App · Hyper Effects": (a) MAJOR — window content
  overlaps: at 1.8s the "DemoPage" logo text appears twice in
  the top-left, overlapping the traffic-light dots; hero subtext
  "Remix any trending video" overlaps the "Reverse a video"
  pill button; chat text "…one of yours to change it." is
  clipped/overlapped by the hero card's left edge. Window frame
  itself is roughly right (x ~17–84% vs ref 18–82%, y ~4–71%
  vs ref 6–74%). (b) MAJOR — photo card too small: blue-card
  bbox at 4.1: ref x 25.4–74.6% (49.2% wide), y 23.2–76.8%
  (53.7% tall), centre (50%, 50%); clone x 26.5–65.6% (39.1%
  wide), y 28.6–71.6% (42.9% tall), centre (46.1%, 50.1%).
  Spec says 700×440 design px at (−3.9,0) = 39%×44% — **the
  spec's design-px→stage-% conversion is off vs the ref
  (55%×61%)**. Fix: enlarge card to ~55%×61% and re-centre x
  to 50%. (c) MAJOR — "Hyper Effects" text too small:
  white-text bbox at 4.1: ref x 17.7–82.7% (65% wide); clone x
  27.8–67.9% (40.1% wide); height 8.8% vs ref ~12.5% cap
  height. Spec fontSize ~110 is too small; ref needs ~180.
  Green border also thinner than ref (~0.6% vs ~1.4%).
  (d) MAJOR — Dock: same defects as S6 (pill too narrow, icons
  too big/covering pill; 0.1% pill-grey in the dock band at
  t=1.8). (e) MODERATE — cursor wrong at 0.6: clone cursor
  holds at (36%, 94%) per its spec (−13.75,+44); ref cursor at
  0.6s is at ~(73–76%, ~93–97%) over the right-side Dock icons
  — the S7 cursor START jumps ~38% left of where S6 ended. It
  should continue from S6's end position. (f) MINOR — menu bar
  appears too early: clone shows the menu bar at 0.6s (fades in
  0.0–0.3s); ref shows no menu bar at 0.6 (appears ~0.9–1.0s).
  (g) Earth background: same flat-SVG problem as S6 (bright blue
  + green semicircle where the ref has a dark photo Earth).
  Matches: menu bar, window layout, "and in the desktop app"
  text position is CORRECT (stage y +29 to +35.5% vs ref +28 to
  +34% — an earlier "30% too low" reading was a coordinate
  error), blur pulses at 5.5/6.3 confirmed numerically (mean
  gradient energy 3.58 at 4.1 → 2.58 at 5.5 and 6.3), fade to
  near-black at 7.0 (diff 27.4%, >80 only 8.9%).
  Creative-freedom: PASS — Earth bg, menu bar + 2 menu texts,
  Dock pill + 8 icons, cursor, app window + 23 parts
  (window/dots/tab/sidebar/logo/nav/user/chat/agent/welcome/
  prompt/hero/title/sub/CTA+text/"Motion Effects"/4 thumbs),
  desktop-app text, photo card + 5 heads + 5 shoulders (each
  person individually swappable), "Hyper Effects" text, black
  fade rect all separate. Minor: Earth fused SVG (same as S6).
- Cross-template findings: **No template is fully clean.** S5
  is closest on motion (only the text size, X icon and the
  too-small/fast tunnel collapse are wrong). S2's final card
  matches. Everything else has at least one major deviation.
  **Spec claims that are wrong (re-measured):** S3 "reference
  38%" for the title centre (actual 50%); S3 viral-card
  x-centre claim vs the contaminated blue-mask bbox; S2 phone
  pose (−8%, −13%) vs ref (47%, 25%); S7 photo-card
  design-px→stage-% conversion (39%×44% vs ref 55%×61%); S6
  cursor endpoint (+10,+44) vs ref ~(76%, 94%).
  **Structural (all templates): photo/video cards are SHAPE
  overlays with flat colour fills, not image overlays.** No
  evidence was found that a shape accepts an image fill, so
  Daniel's "click a card, swap its image" is unproven for these
  cards — rearranging/recolouring/re-motion works (separate
  overlays), but a one-click image swap may require replacing
  the overlay and re-attaching clips. Parent to confirm or
  restructure cards as image overlays.
- Not established (gaps): S7 t=7.0 canvas shot file is missing
  from the evidence set (`s7rv-canvas-t7_0.png` not found) — the
  7.0 fade-to-black verdict rests on the diff numbers (27.4%)
  only. S7 cursor at 1.8s not measured with PIL; S2 phone bbox
  could not be isolated by colour mask (desk green ≈ screen
  green) — the phone position/size verdict rests on the visual
  bbox read from the side-by-side. Real-time playback
  confirmation of the opacity-lag items is still open (play
  trigger not found; Space did not advance the playhead). Not
  visually re-checked in this pass: `sbs/s5-t5_8.png`
  (curl-off), `sbs/s3-t2_8.png` (blur), `sbs/s4-t1.png`,
  `sbs/s2-t0_6.png`, `sbs/s1-t3_2.png`/`s1-t3_4.png`,
  `sbs/s6-t3_8.png`/`s6-t4_2.png` (latter two covered
  numerically: cu-bg 95% at 3.8, 100% at 4.2).
- Probe flakiness (environmental, retried successfully):
  `verify.cjs` page-screenshot timed out twice at the first
  checkpoint; drawer-rail clicks intermittently hang (dispatch
  fallback used); one run failed "drawer did not open after 3
  attempts". A service restart during the S3 run wiped `/tmp`
  (lost first S1/S2 screenshots and the first probe script);
  rebuilt and re-ran everything. Dev server restarted with
  `npx vite --port 5199 --host 127.0.0.1` (log in evidence dir).

## Engine fixes — DONE 2026-12-03 ~19:30 WAT (fix phase, stage 1)

Both engine bugs from the re-verification pass are fixed, each in its own commit, re-verified against the references. Full record: `docs/PLAN-1-FIX-LOG.md` ("Plan 2 — Engine Fixes").

- **Size floors → 1px (4aae20e):** `svgMathAnimator.js:567-568` (40px) and `shapesAndClippingEngine.js:380-381` (36/28px) now `Math.max(1, ...)`. The floors inflated every small SVG/shape to ~85 design px and voided the S1 mark fix (60→30). Verified: S1 mark 16 canvas px (~30 design px), no overlap, 33/33 clips; S2 mark ~16–20px, 10/10; video #1 S3 flag dots 6 distinct rects, 35/35; video #5 S4 disc dot ~5px (≈7 ref px), 67/67. Closes the S1 "ONE DEFECT REMAINS" note and the S2 residual (b).
- **animP double-fade (cf40f6f):** `compositor.js:339` now `ov.animation && ov.animation !== 'none'` — an UNSET animation no longer triggers the legacy entrance fade. Verified at 8 checkpoints: S6 cu-bg (30,30,30) at t=3.4; S3 card median 255 at t=0.1; S4 emblem at clip-only 0.813 at t=5.1; video #1 X1 stage-dim gone in S1/S2/S3 (TL black reads 0). Video #1 S2 phone-screen-cover CONFIRMED WORKING (dark at 0.3, wallet lit at 0.8) — no fix needed; its wallet-balance gap ($84,290.50 vs ref $2,899 mid count-up) is a template-phase item.
- **RT note:** sub-second real-time targeting is impossible in this headless SwiftShader environment (render loop ~1fps, pill jumps ~1s). animP is a pure function of (time, speed, animation) evaluated identically in seek and playback, and seek reproductions match outCubic exactly at 8 checkpoints — verification uses those deterministic checkpoints.
- **Next:** template fixes resume in order — (1) video #2 S3–S7, (2) videos #1, #3, #4, #5, (3) video #5 S7–S14 aspectRatio, (4) creative-freedom restructuring. Video #6 stays PAUSED.
