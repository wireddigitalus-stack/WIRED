// ============================================================================
// WIRED DIGITAL — PERPETUAL AUTOMATIC SEASONS & HOLIDAYS ENGINE (US EASTERN)
// Zero external dependencies • < 1 KB • Works forever (2026, 2027, 2028+)
// ============================================================================

export const SEASONAL_ENGINE_ENABLED = true;
export const OWNER_PREVIEW_STORAGE_KEY = 'wd_owner_season_preview_v1';

export const SEASONAL_CATALOG = [
  {
    id: 'halloween',
    chunk: 'halloween',
    label: 'Halloween — The Burton Haunt',
    shortLabel: 'HALLOWEEN',
    badge: 'VIP FAVORITE',
    window: 'Oct 1 – Oct 31',
    kind: 'holiday'
  },
  {
    id: 'newyear',
    chunk: 'winter',
    label: 'New Year Celebration',
    shortLabel: 'NEW YEAR',
    badge: 'AUTO MIDNIGHT EST',
    window: 'Jan 1 – Jan 7',
    kind: 'holiday'
  },
  {
    id: 'nye-countdown',
    chunk: 'winter',
    label: "New Year's Countdown + Frost",
    shortLabel: 'NYE COUNTDOWN',
    badge: 'LIVE EST CLOCK',
    window: 'Dec 26 – Dec 31',
    kind: 'holiday'
  },
  {
    id: 'christmas',
    chunk: 'winter',
    label: 'Christmas Lights & Frosted Glass',
    shortLabel: 'CHRISTMAS',
    badge: 'EDISON + ICE',
    window: 'Dec 1 – Dec 25',
    kind: 'holiday'
  },
  {
    id: 'july4',
    chunk: 'fireworks',
    label: 'Independence Day (July 4th)',
    shortLabel: 'JULY 4TH',
    badge: 'FIREWORKS',
    window: 'Jul 1 – Jul 5',
    kind: 'holiday'
  },
  {
    id: 'thanksgiving',
    chunk: 'ambient',
    label: 'Thanksgiving Week',
    shortLabel: 'THANKSGIVING',
    badge: 'AMBER LIGHTS',
    window: '4th Thu Week (Nov)',
    kind: 'holiday'
  },
  {
    id: 'memorial',
    chunk: 'fireworks',
    label: 'Memorial Day Weekend',
    shortLabel: 'MEMORIAL DAY',
    badge: 'HONOR RIBBON',
    window: 'Last Mon Weekend (May)',
    kind: 'holiday'
  },
  {
    id: 'valentines',
    chunk: 'ambient',
    label: "Valentine's Day",
    shortLabel: 'VALENTINES',
    badge: 'CRIMSON & GOLD',
    window: 'Feb 12 – Feb 14',
    kind: 'holiday'
  },
  {
    id: 'stpatricks',
    chunk: 'ambient',
    label: "St. Patrick's Day",
    shortLabel: 'ST. PATRICKS',
    badge: 'EMERALD & GOLD',
    window: 'Mar 15 – Mar 17',
    kind: 'holiday'
  },
  {
    id: 'summer',
    chunk: 'ambient',
    label: 'Appalachian Summer Fireflies',
    shortLabel: 'SUMMER',
    badge: 'BLUE RIDGE NIGHT',
    window: 'Jun 1 – Sep 21',
    kind: 'season'
  },
  {
    id: 'autumn',
    chunk: 'ambient',
    label: 'Autumn Falling Leaves',
    shortLabel: 'AUTUMN',
    badge: 'COPPER & GOLD',
    window: 'Sep 22 – Nov 30',
    kind: 'season'
  },
  {
    id: 'spring',
    chunk: 'ambient',
    label: 'Spring Blossom Breeze',
    shortLabel: 'SPRING',
    badge: 'SOFT PETALS',
    window: 'Mar 20 – May 31',
    kind: 'season'
  },
  {
    id: 'winter',
    chunk: 'winter',
    label: 'Winter Ambient Snow',
    shortLabel: 'WINTER',
    badge: 'SUBTLE FROST',
    window: 'Jan 8 – Mar 19',
    kind: 'season'
  }
];

const VALID_THEME_IDS = new Set(SEASONAL_CATALOG.map((item) => item.id));

/** Returns current date/time components in US Eastern Time (America/New_York). */
export function getEasternDateParts(nowMs = Date.now()) {
  try {
    const fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
      hour12: false
    });
    const parts = Object.fromEntries(
      fmt.formatToParts(new Date(nowMs)).map((p) => [p.type, Number(p.value)])
    );
    return {
      year: parts.year,
      month: parts.month,
      day: parts.day,
      hour: parts.hour === 24 ? 0 : parts.hour,
      minute: parts.minute,
      second: parts.second
    };
  } catch {
    // Fallback to EST (UTC-5) if Intl timezone is unavailable
    const d = new Date(nowMs - 5 * 3600 * 1000);
    return {
      year: d.getUTCFullYear(),
      month: d.getUTCMonth() + 1,
      day: d.getUTCDate(),
      hour: d.getUTCHours(),
      minute: d.getUTCMinutes(),
      second: d.getUTCSeconds()
    };
  }
}

/** Last Monday of May (Memorial Day) day-of-month for any given year. */
function getMemorialDayDate(year) {
  const may31Dow = new Date(Date.UTC(year, 4, 31)).getUTCDay(); // 0=Sun..6=Sat
  const offset = (may31Dow + 6) % 7; // days back to Monday
  return 31 - offset;
}

/** 4th Thursday of November (Thanksgiving) day-of-month for any given year. */
function getThanksgivingDate(year) {
  const nov1Dow = new Date(Date.UTC(year, 10, 1)).getUTCDay(); // 0=Sun..6=Sat
  const firstThu = 1 + ((4 - nov1Dow + 7) % 7);
  return firstThu + 21;
}

/** Resolves the automatic seasonal/holiday theme for a given timestamp in US Eastern Time. */
export function resolveCalendarTheme(nowMs = Date.now()) {
  const { year, month, day } = getEasternDateParts(nowMs);

  // 1. NEW YEAR'S CELEBRATION (Jan 1 – Jan 7 EST) — perpetual year
  if (month === 1 && day >= 1 && day <= 7) {
    return { id: 'newyear', targetYear: year, isHolidayDay: true };
  }

  // 2. VALENTINE'S DAY (Feb 12 – Feb 14)
  if (month === 2 && day >= 12 && day <= 14) {
    return { id: 'valentines', targetYear: year, isHolidayDay: day === 14 };
  }

  // 3. ST. PATRICK'S DAY (Mar 15 – Mar 17)
  if (month === 3 && day >= 15 && day <= 17) {
    return { id: 'stpatricks', targetYear: year, isHolidayDay: day === 17 };
  }

  // 4. MEMORIAL DAY WEEKEND (Sat–Mon ending on last Monday of May)
  if (month === 5) {
    const memDay = getMemorialDayDate(year);
    if (day >= memDay - 2 && day <= memDay) {
      return { id: 'memorial', targetYear: year, isHolidayDay: day === memDay };
    }
  }

  // 5. INDEPENDENCE DAY / JULY 4TH (Jul 1 – Jul 5)
  if (month === 7 && day >= 1 && day <= 5) {
    return { id: 'july4', targetYear: year, isHolidayDay: day === 4 };
  }

  // 6. VIP HALLOWEEN — THE BURTON HAUNT (Oct 1 – Oct 31)
  if (month === 10) {
    return { id: 'halloween', targetYear: year, isHolidayDay: day === 31 };
  }

  // 7. THANKSGIVING WEEK (Mon–Sun of the 4th Thursday in November)
  if (month === 11) {
    const tgDay = getThanksgivingDate(year);
    if (day >= tgDay - 3 && day <= tgDay + 3) {
      return { id: 'thanksgiving', targetYear: year, isHolidayDay: day === tgDay };
    }
  }

  // 8. CHRISTMAS LIGHTS & FROSTED GLASS (Dec 1 – Dec 25)
  if (month === 12 && day >= 1 && day <= 25) {
    return { id: 'christmas', targetYear: year, isHolidayDay: day === 25 };
  }

  // 9. NEW YEAR'S COUNTDOWN (Dec 26 – Dec 31 EST) — counts down to year + 1
  if (month === 12 && day >= 26) {
    return { id: 'nye-countdown', targetYear: year + 1, isHolidayDay: false };
  }

  // ---- AMBIENT SEASONS (gentle fallback between major holidays) ----
  if ((month === 3 && day >= 20) || month === 4 || month === 5) {
    return { id: 'spring', targetYear: year, isHolidayDay: false };
  }
  if (month === 6 || month === 7 || month === 8 || (month === 9 && day <= 21)) {
    return { id: 'summer', targetYear: year, isHolidayDay: false };
  }
  if ((month === 9 && day >= 22) || month === 11) {
    return { id: 'autumn', targetYear: year, isHolidayDay: false };
  }
  return { id: 'winter', targetYear: year, isHolidayDay: false };
}

/** Reads optional URL preview (?season=halloween or ?newyear=2027) or owner admin override. */
export function getPreviewOverride() {
  if (typeof window === 'undefined') return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const seasonParam = (params.get('season') || '').toLowerCase().trim();
    if (seasonParam === 'off') return { id: 'off', source: 'url' };
    if (VALID_THEME_IDS.has(seasonParam)) return { id: seasonParam, source: 'url' };
    if (params.get('newyear')) return { id: 'newyear', source: 'url' };
  } catch {
    // Ignore URL errors
  }

  try {
    const ownerSaved = (window.localStorage.getItem(OWNER_PREVIEW_STORAGE_KEY) || '').trim();
    if (ownerSaved === 'off') return { id: 'off', source: 'owner' };
    if (VALID_THEME_IDS.has(ownerSaved)) return { id: ownerSaved, source: 'owner' };
  } catch {
    // Ignore storage errors
  }
  return null;
}

export function setOwnerPreviewOverride(themeId) {
  if (typeof window === 'undefined') return;
  try {
    if (!themeId || themeId === 'auto') {
      window.localStorage.removeItem(OWNER_PREVIEW_STORAGE_KEY);
    } else {
      window.localStorage.setItem(OWNER_PREVIEW_STORAGE_KEY, themeId);
    }
    window.dispatchEvent(new CustomEvent('wd-season-override-change', { detail: themeId || 'auto' }));
  } catch {
    // Ignore storage errors
  }
}

/** Resolves the final active theme metadata (override > live EST calendar). */
export function resolveActiveSeason(nowMs = Date.now()) {
  if (!SEASONAL_ENGINE_ENABLED) {
    return { id: 'off', chunk: null, isPreview: false, targetYear: getEasternDateParts(nowMs).year };
  }
  const override = getPreviewOverride();
  const cal = resolveCalendarTheme(nowMs);
  const et = getEasternDateParts(nowMs);

  if (override?.id === 'off') {
    return {
      id: 'off',
      chunk: null,
      isPreview: true,
      previewSource: override.source,
      calendarDefault: cal.id,
      targetYear: et.year
    };
  }

  const chosenId = override ? override.id : cal.id;
  const meta = SEASONAL_CATALOG.find((c) => c.id === chosenId) || SEASONAL_CATALOG[0];

  let targetYear = cal.targetYear;
  if (override) {
    if (chosenId === 'newyear' || chosenId === 'nye-countdown') {
      targetYear = et.month === 12 ? et.year + 1 : et.year;
    } else {
      targetYear = et.year;
    }
  }

  return {
    ...meta,
    isPreview: Boolean(override),
    previewSource: override?.source || null,
    calendarDefault: cal.id,
    isHolidayDay: override ? chosenId === 'newyear' || chosenId === 'halloween' || chosenId === 'july4' : cal.isHolidayDay,
    targetYear
  };
}

/** Exact countdown parts to a given epoch millisecond timestamp. */
export function getCountdownPartsTo(targetMs, nowMs = Date.now()) {
  const diff = Math.max(0, targetMs - nowMs);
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

export function getNewYearEstMs(year) {
  return Date.parse(`${year}-01-01T00:00:00-05:00`);
}

export function getHalloweenEdtMs(year) {
  return Date.parse(`${year}-10-31T00:00:00-04:00`);
}
