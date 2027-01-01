import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { Sparkles, PartyPopper, RotateCcw, X } from 'lucide-react';
import { resolveActiveSeason, setOwnerPreviewOverride } from '../../utils/seasonalEngine';

// Strict per-theme dynamic lazy chunks — phones ONLY download the 1 active season/holiday!
const WinterHolidayTheme = lazy(() => import('./themes/WinterHolidayTheme'));
const HalloweenTheme = lazy(() => import('./themes/HalloweenTheme'));
const FireworksTheme = lazy(() => import('./themes/FireworksTheme'));
const AmbientSeasonsTheme = lazy(() => import('./themes/AmbientSeasonsTheme'));

const SESSION_OFF_KEY = 'wd_seasonal_visitor_off_v1';

export default function SeasonalAtmosphere({ onHeroStateChange }) {
  const [season, setSeason] = useState(() => resolveActiveSeason());
  const [visitorOff, setVisitorOff] = useState(() => {
    if (typeof window === 'undefined') return true;
    const active = resolveActiveSeason();
    if (active.isPreview) return false; // Always show when actively previewing a season
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return true;
    try {
      return window.sessionStorage.getItem(SESSION_OFF_KEY) === 'off';
    } catch {
      return false;
    }
  });
  const [controlMeta, setControlMeta] = useState({ label: '', isHighlight: false, onPrimary: null });

  // Re-evaluate EST calendar every minute (catches midnight transitions automatically!)
  // + listen for live owner Admin Dashboard preview switches
  useEffect(() => {
    const syncSeason = () => {
      const next = resolveActiveSeason();
      setSeason((prev) => (prev.id === next.id && prev.isPreview === next.isPreview && prev.targetYear === next.targetYear ? prev : next));
      if (next.isPreview && next.id !== 'off') {
        setVisitorOff(false);
      }
    };
    const interval = setInterval(syncSeason, 60000);
    window.addEventListener('wd-season-override-change', syncSeason);
    return () => {
      clearInterval(interval);
      window.removeEventListener('wd-season-override-change', syncSeason);
    };
  }, []);

  const isActive = Boolean(season.chunk && !visitorOff);

  // Sync glass rim / frost / cobweb attribute on <html> cleanly
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const root = document.documentElement;
    if (!isActive) {
      root.removeAttribute('data-winter-frost');
      root.removeAttribute('data-season-theme');
      return undefined;
    }
    root.setAttribute('data-season-theme', season.id);
    if (season.chunk === 'winter') {
      root.setAttribute('data-winter-frost', 'on');
    } else {
      root.removeAttribute('data-winter-frost');
    }
    return () => {
      root.removeAttribute('data-winter-frost');
      root.removeAttribute('data-season-theme');
    };
  }, [isActive, season.id, season.chunk]);

  // Clear hero state when turned off or unmounting
  useEffect(() => {
    if (!isActive) {
      onHeroStateChange?.(null);
    }
  }, [isActive, onHeroStateChange]);

  useEffect(() => {
    return () => {
      onHeroStateChange?.(null);
    };
  }, [onHeroStateChange]);

  const handleTurnOff = useCallback(() => {
    setVisitorOff(true);
    try {
      window.sessionStorage.setItem(SESSION_OFF_KEY, 'off');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleTurnOn = useCallback(() => {
    setVisitorOff(false);
    try {
      window.sessionStorage.removeItem(SESSION_OFF_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleExitOwnerPreview = useCallback(() => {
    setOwnerPreviewOverride('auto');
  }, []);

  if (!season.chunk) return null;

  const isInteractiveBtn = Boolean(controlMeta.onPrimary);
  const showBackIcon = /BACK TO/i.test(controlMeta.label);

  return (
    <>
      {isActive && (
        <Suspense fallback={null}>
          {season.chunk === 'winter' && (
            <WinterHolidayTheme
              season={season}
              onHeroStateChange={onHeroStateChange}
              onRegisterControl={setControlMeta}
            />
          )}
          {season.chunk === 'halloween' && (
            <HalloweenTheme
              season={season}
              onHeroStateChange={onHeroStateChange}
              onRegisterControl={setControlMeta}
            />
          )}
          {season.chunk === 'fireworks' && (
            <FireworksTheme
              season={season}
              onHeroStateChange={onHeroStateChange}
              onRegisterControl={setControlMeta}
            />
          )}
          {season.chunk === 'ambient' && (
            <AmbientSeasonsTheme
              season={season}
              onHeroStateChange={onHeroStateChange}
              onRegisterControl={setControlMeta}
            />
          )}
        </Suspense>
      )}

      {/* Discreet Bottom-Left Frosted-Glass Seasonal Control Dock */}
      <div className="wired-holiday-control-dock">
        {!isActive ? (
          <button
            type="button"
            className="wired-holiday-toggle"
            onClick={handleTurnOn}
            aria-pressed={false}
            title={`Turn on ${season.label}`}
          >
            <Sparkles size={13} />
            <span>{season.shortLabel} FX</span>
          </button>
        ) : (
          <>
            <button
              type="button"
              className={`wired-holiday-toggle is-on${controlMeta.isHighlight ? ' is-newyear' : ''}${season.id === 'halloween' ? ' is-halloween' : ''}`}
              onClick={isInteractiveBtn ? controlMeta.onPrimary : handleTurnOff}
              aria-pressed={true}
              title={
                isInteractiveBtn
                  ? controlMeta.label
                  : `Turn off ${season.label}`
              }
            >
              {showBackIcon ? (
                <RotateCcw size={12} />
              ) : isInteractiveBtn ? (
                <PartyPopper size={13} />
              ) : (
                <Sparkles size={13} />
              )}
              <span>{controlMeta.label || season.shortLabel}</span>
            </button>

            {season.isPreview && season.previewSource === 'owner' && (
              <button
                type="button"
                className="wired-holiday-toggle"
                onClick={handleExitOwnerPreview}
                title="Exit owner preview and return to automatic EST calendar"
              >
                <span>AUTO</span>
              </button>
            )}

            <button
              type="button"
              className="wired-holiday-off-btn"
              onClick={handleTurnOff}
              aria-label="Turn off seasonal animations"
              title="Turn off seasonal animations"
            >
              <X size={12} />
            </button>
          </>
        )}
      </div>
    </>
  );
}
