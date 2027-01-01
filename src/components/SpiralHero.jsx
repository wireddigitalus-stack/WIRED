import React, { useState, lazy, Suspense } from 'react';
import { Sparkles } from 'lucide-react';

const FrostGlassOverlay = lazy(() => import('./FrostGlassOverlay'));
const HalloweenWebOverlay = lazy(() => import('./seasonal/themes/HalloweenWebOverlay'));

/**
 * Generates a clean, smooth, razor-sharp Tim Burton optical swirl ribbon path.
 * No noisy displacement filter on the spiral curves—pure hypnotic geometry!
 */
function buildCleanBurtonSwirlPath(turns = 7.5, innerR = 6, spacing = 132, thickness = 66, steps = 720) {
  const maxTheta = turns * Math.PI * 2;
  const outerPoints = [];
  const innerPoints = [];
  const b = spacing / (Math.PI * 2);

  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * maxTheta;
    const rCenter = innerR + b * t;
    // Taper gently at the very center so the swirl eye looks like a hand-drawn Tim Burton vortex
    const taper = Math.min(1, t / (Math.PI * 0.85));
    const halfW = (thickness * 0.5) * taper;
    const rOut = rCenter + halfW;
    const rIn = Math.max(0, rCenter - halfW);

    const cos = Math.cos(t);
    const sin = Math.sin(t);

    outerPoints.push(`${(rOut * cos).toFixed(1)},${(rOut * sin).toFixed(1)}`);
    innerPoints.unshift(`${(rIn * cos).toFixed(1)},${(rIn * sin).toFixed(1)}`);
  }

  return `M ${outerPoints.join(' L ')} L ${innerPoints.join(' L ')} Z`;
}

const SWIRL_PATH = buildCleanBurtonSwirlPath(7.5, 4, 134, 68, 720);

export default function SpiralHero({ onScrollToSection, onNavigateTab, seasonalHero }) {
  const [surge, setSurge] = useState(false);

  const triggerSurge = () => {
    setSurge(true);
    setTimeout(() => setSurge(false), 650);
  };

  const seasonalPhase = seasonalHero?.phase || 'off';
  const glassOverlay = seasonalHero?.glassOverlay || null;
  const morphTheme = seasonalHero?.morphTheme || 'newyear';
  const morphLeft = seasonalHero?.morphLeft || 'HAPPY';
  const morphRight = seasonalHero?.morphRight || '2027';
  const isMorphHero = seasonalPhase === 'morph-hero';
  const isCountdown = seasonalPhase === 'countdown';
  const isSettledHoliday = seasonalPhase === 'settled-holiday' || seasonalPhase === 'settled-2027';
  const countdown = seasonalHero?.countdown;
  const isHolidayDay = Boolean(seasonalHero?.isHolidayDay ?? seasonalHero?.isNewYearReached);

  return (
    <section
      className={`site-hero-banner ${surge || isMorphHero ? 'voltage-surge' : ''}`}
      aria-label="Wired Digital Hero Banner"
    >
      <div className="site-banner-viewport">
        {/* Clean, Razor-Sharp Tim Burton Optical Swirl SVG */}
        <svg
          className="site-banner-spiral-svg"
          viewBox="-960 -230 1920 460"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            {/* Crisp diagonal halftone newsprint lines inside the white spiral bands */}
            <pattern
              id="cleanHalftoneLines"
              width="5"
              height="5"
              patternTransform="rotate(35 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <rect width="5" height="5" fill="#F5F5F2" />
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="5"
                stroke="#18181C"
                strokeWidth="1.15"
                strokeOpacity="0.28"
              />
            </pattern>

            {/* Subtle 3D studio vignette so the center lockup pops with iOS depth */}
            <radialGradient id="centerStageShade" cx="50%" cy="50%" r="52%">
              <stop offset="0%" stopColor="#040405" stopOpacity="0.58" />
              <stop offset="42%" stopColor="#040405" stopOpacity="0.18" />
              <stop offset="85%" stopColor="#040405" stopOpacity="0.0" />
              <stop offset="100%" stopColor="#040405" stopOpacity="0.55" />
            </radialGradient>

            {/* Smooth top & bottom vertical fade into #040405 so the swirl never cuts off abruptly */}
            <linearGradient id="swirlVerticalFade" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#040405" stopOpacity="0.96" />
              <stop offset="18%" stopColor="#040405" stopOpacity="0.0" />
              <stop offset="56%" stopColor="#040405" stopOpacity="0.0" />
              <stop offset="82%" stopColor="#040405" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#040405" stopOpacity="1.0" />
            </linearGradient>
          </defs>

          <g>
            <rect x="-980" y="-240" width="1960" height="480" fill="#040405" />

            <g className="swirl-continuous-spin">
              <path d={SWIRL_PATH} fill="url(#cleanHalftoneLines)" />
            </g>

            {/* Center studio depth shade so the iOS glass card & yellow title read with 100% clarity */}
            <rect x="-980" y="-240" width="1960" height="480" fill="url(#centerStageShade)" />
            {/* Smooth vertical fade into the black background at top & bottom */}
            <rect x="-980" y="-240" width="1960" height="480" fill="url(#swirlVerticalFade)" />
          </g>
        </svg>

        {/* Center Stage Lockup: Pure Iconic WIRED ⚡ DIGITAL + creative + intelligent + fast */}
        <div className="site-banner-center-content">
          <div
            className={`ios-hero-glass-Dock${isMorphHero ? ` is-ny-morphing morph-theme-${morphTheme}` : ''}`}
          >
            {glassOverlay === 'frost' && (
              <Suspense fallback={null}>
                <FrostGlassOverlay variant="hero" />
              </Suspense>
            )}
            {glassOverlay === 'halloween' && (
              <Suspense fallback={null}>
                <HalloweenWebOverlay variant="hero" />
              </Suspense>
            )}
            <h1
              className={`hero-title-lockup${isMorphHero ? ` is-morph-2027 morph-theme-${morphTheme}` : ''}`}
              onClick={triggerSurge}
              title="Click for High-Voltage Surge"
            >
              <span className="hero-base-lockup">
                <span className="hero-word">WIRED</span>
                <span className="hero-bolt-wrapper" aria-hidden="true">
                  <svg viewBox="0 0 68 136" className="hero-lightning-svg">
                    <polygon
                      points="46,7 10,79 36,79 24,135 67,61 40,61"
                      fill="#000000"
                    />
                    <polygon
                      points="42,2 6,74 32,74 20,134 64,56 36,56"
                      fill="#FFEE00"
                      stroke="#050505"
                      strokeWidth="2.5"
                    />
                  </svg>
                </span>
                <span className="hero-word">DIGITAL</span>
              </span>

              {/* Visual-only morph overlay: flashes into HAPPY ⚡ 2027 / HAPPY ⚡ HALLOWEEN / HAPPY ⚡ JULY 4TH */}
              <span className={`hero-ny-morph-overlay morph-theme-${morphTheme}`} aria-hidden="true">
                <span className="hero-word hero-word-ny-white">{morphLeft}</span>
                <span className="hero-bolt-wrapper hero-bolt-ny">
                  <svg viewBox="0 0 68 136" className="hero-lightning-svg">
                    <polygon
                      points="46,7 10,79 36,79 24,135 67,61 40,61"
                      fill="#000000"
                    />
                    <polygon
                      points="42,2 6,74 32,74 20,134 64,56 36,56"
                      fill={morphTheme === 'halloween' ? '#FF6B00' : '#FFEE00'}
                      stroke="#050505"
                      strokeWidth="2.5"
                    />
                  </svg>
                </span>
                <span className="hero-word hero-word-ny-yellow">{morphRight}</span>
              </span>
            </h1>

            {/* Signature Slate/iOS Glass Tagline Bar: creative + intelligent + fast */}
            <div className="hero-tagline-bar">
              <span className="tagline-word">creative</span>
              <span className="tagline-plus">+</span>
              <span className="tagline-word">intelligent</span>
              <span className="tagline-plus">+</span>
              <span className="tagline-word">fast</span>
            </div>
          </div>

          {/* Bigger Live Countdown / Final Settled Holiday Card Directly Under Hero Card */}
          {(isCountdown || (isSettledHoliday && seasonalHero?.settledHighlight)) && (
            <div className="hero-seasonal-slot">
              {isCountdown && countdown && (
                <button
                  type="button"
                  className={`wired-ny-countdown-card${morphTheme === 'halloween' ? ' is-halloween' : ''}`}
                  onClick={() => seasonalHero?.onAction?.()}
                  title="Click to preview the holiday celebration animation"
                >
                  <span className="wired-ny-cd-kicker">
                    <Sparkles size={13} className="wired-ny-countdown-icon" />
                    <span>{seasonalHero?.countdownLabel || 'COUNTDOWN TO 2027'}</span>
                    <span className="wired-ny-cd-tz">{seasonalHero?.countdownTz || 'EST'}</span>
                  </span>
                  <span className="wired-ny-cd-units">
                    <span className="wired-ny-cd-box">
                      <strong>{countdown.days}</strong>
                      <small>DAYS</small>
                    </span>
                    <i className="wired-ny-cd-colon">:</i>
                    <span className="wired-ny-cd-box">
                      <strong>{countdown.hours}</strong>
                      <small>HRS</small>
                    </span>
                    <i className="wired-ny-cd-colon">:</i>
                    <span className="wired-ny-cd-box">
                      <strong>{countdown.minutes}</strong>
                      <small>MIN</small>
                    </span>
                    <i className="wired-ny-cd-colon">:</i>
                    <span className="wired-ny-cd-box">
                      <strong>{countdown.seconds}</strong>
                      <small>SEC</small>
                    </span>
                  </span>
                </button>
              )}

              {isSettledHoliday && seasonalHero?.settledHighlight && (
                <button
                  type="button"
                  className={`wired-ny-settled-card theme-${seasonalHero?.seasonId || 'newyear'}`}
                  onClick={() => seasonalHero?.onAction?.()}
                  disabled={!seasonalHero?.onAction}
                  title={
                    seasonalHero?.onAction
                      ? isHolidayDay
                        ? 'Click to replay the celebration'
                        : 'Click to return to the live countdown'
                      : undefined
                  }
                >
                  <Sparkles size={18} className="wired-ny-sparkle-icon" />
                  <span className="wired-ny-settled-copy">
                    {seasonalHero?.settledKicker && (
                      <span className="wired-ny-settled-kicker">{seasonalHero.settledKicker}</span>
                    )}
                    <span className="wired-ny-settled-year">{seasonalHero.settledHighlight}</span>
                  </span>
                  {!isHolidayDay && seasonalHero?.onAction && (
                    <span className="wired-ny-preview-tag">PREVIEW</span>
                  )}
                  <Sparkles size={18} className="wired-ny-sparkle-icon delay" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Positioned Right Below the Header Banner & Directly Above the Video Reel / About Copy */}
      <div className="below-banner-pill-strip">
        <div className="ios-hero-top-pill below-banner-pill">
          <span className="pulse-dot" />
          <span className="m-hide">
            WEBSITE DESIGN, REDESIGN &amp; MODERNIZATION • E-COMMERCE • GENERATIVE SEO (GEO) • CUSTOM AI &amp; DASHBOARDS • FULL-SERVICE MARKETING • VIDEO EDITING
          </span>
          {/* Phone-length version of the same service line */}
          <span className="m-only">
            WEB DESIGN • AI &amp; SEO • MARKETING • VIDEO
          </span>
        </div>
      </div>
    </section>
  );
}
