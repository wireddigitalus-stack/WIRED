import React, { useState, useEffect, useCallback, useRef } from 'react';
import { getCountdownPartsTo, getNewYearEstMs } from '../../../utils/seasonalEngine';

const HERO_MORPH_DURATION_MS = 3600;

const BULB_PALETTE = [
  { id: 'gold', core: '#FFF9C4', glass: '#FFEE00' },
  { id: 'champagne', core: '#FFF6DE', glass: '#FFD36E' },
  { id: 'ivory', core: '#FFFFFF', glass: '#FFF4D6' }
];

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
    BULBS.push({
      id: idx,
      x: Number(x.toFixed(1)),
      y: Number(y.toFixed(1)),
      tilt: Number(tilt.toFixed(1)),
      tone: BULB_PALETTE[idx % BULB_PALETTE.length],
      dur: Number((3.8 + ((idx * 7) % 11) * 0.24).toFixed(2)),
      delay: Number((-((idx * 1.13) % 5.2)).toFixed(2))
    });
  }
}

// Larger 3-depth luxury winter snowfall (30 desktop / 16 mobile for holidays; lighter 16/8 for ambient winter)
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

// Pure Wired Digital Yellow & Crisp White metallic confetti
const CONFETTI_COLORS = [
  'linear-gradient(135deg, #FFEE00 0%, #FFE436 55%, #FFF9B8 100%)',
  'linear-gradient(135deg, #FFFFFF 0%, #F4F6FA 60%, #FFFFFF 100%)',
  'linear-gradient(135deg, #FFEE00 0%, #F7C900 100%)',
  'linear-gradient(135deg, #FFFFFF 0%, #FFF7CE 100%)'
];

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

export default function WinterHolidayTheme({ season, onHeroStateChange, onRegisterControl }) {
  const modeId = season.id; // 'christmas' | 'nye-countdown' | 'newyear' | 'winter'
  const targetYear = season.targetYear;
  const nyeEstMs = getNewYearEstMs(targetYear);

  const [nowMs, setNowMs] = useState(() => Date.now());
  const isNewYearReached = modeId === 'newyear' || nowMs >= nyeEstMs;

  const [phase, setPhase] = useState(() => {
    if (modeId === 'newyear') return 'morph-hero';
    if (modeId === 'nye-countdown') return nowMs >= nyeEstMs ? 'morph-hero' : 'countdown';
    return 'ambient';
  });

  const [explosionKey, setExplosionKey] = useState(() => (modeId === 'newyear' ? 1 : 0));
  const morphTimerRef = useRef(null);

  const launchCelebration = useCallback(() => {
    if (morphTimerRef.current) clearTimeout(morphTimerRef.current);
    setPhase('morph-hero');
    setExplosionKey((k) => k + 1);
  }, []);

  // Reset phase cleanly when owner switches between christmas / nye-countdown / newyear / winter in Admin
  useEffect(() => {
    if (morphTimerRef.current) clearTimeout(morphTimerRef.current);
    if (modeId === 'newyear') {
      setPhase('morph-hero');
      setExplosionKey((k) => k + 1);
    } else if (modeId === 'nye-countdown') {
      setPhase(Date.now() >= nyeEstMs ? 'morph-hero' : 'countdown');
    } else {
      setPhase('ambient');
    }
  }, [modeId, nyeEstMs]);

  useEffect(() => {
    if (phase !== 'morph-hero') return undefined;
    morphTimerRef.current = setTimeout(() => {
      setPhase('settled-holiday');
      morphTimerRef.current = null;
    }, HERO_MORPH_DURATION_MS);
    return () => {
      if (morphTimerRef.current) clearTimeout(morphTimerRef.current);
    };
  }, [phase, explosionKey]);

  // Live 1-second EST countdown during NYE week + automatic Midnight EST trigger!
  useEffect(() => {
    if (modeId !== 'nye-countdown' || isNewYearReached) return undefined;
    const tick = setInterval(() => {
      const current = Date.now();
      setNowMs(current);
      if (current >= nyeEstMs) {
        launchCelebration();
      }
    }, 1000);
    return () => clearInterval(tick);
  }, [modeId, isNewYearReached, nyeEstMs, launchCelebration]);

  const handlePrimary = useCallback(() => {
    if (modeId === 'newyear' || isNewYearReached) {
      launchCelebration();
      return;
    }
    if (modeId === 'nye-countdown') {
      if (phase === 'countdown') {
        launchCelebration();
      } else {
        if (morphTimerRef.current) clearTimeout(morphTimerRef.current);
        setPhase('countdown');
      }
    }
  }, [modeId, isNewYearReached, phase, launchCelebration]);

  const countdown = getCountdownPartsTo(nyeEstMs, nowMs);

  // Sync hero morph & under-hero slot into SpiralHero
  useEffect(() => {
    const isInteractiveNye = modeId === 'nye-countdown' || modeId === 'newyear';
    onHeroStateChange?.({
      seasonId: modeId,
      glassOverlay: 'frost',
      phase: isInteractiveNye ? phase : 'ambient',
      morphTheme: 'newyear',
      morphLeft: 'HAPPY',
      morphRight: String(targetYear),
      countdownLabel: `COUNTDOWN TO ${targetYear}`,
      countdownTz: 'EST',
      countdown,
      settledKicker: 'HAPPY NEW YEAR',
      settledHighlight: String(targetYear),
      isHolidayDay: isNewYearReached,
      onAction: isInteractiveNye ? handlePrimary : null
    });
  }, [
    onHeroStateChange,
    modeId,
    phase,
    targetYear,
    countdown.days,
    countdown.hours,
    countdown.minutes,
    countdown.seconds,
    isNewYearReached,
    handlePrimary
  ]);

  // Register bottom-left dock label
  useEffect(() => {
    if (modeId === 'newyear' || (modeId === 'nye-countdown' && isNewYearReached)) {
      onRegisterControl?.({
        label: `REPLAY ${targetYear}`,
        isHighlight: true,
        onPrimary: handlePrimary
      });
    } else if (modeId === 'nye-countdown') {
      onRegisterControl?.({
        label: phase === 'countdown' ? `PREVIEW ${targetYear}` : 'BACK TO COUNTDOWN',
        isHighlight: phase !== 'countdown',
        onPrimary: handlePrimary
      });
    } else if (modeId === 'christmas') {
      onRegisterControl?.({
        label: 'HOLIDAY LIGHTS',
        isHighlight: true,
        onPrimary: null
      });
    } else {
      onRegisterControl?.({
        label: 'WINTER FROST',
        isHighlight: false,
        onPrimary: null
      });
    }
  }, [onRegisterControl, modeId, targetYear, isNewYearReached, phase, handlePrimary]);

  const showLights = modeId !== 'winter';
  const showConfetti = phase === 'morph-hero' || phase === 'settled-holiday';
  const activeSnowflakes = modeId === 'winter' ? SNOWFLAKES.slice(0, 16) : SNOWFLAKES;

  return (
    <>
      {showLights && (
        <div className="wired-holiday-lights-wrap" aria-hidden="true">
          <svg className="wired-holiday-lights-svg" viewBox="0 0 1440 76" preserveAspectRatio="xMidYMin slice">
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

            <path d={WIRE_PATH} fill="none" stroke="rgba(255, 255, 255, 0.22)" strokeWidth="1.35" strokeLinecap="round" />
            <path d={WIRE_PATH} fill="none" stroke="rgba(5, 5, 8, 0.85)" strokeWidth="2.2" strokeLinecap="round" transform="translate(0, 1)" />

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
                  style={{ '--bulb-dur': `${b.dur}s`, '--bulb-delay': `${b.delay}s` }}
                >
                  <line x1="0" y1="0" x2="0" y2="5" stroke="rgba(255,255,255,0.28)" strokeWidth="1.1" />
                  <rect x="-2.1" y="4.5" width="4.2" height="4.2" rx="1" fill="#2a2a32" stroke="rgba(255,238,0,0.28)" strokeWidth="0.5" />
                  <circle className="wired-holiday-bulb-halo" cx="0" cy="14" r="18" fill={gradId} />
                  <ellipse className="wired-holiday-bulb-glass" cx="0" cy="13.5" rx="3.7" ry="5.3" fill={b.tone.glass} fillOpacity="0.92" />
                  <ellipse cx="0" cy="13" rx="1.6" ry="2.6" fill={b.tone.core} />
                  <circle cx="-1.3" cy="11.4" r="0.8" fill="#FFFFFF" fillOpacity="0.85" />
                </g>
              );
            })}
          </svg>
        </div>
      )}

      <div className="wired-holiday-snow-layer" aria-hidden="true">
        {activeSnowflakes.map((flake) => (
          <span
            key={flake.id}
            className={`wired-snowflake layer-${flake.layer}${flake.mobileHidden ? ' snow-desktop-only' : ''}`}
            style={flake.style}
          />
        ))}
      </div>

      {showConfetti && (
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
    </>
  );
}
