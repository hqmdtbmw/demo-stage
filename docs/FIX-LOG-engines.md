# Fix Log — Cross-cutting engines (undo/throttle, vault URIs, keyframe evaluation, compositor bounds, kinetic fallbacks)

Group owner: engines subagent. Audit items from `AUDIT-2026-12-03.md` §7, §4.2, §3.1,
§2.3, §5.9/§5.13, §3.6. Do NOT edit `PLAN-1-FIX-LOG.md` (another agent owns it).
No commit, no push (per orders). `npm test` 31/31 before and after.

## Files changed (only these six)

- `src/App.jsx` — undo coalescing (§7)
- `src/studio/storageEngine.js` — vault:// sync resolution (§7)
- `src/studio/easing.js` — pre-clip pose + overlap rule (§4.2, §3.1)
- `src/studio/compositor.js` — retained overlay bounds (§2.3)
- `src/studio/kineticTextEngine.js` — unknown preset fallback (§5.13)
- `src/studio/mediaClock.js` — single drift threshold (§3.6)

## Method

Every fix verified A/B: node checks (`/tmp/pwtest-engines/check-engines.mjs`,
16 checks; `check-storage.mjs`, 3 checks) plus a live headless-Chromium probe
(`/tmp/pwtest-engines/probe.cjs`, 22 checks) against vite dev :5199, running the
same probe against the original code and the fixed code. Probe dir is my own
(`/tmp/pwtest-engines/`, not `/tmp/pwtest/`); copies also in
`~/workspace/.engines-probe-backup/` (see "Incidents" — /tmp was wiped mid-task).

WARNING on stash A/B in this shared clone: my `git stash push -m engines-before`
was popped by ANOTHER agent (the shared stash stack — their `timeline-before-ab`
stash is the only one left; my stash is gone). A "before2" probe run silently ran
against restored fixed code and passed everything — invalid as a before-run.
The valid before-run below (`before3`) used `git checkout HEAD -- <my 6 files>`
with my fixes backed up to /tmp first, then restored from backup. Do not use
`git stash` for A/B while other agents share this clone.

## 1. Undo coalescing — `src/App.jsx` (§7, §3.5)

**Problem:** every `onUpdateProject` pushed a `cloneDeep` of the whole project
onto the 40-entry undo stack and cleared redo. One timeline/stage drag = one
entry per pointermove, so a drag ate the whole history; undo after a drag
stepped back one pointermove at a time.

**Fix:** gesture-aware coalescing in `handleUpdateActiveProject`. A new undo
entry (holding the pre-gesture state) is pushed only when an update opens a
new gesture; later updates in the same gesture share it. The gesture is
tracked by the pointer session, not just a clock: window-level capture
listeners record pointerdown (opens a new session, closes any open gesture)
and pointerup/cancel (pointer released; the open gesture is closed by the
NEXT pointerdown, so a trailing commit fired from a pointerup handler still
coalesces). Pointer-up bursts (keyboard nudges, programmatic updates)
coalesce only within a 500ms window; a 60s staleness cap bounds the damage
if a pointerup is ever missed. Undo/redo/project-switch close any open
gesture. Callers can force a fresh entry with `{ newUndoEntry: true }` as the
2nd argument (no caller passes it yet — see Open items).

**Why not a pure 500ms window (first attempt, measured, rejected):** the first
implementation used only the 500ms window. Diagnostic (`diag-undo.cjs`): a
12-move stage drag took 120s under headless swiftshader — ~10s per pointermove
(full-project clone + full re-render + software WebGL per move) — so
consecutive updates were ~10s apart and the window never engaged: **11 undos**
to revert one drag (x 0.91 → 0.83 → … → 0). The pointer session is the signal
that survives that; the window alone cannot distinguish "still dragging" from
"new action" when one update costs 10s.

**Evidence (live probe B1, device x):**
- BEFORE (original code): drag 0 → 0.91; ONE undo → 0.83 (one pointermove
  step back); 11 undos to reach 0.
- AFTER: drag 0 → 0.91; ONE undo → 0.00; redo → 0.91.
- Regression B2 (discrete edit): orientation flip `screen-4-3` → `ig-reel`;
  ONE undo reverts it, redo re-applies it. Discrete actions keep their own
  entries.

**Residual trade-off:** a discrete keyboard-driven action fired within 500ms
of a drag ending can coalesce into the drag's entry (pointer-up 500ms
fallback), and a keyboard-Enter "click" on a focused button has no pointer
session. Both are the same trade-off the 500ms window itself carries; the
`{ newUndoEntry: true }` escape hatch exists for callers that need a
guarantee (see Open items).

## 2. Vault URIs in production — `src/studio/storageEngine.js` (§7)

**Problem:** `getResolvedVaultUrlSync` returned null for `vault://` URIs
outside dev.

**Fix — mechanism picked: IndexedDB blob URL, NOT `/api/media`.** Read the
code first: `/api/media` is Vite dev/preview middleware only
(`vite.config.js` `configureServer`/`configurePreviewServer`); the shipped
build is static Vercel, whose `vercel.json` rewrites every path to
`index.html` — so an `/api/media/<id>` URL in production would hand callers
an HTML page, not media. The async `resolveVaultUrl` (IndexedDB first) is
the mechanism that works in a shipped build. A sync function cannot mint a
blob URL for an uncached URI (IndexedDB is async-only), so the fix is:
(1) return the cached blob URL when one exists — the normal case after
startup `hydrateProjectMediaVault`, which resolves every vault:// URI the
project knows about; (2) on a cache miss, kick off `resolveVaultUrl(uri)`
fire-and-forget so the blob URL is cached for the next call/render
(frame-loop callers re-call every frame; React callers pick it up on the
next render); (3) keep the `/api/media` URL only in dev, where the middleware
actually serves it; never return it outside dev.

**Evidence:**
- Node, prod-like env (`import.meta.env` undefined → `HAS_LOCAL_DISK_API`
  false) with a fake IndexedDB holding one blob: BEFORE — second sync call
  after the async read still `null`; AFTER — first call `null` (cold cache,
  transient by design), second call `blob:nodedata:…`. Sync fn never returns
  an `/api/media` URL outside dev.
- Live dev probe: `saveMediaToVault` (real Blob) → sync returns a `blob:`
  URL immediately; unknown URI → `/api/media/<id>` fallback preserved.
  Vault media still loads in dev (regression guard).

**Limitation:** the first sync call for a cold-cache URI in a static build
still returns null until the first async read lands (~one tick). One-shot
React `<img>`/`<video>` callers rely on startup hydration for their URIs.
Also: the kick-off means a genuinely missing vault URI now triggers one
`/api/media/<id>` GET that 404s in dev (one console 404, honest missing-
asset behaviour — the async path already did this for hydrated URIs).

## 3. Pre-clip pose — `src/studio/easing.js` `evaluateAnimationTrack` (§4.2)

**Problem:** `time <= sorted[0].startTime` returned
`{...basePose, ...sorted[0].from}` — the clip's `from` pose leaked backwards,
so editing the base/static pose visibly did nothing before the first clip.

**Fix:** before the first clip starts (`time < first.startTime`) return the
basePose unchanged. Strict `<`, so the exact start instant still belongs to
the clip: at `startTime` playback starts from the clip's `from` pose (the
clip itself is unaffected — only the pre-clip region changes).

**Evidence (node + live module):** base `{posZ:10, rotY:5}`, clip
`[1,2] from {posZ:6} to {posZ:3}`. BEFORE — t=0.5 → `posZ:6`; AFTER —
t=0.5 → `posZ:10, rotY:5`; t=1 → `posZ:6`; t=1.5 → `4.5`; t=3 → `3`.

## 4. Overlap rule — `src/studio/easing.js` `evaluateAnimationTrack` (§3.1)

**Problem:** playback returned the first containing clip, so an overlapped
clip was silently ignored at play time.

**Fix:** if two clips cover time `t`, the LATER-starting clip wins (it is the
one most recently placed). Implemented as a pre-pass over containing clips,
picking the last in startTime order (ties → later entry in the track); the
existing gap/hold logic is untouched. Rule documented in a code comment.
Timeline collision prevention should stop overlaps occurring — this makes
playback deterministic and honest when they do.

**Evidence:** clips A `[1,3] x:0→10`, B `[2,4] x:100→200`. BEFORE — t=2.5 →
`x:7.5` (A wins); AFTER — t=2.5 → `x:125` (B wins); t=1.5 → `x:2.5` (A alone,
unchanged).

## 5. Compositor bounds — `src/studio/compositor.js` (§2.3)

**Problem:** `drawOverlayItem` returns null outside `[start, end]` unless the
overlay is selected and paused, so `overlayBounds` vanished and layers became
unclickable outside their time range; `renderTransitionedFrame` returned an
empty Map mid-transition.

**Fix (retention, not re-drawing):** module-level `lastKnownOverlayBounds`
Map, exported via `getLastKnownOverlayBounds()` (returns a copy).
`renderCompositeFrame` records every fresh bounds into it (pruning ids no
longer in the project) and, when an overlay draws nothing this frame, falls
back to its last-known bounds **only if it is selected** — so a selected
overlay stays selectable at any time, playing or paused; unselected
out-of-range overlays keep no bounds (not visible). Bounds are deliberately
NOT recomputed by drawing out-of-range — that would paint an overlay at a
time when it must be invisible. `renderTransitionedFrame` now returns the
retained bounds instead of `new Map()`.

**Evidence (live module, real canvas; overlay `[start 1, dur 2]`, selected,
playing):** BEFORE — out-of-range selected: no bounds; no
`getLastKnownOverlayBounds` export; transition frame: empty Map. AFTER —
in-range: bounds; out-of-range selected: bounds kept; out-of-range
unselected: no bounds; getter retains them; transition frame returns them.

**Limitation:** a selected overlay that has NEVER been rendered in-range in
the session (fresh timeline-mode load, playhead outside its range) has no
last-known bounds until the playhead crosses its range once. Mockup mode
renders everything, so bounds exist from the start there.

**Needs a StudioView change (NOT my file):** `StudioView.jsx:667` wipes
`overlayBoundsRef.current = new Map()` during slide transitions, discarding
the compositor's return value. The StudioView agent should use the retained
bounds there instead, e.g. `overlayBoundsRef.current =
getLastKnownOverlayBounds()` (import from `../studio/compositor`), or use the
map `renderTransitionedFrame` now returns. Same note for the reset at
`StudioView.jsx:1589` — that one is a full slide reset, so an empty map is
arguably intended; the retained map prunes stale ids on the next frame
anyway.

## 6. Unknown kinetic preset — `src/studio/kineticTextEngine.js` (§5.13)

**Problem:** unknown `kineticPreset` silently became Mask Slice Up
(`kineticTextEngine.js:575-576`).

**Fix:** new `resolveKnownKineticPreset()` — unknown presets resolve to
`'none'` (plain fade, no kinetic effect) and `console.warn` the preset name
once per name per session (warn-once set; this runs per glyph per frame).
Used in `renderKineticTextOverlay` and in `evaluateKineticUnitState` (so the
Lottie/export path follows the same rule). Known presets unchanged.

**Precision on what the old fallback actually did:** the old substitution
was via `presetMeta` (granularity/stagger of Mask Slice Up); the unit motion
for an unknown preset already fell through to the generic fade branch. So
the visible change is the granularity/stagger (word/0.055 → line/0.04) plus
the warning — the motion was already a fade and stays one.

**Evidence:** unknown preset `'totally-bogus-preset'`. BEFORE — no console
warning; `'HELLO WORLD'` rendered as 2 units (3 `ctx.translate` calls:
outer + 2 words). AFTER — warns
`[kineticText] Unknown kinetic preset "totally-bogus-preset" — rendering with
no kinetic effect (plain fade).`; 1 unit (2 translate calls); returns
bounds; `mask-slice-up` still clips (unchanged); unit state for unknown is a
plain fade (no clip, small dy).

## 7. Media clock drift — `src/studio/mediaClock.js` (§3.6)

**Problem:** drift thresholds disagreed — 0.25s background video, 0.28s
device/webcam, 0.04s paused/scrubbing — and the timeline panel never imports
mediaClock.

**Fix:** one exported constant `MEDIA_CLOCK_DRIFT_THRESHOLD_S = 0.25`,
used at all 6 drift sites. **Why 0.25:** it is the value this file's own
sync doc comment states ("correcting drift > 0.25s") and the one the
background branch already used; the 0.28s values were unexplained drift
from it. The 0.04s paused tolerance forced a seek on ~every scrub tick
(about one frame at 24fps) for no visible gain. Frame-accurate work still
uses the `exactSeek` path, which does not use this threshold. Exported so
the timeline panel can import the same value later (panel edit belongs to
the timeline agent — not done here).

**Trade-off (stated plainly):** paused/scrubbing correction is now looser
(0.25s instead of 0.04s) — a scrubbed video can sit up to ~6 frames off
target until the next correction, instead of ~1 frame. The `exactSeek`
path is unaffected and remains the frame-accurate route.

**Evidence (node, fake video elements):** no bare `0.25/0.28/0.04` drift
literals remain; constant exported `=== 0.25`, used 6×. BEFORE — playing
drift 0.26s NOT corrected, paused drift 0.10s sought; AFTER — playing drift
0.26s corrected to target, paused drift 0.10s left alone.

## Regression guards (all pass)

- `npm test`: 31/31 before and after (final re-check after re-apply).
- Node checks: `check-engines.mjs` 16/16, `check-storage.mjs` 3/3 (after).
- Live probe `after-final2`: 22/22 (module checks A1–A5 + UI undo B1/B2).
  Probe `before3` (original code): 13/22 — the 9 failures are exactly the
  seven items above; B2 discrete-undo and A4 dev-vault already passed
  before, as expected.
- Discrete undo/redo: orientation flip undone in one step, redone (B2).
- Clip `from` pose at `startTime` and mid-clip lerp unchanged (§3 checks).
- Known kinetic preset `mask-slice-up` still clips (A3).
- Vault media still loads in dev (A4: blob URL + `/api/media` fallback).

## Incidents / process notes

- `/tmp` was wiped mid-task: probe scripts, the Playwright install, and my
  fixed-file backup in `/tmp/pwtest-engines/fixed-backup/` all vanished
  AFTER I had checked the original code back out for the before-run. All
  six fixes were re-applied from scratch and re-verified (final diff
  identical: 216 insertions, 17 deletions across the six files; `npm test`
  31/31; node checks 16/16 + 3/3; live probe 22/22). Probe scripts now also
  backed up at `~/workspace/.engines-probe-backup/` (outside the repo).
- One live after-run (`after-final`) failed B1/B2 only because the "New
  Project" modal appeared late and was never dismissed (my first modal
  handler waited only 8s). Probe hardened to poll up to 30s for the Launch
  button and re-check before Part B; `after-final2` is 22/22.
- Probe artifacts removed: 7 untracked 15-byte `src/data/media/m-*.png`
  files my `saveMediaToVault` probe calls wrote via the dev disk mirror.
  `package-lock.json` and `src/data/user-projects.json` were already
  modified before I started (other agents) — left alone. `TimelinePanel.jsx`
  modification in the tree is another agent's, not mine.

## Open items (for the parent / other agents)

1. **StudioView transition wipe (needs StudioView agent):**
   `src/pages/StudioView.jsx:667` — `overlayBoundsRef.current = new Map()`
   during slide transitions. Replace with the compositor's retained bounds:
   import `getLastKnownOverlayBounds` from `../studio/compositor` and assign
   its result (or use the map `renderTransitionedFrame` now returns).
2. **Timeline panel + mediaClock (needs timeline agent):** the panel still
   never imports mediaClock; `MEDIA_CLOCK_DRIFT_THRESHOLD_S` is exported
   from `src/studio/mediaClock.js` for it to use.
3. **`{ newUndoEntry: true }` wiring (optional, StudioView agent):**
   `handleUpdateActiveProject` accepts it as a 2nd argument; no caller
   passes it yet. Wiring preset/recipe/apply handlers to pass it would
   hard-guarantee discrete entries even for actions fired within 500ms of a
   drag end or via keyboard.
4. **Known limitations (by design, see items above):** cold-cache vault
   sync returns null for ~one tick in static builds; a selected overlay
   never rendered in-range has no retained bounds yet; paused scrub
   correction is now 0.25s (exactSeek unaffected).
