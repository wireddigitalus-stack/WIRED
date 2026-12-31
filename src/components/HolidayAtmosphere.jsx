import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Snowflake, PartyPopper, RotateCcw, X } from 'lucide-react';

// Flip to `false` to manually disable seasonal FX anytime.
export const HOLIDAY_MODE_ENABLED = true;

// Exact Eastern Standard Time (USA — Bristol, TN/VA) schedule:
// - Midnight EST Jan 1, 2027: triggers HAPPY ⚡ 2027 explosion & stays up all first week of January
// - Midnight EST Jan 8, 2027: automatically retires seasonal FX cleanly
const NYE_2027_EST_MS = Date.parse('2027-01-01T00:00:00-05:00');
const FIRST_WEEK_END_EST_MS = Date.parse('2027-01-08T00:00:00-05:00');
const HERO_MORPH_DURATION_MS = 3600;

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

// Larger, richer 30-flake 3-depth luxury winter snowfall (16 shown on mobile via CSS)
const SNOWFLAKES = Array.from({ length: 30 }, (_, i) => {
  const left = ((i * 38.1966 + 3) % 96) + 2;
  const layer = i % 5 === 0 ? 'bokeh' : i % 2 === 0 ? 'mid' : 'far';
  const size =
    layer === 'bokeh'
      ? 13.5 + (i % 3) * 2.4
      : layer === 'mid'
        ? 6.8 + (i % 3) * 1.4
        : 3.6 + (i % 3) * 0.8;
  const duration =
    layer === 'bokeh'
      ? 10.5 + (i % 4) * 1.5
      : layer === 'mid'
        ? 13.5 + (i % 5) * 1.7
        : 17.5 + (i % 6) * 2.0;
  const sway = (i % 2 === 0 ? 1 : -1) * (layer === 'bokeh' ? 34 : layer === 'mid' ? 24 : 14);
  const delay = -((i * 1.61) % duration);
  const opacity = layer === 'bokeh' ? 0.34 : layer === 'mid' ? 0.64 : 0.44;

  return {
    id: i,
    layer,
    mobileHidden: i >= 16,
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

// Pure Wired Digital Yellow & Crisp White metallic confetti palette
const CONFETTI_COLORS = [
  'linear-gradient(135deg, #FFEE00 0%, #FFE436 55%, #FFF9B8 100%)',
  'linear-gradient(135deg, #FFFFFF 0%, #F4F6FA 60%, #FFFFFF 100%)',
  'linear-gradient(135deg, #FFEE00 0%, #F7C900 100%)',
  'linear-gradient(135deg, #FFFFFF 0%, #FFF7CE 100%)'
];

// 24 tasteful continuous yellow & white shimmer confetti pieces (12 on mobile)
// Paired with the larger winter snowfall during the first week of January!
const CONFETTI_PIECES = Array.from({ length: 24 }, (_, i) => {
  const left = ((i * 29.618 + 3) % 95) + 2.5;
  const shape = i % 5 === 0 ? 'diamond' : i % 3 === 0 ? 'square' : 'ribbon';
  const w = shape === 'ribbon' ? 11 + (i % 3) * 2 : shape === 'square' ? 7 : 7.5;
  const h = shape === 'ribbon' ? 4.5 + (i % 2) : w;
  const duration = 7.4 + (i % 7) * 0.95;
  const delay = -((i * 1.49) % duration);
  const sway = (i % 2 === 0 ? 1 : -1) * (18 + (i % 5) * 9);
  const spin = (i % 2 === 0 ? 1 : -1) * (540 + (i % 4) * 180);

  return {
    id: i,
    shape,
    mobileHidden: i >= 12,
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

// 48-shard 360° radial YELLOW & WHITE confetti explosion bursting from behind the hero lockup
const EXPLOSION_SHARDS = Array.from({ length: 48 }, (_, i) => {
  const angleRad = (i / 48) * Math.PI * 2 + (i % 3) * 0.08;
  const ring = i % 3;
  const distX = (ring === 0 ? 46 : ring === 1 ? 33 : 20) + ((i * 5) % 11);
  const distY = (ring === 0 ? 40 : ring === 1 ? 28 : 18) + ((i * 7) % 10);
  const tx = Math.cos(angleRad) * distX;
  const tyPeak = Math.sin(angleRad) * distY - 6;
  const tyEnd = tyPeak + 24 + (i % 5) * 4;
  const shape = i % 4 === 0 ? 'diamond' : i % 3 === 0 ? 'square' : 'ribbon';
  const w = shape === 'ribbon' ? 12 + (i % 3) * 2 : shape === 'square' ? 8 : 8.5;
  const h = shape === 'ribbon' ? 5 : w;
  const rot = (i % 2 === 0 ? 1 : -1) * (480 + (i % 5) * 160);
  const dur = 2.0 + (i % 6) * 0.2;
  const delay = (i % 4) * 0.035;

  return {
    id: i,
    shape,
    mobileHidden: i >= 28,
    style: {
      background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      width: `${w}px`,
      height: `${h}px`,
      '--exp-tx': `${tx.toFixed(1)}vw`,
      '--exp-ty-peak': `${tyPeak.toFixed(1)}vh`,
      '--exp-ty-end': `${tyEnd.toFixed(1)}vh`,
      '--exp-rot': `${rot}deg`,
      '--exp-dur': `${dur.toFixed(2)}s`,
      '--exp-delay': `${delay.toFixed(3)}s`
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

function isUrlPreviewRequested() {
  if (typeof window === 'undefined') return false;
  try {
    return new URLSearchParams(window.location.search).get('newyear') === '2027';
  } catch {
    return false;
  }
}

export default function HolidayAtmosphere({ onHeroStateChange }) {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const urlPreview = isUrlPreviewRequested();
  const isNewYearReached = nowMs >= NYE_2027_EST_MS;
  const isSeasonExpired = nowMs >= FIRST_WEEK_END_EST_MS && !urlPreview;

  // 'countdown' | 'morph-hero' | 'settled-2027' | 'off'
  const [phase, setPhase] = useState(() => {
    if (!HOLIDAY_MODE_ENABLED || typeof window === 'undefined') return 'off';
    const now = Date.now();
    const forcePreview = isUrlPreviewRequested();
    if (now >= FIRST_WEEK_END_EST_MS && !forcePreview) return 'off';
    if (forcePreview) return 'morph-hero';
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return 'off';
    }
    const reached = now >= NYE_2027_EST_MS;
    try {
      const saved = window.sessionStorage.getItem('wd_seasonal_mode_v2');
      if (saved === 'off') return 'off';
      if (saved === 'newyear') return 'settled-2027';
      if (saved === 'countdown' && !reached) return 'countdown';
    } catch {
      // Ignore storage access errors
    }
    return reached ? 'morph-hero' : 'countdown';
  });

  const [explosionKey, setExplosionKey] = useState(() => {
    if (typeof window === 'undefined') return 0;
    const now = Date.now();
    const forcePreview = isUrlPreviewRequested();
    if (now >= FIRST_WEEK_END_EST_MS && !forcePreview) return 0;
    const reached = now >= NYE_2027_EST_MS;
    return reached || forcePreview ? 1 : 0;
  });

  const morphTimerRef = useRef(null);

  const launchCelebrationSequence = useCallback(() => {
    if (morphTimerRef.current) {
      clearTimeout(morphTimerRef.current);
      morphTimerRef.current = null;
    }
    setPhase('morph-hero');
    setExplosionKey((k) => k + 1);
  }, []);

  // Automatically morph back from HAPPY ⚡ 2027 -> WIRED ⚡ DIGITAL + settled HAPPY 2027 badge
  useEffect(() => {
    if (phase !== 'morph-hero') return undefined;
    morphTimerRef.current = setTimeout(() => {
      setPhase('settled-2027');
      morphTimerRef.current = null;
    }, HERO_MORPH_DURATION_MS);
    return () => {
      if (morphTimerRef.current) {
        clearTimeout(morphTimerRef.current);
        morphTimerRef.current = null;
      }
    };
  }, [phase, explosionKey]);

  // Live 1-second tick before Midnight EST + automatic Midnight EST explosion trigger
  // + automatic wind-down after the first week of January (Jan 8 00:00 EST)
  useEffect(() => {
    if (!HOLIDAY_MODE_ENABLED || isSeasonExpired) return undefined;
    const intervalMs = isNewYearReached ? 60000 : 1000;
    const tick = setInterval(() => {
      const current = Date.now();
      setNowMs(current);
      if (current >= FIRST_WEEK_END_EST_MS && !urlPreview) {
        setPhase('off');
        return;
      }
      if (!isNewYearReached && current >= NYE_2027_EST_MS) {
        setPhase((prev) => {
          if (prev !== 'off') {
            setExplosionKey((k) => k + 1);
            return 'morph-hero';
          }
          return prev;
        });
      }
    }, intervalMs);
    return () => clearInterval(tick);
  }, [isNewYearReached, isSeasonExpired, urlPreview]);

  // Persist user's preference for the session
  useEffect(() => {
    if (typeof window === 'undefined' || isSeasonExpired) return;
    try {
      const val = phase === 'off' ? 'off' : phase === 'countdown' ? 'countdown' : 'newyear';
      window.sessionStorage.setItem('wd_seasonal_mode_v2', val);
    } catch {
      // Ignore storage access errors
    }
  }, [phase, isSeasonExpired]);

  // Toggle slowly hazing winter frost on the floating top glass nav & hero glass card
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const active = HOLIDAY_MODE_ENABLED && !isSeasonExpired && phase !== 'off';
    if (active) {
      document.documentElement.setAttribute('data-winter-frost', 'on');
    } else {
      document.documentElement.removeAttribute('data-winter-frost');
    }
    return () => {
      document.documentElement.removeAttribute('data-winter-frost');
    };
  }, [phase, isSeasonExpired]);

  const handlePrimaryToggle = useCallback(() => {
    if (phase === 'off') {
      if (isNewYearReached) {
        launchCelebrationSequence();
      } else {
        setPhase('countdown');
      }
      return;
    }

    if (isNewYearReached) {
      // First week of January: replay the hero explosion + yellow/white confetti on click!
      launchCelebrationSequence();
      return;
    }

    // Before midnight EST: toggle cleanly between Countdown <-> Full 2027 Explosion Preview
    if (phase === 'countdown') {
      launchCelebrationSequence();
    } else {
      if (morphTimerRef.current) {
        clearTimeout(morphTimerRef.current);
        morphTimerRef.current = null;
      }
      setPhase('countdown');
    }
  }, [phase, isNewYearReached, launchCelebrationSequence]);

  const countdown = getCountdownParts(nowMs);

  // Sync live phase & countdown cleanly into SpiralHero
  useEffect(() => {
    if (!onHeroStateChange) return;
    onHeroStateChange({
      phase: HOLIDAY_MODE_ENABLED && !isSeasonExpired ? phase : 'off',
      countdown,
      isNewYearReached,
      onAction: handlePrimaryToggle
    });
  }, [
    onHeroStateChange,
    phase,
    isSeasonExpired,
    countdown.days,
    countdown.hours,
    countdown.minutes,
    countdown.seconds,
    isNewYearReached,
    handlePrimaryToggle
  ]);

  // Reset hero state if component unmounts (e.g. navigating away from Home)
  useEffect(() => {
    return () => {
      onHeroStateChange?.(null);
    };
  }, [onHeroStateChange]);

  if (!HOLIDAY_MODE_ENABLED || isSeasonExpired) return null;

  const isCelebrating = phase === 'morph-hero' || phase === 'settled-2027';
  const showLights = phase !== 'off';
  // Larger luxury snowfall runs both during the countdown AND all first week of January!
  const showSnow = phase !== 'off';

  return (
    <>
      {/* 1. Warm Champagne & Electric-Gold Edison Festoon Lights */}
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

      {/* 2. Larger Luxury Depth-of-Field Winter Snowfall (Countdown + First Week of Jan) */}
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

      {/* 3. Happy 2027 Mode: 360° Center Yellow & White Explosion + Gentle Shimmer Confetti */}
      {isCelebrating && (
        <>
          {explosionKey > 0 && (
            <div key={explosionKey} className="wired-ny-explosion-layer" aria-hidden="true">
              <span className="wired-ny-explosion-flash" />
              {EXPLOSION_SHARDS.map((shard) => (
                <span
                  key={shard.id}
                  className={`wired-ny-explosion-shard shape-${shard.shape}${shard.mobileHidden ? ' confetti-desktop-only' : ''}`}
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

      {/* 4. Bottom-Left Frosted-Glass Control Dock */}
      <div className="wired-holiday-control-dock">
        <button
          type="button"
          className={`wired-holiday-toggle${phase !== 'off' ? ' is-on' : ''}${isCelebrating ? ' is-newyear' : ''}`}
          onClick={handlePrimaryToggle}
          aria-pressed={phase !== 'off'}
          title={
            phase === 'off'
              ? 'Turn on winter frost, snow & 2027 animations'
              : isNewYearReached
                ? 'Replay the Happy 2027 explosion'
                : phase === 'countdown'
                  ? 'Preview the Happy 2027 hero morph & confetti explosion'
                  : 'Return to live 2027 EST countdown & snow'
          }
        >
          {phase === 'off' ? (
            <>
              <Snowflake size={13} />
              <span>{isNewYearReached ? 'HAPPY 2027' : 'WINTER FX'}</span>
            </>
          ) : isNewYearReached ? (
            <>
              <PartyPopper size={13} />
              <span>REPLAY 2027</span>
            </>
          ) : phase === 'countdown' ? (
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

        {phase !== 'off' && (
          <button
            type="button"
            className="wired-holiday-off-btn"
            onClick={() => {
              if (morphTimerRef.current) {
                clearTimeout(morphTimerRef.current);
                morphTimerRef.current = null;
              }
              setPhase('off');
            }}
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
