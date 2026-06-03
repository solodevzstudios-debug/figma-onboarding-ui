// ─── Icon library ───────────────────────────────────────────
// Every icon is pure SVG so it travels cleanly into Figma
// (paste as SVG) and then into Unreal as a vector / texture.
// Each is sized via the `size` prop; color follows currentColor.

const IconStar = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.5l2.95 6.18 6.8.83-5 4.69 1.32 6.7L12 17.55l-6.07 3.35 1.32-6.7-5-4.69 6.8-.83L12 2.5z" />
  </svg>
);

const IconCoin = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <defs>
      <linearGradient id="coinG" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%"  stopColor="#FFD24D" />
        <stop offset="55%" stopColor="#F7B801" />
        <stop offset="100%" stopColor="#C68900" />
      </linearGradient>
    </defs>
    <circle cx="12" cy="12" r="10" fill="url(#coinG)" />
    <circle cx="12" cy="12" r="10" fill="none" stroke="#8C6500" strokeWidth="0.6" opacity="0.45" />
    <text x="12" y="15.5" textAnchor="middle" fontFamily="Inter, sans-serif"
          fontSize="9" fontWeight="800" fill="#5A3E00">KC</text>
  </svg>
);

const IconDragHandle = ({ width = 36, height = 4 }) => (
  <svg width={width} height={height} viewBox="0 0 36 4" aria-hidden="true">
    <rect width="36" height="4" rx="2" fill="rgba(255,255,255,0.25)" />
  </svg>
);

const IconChevronRight = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m9 6 6 6-6 6" />
  </svg>
);

const IconLock = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 1 1 8 0v3" />
  </svg>
);

const IconInfo = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8h.01M11 12h1v5h1" />
  </svg>
);

// Status-bar glyphs (mobile chrome)
const IconSignal = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 18 12" aria-hidden="true">
    <rect x="0"  y="8" width="3" height="4"  rx="1" fill="currentColor"/>
    <rect x="5"  y="5" width="3" height="7"  rx="1" fill="currentColor"/>
    <rect x="10" y="2" width="3" height="10" rx="1" fill="currentColor"/>
    <rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor" opacity="0.4"/>
  </svg>
);

const IconWifi = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 12" fill="none"
       stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <path d="M1 4.5C3 2.5 5.5 1.5 8 1.5s5 1 7 3"/>
    <path d="M3 7C4.5 5.5 6.2 5 8 5s3.5.5 5 2"/>
    <path d="M5.5 9.5C6.2 8.8 7 8.5 8 8.5s1.8.3 2.5 1"/>
    <circle cx="8" cy="11" r="0.8" fill="currentColor"/>
  </svg>
);

const IconBattery = ({ size = 24 }) => (
  <svg width={size} height={(size * 12) / 24} viewBox="0 0 24 12" aria-hidden="true">
    <rect x="0.5" y="0.5" width="20" height="11" rx="2.5"
          fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    <rect x="21.5" y="3.5" width="1.5" height="5" rx="0.5" fill="currentColor" opacity="0.6" />
    <rect x="2" y="2" width="17" height="8" rx="1.4" fill="currentColor" />
  </svg>
);

Object.assign(window, {
  IconStar, IconCoin, IconDragHandle, IconChevronRight,
  IconLock, IconInfo, IconSignal, IconWifi, IconBattery,
});
