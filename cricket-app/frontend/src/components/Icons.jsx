// Lightweight inline SVG icon set — keeps the UI icon language consistent
// and avoids relying on emoji rendering across OS/browsers.

const base = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function CricketBallIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M5 7c3 3 11 3 14 0" />
      <path d="M5 17c3-3 11-3 14 0" />
      <path d="M12 3c-2 3-2 15 0 18" />
    </svg>
  );
}

export function FlameIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 2c1 3-2 4-2 7a3 3 0 0 0 6 0c1 1 1.5 2.5 1.5 4a5.5 5.5 0 1 1-11 0C6.5 9 9 7 12 2Z" />
    </svg>
  );
}

export function ChartIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M3 3v18h18" />
      <rect x="7" y="13" width="3" height="5" />
      <rect x="12" y="9" width="3" height="9" />
      <rect x="17" y="5" width="3" height="13" />
    </svg>
  );
}

export function CalendarIcon(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18" />
      <path d="M8 3v4" />
      <path d="M16 3v4" />
    </svg>
  );
}

export function TrophyIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M8 4h8v4a4 4 0 0 1-8 0V4Z" />
      <path d="M8 5H4a3 3 0 0 0 3 3" />
      <path d="M16 5h4a3 3 0 0 1-3 3" />
      <path d="M12 13v3" />
      <path d="M9 21h6" />
      <path d="M10 17h4l1 4H9l1-4Z" />
    </svg>
  );
}

export function SearchIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

export function PinIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 22s7-7.58 7-12.5A7 7 0 0 0 5 9.5C5 14.42 12 22 12 22Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

export function CoinIcon(props) {
  return (
    <svg {...base} {...props}>
      <ellipse cx="12" cy="7" rx="8" ry="4" />
      <path d="M4 7v10c0 2.2 3.6 4 8 4s8-1.8 8-4V7" />
      <path d="M4 12c0 2.2 3.6 4 8 4s8-1.8 8-4" />
    </svg>
  );
}

export function ClockIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </svg>
  );
}

export function DotIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function EmptyIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 10h.01" />
      <path d="M15 10h.01" />
      <path d="M8 16c1.3-1 2.6-1.5 4-1.5s2.7.5 4 1.5" />
    </svg>
  );
}

export function ArrowRightIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}
