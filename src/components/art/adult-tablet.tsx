interface AdultTabletArtProps {
  /** Body colour of the tablet. */
  body?: string;
  stylus?: boolean;
  keyboard?: boolean;
  width?: number | string;
  className?: string;
  label?: string;
}

/** Landscape adult tablet illustration, with optional stylus and keyboard case. */
export function AdultTabletArt({
  body = "#E4E4E7",
  stylus = false,
  keyboard = false,
  width = 420,
  className,
  label,
}: AdultTabletArtProps) {
  const a11y = label ? { role: "img" as const, "aria-label": label } : { "aria-hidden": true as const };
  const h = keyboard ? 340 : 300;
  return (
    <svg viewBox={`0 0 460 ${h}`} width={width} className={className} {...a11y}>
      <defs>
        <linearGradient id="at-wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2A1206" />
          <stop offset="1" stopColor="#0E0E10" />
        </linearGradient>
      </defs>
      {keyboard && (
        <g>
          <path d="M6 296 H434 L446 330 H-6 Z" fill="#2A2A2E" />
          <path d="M6 296 H434 L446 330 H-6 Z" fill="none" stroke="#3F3F46" strokeWidth="2" />
          {[0, 1, 2].map((r) => (
            <path key={r} d={`M${34 - r * 3} ${306 + r * 7} H${406 + r * 3}`} stroke="#18181B" strokeWidth="4" strokeLinecap="round" strokeDasharray="22 8" />
          ))}
        </g>
      )}
      <rect x="10" y="20" width="420" height="270" rx="30" fill={body} />
      <rect x="10" y="20" width="420" height="270" rx="30" fill="none" stroke="#FFFFFF" strokeOpacity=".25" strokeWidth="2" />
      <rect x="28" y="38" width="384" height="234" rx="16" fill="url(#at-wall)" />
      <circle cx="338" cy="104" r="36" fill="#FF5A00" />
      <circle cx="338" cy="104" r="56" fill="#FF5A00" opacity=".18" />
      <path d="M28 214 Q96 150 160 196 T296 176 T412 188 V272 H28 Z" fill="#F4F4F5" opacity=".92" />
      <path d="M28 236 Q104 196 176 226 T320 214 T412 226 V272 H28 Z" fill="#FF5A00" opacity=".85" />
      <rect x="52" y="58" width="120" height="14" rx="7" fill="#FFFFFF" opacity=".85" />
      <rect x="52" y="82" width="78" height="10" rx="5" fill="#FFFFFF" opacity=".35" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={52 + i * 46} y="112" width="36" height="36" rx="10" fill={i === 0 ? "#FF5A00" : "#FFFFFF"} opacity={i === 0 ? 1 : 0.18 + i * 0.05} />
      ))}
      <circle cx="220" cy="29" r="3.2" fill="#18181B" opacity=".7" />
      {stylus && (
        <g transform="rotate(7 442 160)">
          <rect x="437" y="70" width="11" height="180" rx="5.5" fill="#F4F4F5" />
          <path d="M437 244 L442.5 270 L448 244 Z" fill="#FF5A00" />
          <rect x="437" y="70" width="11" height="26" rx="5.5" fill="#0A0A0B" opacity=".18" />
        </g>
      )}
    </svg>
  );
}
