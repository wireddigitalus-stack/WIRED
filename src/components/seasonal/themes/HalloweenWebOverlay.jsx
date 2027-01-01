import React from 'react';

function WebStrand({ d, delay = 1.2, dur = 3.6, thin = false }) {
  return (
    <path
      d={d}
      pathLength="100"
      className={`halloween-web-strand${thin ? ' is-thin' : ''}`}
      style={{ '--web-delay': `${delay}s`, '--web-dur': `${dur}s` }}
    />
  );
}

/**
 * Crisp vector cobwebs + slow-rappelling silhouette spider for the
 * floating Dynamic Island nav and Hero glass dock during October / Halloween.
 */
export default function HalloweenWebOverlay({ variant = 'nav' }) {
  if (variant === 'hero') {
    return (
      <div className="frost-glass-overlay is-halloween-hero" aria-hidden="true">
        {/* Upper-left gothic spiderweb */}
        <svg className="frost-corner-svg hero-tl" viewBox="0 0 210 115" fill="none">
          <defs>
            <radialGradient id="hwBloomTL" cx="0%" cy="0%" r="85%">
              <stop offset="0%" stopColor="#FF7A00" stopOpacity="0.22" />
              <stop offset="45%" stopColor="#FFEE00" stopOpacity="0.07" />
              <stop offset="100%" stopColor="#FF7A00" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="210" height="115" fill="url(#hwBloomTL)" className="frost-bloom-patch" />

          {/* Radial anchor silk strands */}
          <WebStrand d="M 0 0 L 146 14" delay={0.8} dur={2.8} />
          <WebStrand d="M 0 0 L 118 46" delay={1.0} dur={3.0} />
          <WebStrand d="M 0 0 L 82 76" delay={1.2} dur={3.0} />
          <WebStrand d="M 0 0 L 42 98" delay={1.4} dur={2.8} />
          <WebStrand d="M 0 0 L 10 108" delay={1.5} dur={2.6} />

          {/* Concentric scalloped web rings */}
          <WebStrand d="M 38 4 Q 32 14 31 13 Q 22 22 21 21 Q 11 28 11 27 Q 4 30 3 30" delay={2.1} dur={3.2} thin />
          <WebStrand d="M 76 8 Q 62 24 61 24 Q 44 39 43 40 Q 24 51 22 52 Q 8 56 6 58" delay={2.8} dur={3.6} thin />
          <WebStrand d="M 116 11 Q 96 36 93 36 Q 68 58 64 59 Q 36 74 33 76 Q 13 84 8 86" delay={3.5} dur={4.0} thin />
        </svg>

        {/* Upper-right gothic spiderweb */}
        <svg className="frost-corner-svg hero-tr" viewBox="0 0 210 115" fill="none">
          <defs>
            <radialGradient id="hwBloomTR" cx="100%" cy="0%" r="85%">
              <stop offset="0%" stopColor="#FF7A00" stopOpacity="0.22" />
              <stop offset="45%" stopColor="#FFEE00" stopOpacity="0.07" />
              <stop offset="100%" stopColor="#FF7A00" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="210" height="115" fill="url(#hwBloomTR)" className="frost-bloom-patch" />

          <WebStrand d="M 210 0 L 66 15" delay={1.0} dur={2.8} />
          <WebStrand d="M 210 0 L 96 48" delay={1.2} dur={3.0} />
          <WebStrand d="M 210 0 L 130 78" delay={1.4} dur={3.0} />
          <WebStrand d="M 210 0 L 170 98" delay={1.6} dur={2.8} />
          <WebStrand d="M 210 0 L 200 108" delay={1.7} dur={2.6} />

          <WebStrand d="M 172 4 Q 178 14 179 14 Q 188 23 189 22 Q 199 28 200 28 Q 206 31 207 31" delay={2.3} dur={3.2} thin />
          <WebStrand d="M 134 8 Q 148 25 150 25 Q 166 40 168 41 Q 186 52 188 53 Q 202 57 204 59" delay={3.0} dur={3.6} thin />
          <WebStrand d="M 94 12 Q 114 37 118 37 Q 143 59 147 60 Q 174 75 178 77 Q 197 85 202 87" delay={3.7} dur={4.0} thin />
        </svg>
      </div>
    );
  }

  return (
    <div className="frost-glass-overlay is-halloween-nav" aria-hidden="true">
      {/* Left nav cobweb */}
      <svg className="frost-edge-svg nav-left" viewBox="0 0 220 68" fill="none">
        <defs>
          <radialGradient id="hwNavL" cx="0%" cy="0%" r="88%">
            <stop offset="0%" stopColor="#FF7A00" stopOpacity="0.24" />
            <stop offset="42%" stopColor="#FFEE00" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#FF7A00" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="220" height="68" fill="url(#hwNavL)" className="frost-bloom-patch" />

        <WebStrand d="M 0 0 L 132 10" delay={0.8} dur={2.6} />
        <WebStrand d="M 0 0 L 106 32" delay={1.0} dur={2.8} />
        <WebStrand d="M 0 0 L 68 54" delay={1.2} dur={2.8} />
        <WebStrand d="M 0 0 L 28 65" delay={1.4} dur={2.5} />

        <WebStrand d="M 42 3 Q 35 12 34 11 Q 22 18 22 18 Q 10 22 9 22" delay={1.9} dur={3.0} thin />
        <WebStrand d="M 84 6 Q 68 20 67 21 Q 44 33 43 34 Q 20 42 18 43" delay={2.6} dur={3.4} thin />
        <WebStrand d="M 118 9 Q 96 29 94 29 Q 62 47 60 48 Q 28 58 25 60" delay={3.3} dur={3.8} thin />
      </svg>

      {/* Right nav cobweb + tiny rappelling silhouette spider on a silk thread */}
      <svg className="frost-edge-svg nav-right" viewBox="0 0 220 68" fill="none">
        <defs>
          <radialGradient id="hwNavR" cx="100%" cy="0%" r="88%">
            <stop offset="0%" stopColor="#FF7A00" stopOpacity="0.24" />
            <stop offset="42%" stopColor="#FFEE00" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#FF7A00" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="220" height="68" fill="url(#hwNavR)" className="frost-bloom-patch" />

        <WebStrand d="M 220 0 L 90 10" delay={1.0} dur={2.6} />
        <WebStrand d="M 220 0 L 116 32" delay={1.2} dur={2.8} />
        <WebStrand d="M 220 0 L 152 54" delay={1.4} dur={2.8} />
        <WebStrand d="M 220 0 L 192 65" delay={1.6} dur={2.5} />

        <WebStrand d="M 178 3 Q 185 12 186 11 Q 198 18 198 18 Q 210 22 211 22" delay={2.1} dur={3.0} thin />
        <WebStrand d="M 136 6 Q 152 20 153 21 Q 176 33 177 34 Q 200 42 202 43" delay={2.8} dur={3.4} thin />
        <WebStrand d="M 102 9 Q 124 29 126 29 Q 158 47 160 48 Q 192 58 195 60" delay={3.5} dur={3.8} thin />

        {/* Tiny minimalist spider slowly descending on a single silk thread */}
        <g className="halloween-rappelling-spider">
          <line x1="168" y1="0" x2="168" y2="38" stroke="rgba(255, 244, 214, 0.42)" strokeWidth="0.7" />
          <g transform="translate(168, 41)">
            <ellipse cx="0" cy="0" rx="2.6" ry="3.2" fill="#0A0A0F" stroke="rgba(255, 238, 0, 0.5)" strokeWidth="0.6" />
            <circle cx="0" cy="-3.6" r="1.5" fill="#0A0A0F" stroke="rgba(255, 238, 0, 0.45)" strokeWidth="0.5" />
            <path
              d="M -2 -2 L -6 -4 M -2.4 0 L -7 0 M -2 2 L -6 4.5 M 2 -2 L 6 -4 M 2.4 0 L 7 0 M 2 2 L 6 4.5"
              stroke="rgba(255, 240, 200, 0.65)"
              strokeWidth="0.7"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
