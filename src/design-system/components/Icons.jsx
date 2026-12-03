import React from 'react';

export function LvnLogoMark({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="14" fill="#129E69" fillOpacity="0.14" />
      <path
        d="M16 6.5A9.5 9.5 0 1 1 7.6 11.5"
        stroke="#129E69"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M16 6.5A9.5 9.5 0 0 1 25.5 16"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="16" cy="16" r="2.2" fill="#FFFFFF" />
    </svg>
  );
}

export function Icon({ name, size = 16, className = '' }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.85,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
    'aria-hidden': true,
  };

  switch (name) {
    case 'home':
      return (
        <svg {...props}>
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
        </svg>
      );
    case 'folder':
      return (
        <svg {...props}>
          <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
        </svg>
      );
    case 'image':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <circle cx="8.5" cy="9.5" r="1.5" />
          <path d="m21 15-5-5-8 8" />
        </svg>
      );
    case 'grid':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
    case 'phone':
    case 'devices':
      return (
        <svg {...props}>
          <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
          <path d="M10.5 5.5h3" />
        </svg>
      );
    case 'laptop':
      return (
        <svg {...props}>
          <rect x="4" y="5" width="16" height="11" rx="1.8" />
          <path d="M2 19h20" />
        </svg>
      );
    case 'monitor':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="12" rx="1.8" />
          <path d="M12 16v4M8 20h8" />
        </svg>
      );
    case 'tablet':
      return (
        <svg {...props}>
          <rect x="4" y="3" width="16" height="18" rx="2.2" />
          <circle cx="12" cy="18" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'watch':
      return (
        <svg {...props}>
          <rect x="7" y="6" width="10" height="12" rx="3" />
          <path d="M9 6V3h6v3M9 18v3h6v-3" />
        </svg>
      );
    case 'film':
    case 'video':
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="M7 5v14M17 5v14M3 10h4M17 10h4M3 14h4M17 14h4" />
        </svg>
      );
    case 'camera':
      return (
        <svg {...props}>
          <path d="M23 7l-6 4 6 4V7Z" />
          <rect x="2" y="5" width="15" height="14" rx="2.5" />
        </svg>
      );
    case 'settings':
      return (
        <svg {...props}>
          <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
          <circle cx="16" cy="7" r="2" />
          <circle cx="10" cy="17" r="2" />
        </svg>
      );
    case 'undo':
      return (
        <svg {...props}>
          <path d="M9 14 4 9l5-5" />
          <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
        </svg>
      );
    case 'redo':
      return (
        <svg {...props}>
          <path d="m15 14 5-5-5-5" />
          <path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13" />
        </svg>
      );
    case 'search':
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      );
    case 'help':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9.5" />
          <path d="M9.5 9.5a2.5 2.5 0 0 1 4.8.8c0 1.6-2.3 2-2.3 3.4" />
          <circle cx="12" cy="17.2" r="0.6" fill="currentColor" />
        </svg>
      );
    case 'upload':
      return (
        <svg {...props}>
          <path d="M12 15V4M7.5 8.5 12 4l4.5 4.5" />
          <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
        </svg>
      );
    case 'download':
      return (
        <svg {...props}>
          <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5" />
          <path d="M4 17v2a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-2" />
        </svg>
      );
    case 'play':
      return (
        <svg {...props} fill="currentColor" stroke="none">
          <path d="M7 5.2v13.6a1 1 0 0 0 1.5.85l10.8-6.8a1 1 0 0 0 0-1.7L8.5 4.35A1 1 0 0 0 7 5.2Z" />
        </svg>
      );
    case 'pause':
      return (
        <svg {...props} fill="currentColor" stroke="none">
          <rect x="6" y="4.5" width="4.5" height="15" rx="1.2" />
          <rect x="13.5" y="4.5" width="4.5" height="15" rx="1.2" />
        </svg>
      );
    case 'plus':
      return (
        <svg {...props}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      );
    case 'close':
      return (
        <svg {...props}>
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      );
    case 'check':
      return (
        <svg {...props}>
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        </svg>
      );
    case 'chevronDown':
      return (
        <svg {...props}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
    case 'chevronRight':
      return (
        <svg {...props}>
          <path d="m9 6 6 6-6 6" />
        </svg>
      );
    case 'chevronUp':
      return (
        <svg {...props}>
          <path d="m6 15 6-6 6 6" />
        </svg>
      );
    case 'more':
      return (
        <svg {...props} fill="currentColor" stroke="none">
          <circle cx="5" cy="12" r="1.6" />
          <circle cx="12" cy="12" r="1.6" />
          <circle cx="19" cy="12" r="1.6" />
        </svg>
      );
    case 'copy':
      return (
        <svg {...props}>
          <rect x="9" y="9" width="11" height="11" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      );
    case 'trash':
      return (
        <svg {...props}>
          <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
        </svg>
      );
    case 'text':
      return (
        <svg {...props}>
          <path d="M5 6h14M12 6v13M9 19h6" />
        </svg>
      );
    case 'music':
      return (
        <svg {...props}>
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg {...props}>
          <path d="m12 3 1.8 4.8L19 9.5l-5.2 1.7L12 16l-1.8-4.8L5 9.5l5.2-1.7L12 3Z" />
          <path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" />
        </svg>
      );
    case 'layers':
      return (
        <svg {...props}>
          <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
          <path d="m3 12 9 4.5 9-4.5" />
          <path d="m3 16.5 9 4.5 9-4.5" />
        </svg>
      );
    case 'arrowRight':
      return (
        <svg {...props}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
    case 'rotateCcw':
      return (
        <svg {...props}>
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
          <path d="M3 3v5h5" />
        </svg>
      );
    case 'rotateCw':
      return (
        <svg {...props}>
          <path d="M21 12a9 9 0 1 1-3-6.7L21 8" />
          <path d="M21 3v5h-5" />
        </svg>
      );
    case 'chevronLeft':
      return (
        <svg {...props}>
          <path d="m15 6-6 6 6 6" />
        </svg>
      );
    case 'cursor':
      return (
        <svg {...props}>
          <path d="m5 3 13 8-5.6 1.6L10.8 18 5 3Z" />
          <path d="m13 13 5 5" />
        </svg>
      );
    case 'card':
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <path d="M7 10h4M7 14h10" />
        </svg>
      );
    case 'alignLeft':
      return (
        <svg {...props}>
          <path d="M4 6h16M4 12h10M4 18h14" />
        </svg>
      );
    case 'alignCenter':
      return (
        <svg {...props}>
          <path d="M4 6h16M7 12h10M5 18h14" />
        </svg>
      );
    case 'alignRight':
      return (
        <svg {...props}>
          <path d="M4 6h16M10 12h10M6 18h14" />
        </svg>
      );
    case 'wand':
      return (
        <svg {...props}>
          <path d="m15 4-1 2.5L11.5 7.5 14 8.5 15 11l1-2.5 2.5-1L16 6.5 15 4Z" />
          <path d="m4 20 9-9" />
          <path d="m17 14 .7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z" />
        </svg>
      );
    case 'sun':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2v2.4M12 19.6V22M4.93 4.93l1.7 1.7M17.37 17.37l1.7 1.7M2 12h2.4M19.6 12H22M4.93 19.07l1.7-1.7M17.37 6.63l1.7-1.7" />
        </svg>
      );
    case 'moon':
      return (
        <svg {...props}>
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
        </svg>
      );
    case 'record':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4" fill="#ff3b4e" stroke="none" />
        </svg>
      );
    case 'mic':
      return (
        <svg {...props}>
          <rect x="9" y="3" width="6" height="11" rx="3" />
          <path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8" />
        </svg>
      );
    case 'webcam':
      return (
        <svg {...props}>
          <circle cx="12" cy="10" r="6" />
          <circle cx="12" cy="10" r="2.2" />
          <path d="M7 20h10M12 16v4" />
        </svg>
      );
    case 'loupe':
      return (
        <svg {...props}>
          <circle cx="10.5" cy="10.5" r="7" />
          <path d="m20 20-4.2-4.2M10.5 7.5v6M7.5 10.5h6" />
        </svg>
      );
    case 'spotlight':
      return (
        <svg {...props}>
          <rect x="4" y="4" width="16" height="16" rx="3.5" strokeDasharray="3 2" />
          <rect x="8" y="8" width="8" height="8" rx="1.5" />
        </svg>
      );
    case 'blur':
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="M8 9h.01M12 9h.01M16 9h.01M8 12h.01M12 12h.01M16 12h.01M8 15h.01M12 15h.01M16 15h.01" strokeWidth="2.4" />
        </svg>
      );
    case 'keyboard':
      return (
        <svg {...props}>
          <rect x="3" y="6" width="18" height="12" rx="2.5" />
          <path d="M7 10h2M11 10h2M15 10h2M7 14h10" />
        </svg>
      );
    case 'arrowCurve':
      return (
        <svg {...props}>
          <path d="M4 18C6 9 12 6 19 8" />
          <path d="m15.5 4.5 4 3.6-4.5 2.4" />
        </svg>
      );
    case 'captions':
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="M7 12h4M13 12h4M7 15.5h6M15 15.5h2" />
        </svg>
      );
    case 'scissors':
      return (
        <svg {...props}>
          <circle cx="6.5" cy="7.5" r="2.5" />
          <circle cx="6.5" cy="16.5" r="2.5" />
          <path d="M8.5 9.2 19 17M8.5 14.8 19 7" />
        </svg>
      );
    case 'magnet':
      return (
        <svg {...props}>
          <path d="M6 4v7a6 6 0 0 0 12 0V4" />
          <path d="M4 7h4M16 7h4" />
        </svg>
      );
    case 'flag':
      return (
        <svg {...props}>
          <path d="M5 4v17" />
          <path d="M5 5h12l-2.5 4L17 13H5" />
        </svg>
      );
    case 'palette':
      return (
        <svg {...props}>
          <path d="M12 3a9 9 0 1 0 0 18h1.5a2.5 2.5 0 0 0 0-5H12a2 2 0 0 1 0-4h4.5A4.5 4.5 0 0 0 12 3Z" />
          <circle cx="7.5" cy="10.5" r="1" fill="currentColor" stroke="none" />
          <circle cx="10.5" cy="7.5" r="1" fill="currentColor" stroke="none" />
          <circle cx="15" cy="7.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'code':
      return (
        <svg {...props}>
          <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
        </svg>
      );
    case 'cube':
      return (
        <svg {...props}>
          <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
          <path d="M12 12 4 7.5M12 12l8-4.5M12 12v9" />
        </svg>
      );
    case 'volume':
      return (
        <svg {...props}>
          <path d="M11 5 6 9H3v6h3l5 4V5Z" />
          <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
        </svg>
      );
  }
}

/**
 * Clean geometric silhouette matching the Devices page & Add Device modal cards.
 */
export function DeviceSilhouette({ spec, size = 76 }) {
  const color = '#a1a1aa';
  if (spec.type === 'Laptop') {
    return (
      <svg width={size * 1.4} height={size} viewBox="0 0 120 82" fill="none">
        <rect x="16" y="10" width="88" height="56" rx="6" fill={color} />
        <rect x="52" y="13" width="16" height="3.5" rx="1.5" fill="#18181b" />
        <path d="M6 68h108a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4Z" fill="#71717a" />
      </svg>
    );
  }
  if (spec.type === 'Monitor') {
    return (
      <svg width={size * 1.4} height={size} viewBox="0 0 120 86" fill="none">
        <rect x="12" y="8" width="96" height="58" rx="5" fill={color} />
        <rect x="53" y="66" width="14" height="13" fill="#71717a" />
        <rect x="38" y="77" width="44" height="4" rx="2" fill={color} />
      </svg>
    );
  }
  if (spec.type === 'Tablet') {
    const isPort = spec.bodyH > spec.bodyW;
    return isPort ? (
      <svg width={size} height={size} viewBox="0 0 84 84" fill="none">
        <rect x="18" y="6" width="48" height="72" rx="7" fill={color} />
      </svg>
    ) : (
      <svg width={size * 1.3} height={size} viewBox="0 0 108 82" fill="none">
        <rect x="10" y="10" width="88" height="62" rx="7" fill={color} />
      </svg>
    );
  }
  if (spec.type === 'Watch') {
    return (
      <svg width={size} height={size} viewBox="0 0 84 84" fill="none">
        <rect x="31" y="6" width="22" height="16" rx="4" fill="#52525b" />
        <rect x="31" y="62" width="22" height="16" rx="4" fill="#52525b" />
        <rect x="22" y="20" width="40" height="44" rx={spec.round ? 20 : 11} fill={color} />
      </svg>
    );
  }
  if (spec.type === 'Universal') {
    return (
      <svg width={size * 1.35} height={size} viewBox="0 0 112 82" fill="none">
        <rect x="10" y="12" width="92" height="58" rx="8" fill={color} />
        {spec.notch === 'browser' && (
          <>
            <circle cx="20" cy="20" r="2.4" fill="#18181b" />
            <circle cx="28" cy="20" r="2.4" fill="#18181b" />
            <circle cx="36" cy="20" r="2.4" fill="#18181b" />
          </>
        )}
      </svg>
    );
  }
  // Phone or Duo/Fold
  const widePhone = spec.bodyW > spec.bodyH * 0.72;
  if (widePhone) {
    return (
      <svg width={size * 1.2} height={size} viewBox="0 0 104 82" fill="none">
        <rect x="12" y="10" width="80" height="62" rx="9" fill={color} />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 84 84" fill="none">
      <rect x="24" y="6" width="36" height="72" rx="8" fill={color} />
      {spec.notch === 'island' && <rect x="36" y="11" width="12" height="3.2" rx="1.6" fill="#18181b" />}
      {spec.notch === 'punch' && <circle cx="42" cy="12" r="2" fill="#18181b" />}
    </svg>
  );
}
