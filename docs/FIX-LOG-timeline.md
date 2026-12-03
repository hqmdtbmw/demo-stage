# TimelinePanel fixes — Fix Log (audit §3.1–§3.7)

**Agent:** timeline fix subagent · **Date:** 3 Dec 2026 · **File changed (only):**
`src/studio/TimelinePanel.jsx` (diff vs HEAD: +356/−64 at finish; see note at the
bottom — one 4-line hunk in the working diff is another agent's
`StudioContextMenu` call-site migration, left untouched).
**Tests:** `npm test` 31/31 before and after. **No commit, no push.**

## Method

A/B verified live with headless Chromium (playwright-core) vs vite dev on
`http://127.0.0.1:5199/`. Probes in `/tmp/pwtest-timeline/` (`helpers.cjs`,
`before-a/b/c.cjs`, `after-a/b/c/d.cjs`) — note `/tmp` was wiped by a service
restart mid-task, so the probes were rewritten from the logged outputs and
re-run; all AFTER numbers below are from the re-run probes. Fresh browser
profile per run; New Project modal handled by polling + "Launch Tailored
Studio" (it appears late sometimes). Zero console/page errors in every run.

**Environment hazards (recorded so nobody repeats them):**

- Other fix agents work in the same clone concurrently and commit to the same
  branch. During this task HEAD moved (c633507 → ac95711: §4.3, §6, store,
  §4.5 commits) and other agents' uncommitted edits landed in shared files.
- `git stash` is UNSAFE here: a bare `git stash pop` popped and dropped
  another agent's stash (their changes were applied to the tree, so likely no
  loss, but their stash ref is gone). My own stash (`timeline-before-ab`)
  survived and was restored with `git checkout stash@{1} -- <file>` +
  `git restore --staged`. Do not use bare stash pop in this clone; use
  explicit refs or plain file copies (`/tmp/pwtest-timeline/TimelinePanel.fixed.jsx`
  holds a backup of the fixed file).
- The vite dev server died in the service restart; restarted with `npm run dev`
  (curl showed it down, which authorises a restart).

## §3.1 Clips overlap — FIXED (panel side)

**Fix.** New `clampTrackForRender()` (render-only): drops zero/negative-length
clips, shifts later clips right so no two bars ever overlap in the same lane,
drops anything starting at/past the slide end. Lengths preserved; stored data
untouched. Applied to camera, device and Smart Zoom lanes. Drags clamp to
neighbours in `startDragClip` (`move` stops flush at `prev.end` /
`next.start − len`; `left`/`right` clamp to neighbour edges) before calling
`onMoveClipTiming`, so the panel can no longer ask for an overlap on any
track — including overlay and screenZoom branches, which StudioView's
resolver doesn't cover (see Open items).

**Evidence (before → after).**

- Two Smart Zooms added at the same playhead: before, two identical bars at
  `left 0% / width 45%` (`zoomOverlap: true`); after, `0–45%` and `45–90%`,
  abutting, `zoomOverlap: false` (after-C).
- Context menu → "Add Device Motion" twice at playhead 0 (two stored
  `Spin / Tilt` clips, both 0–1.4s, overlapping `Fly In` 0–1.2s): after, bars
  render `Fly In 0–30%`, `Spin 30–65%`, `Spin 65–100%`, no overlap, abutting;
  identical after a page reload (after-D).
- Move-drag `3D Move 3` left over `3D Move 2`: before, the resolver ripple
  swapped them (`Move 3 65%→30%`, `Move 2 30%→65%`); after, `Move 3` stays
  pinned at `65%` — clamped flush against its neighbour, no overlap, no swap.
  (Deliberate behaviour change: panel move-drags now stop at neighbours
  instead of ripple-swapping; abutting clips are still legal.)

## §3.2 Neighbour snapping — FIXED

**Fix.** `snapTime` rewritten: targets are now neighbour edges first
(`prev.end`, `next.start − len` for the start edge; `next.start` for the end
edge), then 0, end, playhead, markers. Move-drag snaps the start edge, then
the end edge. Tolerance unified to a flat `0.08s` (`SNAP_TOL`), matching the
StudioView resolver (panel previously used `max(0.06, duration*0.018)` —
0.36s at 20s). A visible snap line (2px `#38bdf8`, class
`timeline-snap-indicator`) renders in both ruler and lanes while snapping.

**Evidence.** Drag `3D Move 2` left 0.05s (gap 0.05s from `Fly In`'s end):
indicator seen mid-drag, clip snaps flush to `left 30%` (1.2s). Shorten
`Move 2` to 1.0s, drag right 0.35s: indicator seen, clip lands at
`left 40% / width 25%` (1.6–2.6s), end flush against `Move 3`'s start (after-C).

## §3.3 Drag shakiness — FIXED (panel side)

**Fix.** Resize diamonds no longer call `onSeek(...)` on grab, and every
diamond `onPointerDown` now calls `e.stopPropagation()` first — previously
the grab bubbled to the bar's `move` handler, so a resize also started a
move-drag. Clip `pointermove` handling is throttled through
`requestAnimationFrame` (one `onMoveClipTiming` per frame max; the final
position is flushed on `pointerup`).

**Evidence.** Grab `Fly In`'s right diamond with playhead at 0: before,
time pill jumped `0 → 1.2`; after, it stays `0` (after-B). All drags in the
probes (move, left/right resize, snap drags) land exactly on their final
position. The per-pointermove full-project clone in `App.jsx` is another
agent's item; the panel now sends at most one update per frame.

## §3.4 Minimum lengths — FIXED (panel side; one StudioView floor remains)

**Fix.** One constant `MIN_CLIP_LEN = 0.2` replaces the panel's `0.15s`
(camera/device) and `0.25s` (Smart Zoom) values everywhere in the panel
(drag clamps, render widths). Resize clamps to neighbours; the panel never
asks for a sub-0.2s clip and never squashes a trailing clip (move-drag can't
overlap a neighbour at all, so the resolver's ripple-squash can't trigger
from a panel drag).

**Evidence / open remainder.** Device resize to below minimum: panel sends
0.2s and the stored result is 0.2s (`width 5%` at 4s). Smart Zoom resize:
the panel sends 0.2s but the stored zoom comes back **0.25s** (`width 6.25%`)
because StudioView's screenZoom branch re-floors with
`Math.max(nextStart + 0.25, nextEnd)` — see Open item 2. (Side observation:
resizing the first of two stacked zooms revealed the second zoom at
`91.25% / 8.75%` once room opened — the render clamp working as designed.)

## §3.6 Playhead / ruler — FIXED

**Fix.**

- Head vs line: both already used `pct(currentTime)`; the 0.75px disagreement
  was the line's 1.5px width with no centring (head is `translateX(-50%)`).
  The line now has inline `transform: translateX(-0.75px)`. CSS untouched
  (file scope is the panel only).
- Ruler ticks: loop rewritten on integer steps and the final tick is always
  appended when the steps stop short of the duration.
- Last-label clipping: the ruler's right gutter is measured from the zoom
  box (`rulerPad`, ResizeObserver, default 264px) and subtracted from BOTH
  the ruler track and the lanes track (`calc(100%·zoom − rulerPad px)`), so
  ruler and lanes still share one px-per-second scale while the last label
  ends left of the SFX/zoom controls.

**Evidence.** Head/line centre delta `0.75px → 0px`. Last tick `4s`:
right edge `1429` (under zoom box, left `1154`) → `1146` (clear of it).
Duration 4.2s: ticks ended at `4s` before; now include `4.2s`, not covered.

## §3.7 Minor timeline defects — FIXED (panel side)

- **(a) Phantom bars:** `clampTrackForRender` filters `duration <= 0` —
  no bar renders. (Live adjacent evidence: a fully-covered duplicate zoom
  whose shifted start reaches the slide end renders nothing instead of a
  0.15s phantom.)
- **(b) Expanded device duplicates:** sub-rows (`Screen`, `Movement`) are
  now empty shells; each clip renders once in the main row. `Fly In` bars
  with device expanded: `2 → 1` (after-B).
- **(c) Duration shrink pile-up:** render clamp drops clips starting at/past
  the new duration and caps ends at it. Shrink 4s → 2s with clips to 4.0s:
  before, `3D Move 3` at `left: 100% / width 70%`; after, it is not rendered
  and nothing sits at `left ≥ 99.9%`; restoring 4s brings all three bars back
  (after-B).
- **(d) Ruler/lanes width vs scrollbar:** the body's vertical scrollbar
  width is measured (`offsetWidth − clientWidth`, ResizeObserver) and applied
  as `marginRight` on the ruler wrap, so both tracks measure from the same
  container width. Headless Chromium uses overlay scrollbars
  (`bodyScrollW: 0`), so this is a no-op there — verified widths stay equal
  (`843 == 843`) with a vertical scrollbar present; the compensation only
  engages in browsers with classic scrollbars.
- **(e) Empty timeline:** with zero camera clips, the camera lane shows a
  non-interactive dashed base-state bar spanning the slide:
  "Base camera pose — no motion clips yet" (`pointerEvents: none`, so ruler
  scrub still works). Before: 0 bars, no representation. After: 1 bar,
  `100%` of lane width (after-A).

## §7 Playhead time formatting — ALREADY CORRECT IN THE PANEL

The panel's time pill already renders `Number(currentTime.toFixed(2))` and
every other panel time string uses `toFixed(2)` (markers, toasts, scrub).
Live check: ruler click at 71% of 4.2s shows `2.98`. The audit's raw float
(`2.9600000381469727`) is not reproducible from any TimelinePanel display;
if it recurs, look at StudioView's playback-time state/rendering, not the
panel. No change made. (Nearby: `ShotsRightPanel` shows `3D Camera (X.Xs)`
at 1dp — StudioView-owned, not the timeline readout.)

## Regression guards — all pass

- `Fly In`, then `+ Next` twice → three abutting clips
  (`0–30%`, `30–65%`, `65–100%`) in every AFTER run (after-A/B/C/D).
- `npm test`: 31/31 before the change and 31/31 after (final run, current tree).
- Zero console/page errors in all probe runs.

## Open items — need a StudioView change (exact locations)

1. **`src/pages/StudioView.jsx` — `handleMoveClipTiming`, overlay branch
   (~line 2070) and screenZoom branch (~line 2076):** neither applies
   `resolveTrackCollisions` — overlay/screenZoom drags rely solely on the
   panel clamp, and non-drag paths (blind appends in `handleAddScreenZoom`,
   non-sequential `handleAddCameraAnim`/`handleAddDeviceAnim`, preset loads
   via `projectStore.js:92-93`) can still store overlapping clips. Apply the
   resolver (or its equivalent) to both branches, and validate/clamp clips on
   add and on load.
2. **`src/pages/StudioView.jsx` — screenZoom branch, `Math.max(nextStart +
   0.25, nextEnd)`:** change the `0.25` floor to `0.2` to unify the minimum
   clip length (panel already sends 0.2s; StudioView re-floors to 0.25s —
   observed live, §3.4).
3. **`src/pages/StudioView.jsx` — `onChangeDuration` (line ~3649):** it only
   sets `duration`; clips extending past the new duration are never clamped
   in data. The panel now hides them on render, but they still exist for
   playback/`easing.js`. Clamp clip ends (and drop clips starting past the
   new end) when the duration shrinks.
4. **`src/pages/StudioView.jsx` — `resolveTrackCollisions`, move-ripple loop
   (~lines 2041-2051):** a trailing clip pushed past `slideDur` is squashed
   (`endTime` clamped to `slideDur`, length lost). The panel clamp now
   prevents panel drags from triggering this, but the resolver itself should
   preserve trailing lengths for any other caller.
5. **Fully-covered duplicates are hidden, not repaired:** when a stored clip
   lies entirely inside another (e.g. two identical zooms at the very end of
   the slide), the render clamp has nowhere to shift it and renders nothing
   for it. The clip still exists in data and is unreachable from the
   timeline. Data-side dedupe/validation on add (item 1) is the real fix;
   the panel cannot invent a time slot for it.

## Notes for the orchestrator

- The working-tree diff for this file also contains one foreign hunk (the
  `StudioContextMenu` call site, ~lines 1323-1330: `position`/`header` →
  `open`/`x`/`y`/`title`), made by another agent during my probes. I did not
  touch it; the context menu was verified working live in after-D
  ("Add Device Motion" opens and adds clips).
- My stale stash `timeline-before-ab` is still in the stash list (restored
  via checkout, not pop). It is redundant now; dropping it by index is racy
  while other agents stash — leave it or drop it by exact ref when the tree
  is quiet.
- `package-lock.json` and `src/data/user-projects.json` were already modified
  before I started; I did not touch them.
