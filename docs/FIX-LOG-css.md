# Fix Log — CSS / Design System (§6) — 2026-12-03

Group: design system / CSS / buttons (audit §6.1–§6.9). All nine items done.
No visual redesign: same look, only the unifications the audit ordered
(pill radius, type scale, disabled opacity) plus the new focus ring.

## Files changed (only these three)

- `src/design-system/design-system.css` (+446/− lines in diff; 2337 → ~2450 lines)
- `src/design-system/tokens.js` (reconciled to mirror `:root`)
- `src/design-system/components/StudioPrimitives.jsx` (`<Button>` added)

Path correction: the task brief said `src/studio/StudioPrimitives.jsx`,
but the file actually lives at `src/design-system/components/StudioPrimitives.jsx`
(the audit's path was stale). That is the file I edited; no file was created
or moved. I did NOT touch any other source file, did NOT commit, did NOT push.
(`git status` shows other modified files — those are other agents' parallel
work / Daniel's session, not mine. My three files are the only ones I edited.)

## Method / probes

- Probe dir `/tmp/pwtest-css/` (NOT `/tmp/pwtest` — another agent's).
  `probe.cjs` (Playwright-core, Chromium `--enable-unsafe-swiftshader
  --no-sandbox`): loads the studio, dumps computed styles + stylesheet
  facts, screenshots shell at 1440×900 and 390px, tabs 15× through the
  controls recording `document.activeElement` + outline, opens the mobile
  left sheet. `verify2.cjs`: renders the new `.btn`/`.btn-text`/`.icon-btn-*`
  classes live (temporary DOM nodes, no source change), checks hover,
  checks the light theme. `pixdiff.py`: pixel-diff with a >12/255 threshold.
- A/B: `probe.cjs before` ran against the original code; `probe.cjs after`
  (and `after2`) ran after the edits. No `git stash` A/B was needed for the
  CSS facts because the probe reads computed styles directly, and the
  before/after screenshot pairs are the A/B.
- `npm test`: 31/31 pass after the changes (unchanged).
- Zero console/page errors in every probe run.

## Probe quirks found (worth knowing for later probes)

- The "New Project" kickoff modal appears on a fresh profile AND can
  reappear mid-run after a Vite HMR reload: `/api/store` POST
  (`vite.config.js`) drops `onboardingCompleted` when it writes
  `src/data/user-projects.json`, so any full reload reopens the modal.
  My probe dismisses any `[role="dialog"]` via its X button right before
  every evidence step. This is pre-existing app behaviour, outside my
  allowed files — logged here, not fixed.
- Side effect of probing: clicking Launch/X in the kickoff modal persists
  the store through `/api/store`, which rewrites
  `src/data/user-projects.json` (it was already modified before I started;
  my probes will have re-saved it). No source file was edited by the probes.

## §6.1 Zero keyboard focus indication — FIXED

- Added a global `:focus-visible` rule (`design-system.css`, after the
  button reset): `outline: 2px solid var(--focus-ring); outline-offset: 2px`.
  `--focus-ring` is new in `:root` and follows `--primary`, so it reads in
  both themes (near-white #fafafa dark, near-black #09090b light).
- Inputs that set `outline: none` get the ring re-asserted at
  equal-or-higher specificity: `.insp-num-input`, `.insp-hex-input`,
  `.studio-select-search`, `.shots-title-pill input`, `.tl-time-pill input`,
  `.dash-search-bar input`.
- Before: `grep :focus-visible` → 0 matches; tabbing showed only the
  browser default (`outline: auto 1px rgb(16,16,16)` — effectively invisible
  on dark panels).
- After: stylesheet contains `:focus-visible` rules (probe:
  `focusVisibleRules` 0 → 2 top-level rules); tabbing to "Multi-Device
  Presets" reports `outline: solid 2px rgb(250,250,250)` in dark theme and
  `solid 2px rgb(9,9,11)` in light theme.
- Evidence: `/tmp/pwtest-css/after/focus-tab6.png` (and cropped
  `/tmp/pwtest-css/focus-crop.png`) — crisp white ring around
  "Multi-Device Presets". Before: `/tmp/pwtest-css/before/focus-tab6.png`
  (no visible ring). Light theme: `/tmp/pwtest-css/after/shell-light.png`.

## §6.2 tokens.js dead and contradicting :root — FIXED

- Rewrote `tokens.js` so every value MATCHES the live CSS `:root` values
  (CSS is what ships; no live visual changed). Header comment now states
  `tokens.js` mirrors `:root`, the two must be kept in sync, and that
  `TOKENS` itself still has zero importers (only `FONT_OPTIONS` is imported,
  in 5 files — its export is intact, 14 entries, verified by node import).
- Corrections made (old → live): `surface #161618 → #141419` (`--panel`),
  `surfaceElevated #1d1d20 → #2b2b35`, `surfaceHover #26262a → #24242d`,
  `textPrimary #f4f4f6 → #fafafa`, `textSecondary #a0a0aa → #a1a1aa`,
  `textMuted #686872 → #71717a`, `accentGreen #129e69 → #22c55e`
  (`--success`; the old green exists nowhere in the app),
  `ctaText #0a0a0b → #09090b`, `border #242428 → rgba(255,255,255,0.09)`
  (`--glass-border`), `borderStrong #34343a → rgba(255,255,255,0.28)`,
  `fonts.ui Inter-first → Geist-first` (mirrors `--font-ui`),
  `fonts.mono JetBrains-first → Geist Mono-first` (mirrors `--font-mono`),
  `radii xs/sm/md/lg 6/8/12/16 → shell 20 / card 14 / control 11 / pill 999`
  (the live 4-tier scale), `layout.railWidth 64 → 92` (`.drawer-rail`),
  `layout.inspectorWidth 256 → 260` (`.shots-panel`).
- Removed keys with no live counterpart (documented in the header):
  `radii` old scale, `layout.dashboardRailWidth` (nothing is 232px),
  `accentGreenHover`, `accentAmber`, `accentOrange`. Kept `accentBlue` /
  `accentPurple` with a "no :root counterpart" comment (blue/purple are used
  ad-hoc in JSX, not tokenised in CSS).
- `tokens.js` is dark-theme only; the light overrides live in the CSS and
  are NOT mirrored here (stated in the header).
- Before/after: `node -e import(tokens.js)` → `panel #141419`,
  `railWidth 92`, `inspectorWidth 260`, `FONT_OPTIONS` 14 entries.

## §6.3 No Button primitive — FIXED (primitive built, no refactor)

- Added `export function Button({ variant, size, type, className, children,
  ...props })` to `StudioPrimitives.jsx`. Variants: `primary / secondary /
  ghost / danger`; sizes: `sm` 28px / `md` 32px. Unknown variant/size falls
  back to `secondary`/`md` instead of rendering unstyled.
- CSS (`.btn`, `.btn-primary`, `.btn-secondary`, `.btn-ghost`,
  `.btn-danger`, `.btn-sm`, `.btn-md`) in `design-system.css`: fully rounded
  (`var(--r-pill)`), same look as `.shots-pill-btn`, with `:hover`
  (primary/danger `filter: brightness(0.94)`, secondary rim change, ghost
  panel hover), `:active scale(0.975)`, `:disabled` opacity 0.4, and the
  global `:focus-visible` ring.
- Deliberately did NOT refactor the 268 existing buttons (separate step —
  see Open follow-ups).
- Live verification (temporary DOM nodes, `verify2.cjs`): primary 32px /
  999px / white bg / `#09090b` text; secondary 32px / `#202028` bg;
  ghost sm 28px / transparent; danger sm 28px / `#ef4444` bg / white text;
  disabled opacity 0.4; primary hover `filter: brightness(0.94)`.
  Screenshot: `/tmp/pwtest-css/after/btn-primitive.png`.

## §6.4 Same intent, different geometry — FIXED

- `.shots-pill-btn.accent-grad` and `.shots-pill-btn.cta-white` were
  byte-identical except `cta-white` had no `:hover`. Merged into one rule
  (both class names kept as aliases) with one shared `:hover`
  (`filter: brightness(0.94)`). Probe: `cta-white` computed bg/color
  unchanged (`rgb(255,255,255)` / `rgb(9,9,11)`).
- `.shots-pill-btn` radius `var(--r-control)` (11px) → `var(--r-pill)`
  (999px). Probe: computed radius 11px → 999px, height stays 32px.
  This is the one deliberate visual change the task ordered — pills are
  visibly pill-shaped now (see after screenshots).
- Canonical pill height stays 32px; added named size variants
  `.shots-pill-btn.size-24/.size-26/.size-28/.size-30/.size-34` for the
  inline-height overrides to migrate to (no JSX changed here).
- Left as-is on purpose: `.shots-seg-btn` (28px) vs `.shots-tab-item`
  (44px) are different controls (segmented control vs category tab bar),
  not the same intent, so their geometries were not forced together.

## §6.5 Disabled / hover / focus states — FIXED

- Disabled unified to a single opacity 0.4 via new `--btn-disabled-opacity`:
  `.shots-pill-btn:disabled` 0.35 → var, `.studio-ctx-item:disabled`
  0.34 → var, plus a global `button:disabled` fallback (same var) and
  `:disabled` on `.btn`, `.btn-text`, `.icon-btn-*`. Probe: disabled pill
  buttons report opacity 0.35 → 0.4. All six `:disabled` opacity sites in
  the file now read `var(--btn-disabled-opacity)`.
- Added missing `:hover`: `.shots-page-btn`, `.dash-tab-pill`,
  `.easing-tile` (all `background: var(--panel-hover); color: var(--primary)`).
- Added consistent `:active` press feedback (`transform: scale(0.975)`):
  `.tl-icon-btn`, `.dock-mode-btn` (both had transitions but no `:active`).
- `:focus-visible` for all of these comes from the §6.1 global rule.

## §6.6 Icon buttons + font-size soup — FIXED (CSS classes only)

- Icon buttons normalised to three sizes via named classes
  `.icon-btn-sm` (24px) / `.icon-btn-md` (28px) / `.icon-btn-lg` (32px),
  each a complete icon-button style (bg/border/shadow/hover/active/disabled).
  Existing classes remapped: `.tl-icon-btn` 26→28px, `.icon-btn-xs`
  26→28px, `.layer-mini-btn` 20→24px; `.shots-page-btn` stays 24px,
  `.shots-pill-btn.icon-only` stays 32px. The 38px `.shots-gesture-fab`
  is kept and documented as a deliberate exception (floating action
  button, not a toolbar icon). Live check: `.icon-btn-md` renders 28px.
- Type scale for button-role text: `--fs-btn-xs 10px / --fs-btn-sm 11px /
  --fs-btn-md 12px / --fs-btn-lg 12.5px` in `:root`, applied to all
  CSS-defined button classes (pill, tab-item, seg, effect, tool, dock-mode,
  page-btn, clip-bar, track labels, ctx items, select, drawer rail, dash
  pills/cards, toast, insp labels/inputs, slider text, layout caption).
  Mapping: 9/9.5px → xs, 10px → xs, 10.5px → sm, 11px → sm, 11.5px → md,
  12px → md, 12.5px → lg. CSS-defined button font sizes are now only
  10/11/12/12.5px.
- Inline JSX font sizes NOT chased (other files — see Open follow-ups).
  Worst offenders noted: inline `fontSize` counts are 11 (65×), 10.5 (59×),
  11.5 (36×), 10 (33×), 12 (25×), 12.5 (15×), 9.5 (14×); one-offs include
  `fontSize: 20` (`AppDrawer.jsx:238`), `18` (`AppDrawer.jsx:524`),
  `17` (`MdtbmwMotionStudioModal.jsx:1254`), `9` (`ShotsLeftPanel.jsx:1939`,
  `MdtbmwMotionStudioModal.jsx:219`); `fontSize: 9.5` is worst in
  `TimelinePanel.jsx` (4×), `ShotsRightPanel.jsx` (3×), `AppDrawer.jsx` (2×).

## §6.7 Bare text buttons — FIXED (CSS only)

- New `.btn-text` class: `min-width/min-height 28px`, `padding 0 8px`,
  `border-radius var(--r-control)`, `font-size var(--fs-btn-sm)`,
  `font-weight 600`, transparent bg, `:hover` panel background,
  `:active scale(0.975)`, `:disabled` opacity 0.4, global `:focus-visible`
  ring. Live check: renders 11px, radius 11px, transparent bg.
- No JSX edited. Adoption targets are in Open follow-ups.

## §6.8 Token violations in CSS — FIXED

- `#ef4444` → `var(--danger)`: `.stage-tool-btn.recording`,
  `.capture-rec-dot` (its glow `rgba(239,68,68,0.85)` →
  `color-mix(in srgb, var(--danger) 85%, transparent)`),
  `.studio-ctx-item.danger:hover` (`rgba(239,68,68,0.12)` → `color-mix`
  12%).
- `#ffffff` / `#fff` / `#09090b` in component rules → vars:
  `.timeline-clip-diamond` bg → `var(--inverse-ink)`, border →
  `var(--btn-cta-ink)`; `.shots-layout-caption` color → `var(--inverse-ink)`;
  `.dock-slide-thumb` color → `var(--inverse-ink)`;
  `.stage-tool-btn.recording` color → `var(--inverse-ink)`.
  New `--inverse-ink: #ffffff` in `:root` (same value in light theme —
  it marks content that sits on a dark chip in both themes).
- `--playhead` is now a documented alias: `--playhead: var(--danger)`
  (computed value still `#ef4444` — verified live).
- The five accent vars collapsed: new `--accent` (`#fafafa` dark /
  `#09090b` light); `--accent-grad`, `--slide-accent`, `--mockup-accent`,
  `--text-accent`, `--audio-accent` are all `var(--accent)` aliases.
  Side benefit: `ShotsRightPanel.jsx:1240` already uses `var(--accent)`
  for recipe badges — that var was previously UNDEFINED (probe: `--accent`
  resolved to empty before, `#fafafa` after). In dark theme the inherited
  colour was already `#fafafa`, so no visible change.
- Clip-bar greys got named vars (`--clip-overlay-bg`, `--clip-callout-bg`,
  `--clip-cursor-bg`, `--clip-zoom-bg` + `-selected` variants) so the merged
  bar rules carry no hardcoded hex.
- Remaining hardcoded hex outside `:root`: NONE in component rules. The
  only hex left past line 300 is inside the `:root[data-theme='light']`
  override rules (lines 301–312: the light clip-bar colours) — those ARE
  token definitions, not violations.

## §6.9 CSS bugs: duplicates, dead classes, !important — FIXED

- Clip bars merged: `.timeline-clip-bar.callout-bar / .cursor-bar /
  .zoom-bar / .overlay-bar` now have exactly ONE definition each (4 defs
  total; was 2 blocks). Winning values kept per the task: `.zoom-bar`
  border `rgba(255,255,255,0.32)` (later block wins over 0.3),
  `.callout-bar`/`.cursor-bar`/`.zoom-bar` `.selected` variants from the
  later block, `.overlay-bar.selected` from the first block. The duplicate
  second block ("Monochrome Timeline Clip Bar Variants") is deleted.
- Dead classes removed (0 JSX usages, verified by grep before deleting):
  `.shots-qd-chip`, `.shots-quick-device-bar`, `.insp-select`.
- `!important`: 7 → 0. Each removal was checked, not just deleted:
  - `.shots-pill-btn.active` colour — no inline colour competes on any
    active pill (all inline-colour pills are delete/stop buttons, never
    `.active`); specificity already wins.
  - `.director-card-active` border — later rule at equal specificity vs
    `.shots-well`, and its button carries no inline `borderColor`.
  - Mobile block (5×) — resolved with normal specificity/source order:
    `.mobile-only-btn` comes after `.shots-pill-btn` at equal specificity
    (plain `display: none` wins; the media-query rule comes later still,
    plain `display: inline-flex` wins); panel selectors
    (`.shots-top-workspace > aside`, `(0,1,1)` / `(0,2,0)`) outrank
    `.shots-panel` (`(0,1,0)`), so `position: fixed` / `width` need no
    `!important`. The task said "keep one only where a genuine cascade
    reason exists" — after checking, NONE had one, so zero remain; this is
    documented here rather than keeping a token `!important`.
  - Live verification of the mobile removal: 390px probe — toggles show,
    clicking "Edit" opens the left sheet (`opacity 1`, `transform
    identity`, `pointer-events auto`), identical before and after.

## Regression guards

- `npm test`: 31/31 pass (before and after).
- Zero console/page errors in all probe runs.
- Pixel-diff (threshold >12/255), before vs after:
  | Shot | Changed | Noise floor (after vs after2, same code) | Verdict |
  |---|---|---|---|
  | `shell-1440.png` | 3.71% | 0.88% | Real change ≈2.8pp, all intended: pill corners 11→999px on every pill button + type-scale steps. Diff overlay shows red ONLY on pill corners and button text — no element moved, panels/stage/dock in identical positions. |
  | `focus-tab6.png` | 3.90% | 0.88% | Same cause + the new visible focus ring. |
  | `shell-390.png` | 2.67% | 4.80% | BELOW the noise floor — no detectable change. |
  | `mobile-left-open.png` | 9.95% | (mobile noise is high — stage WebGL render + toast timing) | Functional check identical before/after (sheet opens, opacity 1, pointer-events auto); no layout regression. |
- Noise source identified: the stage dashboard is a live Three.js/WebGL
  render (swiftshader) — it shimmers between runs — plus the transient
  "Started Minimal Flat…" toast text/timing differs per run. Both are
  pre-existing, unrelated to these CSS changes.
- Light theme verified separately (`verify2.cjs` + `shell-light.png`):
  focus ring solid 2px `#09090b`, `--accent #09090b`,
  `--playhead #ef4444`, `.btn-primary` correctly inverts to a black pill.

## Screenshot / evidence paths (all under /tmp/pwtest-css/, ephemeral)

- `before/shell-1440.png`, `before/focus-tab6.png`, `before/shell-390.png`,
  `before/mobile-left-open.png`, `before/results.json`
- `after/shell-1440.png`, `after/focus-tab6.png`, `after/shell-390.png`,
  `after/mobile-left-open.png`, `after/results.json`,
  `after/btn-primitive.png`, `after/shell-light.png`
- `after2/*` (second after-run, noise baseline), `diff-shell-1440.png`,
  `diff-mobile-left-open.png`, `diff-noise-390.png`, `focus-crop.png`
- Probe scripts: `probe.cjs`, `verify2.cjs`, `pixdiff.py`, `css-edits.py`
  (the exact-match edit script with guards; re-runnable).

## Open follow-ups (JSX migrations — NOT done here, per the brief)

1. Migrate the 268 existing buttons to `<Button>` (separate step).
   Counts by file (`<button` occurrences): `ShotsLeftPanel.jsx` 113,
   `ShotsRightPanel.jsx` 61, `StudioView.jsx` 31 (incl. the nine header
   buttons at `StudioView.jsx:3005–3089`, all carrying inline
   `style={{ flexShrink: 0, padding: '0 9px', fontSize: 11.5 }}`),
   `TimelinePanel.jsx` 25, `AppDrawer.jsx` 21, `MdtbmwMotionStudioModal.jsx`
   18, `ShapesAndSvgModal.jsx` 14, `StudioModals.jsx` 9,
   `ProjectKickoffModal.jsx` 8, `MotionRecipesModal.jsx` 4,
   `StageTransformOverlay.jsx` 10.
2. Adopt `.btn-text`: stage zoom `−` / `100%` / `+` at
   `StudioView.jsx:3240, 3248, 3258` (inside `.stage-zoom-pill`, `:3239`);
   the two duplicated "Cancel video export" buttons at
   `ShotsRightPanel.jsx:450` and `:525` (both bare, inline
   `style={{ color: 'var(--danger)', fontWeight: 700 }}` — also dedupe
   them); the bare link-style buttons in `ShotsLeftPanel.jsx`.
3. Adopt pill size variants: `shots-pill-btn` inline heights in JSX are
   22/24/25/26/27/28/30/32/34/36px (counts: 26px ×19, 28px ×13, 30px ×10,
   24px ×9, 34px ×13, 36px ×8, plus 22/25/27px stragglers). Named variants
   exist for 24/26/28/30/34; the 22/25/27/36px uses need a decision
   (nearest variant vs new variant) when migrated.
4. Chase inline JSX font sizes (17 distinct values, 9–20px) into the type
   scale — worst: `fontSize: 20` `AppDrawer.jsx:238`, `18`
   `AppDrawer.jsx:524`, `17` `MdtbmwMotionStudioModal.jsx:1254`, `9`
   `ShotsLeftPanel.jsx:1939` / `MdtbmwMotionStudioModal.jsx:219`,
   `9.5` ×14 (`TimelinePanel.jsx` 4, `ShotsRightPanel.jsx` 3,
   `AppDrawer.jsx` 2, others 1 each).
5. `TOKENS` still has zero importers. Wiring JS to it is a follow-up; when
   done, confirm values against `:root` (tokens.js is dark-only; light
   values live in the CSS).
6. Out of scope, for the parent: the kickoff-modal-reopens-on-reload quirk
   (`/api/store` POST drops `onboardingCompleted`, `vite.config.js:165+`)
   and the `var(--accent)` badge at `ShotsRightPanel.jsx:1240` (now
   resolving correctly) are worth a look by whoever owns App.jsx / the
   store endpoint.
