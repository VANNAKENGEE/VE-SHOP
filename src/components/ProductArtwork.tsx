import { useState } from 'react';
import type { ArtworkVariant } from '../types/store';

interface ProductArtworkProps {
  image?: string;
  artworkVariant: ArtworkVariant;
  alt: string;
  accentHex?: string;
  bodyHex?: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}

function StudioHardwareSvg({
  variant,
  accentHex = '#8b5cf6',
  bodyHex = '#1b2030',
}: {
  variant: ArtworkVariant;
  accentHex?: string;
  bodyHex?: string;
}) {
  if (variant === 'arcade-stick') {
    return (
      <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="arcadeGlow" cx="50%" cy="55%" r="55%">
            <stop offset="0%" stopColor={accentHex} stopOpacity="0.28" />
            <stop offset="100%" stopColor="#080c15" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="deckBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#262c3d" />
            <stop offset="100%" stopColor={bodyHex} />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#arcadeGlow)" />
        {/* Deck shadow */}
        <ellipse cx="200" cy="242" rx="146" ry="20" fill="#000" opacity="0.55" />
        {/* Fightstick housing */}
        <path
          d="M66 116 C66 104 76 96 88 96 L312 96 C324 96 334 104 334 116 L346 212 C346 226 336 236 322 236 L78 236 C64 236 54 226 54 212 Z"
          fill="url(#deckBody)"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1.5"
        />
        {/* Accent trim line */}
        <path
          d="M78 228 L322 228"
          stroke={accentHex}
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.85"
        />
        {/* Joystick well */}
        <circle cx="128" cy="162" r="34" fill="#0d111b" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
        <circle cx="128" cy="162" r="22" fill="#151b29" stroke={accentHex} strokeWidth="2" opacity="0.75" />
        <rect x="124" y="108" width="8" height="54" rx="4" fill="#94a3b8" />
        <circle cx="128" cy="100" r="22" fill={accentHex} />
        <circle cx="121" cy="92" r="7" fill="#ffffff" opacity="0.35" />
        {/* 8 Action buttons */}
        {[
          [202, 146],
          [236, 134],
          [272, 136],
          [306, 148],
          [198, 184],
          [232, 172],
          [268, 174],
          [302, 186],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="14" fill="#0b0f18" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
            <circle
              cx={cx}
              cy={cy}
              r="10"
              fill={idx < 2 ? accentHex : '#1e2536'}
              stroke={idx >= 2 ? accentHex : '#fff'}
              strokeOpacity={idx >= 2 ? 0.55 : 0.35}
              strokeWidth="1.2"
            />
          </g>
        ))}
        {/* Top auxiliary buttons */}
        <rect x="176" y="106" width="16" height="6" rx="3" fill="#475569" />
        <rect x="200" y="106" width="16" height="6" rx="3" fill="#475569" />
        <rect x="224" y="106" width="16" height="6" rx="3" fill={accentHex} opacity="0.8" />
      </svg>
    );
  }

  if (variant === 'formula-rim') {
    return (
      <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="rimGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor={accentHex} stopOpacity="0.28" />
            <stop offset="100%" stopColor="#080c15" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill="url(#rimGlow)" />
        <ellipse cx="200" cy="248" rx="110" ry="16" fill="#000" opacity="0.55" />
        {/* Left & Right Grip Handles */}
        <path
          d="M110 86 C86 92 78 124 78 156 C78 190 90 218 112 224 L132 220 C120 198 116 176 116 154 C116 132 122 110 132 94 Z"
          fill="#181d29"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.5"
        />
        <path
          d="M290 86 C314 92 322 124 322 156 C322 190 310 218 288 224 L268 220 C280 198 284 176 284 154 C284 132 278 110 268 94 Z"
          fill="#181d29"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.5"
        />
        {/* Carbon Center Butterfly Plate */}
        <path
          d="M118 86 L282 86 L276 198 C258 214 234 222 200 222 C166 222 142 214 124 198 Z"
          fill={bodyHex}
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="1.5"
        />
        {/* Telemetry RPM Bar */}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <circle
            key={i}
            cx={152 + i * 12}
            cy="102"
            r="3.2"
            fill={i < 3 ? '#10b981' : i < 6 ? '#22d3ee' : '#8b5cf6'}
          />
        ))}
        {/* OLED Center Readout */}
        <rect x="166" y="114" width="68" height="32" rx="6" fill="#090d16" stroke={accentHex} strokeOpacity="0.6" />
        <text
          x="200"
          y="135"
          textAnchor="middle"
          fill="#e2e8f0"
          fontSize="14"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="600"
        >
          GT · 4
        </text>
        {/* Center Quick-Release Hub */}
        <circle cx="200" cy="176" r="24" fill="#101522" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
        <circle cx="200" cy="176" r="14" fill="#1a2234" stroke={accentHex} strokeWidth="1.5" />
        {/* Rotary Encoders */}
        <circle cx="144" cy="156" r="11" fill="#0e1320" stroke={accentHex} strokeWidth="1.5" />
        <circle cx="256" cy="156" r="11" fill="#0e1320" stroke={accentHex} strokeWidth="1.5" />
        <circle cx="144" cy="128" r="7" fill="#22d3ee" opacity="0.8" />
        <circle cx="256" cy="128" r="7" fill="#8b5cf6" opacity="0.8" />
      </svg>
    );
  }

  if (variant === 'pocket-micro') {
    return (
      <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="microGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor={accentHex} stopOpacity="0.3" />
            <stop offset="100%" stopColor="#080c15" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill="url(#microGlow)" />
        <ellipse cx="200" cy="236" rx="118" ry="16" fill="#000" opacity="0.5" />
        {/* Compact sleek pill-chassis */}
        <rect
          x="84"
          y="96"
          width="232"
          height="118"
          rx="54"
          fill={bodyHex}
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.5"
        />
        {/* Specular highlight arc */}
        <path
          d="M128 104 L272 104"
          stroke={accentHex}
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.8"
        />
        {/* D-Pad left */}
        <rect x="116" y="132" width="38" height="12" rx="4" fill="#0f1522" stroke="rgba(255,255,255,0.14)" />
        <rect x="129" y="119" width="12" height="38" rx="4" fill="#0f1522" stroke="rgba(255,255,255,0.14)" />
        {/* Dual low-profile Hall sticks */}
        <circle cx="164" cy="178" r="18" fill="#0c111c" stroke={accentHex} strokeWidth="2" />
        <circle cx="164" cy="178" r="10" fill="#232c40" />
        <circle cx="236" cy="178" r="18" fill="#0c111c" stroke={accentHex} strokeWidth="2" />
        <circle cx="236" cy="178" r="10" fill="#232c40" />
        {/* Face buttons */}
        {[
          [266, 122],
          [282, 138],
          [266, 154],
          [250, 138],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="7.5"
            fill="#0e1422"
            stroke={idx === 1 ? accentHex : 'rgba(255,255,255,0.22)'}
            strokeWidth="1.4"
          />
        ))}
        {/* Center menu pills */}
        <rect x="184" y="136" width="12" height="4" rx="2" fill="#64748b" />
        <rect x="204" y="136" width="12" height="4" rx="2" fill="#64748b" />
      </svg>
    );
  }

  if (variant === 'acc-dock' || variant === 'acc-sticks' || variant === 'acc-case' || variant === 'acc-dongle') {
    return (
      <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id={`accGlow-${variant}`} cx="50%" cy="55%" r="55%">
            <stop offset="0%" stopColor={accentHex} stopOpacity="0.28" />
            <stop offset="100%" stopColor="#080c15" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="320" height="200" fill={`url(#accGlow-${variant})`} />
        {variant === 'acc-dock' && (
          <g>
            <ellipse cx="160" cy="158" rx="92" ry="14" fill="#000" opacity="0.55" />
            <path d="M88 136 L232 136 L246 154 L74 154 Z" fill="#182032" stroke="rgba(255,255,255,0.16)" />
            <path d="M112 72 L208 72 L222 136 L98 136 Z" fill="#121826" stroke="rgba(255,255,255,0.14)" />
            <rect x="132" y="148" width="56" height="3" rx="1.5" fill={accentHex} />
            <circle cx="148" cy="108" r="4" fill="#eab308" />
            <circle cx="160" cy="108" r="4" fill="#eab308" />
            <circle cx="172" cy="108" r="4" fill="#eab308" />
          </g>
        )}
        {variant === 'acc-sticks' && (
          <g>
            {[96, 160, 224].map((cx, i) => (
              <g key={i}>
                <ellipse cx={cx} cy="148" rx="24" ry="8" fill="#000" opacity="0.5" />
                <rect x={cx - 8} y={96 - i * 8} width="16" height={42 + i * 8} rx="5" fill="#1e273b" />
                <ellipse
                  cx={cx}
                  cy={94 - i * 8}
                  rx="24"
                  ry="12"
                  fill="#141b2a"
                  stroke={accentHex}
                  strokeWidth="2"
                />
                <ellipse cx={cx} cy={94 - i * 8} rx="13" ry="6" fill="#27324a" />
              </g>
            ))}
          </g>
        )}
        {variant === 'acc-case' && (
          <g>
            <ellipse cx="160" cy="158" rx="102" ry="14" fill="#000" opacity="0.55" />
            <rect
              x="70"
              y="52"
              width="180"
              height="100"
              rx="34"
              fill="#171e2d"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1.5"
            />
            <rect
              x="86"
              y="66"
              width="148"
              height="72"
              rx="24"
              fill="#111623"
              stroke={accentHex}
              strokeOpacity="0.45"
              strokeDasharray="6 4"
            />
            <rect x="136" y="42" width="48" height="12" rx="6" fill="#232c40" stroke="rgba(255,255,255,0.14)" />
          </g>
        )}
        {variant === 'acc-dongle' && (
          <g>
            <ellipse cx="160" cy="154" rx="76" ry="12" fill="#000" opacity="0.55" />
            <rect x="144" y="118" width="32" height="24" rx="4" fill="#94a3b8" />
            <rect
              x="128"
              y="52"
              width="64"
              height="72"
              rx="14"
              fill="#171e2f"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1.5"
            />
            <path d="M144 80 L176 80" stroke={accentHex} strokeWidth="3" strokeLinecap="round" />
            <circle cx="160" cy="96" r="5" fill={accentHex} />
          </g>
        )}
      </svg>
    );
  }

  // Default & 'titan-xbox' — sculpted flagship gamepad silhouette
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="padGlow" cx="50%" cy="52%" r="55%">
          <stop offset="0%" stopColor={accentHex} stopOpacity="0.28" />
          <stop offset="100%" stopColor="#080c15" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="padShell" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#262e42" />
          <stop offset="100%" stopColor={bodyHex} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#padGlow)" />
      <ellipse cx="200" cy="246" rx="124" ry="18" fill="#000" opacity="0.55" />
      {/* Asymmetric Pro Controller Chassis */}
      <path
        d="M126 78 C154 72 246 72 274 78 C306 86 328 118 334 166 C338 202 326 234 302 234 C280 234 268 204 252 192 C236 184 164 184 148 192 C132 204 120 234 98 234 C74 234 62 202 66 166 C72 118 94 86 126 78 Z"
        fill="url(#padShell)"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.6"
      />
      {/* Center metallic emblem */}
      <circle cx="200" cy="106" r="12" fill="#0e1420" stroke={accentHex} strokeWidth="2" />
      {/* Left Hall Effect Thumbstick */}
      <circle cx="128" cy="124" r="22" fill="#0c111c" stroke={accentHex} strokeWidth="2.4" />
      <circle cx="128" cy="124" r="13" fill="#232c40" />
      {/* Metallic Faceted D-Pad */}
      <circle cx="158" cy="164" r="18" fill="#101624" stroke="rgba(255,255,255,0.14)" />
      <rect x="146" y="160" width="24" height="8" rx="3" fill="#94a3b8" />
      <rect x="154" y="152" width="8" height="24" rx="3" fill="#94a3b8" />
      {/* Right Hall Effect Thumbstick */}
      <circle cx="242" cy="164" r="22" fill="#0c111c" stroke={accentHex} strokeWidth="2.4" />
      <circle cx="242" cy="164" r="13" fill="#232c40" />
      {/* ABXY Buttons */}
      {[
        [274, 106],
        [292, 124],
        [274, 142],
        [256, 124],
      ].map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r="9"
          fill="#0d1320"
          stroke={idx === 2 ? accentHex : 'rgba(255,255,255,0.22)'}
          strokeWidth="1.4"
        />
      ))}
    </svg>
  );
}

export function ProductArtwork({
  image,
  artworkVariant,
  alt,
  accentHex = '#8b5cf6',
  bodyHex = '#1b2030',
  className = '',
  imageClassName = '',
  priority = false,
}: ProductArtworkProps) {
  const [imgError, setImgError] = useState(false);
  const showPhoto = Boolean(image) && artworkVariant === 'photo' && !imgError;

  return (
    <div
      className={`relative overflow-hidden bg-[#0a0e18] ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle at 50% 45%, ${accentHex}24 0%, rgba(10, 14, 24, 0.96) 72%)`,
      }}
    >
      {showPhoto ? (
        <>
          <img
            src={image}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setImgError(true)}
            className={`h-full w-full object-cover transition-transform duration-300 ease-out ${imageClassName}`}
          />
          {/* Subtle colorway rim tint synced to selected swatch */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mix-blend-screen opacity-25 transition-colors duration-300"
            style={{
              background: `radial-gradient(circle at 75% 20%, ${accentHex} 0%, transparent 58%)`,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#090d17]/75 to-transparent"
          />
        </>
      ) : (
        <div className="flex h-full w-full items-center justify-center p-2">
          <StudioHardwareSvg variant={artworkVariant} accentHex={accentHex} bodyHex={bodyHex} />
        </div>
      )}
    </div>
  );
}
