import React, { useState, useEffect } from 'react';
import { Snowflake, Sparkles } from 'lucide-react';

// Flip to `false` after the holidays to turn off lights & snowfall site-wide.
export const HOLIDAY_MODE_ENABLED = true;

const BULB_PALETTE = [
  { id: 'gold', core: '#FFF9C4', glass: '#FFEE00', glow: 'rgba(255, 238, 0, 0.72)' },
  { id: 'champagne', core: '#FFF6DE', glass: '#FFD36E', glow: 'rgba(255, 211, 110, 0.68)' },
  { id: 'ivory', core: '#FFFFFF', glass: '#FFF4D6', glow: 'rgba(255, 244, 214, 0.62)' }
];

// Build 4 graceful Edison festoon swags across 0..1440 with mathematically exact bulb positions
const SWAG_COUNT = 4;
const SWAG_W = 1440 / SWAG_COUNT; // 360px per swag
const ANCHOR_Y = 3;
const CONTROL_Y = 64; // dips cleanly to y=33.5 at midpoint

const WIRE_PATH = Array.from({ length: SWAG_COUNT }, (_, i) => {
  const x0 = i * SWAG_W;
  const cx = x0 + SWAG_W / 2;
  const x1 = x0 + SWAG_W;
  return `${i === 0 ? `M ${x0} ${ANCHOR_Y}` : ''} Q ${cx} ${CONTROL_Y} ${x1} ${ANCHOR_Y}`;
}).join(' ');

const BULBS = [];
const BULBS_PER_SWAG = 6;
for (let s = 0; s < SWAG_COUNT; s++) {
  const x0 = s * SWAG_W;
  const cx = x0 + SWAG_W / 2;
  const x1 = x0 + SWAG_W;
  for (let b = 0; b < BULBS_PER_SWAG; b++) {
    const t = (b + 0.5) / BULBS_PER_SWAG;
    const mt = 1 - t;
    const x = mt * mt * x0 + 2 * mt * t * cx + t * t * x1;
    const y = mt * mt * ANCHOR_Y + 2 * mt * t * CONTROL_Y + t * t * ANCHOR_Y;
    // Slight natural gravity tilt along the slope of the wire
    const dy = 2 * mt * (CONTROL_Y - ANCHOR_Y) + 2 * t * (ANCHOR_Y - CONTROL_Y);
    const dx = 2 * mt * (cx - x0) + 2 * t * (x1 - cx);
    const tilt = Math.max(-12, Math.min(12, Math.atan2(dy, dx) * (180 / Math.PI) * 0.32));
    const idx = s * BULBS_PER_SWAG + b;
    const tone = BULB_PALETTE[idx % BULB_PALETTE.length];
    BULBS.push({
      id: idx,
      x: Number(x.toFixed(1)),
      y: Number(y.toFixed(1)),
      tilt: Number(tilt.toFixed(1)),
      tone,
      dur: Number((3.8 + ((idx * 7) % 11) * 0.24).toFixed(2)),
      delay: Number((-((idx * 1.13) % 5.2)).toFixed(2))
    });
  }
}

// Deterministic, ultra-light 26-flake snow field across 3 depth layers (14 shown on mobile via CSS)
const SNOWFLAKES = Array.from({ length: 26 }, (_, i) => {
  // Golden-ratio distribution keeps horizontal spacing organic with zero clustering
  const left = ((i * 38.1966 + 4) % 96) + 2;
  const layer = i % 7 === 0 ? 'bokeh' : i % 3 === 0 ? 'mid' : 'far';
  const size =
    layer === 'bokeh'
      ? 8 + (i % 3) * 1.5
      : layer === 'mid'
        ? 4 + (i % 3) * 0.8
        : 2.2 + (i % 3) * 0.5;
  const duration =
    layer === 'bokeh'
      ? 11 + (i % 4) * 1.6
      : layer === 'mid'
        ? 14 + (i % 5) * 1.8
        : 18 + (i % 6) * 2.1;
  const sway = (i % 2 === 0 ? 1 : -1) * (layer === 'bokeh' ? 28 : layer === 'mid' ? 20 : 12);
  const delay = -((i * 1.73) % duration);
  const opacity =
    layer === 'bokeh'
      ? 0.24
      : layer === 'mid'
        ? 0.52
        : 0.36;

  return {
    id: i,
    layer,
    mobileHidden: i >= 14,
    style: {
      left: `${left.toFixed(2)}%`,
      width: `${size.toFixed(1)}px`,
      height: `${size.toFixed(1)}px`,
      '--snow-dur': `${duration.toFixed(1)}s`,
      '--snow-delay': `${delay.toFixed(2)}s`,
      '--snow-sway': `${sway}px`,
      '--snow-opacity': opacity
    }
  };
});

export default function HolidayAtmosphere() {
  const [enabled, setEnabled] = useState(() => {
    if (!HOLIDAY_MODE_ENABLED || typeof window === 'undefined') return false;
    try {
      const saved = window.sessionStorage.getItem('wd_holiday_fx');
      if (saved === 'off') return false;
    } catch {
      // Ignore storage access errors
    }
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    return true;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.sessionStorage.setItem('wd_holiday_fx', enabled ? 'on' : 'off');
    } catch {
      // Ignore storage access errors
    }
  }, [enabled]);

  if (!HOLIDAY_MODE_ENABLED) return null;

  return (
    <>
      {enabled && (
        <>
          {/* Warm Champagne & Electric-Gold Edison Festoon Lights (framed at top of Home Hero) */}
          <div className="wired-holiday-lights-wrap" aria-hidden="true">
            <svg
              className="wired-holiday-lights-svg"
              viewBox="0 0 1440 76"
              preserveAspectRatio="xMidYMin slice"
            >
              <defs>
                <radialGradient id="wdBulbGlowGold" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFEE00" stopOpacity="0.85" />
                  <stop offset="38%" stopColor="#FFEE00" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#FFEE00" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="wdBulbGlowChampagne" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFD36E" stopOpacity="0.82" />
                  <stop offset="40%" stopColor="#FFD36E" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#FFD36E" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="wdBulbGlowIvory" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFF7E2" stopOpacity="0.78" />
                  <stop offset="42%" stopColor="#FFF7E2" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#FFF7E2" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Delicate matte-charcoal braided cord */}
              <path
                d={WIRE_PATH}
                fill="none"
                stroke="rgba(255, 255, 255, 0.22)"
                strokeWidth="1.35"
                strokeLinecap="round"
              />
              <path
                d={WIRE_PATH}
                fill="none"
                stroke="rgba(5, 5, 8, 0.85)"
                strokeWidth="2.2"
                strokeLinecap="round"
                transform="translate(0, 1)"
              />

              {/* Edison micro-bulbs */}
              {BULBS.map((b) => {
                const gradId =
                  b.tone.id === 'gold'
                    ? 'url(#wdBulbGlowGold)'
                    : b.tone.id === 'champagne'
                      ? 'url(#wdBulbGlowChampagne)'
                      : 'url(#wdBulbGlowIvory)';
                return (
                  <g
                    key={b.id}
                    transform={`translate(${b.x}, ${b.y}) rotate(${b.tilt})`}
                    className="wired-holiday-bulb-group"
                    style={{
                      '--bulb-dur': `${b.dur}s`,
                      '--bulb-delay': `${b.delay}s`
                    }}
                  >
                    {/* Tiny drop lead + brass socket */}
                    <line x1="0" y1="0" x2="0" y2="5" stroke="rgba(255,255,255,0.28)" strokeWidth="1.1" />
                    <rect x="-2.1" y="4.5" width="4.2" height="4.2" rx="1" fill="#2a2a32" stroke="rgba(255,238,0,0.28)" strokeWidth="0.5" />

                    {/* Soft GPU-composited radial halo */}
                    <circle className="wired-holiday-bulb-halo" cx="0" cy="14" r="18" fill={gradId} />

                    {/* Frosted glass Edison teardrop */}
                    <ellipse
                      className="wired-holiday-bulb-glass"
                      cx="0"
                      cy="13.5"
                      rx="3.7"
                      ry="5.3"
                      fill={b.tone.glass}
                      fillOpacity="0.92"
                    />
                    {/* Warm filament core */}
                    <ellipse cx="0" cy="13" rx="1.6" ry="2.6" fill={b.tone.core} />
                    {/* Subtle specular glass glint */}
                    <circle cx="-1.3" cy="11.4" r="0.8" fill="#FFFFFF" fillOpacity="0.85" />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Ultra-Light Pure-CSS Depth-of-Field Falling Snow */}
          <div className="wired-holiday-snow-layer" aria-hidden="true">
            {SNOWFLAKES.map((flake) => (
              <span
                key={flake.id}
                className={`wired-snowflake layer-${flake.layer}${flake.mobileHidden ? ' snow-desktop-only' : ''}`}
                style={flake.style}
              />
            ))}
          </div>
        </>
      )}

      {/* Subtle Frosted-Glass Toggle Pill (bottom-left, opposite WIRED-64 orb) */}
      <button
        type="button"
        className={`wired-holiday-toggle${enabled ? ' is-on' : ''}`}
        onClick={() => setEnabled((prev) => !prev)}
        aria-pressed={enabled}
        title={enabled ? 'Turn off holiday lights & snow' : 'Turn on holiday lights & snow'}
      >
        {enabled ? <Sparkles size={13} /> : <Snowflake size={13} />}
        <span>{enabled ? 'HOLIDAY ON' : 'HOLIDAY OFF'}</span>
      </button>
    </>
  );
}
