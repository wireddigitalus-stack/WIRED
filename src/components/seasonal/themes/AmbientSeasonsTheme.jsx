import React, { useEffect } from 'react';

// 1. Appalachian Summer Fireflies (Bristol / Blue Ridge warm #FFEE00 pulsing glow!)
const SUMMER_FIREFLIES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  mobileHidden: i >= 12,
  style: {
    left: `${((i * 37.3 + 5) % 90) + 5}%`,
    top: `${((i * 29.7 + 10) % 78) + 8}%`,
    width: `${3.5 + (i % 3) * 1.4}px`,
    height: `${3.5 + (i % 3) * 1.4}px`,
    '--ff-dur': `${5.5 + (i % 6) * 1.3}s`,
    '--ff-pulse': `${2.4 + (i % 5) * 0.65}s`,
    '--ff-delay': `${-((i * 1.17) % 6)}s`,
    '--ff-dx': `${(i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 12)}px`,
    '--ff-dy': `${(i % 3 === 0 ? -1 : 1) * (14 + (i % 4) * 10)}px`
  }
}));

// 2. Spring Blossom Breeze (poetic warm-white & soft-gold petals)
const SPRING_PETALS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  mobileHidden: i >= 9,
  style: {
    left: `${((i * 41.2 + 3) % 94) + 3}%`,
    width: `${8 + (i % 3) * 2.5}px`,
    height: `${5 + (i % 2) * 1.8}px`,
    background:
      i % 3 === 0
        ? 'linear-gradient(135deg, #FFF7DF 0%, #FFEE99 100%)'
        : 'linear-gradient(135deg, #FFFFFF 0%, #FFE4EC 100%)',
    '--petal-dur': `${11 + (i % 5) * 1.8}s`,
    '--petal-delay': `${-((i * 1.41) % 12)}s`,
    '--petal-sway': `${28 + (i % 4) * 14}px`,
    '--petal-rot': `${(i % 2 === 0 ? 1 : -1) * (240 + (i % 4) * 90)}deg`
  }
}));

// 3. Autumn & Thanksgiving Falling Leaves (burnished copper, amber-gold & maple-crimson)
const AUTUMN_COLORS = [
  'linear-gradient(135deg, #D97706 0%, #F59E0B 100%)',
  'linear-gradient(135deg, #B45309 0%, #EA580C 100%)',
  'linear-gradient(135deg, #991B1B 0%, #DC2626 100%)',
  'linear-gradient(135deg, #FFEE00 0%, #D97706 100%)'
];

const AUTUMN_LEAVES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  mobileHidden: i >= 11,
  style: {
    left: `${((i * 34.8 + 4) % 92) + 4}%`,
    width: `${11 + (i % 3) * 2.5}px`,
    height: `${7.5 + (i % 3) * 1.5}px`,
    background: AUTUMN_COLORS[i % AUTUMN_COLORS.length],
    '--leaf-dur': `${10.5 + (i % 6) * 1.5}s`,
    '--leaf-delay': `${-((i * 1.33) % 11)}s`,
    '--leaf-sway': `${(i % 2 === 0 ? 1 : -1) * (24 + (i % 5) * 10)}px`,
    '--leaf-rot': `${(i % 2 === 0 ? 1 : -1) * (320 + (i % 4) * 110)}deg`
  }
}));

// 4. Valentine's Day (dark-luxury crimson-rose & gold rising embers)
const VALENTINE_EMBERS = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  mobileHidden: i >= 10,
  style: {
    left: `${((i * 36.1 + 4) % 92) + 4}%`,
    width: `${4 + (i % 4) * 2.2}px`,
    height: `${4 + (i % 4) * 2.2}px`,
    background:
      i % 3 === 0
        ? 'radial-gradient(circle, #FFEE00 0%, rgba(255, 238, 0, 0) 75%)'
        : 'radial-gradient(circle, #FF3B6B 0%, rgba(225, 29, 72, 0.35) 48%, rgba(225, 29, 72, 0) 78%)',
    '--ember-dur': `${9 + (i % 6) * 1.5}s`,
    '--ember-delay': `${-((i * 1.27) % 10)}s`,
    '--ember-sway': `${(i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 7)}px`
  }
}));

// 5. St. Patrick's Day (emerald & Wired gold micro-sparkles)
const STPAT_SPARKLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  mobileHidden: i >= 10,
  style: {
    left: `${((i * 39.4 + 4) % 92) + 4}%`,
    top: `${((i * 27.3 + 8) % 74) + 8}%`,
    width: `${3 + (i % 3) * 1.4}px`,
    height: `${3 + (i % 3) * 1.4}px`,
    background: i % 2 === 0 ? '#10B981' : '#FFEE00',
    boxShadow: i % 2 === 0 ? '0 0 10px rgba(16, 185, 129, 0.8)' : '0 0 10px rgba(255, 238, 0, 0.8)',
    '--star-dur': `${2.8 + (i % 5) * 0.65}s`,
    '--star-delay': `${-((i * 0.91) % 3.8)}s`
  }
}));

const META_BY_ID = {
  summer: { label: 'SUMMER FIREFLIES', settledKicker: null, settledHighlight: null },
  spring: { label: 'SPRING BREEZE', settledKicker: null, settledHighlight: null },
  autumn: { label: 'AUTUMN LEAVES', settledKicker: null, settledHighlight: null },
  thanksgiving: {
    label: 'THANKSGIVING',
    settledKicker: 'HAPPY THANKSGIVING',
    settledHighlight: 'GRATEFUL FOR OUR CLIENTS'
  },
  valentines: { label: "VALENTINE'S", settledKicker: null, settledHighlight: null },
  stpatricks: { label: "ST. PATRICK'S", settledKicker: null, settledHighlight: null }
};

export default function AmbientSeasonsTheme({ season, onHeroStateChange, onRegisterControl }) {
  const id = season.id;
  const meta = META_BY_ID[id] || META_BY_ID.summer;

  useEffect(() => {
    onHeroStateChange?.({
      seasonId: id,
      glassOverlay: null,
      phase: meta.settledKicker ? 'settled-holiday' : 'ambient',
      settledKicker: meta.settledKicker,
      settledHighlight: meta.settledHighlight,
      isHolidayDay: true,
      onAction: null
    });
  }, [onHeroStateChange, id, meta.settledKicker, meta.settledHighlight]);

  useEffect(() => {
    onRegisterControl?.({
      label: meta.label,
      isHighlight: id === 'thanksgiving' || id === 'summer',
      onPrimary: null
    });
  }, [onRegisterControl, meta.label, id]);

  return (
    <div className="wired-holiday-snow-layer" aria-hidden="true">
      {id === 'summer' &&
        SUMMER_FIREFLIES.map((ff) => (
          <span
            key={ff.id}
            className={`seasonal-firefly-dot${ff.mobileHidden ? ' snow-desktop-only' : ''}`}
            style={ff.style}
          />
        ))}

      {id === 'spring' &&
        SPRING_PETALS.map((petal) => (
          <span
            key={petal.id}
            className={`seasonal-spring-petal${petal.mobileHidden ? ' snow-desktop-only' : ''}`}
            style={petal.style}
          />
        ))}

      {(id === 'autumn' || id === 'thanksgiving') &&
        AUTUMN_LEAVES.map((leaf) => (
          <span
            key={leaf.id}
            className={`seasonal-autumn-leaf${leaf.mobileHidden ? ' snow-desktop-only' : ''}`}
            style={leaf.style}
          />
        ))}

      {id === 'valentines' &&
        VALENTINE_EMBERS.map((ember) => (
          <span
            key={ember.id}
            className={`halloween-ember-dot is-valentine${ember.mobileHidden ? ' snow-desktop-only' : ''}`}
            style={ember.style}
          />
        ))}

      {id === 'stpatricks' &&
        STPAT_SPARKLES.map((sp) => (
          <span
            key={sp.id}
            className={`seasonal-starlight-dot${sp.mobileHidden ? ' snow-desktop-only' : ''}`}
            style={sp.style}
          />
        ))}
    </div>
  );
}
