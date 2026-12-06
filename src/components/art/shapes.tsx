/**
 * Vector product illustrations used across the store.
 * All are decorative-by-default; pass `label` to expose one to assistive tech.
 */

interface ArtProps {
  width?: number | string;
  className?: string;
  label?: string;
}

const a11y = (label?: string) =>
  label ? { role: "img" as const, "aria-label": label } : { "aria-hidden": true as const };

export function Controller({
  body = "#F4F4F5",
  plate = "#0A0A0B",
  width = 230,
  className,
  label,
}: ArtProps & { body?: string; plate?: string }) {
  return (
    <svg viewBox="0 0 420 280" width={width} className={className} {...a11y(label)}>
      <rect x="92" y="42" width="64" height="22" rx="11" fill={body === "#F4F4F5" ? "#E4E4E7" : body} />
      <rect x="264" y="42" width="64" height="22" rx="11" fill={body === "#F4F4F5" ? "#E4E4E7" : body} />
      <path
        d="M110 62 C70 62 42 92 30 152 L12 226 C6 256 32 272 54 258 L122 206 C134 197 142 192 162 192 L258 192 C278 192 286 197 298 206 L366 258 C388 272 414 256 408 226 L390 152 C378 92 350 62 310 62 Z"
        fill={body}
      />
      <path
        d="M110 62 C70 62 42 92 30 152 C60 100 110 84 210 84 C310 84 360 100 390 152 C378 92 350 62 310 62 Z"
        fill="#FFFFFF"
        opacity=".14"
      />
      <path d="M132 62 H288 C298 100 296 160 262 192 H158 C124 160 122 100 132 62 Z" fill={plate} />
      <path d="M160 66 H260 L252 112 H168 Z" fill="#18181B" />
      <path d="M160 66 L168 112 M260 66 L252 112" stroke="#FF5A00" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <circle cx="210" cy="136" r="6" fill="#E4E4E7" />
      <circle cx="165" cy="168" r="24" fill="#050506" stroke="#2A2A2E" strokeWidth="3" />
      <circle cx="165" cy="168" r="14" fill="#1F1F23" />
      <circle cx="255" cy="168" r="24" fill="#050506" stroke="#2A2A2E" strokeWidth="3" />
      <circle cx="255" cy="168" r="14" fill="#1F1F23" />
      <rect x="84" y="98" width="16" height="44" rx="4" fill="#18181B" />
      <rect x="70" y="112" width="44" height="16" rx="4" fill="#18181B" />
      {[
        [328, 99],
        [328, 141],
        [307, 120],
        [349, 120],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="9" fill="#18181B" stroke="#FF5A00" strokeWidth="2" />
      ))}
    </svg>
  );
}

export function GameCase({
  body,
  glow,
  short,
  width = 150,
  className,
  label,
}: ArtProps & { body: string; glow: string; short: string }) {
  return (
    <svg viewBox="0 0 200 260" width={width} className={className} {...a11y(label)}>
      <rect x="30" y="10" width="140" height="240" rx="12" fill={body} />
      <path d="M30 22 a12 12 0 0 1 12 -12 h116 a12 12 0 0 1 12 12 v18 h-140z" fill="#0A0A0B" />
      <text x="46" y="32" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="13">
        PS5
      </text>
      <circle cx="100" cy="128" r="44" fill={glow} />
      <path d="M30 210 L90 160 L130 195 L170 150 V240 a12 12 0 0 1 -12 12 H42 a12 12 0 0 1 -12 -12z" fill="#0A0A0B" opacity=".55" />
      <text x="100" y="236" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="17">
        {short}
      </text>
    </svg>
  );
}

export function Tablet({
  body = "#FF5A00",
  rugged = false,
  width = 210,
  className,
  label,
}: ArtProps & { body?: string; rugged?: boolean }) {
  return (
    <svg viewBox="0 0 260 200" width={width} className={className} {...a11y(label)}>
      <rect x="10" y="10" width="240" height="180" rx="28" fill={body} />
      <rect x="28" y="28" width="204" height="144" rx="14" fill="#1F1F23" />
      <circle cx="182" cy="64" r="16" fill="#FF5A00" />
      <path d="M28 150 Q80 100 120 140 T232 128 V172 H28 Z" fill="#F4F4F5" opacity=".9" />
      {rugged && (
        <>
          <path d="M28 164 Q90 128 140 156 T232 148 V172 H28 Z" fill="#FF5A00" opacity=".8" />
          <path d="M62 62 l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#FF7A2E" />
        </>
      )}
    </svg>
  );
}

export function Headset({
  body = "#FF5A00",
  stroke = "#F4F4F5",
  width = 190,
  className,
  label,
}: ArtProps & { body?: string; stroke?: string }) {
  return (
    <svg viewBox="0 0 260 220" width={width} className={className} {...a11y(label)}>
      <path d="M62 130 C62 40 198 40 198 130" fill="none" stroke={stroke} strokeWidth="14" strokeLinecap="round" />
      <rect x="40" y="108" width="40" height="76" rx="16" fill={body} />
      <rect x="180" y="108" width="40" height="76" rx="16" fill={body} />
      <rect x="44" y="118" width="14" height="56" rx="7" fill="#0A0A0B" opacity=".4" />
    </svg>
  );
}

export function GamesStack({ width = 200, className }: ArtProps) {
  return (
    <svg viewBox="0 0 240 240" width={width} className={className} aria-hidden="true">
      <g transform="rotate(-10 120 120)">
        <rect x="40" y="20" width="110" height="170" rx="10" fill="#FF5A00" />
        <rect x="40" y="20" width="110" height="26" rx="10" fill="#0A0A0B" />
        <circle cx="95" cy="118" r="30" fill="#0A0A0B" opacity=".3" />
      </g>
      <g transform="rotate(8 120 120)">
        <rect x="95" y="40" width="110" height="170" rx="10" fill="#F4F4F5" />
        <rect x="95" y="40" width="110" height="26" rx="10" fill="#0A0A0B" />
        <circle cx="150" cy="138" r="30" fill="#FF5A00" />
      </g>
    </svg>
  );
}

export function GenreCover({ c1, c2, className }: { c1: string; c2: string; className?: string }) {
  return (
    <svg viewBox="0 0 240 330" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
      <rect width="240" height="330" fill={c1} />
      <circle cx="175" cy="92" r="92" fill={c2} opacity=".95" />
      <path d="M0 240 L95 160 L155 220 L240 140 V330 H0 Z" fill="#0A0A0B" opacity=".6" />
    </svg>
  );
}


export function Laptop({ width = 220, className }: ArtProps) {
  return (
    <svg viewBox="0 0 300 190" width={width} className={className} aria-hidden="true">
      <rect x="50" y="8" width="200" height="132" rx="10" fill="#E4E4E7" />
      <rect x="58" y="16" width="184" height="116" rx="4" fill="#121214" />
      <circle cx="196" cy="52" r="16" fill="#FF5A00" />
      <path d="M58 112 Q104 76 140 104 T242 96 V132 H58 Z" fill="#F4F4F5" opacity=".92" />
      <path d="M58 124 Q112 100 160 120 T242 114 V132 H58 Z" fill="#FF5A00" opacity=".85" />
      <path d="M20 146 H280 L292 170 Q292 176 284 176 H16 Q8 176 8 170 Z" fill="#C9C9CE" />
      <rect x="124" y="146" width="52" height="6" rx="3" fill="#A1A1AA" />
    </svg>
  );
}

export function Console({ width = 200, className }: ArtProps) {
  return (
    <svg viewBox="0 0 240 260" width={width} className={className} aria-hidden="true">
      <ellipse cx="120" cy="246" rx="70" ry="9" fill="#000" opacity=".4" />
      <rect x="70" y="20" width="100" height="214" rx="26" fill="#F4F4F5" />
      <rect x="92" y="20" width="56" height="214" rx="12" fill="#0A0A0B" />
      <rect x="116" y="44" width="8" height="150" rx="4" fill="#FF5A00" />
      <rect x="100" y="204" width="40" height="5" rx="2.5" fill="#2A2A2E" />
      <circle cx="120" cy="222" r="4" fill="#FF5A00" />
    </svg>
  );
}