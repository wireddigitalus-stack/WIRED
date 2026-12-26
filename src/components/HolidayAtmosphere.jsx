import React, { useState, useEffect, useCallback } from 'react';
import { Snowflake, Sparkles, PartyPopper, RotateCcw, X } from 'lucide-react';

// Flip to `false` after the New Year season to disable seasonal FX site-wide.
export const HOLIDAY_MODE_ENABLED = true;

// Exact Midnight Eastern Standard Time (USA — Bristol, TN/VA): Jan 1, 2027 00:00:00 EST (UTC-5)
const NYE_2027_EST_MS = Date.parse('2027-01-01T00:00:00-05:00');

const BULB_PALETTE = [
  { id: 'gold', core: '#FFF9C4', glass: '#FFEE00' },
  { id: 'champagne', core: '#FFF6DE', glass: '#FFD36E' },
  { id: 'ivory', core: '#FFFFFF', glass: '#FFF4D6' }
];

// 4 graceful Edison festoon swags across 0..1440 with mathematically exact bulb positions
const SWAG_COUNT = 4;
const SWAG_W = 1440 / SWAG_COUNT;
const ANCHOR_Y = 3;
const CONTROL_Y = 64;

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

// Ultra-light 26-flake snow field across 3 depth layers (14 shown on mobile via CSS)
const SNOWFLAKES = Array.from({ length: 26 }, (_, i) => {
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
  const opacity = layer === 'bokeh' ? 0.24 : layer === 'mid' ? 0.52 : 0.36;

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

// Luxury metallic foil confetti palette (Wired Gold, Champagne, Brushed Silver, Starlight White)
const CONFETTI_COLORS = [
  'linear-gradient(135deg, #FFEE00 0%, #FFE047 55%, #FFF9B8 100%)',
  'linear-gradient(135deg, #FFD36E 0%, #F4B942 55%, #FFF3C4 100%)',
  'linear-gradient(135deg, #E8ECF4 0%, #B8C2D6 55%, #FFFFFF 100%)',
  'linear-gradient(135deg, #FFFFFF 0%, #FFF6DA 100%)',
  'linear-gradient(135deg, #FFEE00 0%, #D4A100 100%)'
];

// 34 continuous GPU confetti pieces (18 on mobile via CSS)
const CONFETTI_PIECES = Array.from({ length: 34 }, (_, i) => {
  const left = ((i * 29.618 + 3) % 95) + 2.5;
  const shape = i % 5 === 0 ? 'diamond' : i % 3 === 0 ? 'square' : 'ribbon';
  const w = shape === 'ribbon' ? 10 + (i % 3) * 2 : shape === 'square' ? 6.5 : 7;
  const h = shape === 'ribbon' ? 4 + (i % 2) : w;
  const duration = 6.8 + (i % 7) * 0.95;
  const delay = -((i * 1.37) % duration);
  const sway = (i % 2 === 0 ? 1 : -1) * (18 + (i % 5) * 9);
  const spin = (i % 2 === 0 ? 1 : -1) * (540 + (i % 4) * 180);

  return {
    id: i,
    shape,
    mobileHidden: i >= 18,
    style: {
      left: `${left.toFixed(2)}%`,
      width: `${w}px`,
      height: `${h}px`,
      background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      '--cf-dur': `${duration.toFixed(2)}s`,
      '--cf-delay': `${delay.toFixed(2)}s`,
      '--cf-sway': `${sway}px`,
      '--cf-spin': `${spin}deg`
    }
  };
});

// Celebratory opening confetti fountain burst (24 shards from left & right upper corners)
const BURST_SHARDS = Array.from({ length: 24 }, (_, i) => {
  const fromLeft = i % 2 === 0;
  const spreadIdx = Math.floor(i / 2); // 0..11 per side
  const tx = (fromLeft ? 1 : -1) * (12 + ((spreadIdx * 7) % 34)); // vw travel
  const peakY = -(10 + (spreadIdx % 5) * 5); // vh upward arc
  const endY = 58 + (spreadIdx % 6) * 9; // vh final settle
  const rot = (fromLeft ? 1 : -1) * (420 + (spreadIdx % 4) * 180);
  const dur = 1.95 + (spreadIdx % 5) * 0.22;
  const delay = (spreadIdx % 4) * 0.06;

  return {
    id: i,
    fromLeft,
    style: {
      left: fromLeft ? '4%' : '96%',
      background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      width: i % 3 === 0 ? '7px' : '11px',
      height: i % 3 === 0 ? '7px' : '4.5px',
      '--burst-tx': `${tx}vw`,
      '--burst-peak-y': `${peakY}vh`,
      '--burst-end-y': `${endY}vh`,
      '--burst-rot': `${rot}deg`,
      '--burst-dur': `${dur.toFixed(2)}s`,
      '--burst-delay': `${delay.toFixed(2)}s`
    }
  };
});

function getCountdownParts(nowMs) {
  const diff = Math.max(0, NYE_2027_EST_MS - nowMs);
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return {
    reached: diff === 0,
    days: pad(days),
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds)
  };
}

export default function HolidayAtmosphere() {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const isNewYearReached = nowMs >= NYE_2027_EST_MS;

  // 'holiday' (snow + live EST countdown) | 'newyear' (Happy 2027 + metallic confetti) | 'off'
  const [mode, setMode] = useState(() => {
    if (!HOLIDAY_MODE_ENABLED || typeof window === 'undefined') return 'off';
    const reached = Date.now() >= NYE_2027_EST_MS;
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('newyear') === '2027') return 'newyear';
    } catch {
      // Ignore URL parse errors
    }
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return 'off';
    }
    try {
      const saved = window.sessionStorage.getItem('wd_seasonal_mode');
      if (saved === 'off') return 'off';
      if (saved === 'newyear') return 'newyear';
      if (saved === 'holiday' && !reached) return 'holiday';
    } catch {
      // Ignore storage access errors
    }
    return reached ? 'newyear' : 'holiday';
  });

  const [burstKey, setBurstKey] = useState(() => (Date.now() >= NYE_2027_EST_MS ? 1 : 0));

  const triggerBurst = useCallback(() => {
    setBurstKey((k) => k + 1);
  }, []);

  // Live 1-second tick before Midnight EST + automatic midnight EST flip to Happy 2027!
  useEffect(() => {
    if (!HOLIDAY_MODE_ENABLED || isNewYearReached) return undefined;
    const tick = setInterval(() => {
      const current = Date.now();
      setNowMs(current);
      if (current >= NYE_2027_EST_MS) {
        setMode((prev) => {
          if (prev !== 'off') {
            setBurstKey((k) => k + 1);
            return 'newyear';
          }
          return prev;
        });
      }
    }, 1000);
    return () => clearInterval(tick);
  }, [isNewYearReached]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.sessionStorage.setItem('wd_seasonal_mode', mode);
    } catch {
      // Ignore storage access errors
    }
  }, [mode]);

  if (!HOLIDAY_MODE_ENABLED) return null;

  const countdown = getCountdownParts(nowMs);
  const showLights = mode === 'holiday' || mode === 'newyear';
  const showSnow = mode === 'holiday';
  const showNewYear = mode === 'newyear';

  const handlePrimaryToggle = () => {
    if (mode === 'off') {
      if (isNewYearReached) {
        setMode('newyear');
        triggerBurst();
      } else {
        setMode('holiday');
      }
      return;
    }

    if (isNewYearReached) {
      // After midnight EST: toggle Happy 2027 off/on cleanly
      setMode('off');
      return;
    }

    // Before midnight EST: instant toggle between Countdown Preview <-> Happy 2027 Celebration!
    if (mode === 'holiday') {
      setMode('newyear');
      triggerBurst();
    } else {
      setMode('holiday');
    }
  };

  return (
    <>
      {/* 1. Warm Champagne & Electric-Gold Edison Festoon Lights (both Holiday & New Year) */}
      {showLights && (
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
                  <line x1="0" y1="0" x2="0" y2="5" stroke="rgba(255,255,255,0.28)" strokeWidth="1.1" />
                  <rect
                    x="-2.1"
                    y="4.5"
                    width="4.2"
                    height="4.2"
                    rx="1"
                    fill="#2a2a32"
                    stroke="rgba(255,238,0,0.28)"
                    strokeWidth="0.5"
                  />
                  <circle className="wired-holiday-bulb-halo" cx="0" cy="14" r="18" fill={gradId} />
                  <ellipse
                    className="wired-holiday-bulb-glass"
                    cx="0"
                    cy="13.5"
                    rx="3.7"
                    ry="5.3"
                    fill={b.tone.glass}
                    fillOpacity="0.92"
                  />
                  <ellipse cx="0" cy="13" rx="1.6" ry="2.6" fill={b.tone.core} />
                  <circle cx="-1.3" cy="11.4" r="0.8" fill="#FFFFFF" fillOpacity="0.85" />
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {/* 2. Hero Stage Ribbon: Live 2027 EST Countdown OR Animated HAPPY 2027 Celebration Pill */}
      {showLights && (
        <div className="wired-ny-stage-ribbon">
          {showNewYear ? (
            <button
              type="button"
              className="wired-ny-celebration-pill"
              onClick={handlePrimaryToggle}
              title={
                isNewYearReached
                  ? 'Happy New Year 2027 from Wired Digital!'
                  : 'Previewing Happy 2027 — click to return to live countdown'
              }
            >
              <Sparkles size={14} className="wired-ny-sparkle-icon" />
              <span className="wired-ny-kicker">HAPPY NEW YEAR</span>
              <span className="wired-ny-year-glow">2027</span>
              {!isNewYearReached && <span className="wired-ny-preview-tag">PREVIEW</span>}
              <Sparkles size={14} className="wired-ny-sparkle-icon delay" />
            </button>
          ) : (
            <button
              type="button"
              className="wired-ny-countdown-pill"
              onClick={handlePrimaryToggle}
              title="Click to preview the Happy 2027 confetti celebration"
            >
              <Sparkles size={12} className="wired-ny-countdown-icon" />
              <span className="wired-ny-cd-label">2027 IN</span>
              <span className="wired-ny-cd-clock">
                <span>
                  {countdown.days}
                  <small>D</small>
                </span>
                <i className="wired-ny-cd-sep">:</i>
                <span>
                  {countdown.hours}
                  <small>H</small>
                </span>
                <i className="wired-ny-cd-sep">:</i>
                <span>
                  {countdown.minutes}
                  <small>M</small>
                </span>
                <i className="wired-ny-cd-sep">:</i>
                <span>
                  {countdown.seconds}
                  <small>S</small>
                </span>
              </span>
              <span className="wired-ny-cd-tz">EST</span>
            </button>
          )}
        </div>
      )}

      {/* 3A. Holiday Mode: Ultra-Light Pure-CSS Depth-of-Field Falling Snow */}
      {showSnow && (
        <div className="wired-holiday-snow-layer" aria-hidden="true">
          {SNOWFLAKES.map((flake) => (
            <span
              key={flake.id}
              className={`wired-snowflake layer-${flake.layer}${flake.mobileHidden ? ' snow-desktop-only' : ''}`}
              style={flake.style}
            />
          ))}
        </div>
      )}

      {/* 3B. Happy 2027 Mode: Celebratory Opening Burst + Continuous Metallic Foil Confetti */}
      {showNewYear && (
        <>
          {burstKey > 0 && (
            <div key={burstKey} className="wired-ny-burst-layer" aria-hidden="true">
              {BURST_SHARDS.map((shard) => (
                <span
                  key={shard.id}
                  className="wired-ny-burst-shard"
                  style={shard.style}
                />
              ))}
            </div>
          )}

          <div className="wired-ny-confetti-layer" aria-hidden="true">
            {CONFETTI_PIECES.map((piece) => (
              <span
                key={piece.id}
                className={`wired-confetti-piece shape-${piece.shape}${piece.mobileHidden ? ' confetti-desktop-only' : ''}`}
                style={piece.style}
              />
            ))}
          </div>
        </>
      )}

      {/* 4. Bottom-Left Frosted-Glass Control Dock (Preview 2027 <-> Back to Countdown + Off) */}
      <div className="wired-holiday-control-dock">
        <button
          type="button"
          className={`wired-holiday-toggle${mode !== 'off' ? ' is-on' : ''}${showNewYear ? ' is-newyear' : ''}`}
          onClick={handlePrimaryToggle}
          aria-pressed={mode !== 'off'}
          title={
            mode === 'off'
              ? 'Turn on seasonal animations'
              : isNewYearReached
                ? 'Toggle Happy 2027 celebration'
                : mode === 'holiday'
                  ? 'Preview Happy 2027 confetti & animation'
                  : 'Switch back to Holiday snow & live 2027 EST countdown'
          }
        >
          {mode === 'off' ? (
            <>
              <Snowflake size={13} />
              <span>{isNewYearReached ? 'HAPPY 2027' : 'HOLIDAY FX'}</span>
            </>
          ) : isNewYearReached ? (
            <>
              <PartyPopper size={13} />
              <span>HAPPY 2027 ON</span>
            </>
          ) : mode === 'holiday' ? (
            <>
              <PartyPopper size={13} />
              <span>PREVIEW 2027</span>
            </>
          ) : (
            <>
              <RotateCcw size={12} />
              <span>BACK TO COUNTDOWN</span>
            </>
          )}
        </button>

        {mode !== 'off' && (
          <button
            type="button"
            className="wired-holiday-off-btn"
            onClick={() => setMode('off')}
            aria-label="Turn off seasonal animations"
            title="Turn off seasonal animations"
          >
            <X size={12} />
          </button>
        )}
      </div>
    </>
  );
}
