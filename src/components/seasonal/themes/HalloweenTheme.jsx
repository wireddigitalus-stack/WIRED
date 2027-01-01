import React, { useState, useEffect, useCallback, useRef } from 'react';
import { getCountdownPartsTo, getHalloweenEdtMs } from '../../../utils/seasonalEngine';

const HERO_MORPH_DURATION_MS = 3800;

// Gothic amber, electric-yellow & eerie candle-flicker string bulbs
const GOTHIC_PALETTE = [
  { id: 'amber', core: '#FFF3C4', glass: '#FF6B00' },
  { id: 'gold', core: '#FFFBE0', glass: '#FFEE00' },
  { id: 'ember', core: '#FFE7B3', glass: '#FF9500' }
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
      tone: GOTHIC_PALETTE[idx % GOTHIC_PALETTE.length],
      dur: Number((2.4 + ((idx * 5) % 9) * 0.32).toFixed(2)),
      delay: Number((-((idx * 0.91) % 4.5)).toFixed(2))
    });
  }
}

// Gliding bat & raven silhouettes drifting across the Tim Burton swirl hero
const GLIDING_BATS = [
  { id: 0, top: '14%', size: 30, dur: 15, delay: -2, dir: 'ltr', mobileHidden: false },
  { id: 1, top: '26%', size: 22, dur: 19, delay: -8, dir: 'rtl', mobileHidden: false },
  { id: 2, top: '58%', size: 26, dur: 17, delay: -12, dir: 'ltr', mobileHidden: false },
  { id: 3, top: '70%', size: 19, dur: 22, delay: -5, dir: 'rtl', mobileHidden: true },
  { id: 4, top: '38%', size: 34, dur: 16, delay: -10, dir: 'ltr', mobileHidden: true },
  { id: 5, top: '20%', size: 20, dur: 21, delay: -15, dir: 'rtl', mobileHidden: false }
];

// Gentle rising pumpkin-amber & electric-yellow Halloween embers
const HAUNT_EMBERS = Array.from({ length: 24 }, (_, i) => {
  const left = ((i * 37.3 + 4) % 94) + 3;
  const size = 2.6 + (i % 4) * 1.1;
  const dur = 8.5 + (i % 6) * 1.4;
  const delay = -((i * 1.31) % dur);
  const sway = (i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 7);
  const color = i % 3 === 0 ? '#FFEE00' : i % 2 === 0 ? '#FF6B00' : '#FFB020';

  return {
    id: i,
    mobileHidden: i >= 12,
    style: {
      left: `${left.toFixed(1)}%`,
      width: `${size.toFixed(1)}px`,
      height: `${size.toFixed(1)}px`,
      background: color,
      boxShadow: `0 0 10px ${color}`,
      '--ember-dur': `${dur.toFixed(1)}s`,
      '--ember-delay': `${delay.toFixed(2)}s`,
      '--ember-sway': `${sway}px`
    }
  };
});

// 360° Halloween explosion: silhouetted bats + blazing orange & yellow embers
const HAUNT_EXPLOSION_SHARDS = Array.from({ length: 36 }, (_, i) => {
  const angleRad = (i / 36) * Math.PI * 2 + (i % 3) * 0.09;
  const ring = i % 3;
  const distX = (ring === 0 ? 44 : ring === 1 ? 30 : 18) + ((i * 5) % 10);
  const distY = (ring === 0 ? 38 : ring === 1 ? 26 : 16) + ((i * 7) % 10);
  const tx = Math.cos(angleRad) * distX;
  const tyPeak = Math.sin(angleRad) * distY - 8;
  const tyEnd = tyPeak + 16 + (i % 4) * 4;
  const isBat = i % 3 === 0;
  const rot = (i % 2 === 0 ? 1 : -1) * (isBat ? 35 : 420 + (i % 4) * 140);
  const dur = 2.1 + (i % 5) * 0.22;
  const delay = (i % 4) * 0.04;
  const color = i % 2 === 0 ? '#FF6B00' : '#FFEE00';

  return {
    id: i,
    isBat,
    mobileHidden: i >= 20,
    style: {
      ...(isBat
        ? {}
        : {
            width: i % 2 === 0 ? '9px' : '6px',
            height: i % 2 === 0 ? '4.5px' : '6px',
            background: color,
            boxShadow: `0 0 12px ${color}`
          }),
      '--exp-tx': `${tx.toFixed(1)}vw`,
      '--exp-ty-peak': `${tyPeak.toFixed(1)}vh`,
      '--exp-ty-end': `${tyEnd.toFixed(1)}vh`,
      '--exp-rot': `${rot}deg`,
      '--exp-dur': `${dur.toFixed(2)}s`,
      '--exp-delay': `${delay.toFixed(3)}s`
    }
  };
});

// 5 bats fluttering from the top-left Raven nav logo on click during October!
const RAVEN_BURST_BATS = [
  { id: 0, tx: '14vw', ty: '8vh', dur: '1.6s', delay: '0s', size: 22 },
  { id: 1, tx: '22vw', ty: '-2vh', dur: '1.8s', delay: '0.06s', size: 18 },
  { id: 2, tx: '9vw', ty: '18vh', dur: '1.7s', delay: '0.1s', size: 20 },
  { id: 3, tx: '28vw', ty: '14vh', dur: '2.0s', delay: '0.14s', size: 16 },
  { id: 4, tx: '18vw', ty: '24vh', dur: '1.9s', delay: '0.08s', size: 24 }
];

function BatSilhouette({ size = 24, className = '' }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.52)}
      viewBox="0 0 64 34"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M32 10c-2 0-3.5-2.5-5-4-1.5 2.5-2 5-2 6-5-3-12-7-24-4 5 4 7 9 6 14 5-2 10-2 14 1 3-3 6-2 11 4 5-6 8-7 11-4 4-3 9-3 14-1-1-5 1-10 6-14-12-3-19 1-24 4 0-1-.5-3.5-2-6-1.5 1.5-3 4-5 4z" />
    </svg>
  );
}

export default function HalloweenTheme({ season, onHeroStateChange, onRegisterControl }) {
  const targetMs = getHalloweenEdtMs(season.targetYear);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const isHalloweenDay = Boolean(season.isHolidayDay || nowMs >= targetMs);

  // 'countdown' | 'morph-hero' | 'settled'
  const [phase, setPhase] = useState(() => (isHalloweenDay ? 'morph-hero' : 'countdown'));
  const [explosionKey, setExplosionKey] = useState(() => (isHalloweenDay ? 1 : 0));
  const [ravenBurstKey, setRavenBurstKey] = useState(0);
  const morphTimerRef = useRef(null);

  const launchHauntExplosion = useCallback(() => {
    if (morphTimerRef.current) clearTimeout(morphTimerRef.current);
    setPhase('morph-hero');
    setExplosionKey((k) => k + 1);
  }, []);

  // Morph back to WIRED ⚡ DIGITAL after 3.8s and pop the settled HAPPY HALLOWEEN badge
  useEffect(() => {
    if (phase !== 'morph-hero') return undefined;
    morphTimerRef.current = setTimeout(() => {
      setPhase('settled');
      morphTimerRef.current = null;
    }, HERO_MORPH_DURATION_MS);
    return () => {
      if (morphTimerRef.current) clearTimeout(morphTimerRef.current);
    };
  }, [phase, explosionKey]);

  // Live 1-second Halloween countdown (Oct 1 – Oct 30) + automatic Oct 31 midnight EDT trigger
  useEffect(() => {
    if (isHalloweenDay) return undefined;
    const tick = setInterval(() => {
      const current = Date.now();
      setNowMs(current);
      if (current >= targetMs) {
        launchHauntExplosion();
      }
    }, 1000);
    return () => clearInterval(tick);
  }, [isHalloweenDay, targetMs, launchHauntExplosion]);

  // Raven Logo Easter Egg: clicking the top-left Raven emblem during October releases 5 bats!
  useEffect(() => {
    const onRavenClick = () => setRavenBurstKey((k) => k + 1);
    window.addEventListener('wd-raven-click', onRavenClick);
    return () => window.removeEventListener('wd-raven-click', onRavenClick);
  }, []);

  const handleToggle = useCallback(() => {
    if (isHalloweenDay) {
      launchHauntExplosion();
      return;
    }
    if (phase === 'countdown') {
      launchHauntExplosion();
    } else {
      if (morphTimerRef.current) clearTimeout(morphTimerRef.current);
      setPhase('countdown');
    }
  }, [isHalloweenDay, phase, launchHauntExplosion]);

  const countdown = getCountdownPartsTo(targetMs, nowMs);

  // Sync hero morph & under-hero slot into SpiralHero
  useEffect(() => {
    onHeroStateChange?.({
      seasonId: 'halloween',
      glassOverlay: 'halloween',
      phase: phase === 'settled' ? 'settled-holiday' : phase,
      morphTheme: 'halloween',
      morphLeft: 'HAPPY',
      morphRight: 'HALLOWEEN',
      countdownLabel: 'HALLOWEEN IN',
      countdownTz: 'EDT',
      countdown,
      settledKicker: 'HAPPY',
      settledHighlight: 'HALLOWEEN',
      isHolidayDay: isHalloweenDay,
      onAction: handleToggle
    });
  }, [
    onHeroStateChange,
    phase,
    countdown.days,
    countdown.hours,
    countdown.minutes,
    countdown.seconds,
    isHalloweenDay,
    handleToggle
  ]);

  // Register bottom-left dock button label & action
  useEffect(() => {
    onRegisterControl?.({
      label: isHalloweenDay
        ? 'REPLAY HAUNT'
        : phase === 'countdown'
          ? 'PREVIEW HAUNT'
          : 'BACK TO COUNTDOWN',
      isHighlight: phase !== 'countdown',
      onPrimary: handleToggle
    });
  }, [onRegisterControl, isHalloweenDay, phase, handleToggle]);

  return (
    <>
      {/* 1. Candle-Flicker Burnt-Amber & Electric-Yellow Gothic Edison Lights */}
      <div className="wired-holiday-lights-wrap" aria-hidden="true">
        <svg className="wired-holiday-lights-svg" viewBox="0 0 1440 76" preserveAspectRatio="xMidYMin slice">
          <defs>
            <radialGradient id="hwGlowAmber" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.9" />
              <stop offset="42%" stopColor="#FF6B00" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#FF6B00" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="hwGlowGold" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFEE00" stopOpacity="0.86" />
              <stop offset="40%" stopColor="#FFEE00" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#FFEE00" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="hwGlowEmber" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF9500" stopOpacity="0.85" />
              <stop offset="42%" stopColor="#FF9500" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#FF9500" stopOpacity="0" />
            </radialGradient>
          </defs>

          <path d={WIRE_PATH} fill="none" stroke="rgba(255, 180, 90, 0.2)" strokeWidth="1.35" strokeLinecap="round" />
          <path d={WIRE_PATH} fill="none" stroke="rgba(5, 5, 8, 0.9)" strokeWidth="2.2" strokeLinecap="round" transform="translate(0, 1)" />

          {BULBS.map((b) => {
            const gradId =
              b.tone.id === 'amber'
                ? 'url(#hwGlowAmber)'
                : b.tone.id === 'gold'
                  ? 'url(#hwGlowGold)'
                  : 'url(#hwGlowEmber)';
            return (
              <g
                key={b.id}
                transform={`translate(${b.x}, ${b.y}) rotate(${b.tilt})`}
                className="wired-holiday-bulb-group is-candle-flicker"
                style={{ '--bulb-dur': `${b.dur}s`, '--bulb-delay': `${b.delay}s` }}
              >
                <line x1="0" y1="0" x2="0" y2="5" stroke="rgba(255,210,160,0.28)" strokeWidth="1.1" />
                <rect x="-2.1" y="4.5" width="4.2" height="4.2" rx="1" fill="#1e1a22" stroke="rgba(255,107,0,0.38)" strokeWidth="0.5" />
                <circle className="wired-holiday-bulb-halo" cx="0" cy="14" r="19" fill={gradId} />
                <ellipse className="wired-holiday-bulb-glass" cx="0" cy="13.5" rx="3.7" ry="5.3" fill={b.tone.glass} fillOpacity="0.94" />
                <ellipse cx="0" cy="13" rx="1.6" ry="2.6" fill={b.tone.core} />
              </g>
            );
          })}
        </svg>
      </div>

      {/* 2. Gliding Bat & Raven Silhouettes Across the Tim Burton Swirl + Low Moonlit Mist */}
      <div className="halloween-hero-atmosphere" aria-hidden="true">
        <div className="halloween-moonlit-mist" />
        {GLIDING_BATS.map((bat) => (
          <span
            key={bat.id}
            className={`halloween-gliding-bat dir-${bat.dir}${bat.mobileHidden ? ' snow-desktop-only' : ''}`}
            style={{
              top: bat.top,
              '--bat-dur': `${bat.dur}s`,
              '--bat-delay': `${bat.delay}s`
            }}
          >
            <BatSilhouette size={bat.size} className="halloween-bat-wings" />
          </span>
        ))}
      </div>

      {/* 3. Subtle Rising Pumpkin-Amber & Electric-Yellow Embers */}
      <div className="wired-holiday-snow-layer" aria-hidden="true">
        {HAUNT_EMBERS.map((ember) => (
          <span
            key={ember.id}
            className={`halloween-ember-dot${ember.mobileHidden ? ' snow-desktop-only' : ''}`}
            style={ember.style}
          />
        ))}
      </div>

      {/* 4. 360° Halloween Hero Explosion (Lightning Flash + Bats + Glowing Embers) */}
      {explosionKey > 0 && phase !== 'countdown' && (
        <div key={explosionKey} className="wired-ny-explosion-layer" aria-hidden="true">
          <span className="halloween-lightning-flash" />
          {HAUNT_EXPLOSION_SHARDS.map((shard) => (
            <span
              key={shard.id}
              className={`wired-ny-explosion-shard${shard.isBat ? ' is-bat-shard' : ''}${shard.mobileHidden ? ' confetti-desktop-only' : ''}`}
              style={shard.style}
            >
              {shard.isBat && <BatSilhouette size={22} />}
            </span>
          ))}
        </div>
      )}

      {/* 5. Raven Logo Easter Egg Bat Burst (triggers when clicking the Raven nav logo in Oct!) */}
      {ravenBurstKey > 0 && (
        <div key={ravenBurstKey} className="halloween-raven-burst" aria-hidden="true">
          {RAVEN_BURST_BATS.map((b) => (
            <span
              key={b.id}
              className="halloween-raven-burst-bat"
              style={{
                '--rb-tx': b.tx,
                '--rb-ty': b.ty,
                '--rb-dur': b.dur,
                '--rb-delay': b.delay
              }}
            >
              <BatSilhouette size={b.size} />
            </span>
          ))}
        </div>
      )}
    </>
  );
}
