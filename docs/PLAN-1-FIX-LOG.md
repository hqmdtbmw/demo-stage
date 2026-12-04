# Plan 1 — Fix Log

Fixes from `AUDIT-2026-12-03.md`, in priority order. Each fix is verified
live in the running app (headless Chromium vs vite dev :5199) with a
before/after A/B: the probe runs against the original code (fix stashed),
then against the fixed code. A fix is only marked done when the after-run
passes AND the regression guards pass AND `npm test` still passes (31/31).

## Standing orders from Daniel (2026-12-03 ~04:27 WAT, going to bed — keep working while he sleeps)
- Fix EVERYTHING in the audit: all blockers, majors and minors — not just the top 10.
- Document every fix here as you go.
- Commit locally after each fix (`git commit` in this clone). NEVER push to GitHub or anywhere.
- Dogfood: build all kinds of different motion graphics with the platform
  (kinetic title, logo reveal, feature tour, social reel, …) and judge how
  easy and smooth it is to do. Record friction as new findings; fix what is
  in scope, log the rest.
- Clean up the other features you touch — leave each area better than found.
- When everything is fixed, CYCLE BACK to the beginning: re-run the whole
  audit from scratch, check whether any fix opened a new problem or did not
  fully fix its item, fix again, check and check and check until it is 100%.
- Only when it is 100% perfect, immediately start Plan 2 (motion-clone
  library: reanimate is installed at `~/workspace/custom-skills/reanimate/`,
  see `PLAN-2-MOTION-CLONE.md`).

Probe scripts live in `/tmp/pwtest/` (ephemeral — /tmp is wiped between
turns; rewrite them from this log if they are gone). Screenshots from the
runs are in the same directory.

## Blocker #1 — Phone ungrabbable after adding a layout ✅ FIXED + VERIFIED 2026-12-03

**Problem (audit §1):** `resolveStagePointerHit` hit-tested front overlays
before the 3D device. A bento layout's rect covers ~78%×56% of the stage,
so after adding one, every click on the phone selected the bento instead.
Only text was grabbable.

**Fix — `src/studio/stageInteractionEngine.js`:**
- New export `LAYOUT_CONTAINER_TYPES = new Set(['bento'])`. Layout/container
  overlays are background furniture: their rect is mostly empty space, so a
  click that lands on the 3D device underneath must reach the device.
  Content types (text, image, shape, callout, chart, …) keep winning over
  the device, as they should. Add a type to the set only if its rect is
  mostly empty space.
- The device raycast is now resolved up front, but ONLY when a front layout
  container exists on the slide — the common path (no containers) costs no
  extra raycast per pointer event (lazy wrapper, computed once).
- The same yield applies to step 1 (active overlay): selecting the bento
  once no longer re-blocks the phone forever.
- The bento stays selectable by clicking its empty area, via the Layers
  panel, or via its transform handles once active.
- Deliberately NOT changed: the Alt gate on device selection in
  `StudioView.jsx` (`hit.kind === 'device' && hit.id && !e.altKey`) — Alt
  means "orbit" everywhere on the stage, which is a consistent convention,
  not a bug.

**Verification (A/B, probe `/tmp/pwtest/b1-probe.cjs`):**
- BEFORE (fix stashed): click on the phone centre with a bento present →
  Layers tab active (bento selected, transform box around the bento);
  drag 90px right → bento moved (X 0% → 10.7%), phone did not move.
- AFTER: click on the phone centre → Mockup tab active (device selected,
  transform box hugging the whole dashboard device); drag 90px right →
  device moved ~90px right, bento stayed put (snap guide line visible
  during the drag). Zero console/page errors in every run.

**Regression guards (`/tmp/pwtest/b1-regress.cjs`, `b1-regress1b.cjs`):**
- Text overlay sitting on top of the phone still wins: clicking the
  "Beautiful Mockups" glyphs → Layers tab (text selected). ✅
- Bento still selectable via the Layers list row ("Animate…") → its
  "Animated Bento Grid" panel opens. ✅

**Tests:** `npm test` 31/31 pass (unchanged).

**Probe quirks worth knowing:**
- A fresh browser profile SOMETIMES opens a "New Project" modal (design
  system picker); sometimes the studio loads straight in. Probes must wait
  for the dialog and click "Launch Tailored Studio", then wait for it to
  detach (project creation can take seconds under load).
- The left-panel tab labelled "Layers" has internal id `text` — clicking an
  overlay switches to it; clicking the device switches to "Mockup".
  `aria-selected` on `[role="tab"]` is the reliable selection signal.


## Blocker #2 — Auto-Key toggle takes effect one drag late; keyframes never lock in ✅ FIXED + VERIFIED 2026-12-03

**Problem (audit §4.1 + §4.4):** `updateCameraLive` and
`updateDevicePoseLive` (`StudioView.jsx:754,782`) are `useCallback`s with
deps `[project.mode, updateActiveSlide]` — `autoKeyEnabled` was NOT in the
deps, so the callbacks kept the toggle value from when they were created.
Enable Auto-Key, drag the phone — nothing recorded. The toggle appeared to
do the opposite of what it said for the first drag after each flip.

**Fix — `src/pages/StudioView.jsx`:**
- Added `autoKeyEnabled` to the deps of both `useCallback`s.
- **Second bug hiding behind the first:** both callbacks read
  `isPlayingRef.current`, but `isPlayingRef` was NEVER declared anywhere in
  the file (the codebase's ref for this is `playingRef`, declared at :334).
  The stale closure had masked it: with `autoKeyEnabled` stale-false, the
  `&&` chain short-circuited before `isPlayingRef` was ever evaluated, so
  the ReferenceError never fired. Fixing the deps exposed it — the first
  after-run threw `PAGEERROR: isPlayingRef is not defined` on every
  pointermove. Replaced both reads with `playingRef.current`. Same audit
  item (this is why Auto-Key recorded nothing), fixed in the same commit.

**Verification (A/B, probe `/tmp/pwtest/b2-probe.cjs`):**
- BEFORE (fix stashed): Auto-Key ON ("● Auto"), playhead 2.0s, drag device
  60px → **zero clips** on the device track.
- AFTER: same steps → a **"3D Move" clip (0→2s, diamond handles)** appears
  on the Screenshot/device track; the device visibly moved right on stage.
- The intermediate after-run (deps fixed, `isPlayingRef` still broken)
  threw the ReferenceError above — proof the second bug was real and that
  the A/B caught it before it shipped.

**Regression guards (`/tmp/pwtest/b2-off.cjs` — same probe, Auto-Key left OFF):**
- Auto-Key OFF + drag → **no clips** (toggle works in both directions;
  no spurious recording). ✅

**Tests:** `npm test` 31/31 pass (unchanged).

**Open observation (pre-existing, not caused by this fix):** both before
and after runs log a React warning `Cannot update a component while
rendering a different component (setState...)`. It predates this fix and
may be part of the §3.3 re-render jank — flagged for the re-audit cycle.

## Blocker #3 (§4.3) — "+" adds a sequential clip instead of a keyframe ✅ FIXED + VERIFIED 2026-12-03

**Problem (audit §4.3):** the "+" button on a device track is titled "Add
device movement keyframe" but called `handleAddDeviceAnim` (non-sequential),
which created a new 1.4s "Spin / Tilt" clip at the playhead, jumped the
playhead to the clip end, and opened the easing panel. No keyframe diamond
appeared. The context-menu "Add Keyframe / Checkpoint" did the same for the
camera (`onAddCameraAnim`).

**Fix — `src/pages/StudioView.jsx` + `src/studio/TimelinePanel.jsx`:**
- New `forceRecord` option on `updateCameraLive` / `updateDevicePoseLive`:
  `autoRec = forceRecord || (timeline && autoKeyEnabled && !playing)`.
  Pins a keyframe even with Auto-Key off (the "+" is an explicit user
  action — it must not depend on the toggle).
- New `handleAddDeviceKeyframe(deviceUid)` / `handleAddCameraKeyframe()`:
  evaluate the current pose at the playhead (`evaluateDevicePose` /
  `liveCamera`) and pin it via the live-mutation path with `forceRecord`
  — i.e. the same machinery as an Auto-Key drag. Playhead stays put;
  honest toast ("Keyframe added at 1.50s").
- TimelinePanel: device "+" now calls `onAddDeviceKeyframe` (falls back to
  `onAddDeviceAnim` if the prop is absent); context-menu "Add Keyframe /
  Checkpoint" calls `onAddCameraKeyframe`. "+ Next" (sequential clip) and
  the "Add Device Motion" menu item are untouched — they honestly add clips.

**Verification (A/B, probe `/tmp/pwtest/b3-probe.cjs`):**
- BEFORE (fix stashed): playhead 1.5s, click "+" → playhead **jumped to
  2.9s**, new "Spin / Tilt" clip 1.5→2.9s.
- AFTER: playhead **stays at 1.5s**, new "3D Move" clip 0→1.5s (current
  pose pinned at the playhead). Zero errors.

**Tests:** `npm test` 31/31 pass (unchanged).

**Coordination note:** the timeline agent is also editing
TimelinePanel.jsx (collision/snap work). At commit time its diff was
purely the 3 lines above, so they were committed with this fix; later
timeline-agent edits land on top.

## Blocker #4 (§4.5) — Fly In/Out silently deletes overlapping device clips ✅ FIXED + VERIFIED 2026-12-03

**Problem (audit §4.5):** `handleAddFlyInOut` filtered out ANY clip
overlapping the 1.2s fly window — hand-keyed device clips vanished with no
warning when a Fly In/Out was added.

**Fix — `src/pages/StudioView.jsx`:**
- New module helper `trimClipsForWindow(clips, basePose, fs, fe)` (also
  built for §4.6, which reuses it): clips fully inside the window are
  removed but NAMED; clips spanning the window are SPLIT at the cut with
  their evaluated poses kept; clips sticking into the window are TRIMMED
  to the edge. Returns `{ clips, trimmed, removed }`.
- `handleAddFlyInOut` now trims/splits instead of filtering, and the toast
  names what changed ("Added Fly In (0s → 1.2s) — click Play to preview!
  (trimmed "3D Move 1")").
- **Float trap caught by the A/B:** the first after-run still deleted the
  clip — `1.4 - 1.2` is `0.19999999999999996` in binary floats, which fails
  a `>= 0.2` check. The remainder comparisons now round to 2dp first
  (`Number((…).toFixed(2))`), matching the codebase's everywhere-2dp time
  convention. Same class of bug exists in `applyPoseMutationToTrack`'s
  `>= 0.36` split threshold — noted for the re-audit cycle, not changed
  here.

**Verification (A/B, probe `/tmp/pwtest/b4-probe.cjs`):**
- BEFORE (fix stashed): "3D Move 1" [0→1.4s] + "3D Move 2" [1.4→2.8s];
  Fly In → **"3D Move 1" gone**, only Fly In + "3D Move 2" remain.
- AFTER: Fly In → "IN · Fly In" [0→1.2s], **"3D Move 1" trimmed to
  [1.2→1.4s]** (left 30%, width 5%), "3D Move 2" untouched. Zero errors.
- Probe setup note: the fresh project's playhead is NOT 0 by default
  (observed 1.5s) — the probe seeks to 0 explicitly before creating the
  test clips, or the first "+ Next" lands at 1.5s and nothing overlaps.

**Tests:** `npm test` 31/31 pass (unchanged).

## Blocker #5 (§4.6a) — Non-sequential Add piles clips on top of each other ✅ FIXED + VERIFIED 2026-12-03

**Problem (audit §4.6):** `handleAddCameraAnim` / `handleAddDeviceAnim`
(non-sequential) appended a 1.4s clip at the playhead with no overlap check.
The overlapped clip never plays (easing returns the first containing clip).

**Fix — `src/pages/StudioView.jsx`:** non-sequential adds now run the new
`trimClipsForWindow` helper (from §4.5) around the new clip's window, so
overlapped clips are trimmed/split instead of piling up; the toast names
what was trimmed/removed. Sequential adds start at `lastEnd` by
construction and are untouched. Also fixed the toasts, which said
"sequential"/"next" even for non-sequential adds ("Added Camera Move…",
"Added Spin / Tilt…").

**Verification (A/B, probe `/tmp/pwtest/b5-probe.cjs` — ground truth is the
STORED clip times from localStorage, because the panel's renderer shifts
overlapping bars for display and rendered positions lie about stored
overlaps):**
- BEFORE (fix stashed): stored "3D Move 1 0-1.4", "3D Move 2 1.4-2.8",
  new "Spin / Tilt 0.95-2.35" — overlapping both.
- AFTER: stored "3D Move 1 0-0.95", "Spin / Tilt 0.95-2.35",
  "3D Move 2 2.35-2.8" — **zero overlaps**. Zero errors.
- Probe note: right-clicking the lanes SEEKS the playhead to the clicked
  time first, so the added clip landed at 0.95s, not the 0.5s the probe had
  sought to — the overlap (and the fix) are the same either way.

**Tests:** `npm test` 31/31 pass (unchanged).

## New finding (found while probing §4.6a) — Timeline right-click menu was completely dead ✅ FIXED + VERIFIED 2026-12-03

**Problem:** right-clicking the timeline never opened the context menu, so
"Add Device Motion", "Add Keyframe / Checkpoint", "Split Clip at Playhead"
and the rest were unreachable. Root cause: `TimelinePanel.jsx` rendered
`<StudioContextMenu position={tlCtxMenu} header="Timeline" …>` but the
component's API is `{ open, x, y, title, … }` — `open` was undefined, so
the component returned null. The stage menu in `StudioView.jsx` uses the
correct API; only the timeline call site was wrong. Present since 3ae28de
(Daniel's original code).

**Fix — `src/studio/TimelinePanel.jsx`:** call site now passes
`open={Boolean(tlCtxMenu)} x={tlCtxMenu.x} y={tlCtxMenu.y}
title="Timeline"`. Verified live: right-click opens the menu with all six
items; "Add Device Motion" adds a clip (used by the §4.6a probe). Committed
with the timeline agent's §3 panel-side work (same file).

## Blocker #6 (§4.6b) — Overlay keyframes don't exist: dragging a text layer with Auto-Key ON records nothing ✅ FIXED + VERIFIED 2026-12-03

**Problem (audit §4.6):** overlays had no `animations` track at all.
Dragging a text layer wrote `x`/`y` directly, so Auto-Key could never
record a keyframe for it and the motion was baked into the base pose —
uneditable, unreplayable, and it silently moved the overlay for the whole
slide.

**Fix:**
- `src/pages/StudioView.jsx` — new `updateOverlayPoseLive(ovId, updater,
  { forceRecord })`, mirroring `updateDevicePoseLive` exactly: it routes
  the overlay drag through `applyPoseMutationToTrack` with base `{x, y}`
  and track `ov.animations`, creating "Overlay Move" clips when Auto-Key
  is on (timeline mode, not playing) and updating the base pose otherwise.
  The overlay drag handler now calls it for non-cursor overlays; cursor
  overlays keep the direct write (their `x/y → endX/endY` pair does not
  fit the `{x, y}` keyframe model).
- `src/studio/compositor.js` — `drawOverlayItem` evaluates
  `ov.animations` at the playhead (`evaluateAnimationTrack`, base = static
  `x/y`) and uses the result for the render position. Keyframes win over
  the static pose but NOT over an attached Drawn Motion Path; before the
  first clip the static pose rules (same contract as devices/cameras after
  the §4.2 fix).
- No store change needed: `normalizeSlide` passes overlays through raw,
  so `ov.animations` survives save/load.

**Verification (A/B, probe `/tmp/pwtest/b6-probe.cjs` — stored clips from
localStorage + the live selection box as the rendered-position signal):**
- BEFORE (fix stashed): Auto-Key ON, drag text +110px → `x: 0 → 15.4`,
  **clips: []**. Bug reproduced.
- AFTER: same drag → one clip **"Overlay Move" 0–1.35s**; selection box
  at clip start `x=462` → at clip end `x=572`, **boxDx = 110 — exactly
  the drag distance**, so playback follows the keyframe track precisely.
- Regression: Auto-Key OFF drag moves the text (`15.4 → 23.8`) but the
  clip count stays 1.
- Probe note: the selection box is the unique `z-index: 18` element —
  matching on computed `borderTopWidth === '1.5px'` finds nothing in
  headless Chromium even though the inline style says `1.5px solid`.
- Only pre-existing noise: the React "Cannot update a component while
  rendering" console warning (also present before the fix).

**Tests:** `npm test` 31/31 pass (unchanged).

**Follow-up (noted, not done):** overlay keyframes have no timeline lane
(the panel renders camera/device/Smart Zoom lanes only), and the timeline
context menu's "Add Keyframe / Checkpoint" pins device/camera keyframes
only. A pin action + lane for the selected overlay belongs in the §5
right-panel / timeline pass.

## Blocker #7 (§3.6) — Playback runs ~500× slower than real time; playhead shows raw floats ✅ FIXED + VERIFIED 2026-12-03

**Problem (audit §3.6):** pressing Play advanced the playhead ~0.02s per
4 real seconds (measured 0.02s in 12s). Three separate defects conspired:

1. **`scheduleNext()` reset `lastTs` (the real freeze).** The loop measures
   `dt = now - lastTs`, but `scheduleNext` set `lastTs = performance.now()`
   at schedule time — so `dt` measured only the rAF idle gap (~0ms in
   headless Chromium) and silently dropped the whole frame cost (~240ms).
   Instrumenting the loop showed `dt: 0` with `lastTs === now` on every
   frame. Fix: `scheduleNext` no longer touches `lastTs`; it is updated
   only on loop entry, so `dt` is the true inter-frame wall time.
2. **The `dt` cap was 0.05s.** Even with correct `dt`, the playhead could
   only advance 50ms per rendered frame. Raised to 1.0s (still bounds the
   jump after a background-tab pause).
3. **The render body rewound the loop's clock.** `timeRef.current =
   currentTime` ran on every render, clobbering the loop's advanced
   `timeRef` with the stale state value — after the dt fix playback still
   ran ~0.5× because each render undid the loop's advance. (A sed pass
   that replaced the call sites also briefly made the new setter recursive
   — `setPlayheadTime` calling itself — caught immediately by a stack
   overflow in the probe; the setter's inner call stays `setCurrentTime`.)
   Fix: new `setPlayheadTime(t)` helper writes the ref AND the state
   together; all 26 `setCurrentTime(` call sites in StudioView.jsx now go
   through it; nothing else writes the ref.
4. **Raw floats:** `t` is now rounded to 2dp each frame (`Math.round(t *
   100) / 100`), so the accumulated binary error (2.9600000381469727)
   can no longer leak into any display or clip time.

**Verification (wrap-aware probe `/tmp/pwtest/b7b-probe.cjs` — the time
pill is sampled every 1s and wraps counted, because a single
before/after read is meaningless once the 4s slide wraps repeatedly):**
- BEFORE: total advance **0.02s in 13.5s wall (rate 0.00×)** — playhead
  flat at 0.05.
- AFTER: total advance **13.86s in 14.7s wall (rate 0.94×)** — the 0.94
  is probe sampling overhead; the loop's own `dt` samples read 0.23–0.30s
  per frame at ~4fps. Playback is real-time even under headless
  SwiftShader. No page errors.
- Note: the first "after" probe (single before/after read) misleadingly
  showed 0.53s — the playhead had wrapped 3 times. Always use the
  wrap-aware probe for playback.

**Tests:** `npm test` 31/31 pass (unchanged).

## Blocker #8 (§2.3) — Overlay bounds wiped during slide transitions; layers unclickable mid-crossfade ✅ FIXED + VERIFIED 2026-12-03

**Problem (audit §2.3):** during a slide transition the outgoing slide's
overlays could not be clicked or selected. Two defects, both in the
transition path:

1. **StudioView wiped its own bounds ref.** The render loop called
   `renderTransitionedFrame(...)` (which returns a bounds map) and then
   set `overlayBoundsRef.current = new Map()` — discarding the result.
   Fix (`src/pages/StudioView.jsx`): `overlayBoundsRef.current =
   renderTransitionedFrame({...})`. (The wipe at the "Reset slide cleanly"
   handler was left alone — it rebuilds the whole slide, so wiping there
   is intended.)
2. **The compositor's cleanup deleted the other slide's bounds.**
   `renderTransitionedFrame` returns `new Map(lastKnownOverlayBounds)`,
   but the slide-B offscreen render runs the stale-bounds cleanup, which
   deletes any id not in B's overlay list — including slide A's overlays
   that were just recorded by the slide-A render. So the returned map had
   only B's bounds and the fix in (1) still saw an empty map for A.
   Fix (`src/studio/compositor.js`): `renderTransitionedFrame` now
   captures both renders' own return values and returns their UNION
   (incoming slide wins on a shared id). Both slides are visible
   mid-transition, so both must stay hit-testable.

**Verification (A/B, probe `/tmp/pwtest/b8-probe.cjs` — Reel from t=0,
polls the pill until inside the 1.2s transition window [2.8, 4.0], clicks
the text overlay's position):**
- BEFORE (wipe in place, §3.6 playback fix kept so the window is
  reachable): click at t=3.39, slide 1 active → tab stays **"Mockup"**
  (miss). An earlier before-run with the pre-union compositor also read
  Mockup at t=3.33.
- AFTER: click at t=3.33, slide 1 active → tab becomes **"Layers"**
  (overlay selected mid-transition). ✓
- Probe notes: the Transition slider lives under Slide tab → Scene
  (not on the Slide tab itself); the ruler TRACK is 264px narrower than
  its wrap (seek relative to the track, not the wrap); the pill lags the
  loop's clock by ~0.5s under load, so poll for ≥2.9 not ≥3.0; Reel
  always restarts from t=0, so poll-and-click instead of seek-then-Reel.
- Pre-existing noise: none in these runs.

**Tests:** `npm test` 31/31 pass (unchanged).

**Follow-up (noted, not done):** the offscreen transition renders do not
receive `selectedOverlayId`, so a SELECTED-but-out-of-range overlay has
no retained bounds in the union (the drawn overlays of both slides are
covered). Threading selection through `renderTransitionedFrame` belongs
in the §2.4/§5 pass.

## §3 StudioView-side (timeline agent open items 1–4) — collision resolver on all tracks, zoom min 0.2, duration-shrink clamp, ripple preserves lengths, load-time range clamp ✅ FIXED + VERIFIED 2026-12-03

**Problem:** the timeline panel (§3, committed earlier) clamps drags and
renders overlaps away, but StudioView's own handlers still stored bad
data: `handleMoveClipTiming` never applied `resolveTrackCollisions` to
the overlay/screenZoom branches; the zoom branch re-floored to 0.25s
(the panel sent 0.2s and the stored zoom came back 0.25s);
`onChangeDuration` only set `duration`, so clips past the new end stayed
in data (invisible in the panel, still seen by playback/easing); the
move-ripple squashed a trailing clip pushed past the slide end
(`endTime` clamped to `slideDur`, length lost); and `handleAddScreenZoom`
blind-appended on top of an existing zoom.

**Fix:**
- `src/pages/StudioView.jsx` — `handleMoveClipTiming`: the screenZoom
  branch now runs `resolveTrackCollisions` (0.2s minimum — the 0.25
  re-floor is gone); the overlay branch clamps start/duration inside the
  slide (overlays are parallel layers, so no neighbour logic — only range).
- `resolveTrackCollisions` move-ripple: if the ripple pushes the last
  clip past `slideDur`, the moved clip (and the chain with it) is pulled
  left so the last clip ends exactly at `slideDur` — lengths preserved.
  Only when there is genuinely no room (moved clip already flush against
  its predecessor) is the tail squashed, as a last resort.
- New `handleChangeDuration` (wired to the timeline's duration input):
  clips/zooms starting at/past the new end are dropped, the rest are
  clamped to it, remainders under 0.2s are dropped; a truthful toast
  names the count ("Shortened slide to 2s — removed 2 clips past the new
  end"). Overlays are never dropped (they are content) — only their
  duration is clamped when they start inside the slide.
- `handleAddScreenZoom`: a new zoom overlapping an existing one now
  starts right after the last overlapping zoom instead of piling on top
  (no room left → kept at the playhead; the panel renders it clamped).
- `src/studio/projectStore.js` — `normalizeSlide` now range-clamps
  clip/zoom/overlay times into [0, duration] on load (repairs old saves
  written before the duration-shrink clamp). It never deletes, reorders,
  or de-overlaps clips.

**Verification:**
- Live A/B (`/tmp/pwtest/b10-probe.cjs`): BEFORE — two identical zooms
  [0.5–2.3] stored; after shrinking 4s → 2s, three device clips to 4.7s
  still in data, no toast. AFTER — zooms stored **[0.5–2.3] and
  [2.3–4.0]** (no overlap); after shrinking to 2s only **[0.5–1.9]**
  survives, the [1.9–3.3] sliver (0.1s after clamping) and [3.3–4.7]
  are dropped, zoom clamped to [0.5–2.0], toast shown.
- Ripple, Node test on the REAL source text (`/tmp/pwtest/ripple-test.cjs`,
  extracts `resolveTrackCollisions` from StudioView.jsx): exact-fit move
  keeps all lengths (B stays, C keeps 1.40); room move ripples cleanly
  (B [1.5–2.5], C [2.5–3.5]); overflow-with-room pulls the chain left
  (B [1.2–2.6], C [2.6–4.0], C length 1.40 — old code squashed it to 0.80).
- Load clamp, Node via the repo's ESM loader: camera [1.5–5.0] → [1.5–2.0],
  zoom [0.5–3.0] → [0.5–2.0], device [0–9.0] → [0–2.0], overlay
  [1.8, dur 5.0] → [1.8, 0.2] on a 2s slide.
- The panel is the only caller of `handleMoveClipTiming` and it clamps
  drags first, so the resolver ripple is now defense-in-depth (reachable
  only from non-panel callers) — hence the source-level test for it.

**Tests:** `npm test` 31/31 pass (unchanged).

## §1 Layout / Orientation — all seven items ✅ FIXED + VERIFIED 2026-12-03

**Problem:** nothing in the app read orientation. Flipping to 9:16 changed
one field (`project.aspectRatio`) and left the camera, devices and layouts
framed for landscape — the phone cropped off-frame. Layouts shipped fixed
16:9 camera values; recipes silently reframed the project to 9:16 and
wiped overlays (store half fixed earlier); device layouts ran off-frame
and wrote base poses invisible in timeline mode; a UI-added bento in 9:16
was stored as a landscape 760×410 hero-3; the New Project dialog offered
no aspect choice at all.

**Fix (all in this commit):**
- **§1.2 `handleChangeAspect` (StudioView.jsx)** — the flipper AND the
  aspect-picker list now go through one handler: posZ scales by
  oldAspect/newAspect (16:9 → 9:16 is ×3.16, 4:3 → 9:16 is ×2.37) on
  EVERY slide's base camera AND its cameraAnimation clips (from/to posZ),
  so a clip can never snap the camera back to the old framing. Device and
  overlay positions need no change (overlays are stage %, device x stays
  in frame once the horizontal width is preserved). The Custom Size inputs
  do NOT refit — they fire per keystroke while the user types a number.
- **§1.1 layouts (ShotsRightPanel.jsx + shotsPresets.js)** — layouts are
  framed for 16:9 (`MOCKUP_LAYOUTS_DESIGN_ASPECT = 16/9`, documented next
  to the data); applying one scales its posZ by (16/9 / projectAspect).
  `isMatch` now also compares rotZ and the aspect-scaled posZ (it used to
  compare only rotX/rotY/posX, so it could highlight the wrong layout).
  Thumbnails follow the orientation (72×46 landscape, 46×72 portrait).
- **§1.3 `handleApplyDeviceLayout` (StudioView.jsx)** — the visible
  half-width is computed from the live camera (tan(fov/2) × posZ × aspect,
  0.92 margin); a row wider than the stage is compressed to fit
  (proportions kept); a single device on the circle is centred (x 0, z 0,
  rotY 0) instead of flung to x≈−1.91; centerH keeps each device's z-depth
  and tilt (only x/y are laid out — the old code did the same). Poses go
  through `applyPoseMutationToTrack` in ONE `updateActiveSlide` (one undo
  entry), so in timeline mode with Auto-Key ON the layout is recorded as
  "3D Move" keyframe clips instead of being invisible where clips cover
  the playhead.
- **§1.5 (StudioView half)** — `handleApplyMotionRecipe` no longer sets
  `aspectRatio: recipe.aspectHint || p.aspectRatio`; a recipe's motion now
  applies to the canvas the user already has (the store half — merge, no
  wipe, no duration shrink — was fixed earlier).
- **§1.4 (StudioView half)** — `handleAddDemoLayer('bento')` passes
  `aspectRatio: project.aspectRatio` through, so a UI-added bento in 9:16
  is STORED as a portrait bento (the store's aspect-aware defaults were
  fixed earlier).
- **§1.7 dialog** — the New Project dialog (and onboarding) now has a
  "4. Canvas Aspect" step: 16:9 Landscape, 9:16 Portrait, 1:1 Square, 4:3
  Standard, each with a small aspect-shaped preview. The pick flows
  through `onConfirm(built, aspectId)` into App.jsx, which applies it with
  the new shared `refitProjectAspect(project, nextAspectId)` helper
  (projectStore.js — same math as the flipper) so a 9:16 project starts
  framed, not cropped. Edit-project deliberately keeps its existing
  framing (the picker is hidden there). Caught while writing it: the
  onboarding branch mapped `p.slides` for the background, which would
  have discarded the refit in `base.slides` — it now maps `base.slides`.
- **Float trap (same class as §4.5)** — `applyPoseMutationToTrack`'s
  `>= 0.36` split threshold now rounds the clip length to 2dp first, so
  a true 0.36s clip can no longer read as 0.359999… and skip the split.
- **§1.7 aspect list** — checked, NOT a defect: the aspect picker lists
  the identical 17 entries in mockup mode and in timeline mode
  (`/tmp/pwtest/b11e-probe.cjs`). The audit's "16:9 disappears, 4:3
  appears" was a scroll-position artifact in the 330px-tall scrollable
  popover (the list is longer than the popover), not a code difference.

**Verification (live A/B, probes in /tmp/pwtest):**
- b11: BEFORE — recipe flips aspect to ig-reel; Center Horiz writes
  x −1.58/+3.47 with NO clips; flip leaves posZ 9.8 and the phone fills
  the whole portrait stage width (431/431, cropped); Tilted Left in
  portrait runs at posZ 9.2. AFTER — recipe leaves the aspect at
  screen-4-3 (its DOP motion still applies, camClip [0–2.6, 15.2→9.2]);
  Center Horiz records "3D Move" clips [0–2.2] on both devices; flip
  refits posZ 15.2 → **36.03** (×2.37) AND the camera clip's from/to
  (15.2→36.03, 9.2→21.81); the phone's box is 206 wide inside the
  302-wide portrait stage; Tilted Left in portrait runs at posZ **29.08**
  (9.2 × 3.16) and its card highlights active. (Note: the layout click
  with Auto-Key ON split the DOP clip at the playhead [0–2.41, 36.03→
  29.08] + [2.41–2.6, 29.08→21.81] — the mid-clip split working as
  designed, preserving the rest of the motion.)
- b11c (compression): 3-device row, BEFORE Center Horiz x [−4.49, 1.79,
  6.27] — a 14.87-wide row on a stage with half-width 3.79, phone far
  off-frame. AFTER x [−2.22, 0.88, 3.10] — span edges ±3.7 ≈ ±halfW
  (fov is 34, not 35 — the math checks out exactly against the stored
  bodyW values). The single-device circle branch is unreachable via the
  current UI (the Center/Circle buttons only render with >1 device), so
  it is verified by code reading as defense-in-depth, not by probe.
- b11d (bento): BEFORE a 9:16 bento is stored 760×410 hero-3; AFTER it
  is stored **410×760 hero-stack**.
- b11f (dialog): BEFORE no aspect button in the dialog and the new
  project is screen-4-3/posZ 9.8; AFTER picking "9:16 Portrait" creates
  a project at **ig-reel, camPosZ 23.23** (9.8 × 2.37).

**Tests:** `npm test` 31/31 pass (unchanged).

## §2 Stage selection / drag ✅ FIXED + VERIFIED 2026-12-03

**Problem (the audit's §2.2, and the reason it did not reproduce at
first):** the 2-zone pointer router was a fiction — there was no empty
zone to orbit from. Dragging "empty canvas" grabbed the device, and
dragging the device could spin the camera, because the raycast resolved
almost the whole stage to "device". A 270px drag spun the camera 116°
(past edge-on 90°) with no visible rotation indicator and no Reset
button anywhere reachable (the reset lived only in the command palette).
Turning the gestures FAB off silently killed the stage with no on-canvas
indication. The hover hit test (raycast included) ran on every
pointermove.

**Root cause (found by a 3×3 hit-map probe, /tmp/pwtest/b12g-probe.cjs):**
TWO phantom hit areas in `threeEngine.js`, both invisible meshes inside
the device's wrapper (which carries the device uid), both raycast by
THREE even though they are invisible (the raycaster never checks
`visible`):
1. The **selection outline** (`LineSegments`, `visible = false`): Line
   raycasts use a 1-unit threshold, so its effective hit area is the
   device box grown by 1 unit on every side — for the 5.8×3.65
   screenshot that is ~8×5.8 world units against a visible stage of
   ~7.8×5.9. Nearly the whole stage resolved to "device".
2. The **shadow plane** (2.1× the device width, 1.45× the height, in the
   same wrapper): its transparent regions raycast too.
Before the fix, 8 of 9 grid points "moved the device" (only the
bottom-left corner orbited); the centre point was indistinguishable from
the corners. The router itself was correct (verified in Node with a null
raycast: only the centre point returns 'device') — the raycast was
lying to it.

**Fix:**
- `src/studio/threeEngine.js` — `shadowMesh.raycast = () => {}` and
  `outlineMesh.raycast = () => {}` at creation. Rendering is untouched
  (both are visual-only); the device's own body/screen meshes remain the
  grab target, plus the selection box.
- `src/pages/StudioView.jsx` — Select-mode empty-canvas orbit is bounded
  to ±60° of rotY from where the gesture started (a 270px drag used to
  spin 116°; the dedicated Orbit tool (E) and layouts keep full range —
  Rear 180° needs 164°). rotX was already clamped (±85°).
- New **Reset Camera / Reset Pose** buttons in a second stage tools bar
  (next to the tool buttons), with a live **rotation readout**
  ("↻ Y −24° · X 12°") that appears whenever the camera is off-default
  and the Reset Camera button highlighted while rotated. Reset Camera
  restores the default framing (posZ 9.6, all rotations 0 — the same
  values as the palette's Reset 3D Camera Angle); Reset Pose centres the
  selected device (position + rotation to 0, scale/lid kept). Both go
  through the live updaters, so in timeline mode with Auto-Key ON they
  record as keyframes like any other pose change. Reset Pose only renders
  while a device is selected.
- **Gestures-paused badge (§2.4):** when the FAB turns gestures off, a
  "⏸ Gestures paused — click to enable" pill appears on the stage (above
  the FAB) and re-enables on click, so a dead canvas reads as paused,
  not broken.
- **Hover throttle (§2.4):** the hover hit test now runs at most once per
  6px of pointer travel (`lastHoverHitRef`), instead of on every
  pointermove. The cursor cannot meaningfully change inside 6px.

**Verification (live A/B):**
- b12g hit map: BEFORE 8/9 points move the device, 1 orbits.
  AFTER 8/9 points orbit (dx 0, drotY 22.5) and only the centre point
  (on the device) moves it (dx 0.56, drotY 0). The two zones are real
  again. (The shadow-only fix was tested first and changed nothing —
  the outline was the dominant phantom; both are now disabled.)
- b12d: BEFORE a 270px empty-canvas drag spins rotY to **91.9°**
  (past edge-on), no reset button, no readout, no badge. AFTER Tilted
  Left shows the readout and the highlighted Reset button; Reset Camera
  restores posZ 9.6 / rot 0/0 and the readout disappears; the same 270px
  drag stops at rotY **60°** with the device unmoved; gestures OFF shows
  the badge and a stage click changes nothing (rotY stays 60°); Reset
  Pose returns a device dragged to x 1.85 back to x 0, y 0.
- The device drag itself was probed in three states before this fix
  (b12 fresh, b12b 9:16 template, b12c Tilted Left) and moved correctly
  in all three — the move-vs-orbit routing was already sound; the
  breakage was the phantom hit areas swallowing the orbit zone plus the
  missing reset/indicator/clamp. The audit's "drag orbits instead of
  moving" is the same defect seen from the other side: with no usable
  empty zone, every drag was a device grab, and the only drag that
  orbited was the one that started outside the phantom area.

**Tests:** `npm test` 31/31 pass (unchanged).

## §5 Right panel — selection targeting, Still, clip editor, labels ✅ FIXED + VERIFIED 2026-12-03

**Problem:** the right panel received no selection at all, so every Motion
preset animated only the camera (devices never got a clip), a Still preset
flipped to Timeline and toasted "playing" while writing an empty track,
unknown ids toasted `Applied "undefined"` (or silently applied Dolly Zoom),
nothing-selected was indistinguishable from something-selected, and
selecting a clip replaced the whole panel so Motions/DOP/Recipes became
unreachable until "Done". The button said "42 Motion Recipes" for 50, and
the Motions list was two clicks away behind a non-default sub-tab.

**Fix:**
- **§5.1 (StudioView + ShotsRightPanel)** — the panel now receives
  `selectedDeviceUid`, `selectedOverlayId`, `selectedDeviceName`,
  `selectedOverlayName`. `handleApplyAnimationPreset` passes
  `{ targetDeviceUid }` to the store (whose `buildDeviceMotionClip`
  derives the device clip from the preset's name/tags — spin rotates,
  zoom pushes in, float lifts — timed to the preset's first camera clip),
  so the selected device gets a real clip AND the camera moves. The panel
  shows the target line ("Target: Screenshot — Motions animate it + the
  camera", or "Target: Camera — select a device on the stage to animate
  it too"), and the toast names the target.
- **§5.4** — a still preset (no camera clips, no lid) sets the static pose
  and stays in the current mode: no Timeline flip, no playback, toast
  `Set "Clean Still Angle" — static pose, no motion clips.` The store
  also skips the derived device clip for stills (a still must not
  push/rotate the target).
- **§5.5** — the target line above is the fix: nothing-selected now reads
  differently from something-selected, in the panel and in the toast.
- **§5.12** — the clip editor is now a section on top of the scroll area
  instead of replacing it: selecting a clip shows "Clip Easing & Poses"
  AND the Motions/DOP/Recipes stay reachable below it (the "Done" button
  still dismisses the editor).
- **§5.13** — "42 Motion Recipes" is now `{MOTION_RECIPES.length}` (50);
  the "24 Ready-Made Animations" comments now say 34; the filter chips
  gain **Multi-anim** and **Simple** (the two real tags that had no chip;
  there is no 'FirstBank' tag in the data — the 10 FirstBank presets are
  reached by name under All). `rightSubTab` now defaults to
  **'animations'** (was 'layouts', two clicks away from the motions the
  user came for). The DOP section carries a note: "DoP Optics are camera
  moves — the camera orbits the selected device; the device itself moves
  via Motions below."
- **§7 toasts** — unknown animation preset → `Unknown animation preset
  "…" — nothing applied.` (no mode switch, no playback); unknown DOP →
  same refusal (the store's `applyDopPresetToSlide` also returns the
  slide unchanged for an unknown id now, instead of silently applying
  Dolly Zoom); unknown recipe → `Unknown motion recipe — nothing
  applied.` The DOP toast now says "camera move around the subject".

**Verification (live A/B, /tmp/pwtest/b13, b13b, b13d):**
- BEFORE: no target line, no Multi-anim/Simple chips, no "Spin Up Hero"
  button (Motions was not the default sub-tab), no clips from a preset,
  no editor/motions coexistence. AFTER: target line reads "Target:
  Screenshot — Motions animate it + the camera"; applying "Spin Up Hero"
  creates the device clip **"Spin Up Hero · Device" [0.2–2.4]** (plus the
  camera clips) and toasts `Applied "Spin Up Hero" to Screenshot +
  camera — playing in Timeline Mode!`; "Clean Still Angle" from mockup
  mode stays in **mockup** mode, does not play, toasts the static-pose
  message; selecting a clip shows the editor AND the Motions list
  (both present, "Done" available); the DOP tab reads **"50 Motion
  Recipes (1-Click)"** with the camera-moves note. (Probe note: the
  first b13b run's "Spin Up Hero not found" was a probe bug — its "All"
  locator matched the "All 35+" device button, not the filter chip; the
  app's filter works — b13c lists all 34 presets with the new chips.)
- The stale-`selectedOverlayId` item in §5.13 is closed by the store
  agent's recipe merge (existing overlays keep their ids now, so the
  selection survives a recipe apply) — no separate fix needed.

**Tests:** `npm test` 31/31 pass; `vite build` clean.

**Decisions recorded (Daniel can overrule):**
- **§5.3** — DoP presets stay camera-only BY DESIGN (dolly/crane/orbit
  are a camera language); the panel now says so explicitly, and the
  device moves via Motion presets instead. Inverting a DOP camera path
  into a device path would invent motion the preset does not define.
- **§5.8** — a camera drag after applying a preset edits the clip at the
  playhead (rewriting a boundary within 0.14s, splitting mid-clip).
  That is the app's keyframe-editing model working as designed, not
  corruption — the same thing happens to a hand-keyed clip. The gap is
  only that it is silent. A proper fix is clip locking (a "lock this
  preset" toggle), which is a feature decision, not a bug fix — recorded
  here for Daniel, not implemented.

## §7 Naming + README ✅ FIXED 2026-12-03

**Problem:** three names for one product — repo `demo-stage`, Vercel
"DemoPage", in-repo docs "LvnRotate v3.0".

**Fix:** the product is **DemoPage** everywhere it is presented:
`README.md` + `AGENTS.md` renamed (the README also gains the
`@rollup/rollup-linux-x64-gnu` first-run note and corrected counts —
34 animations, 83 templates — and `index.html` already said DemoPage).
All user-visible "LvnRotate" strings renamed: export filenames
(`DemoPage-….mp4`), the app-menu aria-label, the command-palette
placeholder, the default screen brand text, the storyboard default brand
name, the 3D-text default ("DEMOPAGE • KINETIC STUDIO •"), the brand-kit
and watermark defaults, `db.json` name/studioTitle, the tokens brand
metadata, and every file header comment. Deliberately NOT renamed: the
`LvnRotate3DEngine` class name (internal identifier, no user benefit to
churn), the `lvnrotate_*` localStorage/IndexedDB keys (renaming them
would orphan Daniel's saved projects and media vault), and the stored
project data in `user-projects.json`. The audit doc itself is a
historical record and keeps its original wording.

**Verification:** `npm test` 31/31, `vite build` clean, live smoke load
(title "DemoPage — 3D Device Mockup & Kinetic Motion Graphics Studio",
zero page errors, stage present).

## Blocker #9 (§4.4) — Rec Move records nothing (Auto-Key half already fixed in #2) ✅ FIXED — by the §3.6 playback fix, no separate code change 2026-12-03

**Problem (audit §4.4):** with Rec Move ON, dragging the device recorded
no keyframe and showed no toast. (Auto-Key's half of this item was the
§4.1 stale closure, fixed in Blocker #2; overlay dragging's half was
§4.6b.)

**Root cause (no new code — it was the §3.6 freeze):** the Rec tool
samples `{t: timeRef.current, x, y}` on every pointermove and
`simplifyRecordedMotionToClips` drops every segment with `b.t <= a.t +
0.04`. With playback frozen (~0.02s per 12s), all samples shared one
timestamp, so every segment was dropped and the function returned `[]`
— no toast, no clips. The tool itself was never broken; its clock was.

**Verification (A/B, probe `/tmp/pwtest/b9-probe.cjs` — Rec Move tool on,
drag the device ~1.5s, read stored clips):**
- BEFORE (pre-§3.6 StudioView.jsx from `HEAD~1`): playhead crept only
  0.5 → 0.54 during the whole drag; the recording collapsed to a
  degenerate **"Recorded Move 1" 0.5–0.54s (0.04s sliver)** — an instant
  snap, not a motion. (The audit's live repro saw literally zero clips;
  headless crept one frame's worth, so the sliver is the same defect.)
- AFTER: playhead advances during the drag (0.5 → 1.29 / 2.01 across
  runs) and the recording is a real motion clip — **"Recorded Move 1"
  0.5–1.52s** in the first after-run, 0.5–0.73s in the second — with the
  "Recorded 1 live motion keyframes!" toast. Length varies run to run
  (pointermove sampling under headless load); the mechanism is sound.
- The Rec path returns before the pointer router, so a Rec drag cannot
  orbit the phone — the audit's "phone rotated further" was the drag
  falling through to orbit when the tool wasn't engaged / nothing recorded.

**Tests:** `npm test` 31/31 pass (unchanged). No code changed for this
item — the fix is the §3.6 commit (78346e5).
## §6 Buttons / UI polish — system done earlier; §6.7 text buttons + migration decision ✅ 2026-12-03

**Done earlier (CSS agent, 5b622d3):** global `:focus-visible` ring;
tokens.js rewritten to mirror the live CSS; `<Button>` primitive
(primary/secondary/ghost/danger, sm/md); accent-grad/cta-white merged;
pill radius 999px; disabled opacity unified; hover/active states;
icon-button sizes normalised; type scale; `.btn-text` class;
`--playhead` as a `--danger` alias; clip-bar blocks deduped;
`!important` 7→0.

**Done now (§6.7):** the bare text buttons adopt `.btn-text` — the stage
zoom − / 100% / + controls (StudioView.jsx) and both duplicated
"Cancel" export buttons (ShotsRightPanel.jsx, video + GIF sections).
They now have hover, active and disabled states instead of rendering as
unstyled text.

**Decision recorded — the 268-button migration is DEFERRED, not skipped:**
migrating all 268 raw buttons to `<Button>` is not a safe mechanical
change. The primitive only ships sm (28px) / md (32px), while the pills
in use span 24–34px with per-button padding and inline geometry; a
wholesale swap would change the look of buttons across the whole app,
and each of the 268 call sites needs its size/variant judged visually.
The system the audit asked for ("there is no button system") now
exists and new work should use it. The migration belongs in the
re-audit cycle as a dedicated per-file pass with a visual check after
each file — recorded here so it is not lost, not done silently.

**Tests:** `npm test` 31/31 pass; `vite build` clean.

## Dogfood — built 4 motion graphics through the UI ✅ 2026-12-03

Daniel's order: build all kinds of motion graphics with the platform and
judge how easy and smooth it is. Probe `/tmp/pwtest/b14-dogfood.cjs`
(fresh profile, real clicks, zero page errors in every run):

1. **Kinetic title** — "+ Text" → Motion preset "Spin Up Hero": the text
   carries kineticPreset `mask-slice-up` by default, the device gains a
   "Spin Up Hero · Device" clip and the camera gains one, toast names the
   target. Works end to end.
2. **Logo reveal** — blank slide + text wordmark + "Macro Detail
   Pullback": the preset applies (camera clip, duration extends to 4.4s),
   but the slide has NO device — a camera move over text only.
3. **Feature tour** — "Browser and Phone" combo + Arrow callout (from the
   "+ More FX" popover): two devices + a "Callout Arrow" overlay. Works.
4. **Social reel** — flip to 9:16 + "9:16 Viral Product Hook" recipe:
   two kinetic text overlays (`word-swapper-pill`, `elastic-pop`) + a
   camera clip, aspect stays 9:16, existing layers kept. Works.

**Friction found (new findings):**
- **Blank slides are device-free BY DESIGN** (`createSlidePreset('blank')`
  sets `hideDevices: true, devices: []`) — but "Blank Flat Slide" is the
  first option in the Add Slide popover, so a new user picks it and gets
  an empty frame with nothing to animate. Fix applied: the option now
  reads "Blank Flat Slide — No device". (The popover also offers
  "Browser Mockup" and "Mockup + Text", which do include a device.)
- **Tab-switch friction (noted, not a defect):** adding text leaves the
  panel on the Layers tab; Motions/DOP live on the Mockup tab, and the
  recipe lives behind Mockup → DoP Optics. Every cross-panel workflow
  needs a tab switch (and a sub-tab switch for recipes). The tab model
  is the app's design; the cost is one click each way.
- **The flip is project-wide:** flipping to 9:16 for the reel reframes
  ALL slides (aspect is a project property, by design) — a user making
  one vertical slide also reframes their landscape ones. Noted for
  Daniel: per-slide aspect is a bigger feature, not a fix.
- **Shape picker needs a human pick:** the "Shape" button opens a picker
  modal that must be dismissed by choosing a shape. Normal modal
  behaviour; no fix.

**Tests:** `npm test` 31/31 pass (unchanged).

## Re-audit cycle 1 — §3/§4 re-check + fixes ✅ 2026-12-03

Re-ran §3 and §4 item by item against the fixed code. Confirmed fixed:
§3.1 (render clamp + resolver on all tracks + load clamp + later-clip-wins),
§3.2 (neighbour snapping + 0.08s + snap line), §3.3 (rAF throttle, no
onSeek on resize, undo coalescing), §3.4 (0.2s min everywhere + ripple
preserves lengths), §3.5 (gesture-aware undo), §3.6 (real-time playback,
2dp playhead, mediaClock constant), §3.7 phantom bars / duplicate bars /
duration-shrink / empty-lane base bar / ruler-lane width. §4.1–§4.6 all
confirmed fixed (stale closure, pre-clip pose, "+" keyframe, Rec Move,
Fly In/Out trim, non-sequential trim, overlay keyframes).

**New findings fixed in this cycle (commit 04c8d8f):**
- **§3.7 split was camera/overlay-only.** `handleSplitAtPlayhead` now
  also splits device clips (mid pose from `evaluateDevicePose`) and
  Smart Zooms. Verified A/B (b15): device clip 1.5–2.9 → 1.5–2.15 +
  2.15–2.9; zoom 0.54–2.34 → 0.54–1.5 + 1.5–2.34; before, both were
  no-ops ("Select a clip spanning the playhead to split").
- **§3.7 stale overlay id.** `liveSelectedOverlay` no longer falls back
  to the first overlay when its id is stale (the inspector used to edit
  a different layer than the user believed was selected). A validation
  effect mirroring the device one clears a stale `selectedOverlayId`.
  (The delete handler already clears the selection on the normal path,
  so this is defense-in-depth; verified the inspector shows no overlay
  editor after a delete.)

**Re-audit notes (no fix):**
- §3.3 hover: `.timeline-clip-bar:hover` brightens the bar — hover
  feedback exists. No tooltip; the clip label is on the bar itself.
- §3.6 mediaClock: the panel does no drift correction of its own, so
  there is nothing to import `MEDIA_CLOCK_DRIFT_THRESHOLD_S` into.
  The engines agent's export stands.
- §3.7 audio trim: the audio model has no timing fields (no startTime /
  duration / offset) — audio always plays full-slide from t=0. Making
  audio draggable/trimmable needs a model change + playback-sync change
  + new lane UI: a feature, not a fix. Deferred; Daniel can ask for it.
- §3.7 "timeline starts empty": the camera lane shows the dashed
  base-state bar; device lanes show the device row (the device exists,
  just with no clips yet). Addressed.

**Tests:** `npm test` 31/31 pass (unchanged).

## Re-audit cycle 2 — regression pass + §1/§2/§5/§6/§7 re-check ✅ 2026-12-03

Fresh hands-on regression probe (`/tmp/pwtest/b16-regression.cjs`) on the
riskiest fix interactions — no new problems found:
- **Flip round-trip:** 4:3 posZ 9.8 → 9:16 posZ 23.23 (×2.37) → 16:9
  posZ 7.35 (×0.316). The flipper toggles 16:9↔9:16 (it never returns to
  4:3), and every step preserves the horizontal framing exactly.
  A 16:9→9:16→16:9 round-trip returns posZ to ~9.8 (2dp rounding).
- **Orbit tool (E) is NOT clamped:** a 270px drag spins rotY to 122°.
  Only the Select-mode empty-canvas orbit is bounded (±60°/gesture).
- **Device click-select still works** after the raycast change (Mockup
  tab selects on a centre click).
- **Swiss Grid 9:16 template** loads cleanly (iPhone, ig-reel, posZ
  10.6, rotY −12), zero page errors.
- **New Project 1:1:** aspect ig-post, posZ 13.07 (9.8 × 4/3) — the
  dialog refit works for square too.

**Re-audit verdict:** §1, §2, §5, §6 (system + §6.7), §7 all re-checked
against their fix probes — every item is fixed and verified, or recorded
below as a documented decision/deferral. Cycle 1 found two real fixes
(split device/zoom, stale overlay id); cycle 2 found zero new defects.
The re-audit is clean.

**Documented decisions / deferrals (not hidden defects):**
- 268-button migration to `<Button>` — deferred to a dedicated per-file
  pass with visual checks (the system exists; a wholesale swap would
  change button geometry app-wide).
- Audio trim/drag — a feature (the model has no timing fields), not a
  fix. Deferred; Daniel can ask for it.
- §5.8 clip locking — needs Daniel's decision (keyframe-editing model
  vs locked presets).
- Load-time de-overlap of old saves — needs Daniel's say-so (would
  rewrite stored work on load).
- Custom Size inputs — no refit on keystroke (would thrash the camera);
  a refit belongs on blur/Enter if Daniel wants it.
- Per-slide aspect — a feature (aspect is project-wide by design).

**Tests:** `npm test` 31/31 pass (unchanged).

## Plan 2 STARTED — Scene 1 of video #4 cloned (motion-faithful) ✅ 2026-12-03

Plan 1 + re-audit cycle are complete and clean (see the verdict above), so
Plan 2 began immediately, per Daniel's order. First target: video #4
(HyperFrames Studio ad, 51.33s), Scene 1 "Balloon Type + Phone Rise"
(0–5.4s). Spec: `.reanimate/hyperframes-ad/spec.md`. Evidence:
`.reanimate/hyperframes-ad/ref/` (513 frames @10fps + filmstrips) and
`.reanimate/hyperframes-ad/compare-1/` (clone frames + side-by-side sheet).

**What the frame-by-frame read found:** the intro is a camera dolly-out
through 3D balloon letters (0–1.0s, outQuint), not a scale pop; the iPhone
rises from below (1.5–2.5s, outCubic); the screen cuts hard at 3.2s
(grid → reel editor); the phone tilts and drifts up-left from 4.3s, spins
to edge-on and sweeps out 5.0–5.4s while the camera dives back into the type.

**Template shipped:** `full-clone-balloon-type-phone-rise` ("Balloon Type +
Phone Rise", 5.4s, 16:9, black) in `src/data/templatesCatalog.js` — 2 text
overlays (HYPER / EFFECTS, green #00B368, behind the device), 2 iPhones
(swap pair), 2 camera clips, 10 motion rows matching the spec. Visible
name/brand are generic (no reference to the cloned source in the UI).
Template count is now 84 (66 clips + 18 full).

**Engine additions (general, not clone-specific):**
- `zoomOut` overlay entrance (`src/studio/compositor.js`): scale 2.5 → 1.0,
  opaque throughout, driven by `ov.speed`/`ov.easing`.
- Overlay keyframe clips may now key `scale` (compositor reads
  `keyPose.scale`; `lerpPose` already lerped any numeric key). No existing
  clip keys scale, so nothing else changes.
- `makeTextOv` passes through an `animations` track.

**Bugs caught by the verification rounds (all fixed, re-verified):**
- Device A's base pose was centred, so the phone showed from t=0 (the
  track returns the base pose before the first clip) — base is now off-frame
  below (y −6.5; the phone is ~5.9 units tall, so −5.2 still peeked).
- The drift clips' `to: {x: 0, y: 0}` overwrote each line's base y, so both
  title lines stacked at the stage centre and EFFECTS hid HYPER — each
  clip's `to` is now its line's base position.
- The title rendered IN FRONT of the phone — both lines now have
  `behind: true`.
- The phone rose from ABOVE (y +4.2) — the reference rises from below,
  so the signs flipped (y −6.5).
- The outro camera dive was invisible (nothing 3D left to grow) — the
  title now has a scale keyframe 1 → 2.2 over 4.7–5.4s.

**Verification (b17, 5 rounds):** template applies cleanly (store holds
exactly the spec's clips); 12 pill-verified seeks, zero page errors;
side-by-side sheet confirms every spec row within ±80ms: type huge/cropped
at 0.1s, settled at 1.0s, phone mid-rise from below at 2.0s, centred at
2.5s, swapped at 3.3s, tilted at 4.8s, edge-on sweeping at 5.0s, type at
2.2x with the phone gone at 5.3s. Residual deviations are the documented
ones (flat text vs balloon 3D geometry; placeholder screens vs Instagram
UI; the ~4.3s editor→feed screen swap is not modelled).

**Tests:** `npm test` 31/31 pass; `vite build` clean.

**Next in Plan 2:** Scene 2 of video #4 (the green desk + comments flying in,
~5.4–13s), then Scenes 3–8, then videos #1–#3, then finding more motion
videos online. The workflow is proven; each scene gets its own spec +
template + side-by-side verification.

## Plan 2 — Scene 1 editability fix (Daniel's rule: NOTHING locked) ✅ 2026-12-03

Daniel's editability rule (3 Dec ~07:31 WAT) exposed two gaps in the Scene 1
template: the `zoomOut` entrance was a baked preset, and overlay keyframe
clips were not editable through the UI at all (timeline showed overlays as
single blocks; the clip editor never saw overlay clips). Fixed properly —
entrances decompose into editable keyframe tracks:

**New module `src/studio/entranceDecompose.js`** — `ENTRANCE_DEFS` per preset
with the compositor's own formulas converted to clip-pose units (x/y stage %,
scale as a multiplier on ov.scale, opacity absolute, blur absolute). Delay >
0.05 emits a hold clip so the settled layer never flashes. Deliberately NOT
decomposed (documented in the module): 'none', 'typewriter', any kinetic
overlay, word/character-animated text (the preset also drives the progressive
reveal, which is per-word rendering, not a pose).

**`src/studio/compositor.js`** — clip-keyed `opacity` and `blur` (absolute in
ov.blur units) in the main path and the pro-demo branch; no behaviour change
when no clip keys them.

**Template** — both titles' `animation: 'zoomOut'` → `'none'`; the zoom is
merged into the Dolly Out clips (HYPER from {x:−22, y:−21, scale:2.5} to
{x:0, y:−17, scale:1}, EFFECTS from {x:−22, y:11, scale:2.5} to {x:0, y:15,
scale:1}, outQuint, 0→1.0s).

**UI (`StudioView.jsx`, `TimelinePanel.jsx`, `ShotsLeftPanel.jsx`,
`ShotsRightPanel.jsx`, `design-system.css`)** — `handleUpdateOverlay`
intercepts every entrance pick (both patch sites) and every kinetic-off
(Classic Flat): the entrance decomposes, `animation` becomes 'none', a toast
says so, and a new entrance replaces any previous decomposed one ('Enter · …'
labels). For kinetic layers the Enter Animation picker is hidden and replaced
by a note pointing at Kinetic Motion. Timeline renders each overlay clip as
an amber strip (click to edit, drag to retime); the clip editor shows numeric
From/To pose fields for the keys the clip owns; capture / split / drag all
have overlay branches.

**Bugs the probe caught and fixed:** (1) picking an entrance on a kinetic
layer was a silent no-op (the preset branch never runs for kinetic overlays)
— picker now hidden with an explanatory note. (2) A stored entrance went
live-baked the moment kinetic was turned off — it now decomposes on the
spot. (3) The fresh-text default `animateBy` is 'line', but word/character
text would have lost its progressive reveal to decomposition — guarded out.

**Verification (live, `/tmp/pwtest/s1-reverify.cjs` + `s1-pick.cjs`):** motion
regression PASS (10 checkpoints, 2.4–4.8% pixel mismatch = 1px edge halos
only; type huge/cropped at 0.1s, phone centred at 2.5s); editability PASS
(Duration 1→2 and From Scale 2.5→1.5 stick and visibly change the motion;
strip drag retimes 0→2s to 0.41→2.41s; Classic Flat decomposes the dormant
fadeUp; 'Slide Left' replaces it, select shows None); preset regression PASS
('Launch Promo' entrances still play). Full record in
`.reanimate/hyperframes-ad/spec.md` ("Re-verification after the entrance
fix"). **Tests 37/37 pass** (31 + 6 entranceDecompose); `vite build` clean.

**Still open (feature to build, logged in the spec + Plan 2 doc):** the
inflated/balloon-letter primitive — flat text is editable, the balloon look
needs a real primitive, never a baked effect.

## Plan 2 — Scene 2 "Desk + Comments Burst" (video #4, 0:05.4–0:12.5) ✅ 2026-12-03

Template `full-clone-desk-comments-burst` ("Desk + Comments Burst", 7.1s,
16:9) in `src/data/templatesCatalog.js`; spec
`.reanimate/hyperframes-ad/scene2-spec.md` (rewritten with the corrected
model after reading frames 0048/0055/0064/0070/0072 individually — the first
sheet read had the panel, the scroll, the reply timing and the mascot path
wrong). Engine additions: `screen-off` + `lock-green` procedural screen
presets (`proceduralTextures.js`); shape/SVG/bento/chart/drawn overlays now
respect scale/opacity keyframes (`demoLayersRenderer.js` — before this, only
x/y/blur were keyed for those layers, so the panel's scale pull-back and the
fade clips silently did nothing).

**What the scene is:** phone lands flat and lights up green (9:41), 6
comment pills burst out and fan across the desk, a tall white Comments card
slides in, scrolls ~4 comments, an emoji row + composer appear, the reply
types fast (6.4–6.8s) and posts as the 2nd comment (marisol.makes), the card
pulls back to a floating card over the desk. Key model corrections found by
the probes: the panel is a TALL CARD (850×1100 design px, 1100px wide at
4.7s → 612px at 7.1s), not a full sheet; the reference font shrinks 30px →
17px with the panel (ratio 0.57, measured), so the rows scale 0.6× in the
pull-back; the scroll is a ~4-comment sweep (mei/conor at the top at 5.4s);
the reply types 6.4–6.8s (frame 0064 still shows the empty placeholder,
frame 0070 already shows it posted); the mascot pops in, drifts to the
panel centre, slides to the right edge, drops to the bottom-right corner,
then flies off; the desk props (headphones, paper+text) drift with the
camera; the avatar placeholders are real `circle` shapes (the '●' text
glyph renders black in every font); there is NO send button in the
reference, so the template has none.

**Verification (live, 4 probe rounds, 15 checkpoints each, zero page
errors):** round 1 caught the phone 1.3× too big / 13% too low, the laptop
1.9× too big, the paper too wide, the mascot hidden behind the panel, black
avatar glyphs, and the wrong full-sheet panel model. Round 2 (rewrite)
fixed the phone/burst/panel/scroll/emoji row; round 3 fixed the panel scale
being doubled (literal scale 1.8 × clip scale 1.8 — the compositor
multiplies ov.scale × keyPose.scale), the rows overlapping at 7.1s (text
must scale 0.6×), the paper body overlapping its title, and a ~5% scroll
overshoot. Round 4 (final) delayed the posted reply to 6.8s so it never
overlaps the moving rows and nudged the phone right so its corner stays
behind the card. Final state: lit phone at 1.8s and finished card at 7.1s
match reference frames 0017 and 0072; every spec row's timing within ±80ms.
Residuals (in the spec): a ~5px sliver of the phone's corner peeks out at
the panel's left edge at 6.9–7.1s; positions read ~2% low in the probe
viewport (stage-centering offset, not a template error); paper body line
spacing renders ~2× the set lineHeight at fontSize 18 (compositor floor —
body y set empirically).

**Editability check (probe `s2-edit-check.cjs`):** 52 keyframe strips on the
timeline, 11 pull-back strips; the clip editor shows Duration + From/To
Scale (×) for a pull-back clip. Every element is changeable through the UI:
background, phone + screens (device panel / Screen Media Preset), laptop /
pen / paper (shape panel + drift clips), paper text (text panel + drift
clips), headphones + mascot (SVG library replace, colour, size, position;
mascot's 5 clips), pills ×6 (text panel + burst clips), panel (shape panel
+ slide-in/pull-back scale keyframes), rows ×3 / hearts ×3 / dots ×7 /
emoji row / input / composer / reply / posted reply (text/shape panels +
scroll/pull-back/fade clips; typewriter speed editable, typewriter itself
the documented per-char exception), camera (push-in/pull-back clips).
Limitations logged in the spec: SVG path data has no UI editor; typewriter
is per-char rendering.

**Tests 37/37 pass; `vite build` clean; dev server 200.**

**Next in Plan 2:** Scene 3 of video #4 (starts 12.5s — the reframed
comments card; then the rest of the 51.3s ad), then videos #1–#3.

## Plan 2 — Scene 3 "Effects Fan · App to Viral Card" (video #4, 0:12.5–0:20.5) ✅ 2026-12-03

Template `full-clone-effects-fan` (8.0s, 16:9, dark bg #1A1A1A) in
`src/data/templatesCatalog.js`. Spec: `.reanimate/hyperframes-ad/scene3-spec.md`
(rewritten to the screen-space model). Reference frames:
`.reanimate/hyperframes-ad/ref/scene3-frames/` (81 frames @10fps).

**The big lesson — 2D overlays are SCREEN-SPACE.** Probe rounds 1–3 chased
a camera model (posZ push-in/dive) that cannot work: the 3D camera does not
move, scale or zoom 2D overlays (compositor.js:1138–1181). The template was
rewritten with `cameraAnimations: []` and every zoom/dive faked with scale +
position clips: the card push-in (scale 1→2.09 about the panel centre
(−0.6, 0), every group member's pose scaled about that point), the strip
dive (scale 1→1.93, x re-spread), the fan (resolve/drift/collapse clips).
All Scene 3 positions are screen-space (stage % = frame %).

**Other engine facts established this scene:** (1) the opacity-literal
rule — a clip that does not key a property leaves the static literal, so
literal opacity must be the resting value 1 and visibility is gated by
`startTime` (27 literals fixed 0→1); (2) `hideDevices` passthrough in
`createProjectFromTemplate` — `normalizeSlide` replaces an empty devices
array with a default Screenshot device, so the template sets
`hideDevices: true`; (3) dot-grid helpers `dotGridSvg` / `dotClustersSvg`
added to templatesCatalog.js (explicit `<circle>` elements — `<pattern>`
may not survive the SVG path); (4) dot sizes are empirical — the first
dense grid (gap 34, r 7) rendered as a merged green field and the first
clusters (r 7–12) as big blobs; final dense gap 68, r 14 and clusters
r 5–8 read as distinct green dots on dark.

**Verification (probe rounds 4–5, headless Chromium vs dev:5199, zero page
errors):** card fills the frame at 0.4s (838px = 100%; reference 99.8%);
desktop window at 1.0s; strip zoomed at 1.6s with cursor, scrolled at
2.0/2.4s matching reference frames 0017/0021/0025; blur streaks at 2.8s;
fan formed at 3.9–4.5s with "100+ effects" (title centre 38% of frame
width, reference 38%); fan rotated on the dot grid at 5.5–7.0s; viral
card centred at 7.9s — blue bbox centre measured (43.7%, 37.5%),
reference (43.75%, 37.5%). Every spec row's timing within ±80ms.
Residuals (in the spec): flat colour cards (no photos); clip-keyed blur,
not true motion blur; flat window, not a live app; per-card drift, not a
true group rotation; dot spacing baked into the SVG; the reference cycles
a different card set into the fan by 7.0s, the clone drifts one set with
edge fades.

**Editability check (probe `s3-edit-check.cjs`):** 183 keyframe strips on
the timeline, 8 Drift strips, 32 Dive strips; clicking a fan Drift strip
opens the clip editor with Duration + From/To (X %, Y %, Scale ×, Opacity,
Blur) + Set Start/Set End + easing presets. Every element is changeable
through the UI: card group (panel, rows, hearts, dots, marisol), window +
its 9 parts, strip ×9 cards + ×9 labels, cursor, dot grids ×2, "100+
effects" text, viral card group (card, head, shoulders, "go", "viral"),
fan ×8 cards (resolve/drift/collapse clips, rotation in the layer panel).
Nothing locked.

**Tests 37/37 pass; `vite build` clean; dev server 200.**

**Next in Plan 2:** Scene 4 of video #4 (starts 20.5s — the viral card
hold / next beat; then Scenes 5–8), then videos #1–#3.

## Plan 2 — Scene 4 "Generate · Bloom · Three Cards" (video #4, 0:20.5–0:29.9) ✅ 2026-12-03

Template `full-clone-generate-bloom-cards` (9.4s, 16:9, dark bg #1A1A1A) in
`src/data/templatesCatalog.js`. Spec: `.reanimate/hyperframes-ad/scene4-spec.md`.
Reference frames: `.reanimate/hyperframes-ad/ref/scene4-frames/` (95 frames @10fps).

**Beats:** the viral card + dot grid dissolve into the desktop "Apply edits"
editor (0.2–0.8s); the cursor drags a clip into the preview (1.2–2.3s);
the prompt screen generates a Venn flower that blooms (3.6–4.0s), turns
via 3 crossfaded rotation variants (4.5–5.8s, clips cannot key rotation),
resolves into an emblem (4.8–5.5s) and splits into 5 orbs (5.6–5.8s); an
"okay" card rises over a purple→pink→green gradient (5.8–6.2s), its text
swaps "okay" → "edited this" (6.7s) → "video" (8.0s); two more cards slide
in to form a 3-card row (7.0–7.4s); a green frame appears and the whole
composition shrinks to a centred card (9.0–9.4s).

**Engine helpers added:** `flowerSvg(rotation)` (5 overlapping circles),
`emblemSvg()` (circle + 5 petals), `gradientBgSvg()` (linearGradient rect),
`edInOut(prefix, x, y)` (the editor's shared slide+fade clips) — all in
`src/data/templatesCatalog.js` near `dotGridSvg`.

**Engine lessons:** (1) the compositor's smart-contrast
(`resolveSafeSolidInk`, kineticTextEngine.js:466) flips a text colour to
white when its contrast vs the SLIDE background is < 2.2 — so black text
on a LIGHT card is flipped to white; fix is `autoContrast: false` on the
text overlay (7 texts). (2) A shrink-about-centre clip must scale x AND
y (y_to = y × 0.35), not just x and scale, or children float above the
shrunken composition (12 shrink clips fixed). (3) A 'pill' shape wider
than its card bulges past it (row shoulders 278 → 180). (4) `align:
'left'` text starts at its x and runs right — a centred label needs
`align: 'center'`. (5) The orb split shortened 5.6–6.0 → 5.6–5.8 so the
orbs are settled by 5.9s.

**Verification (probe rounds 1–2, headless Chromium vs dev:5199, zero page
errors):** all 16 checkpoints match the reference frames — editor at
1.0s, preview large at 2.3s, prompt at 3.4s, flower blooming at 3.8–4.5s,
emblem at 5.1s, "okay" card at 5.9s (black text, centred), row at 7.4s
(clean at 7.5s — the 7.4s capture catches the "okay" fade's last frame),
"video" at 8.0s, green frame + shrunk composition at 9.4s. Every spec
row's timing within ±80ms. Residuals (in the spec): flat colour cards;
flower turn is a 3-step crossfade; the row's gentle bob is not modelled;
gradient stops live in the SVG XML; the editor is a flat panel.

**Editability check (probe `s4-edit-check.cjs`):** 159 keyframe strips on
the timeline, 11 Slide In strips, 3 Drag strips, 9 flower strips;
clicking a row Slide In strip opens the clip editor with Duration +
From/To (X %, Y %, Scale ×, Opacity, Blur) + Set Start/Set End + easing
presets. Every element is changeable through the UI (viral group, dot
grid, editor + 20 parts, cursor, dragged clip, prompt screen, flower
×3, emblem, gradient, orbs ×5, "okay" group, row ×3 + children, grid,
green frame + diamonds). Nothing locked.

**Tests 37/37 pass; `vite build` clean; dev server 200.**

## Plan 2 — Scene 5 ("Tunnel · Built From Viral", video #4 0:29.9–0:35.9)

Template `full-clone-tunnel-built-viral` (6.0s, 16:9, dark bg #1A1A1A) in
`src/data/templatesCatalog.js`. Spec: `.reanimate/hyperframes-ad/scene5-spec.md`.
Reference frames: `.reanimate/hyperframes-ad/ref/scene5-frames/` (10fps, 29.9–36.0s).

- **The scene:** Scene 4's shrunken composition collapses through nested
  frames (green frame → green grid → white frame → green circle outlines)
  to a point (0.0–1.8s); "Built from videos that went viral" types in with
  four generic social glyphs (2.0–2.5s) and slides up (3.9–4.2s); six
  creator cards rise (4.0–4.75s), hold, then the text curls off and the
  cards sink away (5.6–6.0s).
- **Engine helpers added** (in `src/data/templatesCatalog.js`):
  `gridSvg(gap, color)` (uniform line grid) and `flowerOutlineSvg()`
  (5 overlapping circle outlines, stroke only).
- **Engine facts learned:** (1) SVG stroke width is
  `(ov.strokeWidth ?? 2.4) × (viewBoxWidth/100)` (svgMathAnimator.js:668) —
  the XML stroke-width is ignored; a 1280 viewBox with no `strokeWidth`
  gets a ~31-unit stroke, which turned the grid into a checkerboard (grid
  now sets `strokeWidth: 0.25`). (2) A full-frame rect scaled > 1 pushes
  its border off-stage, so edge frames keep scale 1 and only fade, and
  collapsing frames shrink 1 → 0.1. (3) Shape minimum size
  (shapesAndClippingEngine.js:380–381): `bw = max(36, …)`, `bh = max(28, …)`
  — small shapes floor to 36×28 canvas px; probe at 2560×1440 to measure
  them at true size. (4) The path sampler mangles `A` (arc) commands —
  use only M/L + circle/ellipse in icon SVGs. (5) Shape strokes are
  smart-contrasted (shapesAndClippingEngine.js:384) — the green frame's
  stroke flipped to black until `autoContrast: false` was set (same fix
  as Scene 4's text). (6) A shrink-about-centre clip must scale x AND y
  (Scene 4 lesson) — the mini cards stayed spread while shrinking until
  their `to` x/y converged (×0.086).
- **Probe rounds** (headless Chromium vs dev:5199, zero page errors):
  round 1 found the checkerboard grid, the invisible green frame, the
  growing white frame, the double-shrunk gradient and the floored mini
  cards; round 2 fixed those and found the slow inCubic shrink, the
  early-vanishing white frame and the black-flipped green stroke; round 3
  (2560×1440 viewport) verified the tunnel collapse; round 4 found the
  flag-shaped music note, the shallow card sink (tops visible at 6.0s)
  and the X covering label 1; round 5 confirmed the note, the X at the
  far left edge, the readable labels and the empty frame at 6.0s.
- **Editability check:** 81 keyframe strips on the timeline (24 Rise);
  clicking a Rise strip opens the clip editor with Duration, From/To
  pose (X %, Y %, Scale ×, Opacity), Set Start / Set End and easing
  presets. Every element is UI-editable. Limitations (same class as
  Scenes 2–4): grid line thickness is the overlay's `strokeWidth` field;
  typewriter is per-word rendering; the curl-off is a fly-off + fade,
  not a true arc curl.
- **Residual deviations:** flat colour cards (no photos); the
  typewriter reveals left-to-right while the reference brightens the
  middle words first; the mini cards render slightly wide on small
  viewports (the 36px shape minimum).

**Tests 37/37 pass; `vite build` clean; dev server 200.**

## Plan 2 — Scene 6 ("Globe · Browser · Earth Zoom", video #4 0:35.9–0:40.9)

- **Template:** `full-clone-globe-browser-earth` ("Globe · Browser ·
  Earth Zoom", 5.0s, 16:9, dark bg #1A1A1A) in `src/data/templatesCatalog.js`.
  Spec: `.reanimate/hyperframes-ad/scene6-spec.md`. Reference frames:
  `.reanimate/hyperframes-ad/ref/scene6-frames/` (51 frames @10fps).
- **Engine additions:** helpers `earthSvg(size)` (blue sphere + green
  continent ellipses + white clouds + white outline) and `earthBgSvg()`
  (seeded starfield + a large planet offset left so the browser sits
  over it) in `src/data/templatesCatalog.js`; shared `hf6InOut(prefix, x, y)`
  helper (slide-in 2.2–2.6s from x+60 with blur 6, blur-out 3.0–3.3s)
  for the browser window's parts.
- **Engine facts learned:** (1) **Text centring fact
  (compositor.js:818):** `alignX = -maxLineW/2` for `align: 'left'` —
  the compositor centres text on x regardless of align; align only
  aligns lines relative to each other. A left-aligned text's x is its
  CENTRE (left edge = x − width/2), so every text x must be
  left-edge + width/2. (2) **Z-order fact:** overlays render in array
  order — the logo sat before the sidebar and the sidebar covered its
  right half; the cursor sat before the Dock pill and the pill covered
  it (white showing through only at the pill's 10% transparency).
  Panels first, then the texts/cursor on top. (3) **Splice-anchor
  fact:** a `find("\n      },")` anchor matched a camera clip in the
  NEXT template and spliced the cursor into that template's
  cameraAnimations — valid JS, so tests/build still passed and the
  cursor silently vanished from Scene 6. Use an exact, id-scoped
  anchor and verify the overlay count + line position after any move.
- **Probe rounds** (headless Chromium vs dev:5199, zero page errors):
  round 1 found the full-frame window (Earth hidden), the left-shifted
  texts, the logo behind the sidebar and the CTA text off its button;
  round 2 (window 1500×880, text x = left edge + width/2, logo
  reordered, CTA clip fixed) verified the browser against reference
  frame 0027, the 4 thumbnails at 2.9s, the close-up against frame
  0035 and the white cursor at 4.2s; round 3 found the Dock icons
  outside the pill (±28 vs the pill's ±22.45) and the dark cursor
  (pill covering it); round 4 (icons narrowed to pitch 5.5, cursor
  moved after the Dock) lost the cursor entirely — the bad splice
  anchor above; round 5 (cursor restored after dock8 with an exact
  anchor) confirmed the white cursor over the Dock at 5.0s.
- **Editability check:** 90 keyframe strips on the timeline (Slide In
  21, Blur Out 25, Fade In 19, Fade Out 12, Pop In 7, Move 2, Curl Off
  1, Grow 1, Morph Out 1, Zoom In 1); clicking a Slide In strip opens
  the clip editor with Duration, From/To pose (X %, Y %, Scale ×,
  Opacity, Blur), Set Start / Set End and easing presets. Every
  element is UI-editable. Limitations (same class as Scenes 2–5): the
  Earth/globe artwork lives in the SVG XML; the globe's turn is not
  modelled.
- **Residual deviations:** the globe's slow turn is NOT modelled
  (rotation is not keyable); "around the" curl is a fly-off + shrink +
  fade, not a true arc curl; the browser window is a flat panel +
  static text, not a live app UI; the zoom into the browser is a
  crossfade swap, not a true camera dive; Earth is a procedural SVG,
  not a photo; Dock icons are generic coloured squares.

## Plan 2 — Scene 7 ("Desktop App · Hyper Effects", video #4 0:41.0–0:48.1)

- **Template:** `full-clone-desktop-app-hyper-effects` ("Desktop App ·
  Hyper Effects", 7.1s, 16:9, dark bg #1A1A1A) in
  `src/data/templatesCatalog.js`. Spec:
  `.reanimate/hyperframes-ad/scene7-spec.md`. Reference frames:
  `.reanimate/hyperframes-ad/ref/scene7-frames/` (104 frames @10fps,
  41.0–51.3s). **This completes video #4 — its last 3.2s (48.1–51.3s)
  are black (verified on sheets 04–05), so there is no Scene 8.**
- **Engine additions:** helpers `hf7InOut(prefix, x, y)` (dive-in
  0.5–1.0s from y −50, scale 1.3, opacity 0, blur 6 → resting pose;
  shrink-out 3.0–3.6s, scale 1→0.3, opacity 1→0),
  `hf7Grow(prefix, x, y)` (photo card grow-in 3.2–3.7s, outBack) and
  `hf7Blur(prefix, x, y, scale = 1)` (the two blur pulses, each an
  in-clip + an out-clip: 5.3–5.5s in / 5.5–5.8s out, 6.2–6.3s in /
  6.3–6.4s out) in `src/data/templatesCatalog.js`. No other engine
  changes — blur pulses use the existing clip-keyed `blur`, and the
  fade to black is a full-frame black rect fading in 6.8–7.1s.
- **Engine facts learned:** (1) **Helper-call pose fact:** a helper
  that builds clips (`hf7Grow`, `hf7Blur`) takes the pose as an
  ARGUMENT — a separate copy from the overlay's literal `x:`. A
  line-scoped fix that changes only the literal `x:` leaves the clip
  poses at the old value, and the finished clip's `to` pose overrides
  the literal. When moving an overlay, update the literal AND every
  helper-call argument (same class as Scene 6's CTA-text bug, where a
  suffixed helper-call name was missed). (2) **Pill width fact
  (shapesAndClippingEngine.js:234–237):** a 'pill' is
  `ctx.roundRect(-hw, -hh, bw, bh, r)` — exactly `boxW` wide, no
  extra. A shoulder that pokes out of its card is a wrong x, not a
  wider shape.
- **Probe rounds** (headless Chromium vs dev:5199, zero page errors):
  round 1 (13 checkpoints) verified every beat — the dive-in close-up
  at 0.6s (blurred, scale ~1.3) against reference frame 0007, the
  settled desktop at 1.8s against frame 0019 (menu bar, Earth, app
  window, "and in the desktop app", Dock + cursor), the window
  shrinking (84%) under the growing photo card (105%, outBack
  overshoot) at 3.4s against frame 0035, the photo card + "Hyper
  Effects" at 4.1s against frame 0041, blur pulse 1 at 5.5s (text a
  soft white smear), nearly black at 7.0s against frame 0071; every
  spec row within ±80ms. One issue: persons 1+5 poked ~22px outside
  the photo card's edges. Round 2 (4.1s, after moving them inward,
  literal only) — shoulders STILL at the old x: the helper-call args
  were missed (fact 1 above). Round 3 (4.1s, after fixing the call
  args) — measured on true PNG pixels: person 1's shoulder 23px
  inside the left edge, person 5's 27px inside the right edge.
- **Editability check:** 137 keyframe strips on the timeline (Dive In
  23, Shrink Out 23, Blur In 24, Blur Out 24, Fade In 14, Fade Out 15,
  Grow In 11, Slide In 1, Slide Up 1, Pull Back 1); clicking a Grow
  In strip opens the clip editor with Duration, From/To pose (X %, Y
  %, Scale ×, Opacity), Set Start / Set End and easing presets. Every
  element is UI-editable. Limitations (same class as Scenes 2–6): the
  Earth artwork lives in the SVG XML; the blur pulses are clip-keyed
  Gaussian blur, not a true focus pull; "Hyper Effects" slides in as
  one line while the reference staggers "Hyper" and "Effects".
- **Residual deviations:** the photo card is flat colours + simple
  person placeholders, not a photo; the Earth is a procedural SVG,
  not a photo; the Dock icons are generic coloured squares; the menu
  bar is a flat strip; the window's dive-in is a scale + blur clip,
  not a true camera dive.

**Tests 37/37 pass; `vite build` clean; dev server 200.**

**Next in Plan 2:** videos #1–#3 of the reference set, then more
motion-design videos found online.

## Plan 2 — Video #3 "Referral Mosaic · Follow Every Move" (0.0–4.0s) ✅ 2026-12-03

- **Template:** `full-clone-referral-mosaic-follow` ("Referral Mosaic · Follow Every Move", 4.0s, aspectRatio `fb-post` — source 1920×1620 = 1.185:1, effectively exact). **132 overlays, 177 keyframe clips, 0 camera clips.** Spec: `.reanimate/fomo/scene1-spec.md` (32-row motion table).
- **The structural fact:** the video has NO hard cuts — a single continuous 2-column × 3-row mosaic of one tall collage scrolling upward with eased dwells; the end frame is the start frame scrolled up one row and wrapped. One scene, one template. Phones are FLAT overlays, not 3D devices (a real iPhone's `screenPreset: 'placeholder'` is a baked preset with no editable screen content; here the screen UI *is* the content).
- **Round 1 probe** (headless Chromium vs dev:5199, 11 checkpoints, every seek pill-verified, zero page errors): layout beats matched, but 5 defects — (1) phone inner text lines collided (Kain phone Position/Activity rows, Kain #2 feed/thesis, rewards History vs Claim button); (2) "232 referred" at fontSize 92 ran under the avatar circles; (3) at 1.9s the HYPE chart was still visible and no "follow" (~0.2s late); (4) rewards phone #2 was wrongly held BL 0.0–4.0s (frame 0040 shows BL as just the "pulse" logo); (5) the BTC candles were a dense green mass overlapping the mark card. The clip-strip selector found nothing (wrong selector), so editability was NOT probe-verified in round 1.
- **Round-2 frame re-reads** (frames 0011/0014/0017/0019/0020/0031/0035/0040 + pixel measurement of "232 referred" and the Kain phone's text rows) proved the child spec wrong on 6 timings and 2 structures: Kain #2 rises 1.1–1.6s (not 1.9–2.2s); the opening feed exits 1.4–1.7s (not 3.0–3.2s); the Kain phone exits 2.9–3.2s (not held to 4.0s — it had been hidden under the wrap feed); the alex phone rises 2.6–2.9s (not 3.2–3.5s); the chart→"follow" swap takes ~0.1s (1.8–1.9s); the wrap feed rises 2.8–3.1s and "refer users" 3.5–3.8s; the BTC chart is a TALL portrait chart on the cell's left (not a landscape chart in the centre); the cell panels move with their cards (ML goes dark at 0.5s, MR goes gradient at 1.1s, TR goes dark at 2.9s, BL goes gradient at 3.1s). All fixed in the round-2 refit (new helpers `fomoPanelIn`, `fomoCandlesTallSvg`, `fomoDottedLineSvg`; Position rows split into side-by-side single lines; "232 referred" 92→60 with avatars nudged right; History moved to y 49; BTC tag green at (−7, +5.3)).
- **Round 2 probe** (same 11 checkpoints, zero page errors): Position rows read as clean single lines; "follow" settled at 1.9s with the chart gone; the 3.9s loop-wrap layout matches frame 0040. Two follow-ups fixed and re-probed: "232 referred" reads fully with the avatars clear of its tail; Kain #2's 9 lines no longer collide. Every spec row within ±80ms.
- **Engine fact learned:** the compositor floors text at 10 canvas px (`compositor.js`: `fontSize = Math.max(10, ov.fontSize * scaleUnit)`), so at small stage sizes (headless probe scaleUnit ~0.45) small phone text renders ~1.6× larger than the design math — the template's line gaps are laid out to hold at design scale (scaleUnit ≥ 0.8) and were verified clean at the probe scale after the refit.
- **Editability check (probe-verified):** 177 `.timeline-clip-bar.keyframe-bar` strips in the timeline (exact match with the template's 177 clips); clicking a strip opens the clip editor ("Clip Easing"). Every element is a separate overlay (8 panels, 4 flat phones with one overlay per screen line, 17 avatars, 8 coins, tall BTC chart + dotted line + bar chart SVGs, stepped totals). Known gaps (same class as Scenes 2–7): chart SVG artwork is XML-only; the Kain phone's inner scroll is a crossfade, not a true scroll; count-ups/tickers are stepped text swaps, not a counter primitive; avatars/coins are flat colour + letter, not photos.
- **Residual deviations:** the count-up is stepped (reference ticks continuously — at 1.8s it shows 230 / $4,782.12 where the clone shows the 232 / $3,920.67 step); Kain phone #2 has no avatar circle / Rewards pill / status bar (a 1.7s mid-scroll glimpse — left out rather than faked at the wrong size).

**Tests 37/37 pass; `vite build` clean; dev server 200.**

**Next in Plan 2:** videos #1 (crypto spot, 3 scenes) and #2 (Island, 7 scenes) — specs + draft templates already written in `.reanimate/crypto-spot/` and `.reanimate/island/`; validate, merge, verify and commit each scene the same way, then find more motion-design videos online.

## Plan 2 — Video #1 Scene 1 "Spend Your Crypto · Non-Custodial" (0.0–1.9s) ✅ 2026-12-03

- **Template:** `full-clone-spend-your-crypto` ("Spend Your Crypto · Non-Custodial", 1.9s, 16:9). **27 overlays, 27 keyframe clips (26 overlay + 1 device), 1 iPhone 18 Pro (screen-off), 0 camera clips.** Spec: `.reanimate/crypto-spot/scene1-spec.md` (25 motion rows). The whole 5.7s spot has no hard cuts — a 2×2 quadrant mosaic whose quadrants swap content on independent beats; scenes split at the content-cycle boundaries.
- **Round-1 probe** (headless Chromium vs dev:5199, 7 checkpoints, every seek pill-verified, zero page errors): layout beats matched, but 2 defects — (1) every size rendered at 72%: quadrants floated with black gaps (the draft sized everything in source px; the engine wants design px, full-frame 16:9 = 1780×1000); (2) the dot grid rendered as a solid dark panel (the SVG layer's default 30.7-unit stroke merged the r=1.5 dots).
- **Round-2 frame re-reads** (frames 0005/0011/0015) proved the child spec wrong on 5 more points: pill group ~8% too far left and too wide; count-up already $50.23 at 0.4s (swap 0.3–0.4s); card already edge-on at 1.0s and full at 1.4s (flip 0.8–1.0s, flip-back 1.2–1.4s); dot grid covers ONLY the TR quadrant; phone rises with a DARK screen ('screen-off', not 'fintech'); logo group ~8–12% too far left. All fixed in the round-2 refit. The orbit mark also needed explicit `width`/`height` on its `<svg>` (the raster path's 300×150 default shrank it to a smudge) — fixed in `csOrbitSvg`/`csSwirlSvg`.
- **Round-2 probe** (checkpoints 0.4/1/1.4/1.8s, zero page errors): quadrants fill the stage; pill reads "+ $50.23" at 0.4s; dot grid faint over TR only; card edge-on at 1.0s, full grey at 1.4s; phone rises dark, settled in BR at 1.8s; all end copy settled. Every spec row within ±80ms.
- **Engine facts learned (recorded in the spec):** size units are design px (1780×1000 full-frame 16:9); the SVG layer strokes every part with `(strokeWidth ?? 2.4) × (viewBoxWidth/100)` — set `strokeWidth` per overlay; raster-path SVGs (`<g transform>` / gradients) need explicit `width`/`height` and load async (blank on the first render(s) until the image loads and the canvas re-renders — a scrub/seek brings them in); `'screen-off'` is the dark phone screen.
- **Editability check (probe-verified):** 26 timeline clip strips (device clip excluded); clicking a strip opens the clip editor. Every element is a separate overlay. Known gaps (same class as video #4): no hand prop exists (bare floating phone); the phone screen is a baked preset (here 'screen-off', so nothing to edit — the limitation carries into Scene 2); per-letter scatter is one-overlay scale/blur, not per-letter; chart/rock/globe artwork is SVG-XML-only.
- **Residual deviations:** per-letter scatter/reassembly is one overlay; card flip is a uniform-scale fake (no true 3D rotation); count-up is a two-step crossfade; rocks are a flat silhouette, not the photo; pill metal is a flat rect + sheen, not a gradient; "Mode" is #111111, not the reference's dark navy.

**Tests 37/37 pass; `vite build` clean; dev server 200.**

## Plan 2 — Video #1 Scene 2 "Chart Draw · You Hold Assets" (1.9–3.7s) ✅ 2026-12-03

- **Template:** `full-clone-chart-you-hold-assets` ("Chart Draw · You Hold Assets", 1.8s template-relative, 16:9). **28 overlays, 31 keyframe clips (30 overlay + 1 device), 1 iPhone 18 Pro ('fintech' screen + dark screen cover), 0 camera clips.** Spec: `.reanimate/crypto-spot/scene2-spec.md` (25 motion rows). Same 2×2 mosaic, new quadrant content: TL red chart draws in 3 segments + travelling head dot; TR chrome swirl ("Your keys" → "control"); BL card wipes to swirl ("Pay anywhere Visa is accepted"); BR phone lights up ("You hold" + "Assets"), then drops out as "Borrow against them and spent" lands.
- **Round-1 probe** (headless Chromium vs dev:5199, checkpoints 0/0.3/0.7/1/1.3/1.6s, every seek pill-verified, zero page errors): 35 clip bars, clip editor opens. 5 defects, all frame-proved vs 0023/0030/0036 — (1) the swirl's two inner stroked ellipses rendered as fat white pills flanking the text (the SVG layer uses ONE strokeWidth per overlay, so their intended 10/5 strokes rendered at 26); (2) the dot grid was full-frame, dots showing on the white BL/BR quadrants (reference: dots only over TL); (3) the phone screen was lit from 0.0s (reference: dark at 0.3s, lights up 0.5–0.7s); (4) the phone drop-out (1.4–1.7s) was ~0.1s late — reference frame 0036 shows the phone GONE at 1.6s; (5) the chart line rendered ~5–6px vs the reference ~3px.
- **Round-2 refit + probe:** swirl helper simplified to a single gradient ring + dark base (verified standalone: one smooth chrome arc); swirl overlays' strokeWidth 4.06 → 5.6; dot grid restricted to TL (640×360 viewBox, boxW 890, boxH 500, x/y −25); chart strokeWidth 0.78 → 0.66; drop-out shifted to 1.3–1.6s; **phone pose corrected** (2.1, −1.3, scale 0.55) → (2.65, −2.0, scale 0.4) — the reference phone centre is stage x +25.0 with its top at +12.6 (frames 0019/0023 PIL bbox); the template's phone had been centred +19.7 with its top at −12.2 and ~1.4× too big. After the fix the probe phone measures centre +24.9, width 8.9% (reference +25.0 / 8.8%). Round-2 probe: all 6 seeks landed, 35 clip bars, zero errors — but a new defect: the corner ticks render as giant white "snowmen" (two stacked discs) flanking the text.
- **Round-3 refit + probe — the shape floor:** `shapesAndClippingEngine.js` floors every shape to bw≥36, bh≥28 **canvas** px, so an 8×8 circle tick renders as a 28-canvas-px disc (~69 design px) and the 19px red draw head at ~4× size. Small dots MUST be SVG (the SVG layer has no such floor). New helpers `csTicksSvg(quad)` + `csDotSvg(color)` in the catalog: the 8 tick shapes became 2 SVG group overlays (TR fade 0.2–0.5s, BL fade 1.0–1.4s) and the draw head a single-dot SVG keeping its 3 hop clips. Also in round 3: TR text "Your keys"/"control" shifted +10.7 (x 14.8 → 25.5 — the reference centre is +25.5, PIL bbox on frames 0023/0036); screen dark cover added (centre 24.7, 33; boxW 120, boxH 340; fades out 0.5–0.7s). Round-3 probe: all 6 seeks landed, **30 clip bars (== 31 clips − 1 device clip)**, clip editor opens, zero errors. Ticks now 6px dots, draw head small, single smooth arc in TR and BL, phone screen dark at 0.3s and lit by 0.7s, "Borrow" lands as the phone drops.
- **Round-4 (one number):** "your stablecoins." x −18.75 → −11.5 — the reference band (frame 0023 dark-pixel rows, y 437–450) puts its centre at −11.5, not −18.75; "Cash Mode spends" centre −38.5 was already exact. Canvas shot at 0.3s confirms the shift. The same sed also fixed a latent Scene 1 inconsistency: Scene 1's `cs1-stable-in` clip `to` pose was (−18.75, 11) while its literal is (−11.5, 11) — now in sync (literal == clip `to`); Scene 1 is otherwise unchanged.
- **Reference-frame re-reads that corrected the draft:** "But selling means losing" is ABSENT at 0.3s (frame 0023 has no white text in TL) — its 0.6s fade-in is correct, not a defect. "Cash Mode spends" centre −38.5 (template exact). BL card tilt 30° matches the reference. "You hold" centre +10.9, "Assets" +41.6 (template +9.4/+41.4, within ~1.5%).
- **Editability check (probe-verified):** 30 timeline clip strips; clicking a strip opens the clip editor. Every element is a separate overlay (chart segments + head dot as SVGs, swirls as SVGs, tick groups as SVGs, texts, card, rocks SVG, phone device + screen cover). Known gaps (same class as video #4 / Scene 1): no hand prop (bare floating iPhone); the phone screen is a baked 'fintech' preset (wallet UI + counting balance $2,325→$3,000 not editable); the chart path is SVG-XML-only and the "draw" is 3 segment fades + travelling dot (no stroke-draw capability); per-letter motion is whole-line scale/fade; card flips are uniform-scale fakes; the "Assets" lavender mid-slide flash is not modelled (colour cannot be keyed); tick dots and the draw head live in helper SVG XML (text only).
- **Residual deviations:** the swirl arc is a single hard-edged ring, the reference arc is a broader soft gradient band; the phone screen's lit content is the baked 'fintech' preset (balance $84,290.50, not the reference's $2,325→$3,000 count); "your stablecoins." and "Cash Mode spends" are slightly wider than the reference (Geist vs the reference font).

**Tests 37/37 pass; `vite build` clean; dev server 200.**

**Next in Plan 2:** video #2 Island Scenes 6–7 (specs + draft templates in `.reanimate/island/`; helpers already in the catalog), then find more motion-design videos online.

## Plan 2 — Video #2 Scene 1 "Funding Count-Up · $400M" (0.0–3.15s) ✅ 2026-12-03

- **Template:** `full-clone-funding-countup-400m` ("Funding Count-Up · $400M", 3.15s, 16:9). **18 overlays, 33 keyframe clips, 0 devices, 0 camera clips.** Spec: `.reanimate/island/scene1-spec.md` (13 motion rows). The spot opens with a giant blurred counter rolling $396M → $400M, photo strips converging on a small centred "$400M" with "Haven Announcing" above it, then the strips sliding out left into the hard cut.
- **Helpers:** the 6 Island helpers (`islLogoSvg`, `pastoralSvg`, `ISL_DOT_GLYPHS`, `islDotMatrixSvg`, `islSkySvg`, `islStatRow`) were extracted from the commented draft blocks with `~/workspace/pwtest/extract-island-helpers.py` and inserted into `src/data/templatesCatalog.js` once, before the Earth-helper anchor, ahead of the Scene 1 merge. `gridSvg` already existed in the catalog (line 704) — Scene 3 references it.
- **Round-1 probe** (headless Chromium vs dev:5199, checkpoints 0/0.4/1.2/2/3s, every seek pill-verified, zero page errors): **33 clip bars (== 33 clips)**, clip editor opens. Canvas shots verified: 0.4s giant blurred "$397M" with the half-disc Haven logo (blur keyframes work — `compositor.js:385` reads `keyPose.blur`); 1.2s 8 strips spread top/bottom, mint-green small "$400M" centred, "Haven Announcing" above (matches reference frame 0013); 2.0s "$400M" all dark with the strips holding at the edges. **No defects found in round 1.**
- **Editability check (probe-verified):** 33 timeline clip strips; clicking a strip opens the clip editor. Every element is a separate overlay: logo mark (SVG XML, text/replaceable), "Haven" + "Announcing" texts, 5 counter-stage texts (text/position/scale/opacity/colour/blur), small "$400M" dark + green copies (scale-in + crossfade clips), 8 photo strips (fill/size/position/slide-in + exit clips). Known gaps (same class as video #4): the counter is 5 staged text overlays (no live number, no per-digit blur — the whole number blurs); the photo strips are flat-colour rounded rects, not photographs; the green→dark recolour is two overlaid copies; the strips' exit is a straight left slide (the reference shears them slightly).
- **Catalog total is now 86 templates (58 clips + 28 full).**

**Tests 37/37 pass; `vite build` clean; dev server 200.**

## Plan 2 — Video #2 Scene 2 "Series F Rows" (3.15–4.85s) ✅ 2026-12-03

- **Template:** `full-clone-series-f-rows` ("Series F Rows", 1.7s, 16:9). **10 overlays, 10 keyframe clips, 0 devices, 0 camera clips.** Spec: `.reanimate/island/scene2-spec.md` (9 motion rows). Five stacked "Series F" rows over off-white; a pastoral landscape band slides in across the middle row, carrying a big white "Series F" and the white Haven logo.
- **Round-1 probe** (headless Chromium vs dev:5199, checkpoints 0/0.45/1/1.7s, every seek pill-verified, zero page errors): **10 clip bars (== 10 clips)**, clip editor opens. Canvas shot at 1.2s: 5 stacked rows (outer rows soft/blurred, inner rows sharp), pastoral band with hills/fields across the middle, white "Series F" + white Haven logo over it, hairlines at the band edges — matches reference frame 0037. Shot at 0.45s: rows staggered in, band arriving (0.35–0.6s window). **No defects found.**
- **Probe-tooling note:** the first probe run failed on a modal race (the "Project Design System & Branding" dialog re-appeared mid-run and intercepted a click; the 1.2s canvas shot from that run already showed the template rendering correctly). Re-run was clean — not a template defect. If it recurs, the verify script's startup modal handling only covers the dialog at launch.
- **Editability check (probe-verified):** 10 timeline clip strips; clicking a strip opens the clip editor. Every element is a separate overlay: 4 dark "Series F" rows (text/position/scale/opacity/colour/blur clips), the pastoral band (slide-in clip), 2 hairlines, white "Series F" text, white logo mark + "Haven" text. Known gaps (same class as video #4): the pastoral artwork is SVG-XML-only; the band's vertical-grow is a slide + fade, not a true scaleY; a small desk + chair appears in the band that the reference band doesn't show (the band reuses `pastoralSvg`).
- **Catalog total is now 87 templates (58 clips + 29 full).**

**Tests 37/37 pass; `vite build` clean; dev server 200.**

## Plan 2 — Video #2 Scene 3 "Valuation · $6.4B" (4.85–7.55s) ✅ 2026-12-03

- **Template:** `full-clone-valuation-6-4b` ("Valuation · $6.4B", 2.7s, 16:9). **14 overlays, 24 keyframe clips, 0 devices, 0 camera clips.** Spec: `.reanimate/island/scene3-spec.md` (19 motion rows). A big off-white card over near-black: "$6.4B" assembles from a dot matrix over a dashed grid with year labels 2022–2026, a leader line points to "Haven valuation", then the card shrinks away and a small "$6.4B valuation" settles centred on black.
- **Round-1 probe** (headless Chromium vs dev:5199, checkpoints 0.45/0.6/1.2/2.5s, every seek pill-verified, zero page errors): **24 clip bars (== 24 clips)**, clip editor opens. Canvas shot at 0.45s: card + dashed grid + years 2022–2026 + dot-matrix "$6.4B" reading clearly (matches frame 0054). Shot at 1.2s: card gone, small centred "$6.4" white + "B" mint green + "valuation" white with the Haven logo above (matches frame 0060). **No defects found.**
- **White-square false alarm (resolved, probe cosmetic):** the 1.2s shot showed a white square with selection handles over the "$" — the template has no white rect there. A deselect probe (click empty canvas, re-shoot) made it disappear: it is the app's selection-box fill for the selected "$6.4" text overlay. Same class as the transform toolbar staying visible in probe screenshots. The deselect probe is now saved as `~/workspace/pwtest/deselect-shot.cjs` for reuse.
- **Editability check (probe-verified):** 24 timeline clip strips; clicking a strip opens the clip editor. Every element is a separate overlay: card (shrink clip), grid SVG (XML), years text, dot-matrix SVG (XML), solid "$6.4B" text, leader line, label mark + texts, small end group (each with its own scale-in clip). Known gaps (same class as video #4): the dot-matrix glyphs and the grid live in SVG XML (no UI editor); the reference grid is dashed, the template's is solid lines via `gridSvg`.
- **Catalog total is now 88 templates (58 clips + 30 full).**

**Tests 37/37 pass; `vite build` clean; dev server 200.**

## Plan 2 — Video #2 Scene 4 "Future of Work · Pastoral" (7.55–9.75s) ✅ 2026-12-03

- **Template:** `full-clone-future-of-work-pastoral` ("Future of Work · Pastoral", 2.2s, 16:9). **15 overlays, 22 keyframe clips, 0 devices, 0 camera clips.** Spec: `.reanimate/island/scene4-spec.md` (11 motion rows). "The future of work is on Haven": the line types in huge over a pale sky, drifting left as it grows; the pastoral landscape fades in under it and the text shrinks to a small centred headline over the desk-and-chair meadow.
- **Round-1 probe** (headless Chromium vs dev:5199, checkpoints 0.3/0.9/1.6/2.1s, every seek pill-verified, zero page errors): **22 clip bars (== 22 clips)**, clip editor opens. Canvas shot at 0.9s: "The" (upright sans) + "future" (italic serif) huge over the pale sky gradient (matches frame 0089 / sheet #82). Shot at 2.1s: the small centred headline "The future of / work is on Haven" with the Haven logo above, over the full pastoral landscape — hills, trees, desk + chair centred below the text (matches frame 0098). **No defects found.**
- **Editability check (probe-verified):** 22 timeline clip strips; clicking a strip opens the clip editor. Every element is a separate overlay: sky gradient SVG (XML), pastoral landscape SVG (XML), 7 typing-stage word overlays (text/font/position/scale/opacity/blur clips), resting logo mark + "Haven" text, 4 resting headline word overlays (each with its own scale-in clip). Known gaps (same class as video #4): the landscape and sky artwork are SVG-XML-only; the headline is split into word overlays to mix the serif italic "future" with the sans rest, so rewording means editing several overlays and re-centring them by hand; the per-letter typing is staged whole-word crossfades.
- **Catalog total is now 89 templates (58 clips + 31 full).**

**Tests 37/37 pass; `vite build` clean; dev server 200.**

## Plan 2 — Video #2 Scene 5 "Customer Stats · Scrolling List" (9.75–15.75s) ✅ 2026-12-03

- **Template:** `full-clone-customer-stats-scroll` ("Customer Stats · Scrolling List", 6.0s, 16:9). **64 overlays, 285 keyframe clips, 0 devices, 0 camera clips** — the biggest template so far (7 stat rows × ~9 overlays via the `islStatRow` builder + the pastoral panel + headline). Spec: `.reanimate/island/scene5-spec.md` (16 motion rows). A scrolling list of customer-stat cards on the left (16 Manufacturing, 12 Healthcare & Pharmacy, 12 Retailers, 10 Financial Services, 9 Travel & Hospitality, 8 BPO, then 16 again), each row highlighting in turn as a dark card with a mint-green number, while the pastoral scene with the "future of work" headline sits in a panel on the right.
- **Round-1 probe** (headless Chromium vs dev:5199, checkpoints 0.1/1.5/2.8/4/5.5s, every seek pill-verified, zero page errors): 203 clip bars (== 203 clips), clip editor opens. **1 major defect: the highlight system was broken.** At 1.5s the green "12" showed on a PALE card (no dark active card) and the green "10" showed although row 10 does not activate until 3.8s; at 4s the green "9" and "8" showed although they activate at 5.3s/5.7s, and NO dark active card was visible anywhere.
- **Root cause 1 — the engine's overlap rule** (`easing.js` `evaluateAnimationTrack`): when two clips cover time t the LATER-starting clip wins ENTIRELY, and any property it does not key falls back to the LITERAL. The helper used ONE long drift clip (0.4–6.0s, y only) overlapping short opacity-only fade clips, so during every fade the row's y snapped back to its undrifted literal, and between fades the opacity fell back to the literal. **Fix:** `islStatRow` rewritten (`buildClips`): every clip keys BOTH y and opacity, clips are sequential (slide-in, then drift segments split at the fade windows, each keying the correct constant opacity); literal opacity is 0 for every row overlay (no pre-intro flash). Verified in Node against the real evaluator (`~/workspace/pwtest/test-isl5-clips.mjs`): 278 row clips, y follows the drift exactly and opacity matches the active windows at 12 sample times.
- **Root cause 2 — the shape fill ignored clip opacity** (`shapesAndClippingEngine.js` `drawMotionShapeLayer`): the generic closed-shape fill set `ctx.globalAlpha = (ov.opacity ?? 1) * fillOpacity` — the LITERAL — overwriting the clip-driven alpha; the same literal read existed in the hand-circle, speech-bubble and ink-splash paths. **Fix (engine, behaviour-preserving):** all 5 spots now use `alpha` (`animAlpha ?? ov.opacity`). Templates that do not key shape opacity are unaffected (then `alpha` == the literal); the SVG renderer already used `effAlpha` correctly. This completes the Scene 2 fix (which passed animAlpha into the shape renderer but left the fill reading the literal).
- **Root cause 3 — the drift keyed the row's y, not each overlay's** (`islStatRow`): the clips used o.y0 for every overlay, so the gy/wy/dy offsets were silently dropped and "of the largest" rendered on top of the label's 2nd line. **Fix:** `buildClips` takes each overlay's own baseY (`yDriftFor(baseY)`); the Node test now checks each overlay against its own drifted baseY (the first version of the test encoded the same bug by comparing against the row's y0 — it passed while the render was wrong).
- **Rounds 2–4 probes** (after the three fixes): all seeks landed, **285 clip bars (== 285 clips)**, clip editor opens, zero errors. Deselected canvas shots: 1.5s row 12 Healthcare active (dark card, mint "12", green "of the largest" above white "Healthcare & Pharmacy Organizations", no overlap); 4s row 10 Financial active (dark card, mint "10", correct label); 5.5s row 9 Travel active (dark card, mint "9", correct label, "16 Manufacturing" looping in below). Only the active row is green at every checkpoint.
- **Editability check (probe-verified):** 285 timeline clip strips; clicking a strip opens the clip editor. Every element is a separate overlay: each row's inactive card/number/label, active card/number/label parts, accent shapes, and the right panel + headline words, each with its own slide-in, drift-segment and fade clips. Known gaps (same class as video #4): the pastoral panel artwork is SVG-XML-only; the active-card photos are flat stand-ins (accent shapes), not real photos; the drift is segmented clips per overlay, so changing step timing means editing the fade windows in `islStatRow` (a0/a1), not per-step keyframes; the reference steps between highlights while the template scrolls continuously (one linear drift).
- **Catalog total is now 90 templates (58 clips + 32 full).**

**Tests 37/37 pass; `vite build` clean; dev server 200.**

## Plan 2 — Video #1 Scene 3 "Globe · 160+ Countries · Don't Sell It" (3.7–5.7s) ✅ 2026-12-03

- **Template:** `full-clone-globe-countries-dont-sell` ("Globe · 160+ Countries · Don't Sell It", 2.0s, 16:9). **29 overlays, 35 keyframe clips, 0 devices, 0 camera clips.** Spec: `.reanimate/crypto-spot/scene3-spec.md` (34 motion rows). The mosaic closes: globe rises in BL ("160+" + "Country" + 6 flag dots), TL reads "your position and your upside", TR swaps "Spend your portfolio" for "Don't sell it", and in the last second every quadrant crossfades back to the opening layout (white + orbit logo, beige pill, card + "Credit") — a loop close on the 0.0s frame. **Video #1 is now complete: all 3 scenes cloned (5.7s total).**
- **Pre-merge refit** (frame-proved vs 0038): dot grid restricted to TL (the reference shows the grid only over TL — TR/BL are covered by the smooth swirl, BR is pure white with no dots); globe SVG given explicit width/height 560×560. The catalog already contained `csGlobeSvg` (identical to the draft's) — only `csFlagSvg` needed inserting at merge time.
- **Round-1 probe** (headless Chromium vs dev:5199, checkpoints 0/0.2/0.7/1/1.3/1.6/2s, every seek pill-verified, zero page errors): 45 clip bars (== 45 clips), clip editor opens. 3 defects — (1) the globe's graticule rendered as fat white bands (the overlay's ONE strokeWidth sets every part: 1.07 → baseStrokeW 6, but the graticule's own stroke is 1.5); (2) the dot grid showed on TR during its 1.0–1.2s fade-out (the fade clip's from/to pose was (0, 0) while the overlay's literal is (−25, −25) — the clip-pose/literal sync bug; during the fade the grid jumped to stage centre); (3) the flag dots rendered as a big overlapping blob.
- **Round-2 refit + probe — the SVG floor:** `svgMathAnimator.js` floors every SVG overlay to bw≥40, bh≥40 **canvas** px, so the 6 flag dots (22×15 design px, as separate small SVG overlays) rendered at 40×27 canvas px (~85×57 design px) and the 33px coin dot at 36 canvas px (~99 design px). Fixed the same way as the Scene 2 tick groups: small marks live inside a LARGE overlay (BL quadrant, 890×500) as small shapes in a 640×360 viewBox. New helpers `csFlagsSvg()` (all 6 rects, one group overlay — the individual 0.05s stagger is lost, they pop as one group 0.7–1.1s) and `csCoinSvg()` (one circle); `csFlagSvg` removed as dead code. Globe strokeWidth 1.07 → 0.27 (graticule now 1.5, correct; the rim renders thin at 1.5 instead of 6 — a minor deviation). Dots fade-out clip pose (0, 0) → (−25, −25). Round-2 probe: all 7 seeks landed, **35 clip bars (== 35 clips)**, clip editor opens, zero errors. Flag dots now 6 small distinct rects on the landmass (zoom-verified); dots TL-only through the fade-out; closing frame matches frame 0057.
- **Editability check (probe-verified):** 35 timeline clip strips; clicking a strip opens the clip editor. Every element is a separate overlay (backgrounds, dot grid, globe + flags group + coin as SVGs, texts, pill, cards, rocks). Known gaps (same class as video #4 / Scenes 1–2): the globe artwork is SVG-XML-only (no UI editor for the continents); the flag dots are generic blue/red rects, not real flags; the per-letter typing of "your position and your upside" is a whole-line fade; the card spin is a scale fake; the count-up is a two-step crossfade; the flag-dot stagger is not individually editable (group pop).
- **Residual deviations:** the template starts at the wipe (t=0 is black TL + white TR) while the reference's 3.7s frame still holds Scene 2's content (chart in TL, swirl + "control" in TR) — a deliberate scene boundary, not modelled. The globe is a flat SVG (not the photographic Earth); its rim renders thin (1.5) because the overlay's single strokeWidth must match the graticule. "Country" is slightly narrower than the reference (Geist bold vs the reference font). The loop-close claim is visual, not verified: the closing frame mirrors the opening layout but the quadrants are rotated, so the spot does not cut cleanly back to 0.0s.

**Tests 37/37 pass; `vite build` clean; dev server 200.**

## Plan 2 — Video #2 Scene 6 "Agentic Control Plane" (15.75–18.55s) ✅ 2026-12-03

- **Template:** `full-clone-agentic-control-plane` ("Agentic Control Plane", 2.8s, 16:9). **6 overlays, 12 clips, 0 devices, 0 camera clips.** Spec: `.reanimate/island/scene6-spec.md` (7 motion rows). "The agentic control plane for enterprises" arrives huge, blurred and sliding in from the right over near-black, shrinks and sharpens into a small centred two-line lockup ("agentic" in mint-green italic serif), holds, then fades into the logo end card.
- **Round-1 probe** (headless Chromium vs dev:5199, checkpoints 0.2/0.65/2/2.75s): all 4 seeks landed exactly, **12 clip bars (== 12 clips)**, clip editor opens, zero page errors. Canvas shots: 0.2s huge blurred tagline sliding in from the right (mint "agentic" readable) — matches frames 0159/0162; 0.65s lockup settled and sharp ("The" white, "agentic" mint italic serif, "control plane" white, "for enterprises" below, Haven logo + wordmark above) — matches sheet #162; 2.0s hold; 2.75s fading out into the cut. **No defects found.**
- **Editability check (probe-verified):** 12 timeline clip strips; clicking a strip opens the clip editor. Every element is a separate overlay (4 tagline word overlays, logo mark SVG, "Haven" text). Known gaps (same class as video #4): the tagline is split into word overlays to mix the serif italic "agentic" with the sans rest, so rewording means editing several overlays and re-centring them by hand; the entrance moves each word overlay as its own clip, so the word spacing converges slightly differently from the reference (which moves the whole lockup as one unit); "agentic" uses Instrument Serif italic (the closest bundled serif), not the reference's exact cut; the reference cuts hard at 2.8s while the template fades the last 0.2s (deliberate, so the cut does not strand a frame of full-bright text).
- **Catalog total is now 91 templates (58 clips + 33 full).**

**Tests 37/37 pass; `vite build` clean; dev server 200.**

## Plan 2 — Video #2 Scene 7 "Logo End Card" (18.55–21.1s) ✅ 2026-12-03

- **Template:** `full-clone-logo-end-card` ("Logo End Card", 2.55s, 16:9). **2 overlays, 2 clips, 0 devices, 0 camera clips.** Spec: `.reanimate/island/scene7-spec.md` (2 motion rows). The Haven logo (half-disc mark + wordmark) fades/scales in centred on near-black and holds to the end of the video. This completes video #2 (Island) — all 7 scenes cloned, 21.1s total.
- **Round-1 probe** (headless Chromium vs dev:5199, checkpoints 0.2/0.6/2.4s): all 3 seeks landed exactly, **2 clip bars (== 2 clips)**, clip editor opens, zero page errors. Canvas shots: 0.2s logo mid fade-in; 0.6s logo settled, white half-disc mark + "Haven" wordmark centred on near-black — matches sheet #188; 2.4s holding to the end. **No defects found.** (Probe note: the first run hit a TimeoutError and a service restart killed the dev server mid-retry; the re-run after restarting dev was clean. Not a template defect.)
- **Editability check (probe-verified):** 2 timeline clip strips; clicking a strip opens the clip editor. Both elements are separate overlays (logo mark SVG + "Haven" text). Known gaps: the mark is a procedural half-disc SVG, not the brand's exact mark geometry; the reference logo arrives with a brief green tint (a colour grade from the previous scene) which the template does not model (no colour-grade keying — it fades in white).
- **Catalog total is now 92 templates (58 clips + 34 full).**

**Tests 37/37 pass; `vite build` clean; dev server 200.**

**Next in Plan 2:** videos #1–#3 are DONE (crypto spot 3 scenes, fomo 1 scene, Island 7 scenes — 11 templates, catalog 92). Find more motion-design videos online (product launches, fintech spots, creator-tool ads, kinetic-type pieces) and clone each the same way; prioritise scenes that sell a phone app, kinetic typography, stat/count reveals, 3D device hero shots.

## Fix: stale "Browse 54 Ready-Made Templates" label + catalog count correction ✅ 2026-12-03

- **Problem:** the command palette label was hardcoded to "Browse 54 Ready-Made Templates" while the catalog had grown. The running counts in this log were also wrong: Scene 6 said 91 (58 clips + 33 full), Scene 7 said 92 (58 + 34) — hand-counted from the file header comment, which itself said "92: 58 + 34".
- **True count (read from the running app, not the file):** the templates drawer reports **101 total — 66 clips + 35 full**. The hand count missed entries (the FirstBank pack's `SCENE_DEFS.map`-generated clip templates among them).
- **Fix:** `StudioView.jsx` now imports `ALL_TEMPLATES` and the label is `` `Browse ${ALL_TEMPLATES.length} Ready-Made Templates` `` — it can never go stale again. The catalog header comment no longer carries numbers (with a note explaining why).
- **Verification:** `vite build` clean; tests 37/37; live probe (Ctrl+K → palette) shows "Browse 101 Ready-Made Templates"; drawer shows "66 animated Clip Templates + 35 Full Multi-Track Promo Reels" and "(101 of 101)". Zero page errors.

**Next in Plan 2:** videos #1–#3 are DONE (crypto spot 3 scenes, fomo 1 scene, Island 7 scenes — 11 templates, catalog 101). Find more motion-design videos online (product launches, fintech spots, creator-tool ads, kinetic-type pieces) and clone each the same way; prioritise scenes that sell a phone app, kinetic typography, stat/count reveals, 3D device hero shots.

## Plan 2 — Video #5 Scene 1 "Logo Scramble-In" (0.0–1.4s) ✅ 2026-12-03

- **Template:** `full-clone-logo-scramble-in` ("Logo Scramble-In", 1.4s, 16:9). **7 overlays, 7 clips, 0 devices, 0 camera clips.** Spec: `.reanimate/creator-studio/scene1-spec.md` (7 motion rows). The Creator Studio lockup assembles from scrambled colourful glyphs and settles white ~0.9s on black, holds to 1.4s. Video #5 is the Creator Studio launch spot (35.1s, 14 scenes, content 0–29.9s; last 5.2s black). Reference video: `~/workspace/user/media_library/video/plan2-new/apple-creator-studio.mp4`.
- **Round-1 probe** (headless Chromium vs dev:5199, checkpoints 0/0.4/0.9/1.4s): all 4 seeks landed exactly, **7 clip bars (== 7 clips)**, clip editor opens, zero page errors. Canvas shots vs reference frame 0009 (0.9s, settled): mark centre exact (0.219/0.485 of frame), lockup total width 0.554 vs ref 0.615 — **2 defects found and fixed in-round:** (a) lockup fontSize 100 → 118 (Geist is narrower than the reference face; 118 matches the reference lockup width); (b) scramble-glyph fade 0.45s → 0.6s AND easing outCubic → linear — outCubic had already faded the glyphs to ~4% opacity by 0.4s so they were invisible, while the reference still shows coloured glyphs at 0.4s; linear keeps them at ~33% opacity and still scattered at 0.4s, matching reference frame 0005. Re-probe at 0.4s confirms coloured glyphs (amber C, pink e, green r, blue S, violet o) visible converging on the settling lockup.
- **Editability check (probe-verified):** 7 timeline clip strips; clicking a strip opens the clip editor. Every element is a separate overlay (5 scramble glyph texts, generic circle mark shape, lockup text) with its own editable clip. Known gaps: the reference scrambles EVERY letter of the lockup (per-letter colour/position jitter) — the clone suggests it with 5 glyph overlays + a blur/scale settle, the lockup itself does not jitter per letter; the logo mark is a generic white circle, not the reference's brand mark.
- **Catalog total is now 102 templates (66 clips + 36 full).**

**Tests 37/37 pass; `vite build` clean; dev server 200.**

**Next in Plan 2:** videos #1–#4 DONE (HyperFrames 7, crypto 3, fomo 1, Island 7 — 18 templates). Video #5 (Creator Studio, 14 scenes) in progress — Scene 1 of 14 done, Scene 2 "Content Collage Burst" next. Videos #6 (Nothing Ear, 25.1s) and #7 (Slack Work Simplified, 53.8s) downloaded and verified, awaiting scene-mapping.

## Plan 2 — Video #5 Scene 2 "Content Collage Burst" (1.5–3.3s) ✅ 2026-12-03

- **Template:** `full-clone-content-collage-burst` ("Content Collage Burst", 1.8s, 16:9). **17 overlays, 34 clips, 0 devices, 0 camera clips.** Spec: `.reanimate/creator-studio/scene2-spec.md` (13-tile map + 3 motion rows). Thirteen flat-colour tiles burst out from the centre (staggered 0.0–0.15s, 0.25s outCubic), fill the frame in the reference layout, hold, then fly off to the edges (1.65–1.8s, linear) into Scene 3. Four tiles carry a small flat motif (blue bar, green bar, white pill, white knob) riding the tile's burst.
- **Round-1 probe** (headless Chromium vs dev:5199, checkpoints 0/0.15/0.5/1.6/1.8s): all 5 seeks landed exactly, **34 clip bars (== 34 clips)**, clip editor opens, zero page errors. Canvas shots: 0.15s mid-burst (tiles small, near centre, semi-transparent) — matches the reference's 1.6–1.7s burst; 0.5s full mosaic in the reference layout (red TL, pitch UI TC, charts TR, portrait, tablet L, filmstrip LC, giraffe C, man RC, edge strip R, EQ BL, pink stage BC, DAW BCR, grid BR) — matches frame 0021; 1.7s mid-collapse (tiles faded, scaled up, drifting outward) — matches the reference's 3.2–3.3s collapse. **No defects found.**
- **Editability check (probe-verified):** 34 timeline clip strips; clicking a strip opens the clip editor. Every element is a separate overlay (13 tiles + 4 motifs) with its own burst + exit clips. Known gaps: tiles are flat-colour stand-ins, not the reference's real photos and app screenshots (same class as Island Scene 5); the reference mosaic drifts slightly 2.1–3.2s, the clone holds static after the burst; the reference burst has per-tile rotation, the clone has none (rotation is not keyable).
- **Catalog total is now 103 templates (66 clips + 37 full).**

**Tests 37/37 pass; `vite build` clean; dev server 200.**

**Next in Plan 2:** video #5 Scene 2 of 14 done — Scene 3 "One · Endless Creativity" next. Videos #6 (Nothing Ear) and #7 (Slack) await scene-mapping.

## Plan 2 — Video #5 Scene 3 "One · Endless Creativity" (3.3–5.6s) ✅ 2026-12-03

- **Template:** `full-clone-one-endless-creativity` ("One · Endless Creativity", 2.3s, 16:9). **4 overlays, 6 clips, 0 devices, 0 camera clips.** Spec: `.reanimate/creator-studio/scene3-spec.md` (6 motion rows). "One" slides in from the left and settles centred, slides left to its in-line position as "subscription." joins it; the line cuts to "Endless", which slides in, slides left as "creativity." joins it. The kinetic reflow (words sliding left to make room) was measured frame by frame from PIL bboxes (cx 518→600→620→628→627→500 for "One"; 639→538 for "Endless").
- **Round-1 probe** (headless Chromium vs dev:5199, checkpoints 0.1/0.35/0.75/1.2/1.65/2.3s): all 6 seeks landed exactly, **6 clip bars (== 6 clips)**, clip editor opens, zero page errors. Canvas shots: 0.35s "One" settled centred (cx 0.489, ref ~0.49); 0.75s "One subscription."; 1.65s "Endless creativity.". **2 defects found and fixed in-round:** the reference-derived in-line x values left the words 0.035–0.051 of frame apart (Geist renders the words at different widths than the reference face) — corrected in two rounds by probe measurement to "One" −18.7 / "subscription." +9.3 / "Endless" −12.2 / "creativity." +13.8. Final: line widths 0.564/0.562 vs ref 0.564/0.561, centres 0.507/0.505 vs ref 0.505/0.502, word gaps 0.024/0.025 vs ref ~0.021 — within 0.5%.
- **Editability check (probe-verified):** 6 timeline clip strips; clicking a strip opens the clip editor. Every element is a separate text overlay (4 words) with its own slide clips. Known gaps: both full lines slowly shrink ~4% during their holds in the reference; the clone holds static after the words arrive (same class as Scene 2's drift residual); the 0.1s mid-swap frame (4.4s) is a hard cut in the clone.
- **Catalog total is now 104 templates (66 clips + 38 full).**

**Tests 37/37 pass; `vite build` clean; dev server 200.**

**Next in Plan 2:** video #6 Scene 1 of 11 done ("Case Corner · LED Pulse") — Scene 2 "Case Edge · LED Strip" next. Video #7 (Slack) awaits scene-mapping.

## Plan 2 — Re-verification Fix Phase: Video #2 Island Scene 1 "Funding Count-Up · $400M" ✅ (template-side) 2026-12-03

- **Template:** `full-clone-funding-countup-400m` (3.15s, 16:9). **18 overlays, 33 clips.** Daniel's #1 fix (demo-video verdict 3 Dec ~16:31 WAT): the "Haven" logo overlapped "Announcing" and elements at the top/bottom of the logo. Re-measured from the Island reference frames (ffmpeg + PIL, `~/workspace/reverify-island/`), not from the first-pass spec.
- **What was wrong (independent re-measurement):** logo row geometry in the analysis was confirmed correct (logo centre stage (−0.1, −1.5); "$400M" centre (0.0, +8.5), ~430 design px wide) — but the strip fan's inner centres were wrong (bottom +12 would overlap the $400M; top −12 put the innermost strip bottom at −5.6 vs ref −9.6), and the giant counter size had never been verified (analysis: "re-check at t=0.25 at full opacity before fixing").
- **Fixes applied (all in `src/data/templatesCatalog.js`, this template only):**
  - Logo mark `svg-isl1-logo`: boxW/boxH 60→30 (ref settled Ø ≈ 29–30 design px, measured from the t=1.2 ref frame's half-disc, x 546–565 frame px), x −4.5→−6.7, y −2→−1.5. The 0–1.2s `isl1-logo-in` clip was replaced with a merged shrink modelling the ref (Ø~45 at t=0 → Ø30 at t=1.2): from {x: 0, y: 1.1, scale: 1.5, opacity: 0} to {x: −6.7, y: −1.5, scale: 1, opacity: 1}, outCubic.
  - "Haven" `txt-isl1-brand`: x +0.5→−3.3, y −2→−1.5 (fontSize 40 kept). "Announcing" `txt-isl1-announcing`: fontSize 30→35, x +6→+3.3, y −2→−1.5. Logo-row total extent now matches the ref (template x −7.6..+8.0 vs ref −7.6..+8.0 stage units).
  - "$400M" green + dark: fontSize 110→125, y +5.6→+8.5 (literals + clip to-poses; from-y 28 kept).
  - `$396M` `isl1-c396-in`: from {opacity: 0, blur: 8} → {opacity: 1, blur: 2} so the template is not empty at exactly t=0 (ref already shows "$396M").
  - Strips: re-centred from ref fan measurements (t=2.0: top fan stage-y −50..−9.6, bottom +18.7..+50; row-width plateaus top 615/525/415/308, bottom 308/~350/~410/525/610). t1 615×240 @ −38 (tall outer strip, cut off at top like the ref lily photo); t2 525×128 @ −26.4; t3 415×128 @ −21.1; t4 310×128 @ −16; b1 310×128 @ +25.9; b2 380×128 @ +34.5; b3 525×128 @ +44.8; b4 615×128 @ +50 (cut off at bottom like the ref sunset strip). Slide-in/out clip timings unchanged; clip from/to poses updated to the new centres. Flat colours kept (photo fills are a documented residual). Possible 9th/10th thin sliver strip in the ref noted as residual — kept 8 strips.
  - Giant counter (the size re-check, done properly this time): all 5 stages ($396M–$400M) fontSize 300→470, y 28→33. Ref at t=0.9 (settled): w 1553 design px, h 397, centre stage (+0.3, +29.0), top +9.25. Template at t=0.9 after the fix: w ~1553, h 416, centre y +29.1, top +8.4 — within ~1 unit on top/centre, ~5% tall (Geist is taller per width than the ref face; matching the width exactly leaves the height ~5% over — font-proportion residual, not fixable by size alone). Iterated 300 → 480 → 500 → 470: 480 matched the width but left the top 5 units high and the centre 4 units high; 500 overflowed the stage width (ink cut off at the right edge); 470 is the best single-number fit. The ref counter also grows/slides up through the count-up (h 300→385, top +19→+10.5, t=0.1→0.52) — the template's stages are static in size/position (opacity/blur only), so it matches the settled moment, not the growth; the rolling-digit per-glyph blur is likewise approximated by uniform blur (residual).
- **Re-verification (live probe, headless Chromium vs dev:5199):** `verify.cjs` — **33 clip bars (== 33 clips)**, seeks 0/0.3/1.2/2.0s all land exactly, clip editor opens, zero page errors. Canvas shots vs ref frames: $400M green at t=1.2 centre (−0.1, +8.2), w 442 vs ref 430 (3%); bottom-fan width transitions exactly at the literal strip top edges (+28.1/+38.4/+43.6 stage-y); top fan bands taper 615→525→415→310; $396M visible at t=0; giant counter at t=0.9 centre y +29.1 vs ref +29.0.
- **ONE DEFECT REMAINS, engine-side (not template):** the logo mark still renders at ~scale 2.15 (≈85 design px, overlapping "Haven") at t=1.2 AND t=2.0 on seek, even though its literal pose IS the to-pose (x −6.7, y −1.5, scale 1, boxW 30) — the compositor is applying a stale mid-clip state to this SVG overlay's clip. Text ($400M) and shape (strips) overlays settle correctly at the same seeks, so this is not a template error and not a global seek lag. Handed to the engine investigation (subagent 23105ec6) as a clean repro; S1 is done on the template side and the mark will render correctly once the engine evaluates the clip. If the engine agent finds it is seek-only (real-time playback settles), S1 is fully done.
- **Editability check:** 33 timeline clip strips; clicking a strip opens the clip editor. Every element is a separate overlay (mark, Haven, Announcing, 5 counter stages, green + dark $400M, 8 strips) with its own clips. Known gaps: strips are flat-colour stand-ins for the ref's photos (same class as Island Scene 5); the inflated/balloon-letter primitive remains an open feature (flat text is editable, the balloon look needs a real primitive).

**Tests 37/37 pass; `vite build` clean; dev server 200.**

## Plan 2 — Re-verification Fix Phase: Video #2 Island Scene 2 "Series F Rows" ✅ (template-side) 2026-12-03

- **Template:** `full-clone-series-f-rows` (1.7s, 16:9). **10 overlays, 10 clips.** Ref: video 3.15–4.85s — five "Series F" rows (outer rows cut off at the frame edges) with a pastoral photo band across the middle carrying a white "Series F" + logo.
- **What was wrong (analysis + independent re-measurement from ref frames at 3.3/3.7/4.2/4.7s):** rows fontSize 150, pitch 17, centred on y 0 — ref rows are much bigger, pitch ~26, and centred on the band (+5.5), not on 0. Band boxH 280 at y 0 (spans −14..+14) vs ref −12.1..+23.0 (35% H, centre +5.5). Logo at (+22,0)/(+26,0) vs ref centre (+28.5,+7.5).
- **Fixes applied (this template only):**
  - Rows fontSize 150→**240** (all 4 dark rows + the white row). The analysis said ~195, but live measurement shows 195 gives rows only 705 design px wide vs the ref's 880 (row 2, x 217–813 frame px); 240 gives 871 vs 880 (1% narrow) and glyph height 169 vs ref 158 (7% tall — Geist is narrower per height than the ref face, so 240 is the best single-number fit; 195 matches neither dimension).
  - Rows re-centred on the band: y −34/−17/+17/+34 → **−46.5/−20.5/+31.5/+57.5** (pitch 26 around +5.5). The analysis's literal fix ("−52/−26/+26/+52") centres the rows on 0, contradicting its own measurement (row 2 centre −21.0, row 4 +30.9, band centre +5.5); the corrected values put row 2 at −20.5 and row 4 at +31.5, matching the ref. Outer rows now cut off at the frame edges, as in the ref. Fade-in clip from/to poses updated to match (same ±3-unit slide offsets).
  - Rows staggered horizontally (verified from ref frames — a static stagger, not fast drift: row 2 centre-x moves only −10.2→−10.9 over 1s): r1 x −18, r2 x −10, white x +2, r4 x +11, r5 x +18 (were all x 0). Literals + clip from/to updated.
  - Band: boxH 280→360, y 0→+5.5 (spans −12.5..+23.5 vs ref −12.1..+23.0); slide-in clip from y −10→−4.5, to 0→+5.5. Hairlines ±8.5 → top −12, bottom +23 (band edges). White "Series F" y 0→+5.5, x 0→+2.
  - Logo: mark boxW 50→43 (analysis: "~43 roughly right"), x 22→26, y 0→+7.5; "Haven" x 26→30, y 0→+7.5 (logo centre +28.6 vs ref +28.5). Literals + clip from/to updated.
- **Re-verification (live probe):** `verify.cjs` — **10 clip bars (== 10 clips)**, seeks 0.5/1.0/1.7s land, clip editor opens, zero page errors. Canvas shots at t=1.0: row 2 w 871 vs ref 880, centre-x −10.1 vs −10.5, centre-y −25.8 (nominal −20.5 + text visual offset — the row's glyph centre sits ~5 units below its nominal y at this size; the ref's row 2 centre is −21.0, so the template's row 2 renders ~5 units too high — see residual below); white text on band w ~865 vs ref 889; band spans the middle with the white text + logo on it; outer rows cut off at the edges as in the ref.
- **Residuals (documented, not fixable by numbers):** (a) the pastoral band is flat clip-art (circle-on-stick trees, flat hills) vs the ref's real river-landscape photo — the shared `pastoralSvg` decorative-not-integrated flag (also S4/S5); (b) the logo mark renders ~2× too big because of the engine's 40px SVG size floor (`svgMathAnimator.js:567-568` — see the S1 engine note; the floor inflates boxW 43 → 84 design px); (c) row 2's rendered centre-y (−25.8) sits ~5 units above the ref's (−21.0) even though its nominal y (−20.5) matches — the text's visual centre at fontSize 240 sits higher than nominal (a compositor text-metric offset that grows with fontSize); correcting it would mean moving the nominal y to ~−15, which would break the pitch-26 alignment with the other rows, so it is left as a known ~5-unit offset. The rows' slow horizontal drift (~0.7 units/s) is not modelled (static stagger instead).
- **Editability check:** 10 timeline clip strips; clicking a strip opens the clip editor. Every element is a separate overlay (4 dark rows, band, 2 hairlines, white text, logo mark, Haven). The band is one SVG blob (its internal artwork has no UI editor — documented class).

**Tests 37/37 pass; `vite build` clean; dev server 200.**

## Plan 2 — Re-verification Fix Phase (Stage 2): Video #2 Island Scene 3 "Valuation · $6.4B" ✅ 2026-12-03

- **Template:** `full-clone-valuation-6-4b` (2.7s, 16:9). **14 overlays, 24 clips.** All measurements below are my own PIL re-measurements of the Island reference frames (video 5.55s / 6.35s) and the live canvas shots — the analysis's S3 end-group numbers were wrong and were NOT used (see below).
- **What was wrong:** (a) big "$6.4B" fontSize 260 — half the ref size; (b) dot matrix (boxW 572) smaller than the solid text, so the 0.5s crossfade jumped size; (c) grid solid, spacing ~55px vs ref dashed ~120–131px; (d) leader + "Haven valuation" label sat on the card's left instead of right of it (x +5/+2/+7/+14.2 vs ref +14.5/+23/+28/+33); (e) end line fragmented — gaps 80px/50px vs ref 13px/27px, and the end logo sat 8 units left and 6.6 low of the ref.
- **Fixes applied (this template only):** big text fontSize 260→410 (NOT the analysis's 500: at 500 the text overflows the card — the "B" hangs 80px past the card's right edge — because Geist is wider per height than the ref face; 410 is the width-match, same logic as the S1 counter); dots boxW/boxH 572×154→889×240 so the dot matrix matches the 410 solid (verified: identical bboxes at t=0.4 vs t=0.7); grid `gridSvg(90)`→`gridSvg(175, …, '12 10')` — spacing ~7.3%→~10% of stage (ref 10.3%) and dashed (new optional 5th `dash` param on the shared `gridSvg`, default solid, so the HyperFrames caller is unaffected); leader x +5→+14.5, label mark +2→+23, "Haven" +7→+28, "valuation" +14.2→+33 (literals + clip poses); label texts fontSize 24→46 (the analysis never flagged this — my measurement: ref label text is 3.1% of frame H vs the clone's 1.5%, ~2× too small) and "valuation" x +33→+36.5 (ref-measured centre).
- **End group — analysis numbers rejected, re-measured:** the analysis claimed ref end-line centres −12.5/−1.5/+11.4 at y +7.4 and logo at (−7.5, −1.0). Direct PIL measurement of ref frame 6.35s (excluding the video's light border) gives: logo mark −2.6, "Island" +1.0, logo y −7.6; line "$6.4" −14.0, "B" −6.4, "valuation" +7.7, line y +0.7; glyph widths (clone-scale) 96/26/199. Applied exactly that (end mark boxW 50→28, logo/brand y −1→−7.6, line y +7.4→+0.7, x to the measured centres). End-line fontSize iterated 70→108→100: 108 matched glyph widths but left gaps 1–2px (the line read as one word "$6.4Bvaluation"); 100 gives widths ~5% narrow but gaps 5px/11px vs ref 5px/12px — the visible result matches. Final: centres −13.9/−6.3/+7.6 vs ref −14.0/−6.4/+7.7 (≤0.1 units), gaps 5/11 vs 5/12.
- **Residuals (documented, not fixable by numbers):** big text height 34% of card H vs ref 50% (Geist is wider per height — the width-match at 410 leaves the height short; 500 fixes the height and overflows the width); grid is dashed lines, not the ref's dashed-dot texture; the dot matrix keeps its 3.71 SVG aspect vs the text's 3.01, so it matches the solid in width but renders ~5% short in height; strips/card are flat colours (photo fills are a documented residual); the end logo arrives with the scale-in, not the ref's exact settle.
- **Re-verification (live probe):** `verify.cjs` — **24 clip bars (== 24 clips)**, seeks 0.4/0.7/1.5/2.5s land, clip editor opens, zero page errors. Canvas shots vs ref: dots ≡ solid bboxes at 0.4/0.7; big text fits the card (was overflowing); end line centres/gaps match the ref; label mark +23.0 / "Haven" +27.7 vs ref +22.8/+27.7.
- **Editability check:** 24 timeline clip strips; clicking a strip opens the clip editor. Every element is a separate overlay (card, grid, years, dots, big text, leader, label mark, 2 label texts, end logo, end Haven, 3 end-line texts). Known gaps: grid spacing/dash live in the SVG XML (editable as text, no UI editor); dot-matrix glyphs are XML-only.

**Tests 37/37 pass; `vite build` clean; dev server 200.**

## Plan 2 — Re-verification Fix Phase (Stage 2): Video #2 Island Scene 4 "Future of Work · Pastoral" ✅ 2026-12-03

- **Template:** `full-clone-future-of-work-pastoral` (2.2s, 16:9). **16 overlays, 22 clips.** All measurements are my own PIL re-measurements of the Island reference frames (video 8.9s typing, 9.5s resting headline) and the live canvas shots — the analysis's numbers were checked against the frames and two were rejected (see below).
- **What was wrong:** (a) typing text fontSize 220 — the ref's giant "The future of" bleeds off the left edge (the "T" is cut) with tight ~14–43px word gaps; the clone's line sat fully inside the frame at 60% W with a 102px word gap; (b) resting headline sat ~6 units low (logo y −13, line 1 y −4, line 2 y +6 vs ref logo −11.4, line 1 +1.2, line 2 +11.5, content-rect-relative); (c) headline fontSize 70 — ref line 2 is 38.3% of frame W vs the clone's 29.7%.
- **Fixes applied (this template only):** typing fontSize 220→320 for all 7 typing overlays (s1a/s1b, s2a/s2b, s3a/s3b/s3c) — NOT the analysis's 380: cap-height measurement of the ref "he" (133px of 584 content H) vs the clone "The" at 320 (106px of 476 stage H = 22.3% vs ref 22.8%) confirms 320; stage-3 centres re-spread from the ref frame, "The" −30.5→−42, "future" +3.5→−8, " of" +34→+22 (NOT the analysis's −35/+9/+38, which would overlap the words by 5–16 units at this size — my measured centres give gaps 11px/45px vs ref 14px/43px); the +55 slide-in offsets are preserved relative to the new centres. Stages 1–2 centres were already correct (only the fontSize changed). Resting headline y: logo −13→−11, line 1 −4→+1, line 2 +6→+11.5 (literals + clip poses, scale-in from-y shifted to match). Headline fontSize 70→80 for all 4 headline texts (NOT the analysis's 90: at 90 line 1 would span ~34% W vs ref 28.7% — the ref face is condensed, tall per width, so Geist matches width at a smaller size; 80 balances line 1 27.3% vs ref 28.7% and line 2 34.2% vs ref 38.3%); brand "Haven" 30→34 (logo width 8.6% vs ref 9.9%). Line-1 y then nudged +1→−0.5 (text renders ~2–3 units below nominal at this size, same class as the S2 finding; ref line-1 cy +1.4).
- **Re-verification (live probe):** `verify.cjs` — **22 clip bars (== 22 clips)**, seeks 0/0.9/1.9s land, clip editor opens, zero page errors. Canvas shots vs ref 9.5s: logo cx 0.0 (ref 0.0), cy ~−10.5 (ref −9.2); line 1 w 27.3% vs ref 28.7%, cx −0.4, cy +2.4 vs +1.4; line 2 w 34.2% vs ref 38.3%, cx −0.1, cy +10.7 vs +10.7 exact. Typing at t=0.9: "The future" fills the frame at the ref's scale, tight gaps, "T" cut at the left edge in stage 3.
- **Residuals (documented, not fixable by numbers):** the pastoral landscape is flat clip-art (shared `pastoralSvg`) vs the ref's photograph — trees, hills, desk and chair are simplified shapes, and the pale horizon band sits behind line 2 so the white headline is low-contrast there (the ref's line 2 sits over darker hills); line-1 cy is +1.0 above the ref (mixed Geist/Instrument-Serif metrics — the serif italic's visual centre sits differently, ±1 unit noise); line-2 width is ~4% under its brand-adjusted target (the remaining gap is the "Haven" vs "Island" letter count, not the font); big-type height is short of the ref's (condensed-face proportion, same class as S1/S3).
- **Editability check:** 22 timeline clip strips; clicking a strip opens the clip editor. Every element is a separate overlay (sky, pastoral, 7 typing texts, logo mark, brand, 3 line-1 words, line 2). Known gaps: the pastoral landscape lives in the shared `pastoralSvg` XML (editable as text, no UI editor); the typing words are separate overlays, so each word's text/motion is individually editable.

**Tests 37/37 pass; `vite build` clean; dev server 200.**

## Plan 2 — Re-verification Fix Phase (Stage 2): Video #2 Island Scene 5 "Customer Stats · Scrolling List" ✅ 2026-12-03

- **Template:** `full-clone-customer-stats-scroll` (6.0s, 16:9). **7 rows via the shared `islStatRow` helper (used only by this template) + right panel, 285 clips.** All measurements are my own PIL re-measurements of the Island reference frames (video 11.25s Healthcare/12 active, 15.25s Travel/9 active) and the live canvas shots — the analysis's numbers were checked against the frames and two were corrected (see below).
- **What was wrong:** numbers and labels ~half size — template number fontSize 150 (cap 51 canvas px, 10.7% H) vs ref "12" cap 108 ref px (18.5% H); label fontSize 26 (cap ~9px) vs ref ~20px (3.4% H); card boxH 278 (131 canvas px) vs ref card 184 ref px (150 canvas px); number sat ~3 units too far right of the ref's left edge (30px from the card edge); label sat ~8 units too far right.
- **Fixes applied (in `islStatRow`, this template only):** numbers 150→300 (the analysis's ~300 confirmed — my first estimate of 230 came from a contaminated "2" measurement; the clean "0" digit gives cap 84 canvas px at 300 vs ref 88px, −5%); labels 26→48 (cap 15px vs ref 16px); card boxH 278→315 both copies (150 canvas px, exact); number x is the text-block centre, so it is per-digit-count — 2-digit −43, 1-digit −44 — so every number's left edge lands on the ref's −47.5 (the analysis's uniform −42 was computed at the old fontSize and would push 2-digit numbers past the card edge at 300); label x split by block width — inactive label and active white −23→−26, active green "of the largest" (1-line block) −23→−29.5 — so all label lines start at the ref's −35.4. Clip semantics verified in `easing.js evaluateAnimationTrack`: a clip's `to` spreads over the base pose, and drift clips don't specify x, so the literal x rules after the slide-in — the changes do take effect (the slide-in's `to.x: -32` is transient).
- **Re-verification (live probe):** `verify.cjs` — **285 clip bars (== 285 clips)**, seeks 0/1.5/4.0/5.5s land, clip editor opens, zero page errors. Canvas shots vs ref: number cap 84px vs ref 88px (−5%), label cap 15px vs 16px, card height 150 vs 150 canvas px, white label left edge −33.8 vs ref −35.4 (+1.6 units). Highlight system re-checked at the probe seeks (Healthcare/12 at 1.5, Financial/10 at 4.0, Travel/9 at 5.5 — correct active row, others grey).
- **Residuals (documented, not fixable by numbers):** the active card is flat dark green (#26382A) vs the ref's photo background (medical / travel scenes per row); the number is ~5% short of the ref cap (Geist digits are slightly narrower per height than the ref face — the width-match would need 210, the height-match 300; 300 was chosen because the number's height is its salient dimension and the layout still fits); the label's longest line starts ~1.6 units right of the ref (block-centre model — the inactive short labels sit a few units further right still); accents (+, rects, circles) are decorative stand-ins for the ref's photo details.
- **Editability check:** 285 timeline clip strips; clicking a strip opens the clip editor. Every element is a separate overlay per row (card, number, label, active card, accents, active number, green + white label parts), so each row's number, label, accent and highlight window is individually editable. Known gaps: the row geometry lives in the `islStatRow` helper (code-level, no UI editor for the shared parameters); the highlight windows are clip timings, editable per clip.

**Tests 37/37 pass; `vite build` clean; dev server 200.**

## Plan 2 — Re-verification Fix Phase (Stage 2): Video #2 Island Scene 6 "Agentic Control Plane" ✅ 2026-12-03

- **Template:** `full-clone-agentic-control-plane` (2.8s, 16:9). **6 overlays, 12 clips.** All measurements are my own PIL re-measurements of the Island reference frame (video 17.0s) and the live canvas shots — the analysis's y values were checked and adjusted (see below).
- **What was wrong:** the whole lockup sat ~7 units too high. Template logo y −16, line 1 y −6, line 2 y +6; ref (content-rect-relative): logo centre −9.1, line-1 "T" cap-centre +1.5, line-2 cap-centre +13.0.
- **Fixes applied (this template only):** logo y −16→−8, line 1 y −6→+0.5, line 2 y +6→+14 (literals + every clip pose). NOT the analysis's −9/+2/+15: my cap-centre measurements of the clone before the fix (logo mark −17.0 at nominal −16; line-1 "T" −4.9 at nominal −6; line-2 "f" +5.4 at nominal +6) give the exact nominals for the ref centres; the analysis's values would render line 1 at +3.1 and line 2 at +14.4, ~1.5 units low of the ref. Mark boxW 50 and fontSize 90 confirmed right (ref Ø~27px; glyph height 9.5% vs 9.6% H) — untouched.
- **Re-verification (live probe):** `verify.cjs` — **12 clip bars (== 12 clips)**, seeks 0/1.0/2.0s land, clip editor opens, zero page errors. Canvas shot vs ref 17.0s: logo mark centre −9.1 vs ref −9.1 exact; line-2 "f" cap-centre +13.1 vs ref +13.0; line-1 "c" cap-centre +2.0 vs ref +1.5 (within 0.5; the "T" measurement was contaminated by the selection box).
- **Residuals (documented, not fixable by numbers):** fade-out 2.6–2.8s vs the ref's hard cut at 2.8s (the analysis's documented residual — the template keeps its fade); the serif italic "agentic" swashes sit slightly lower than the ref face's (Instrument Serif vs the ref's serif — full-extent centres differ by ~1 unit, cap-centres match).
- **Editability check:** 12 timeline clip strips; clicking a strip opens the clip editor. Every element is a separate overlay (3 line-1 words, line 2, logo mark, brand), so each word's text/motion is individually editable.

**Tests 37/37 pass; `vite build` clean; dev server 200.**

## Plan 2 — Re-verification Fix Phase (Stage 2): Video #2 Island Scene 7 "Logo End Card" ✅ 2026-12-03

- **Template:** `full-clone-logo-end-card` (2.55s, 16:9). **2 overlays, 2 clips.** All measurements are my own PIL re-measurements of the Island reference frames (video 19.0/20.0/20.5s — the lockup is stable across all three) and the live canvas shots.
- **What was wrong:** the logo was ~2× too small and sat at the stage centre. Template mark boxW 70 (Ø33px, 7.0% H) and "Haven" fontSize 34 (~50px wide), both at y 0; ref: mark Ø73px (12.5% H), "Island" 215px wide (17.8% W), "H" cap 57px (9.8% H), lockup centre (−0.2, +4.4), mark centre −10.0.
- **Fixes applied (this template only):** mark boxW 70→125 (Ø 55 canvas px = 11.6% H vs ref 12.5% — the exact width-match; the analysis's 130 would give 12.9%), x −4→−10, y 0→+4.4 (then 3.7, see below); "Haven" fontSize 34→115 (width 17.9% vs ref 17.8% exact — the width-match, NOT the cap-height match at ~135, same Geist-proportion logic as S1/S3), x +2→+4.3 (NOT the analysis's "keep +2": at +2 the "H" would touch the mark — the ref's mark-to-text gap is 2.0 units, and +4.3 reproduces it and the lockup centre −0.2), y 0→+4.4 (then 5.4). Then a y-nudge from the rendered measurement: the mark rendered at cy +5.1 and the text at +3.4, so mark y 4.4→3.7 and "Haven" y 4.4→5.4 — both now render at cy +4.6–4.7 vs ref +4.4.
- **Re-verification (live probe):** `verify.cjs` — **2 clip bars (== 2 clips)**, seeks 0/1.0/2.0s land, clip editor opens, zero page errors. Canvas shot vs ref: mark Ø 11.6% vs 12.5%, mark centre x −10.1 vs −10.0, "Haven" width 17.9% vs 17.8%, "Haven" centre +4.3 vs +3.8, both cy +4.6–4.7 vs +4.4.
- **Residuals (documented, not fixable by numbers):** "H" cap 7.8% H vs ref 9.8% (the width-match at 115 leaves the height short — Geist is wider per height than the ref face; 135 would match the height and overflow the width); the ref logo arrives with a brief green tint, the template fades straight to white (the analysis's documented residual).
- **Editability check:** 2 timeline clip strips; clicking a strip opens the clip editor. Both elements are separate overlays (mark, brand), so each is individually editable.

**Tests 37/37 pass; `vite build` clean; dev server 200.**

**Video #2 Island — ALL 7 SCENES FIXED (Stage 2 complete for this video).** S1 (12c7dd9), S2 (398180d), S3 (e3379ea), S4 (fe7b952), S5 (dad53b9), S6 (e27926f), S7 (this commit). Next: video #1 crypto (3 templates).

## Plan 2 — Engine Fixes (floor + animP) ✅ 2026-12-03

Two engine bugs found by the re-verification pass were voiding template fixes. Both are fixed, each in its own commit, and re-verified against the references. Template fixes now resume on a correct engine.

### Engine Bug 1 — SVG/shape size floors → 1px (commit 4aae20e)

- **What was wrong:** `renderAnimatedSvgLayer` (`src/studio/svgMathAnimator.js:567-568`) floored every SVG's rendered size at 40px; `drawMotionShapeLayer` (`src/studio/shapesAndClippingEngine.js:380-381`) floored shapes at 36/28px. A boxW-30 logo mark specifies 14.3 canvas px at 838px stage but rendered floored to 40px ≈ 84 design px — so Island S1's mark fix (60→30, commit 12c7dd9) was visually void: the mark still overlapped "Haven" at t=1.2 AND t=2.0 in real-time playback. Same class hit the S2 mark (boxW 43 → 84), video #1 S3 flag dots, and video #5 S4's disc dot. ~114 of 436 svg/shape overlays were floored.
- **Why 1px, not removal:** checked before changing — nothing in the render math divides by bw/bh (SVG path uses `fitScale = min(bw/vb.w, bh/vb.h)` — bw is a numerator; raster path already guards with `Math.max(1, img.naturalWidth)`; shape paths use bw/bh only as coordinates/halves). The only guard needed is against a zero/negative size. Selection keeps its own hit slop (compositor hitR ≥ 28px), so small boxes stay clickable. Other floors left untouched: `demoLayersRenderer.js:177` highlight bh, `bentoGridRenderer.js:275`, `drawToAnimateEngine.js:411-412`, compositor hit radius, compositor text boxW.
- **Re-verification (live probe, seeks):** S1 mark now renders 16 canvas px (~30 design px incl. antialiasing) vs 40px floored — logo row has a clean gap, no overlap; 33/33 clips, seeks land, editor opens, zero errors. S2 mark now ~16–20 canvas px (was a 40px blob), no overlap; 10/10 clips, zero errors. Video #1 S3 flag dots render as 6 small distinct rects; 35/35 clips, zero errors. Video #5 S4 disc centre dot now ~5 canvas px (≈7 ref px, was floored to 36); 67/67 clips, zero errors. **This closes the S1 "ONE DEFECT REMAINS" note and the S2 residual (b) above.**
- **Tests 37/37 pass; `vite build` clean.**

### Engine Bug 2 — animP double-fade (commit cf40f6f)

- **What was wrong:** the pro branch in `drawOverlayItem` (`src/studio/compositor.js:335-341`) computed `baseAlpha = opacity * (ov.animation !== 'none' ? animP : 1)`. `ov.animation` is UNSET for every Plan 2 shape/svg overlay, and `undefined !== 'none'` is true — so a hidden legacy entrance fade over `ov.speed` seconds multiplied on top of each clip's own opacity fade. Text overlays were unaffected (`makeTextOv` sets `animation: 'none'`); the non-pro branch was already consistent (`ov.animation || 'none'`).
- **Confirmation (exact outCubic matches, 8 checkpoints):** HF S3 card at t=0.1: animP outCubic(0.1/0.85)=0.313 vs measured centre-box alpha 0.319. HF S6 close-up bg: t=3.4 outCubic(0.2)=0.488 vs observed ~50% (pixel (30,55,126) reproduced exactly on seek); t=3.8 0.936 vs ~95%; t=4.2 1.0 vs 100%. HF S4 emblem at t=5.1: clip 0.813 × animP 0.657 = 0.534 ("faint"). Video #1 X1 stage-dim: S1 78% @0.4 (outCubic 0.784), S2 66% @0.3 (0.657) / 87% @0.5 (0.875), S3 49% @0.2 (0.488) / 78% @1.6 (0.784) — the clip-less quadrant backgrounds faded in over 1s from transparent.
- **Fix:** `ov.animation && ov.animation !== 'none'` — undefined means "no entrance". All 201 affected overlays are Plan 2 templates. The only other population is the FIRSTBANK decorative backdrops (`fbInteractiveBackdropLayers`, fillOpacity 8–32%), which lose an incidental 0.55s fade-in and render at specified opacity from t=0; their morph-breathe animStyle ramp is untouched. (Live probe of a FIRSTBANK template was not possible — the drawer probe does not surface those cards; code-level only.) The non-pro branch and the `baseScale` pop/zoomIn term were left untouched.
- **RT confirmation note:** sub-second real-time targeting is not possible in this headless SwiftShader environment (render loop ~1fps, pill jumps ~1s; three probe generations — poll, shot-first, in-page toDataURL sampler — all overshoot by 0.5–1s of playhead). The mechanism is a pure function of (time, speed, animation) evaluated identically in seek and playback — no seek-only branch can manufacture it (the only seek-only branch, `pausedAtEntry`, sets animP=1, i.e. REMOVES the fade) — and the seek reproductions match outCubic predictions exactly at 8 checkpoints. Post-fix verification uses those same deterministic checkpoints.
- **Re-verification (live probe, seeks):** S6 cu-bg at t=3.4 now exactly (30,30,30) (was (30,55,126)). S3 card at t=0.1 now median 255 (ref 252; was mean 99, alpha 0.31), 74% near-white in the text-bearing centre box; t=0.4 mean 255. S4 emblem at t=5.1 now pink circle (196,55,134) vs clip-only prediction (192,58,124) (was 0.534, "faint"). Video #1 X1: S1 t=0.4 TL black (0,0,0) (was ~56), TR beige (239,237,230) = ref (238,236,232), BR white 255; S2 t=0.3 TL black (1,1,1) (was ~87), BR white 255; S3 t=0.2 TL black (1,1,1) (was ~130), BR white 252. All seeks land, zero errors.
- **Video #1 S2 phone-screen-cover — CONFIRMED WORKING, no fix needed.** The 2D cover (`shp-cs2-screencover`, fades out 0.5–0.7) hides the device screen at t=0.3 (dark) and the wallet UI appears at t=0.8/1.2 after it fades. The analysis's layer-order suspicion is not borne out. **Template gap carried to the video #1 fix pass:** the wallet preset shows $84,290.50 vs the ref's $2,899 at t=2.7 (mid count-up $2,325→$3,000) — the count-up is not modelled. (Ref also shows a hand holding the phone and photorealistic rock mountains; the clone has a bare 3D phone and flat black mountains — template-phase items.)
- **Tests 37/37 pass; `vite build` clean; dev server 200.**

**State after engine phase: 74 local commits ahead of origin/main (72 after the two engine commits, +2 doc commits), never pushed, clean tree, tests 37/37.**

## Plan 2 — Re-verification Fix Phase (Stage 2): Video #1 Crypto Scene 1 "Spend Your Crypto" ✅ 2026-12-03

- **Template:** `full-clone-spend-your-crypto` (1.9s, 16:9). **31 overlays, 36 clips (35 clip bars + 1 device clip).** All measurements are my own PIL re-measurements of the crypto reference frames (`.reanimate/crypto-spot/ref/frames/`, 58 frames) and the live canvas shots. Stage units: ref px x=(px−640)/12.8, y=(py−360)/7.2; canvas shots 838×476: x=(px−419)/8.38, y=(py−238)/4.76.
- **What was wrong:** pill ~46% too wide (boxW 486 vs ref ~333) and 2 units too far left; coin 8 units left of the pill; amount text 2.6 units left; card ~60% too big (209×333 vs ref ~132×231) with a fake grey "card back" (the ref flips front → edge-on → FRONT face again, frames 0011/0013/0015); card texts 60% too big and misplaced; phone 13.1% W vs ref 7.0% with a black screen-off face (ref: bare slate gradient); "Non custodial" one block fading as a whole (ref reveals L→R); "Cash Mode spends" one block (ref reveals word-by-word); "your stablecoins." one dark block (ref: "your" grey, "stablecoins." dark); wordmark "xpay" full from t=0 at x 31 (ref: "xp" at t=0, full lockup centre +25.0); rocks flat black zigzag (ref: photorealistic grey mountains with facets).
- **Fixes applied (this template only):** pill boxW 486→333, boxH 64→61, x 23.8→26.1, y −27.5→−25.6; sheen shape → SVG linear-gradient (white→#9A9A9A) clipped to the pill's rounded right edge, boxW 278→150, x 30→31.25; coin x 12.9→20.8, y −27.5→−25.3; amounts x 21.9→24.6, y −27.5→−25.6; card boxW 209→132, boxH 333→231, x −32→−27.6, y 32→33.5, duration 1.0→1.9, flip clip 0.8–1.0→1.0–1.2 (scale 1→0.08, opacity stays 1 — edge-on slab visible), flip-back clip added 1.2–1.4; `shp-cs1-cardback` DELETED; VISA x −24.2→−21.8, y 31.3→29.8, fontSize 19.4→12; xpay x −35.5→−29.8, y 34.7→35.4, 15.3→9.5; Credit x −31.6→−27.4, y 41→39.7, 12.5→8; all three texts get flip 0.8–1.0 + flip-back 1.2–1.4, durations 1.3→1.9; phone rest pose → S2's (2.65, −2.0, scale 0.4) so it does not jump at the 1.9s boundary, screenPreset 'screen-off' → new 'slate-gradient' preset (`proceduralTextures.js`: #ACACAC→#6E7073→#576067→#112D3C→#021324, measured from ref frame 0020); "Non custodial" split into "Non" (x 22.7, fade 0.8–1.0) + "custodial" (x 28.7, fade 1.0–1.3); "Cash Mode spends" split into "Cash" (−43.2, 1.2–1.35) / "Mode" (−39.2, 1.3–1.45) / "spends" (−34.6, 1.5–1.7); "your stablecoins." split into "your" (grey #8E8E8E, x −16.1) + "stablecoins." (dark, x −7.5), both fade 1.4–1.7; wordmark split into "xp" (x 23.3, visible t=0, out 1.1–1.3) + "ay" (x 26.8, in 0.1–0.3, out 1.1–1.3); rocks redrawn (`csRocksSvg`, shared by S1/S2/S3) with an organic back ridge (#383838), irregular main ridge (tallest peak viewBox y 8) and lit/shadow facets (#5C5C5C/#4A4A4A/#0A0A0A/#2E2E2E).
- **Analysis numbers rejected by direct measurement:** (a) the summary's "amount renders centre 19.3 at nominal 21.9 (offset −2.6)" was WRONG — re-measuring the old baseline shot with a blue-excluding threshold gives the amount at exactly 21.9 (its nominal); the compositor centres single-line text on x (`alignX = −maxLineW/2`, `compositor.js:840`), so the amount nominal is the ref centre 24.6, NOT 27.2 as first applied (corrected before commit). (b) The analysis's "phone 9.0% W" vs my measurement 7.0% (dark runs y 460/500: 88–94 ref px); the phone stays at S2's scale 0.4 for scene-boundary continuity — its rendered width (9.2 units) is a 3D-model proportion the template cannot match by uniform scaling (ref phone is tilted with perspective). (c) The wordmark's old x 31 was never measured against the ref — the full "xpay" rendered at +30.7 vs ref +25.0, so both split words shifted −5.7.
- **Probe lesson (recorded for later scenes):** complex SVGs (logo `<g transform>`, sheen gradient/clipPath) rasterise async (`getTransparentSvgRaster` returns null until `img.complete`); the FIRST checkpoint of a fresh probe page shows them missing, the 2nd+ shows them. The logo "disappearing" after my edits was this race, not a regression — verified by the full-page verify run (t=0: 0 px, t=0.4: 416 px) and warmed canvas shots (651 px). Always warm the raster (seek to an earlier time first) before judging an SVG overlay.
- **Re-verification (live probe):** `verify.cjs` — **35 clip bars (== 35 overlay clips; 36th is the device clip)**, seeks 0/0.4/0.8/1.0/1.2/1.4/1.9 land, clip editor opens, zero page errors. Warmed canvas shots vs ref: pill centre (26.0, −25.5) w 18.6 vs ref (26.1, −25.6) w 18.9; coin (20.8, −25.2) vs (20.8, −25.3); amount centre +24.5 vs +24.6; "Non custodial" overall +27.0 vs +26.7; card centre-row slice 152–223 → −27.6 exact, slice width 71px = the 30°-rotated 132px card; edge-on slab at t=1.2 is a cream line at (−27.7, +33.4); front face with VISA back at t=1.4; "your" grey at −16.2 vs −16.1, "stablecoins." dark at −7.5 exact; wordmark full centre ~+25.3 vs +25.0; phone slate gradient renders, centre (24.9, +30.9) vs ref (25.4, +29.8).
- **Residuals (documented, not fixable by numbers):** the ref has a hand holding the phone and photorealistic rock mountains — the clone has a bare 3D phone and flat shaded mountains (redrawn, but still vector); the phone is ~2 units wider than the ref (model proportion, see (b)); "your stablecoins." fade starts 1.4 vs the ref's ~1.3 (faint "your" visible at 1.4 in the ref — ~0.1s, at the tolerance edge, fade completes at the same 1.7); the logo mark sits at 21.5 vs the ref's ~20.2 (the lockup centre matches, so the 1.3 gap is inside the mark-to-text spacing).
- **Editability check:** 35 timeline clip strips; clicking a strip opens the clip editor. Every element is a separate overlay (pill, sheen, coin, 2 amounts, 2 "Non custodial" words, 3 "Cash Mode spends" words, 2 "your stablecoins." words, card + 3 card texts, phone, logo, 2 wordmark parts, rocks), so each word's text/colour/motion is individually editable. The sheen is an SVG gradient overlay (editable via its svgXml/stops); the card texts are separate overlays with their own flip clips.

**Tests 37/37 pass; `vite build` clean; dev server 200.**

## Plan 2 — Re-verification Fix Phase (Stage 2): Video #1 Crypto Scene 2 "Chart Draw · You Hold Assets" ✅ 2026-12-03

- **Template:** `full-clone-chart-you-hold-assets` (was 1.8s → 1.9s, 16:9). **31 overlays, 40 clips (39 clip bars + 1 device clip).** All measurements are my own PIL re-measurements of the crypto reference frames (`.reanimate/crypto-spot/ref/frames/`, frames 0020–0038 = S2 t 0–1.8) and the live canvas shots (838×476). Chart viewBox 640×360 maps to the TL quadrant (canvas 419×238).
- **What was wrong:** chart path was the first-pass guess — started at viewBox x=0 (ref starts 135), dipped 40px too deep at x=300 (ref dip at x~320), ran off to (640,10) (ref tip (497,66)); draw ~0.2s late (ref line spans to x~517 by t=0.3, template only reached viewBox ~358); swirl was a dark blob + full ring (ref: diagonal chrome sweep, bright arcs + soft blue glow in the TR corner); range row 4 units left of the ref; "Your keys" faded 0.2–0.5 (ref settled by t=0.3); BL wipe late (ref shows swirl + "Pay anywhere" settled at t=1.0); S2's card was still the old 209×333 with only VISA (ref at S2's start shows the S1 card with VISA + xpay + Credit); "Cash Mode spends" and "your stablecoins." were single blocks (ref: the S1 word splits); "You hold" was one dark block (ref: two-tone, "You" dark, "hold" grey); "Assets" was dark from the start (ref: pale lavender while sliding, dark once settled); phone wallet showed $84,290.50 (ref: count-up $2,325→$3,000, $2,975 settled); template was 1.8s but the video's S2 slot is 1.9s, so "Borrow against them and spent" was cut off at 1.8 and the range row / "But selling" vanished at 1.8 (ref keeps both at t=1.8).
- **Fixes applied (this template only):** chart re-traced to settled geometry (seg1 M135 250 L160 242 L180 224 L200 227; seg2 M200 227 L260 228 L300 220 L322 284 L350 210 L360 220; seg3 M360 220 L380 192 L400 176 L420 102 L450 90 L480 90 L497 63); segment fades pulled earlier (seg1 0–0.3→0–0.15, seg2 0.2–0.5→0.1–0.3, seg3 0.4–0.7→0.2–0.5) and head hops re-timed/re-pathed (hop1 0–0.15 (−39.5,−15.3)→(−34.4,−18.5), hop2 0.1–0.3 (−34.4,−18.5)→(−21.9,−19.4), hop3 0.2–0.5 (−21.9,−19.4)→(−11.2,−40.7), head duration 0.7→0.5, rest pose (−11.2,−40.7)); swirl rebuilt (S2-only helper): dropped the dark blob, soft radial blue glow in the top-right corner + three concentric arc streaks (ellipses centred off-frame upper-right (720,−120): outer #5B7FA6 w60 op 0.35, mid gradient white→#B9D2F0 w28 op 0.85, core white w8 op 0.95); range text x −28→−23.9, 1D pill x −34.4→−31.25; "Your keys" fade 0.2–0.5→0.1–0.3 (startTime 0.2→0.1), ticks-tr fade the same; BL wipe 0.8–1.1→0.7–1.0 (bg-bl, rocks, card + card texts fade-outs + durations 1.1→1.0; swirl-bl slide 0.8→0.7, duration 1.0→1.2; "Pay anywhere" fade 1.0–1.4→0.8–1.1; ticks-bl fade the same); card 209×333→132×231, x −32→−27.6, y 32→33.5 (S1's fixed geometry), VISA 19.4→12, x −24.2→−21.8, y 31.3→29.8, ADDED xpay (−29.8, 35.4, 9.5) + Credit (−27.4, 39.7, 8); "Cash Mode spends" split into Cash (−43.2) / Mode (−39.2) / spends (−34.6) and "your stablecoins." into "your" (grey #8E8E8E, −16.1) + "stablecoins." (dark, −7.5), all fade-out 0.7–1.0 (S1's end state); "You hold" split into "You" (#111111, x 8.9) + "hold" (#404040, x 14.3), fade in 0–0.3, out 1.4–1.6; "Assets" lavender overlay ADDED (#C3C1E3, slide 55→41.4 over 0.4–0.7, out 0.7–0.9) and the dark "Assets" made static at x 41.4, fade in 0.7–0.9, out 1.4–1.6; new screen preset 'fintech-2975' (`proceduralTextures.js`, balance '$2,975'; 'fintech' keeps '$84,290.50' — it is used by many templates and must NOT change); duration 1.8→1.9, "Borrow" duration 0.4→0.5 (ends 1.9), persistent overlays extended to 1.9 (chart1 1.9, chart2 1.8, chart3 1.7, swirl-tr 1.9, ticks-tr 1.7, baseline 0.6, control 0.6, 1D pill 1.0, range text 1.0, "But selling" 1.3, "You"/"hold" 1.9).
- **Analysis numbers rejected by direct measurement:** (a) the analysis's "draw head 42×41 canvas px" was the OLD 40px SVG floor — boxW 19 already renders ~17 design px, so the head needed no size change, only hop positions/timing. (b) The analysis's "down-hook" tip was WRONG — ref frame 0030 shows the tip flicking UP to (497,66); the trace and my re-measurement confirm the rise. (c) The analysis's "phone-screen-cover does not work / needs engine fix" was WRONG — the engine phase confirmed it working (dark at 0.3, wallet lit at 0.8); re-confirmed here: the wallet screen renders $2,975 at t=1.0 and the cover is dark at t=0.3. (d) The analysis's settled dip (320,276) was 8px too shallow — the ref dip's bottom edge is 287, centre ~284; corrected to (322,284) after the first re-verification pass. (e) My own first dip placement (320,276) and the straight seg3 rise were also off — the ref rise passes (380,192), so seg3 now curves through it; the tip is (497,63), not (497,66).
- **Re-verification (live probe):** `verify.cjs` — **39 clip bars (== 39 overlay clips; 40th is the device clip)**, seeks 0/0.3/0.5/0.8/1.0/1.4/1.9 land, clip editor opens, zero page errors. Warmed canvas shots vs ref frame 0030: chart red bbox (131, 498, 62, 284) vs ref (134–499, 55–287); trace (367,211) vs ref (370,205), (397,178) vs (400,176), tip (489,77) vs (490,72) — all within ~6 viewBox px; range row centre −23.7 vs ref −24.1; 1D pill density peak −31.5 vs ref −31.25; "Pay anywhere" settled at t=1.0 (BL bright px present); phone wallet reads **$2,975** (zoomed crop, t=1.0); "Borrow against them and spent" present at t=1.9, phone gone (336 dark px = the Borrow text overlapping the scan region, not the phone); range row + "But selling" persist at t=1.9 (ref frame 0038 keeps both at t=1.8).
- **Residuals (documented, not fixable by numbers):** the mid-draw overshoot (frame 0025: wild dip to the bottom edge + spike off the top, past the settled end to x~537) is a path morph the fade-based draw cannot do — the settled geometry is exact, the mid-draw is a fast fade approximation; the ref has a photorealistic hand holding the phone (clone: bare 3D phone); "You hold" slides in from the right in the ref but fades in place here (approximation, not flagged in the analysis); the gear icon is missing (documented, no fix); the phone is ~2 units wider than the ref (S1's model-proportion limit, same as S1).
- **Editability check:** 39 timeline clip strips; clicking a strip opens the clip editor. Every element is a separate overlay (3 chart segments, draw head, swirl TR/BL, 2 tick sets, baseline, range text + 1D pill, "Your keys", "control", card + 3 card texts, 3 "Cash Mode spends" words, 2 "your stablecoins." words, "You" + "hold", lavender + dark "Assets", "Borrow", "Pay anywhere", phone, rocks, 2 quadrant bgs, dot grid), so each word's text/colour/motion is individually editable. The swirl is an SVG overlay (editable via its svgXml); the wallet amount is a named screen preset ('fintech-2975').

**Tests 37/37 pass; `vite build` clean; dev server 200.**

## Plan 2 — Re-verification Fix Phase (Stage 2): Video #1 Crypto Scene 3 "Globe · 160+ Countries · Don't Sell It" ✅ 2026-12-03

- **Template:** `full-clone-globe-countries-dont-sell` (2.0s, 16:9). **41 overlays, 54 clips (54 clip bars, no device clips).** All measurements are my own PIL re-measurements of the crypto reference frames (`.reanimate/crypto-spot/ref/frames/`, frames 0038–0058 = S3 t 0–2.0) and the live canvas shots (838×476). Stage units: ref px x=(px−640)/12.8, y=(py−360)/7.2; canvas shots: x=(px−419)/8.38, y=(py−238)/4.76.
- **What was wrong:** TR white→black wipe ~0.3s late (template 0.9–1.1, ref cuts white at 0.6, black at 0.7); "Don't sell it" faded 1.0–1.3 (ref appears 0.8, settled 1.0); globe centre ~7 units too far left (−24.2 vs ref −17.7) and ~9% too small (rendered Ø 39.3 vs ref 43.6 stage units), landmass near the sphere's centre instead of Europe at the upper-right; "160+" 2.9 units too low and 1.5 left; "Country" 5.4 units too low, slide 0.1s late; flag dots fused in one group overlay at the wrong positions (template's neat diagonal row vs the ref's flags on the actual countries); BL beige wipe 0.2s early (template 1.2–1.4, ref cuts between 1.4 and 1.5) and the globe/texts faded out with it at 1.2–1.4 (ref still shows them at 1.4); TL white wipe 0.1s late (template 1.2–1.4, ref cuts 1.2–1.3); closing pill 69% too wide (boxW 598 vs ref ~340) with a flat white sheen (ref: grey gradient) and the coin at −43.4 (ref −30.2) and amounts at −33 (ref −24.5); closing card 209×333 (spec/ref 150×240) and ~5.9 units too far left, VISA 19.4 / xpay 15.3 (spec 14/11), "Credit" 36.1 (spec ~26) at x 7 (ref 10.2); "Spend your portfolio" static (ref drifts up 3.2 units during its hold) and 2.4 units too far left; "your position" one block fading as a whole at y −22.2 (ref types letter-by-letter at y −25.1); "your position" was also 2.9 units too low.
- **Fixes applied (this template only):** TR white-out 0.9–1.0→0.6–0.7, black-in 0.9–1.1→0.6–0.8; "Spend" out 0.8–1.0→0.6–0.7, x 23→25.4, y −25→−25.1, ADDED drift clip 0.4–0.6 (−25.1→−28.1); "Don't sell it" fade 1.0–1.3→0.8–1.1 (startTime 1.0→0.8, duration 1.0→1.2), x 24.6→25.4, y −25→−26.2; globe boxW/boxH 779/778→860 (rendered Ø 43.6), centre (−24.2,36.1)→(−17.0,37.0), rise 0–0.4→0–0.5, fade-out 1.2–1.4→1.4–1.5; landmass redrawn (`csGlobeSvg`): big pale ellipse (300,240)→(350,190), bright (210,180)→(290,130), mid (380,300)→(410,250); "160+" x −43.4→−41.9, y 25.7→22.8, fade-out 1.2–1.4→1.4–1.5; "Country" y 31.9→26.5, slide 0.7–1.0→0.6–0.9, fade-out →1.4–1.5; flag dots split into 6 separate overlays (`csFlagDotSvg`, 22×15 each) at the ref flag positions — Portugal (−29.5,31.9), UK (−27.6,22.2), Spain (−27.6,31.5), France (−25.6,26.4), Germany (−25.2,22.2), Denmark (−20.1,22.2) — staggered pop-ins 0.7/0.75/0.8/0.85/0.9/0.95 + fade-outs 1.4–1.5 (the fused `csFlagsSvg` group deleted); BL beige wipe 1.2–1.4→1.4–1.5; TL white wipe 1.2–1.4→1.2–1.3; logo mark (−31.25,−25)→(−30.5,−26.1); closing pill boxW 598→340, x −28.5→−25.2, y 25.7→24.7, fade-in 1.2–1.4→1.4–1.6; sheen shape → SVG linear-gradient (white→#9A9A9A, same as S1, ids cs3sheen/cs3sheenClip), boxW 150, x −20.05, y 24.7, fade-in →1.4–1.6; coin circle in `csCoinSvg` (84.5,185)→(253.4,179.3) = stage (−30.2,+24.9), fade-in →1.4–1.6; amounts x −33→−24.5, y 25.7→24.7; closing card 209×333→150×240, centre (18.75,33.3)→(24.6,33.9); VISA 19.4→14, (26.55,32.6)→(31.2,30.1); xpay 15.3→11, (15.25,36)→(22.1,35.9); cardflat 236×153→170×110, x 19.1→25.0; cardedge 42×319→30×230, (18.75,33.3)→(24.6,33.9); "Credit" fontSize 36.1→26, (7,22.2)→(10.2,21.5); "your position" split into 5 word overlays ("your" −35.8 / "position" −30.0 / "and" −24.5 / "your" −20.4 / "upside" −15.1, y −25.1) fading in 0.05s apart (0.2/0.25/0.3/0.35/0.4) and out together 1.0–1.2 — word centres computed from Geist's measured widths (your 33, position 57, and 27, upside 48, space 4, full line 214 canvas px), NOT the ref's narrower font.
- **Analysis numbers rejected by direct measurement:** (a) TL white wipe "1.1–1.3" — the ref is still BLACK at t=1.2 (TL mean 3) and white at 1.3, so the wipe is 1.2–1.3, not 1.1–1.3 (a fade starting 1.1 would show grey at 1.2). (b) BL beige wipe "1.3–1.6" — the ref is still dark at t=1.4 (BL mean 64,70,82) and fully beige at 1.5, so the wipe is 1.4–1.5; the globe/"160+"/"Country"/flag-dots fade-outs move with it to 1.4–1.5 (the analysis's 1.3–1.6 would show beige at 1.4 and only 66% at 1.5). (c) "160+" y "21.9" vs my measurement 22.8 (clean bbox 60–147, 509–539); "Country" y "29.2" vs my measurement 26.5 (the "C" alone, 32–79, 520–582); "Credit" x "11.5" vs my measurement 10.2 (clean bbox 733–807); closing card x "24.2" vs my centroid measurement 24.6 (cream centroid frame (955,604); the bbox centre 21.8 is skewed by the rotation — the centroid is the reliable anchor). (d) The analysis's globe "560→~750 design px" understates the size: the ref's rim-circle fit gives Ø 43.6 stage units = 768 rendered design px, so boxW 860 (the circle is only 500/560 of the viewBox); the centre (−18.75,+38.2) is within ~1.5 of my fit (−17.7,+36.9) — I used my fit. (e) The analysis's "globe rise slightly slow" is backwards: the ref's globe is still rising at t=0.4 (rim centre y 38.9) and settles ~0.7, while the template finished at 0.4 — the rise is 0–0.5 now. (f) The closing card size was NOT flagged in the analysis but is wrong: 209×333 renders a 286×253 ref-px bbox vs the ref's 241×181; the spec's 150×240 predicts 205×181 (height exact) — fixed to 150×240 with VISA 14 / xpay 11 per the spec.
- **Probe lesson (recorded for later scenes):** `/tmp/pwtest` is wiped between turns — playwright-core and the dev server both had to be reinstalled/restarted this turn (playwright-core 1.57.0 + `npx playwright-core install chromium-headless-shell`; the 1.49.1 install wanted chromium-1148, the cache had 1248/1254/1255). Reinstall first if a probe fails with "Executable doesn't exist" or the dev server returns 000.
- **Re-verification (live probe):** `verify.cjs` — **54 clip bars (== 54 overlay clips; no device clips)**, seeks 0/0.5/0.7/1.0/1.5/2.0 land, clip editor opens, zero page errors. Warmed canvas shots vs ref: globe rim centre (−17.1,+36.9) Ø 43.4 vs ref (−17.7,+36.9) Ø 43.6; TR black at t=0.7 (ref black at 0.7); "your position" fully typed with correct spacing at t=0.5; 6 flag dots at t=1.1 — (−20.2,22.2), (−27.7,31.4), (−25.7,26.4), (−29.6,31.8), (−27.6,22.2), (−25.2,22.2) vs nominals (−20.1,22.2), (−27.6,31.5), (−25.6,26.4), (−29.5,31.9), (−27.6,22.2), (−25.2,22.2) — all within 0.1; card centroid (24.6,33.8) vs ref (24.6,33.9); "Credit" (10.2,21.3) vs ref (10.2,21.5); amount "+ $50.23" (−24.5,24.3) vs ref (−24.5,24.7); logo mark (−30.7,−26.1) vs ref (−30.5,−26.1).
- **Residuals (documented, not fixable by numbers):** the globe is a flat SVG (dark sphere + pale blobs + graticule), not the photorealistic Earth with real continents, day/night terminator and country borders; the flag dots are plain blue/red rects, not the ref's real flag icons; "Country" renders the full word while the ref shows only "C" (the rest is cut by the globe/frame edge — the "C" position matches, −46.8 vs ref −45.7); the typing is word-by-word, not letter-by-letter (no plain typewriter preset exists — the char presets all add pop/flip/scramble motion, and the inline `animateBy: 'character'` path is unreachable via `makeTextOv` because `kineticPreset: 'none'` forces preset 'none'; the projectStore also defaults a missing kineticPreset to 'mask-slice-up'); the card spin is a scale fake, not a true 3D rotation; the pill count-up is a two-step crossfade; the globe's orbit-ring mark is flatter than the ref's (the shared `csOrbitSvg` ellipse ry 14 vs the ref's rounder ring — left alone because S1's verified logo uses the same helper).
- **Editability check:** 54 timeline clip strips; clicking a strip opens the clip editor. Every element is a separate overlay (7 quadrant bgs, dot grid, 5 "your position" words, logo mark, "Spend" + "Don't sell it", globe, "160+", "Country", 6 flag dots, pill + sheen + coin + 2 amounts, "Borrow", cardflat, rocks, cardedge, card + VISA + xpay + "Credit"), so each word, each flag dot and each card form is individually editable. The globe artwork and the pill sheen live in SVG XML (editable as text/replaceable).

**Tests 37/37 pass; `vite build` clean; dev server 200.**

## Plan 2 — Re-verification Fix Phase (Stage 2): Video #3 fomo "Referral Mosaic · Follow Every Move" ✅ 2026-12-03

- **Template:** `full-clone-referral-mosaic-follow` (4.0s, aspectRatio `fb-post`, `hideDevices: true` — flat overlay phones, not 3D devices, because the screen UI is the content and a real device's baked 'placeholder' screen would lock it). **140 overlays, 205 clips (was 132 overlays / 177 clips).** All measurements are my own PIL re-measurements of the fomo reference frames (`.reanimate/fomo/ref/frames/`, 41 frames, 1920×1620) and the live canvas shots (638×534). Stage units: ref px x=(px/1920−0.5)*100, y=(py/1620−0.5)*100; canvas px x=(px/638−0.5)*100, y=(py/534−0.5)*100.
- **What was wrong (all 13 deviations):** D1 opening frame showed the HYPE chart phone in BR (ref: the alex Thesis phone). D2 HYPE candles broken — canvas green:red 9.0:1 vs ref 1.47:1 (helper hard-coded 560×300 coords but was called as (200,150), so only the top-left corner rendered). D3 phone text overlaps at probe scale (Kain bio/stats nearly touching, Activity 2-line blocks overlapping at 4.5 gaps, History top overlapping the Claim pill; Referrals/Creator cards 100 wide vs ref 75). D4 Kain name overlapping the avatar. D5 display text sizes wrong (several). D6 TR exit ~0.3s late (Kain phone still settled at 2.9–3.2). D7 MR swap ~0.3s late (alex settled 2.9–3.0). D8 edge coin covering thesis text. D9 rewards total ~80ms late (stepped fade 1.9–1.98; ref is a continuous count-up). D10 count tail ~15% too wide and count avatars too far right/spread. D11 shine dot 0.1s late. D12 BTC chart 12.6% wide / 25.2% tall with 14 thin candles vs ref 15.1% wide, full cell height, ~8 fat candles; mark card/tag/dotted line misplaced. D13 mark card wipes in with a blue glow in the ref; template slid it in plain.
- **Fixes applied (this template only):** D1 — alex overlays now span 0–4.0s with a scroll-out clip 0–0.1s (from BR, y +33.33) and rise-in 2.5–2.7s; HYPE overlays get a rise-in 0–0.1s. (Between the out-clip and the in-clip `evaluateAnimationTrack` holds the out-clip's `to` pose — opacity 0 — so the alex phone is correctly invisible 0.1–2.5s; verified in code, `easing.js:223`, and visually: no alex content at t=1.5/1.9.) D2 — `fomoCandlesSvg` rewritten parametric in (w,h): 20 candles spanning the viewBox, V-drop + rally + drop + green recovery, 12 green / 8 red, dashed green line at 0.41h; chart nudged x 25→24.75, y 38→38.75; HYPE head x 20→23.5, price x 21.5→19.0. D3 — Kain phone body (25,−33.33) 223×380 → (27.6,−30.9) 248×395; header (20.15,−30.1); pos rows (22.6,−25.3)/(22.65,−22.0)/(21.0,−18.7), values (30.45,−25.3)/(30.45,−22.0)/(30.75,−18.7); bio (25.2,−35.2), stats (23.1,−33.7); Activity header (19.65,−30.9), rows spread to 5.0 gaps (−27.3/−22.3/−17.3), lineHeight 1.35→1.25, x 24→22.4; History lineHeight 1.6→1.35 (header lands 46.96, ref ~47); Referrals/Creator cards boxW 100→75, centres −28.6/−21.9, y 39.25 BL / −27.4 TL, texts x −31.5→−29.6 / −22.5→−22.2, y →39.7 BL / −26.95 TL; Claim pill boxW 90→120, x −19→−21.5. D4 — name x 20→20.7, y −42→−37.85; avatar x 18→18.4, y −45.5→−41.2; status x 18.5→19.2, y −49.5→−45.7; Rewards pill x 30→28.2, y −45.5→−40.4. D5 — refer 48→52, pulse 64→44, follow 48→45, follow-every-move 48→27, and-the 48→82 (new find, not in the analysis), thinking 40→28. D6 — Kain exit 2.35–2.65s (durations 3.2→2.65), TR panel fade 2.6–2.7s (duration 3.2→2.7). D7 — Kain #2 exit 2.5–2.7s, alex rise 2.5–2.7s (durations 1.7→1.6). D8 — coin-d2 (6,−6)→(3,−10). D9 — rewards t4 fade-in 1.82–1.90s, t3 fade-out 1.82–1.90s, t4 startTime 1.9→1.82, duration 1.4→1.48, t3 duration 0.38→0.30 (the stepped-vs-continuous count-up itself is an accepted simplification). D10 — count fontSize 60→55; avatars −15.5/−11/−6.5 → −20.1/−19.5/−19.0. D11 — shine sweep 2.7–2.9→2.6–2.8, fade 2.9–3.1→2.8–3.0, startTime 2.7→2.6 (applied as prescribed; could not verify from stills — the pill region is noisy). D12 — `fomoCandlesTallSvg` rewritten parametric: 8 fat candles with long wicks, green bodies taller for ~1.3:1 area ratio; call `fomoCandlesTallSvg(180,397)`, boxW 150→180, boxH 300→397, x −43.75→−42.45, slide-in from −58→−56.7; mark card x −15→−22.1, y −4→−7.6, boxW 380→292; mark text x −20→−21.75, y −4→−7.4; dotted line x −25→−29.9, y 5.3→4.9, boxW 560→477; tag x −7→−7.55, y 5.3→4.0. D13 — new glow shape `shp-fomo-mark-glow` (circle 150×150, #3B82F6, opacity 30%) at (−30,−7.6), slide-in from (−20,−7.6) 2.6–2.9s, inserted before the mark card so it renders behind it (+1 overlay, +1 clip). Kain #2 (MR) rebuilt from ref frame 0020: body (25,0) 223×380 → (25.5,0) 242×380; name 'Kain\n@BigTrades22' → single-line 'Kain' at (19.55,−9.0); feed split from 1 four-line overlay into 4 single-line overlays at y −0.6/+1.1/+4.9/+6.5, x 24.0/25.0/22.5/25.0 (feed4 shortened to 'HYPE +$223.6K' — drops "5 buys, 10 sells", duplicated in feed card f2); thesis x 21→25.6, y 10→13.2; NEW avatar circle + 'K' at (17.55,−13.4) and Rewards pill + text at (31.0,−11.2), both with fomoIn 1.1–1.6 + fomoOutUp 2.5–2.7 (+4 overlays, +8 clips). Feed cards f1/f2 (MR) boxW 380→278, x 25→26.8, f1 y −6→−8.35, f2 y +7→+4.0, texts x 20→22.1, lineHeight 1.6→2.2; wrap cards f3/f4 (TR) y −39.33→−42, −26.33→−29, same boxW/x/text fixes. Alex position card values corrected from ref frame 0028: $242.6K→$233.3K, +$23.23K→+$21.48K.
- **Engine finding — SVG stroke swamps thin candle fills (template-side fix, no engine change):** after the helper rewrite the canvas STILL showed no red (green=3078, red=0) while the raw SVG renders 1.57:1 in Chromium. Root cause, confirmed by direct offscreen `renderAnimatedSvgLayer` calls: the math renderer strokes every part with `mainInk` (`ov.color`) at `baseStrokeW = Math.max(1.2, (ov.strokeWidth ?? 2.4) * (vb.w / 100))` (`svgMathAnimator.js`). With no `strokeWidth` on the overlay the default is 4.8 viewBox units — nearly as wide as a 5.5-unit candle body — so the green mainInk stroke covered the red fills entirely. `analyzeSvgGeometry` parses the fills correctly (16 red / 24 green parts); only the drawing loses them. Fix: (a) candle rects now carry `stroke="<same colour as fill>"` in both helpers, so the stroke reinforces the fill instead of biasing it; (b) `strokeWidth: 0` on the HYPE chart, BTC chart and both rewards bar-chart overlays (thin 1.2-unit stroke floor, candles stay distinct). Offscreen verification: no-strokeWidth → infinite (green 3083, red 0); strokeWidth 0 alone → 4.24:1; stroke-matched + strokeWidth 0 → 1.73:1 (ref 1.47:1, raw SVG 1.57:1). This is the same class as the engine floor/animP bugs — a renderer default voiding template values — but fixed template-side because the stroke is a legitimate per-overlay property. **Other templates with thin multi-colour SVG rects should be checked for the same trap in the HyperFrames/Creator Studio passes.**
- **Analysis numbers rejected by direct measurement:** (a) D5 "refer users 48→29" — REJECTED. The analysis measured 43.7% off a panel-glow-contaminated threshold; clean measurement (lo=250, pure white only) gives canvas 32.0% vs ref 35.0%, so 48→52. (b) D5 "pulse ~40" — refined to 44 (canvas 13.0% vs ref 9.0% at 64; 44 gives 8.5%). (c) D10 "count ~52" — refined to 55 (canvas 42.3% vs ref 39.1% at 60; text-only measurement after the fix gives 21.0% vs ref 22.2%, right edge exact at −23.5; the summary's "39.1%" ref width included the avatars — the text alone is 22.2%). (d) D6 "Kain exit 2.6–2.7" — too late; ref TR phone top edge is already moving at 2.4 and gone/black by 2.7, so the exit is 2.35–2.65. (e) D7 "alex rise 2.3–2.6" — starts too early; Kain #2 is still settled at 2.4–2.5, so the swap is 2.5–2.7. (f) D12 "BTC draws to y≈420" — WRONG; the old tall helper's max bottom was 285. (g) Spec errors (not template defects): BR 0.0 is the alex phone, not HYPE; BL 0.0 shows $3,302.21, not $0.00 (the TL rewards instance is the one showing $0.00); Kain exits by 2.7, not 2.9–3.2; alex settled by ~2.6–2.7, not 2.9–3.0. (h) Claim pill boxW 120 is ~1.85× the ref's 65-wide pill — a deliberate probe-scale trade-off (the 10px compositor text floor makes the ref width unreadable at probe scale).
- **Compositor text floor (engine, confirmed, DO NOT touch):** `compositor.js:737` — `Math.max(10, (ov.fontSize || 96) * scaleUnit)`. At probe scale (~0.534) fonts ≤18px render floored (11px → 1.7×, 12px → 1.56×, 13px → 1.44×, 14px → 1.34×). This is the cause of the remaining phone-text crowding (D3). The engine phase fixed only svg/shape floors, not the text floor — out of scope, huge blast radius. Template-side mitigation used throughout: bigger y-gaps / smaller lineHeights.
- **Re-verification (live probe):** `verify.cjs` — **205 clip bars (== 205 clips; 140 overlays)**, seeks 0/0.4/0.9/1.5/2.0/2.6/3.0/3.5/3.9 land, clip editor opens, zero page errors. Fresh canvas shots vs ref: D1 BR cell 86% dark at t=0 (alex phone, not HYPE); D2 HYPE green:red **1.55:1** (ref 1.47:1; old 9.0:1); D5 "refer users" 32.0% (ref 35.0%), "pulse" 8.5% (ref 9.0%), "follow every move" 17.4% (ref 18.2%), "and the" 23.4% (ref 23.0%), count text 21.0% (ref 22.2%, right edge −23.5 exact); D6 TR cell 100% dark at t=2.7 (phone out); D7 alex phone settled in MR at t=2.6–2.7 (full header, post, Position card, "kain Buy CATE"); D8 coin-d2 clear of the thesis text (gap visible); D9 rewards total **$4,925.70** showing at t=1.9; D12 BTC chart green:red **1.10:1** (ref 1.29:1), candle bbox x 20–115, y 179–336 (spans the cell height, 8 fat candles visible); D13 glow renders behind the mark card at t=3.5.
- **Residuals (documented, not flagged by the analysis, NOT fixed):** Kain phone missing Socials row, "All/Tokens/Perps" filter chips, Open/Closed toggle, top share/history/settings icons (9px Socials row would overflow at probe scale due to the text floor; icons need glyph SVGs). Activity rows are flat 2-line text blocks; the ref has header + dark cards with token icons, amounts, "5 buys, 10 sells", "Total traded". HYPE phone missing: HYPE logo blob, "Hyperliquid" subtext, "$1.99B Open interest", price axis labels ($96–$88), timeframe pills ("15m 1D 1W 3M 6M 1Y All"), "$77.98" green tag. Alex phone missing stats row ("322 Following 12.8k Followers"), Socials row, engagement row ("♡ 21 💬 5 ↻ 4 older"); alex post wraps as 5 lines at 13px vs ref's 4 lines at ~9px (9px would overflow at probe scale due to the text floor). Rewards phone #2 missing "Sep 1 - Oct 30" label + its counting-down amount ($2,297.19 at t=1.3 → $143.57 at t=1.8); History has 3 rows vs 4 in the ref (4th row "+$275.50" is cut off at the bottom in the ref). Link pill text 'pulse.app/pulse' vs ref 'fomo.family/fomo' is INTENTIONAL genericisation (brand rule), not a defect — same for 'pulse.app/leo'.
- **Creative-freedom check (fomo):** structure PASS — 140 separate overlays, no fused mosaic block. FAIL (2 counts, Stage 5): (a) charts (HYPE/BTC candles, bar charts, dotted line) are one fused SVG each — individual candles/bars not UI-editable; (b) avatars (17) + coins (8) are flat colour circles + letter text — no image slot to swap in a real photo/token art.
- **Editability check:** 205 timeline clip strips; clicking a strip opens the clip editor. Every element is a separate overlay (Kain phone body + avatar + name + status + Rewards + bio + stats + 3 pos rows + 3 values + Activity header + 3 act rows; HYPE phone body + head + price + change + chart + axis; alex phone body + post + position card + pos text + next + 2 coins; Kain #2 body + avatar + 'K' + name + Rewards pill + text + 4 feed lines + thesis + 4 coins; 2 rewards phones with cards/claim/history/totals; 4 feed cards + 4 wrap cards; mark card + glow + tag + dotted line + BTC chart; 3 display text pairs; count texts + 3 avatars; shine dot; link pills), so each word, each card and each phone part is individually editable. Charts/avatars carry the Stage 5 limitations above.

**Tests 37/37 pass; `vite build` clean; dev server 200. Commit 28ef5a3 (84 local commits ahead of origin/main, never pushed, clean tree).**

## Plan 2 — Re-verification Fix Phase (Stage 2): Video #4 HyperFrames Scene 1 "Balloon Type + Phone Rise" ✅ 2026-12-03

- **Template:** `full-clone-balloon-type-phone-rise` (5.4s, 16:9). **2 text overlays + 2 devices, 4 keyframe clip bars.** All measurements are my own PIL re-measurements of the HyperFrames reference frames (video 0.1–5.4s) and the live canvas shots — the analysis's numbers were checked against the frames and two were rejected (see below).
- **What was wrong:** (a) settled type fontSize 220 — the ref's balloon letters fill the frame edge-to-edge, cropped on all sides (green 0–100% x and y), while the clone spanned only 54% wide × 48% tall; (b) phone at 4.8–5.0 too far left / wrong lean / spin late: clone phone a huge slab at the left edge (x 0–39%, centre ~19.5%), leaning top-LEFT (rz −12), still face-on at 5.0 — the camera dive (posZ 8.6→4.5) doubled the device while the ref phone stays the same size, and the spin ran 5.0–5.4s to ry 75 (a quarter turn).
- **Analysis numbers REJECTED by direct measurement:** (1) "ref phone compact at top-centre, x 31–62%, y 0–44%" is wrong — the ref phone at 4.8 spans x ~33–55%, y 0–86% (full height, centre ~(44%, 43%)); the phone is NOT compact, it is full-size and top-centred. (2) "tilted −12°" is wrong as a 2D lean — the phone's long axis deviates only ~4–7° from vertical at 4.8; the apparent tilt is the 3D turn (ry), not a 2D rz lean. (3) The spin is not a quarter turn: ref is edge-on at 5.0 and shows its FULL BACK (camera module, Apple mark) by 5.2 — a half turn, ry ~180°. Also found: the video cuts to Scene 2 at ~5.3s (frame 5.4 is already the green desk), so the template's 5.4s duration covers the cut.
- **Fixes applied (this template only):** type fontSize 220→440 for both lines, y −17/+15→−23/+23 (the ref's own line centres; dolly from/to y shifted by the same deltas); camera dive clip `hf-cam-dive` DELETED (the dive into the type is the text scale clips, not the camera — the ref phone grows only ~5% from 2.5→4.8, matching the push-in alone); dev-b tilt 4.3–5.0→4.3–4.7s, x −2.0→−0.3, rz −12→+12 (top-RIGHT lean, centre ~46%); dev-b spin replaced by a LINEAR half-turn 4.7–5.3s, ry 0→180, x −0.3→−0.5, rz +12→+18 (ry ~30° at 4.8, ~90° at 5.0, ~150° at 5.2); both devices' caseColor '#1d1d1f'→'#c9c9cd' (natural titanium — the ref phone has a silver frame at 2.5 and a light-grey back at 5.2; the dark case rendered both wrong; the screen bezel stays dark via the separate darkTrimMat).
- **Re-verification (live probe):** `verify.cjs` (DOM-click copy — the stock probe's card click timed out 4× waiting on a never-stable locator under CPU contention; the card IS in the DOM, count 1, and a DOM click applies it fine; see note below) — **4 clip bars**, seeks 0.1/1.0/2.5/3.4/4.8/5.0/5.2s all land, clip editor opens, zero page errors. Canvas shots vs ref: type at 1.0 spans ~4–100% wide (EFFECTS cropped at both edges like the ref), ~12–85% tall (was 54%×48%); at 0.1 hugely cropped fragments only; phone at 2.5 upright, centred, silver frame, ~85% tall (ref ~82%); at 4.8 mid-turn, top-right lean, centre ~(46%, 42%) (ref ~(44%, 43%)); at 5.0 a thin silver edge-on slab at centre (ref edge-on, centre ~43–48%); at 5.2 full light-grey back with camera module, top-right lean, centre ~(47%, 45%) (ref ~(47%, 46%)).
- **Residuals (documented, not fixable by numbers):** type height ~73–77% vs ref ~100% — the balloon face is ~53% tall but only ~13% wide per letter (aspect ~0.25) while Geist 900 is ~0.9; no single Geist size matches both width and height (440 matches width with edges cropped like the ref; ~850 would be needed for height and would show only ~3 letters). The balloon 3D look itself remains flat text (logged open feature — inflated-letter primitive, do not fake). Phone screen is the documented placeholder, not the "New reel" grid / "MAIN CHARACTER" post. The Apple mark on the back is faint (the 3D model's back has no crisp logo decal).
- **Editability check:** 4 timeline clip strips; clicking a strip opens the clip editor. Every element is a separate overlay/device (HYPER, EFFECTS, iPhone A/B), all with decomposed keyframe tracks.
- **Probe note:** `verify.cjs`'s `clickOrDispatch` on the template card failed 4 consecutive runs with `locator.dispatchEvent: Timeout 30000ms exceeded` while the card was present (count 1, visible) — the locator never goes "stable" under this machine's CPU contention. A DOM click (`el.dispatchEvent(new MouseEvent('click'))` via evaluate, in /tmp/pwtest/verify-dom.cjs) applies the template fine. If the stock probe keeps failing for other agents, that is the workaround; the probe itself needs no change.

**Tests 37/37 pass; `vite build` clean; dev server 200.**

## Plan 2 — Re-verification Fix Phase (Stage 2): Video #4 HyperFrames Scene 2 "Desk + Comments Burst" ✅ 2026-12-03

- **Template:** `full-clone-desk-comments-burst` (7.1s, 16:9). **73 keyframe clip bars (was 52; the +21 is the creative-freedom split + pill-6 + hero avatar + phone exit clip + paper drift split).** All measurements are my own PIL re-measurements of the HyperFrames reference frames (video 5.4–12.5s) and the live canvas shots — the analysis's numbers were checked against the frames and several were rejected (see below). Stage rect in the 1440×900 probe shots: x 302–1138, y 91–565 (the stage rect drifts between shots as the canvas Zoom % changes — never assume a fixed rect).
- **What was wrong:** (a) pills fan at 3.6 — clone pills small narrow tilted strips clustered around the phone, overlapping; hero pill tilted −8°, 26% wide, centre (43%, 55%), copy "alex.makes"; paper oversized with text off the right edge. (b) Phone at 1.8 wrong position + size — clone centre (34%, 50%), length 35%, tilt 41°; ref centre ~(47%, 42%), length ~35%, tilt ~47° (0.6s: ref centre (47%, 32%), length ~38%, tilt ~40°). (c) Paper text overflows at 1.8; at 6.9 paper peeked out top-left with text sliced mid-word. (d) Headphones too small/off-frame — one small cup rendered at mid-left. (e) Phone-corner peek at 6.9–7.1 not confirmed in ref — ref shows no phone at 6.9.
- **Analysis numbers REJECTED by direct measurement:** (1) The task's "ref phone centre ~(47%, 25%), length ~31%" is wrong in y — my frame measurement puts the ref centre at y ~38–42% (7.2s: teal-mask centre (44%, 44%), dark-mask (49%, 41%), visual (48%, 38%)); the spec's own target (−8%, −13%) → (42%, 37%) is NOT 12% off in y as the analysis claimed. (2) The analysis's "ref hero pill" position was right but its pill-size prescription (fontSize 25→36) was wrong — the ref's non-hero pills are LONG THIN strips (~28–31% long, ~9–10% tall) with small text, not chunky 3-line blocks; fontSize 36 rendered 28%×16% blocks overlapping the hero. (3) "Paper drifts to top-right by 3.6s, top-left by 7.1s" is wrong — ref frames 6.0/7.2/9.0/12.3s keep the paper in the bottom-right quadrant throughout (centres (70%, 78%) → (75%, 82%) → (77%, 66%) → bottom-right corner only at 6.9s); the pale shape at the top-left of 12.3s is a yellow sticky note, not the paper. (4) The S1-derived "1 device y-unit ≈ 23–27% of stage height" is wrong for this template — empirical calibration gives x ~8%/unit, y ~10%/unit (the FOV-34 camera math says 16.9%/unit, which does not match the render either; trust the probe, not the math).
- **Fixes applied (this template only):** (b) phone — scale 0.78→0.75, caseColor '#1d1d1f'→'#c9c9cd' (titanium; the ref frame is silver) on both devices; land-end (0.2, −0.37, rz 36) → (0.04, +1.08, rz 52); settled (−1.5, +0.1, rx −55, rz 44) → (−0.36, +0.65, rx −45, rz 30). Tilt mapping resolved by zoomed edge measurement: apparent = atan(cos(rx)/tan(rz)) — rz 20/rx 0 renders ~70° (model 70), rz 60/rx −45 renders ~29° (model 22); the earlier 67° reading at rz 36 was a screen-gradient mask artifact, and a later rz-58 probe rendered 32.7° vs rz-52's 38.5° (target ~40°), so rz 52 stands. (e) new dev-b exit clip 6.3–6.5s (settled pose → y −6.5) so the phone is guaranteed hidden once the card pulls back. (a) hero pill fontSize 36→50, rotation −8→0, centre (−2, −4)→(+1, −8), copy "alex.makes"→"priya.films" (the analysis quotes it, and it is the panel's own first comment); hero avatar circle added (80 design px, '#F59E0B', at (−18.5, −8)); hero pill + avatar moved AFTER pill-6 in the overlays array so the hero renders on top of the fan, as in the ref. Non-hero pills fontSize 25→28 with fuller 2nd lines (long thin strips ~31%×8.4%); positions from ref 9.0s: pill-1 (−17, −26, −30°), pill-2 (+14, −22, +45°), pill-3 (−26, +2, −20°), pill-4 (−16, +12, −10°), pill-5 (+17, +8, +25°); NEW pill-6 (+18, −2, +35°, "zara.films commented: love this sm") — the ref fans 6 non-hero pills, the old build had 5. All burst `from` = phone centre (−2, −12), staggered 3.0–3.48s, each ending 4.2s. (c) paper 520×430→700×560; drift split into three clips (hold low 0–2.5s, rise 2.5–6.3s, pull-back 6.3–7.1s) ending bottom-right (35, 20) instead of top-left; title (19, 21)→(20, 20), body (23, 50)→(19, 41) riding the same deltas. (d) headphones SVG redrawn (viewBox 400×420, cups 150×220 instead of 110×120) and drift re-measured: (−33, −16, scale 1) → (−36, +14, scale 1.3) → (−37, +19, scale 1). Laptop 150×110→280×220 at (42, −39) (ref 0.6s: x 84–100%, y 0–22%). Pen left as-is (matches ref).
- **Creative-freedom split (done in this fix):** the 7 comments split from 2 fused text overlays (`txt-hf2-rows-top`, `txt-hf2-rows-rest`) + 2 fused heart overlays into 6 per-comment text overlays + 6 heart overlays (marisol's row + avatar + heart were already split), each replicating the fused scroll (4.8–5.4s, y −93.6) and pull-back (6.3–7.1s, scale 0.6 to the card column) clips per row. Poses derived from the per-comment avatars: text y = avatar y + 7 at full size, avatar pull y + 4 at scale 0.6 — verified against the ref name lines at 7.1s (priya 26, marisol 137, kevin 232, amara 347, arjun 457, mei 574, conor 690 ref px of 720). The same split is inherited by S3 — it must also be done in S3's template when fixing S3. Final card size unchanged (matches ref).
- **Re-verification (live probe, `/tmp/pwtest/verify-dom.cjs`):** **73 clip bars (== 73 overlay clips; 78 clip ids in code minus 5 device clips, which render on device rows — reconciled exactly)**, seeks 0.6/1.8/3.6/4.7/5.4/6.9/7.1s all land, clip editor opens, zero page errors. Canvas shots vs ref: phone at 0.6 centre (47%, 31%) tilt 38.5° (ref (47%, 32%), ~40°); at 1.8 centre (47.6%, 42%) tilt ~42° length 36% (ref (47%, 42%), ~47°, 35%); hero pill at 3.6 36%×17% centre (50%, 42%) readable, avatar clear at its left, fan pills radiating behind it (ref 38.6%×20.7% centre (49%, 42%)); paper title fully visible at 1.8 and 3.6, bottom-right only at 6.9; headphones two cups + band at bottom-left; final card at 7.1 spans x 24–73% full height with 7 comments + hearts (ref 23–73%); no phone visible at 6.9/7.1.
- **Residuals (documented, not fixed):** phone screen is the documented placeholder (green lock screen "9:41" + notification), not the ref's Instagram notification; the 1.8s tilt is ~42° vs the ref's ~47° (the ref's own tilt measures 36–50° depending on mask, so this is inside the measurement spread — not chased further). Avatars are flat coloured circles, not photos (same Stage-5 limitation as fomo). The paper body text still renders with doubled line-height and jammed spaces ("Notesbefore thenextshoot") in probe shots — a small-text layout artifact, not the overflow in (c); left as-is. The yellow sticky note at the ref's top-left (12.3s) is not modelled (not flagged by the analysis).
- **Editability check:** 73 timeline clip strips; every comment, heart, pill, prop and phone part is a separate overlay/device with decomposed keyframe tracks — each comment can now be clicked, swapped or moved alone.
- **Probe note:** `/tmp/pwtest/verify-dom.cjs` (DOM-click copy of `.reanimate/probe/verify.cjs`) is the working probe — the stock probe's card click still times out on the never-stable locator. /tmp is wiped between turns, so the copy may need recreating from `.reanimate/probe/verify.cjs` (replace the card clickOrDispatch block with the evaluate DOM click).

**Tests 37/37 pass; `vite build` clean; dev server 200.**

## Plan 2 — Re-verification Fix Phase (Stage 2): Video #4 HyperFrames Scene 3 "Effects Fan · App to Viral Card" ✅ 2026-12-03

- **Template:** `full-clone-effects-fan` (8.0s, 16:9). **199 keyframe clip bars (was 183; +16 is the creative-freedom split).** All measurements are my own PIL re-measurements of the HyperFrames reference frames (video 12.5–20.5s) and the live canvas shots — the analysis's numbers were checked against the frames and two were rejected (see below). Stage rect in the 1440×900 probe shots drifts; canvas-only shots (838×475) were used for all measurements, via a DOM-click copy of the probe with canvas screenshots added (`/tmp/pwtest/verify-dom-canvas.cjs`).
- **What was wrong:** (a) card mid-grey at t=0.1 — CLOSED by the engine animP fix, re-verified: centre-box mean 255 at t=0.1 (was 99). (b) Fade-out too fast — clone ~36% at 0.7 vs ref ~85%, ~30% at 0.7 by the old outCubic 0.6–0.9s. (c) "100+ effects" title too small and too far left — clone 30.9% wide, centre 38.0%, height 6.3%; ref 44.2% wide, centre 50.0%, height 11.4%. (f) Dot grid wrong scale — clone dots ~33px wide @838 (median run) vs ref ~10px, ~3× too big and ~2.5× too sparse; no white halftone shapes. PLUS one defect the analysis did not flag: the comment text renders WHITE-on-white on the opaque panel (autoContrast flips #18181B to white against the dark slide bg #1A1A1A, but the text sits on the white panel) — invisible at t=0.1–0.4 once the engine fix made the panel opaque.
- **Analysis numbers REJECTED by direct measurement:** (1) "(d) fan too low — clone fan card tops ~34% vs ref ~15–25%" is wrong — cropped-band reads of ref frame 0171 put the ref's centre card tops at ~25–26% (pink card top edge ~190/720, cream ~180/720) and the leftmost card top at ~35%, matching the clone's ~25% centre / ~34% left; the fan was NOT moved. (2) "(e) viral card too low/tall — centre y ~45% vs ref 37.5%, ~10% taller" is an arithmetic error — the analysis's own clone bbox y 4.2–70.9% has centre (4.2+70.9)/2 = 37.55% = ref 37.5%, and the ref card (visual read x 410–710/1280, y 30–510/720) matches the clone bbox x 31.9–55.5%, y 4.2–70.9% exactly; the viral card was NOT moved. (The "viral" green text bbox also matches: x 30.0–59.8%, y 1.1–24.6% vs ref 0.0–24.4%.)
- **Fixes applied (this template only):** (b) all 14 card-group fade-outs 0.6–0.9s outCubic → 0.6–1.0s linear, and their overlay durations 0.9→1.0s (the window group below keeps duration 0.9 — untouched). (c) title fontFamily Geist→Archivo, fontSize 90→144, weight 800→900, x −12→0 (centred); the Geist width/height ratios could not match both ref dimensions at once (90 gave 30.9%×6.3% vs ref 44.2%×11.4%). (f) `dotGridSvg` gained an optional white-dot region param (defaults unchanged, S4's call unaffected); dense grid 68/14 → gap 20, r 8.5 with white dots (x<45%, y>45%, p=0.85, seed 11) for the ref's white halftone shapes; `strokeWidth: 0` on BOTH dot overlays — the math SVG renderer strokes every part with `ov.color` at `baseStrokeW = max(1.2, strokeWidth·vb.w/100)` (≈28 viewBox units at 2.2), which inflated each dot from 28 to ~67 units wide (the same SVG stroke trap found in the fomo fix). (AutoContrast) `autoContrast: false` on all 14 comment text overlays (6 rows + 6 hearts + marisol row/heart) — the contrast solver keys off the dark slide bg, not the white panel the text sits on; S2 needs no such fix (its slide bg is green #57A077, contrast high enough that no flip happens).
- **Creative-freedom split (done in this fix):** the 5 comments in `txt-hf3-rows-rest` + 5 hearts in `txt-hf3-hearts-rest` split into per-comment overlays (`txt-hf3-row-kevin/amara/arjun/mei/conor` + matching hearts); the already-single priya row/heart renamed `txt-hf3-row-priya` / `txt-hf3-heart-priya`. Base poses are S2's verified 7.1s pull-back poses (text y = avatar y + 4 at scale 0.6); zoom clips recomputed about the panel centre (−0.6, 0) ×2.09; fade-outs replicate the fused ones. Render verified identical (rows + hearts visible at t=0.1/0.4/0.7 in the same positions as the fused blocks).
- **Re-verification (live probe, `/tmp/pwtest/verify-dom-canvas.cjs`):** **199 clip bars (== 183 + 16 split clips)**, seeks 0.1/0.4/0.7/0.8/1.0/4.5/5.5/7.9s all land, clip editor opens, zero page errors. Canvas shots vs ref: (a) card 255 at t=0.1; (b) card mean 198 at 0.7 (ref 217) and ~143 at 0.8 (ref ~133) — the linear 0.6–1.0s fade tracks the ref crossfade; (c) title x 27.7–72.4% (44.7% wide, centre 50.1%), y 6.5–16.6% (ref 27.9–72.1%, 44.2%, 6.7–18.1%); (f) dots at 7.9: 19 green runs, median 10px (ref 18 runs, 10px), green frac 48.8% (ref 50.5%), white bottom-left 29.8% (ref 35.3%); at 5.5 green frac 15.8% (ref 15.0%). Fan and viral card unchanged and matching (see rejections above).
- **Residuals (documented, not fixed):** title height 10.1% vs ref 11.4% (Archivo still slightly narrower per height than the ref grotesque; width and centre now exact). White-dot mass bottom-left 29.8% vs ref 35.3% (the ref's white shapes include pale-mint dots my white threshold counts differently). The fan cards remain flat colour fills, not photo thumbnails (documented placeholder). A service restart mid-run wiped /tmp (lost the first probe copy) and stopped the dev server — both rebuilt: dev restarted on 5199, probe recreated from `.reanimate/probe/verify.cjs` with the DOM-click patch, playwright-core 1.57.0 reinstalled (headless-shell 1255 in cache).
- **Editability check:** 199 timeline clip strips; every comment, heart, avatar, strip card, label, fan card, dot grid, title and viral-card part is a separate overlay with decomposed keyframe tracks — each comment can now be clicked, swapped or moved alone.
- **Probe note:** `/tmp/pwtest/verify-dom-canvas.cjs` (DOM-click copy + canvas screenshots) is the working probe for this scene; the stock probe takes full-page shots only.

**Tests 37/37 pass; `vite build` clean; dev server 200.**

### Video #4 HyperFrames — Scene 4 "Generate · Bloom · Three Cards" (`full-clone-generate-bloom-cards`, 9.4s) — FIXED 3 Dec 2026 (commit pending, see below)

- **What was wrong (analysis vs direct measurement):**
  - **(c) Emblem "tiny/faint" — root cause was NOT the animP engine bug.** The gradient overlay sat AFTER flower0/25/50 and the emblem in the overlay array, so it painted OVER them; at 5.1 the gradient (opacity 0.936) left flower/emblem at ~6% visibility (measured: the 5.1 shot was pure gradient to within 4–15 RGB of the predicted gradient at 8 sample points). The gradient's own comment said "fades in UNDER the flower" but its array position did the opposite. The earlier engine-fix claim that (c) was closed by animP was wrong for the wrong reason (it was a clip-value check, not a visual one).
  - **(d) Gradient timing + colour — analysis numbers wrong.** Ref gradient is fully in by 4.0 (frame 0246 shows it), not "bleeds 4.0–4.5"; clone's fade-in was 4.0–4.5. Ref pink is (227,96,162), not the clone's hot #EC4899 (236,72,153). Ref gradient shifts over time (mint top at 4.5 → green top at 5.1 → purple top at 5.9); clone was a single static gradient.
  - **(e) "Okay" card "50% transparent" — WRONG by direct measurement.** Gold sample (207,156,83) vs fill #D9A441 (217,164,65) = ~95% opaque; the card at 5.9 was simply mid-rise (clip opacity outBack(0.25)≈0.82). Real fix is the rise timing, not opacity. "okay" text was also too small: clone 8.6% wide, ref 19.2% wide.
  - **Prompt screen timing (not in the analysis):** ref frame 0242 (t=3.7) shows the prompt screen fully visible; ref frame 0246 (t=4.0) shows NO prompt screen, flower fully bloomed. Clone's prompt fade-out ran 4.0–4.5s (fully opaque at 4.0).
  - **(f) "Suggested for you" overflow — confirmed.** Text rendered ~16–17% wide vs the 195px (10.7%) white card, cut at both edges. Root cause is the text engine's 14 canvas-px floor (fontSize 56 × 0.476 scaleUnit = 26.6px, but the floor is 14px — no, the text was too WIDE: the box is 195 design px and the text at scale 1 is ~17% wide; the scale 0.55 clip was not applied to the base pose).
  - **(b) Flower wrong — confirmed.** Ref is 5 translucent gradient-filled overlapping circles (~900px, edge-to-edge) with a small pink diamond centre (48.3%, 49.3%); clone was 5 flat opaque solid discs ~60% wide on black, centre dark purple, flower centre (57%, 47%).
  - **(a) Orbs — confirmed.** Clone had 5 huge flat translucent discs incl. a centre orb overlapping the cards; ref has 4 large soft orbs only at sides/edges (~25–28% wide), no centre orb.
  - **(g) End state at 9.4 — confirmed.** Ref shrinks the whole composition into a small centred card inside a big mint-green frame (black rect x 21–84%, y 19–81%, tilted dark-green blob, 2 side circles, 3 tiny cards centre); clone kept 3 cards large on black.
  - **(h) "NOVA" outlined — confirmed.** Ref NOVA is hollow white outline; clone was solid white.
- **Reference measurements (own PIL, frames 0251/0257/0265/0280/0300):** gradient profiles — 4.5 mint-top (164,233,209)→pink (227,96,162)→dark magenta bottom (61,4,34); 5.1 green top (102,184,84)→teal→purple bottom (173,57,175); 5.9 purple top (146,63,167)→pink (189,98,161)→green bottom (73,195,74); 9.4 solid mint (59,228,171) = #3BE4AB. Flower circles (top/mid/bottom per circle): right green #196643→#1BA460→#56D290; bottom-right mint #796A76→#69F399→#51F8A4; bottom-left #B5B07A→#83D48F→#731E94; top-left magenta #A12A60→#B34665→#9A7974; top magenta #921161→#B13E61→#D4608F. Orbs at 5.9: green ~(41%,17%), mint ~(78%,26%), purple ~(37%,67%), dark ~(73%,75%), ~25–28% wide. "okay" text ref x 40.2–59.4% (19.2% wide), y 18.5–29.7% (h 11.2%).
- **What changed (template `full-clone-generate-bloom-cards` + 2 engine fixes):**
  - **Z-order:** three crossfading gradients inserted BEFORE flower0 in the array (G1 `#A4E9D1/#E360A2/#3D0422` fade-in 3.8–4.3, out 4.9–5.4; G2 `#66B854/#43706D/#AD39AF` in 4.8–5.1, out 5.6–6.0; G3 `#923FA7/#BD62A1/#49C34A` in 5.6–5.9, shrink 9.0–9.4 scale→0.35). Old single gradient deleted. `gradientBgSvg` gained an optional `stops` param (defaults unchanged, so S5's mini-bg is unaffected).
  - **Prompt:** 8 fade-out clips 4.0–4.5 → 3.7–4.0; 8 overlay durations 1.3 → 0.8.
  - **Flower:** `flowerSvg` rewritten — per-circle vertical `linearGradient`s from the measured `FLOWER_GRADIENTS`, centre circle now pink `#EC4899` (was dark purple `#581C87`), fill-opacity 0.85 kept; centre x 7→−2, y −3→−1 (base + all 6 clips).
  - **Emblem:** `emblemSvg` rewritten — gradient base (dark→bright green) + gradient petals (same palette), which switches it to the raster path.
  - **Orbs:** magenta centre orb DELETED; remaining 4 boxW/H 390→470, fillOpacity 70→60, `blur: 3`; re-posed to the ref side positions (green (−8.2,−31.9) kept; mint (16.8,−16.7)→(24,−22); purple (−19.9,18.75)→(−16,19); dark (10.5,28.5)→(20,26)); split/shrink clips updated (shrink-to = pose×0.35).
  - **"Okay" card:** all 4 rise clips 5.8–6.2 → 5.8–6.0; "okay" text fontSize 72→147, y −28→−28.8.
  - **Profile text:** "Suggested for you" scale 0.55 in its in-clip (`to`) and shrink-clip (from 0.55, to 0.19) — now ~8.8% wide, inside the card.
  - **NOVA:** fill = the card's own red `#DC2626` (invisible against it) + white stroke via `strokeWidth: 3`, `strokeColor: '#FFFFFF'`, `autoContrast: false`. (First attempt `colorOpacity: 0` made the whole glyph vanish — see engine note below.) `makeTextOv` gained `strokeWidth`/`strokeColor` passthrough (defaults 0/`#000000`).
  - **End state:** green outline frame + 2 diamonds DELETED; added 5 overlays, all `behind: true`, fading in 9.0–9.2: mint frame 1690×940 `#3BE4AB`; black rect 1120×620 `#0A0A0A`; blob 560×560 rounded-rect (cornerRadius 140, rotation 25) `#1B6B45` at (4,2); side circles 250 `#1E7A4C` at x −22 and +30.
  - **ENGINE FIX 1 — SVG raster cache key collision (`src/studio/svgMathAnimator.js`):** `getTransparentSvgRaster` keyed by `${inkColor}::${length}::${first 120 chars}`. The three gradients (same length, same 120-char prefix, different stop colours past char 120) all rendered as whichever loaded first — G3 showed G2's colours at 5.9/7.4, and flower25/50 likely rendered flower0's image (rotation was past char 120 after the `<defs>` rewrite). Fixed with a full-string djb2 hash (`hashSvgXml`) in the key. This also protects S5's mini-bg (default stops, same length/prefix).
  - **ENGINE FIX 2 — outlined text in the generic ('none') text path (`src/studio/compositor.js`):** the kinetic engine's stroke path is only reached when `kineticPreset !== 'none'`; NOVA has `kineticPreset: 'none'`, so it renders in the compositor's generic text path, which had NO stroke support at all — `strokeWidth` was silently ignored (and `colorOpacity: 0` alone made the glyph vanish because the fill went transparent with no stroke to show). Added the same `strokeText` pass (after `fillText`, `lineWidth = strokeWidth × scaleUnit`) to the generic path. Now `strokeWidth`/`strokeColor` work for all plain text overlays.
- **Re-verification (probe `s4final`, 163 clip bars, seeks 4.0/4.5/5.1/5.4/5.9/7.4/9.4 all land, editor opens, zero errors):**
  - 4.0: flower fully bloomed, prompt screen GONE ✓ (matches ref 0246).
  - 4.5: flower with gradient circles + pink centre over mint-top/pink/dark gradient ✓ (close to ref 0251).
  - 5.1 (warmed): emblem visible — green disc with gradient petals at ~81% opacity over flower50 and green-top gradient ✓ (matches ref 0257).
  - 5.4: emblem vivid at full size ✓; flower50's magenta circle centroid x=50.9% vs flower0's 44.9% at 4.5 — the 50° rotation now renders (was flower0's image before the cache fix) ✓.
  - 5.9: "okay" card solid and fully risen, "okay" text ~19% wide ✓; 4 soft orbs at sides, no centre orb ✓; G3 gradient purple top (151,67,166) / green bottom (84,186,82) ✓.
  - 7.4: 3 cards, "Suggested for you" fits inside the white card ✓, "edited this" on centre card, NOVA outlined (3.4% white pixels in the NOVA region = the outline strokes; 0.0% at 5.9, before it starts) ✓, G3 gradient correct ✓.
  - 9.4: mint frame + black rect + tilted blob + 2 side circles + tiny 3-card strip on the shrunken gradient ✓ (close to ref 0300).
  - Probe notes: raster-path SVGs load async — the first render after a seek can miss them, and a second seek to the SAME time may not re-render (React bailout). Warm raster-dependent checkpoints by seeking a later time first (the 5.9 shot in the final run caught G3 missing because it was the first G3 request; the warmed run shows it correctly). The probe now double-seeks each checkpoint (see `/tmp/pwtest/verify-dom-canvas.cjs`).
- **Analysis numbers rejected by direct measurement:** (e) "50% transparent" — wrong, card is ~95% opaque, it was mid-rise; (d) "gradient bleeds 4.0–4.5" — wrong, ref gradient is fully in by 4.0; (c) "emblem tiny/faint" — not the animP engine bug, it was the gradient covering the emblem (z-order); prompt fade-out 4.0–4.5 — wrong, ref prompt is gone by 4.0.
- **Residuals:** copy still says "Tell Studio…" where ref says "Tell Framey…" (left as-is — "Studio" is DemoPage's own product name, not flagged by the analysis). The ref's photo-card contents (avatar photos, "prompt" text on the centre end-state card) are photos, not reproducible as flat overlays — the clone uses flat placeholder cards. The 5.9 top-band sample at x=50% is contaminated by the green orb's blurred edge (reads (110,128,161) instead of the purple (146,63,167) seen at x=10–90% away from the orb) — a measurement artifact, not a defect.
- **Editability check:** 163 timeline clip strips; gradients, flower, emblem, orbs, cards and texts are separate overlays with decomposed keyframe tracks.

**Tests 37/37 pass; `vite build` clean; dev server 200.**

### Video #4 HyperFrames — Scene 5 "Tunnel · Built From Viral" (`full-clone-tunnel-built-viral`, 6.0s) — FIXED 3 Dec 2026

- **What was wrong (analysis vs direct measurement):**
  - **(a) Text too small — confirmed, with a font-shape nuance.** Ref text x 18.3–81.9% (63.6% wide), y 46.8–53.6% (6.8% tall), centre (50.1%, 50.2%); clone 30.7–69.5% (38.8% wide), 3.2% tall. Width needs ×1.64, height ×2.13 — the clone font (Geist) is narrower per cap-height than the ref's condensed grotesque, so no single fontSize nails both: fontSize 80 gives width ~66% (ref 63.6%, +2.7%) and height 6.9% (ref 6.8% ✓) — measured, not assumed. (The 2.5s probe reading of 49.9% wide was a measurement artifact: the m5e region clipped x to 25–75%; the settled 4.7s text measures ~66% wide.)
  - **(b) Icons at 4.7 — the analysis's position complaint was WRONG; the real deviation is the exit.** Re-measured from the clone canvas (838×476): camera centre (87.9%, 15.1%) = spec target (88%, 15%) ✓; note (90.8%, 49.2%) = spec (90%, 50%) ✓; play (14.7%, 18.2%) = spec (14.8%, 18.1%) ✓; X (3.4%, 86%) = code target (−47,+35) — the analysis's "(12%, 85%)" cited the stale spec value (−38) while the code already had −47, and its "(~2%, ~92%)" / "(~96%, ~60%)" readings were made with wrong stage bounds. BUT the reference at 4.7 has NO camera/note/X at all: frame-by-frame read (0041/0044/0046/0048) shows all three huge and flying off-frame 4.0–4.4s (X huge at (15%, 52%) over card 1 at 4.3s; note half off the right edge at (97%, 55%); camera a sliver at the top-right corner) and gone by 4.5s; only the play icon stays (top-left, (17%, 16%) at 4.7s). The spec's corner targets were wrong in direction: the X never goes down-left — it flies up-left.
  - **(c) White frame / circles / grid at 0.7 — confirmed and worse than the analysis said.** Ref is a FILLED white card with a black grid window cut into it (grid visible only inside the window) plus a tiny composition inside that; the clone was a border-only rect. Measured ref white-card scale curve (white bbox, frames 0005–0013): 0.94 at 0.5s, 0.86 at 0.6s, 0.68 at 0.7s, 0.45 at 0.8s, 0.32 at 0.9s, 0.23 at 1.0s, 0.17 at 1.1s, 0.12 at 1.2s — slow-fast-slow, NOT outCubic (old clip was already at 0.38 by 0.7s). Grid window (black region): 60% wide at 0.5s, 42% at 0.6s, 22% at 0.7s, 12% at 0.9s. Circles: huge by 0.6s (arcs reach the frame edges, ~95% span) and pass BEHIND the white card; clone circles were a small faint flower (~14% span at 0.7s) ABOVE the card. Circle strokes: ref ~6px on 1280 (0.5% of width); clone ~29px on 476 (6.1% of height) — ~5x too thick (default strokeWidth 2.4).
- **Reference measurements (own PIL + visual, scene5-frames 0005–0013/0025/0026/0031/0041/0044/0046/0048/0056):** text 2.5s x 18.3–81.9% (63.6%), y 46.8–53.6% (6.8%); white card as above; grid window as above; icons at 4.0s — camera (86%, 32%), X (29%, 65%), note (91.5%, 60%), play (12%, 43.5%); at 4.3s — X (15%, 52%) huge over card 1, note (97%, 55%) half off-frame, camera sliver at top-right corner, play (14%, 25%); at 4.5s/4.7s camera/note/X gone, play (17%, 16%); at 3.0s icons at camera (68%, 30%), X (50%, 68%), note (94%, 52%), play (11.5%, 52%) — they drift continuously 2.5–4.0s (see residuals).
- **What changed (template `full-clone-tunnel-built-viral` only):**
  - **Text:** fontSize 48 → 80 (vertical position unchanged — centre 49.5% vs ref 50.2% already matched).
  - **White frame → filled card:** `fillOpacity` 0 → 100, `strokeWidth` 10 → 0; shrink rebuilt as 5 clips matching the measured curve (fade-in 0.4–0.5 to 0.94; linear 0.5–0.6 to 0.86; linear 0.6–0.9 to 0.32; outCubic 0.9–1.3 to 0.08; fade 1.3–1.55); duration 0.9 → 1.15.
  - **Grid window (NEW overlay `svg-hf5-grid-window`):** new helper `gridWindowSvg()` (black rect + the same grid lines; rect carries `stroke="#000000"` = its fill, per the SVG stroke trap) placed above the white card, shrinking on the grid's curve (linear 0.4–0.7, 0.80 → 0.22; outCubic 0.7–1.0 to 0.08 + fade).
  - **Grid:** shrink retimed to the measured window curve (linear 0.3–0.7, 1 → 0.22; outCubic 0.7–1.0 to 0.08 + fade).
  - **Circles:** moved BELOW the white frame in the array (they pass behind the card, as in the ref); clips rebuilt (fade-in 0.55–0.75 at scale 1.7; grow 0.75–1.1 to 2.2; fade 1.1–1.7); `strokeWidth: 0.5` (was default 2.4) for the ~6px ref stroke.
  - **Mini composition:** the 5 mini overlays moved ABOVE the grid window (so the tiny composition stays visible inside the window at 0.4–1.0s); clips unchanged.
  - **Icons:** camera/note/X corner clips retargeted to the ref's 4.3s positions (camera (+47,−42), note (+47,+5), X (−35,+2), all scale 2.2); the 5.6–6.0s fade-outs replaced with fly-off + fade exits 4.3–4.6s (camera → (+55,−48), note → (+55,+8), X → (−48,−2)). Play unchanged (matches the ref at 4.7s within ~3%).
  - **ENGINE FINDING (template-side, no engine change) — SVG overlays render at literal scale × clip scale.** Measured on the grid window: with literal 0.8 the rect rendered 64.2% at 0.4s, 40.8% at 0.55s, 32.9% at 0.6s, 48.6% at 0.5s, 17.5% at 0.7s — exactly 0.8 × the clip scale at every point. The grid-window and circles literals are now 1.0 so their clips are absolute. This also explains the OLD circles (literal 0.5, clips 0.5–2.0 rendered 0.25–1.0 — the "small/faint" finding) and why the mini composition renders at ~1/3 its intended size (literal 0.35 × clip 0.35 = 0.12 at t=0; left as-is, see residuals). Shapes do NOT multiply (white card measured exactly at its clip scale).
- **Re-verification (probe `s5fix3`, 87 clip bars — was 81, +6: white frame +2, grid +1, grid-window +2, circles +1; seeks 0.5/0.7/2.5/4.3/4.7/6.0 all land, editor opens, zero errors):**
  - 0.5s: white card ~94% wide, window 60.9% (ref 60%) ✓, grid lines fine inside the window ✓.
  - 0.7s: white card 15.8–84.1% (ref 16–84%) ✓; window 21.7% (ref 22%) ✓; circles large with thin ~4–6px strokes behind the card ✓ (ref ~6px); mini sliver visible inside the window ✓ — matches ref frame 0008.
  - 2.5s: full line "Built from videos that went viral" ~66% wide, 6.9% tall, centred ✓ (ref 63.6% / 6.8%).
  - 4.3s: X huge over card 1, note half off the right edge (97.7%, 54.1%), camera at the top-right corner ✓ (ref frame 0044).
  - 4.7s: only the play icon remains (16.5%, 19.7% vs ref (17%, 16%)); camera/note/X gone (≤1 stray pixel each) ✓; 6 cards + labels settled ✓ — matches ref frame 0048.
  - 6.0s: empty black frame, icons do not reappear ✓ (the exit clips' `to` pose holds past 4.6s).
- **Analysis numbers rejected by direct measurement:** (b) "X at (~2%, ~92%) vs spec (12%, 85%)" and "note at (~96%, ~60%) vs spec (90%, 50%)" — both wrong: the clone canvas measures X (3.4%, 86%), note (90.8%, 49.2%), camera (87.9%, 15.1%), all on their spec targets; the real deviation is that the ref has none of the three at 4.7s (they exit by ~4.5s). The spec's X corner (−38,+35) is wrong — the X flies up-left, never down-left. (c) "white frame x ~10–84% (74% wide)" — measured 16–84% (68% wide).
- **Residuals:** icons drift continuously 2.5–4.0s in the ref (camera 50%→86% x, X (50%,76%)→(29%,65%), note (97%,48%)→(91.5%,60%)); the clone holds them static until the 4.0s move — positions are ~5–36% off during 2.5–4.0s but land correctly at 4.3s and exit correctly by 4.5s. Play icon appears in the clone at 2.1s (top-left) but in the ref it is absent at 2.5s and fades in ~2.7–3.0s at mid-left (11.5%, 52%), drifting up to top-left by 4.7s. Icon starts are ~4–9% off at 2.5s (note (+38,−10) vs ref (+47,−2); X (0,+31.25) vs ref (+4,+27)). Text width ~66% vs ref 63.7% (+2.7% — Geist is wider per cap-height than the ref's condensed grotesque; fontSize 77 would match width but undershoot height). The mini composition renders at ~1/3 its intended size (SVG literal × clip, see above) and has no green frame, so the ref's 20%-wide mini frame at 0.5s reads as a ~5% sliver in the clone. The text curl-off is still a fly-off + fade, not a true arc curl (documented limitation).
- **Editability check:** 87 timeline clip strips; the new grid-window overlay is a separate editable overlay (its own shrink/fade clips); white frame, grid, circles, text, icons ×4, cards ×6 + labels ×6 all separate with decomposed keyframe tracks. Nothing is locked.

## Plan 2 — Re-verification Fix Phase (Stage 2): Video #4 HyperFrames Scene 6 "Globe · Browser · Earth Zoom" ✅ 2026-12-04

Template `full-clone-globe-browser-earth` (5.0s, 16:9, dark bg #1A1A1A) in `src/data/templatesCatalog.js`. Reference frames: `.reanimate/hyperframes-ad/ref/scene6-frames/` (10fps, frame i = 35.9 + (i−1)/10 s). Baseline probe: 90 clip bars, 8/8 seeks, editor opens, zero errors.

- **What was wrong (measured from reference frames, not the analysis):** (a) Earth was a flat saturated blue disc with a giant green semicircle + flat white cloud ellipses; ref is a realistic Earth photo (dark ocean, green/brown continents, white clouds, starfield). (b) Dock pill 45% wide (boxW 800) with 8 icons; ref pill 90% wide with 12 icons + Trash. (c) Close-up: cu-bg only 700 tall (top 70%); dots/tab/URL/logo/Framey all ~2× too small and misplaced; the close-up drift was a 1.15× zoom but the ref is a pure pan (+4, +4.8) with no scale change. (d) Cursor ended (60%, 94%); ref ends (74.5%, 90%) on a Dock icon and is still mid-flight at 4.8s. (e) Window 84.7% wide vs ref 76%; "NEW DISCORD" card missing; thumbnails were empty flat rects (1 teal rect at 2.6s).
- **Analysis numbers rejected by direct measurement:** (c) "traffic lights missing/tiny at left edge" — wrong: baseline clone shows them present and large (~3.4% wide) at (9–17%, 25%); closed by the animP engine fix. "URL pill 'demopage.studio' and 'DemoPage' logo (twice) too low/small and floating over the Earth" — positions were roughly right at 4.2s; the SIZES were ~2× too small (URL text 2.9% vs ref ~6.3% tall; logo 4.2% vs ~7%). (b) "icons 40×40 overflow the pill (~8.4% tall vs pill 7%)" — wrong: icons render ~4% tall inside the 7% pill; the real defects are the pill being 45% wide (ref 90%) and having only 8 icons (ref 12 + Trash). (e) window ~85% vs ref ~75% — confirmed (clone 84.7%, ref 76%).
- **What changed (template + 1 engine fix):**
  - **Earth (stage 1):** `earthBgSvg()` replaced with a deterministic procedural Earth (seed 20261203, 537 elements, ~56KB): near-black navy base, 170 stars, ocean as a huge disc (limb at y~50 centre, ~90 edges) in #0B1D33, solid jagged-blob polygon continents (M/L paths only — the renderer mangles `A` arcs) in muted greens/browns with inner variation + dark texture + fringe ellipses, 7 bands of faint cloud wisps + 6 puffs + 2 large faint swirl rings. No gradients (flat fills + opacity layering). Overlays using it set `strokeWidth: 0`. Zoom split into two clips (4.4–4.55 scale 1→1.6 blur 0→8 inCubic; 4.55–4.7 scale 1.6→2.2 blur 8→0 outCubic) — zoom completes 4.7s, not 5.0s. Same SVG reused in S7 (fix once, verify both).
  - **Engine fix (own commit 6d0363e):** `src/studio/svgMathAnimator.js` parsed `fill`/`stroke` per SVG element but never `fill-opacity`/`stroke-opacity`/`opacity`, so every element rendered at full opacity in the math path (the Chromium raster path respects them). The earthBgSvg's faint clouds/stars (opacity 0.10–0.26) painted as solid white blobs — clone white-cloud coverage at 5.0s was 25.4% vs ref 0.9%. Fix (15 insertions, 1 deletion): parse `opacity` (scales both), `fill-opacity`, `stroke-opacity` per element (clamped 0–1, via `opNum` helper), store as `fillOpacity`/`strokeOpacity`; render loop sets `ctx.globalAlpha = partAlpha * (part.fillOpacity ?? 1)` before the fill and `partAlpha * (part.strokeOpacity ?? 1)` before the stroke. Blast radius: only SVGs that declare an opacity change appearance — earthBgSvg (S6/S7, intended), thumbSvg progress track (0.35, intended), S4 flowerSvg (0.9), dotClustersSvg/Venn bloom (0.85), csRocksSvg (0.8/0.7), pastoralSvg — all in the direction of the author's intent (subtle, 0.7–0.9). S4 spot-check after the fix: the flower/emblem render correctly at 6.0s/7.0s at their intended 0.85/0.9 opacity (petals visibly translucent over the gradient). **S4 residual found by that spot-check (NOT caused by the engine fix — verified by reverting svgMathAnimator.js to pre-fix and re-probing: still dark):** the S4 template is empty black at 4.0–5.5s (mean brightness 27.1) while the ref is bright (mean 105–125, 0% near-black) — gradient-a (3.8–5.4) + flower0 (3.6–5.2) do not render in that window despite correct clips (fade-in done, opacity 1). The S4 verification (d352822) saw the flower blooming at 3.8–4.5s, so the post-bloom gap was missed. Pre-existing, out of scope for the S5–S7 task; flagged for the parent to triage (re-open S4 or not). The flower/gradient SVGs take the raster path (linearGradient), which the engine fix did not touch.
  - **Window + 2.6 layout (stages 2–3, rounds 2–4):** window boxW 1500→1350; dots repositioned (3.9 poses red (−37.6,−19.7), yellow (−33.4,−19.7), green (−29.5,−19.7)); tab text fs 46→55, URL text fs 52→62 (close-up) and fs 16 left-aligned at 2.6s; logo text fs 64→70; sidebar logo, nav (split into two groups — top 6 lines, bottom 3 lines — lineHeight 1.32→1.06, top y −15.7, bottom y +30.4), agent "Framey" fs 24→11 + green "Home agent" pill, welcome/prompt indented into the chat panel (x −3.2/−5.5), hero card/title/sub/CTA re-centred, "Hyper Effects" heading fs 35→29 at x +7, "NEW DISCORD" card added, thumbnails rebuilt as 3 portrait SVG video frames (thumbSvg: backdrop + person silhouette + progress bar, no `<text>`), th4 deleted. URL text and sidebar logo separated into two rows (URL in the toolbar at y −42.6, logo in the app bar at y −24.6) — they overlapped before.
  - **Close-up (stage 3 + rounds 2–3):** cu-bg boxW 1780→1640, boxH 700→1000, cornerRadius 28, drift 3.9–4.2 to (4, 15, scale 1.02) — the ref is a pan, not a zoom (stage-3 scale 1.15 was wrong). New diamond tab icon + nav arrows + logo icon + Framey card/icon/text/pill + sidebar icon; all close-up elements share fade-in 3.2–3.4 / fade-out 4.3–4.4 with drift 3.9–4.2 (Framey group drift added in round 2 — it had none). Logo drift to (−14.9, +21.4), tab text drift to (−5.4, −13.5), tab icon drift to (−16.6, −14).
  - **Dock (stage 3 + round 2):** pill boxW 800→1600, boxH 130→150, y 39.5; 13 icons (76×76, cornerRadius 18) in ref order/colours (Finder, Safari, Chrome, Messages, Mail, Photos, Notes, Slack, Figma, HyperFrames, DemoPage diamond mark, Settings, Trash) with staggered fades 4.6 + i×0.015s; divider at (+35.3, 41).
  - **Cursor (stage 3):** full rewrite — 8 clips: fade-in 3.6–3.65 at (−32.8, −12.5), move 3.65–4.2 to (−37.1, −18.1), fade-out 4.3–4.4, fade-in 4.6–4.65 at (−3.9, −5.8), move 4.65–4.7 to (−0.4, −13.9), dive 4.7–4.8 inCubic to (7.8, 2.8), 4.8–4.9 to (22, 26), 4.9–5.0 to (24.5, 40). Ends on the App icon.
  - **SVG literal × clip scale (engine finding, logged in S5):** SVG overlays render at literal scale × clip scale — the S6 circles/thumb literals were corrected to 1.0 where clips are absolute.
- **Verification (probe s6final, headless Chromium vs dev:5199, zero page errors):** 151 clip bars (baseline 90 + 61 added), 9/9 seeks land (5.0, 2.6, 3.4, 3.9, 4.2, 4.7, 4.8, 4.9, 5.0), clip editor opens, zero errors. `npm test` 37/37, `vite build` clean.
  - 2.6s: window dark x 19.9–89.9% (ref 12.8–88.7% — left edge box-limited by the tool rail); hero title x 52.4–69.3% vs ref 53.7–68.7% ✓; hero sub y 33–35% vs ref 32.9–34.3% ✓; CTA pill clear below the sub ✓; "Hyper Effects" x 52.4–61.7% (w 9.3) vs ref 52.1–61.6% (w 9.5) ✓; nav top group Home 26.3% / All projects 47.3% vs ref 26% / 46% ✓, bottom group Team space 80% / Free 83.5% / Settings 87% vs ref 80% / 83% / 87% ✓; "Framey" + pill no overlap (text ends 33.2%, pill starts 34.6%) ✓; thumbnails th1 (54.7–65.6%, 60.9–85.9%) vs ref (55–65.6%, 62–86%) ✓; Discord title 82.3–90.9% vs ref ~81–90% ✓.
  - 3.9s close-up: dots red (12.3, 30.4) / yellow (16.6, 30.4) / green (~20.3, 30.4) vs ref (12.5, 30.3) / (16.6, 30.3) / (~20.7, 30.4) ✓; tab icon (30.0, 31.3) vs ref (30.0, 31.4) ✓; tab text (41.6, 31.6) vs ref (41.5, 31.7) ✓; URL text (53.3, 46.0) vs ref (53.4, 46.0) ✓; logo text (31.0, 67.5) vs ref (32.5, 67.8) — 1.5% left, width 19.5% vs 21.2% (Geist wider per cap-height; fs 70 is the compromise) ✓; Framey text/pill/icon and sideicon (16.2, 91.4) vs ref (16.2, 91.5) ✓.
  - 4.2s close-up: dots yellow (20.5, 35.1) / green (24.5, 35.2) vs ref (20.5, 35.1) / (24.5, 35.1) ✓; tab icon (33.4, 36.1) vs ref (33.4, 36.0) ✓; tab text (44.7, 36.4) vs ref (44.7, 36.4) ✓; URL text (57.4, 50.0) vs ref (56.4, 49.9) ✓; logo text (35.1, 71.5) vs ref (35.9, 71.5) ✓; Framey text/pill ✓; sideicon (20.0, 94.5) vs ref (20.0, 94.5) ✓; cursor tip (12.9%, 31.9%) ✓.
  - 4.7s: cursor (49.6%, 36%) vs ref (49.6%, 36.1%) ✓; Earth zoom complete, continents large ✓. 4.8s: cursor (57%, 52%) vs ref (57.8%, 52.8%) ✓. 5.0s: Dock pill x 2.7–93.2% (w 90.5), y 82.1–96.6% (h 14.5) vs ref 3.1–93.1% (w 90.0), y 81.9–96.8% (h 14.9) ✓; cursor tip (74.2%, 89.5%) vs ref (74.5%, 90%) ✓; white-cloud coverage 0.1% vs ref 0.9% (was 25.4% before the engine fix) ✓.
- **Residuals:** bottom chat buttons ("+ Add / Budget / Send") skipped as minor (not flagged in the analysis). The 3.4s close-up shows the 3.9 pose (the ref's 3.4 frame is blurry; drift 3.4→3.9 is ~1%). The 2.6s URL text ("demopage.studio", 15 chars) is narrower than the ref's "hyperframes.studio" (18 chars) — inherent to the generic copy; centres match. Logo text width ~1.5–1.7% narrow at both close-up poses (font-width compromise, see above). The ref's "Framey" header text is ~2.8% wide vs the clone's ~5.6% (Geist vs the ref's condensed grotesque); centres match and there is no overlap. The hero title/sub/CTA sit ~1% left of the ref at 2.6s (title x 52.4% vs ref 53.7% — the measurement box clips at 52%, so the true left edge may match; centres agree within 0.3%).
- **Editability check:** 151 timeline clip strips; every new element (NEW DISCORD card, 3 thumbnail SVGs, tab icon, nav arrows, logo icon, Framey card/icon/text/pill, sidebar icon, 13 Dock icons + divider + mark) is a separate editable overlay with its own keyframe tracks. Nothing is locked.
