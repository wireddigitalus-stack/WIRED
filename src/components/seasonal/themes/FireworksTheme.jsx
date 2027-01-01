import React, { useState, useEffect, useCallback, useRef } from 'react';

const HERO_MORPH_DURATION_MS = 3500;

// Architectural distant sparkler firework shells (pure GPU CSS bursts in upper corners)
const FIREWORK_SHELLS = [
  { id: 0, left: '14%', top: '24%', color: '#FFEE00', dur: 4.4, delay: 0.4, mobileHidden: false },
  { id: 1, left: '84%', top: '22%', color: '#FFFFFF', dur: 4.8, delay: 1.6, mobileHidden: false },
  { id: 2, left: '26%', top: '16%', color: '#FF3B5C', dur: 5.2, delay: 2.8, mobileHidden: false },
  { id: 3, left: '74%', top: '18%', color: '#4F9EFF', dur: 5.0, delay: 3.6, mobileHidden: true },
  { id: 4, left: '10%', top: '42%', color: '#FFFFFF', dur: 5.6, delay: 2.1, mobileHidden: true },
  { id: 5, left: '90%', top: '38%', color: '#FFEE00', dur: 4.6, delay: 0.9, mobileHidden: false }
];

const SHELL_RAYS = Array.from({ length: 12 }, (_, i) => i * 30);

// 360° July 4th hero explosion shards (Electric Gold, White, Crimson, Cobalt)
const JULY4_COLORS = ['#FFEE00', '#FFFFFF', '#FF3B5C', '#4F9EFF'];
const JULY4_EXPLOSION_SHARDS = Array.from({ length: 40 }, (_, i) => {
  const angleRad = (i / 40) * Math.PI * 2 + (i % 3) * 0.07;
  const ring = i % 3;
  const distX = (ring === 0 ? 45 : ring === 1 ? 31 : 19) + ((i * 5) % 10);
  const distY = (ring === 0 ? 38 : ring === 1 ? 26 : 16) + ((i * 7) % 10);
  const color = JULY4_COLORS[i % JULY4_COLORS.length];
  return {
    id: i,
    mobileHidden: i >= 22,
    style: {
      width: i % 2 === 0 ? '9px' : '5px',
      height: i % 2 === 0 ? '4px' : '5px',
      background: color,
      boxShadow: `0 0 12px ${color}`,
      '--exp-tx': `${(Math.cos(angleRad) * distX).toFixed(1)}vw`,
      '--exp-ty-peak': `${(Math.sin(angleRad) * distY - 6).toFixed(1)}vh`,
      '--exp-ty-end': `${(Math.sin(angleRad) * distY + 18).toFixed(1)}vh`,
      '--exp-rot': `${(i % 2 === 0 ? 1 : -1) * (420 + (i % 4) * 140)}deg`,
      '--exp-dur': `${(1.9 + (i % 5) * 0.22).toFixed(2)}s`,
      '--exp-delay': `${((i % 4) * 0.035).toFixed(3)}s`
    }
  };
});

// Subtle Memorial Day floating starlight glints
const MEMORIAL_STARS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  mobileHidden: i >= 10,
  style: {
    left: `${((i * 37.7 + 4) % 92) + 4}%`,
    top: `${((i * 23.1 + 8) % 68) + 8}%`,
    width: `${2.5 + (i % 3) * 1.1}px`,
    height: `${2.5 + (i % 3) * 1.1}px`,
    background: i % 3 === 0 ? '#FFEE00' : i % 3 === 1 ? '#FFFFFF' : '#7CB2FF',
    '--star-dur': `${3.2 + (i % 5) * 0.7}s`,
    '--star-delay': `${-((i * 0.87) % 4)}s`
  }
}));

export default function FireworksTheme({ season, onHeroStateChange, onRegisterControl }) {
  const isJuly4 = season.id === 'july4';
  const [phase, setPhase] = useState(() => (isJuly4 ? 'morph-hero' : 'settled-holiday'));
  const [explosionKey, setExplosionKey] = useState(() => (isJuly4 ? 1 : 0));
  const morphTimerRef = useRef(null);

  const launchFireworks = useCallback(() => {
    if (morphTimerRef.current) clearTimeout(morphTimerRef.current);
    setPhase('morph-hero');
    setExplosionKey((k) => k + 1);
  }, []);

  useEffect(() => {
    if (morphTimerRef.current) clearTimeout(morphTimerRef.current);
    if (isJuly4) {
      setPhase('morph-hero');
      setExplosionKey((k) => k + 1);
    } else {
      setPhase('settled-holiday');
    }
  }, [isJuly4]);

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

  useEffect(() => {
    onHeroStateChange?.({
      seasonId: season.id,
      glassOverlay: null,
      phase,
      morphTheme: 'july4',
      morphLeft: 'HAPPY',
      morphRight: 'JULY 4TH',
      settledKicker: isJuly4 ? 'HAPPY' : 'MEMORIAL DAY',
      settledHighlight: isJuly4 ? '4TH OF JULY' : 'HONORING ALL WHO SERVED',
      isHolidayDay: true,
      onAction: isJuly4 ? launchFireworks : null
    });
  }, [onHeroStateChange, season.id, phase, isJuly4, launchFireworks]);

  useEffect(() => {
    onRegisterControl?.({
      label: isJuly4 ? 'REPLAY FIREWORKS' : 'MEMORIAL DAY',
      isHighlight: isJuly4,
      onPrimary: isJuly4 ? launchFireworks : null
    });
  }, [onRegisterControl, isJuly4, launchFireworks]);

  return (
    <>
      {isJuly4 ? (
        <>
          <div className="seasonal-fireworks-stage" aria-hidden="true">
            {FIREWORK_SHELLS.map((shell) => (
              <div
                key={shell.id}
                className={`seasonal-fw-shell${shell.mobileHidden ? ' snow-desktop-only' : ''}`}
                style={{
                  left: shell.left,
                  top: shell.top,
                  '--fw-color': shell.color,
                  '--fw-dur': `${shell.dur}s`,
                  '--fw-delay': `${shell.delay}s`
                }}
              >
                {SHELL_RAYS.map((deg) => (
                  <span key={deg} className="seasonal-fw-ray" style={{ '--ray-deg': `${deg}deg` }} />
                ))}
              </div>
            ))}
          </div>

          {explosionKey > 0 && (
            <div key={explosionKey} className="wired-ny-explosion-layer" aria-hidden="true">
              <span className="wired-ny-explosion-flash" />
              {JULY4_EXPLOSION_SHARDS.map((shard) => (
                <span
                  key={shard.id}
                  className={`wired-ny-explosion-shard${shard.mobileHidden ? ' confetti-desktop-only' : ''}`}
                  style={shard.style}
                />
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="wired-holiday-snow-layer" aria-hidden="true">
          {MEMORIAL_STARS.map((star) => (
            <span
              key={star.id}
              className={`seasonal-starlight-dot${star.mobileHidden ? ' snow-desktop-only' : ''}`}
              style={star.style}
            />
          ))}
        </div>
      )}
    </>
  );
}
