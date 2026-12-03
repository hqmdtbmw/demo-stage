# Fix Log — projectStore / bento / recipe-preset store logic

Owner: store subagent. Scope: audit items §1.4, §1.6, §1.7, §5.2, §5.6, §5.7,
§5.9, §5.10, §5.11, §5.13. Do NOT edit PLAN-1-FIX-LOG.md (another agent owns it).
No commit, no push (Daniel's orders). `npm test` 31/31 throughout.

## Files changed (only these)

- `src/studio/projectStore.js` — all store-function fixes
- `src/studio/bentoGridRenderer.js` — `BENTO_LAYOUTS` + `drawBentoGridLayer` reflow
- `src/data/templatesCatalog.js` — header comment count only (24→34, 54→83)
- `src/data/motionRecipesCatalog.js` — header comment count only (42→50)

## Method

Unit A/B: `/tmp/pwtest-store/unit-store.mjs` (19 checks, fixed code) and
`/tmp/pwtest-store/unit-store-orig.mjs` (11 old-behaviour checks). Both run with
`node --import ./tests/esm-loader.mjs`. With the fix stashed, all 11
old-behaviour checks reproduce the bugs; with the fix applied, 0 reproduce and
all 19 fixed checks pass.
Live A/B: `/tmp/pwtest-store/live-bento.cjs` (headless Chromium vs vite :5199,
own dir — NOT /tmp/pwtest) + `/tmp/pwtest-store/render-bento.mjs` (mock-ctx
bounds for `drawBentoGridLayer`). Screenshots in the same dir.
Probe quirks (additions to PLAN-1-FIX-LOG's list): the "New Project" modal can
take ~10s to appear — wait for `div[role="dialog"]` to APPEAR before clicking
"Launch Tailored Studio →", then wait for it to detach; the + Bento button
lives under the left-panel tab labelled "Layers" (internal id `text`), so click
that tab first.

## 1. §1.4 Bento layouts are landscape-only — FIXED

Problem: `createDefaultBentoOverlay` hardcoded `boxW 760, boxH 410, layout
hero-3`; `BENTO_LAYOUTS` had only 3 landscape layouts; `drawBentoGridLayer`
clamped width and height independently, squeezing the landscape grid into a
strip on 9:16.
Fix:
- New exported helpers in projectStore: `isPortraitAspect(aspectId)` (via
  `db.aspectRatios`), `resolveBentoLayoutForAspect(layout, isPortrait)`
  (`hero-3↔hero-stack`, `grid-3x2↔grid-2x3`, `grid-2x2` untouched).
- `createDefaultBentoOverlay(t, dur, overrides)` is aspect-aware: pass
  `overrides.isPortrait`, `overrides.orientation === 'portrait'`, or
  `overrides.aspectRatio` (e.g. `'ig-reel'`) and it defaults to a tall box
  (410×760) + `hero-stack` (y 0). Explicit `boxW`/`boxH`/`layout` still win;
  an orientation-specific layout is reflowed to its counterpart. The meta keys
  are stripped so they never land on the overlay. Landscape defaults unchanged.
- `BENTO_LAYOUTS` gains `hero-stack` (portrait) and `grid-2x3` (portrait) plus
  an `orientation` field on every entry (left panel now offers all 5).
- `drawBentoGridLayer` reflows at render time: a landscape-only layout on a
  portrait stage renders as its portrait counterpart, the BOX is reflowed to
  portrait proportions too (760×410 → 410×760), and the grid is fitted with
  one uniform scale preserving the (reflowed) box aspect. Portrait stages allow
  a taller grid (72% of stage height vs 56% landscape). New rect branches for
  `hero-stack` (hero on top, one wide tile, two halves) and `grid-2x3`
  (2 cols × 3 rows). Hero sparkline is drawn only when the hero tile is
  ≥100 units tall — on a short tile it struck through the subtitle.
Evidence (renderer, mock ctx, 540×960 portrait stage, box 760×410):
- BEFORE (stashed): grid 421.2×410.0, aspect **1.027** (squeezed; box aspect 1.854).
- AFTER: grid 372.9×691.2, aspect **0.539** (portrait box proportions).
- Landscape 1600×900 unchanged in both: 760.0×410.0, aspect 1.854.
Live (screenshots `/tmp/pwtest-store/bento-portrait-{before,after2}.png`):
- BEFORE on 9:16: hero-3 squeezed into a near-square strip; tiles squat.
- AFTER on 9:16: tall portrait stack — hero tile on top (CORE ENGINE / 60 FPS /
  Adaptive GPU Pipeline + sparkline below the subtitle, no overlap), KINETIC
  TYPE wide tile, OPTICS + EXPORT side by side; every subtitle fully legible.
- Regression guard (`bento-portrait-land.png`, landscape 4:3): classic hero-3,
  byte-identical layout to before, all text legible.
- My first AFTER run exposed a real defect in my own hero-stack geometry (short
  tiles clipped subtitles, sparkline crossed the subtitle); fixed by the
  box-reflow + taller portrait cap + sparkline gate above, then re-verified live.
OPEN / for the StudioView agent: `StudioView.handleAddDemoLayer('bento')` calls
`createDefaultBentoOverlay(t, dur, overrides)` with NO aspect info, so a bento
added from the UI in a 9:16 project is still *stored* as 760×410 hero-3 — the
renderer reflow makes it *render* correctly, but the stored box and the
left-panel Width/Height sliders (760/410) disagree with the rendered grid.
Pass `{ isPortrait }` (or the project `aspectRatio`) through when creating it.
Pre-existing cosmetic, NOT fixed (out of scope, tile fill, not store logic):
the hero tile's "60 FPS" metric is dark ink on the dark end of the hero
gradient — low contrast in both before and after shots.

## 2. §1.7 Dead ternary in createProjectFromDevice — FIXED

`aspectRatio: isWide ? 'screen-4-3' : 'screen-4-3'` → now
`isWide ? 'screen-4-3' : 'ig-reel'` (wide = Laptop/Monitor/Universal/
Essentials per the existing `isWide` test; phones/tablets/watches get 9:16).
Unit: phone → `ig-reel`, laptop → `screen-4-3`; before, phone was `screen-4-3`.

## 3. §1.6 Multi-device combo destroys devices — FIXED

`applyMultiDeviceComboToSlide` now matches each combo slot to an unused
existing device of the same `deviceId` (closest position wins when several),
keeping its uid, animations, custom screen (`customScreenUrl/Type` — the
combo's screen preset applies only when there is no custom screen) and all
other fields; only the combo pose (position/rotation/scale) is applied. Slots
with no match get fresh instances; devices the combo doesn't use are removed.
The camera is left alone — the old `posZ: max(11.4, …)` force is gone.
Unit: phone uid + 1 hand animation + `vault://` custom screen survive a
`combo-browser-phone` apply; browser added fresh; camera posZ stays 9.6.
Before: new uid, 0 animations, camera forced to 11.4.

## 4. §5.6 + §5.10 Motion recipes clobber the slide — FIXED

`applyMotionRecipeToSlide` now:
- MERGES: `overlays: [...existing, ...recipeOverlays]` (was: recipe only).
- NEVER shrinks duration: `dur = max(slide.duration, recipe.duration, 2.0)`
  (was `max(2, recipe.duration || slide.duration)` — a 10s slide became 3.2s).
- Leaves `spaceType3D` alone unless the recipe explicitly ships it (was:
  forced `{ enabled: false, style: 'none' }` for 47/50 recipes).
- Custom headline goes to the FIRST TEXT overlay (`findIndex(type === 'text')`,
  was: only if `recipe.overlays[0]` is text — `bento-match-cut-reel` opens with
  a bento, so the headline was discarded).
- Text duration is capped at the SLIDE duration, not the factory's 3.6s: a
  recipe text with no explicit duration now runs to `dur - startTime` (4.9s on
  a 5s slide; was 3.6s), while explicitly short recipe texts keep their length.
- Bento recipe overlays on a 9:16 recipe (`aspectHint: 'ig-reel'`) are created
  with `{ isPortrait: true }`, so they reflow (see §1).
Unit: 10s slide + own text layer + enabled cylinder 3D text + recipe
`flat-pure-white-apple` → duration stays 10, own layer kept, recipe layer
appended, 3D text still enabled; `bento-match-cut-reel` + headline → the text
overlay (not the bento) reads the headline. (The `aspectHint` → 9:16 forcing
in `StudioView.handleApplyMotionRecipe` is the StudioView agent's item.)

## 5. §5.2 + §5.11 Motion presets never animate the device — FIXED

New signature (documented here for the StudioView agent):
`applyAnimationPresetToSlide(slide, presetId, options = {})`
`options = { targetDeviceUid?: string }`
- When `targetDeviceUid` names a device on the slide, that device ALSO gets a
  device animation clip, merged into its existing clips. The clip comes from
  `preset.deviceMotion` / `preset.deviceAnimation` when present (normalised to
  the device-clip pose shape `x/y/z/rx/ry/rz/sx/sy/sz/lidAngle`, camera-style
  `posX/rotY` keys mapped), otherwise it is derived from the preset's own
  tags/name with the first camera clip's timing/easing: Rotate/Spin/Orbit →
  `ry +32, rx +6`; Flip → `ry +180`; Zoom/Push/Macro/Crash → `z +0.45`,
  scale ×1.08; Float/Levitate/Rise/Bounce → `y +0.35`; anything else → gentle
  `z +0.25, ry +14`. Label: `${preset.name} · Device`.
- When the option is omitted, behaviour is camera-only as before, EXCEPT the
  pre-existing laptop lid branch (below).
- Laptops (§5.11): the lid clip is now MERGED into the laptop's existing device
  clips (was: replaced by a single-element array) and `lidAngle` is NO LONGER
  written onto the device base pose (was: snapped to `toLid`, so the laptop
  rendered open in mockup view before playback). The clip itself still animates
  `lidAngle` from `fromLid` to `toLid`.
Unit: phone + `anim-swing-lr` + target → 1 device clip ("Orbit Left to Right ·
Device"); without target → 0. Laptop with a hand clip at 3–4s + lid preset →
2 clips (hand kept + Lid Unfold), base `lidAngle` stays 45 (was: 108, 1 clip).

## 6. §5.7 Presets destroy hand-keyed camera clips — FIXED

New exported helper `mergeAnimationClips(existing, incoming)` and the merge
rule (also in a code comment at the helper): **incoming preset/DOP clips win
only where they overlap in time; existing clips that do not overlap ANY
incoming clip are kept untouched; an existing clip that overlaps an incoming
clip is dropped whole (not split) and replaced by the incoming clip.** Result
sorted by startTime. Applied in `applyAnimationPresetToSlide`,
`applyDopPresetToSlide` (camera) and to device clips (lid / device-motion).
Consequence: re-applying the same preset replaces its own previous clips
instead of duplicating them.
Unit: hand clip 2.5–3.5s survives `anim-bounce-pop` (0.15–1.5s); applying it
twice still yields exactly 2 clips; DOP Dolly Zoom keeps a 3.6–4.0s hand clip.

## 7. §5.13 Static-pose convention + counts — FIXED

- `slide.camera` is now the FIRST clip's START pose in both paths: Motion
  presets changed from last clip's END pose to first clip's START pose (the
  pose the animation begins from — the honest static/preview pose); DOP
  already used the first clip's start pose and is unchanged. A preset with no
  camera clips but a `staticCamera` (Clean Still Angle) still uses that.
  Unit: `anim-vertigo-pull` on a phone → camera posZ 5.2 (first `from`), was 9.5.
- Counts (data files only): `motionRecipesCatalog.js` header "42 Award-Winning
  Presets" → **50** (`MOTION_RECIPES.length` verified 50); `templatesCatalog.js`
  header "Ready-Made Animation Presets (24) & (54 Templates: 44 Clips + 10
  Full)" → **34 presets** (10 FirstBank + 24 local) and **83 templates (66
  Clips + 17 Full)** (counts verified by importing the catalogs). The "42
  Motion Recipes (1-Click)" button label itself lives in `ShotsRightPanel.jsx`
  (another agent's file) — note: the left panel already reads the live count
  and now shows "Recipes (50)". The v4Motion test name "All 42 Motion
  Intelligence Recipes" is a test-file string, not in my allowed files; its
  assertion (`>= 40`) passes with 50.

## 8. §5.9 New text never enters the kinetic engine — FIXED

`createDefaultTextOverlay` now defaults `kineticPreset: 'mask-slice-up'`,
`kineticGranularity: 'word'`, `kineticOrder: 'forward'`, `kineticLoop: 'none'`,
`kineticOut: 'none'`. That is the default the Add Text button / left panel
already pass (`StudioView` `handleAddTextOverlay({ kineticPreset:
'mask-slice-up', kineticGranularity: 'word' })`) and the fallback the recipe
path uses — the factory now matches it instead of leaving the field unset,
which the compositor gate (`ov.type === 'text' && ov.kineticPreset &&
ov.kineticPreset !== 'none'`) skipped. An explicit
`overrides.kineticPreset: 'none'` still opts out (unit-checked). Note: texts
created by other factories in this file (`generateAutoDemoReelSlides` etc.)
now also carry the default kinetic preset; that is the intended behaviour
change for this item.

## Regression guards

- `npm test`: 31/31 pass (unchanged).
- Unit script: 19/19 pass on fixed code; 11/11 old-behaviour checks reproduce
  on stashed original, 0/11 on fixed code.
- Repeated preset/recipe applies do not duplicate clips (merge rule, §6).
- Landscape bento unchanged (renderer numbers + live screenshot).
- Portrait bento does not break landscape bento (separate layouts/branches).
- `createDefaultBentoOverlay` with no overrides is byte-identical to before
  (760×410 hero-3, y 8).
- Left alone on purpose: `package-lock.json`, `src/data/user-projects.json`
  (already modified before this work — dev-server autosave / other agents),
  `src/pages/StudioView.jsx` (modified concurrently by another agent).
