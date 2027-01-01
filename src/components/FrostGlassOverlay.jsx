import React from 'react';

// Crisp, organic frost spotting coordinates (cx, cy, r, opacity, delaySec)
const NAV_LEFT_SPOTS = [
  [12, 10, 2.2, 0.72, 1.2], [20, 7, 1.3, 0.65, 1.6], [28, 13, 1.8, 0.55, 2.1],
  [8, 22, 1.6, 0.62, 1.8], [16, 28, 2.4, 0.45, 2.8], [34, 8, 1.2, 0.68, 2.4],
  [44, 6, 1.7, 0.58, 3.1], [54, 11, 1.1, 0.52, 3.6], [24, 38, 1.3, 0.42, 4.2],
  [10, 44, 2.0, 0.55, 3.8], [18, 54, 1.5, 0.58, 4.5], [32, 58, 1.2, 0.46, 5.1],
  [66, 7, 1.5, 0.54, 4.0], [78, 10, 1.0, 0.48, 4.8], [92, 6, 1.4, 0.46, 5.4],
  [42, 20, 1.1, 0.36, 4.6], [58, 17, 0.9, 0.38, 5.2], [110, 8, 1.2, 0.42, 6.0],
  [128, 6, 1.0, 0.38, 6.5], [148, 9, 1.3, 0.34, 7.1], [7, 34, 1.1, 0.5, 3.3],
  [26, 48, 1.0, 0.35, 5.7], [48, 60, 1.1, 0.34, 6.2], [166, 7, 0.9, 0.3, 7.6]
];

const NAV_RIGHT_SPOTS = [
  [228, 11, 2.1, 0.72, 1.4], [218, 7, 1.4, 0.64, 1.9], [208, 14, 1.7, 0.54, 2.4],
  [232, 24, 1.6, 0.62, 2.0], [222, 31, 2.3, 0.46, 3.0], [200, 8, 1.2, 0.62, 2.7],
  [188, 6, 1.6, 0.56, 3.4], [176, 12, 1.1, 0.5, 3.9], [216, 42, 1.3, 0.42, 4.4],
  [230, 48, 1.9, 0.56, 4.0], [220, 56, 1.4, 0.55, 4.8], [204, 59, 1.2, 0.44, 5.3],
  [162, 7, 1.5, 0.5, 4.3], [148, 10, 1.0, 0.44, 5.0], [134, 6, 1.3, 0.42, 5.6],
  [192, 21, 1.0, 0.36, 4.8], [174, 18, 0.9, 0.34, 5.4], [116, 8, 1.2, 0.38, 6.2],
  [96, 6, 1.0, 0.34, 6.8], [76, 9, 1.2, 0.3, 7.4], [233, 36, 1.1, 0.48, 3.5],
  [210, 51, 1.0, 0.34, 5.9], [186, 60, 1.1, 0.32, 6.5]
];

const HERO_CORNER_SPOTS = [
  [14, 14, 2.4, 0.72, 1.4], [26, 10, 1.5, 0.64, 2.0], [38, 17, 1.9, 0.52, 2.6],
  [10, 30, 1.8, 0.6, 2.2], [20, 42, 2.2, 0.46, 3.1], [52, 9, 1.4, 0.58, 3.3],
  [68, 14, 1.2, 0.48, 3.9], [86, 8, 1.5, 0.46, 4.5], [14, 58, 1.4, 0.46, 4.2],
  [28, 72, 1.2, 0.38, 5.0], [104, 11, 1.2, 0.4, 5.4], [126, 8, 1.1, 0.36, 6.0],
  [44, 32, 1.1, 0.35, 4.7], [60, 26, 0.9, 0.34, 5.3], [10, 82, 1.5, 0.38, 5.8]
];

function CrackPath({ d, delay = 3, dur = 5.5, thin = false }) {
  return (
    <g
      className={`frost-crack-group${thin ? ' is-thin' : ''}`}
      style={{ '--crack-delay': `${delay}s`, '--crack-dur': `${dur}s` }}
    >
      {/* Subtle dark refraction shadow for realistic etched glass depth */}
      <path
        d={d}
        pathLength="100"
        className="frost-crack-shadow"
        transform="translate(0.7, 0.9)"
      />
      {/* Crisp luminous icy-white fracture highlight */}
      <path d={d} pathLength="100" className="frost-crack-line" />
    </g>
  );
}

export default function FrostGlassOverlay({ variant = 'nav' }) {
  if (variant === 'hero') {
    return (
      <div className="frost-glass-overlay is-hero" aria-hidden="true">
        {/* Upper-left hero glass icing & hairline cracks */}
        <svg className="frost-corner-svg hero-tl" viewBox="0 0 210 110" fill="none">
          <defs>
            <radialGradient id="heroFrostBloomTL" cx="0%" cy="0%" r="85%">
              <stop offset="0%" stopColor="#E6F4FF" stopOpacity="0.42" />
              <stop offset="38%" stopColor="#CBE5FF" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#CBE5FF" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="210" height="110" fill="url(#heroFrostBloomTL)" className="frost-bloom-patch" />

          <CrackPath d="M 0 18 L 16 24 L 28 19 L 47 32 L 62 29 L 78 40" delay={2.8} dur={5.8} />
          <CrackPath d="M 28 19 L 36 8 L 49 3" delay={4.2} dur={3.8} thin />
          <CrackPath d="M 47 32 L 42 46 L 54 57" delay={5.1} dur={4.2} thin />
          <CrackPath d="M 62 29 L 75 18 L 94 14" delay={5.8} dur={4.0} thin />
          <CrackPath d="M 14 0 L 22 14 L 13 32 L 24 49 L 17 68" delay={3.6} dur={5.2} thin />

          {HERO_CORNER_SPOTS.map(([cx, cy, r, op, delay], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={r}
              fill="#EFF8FF"
              className="frost-rime-spot"
              style={{ '--spot-op': op, '--spot-delay': `${delay}s` }}
            />
          ))}
        </svg>

        {/* Upper-right hero glass icing & hairline cracks (unique organic branching) */}
        <svg className="frost-corner-svg hero-tr" viewBox="0 0 210 110" fill="none">
          <defs>
            <radialGradient id="heroFrostBloomTR" cx="100%" cy="0%" r="85%">
              <stop offset="0%" stopColor="#E6F4FF" stopOpacity="0.42" />
              <stop offset="38%" stopColor="#CBE5FF" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#CBE5FF" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="210" height="110" fill="url(#heroFrostBloomTR)" className="frost-bloom-patch" />

          <CrackPath d="M 210 22 L 191 27 L 176 20 L 158 34 L 140 31 L 126 42" delay={3.2} dur={5.8} />
          <CrackPath d="M 176 20 L 166 7 L 150 2" delay={4.6} dur={3.8} thin />
          <CrackPath d="M 158 34 L 164 50 L 151 62" delay={5.4} dur={4.2} thin />
          <CrackPath d="M 191 27 L 198 46 L 188 66" delay={4.0} dur={4.8} thin />

          {HERO_CORNER_SPOTS.map(([cx, cy, r, op, delay], i) => (
            <circle
              key={i}
              cx={210 - cx}
              cy={cy + (i % 3) - 1}
              r={r}
              fill="#EFF8FF"
              className="frost-rime-spot"
              style={{ '--spot-op': op, '--spot-delay': `${(delay + 0.35).toFixed(2)}s` }}
            />
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div className="frost-glass-overlay is-nav" aria-hidden="true">
      {/* Left glass edge frost spotting + spreading hairline ice cracks */}
      <svg className="frost-edge-svg nav-left" viewBox="0 0 240 68" fill="none">
        <defs>
          <radialGradient id="navFrostBloomL" cx="0%" cy="20%" r="88%">
            <stop offset="0%" stopColor="#E6F4FF" stopOpacity="0.46" />
            <stop offset="35%" stopColor="#C8E4FF" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#C8E4FF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="240" height="68" fill="url(#navFrostBloomL)" className="frost-bloom-patch" />

        {/* Organic branching frost cracks creeping inward from top-left & left rim */}
        <CrackPath d="M 0 14 L 18 19 L 33 13 L 52 24 L 74 20 L 95 29" delay={2.2} dur={5.5} />
        <CrackPath d="M 33 13 L 44 4 L 62 0" delay={3.8} dur={3.6} thin />
        <CrackPath d="M 52 24 L 46 37 L 60 46" delay={4.6} dur={4.0} thin />
        <CrackPath d="M 74 20 L 89 10 L 112 7" delay={5.4} dur={4.2} thin />
        <CrackPath d="M 0 46 L 16 42 L 29 50 L 45 47 L 58 58" delay={3.4} dur={5.0} thin />
        <CrackPath d="M 18 19 L 11 33 L 22 41" delay={4.2} dur={3.4} thin />

        {/* Frost rime spots & crystalline ice dots */}
        {NAV_LEFT_SPOTS.map(([cx, cy, r, op, delay], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill="#F0F8FF"
            className="frost-rime-spot"
            style={{ '--spot-op': op, '--spot-delay': `${delay}s` }}
          />
        ))}
      </svg>

      {/* Right glass edge frost spotting + spreading hairline ice cracks */}
      <svg className="frost-edge-svg nav-right" viewBox="0 0 240 68" fill="none">
        <defs>
          <radialGradient id="navFrostBloomR" cx="100%" cy="20%" r="88%">
            <stop offset="0%" stopColor="#E6F4FF" stopOpacity="0.46" />
            <stop offset="35%" stopColor="#C8E4FF" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#C8E4FF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="240" height="68" fill="url(#navFrostBloomR)" className="frost-bloom-patch" />

        {/* Distinct right-side fracture branches */}
        <CrackPath d="M 240 16 L 220 21 L 204 14 L 184 26 L 162 22 L 144 31" delay={2.6} dur={5.5} />
        <CrackPath d="M 204 14 L 192 4 L 174 0" delay={4.1} dur={3.6} thin />
        <CrackPath d="M 184 26 L 190 40 L 176 49" delay={5.0} dur={4.0} thin />
        <CrackPath d="M 162 22 L 148 11 L 126 8" delay={5.8} dur={4.2} thin />
        <CrackPath d="M 240 48 L 223 44 L 210 53 L 194 49 L 180 60" delay={3.7} dur={5.0} thin />
        <CrackPath d="M 220 21 L 228 35 L 216 43" delay={4.5} dur={3.4} thin />

        {NAV_RIGHT_SPOTS.map(([cx, cy, r, op, delay], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill="#F0F8FF"
            className="frost-rime-spot"
            style={{ '--spot-op': op, '--spot-delay': `${delay}s` }}
          />
        ))}
      </svg>

      {/* Top center micro-cracks & subtle upper rim frost dusting */}
      <svg className="frost-top-rim-svg" viewBox="0 0 600 26" fill="none" preserveAspectRatio="xMidYMin meet">
        <CrackPath d="M 178 0 L 185 8 L 179 16 L 190 22" delay={6.2} dur={4.4} thin />
        <CrackPath d="M 185 8 L 198 11 L 207 7" delay={7.4} dur={3.5} thin />
        <CrackPath d="M 418 0 L 411 9 L 417 17 L 406 23" delay={6.8} dur={4.4} thin />
        <CrackPath d="M 411 9 L 398 12 L 389 8" delay={8.0} dur={3.5} thin />

        <circle cx="164" cy="5" r="1.3" fill="#F0F8FF" className="frost-rime-spot" style={{ '--spot-op': 0.45, '--spot-delay': '4.8s' }} />
        <circle cx="194" cy="4" r="1.0" fill="#F0F8FF" className="frost-rime-spot" style={{ '--spot-op': 0.42, '--spot-delay': '5.5s' }} />
        <circle cx="268" cy="5" r="1.1" fill="#F0F8FF" className="frost-rime-spot" style={{ '--spot-op': 0.36, '--spot-delay': '6.2s' }} />
        <circle cx="332" cy="4" r="1.2" fill="#F0F8FF" className="frost-rime-spot" style={{ '--spot-op': 0.38, '--spot-delay': '6.6s' }} />
        <circle cx="404" cy="5" r="1.0" fill="#F0F8FF" className="frost-rime-spot" style={{ '--spot-op': 0.44, '--spot-delay': '5.9s' }} />
        <circle cx="436" cy="6" r="1.3" fill="#F0F8FF" className="frost-rime-spot" style={{ '--spot-op': 0.48, '--spot-delay': '5.1s' }} />
      </svg>
    </div>
  );
}
