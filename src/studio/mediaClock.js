/**
 * DemoPage v3.0 Deterministic Media Clock
 * Synchronizes uploaded screen videos & webcam PiP tracks tightly to the timeline playhead
 * for accurate scrubbing, playback speed/trim/freeze-frame, and frame-locked offline export.
 */

// Single drift-correction threshold for every video track in this file
// (background, device screens, webcam overlays — playing and paused alike).
// 0.25s is the canonical value: it is the one this file's own sync doc
// comment states ("correcting drift > 0.25s") and the one the background
// branch already used. The 0.28s device/webcam values were unexplained drift
// from it, and the 0.04s paused/scrub tolerance forced a seek on ~every scrub
// tick (about one frame at 24fps) for no visible gain. Frame-accurate work
// still goes through the exactSeek path, which does not use this threshold.
// Exported so the timeline panel can import the same value instead of
// inventing its own tolerance.
export const MEDIA_CLOCK_DRIFT_THRESHOLD_S = 0.25;

export function computeTargetVideoTime(slideTime, opts = {}, videoDuration = 60) {
  const safeDur = Number.isFinite(videoDuration) && videoDuration > 0.05 ? videoDuration : 60;
  const trimStart = Math.max(0, Math.min(safeDur - 0.05, opts.mediaTrimStart ?? 0));
  const rawTrimEnd = opts.mediaTrimEnd && opts.mediaTrimEnd > trimStart ? opts.mediaTrimEnd : safeDur;
  const trimEnd = Math.min(safeDur, rawTrimEnd);
  const clipSpan = Math.max(0.05, trimEnd - trimStart);

  if (opts.mediaFreezeFrame) {
    return trimStart;
  }

  const speed = Math.max(0.25, Math.min(3.0, opts.mediaSpeed ?? 1.0));
  const offset = opts.mediaOffset ?? 0;
  const elapsed = Math.max(0, (slideTime - offset) * speed);
  const looped = opts.mediaLoop === false ? Math.min(clipSpan, elapsed) : elapsed % clipSpan;
  return Math.max(trimStart, Math.min(trimEnd - 0.005, trimStart + looped));
}

function seekVideoExact(video, targetTime, timeoutMs = 420) {
  return new Promise((resolve) => {
    if (!video || video.readyState < 1) {
      resolve();
      return;
    }
    if (Math.abs(video.currentTime - targetTime) < 0.012 && video.readyState >= 2) {
      resolve();
      return;
    }
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      video.removeEventListener('seeked', onSeeked);
      clearTimeout(timer);
      resolve();
    };
    const onSeeked = () => {
      if (typeof video.requestVideoFrameCallback === 'function') {
        video.requestVideoFrameCallback(() => finish());
      } else {
        requestAnimationFrame(() => finish());
      }
    };
    const timer = setTimeout(finish, timeoutMs);
    video.addEventListener('seeked', onSeeked, { once: true });
    try {
      video.currentTime = targetTime;
    } catch {
      finish();
    }
  });
}

/**
 * Syncs all active device screen videos & webcam overlay videos for a given slide timestamp.
 * - `isPlaying && !exactSeek`: keeps video smoothly playing at matching playbackRate, correcting drift > MEDIA_CLOCK_DRIFT_THRESHOLD_S.
 * - `!isPlaying && !exactSeek`: pauses video and seeks smoothly during interactive scrubbing.
 * - `exactSeek === true`: deterministic offline frame-locked seek awaiting `seeked` before rendering.
 */
export async function syncSlideVideosToClock(slide, slideTime, mediaCache, { isPlaying = false, exactSeek = false } = {}) {
  if (!slide || !mediaCache) return;
  const tasks = [];

  // Full-canvas background video track sync (bg.type === 'video')
  if (slide.background?.type === 'video' && slide.background?.customVideoUrl) {
    const bgRec = mediaCache.get(`bg:${slide.background.customVideoUrl}`) || mediaCache.get(slide.background.customVideoUrl);
    const bgVid = bgRec?.element;
    if (bgVid && bgVid.readyState >= 1) {
      const targetT = computeTargetVideoTime(slideTime, { mediaLoop: false, ...(slide.background || {}) }, bgVid.duration);
      if (exactSeek) {
        if (!bgVid.paused) bgVid.pause();
        tasks.push(seekVideoExact(bgVid, targetT));
      } else if (isPlaying) {
        if (Math.abs(bgVid.currentTime - targetT) > MEDIA_CLOCK_DRIFT_THRESHOLD_S && !bgVid.seeking) {
          try { bgVid.currentTime = targetT; } catch {}
        }
        if (bgVid.paused) bgVid.play().catch(() => {});
      } else {
        if (!bgVid.paused) bgVid.pause();
        if (Math.abs(bgVid.currentTime - targetT) > MEDIA_CLOCK_DRIFT_THRESHOLD_S && !bgVid.seeking) {
          try { bgVid.currentTime = targetT; } catch {}
        }
      }
    }
  }

  for (const dev of slide.devices || []) {
    if (!dev.customScreenUrl || dev.customScreenType !== 'video') continue;
    const rec = mediaCache.get(dev.customScreenUrl);
    const video = rec?.element;
    if (!video || video.readyState < 1) continue;

    const targetT = computeTargetVideoTime(slideTime, dev, video.duration);
    const speed = Math.max(0.25, Math.min(3.0, dev.mediaSpeed ?? 1.0));

    if (exactSeek) {
      if (!video.paused) video.pause();
      tasks.push(
        seekVideoExact(video, targetT).then(() => {
          if (rec.texture) rec.texture.needsUpdate = true;
        })
      );
    } else if (isPlaying && !dev.mediaFreezeFrame) {
      if (Math.abs(video.playbackRate - speed) > 0.02) video.playbackRate = speed;
      if (Math.abs(video.currentTime - targetT) > MEDIA_CLOCK_DRIFT_THRESHOLD_S && !video.seeking) {
        try {
          video.currentTime = targetT;
        } catch {
          // ignore
        }
      }
      if (video.paused) video.play().catch(() => {});
    } else {
      if (!video.paused) video.pause();
      if (Math.abs(video.currentTime - targetT) > MEDIA_CLOCK_DRIFT_THRESHOLD_S && !video.seeking) {
        try {
          video.currentTime = targetT;
        } catch {
          // ignore
        }
      }
    }
  }

  for (const ov of slide.overlays || []) {
    if (ov.type !== 'webcam' || !ov.videoUrl) continue;
    const rec = mediaCache.get(`webcam:${ov.videoUrl}`);
    const video = rec?.element;
    if (!video || video.readyState < 1) continue;
    const localT = Math.max(0, slideTime - (ov.startTime ?? 0));
    const targetT = computeTargetVideoTime(localT, ov, video.duration);

    if (exactSeek) {
      if (!video.paused) video.pause();
      tasks.push(seekVideoExact(video, targetT));
    } else if (isPlaying) {
      if (Math.abs(video.currentTime - targetT) > MEDIA_CLOCK_DRIFT_THRESHOLD_S && !video.seeking) {
        try {
          video.currentTime = targetT;
        } catch {
          // ignore
        }
      }
      if (video.paused) video.play().catch(() => {});
    } else {
      if (!video.paused) video.pause();
      if (Math.abs(video.currentTime - targetT) > MEDIA_CLOCK_DRIFT_THRESHOLD_S && !video.seeking) {
        try {
          video.currentTime = targetT;
        } catch {
          // ignore
        }
      }
    }
  }

  if (tasks.length > 0) {
    await Promise.all(tasks);
  }
}
