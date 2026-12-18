/* מזג האוויר בבת ים — לוגיקה, שליפת נתונים מ-Open-Meteo ורינדור */
(() => {
  'use strict';

  const CONFIG = {
    lat: 32.0231,          // בת ים
    lon: 34.7503,
    timezone: 'Asia/Jerusalem',
    refreshMs: 5 * 60 * 1000,
    timeoutMs: 12000,
    retries: 2,
    cacheKey: 'batyam-weather-cache-v1',
  };

  const API_URL = 'https://api.open-meteo.com/v1/forecast?' + new URLSearchParams({
    latitude: String(CONFIG.lat),
    longitude: String(CONFIG.lon),
    timezone: CONFIG.timezone,
    forecast_days: '7',
    wind_speed_unit: 'kmh',
    current: [
      'temperature_2m', 'relative_humidity_2m', 'apparent_temperature', 'is_day',
      'precipitation', 'weather_code', 'wind_speed_10m', 'wind_direction_10m',
    ].join(','),
    hourly: 'temperature_2m,precipitation_probability,weather_code',
    daily: [
      'weather_code', 'temperature_2m_max', 'temperature_2m_min', 'sunrise', 'sunset',
      'precipitation_probability_max',
    ].join(','),
  }).toString();

  // קודי WMO: [תיאור, אייקון יום, אייקון לילה, סוג רקע]
  const WMO = {
    0: ['שמיים בהירים', '☀️', '🌙', 'clear'],
    1: ['בהיר בעיקר', '🌤️', '🌙', 'clear'],
    2: ['מעונן חלקית', '⛅', '☁️', 'cloudy'],
    3: ['מעונן', '☁️', '☁️', 'cloudy'],
    45: ['ערפל', '🌫️', '🌫️', 'fog'],
    48: ['ערפל קופא', '🌫️', '🌫️', 'fog'],
    51: ['טפטוף קל', '🌦️', '🌧️', 'rain'],
    53: ['טפטוף', '🌦️', '🌧️', 'rain'],
    55: ['טפטוף כבד', '🌧️', '🌧️', 'rain'],
    56: ['טפטוף קופא', '🌧️', '🌧️', 'rain'],
    57: ['טפטוף קופא כבד', '🌧️', '🌧️', 'rain'],
    61: ['גשם קל', '🌦️', '🌧️', 'rain'],
    63: ['גשם', '🌧️', '🌧️', 'rain'],
    65: ['גשם חזק', '🌧️', '🌧️', 'rain'],
    66: ['גשם קופא', '🌧️', '🌧️', 'rain'],
    67: ['גשם קופא חזק', '🌧️', '🌧️', 'rain'],
    71: ['שלג קל', '🌨️', '🌨️', 'snow'],
    73: ['שלג', '🌨️', '🌨️', 'snow'],
    75: ['שלג כבד', '❄️', '❄️', 'snow'],
    77: ['גרגירי שלג', '🌨️', '🌨️', 'snow'],
    80: ['מטחי גשם קלים', '🌦️', '🌧️', 'rain'],
    81: ['מטחי גשם', '🌧️', '🌧️', 'rain'],
    82: ['מטחי גשם חזקים', '⛈️', '⛈️', 'storm'],
    85: ['מטחי שלג קלים', '🌨️', '🌨️', 'snow'],
    86: ['מטחי שלג', '🌨️', '🌨️', 'snow'],
    95: ['סופת רעמים', '⛈️', '⛈️', 'storm'],
    96: ['סופת רעמים עם ברד', '⛈️', '⛈️', 'storm'],
    99: ['סופת רעמים עם ברד', '⛈️', '⛈️', 'storm'],
  };

  // פלטות רקע: [צבע עליון, צבע תחתון, ערכת צבעי טקסט]
  const PALETTES = {
    'day-clear': ['#2d6cdf', '#7fbcf0', 'light'],
    'day-cloudy': ['#56697d', '#9aaebf', 'light'],
    'day-rain': ['#2b3a4d', '#4d6480', 'light'],
    'day-storm': ['#1d1b35', '#4b3a72', 'light'],
    'day-snow': ['#7d97ad', '#cfe0ee', 'dark'],
    'day-fog': ['#8b959c', '#c9d0d4', 'dark'],
    'night-clear': ['#070b1f', '#1b2a5a', 'light'],
    'night-cloudy': ['#161c2d', '#33405c', 'light'],
    'night-rain': ['#10141f', '#2a3350', 'light'],
    'night-storm': ['#120d22', '#2e2150', 'light'],
    'night-snow': ['#1a2233', '#4a5a78', 'light'],
    'night-fog': ['#20252d', '#3e4752', 'light'],
  };

  const DAYS_HE = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
  const WINDS_HE = ['צפון', 'צפון-מזרח', 'מזרח', 'דרום-מזרח', 'דרום', 'דרום-מערב', 'מערב', 'צפון-מערב'];

  const $ = (id) => document.getElementById(id);

  let inFlight = false;
  let lastFetchedAt = 0;

  /* ---------- עזרים ---------- */

  function describe(code, isDay) {
    const entry = WMO[code] || ['לא ידוע', '🌡️', '🌡️', 'cloudy'];
    return { text: entry[0], icon: isDay ? entry[1] : entry[2], kind: entry[3] };
  }

  function compass(deg) {
    return WINDS_HE[Math.round(deg / 45) % 8];
  }

  // מחרוזת מקומית "YYYY-MM-DDTHH:MM" -> "HH:MM"
  function hhmm(localIso) {
    return localIso ? localIso.slice(11, 16) : '--:--';
  }

  function weekdayOf(dateStr) {
    const [y, m, d] = dateStr.split('-').map(Number);
    return DAYS_HE[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  }

  function timeInIsrael(ts) {
    return new Intl.DateTimeFormat('he-IL', {
      timeZone: CONFIG.timezone, hour: '2-digit', minute: '2-digit', hour12: false,
    }).format(new Date(ts));
  }

  function fullDateInIsrael(ts) {
    return new Intl.DateTimeFormat('he-IL', {
      timeZone: CONFIG.timezone, weekday: 'long', day: 'numeric', month: 'long',
      year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false,
    }).format(new Date(ts));
  }

  const roundTemp = (n) => `${Math.round(n)}°`;

  /* ---------- מצב ונתונים ---------- */

  function readCache() {
    try {
      const raw = localStorage.getItem(CONFIG.cacheKey);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveCache(data, savedAt) {
    try {
      localStorage.setItem(CONFIG.cacheKey, JSON.stringify({ savedAt, data }));
    } catch {
      /* אחסון מלא או חסום — לא קריטי */
    }
  }

  async function fetchOnce() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), CONFIG.timeoutMs);
    try {
      const res = await fetch(API_URL, { cache: 'no-store', signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (!json.current || !json.hourly || !json.daily) throw new Error('תגובה לא תקינה');
      return json;
    } finally {
      clearTimeout(timer);
    }
  }

  async function fetchWeather() {
    let lastError;
    for (let attempt = 0; attempt <= CONFIG.retries; attempt++) {
      try {
        return await fetchOnce();
      } catch (err) {
        lastError = err;
        if (attempt < CONFIG.retries) {
          await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
        }
      }
    }
    throw lastError;
  }

  /* ---------- רקע וערכת צבעים ---------- */

  function applyTheme(kind, isDay) {
    const key = `${isDay ? 'day' : 'night'}-${kind}`;
    const [top, bottom, theme] = PALETTES[key] || PALETTES['day-clear'];
    const bg = $('bg');
    bg.style.setProperty('--bg-top', top);
    bg.style.setProperty('--bg-bottom', bottom);
    document.body.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').setAttribute('content', top);
  }

  /* ---------- גרף טמפרטורות ---------- */

  function drawChart(temps, labels) {
    const svg = $('chart');
    const W = 640;
    const H = 170;
    const padX = 22;
    const padTop = 34;
    const padBottom = 28;
    const n = temps.length;
    const min = Math.min(...temps);
    const max = Math.max(...temps);
    const span = Math.max(max - min, 2);
    const step = (W - padX * 2) / (n - 1);

    // בתצוגת RTL הזמן זורם מימין לשמאל: "עכשיו" בימין
    const pts = temps.map((t, i) => ({
      x: W - padX - i * step,
      y: padTop + (1 - (t - min) / span) * (H - padTop - padBottom),
      t,
    }));

    let path = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      const p0 = pts[i - 1];
      const p1 = pts[i];
      const cx = ((p0.x + p1.x) / 2).toFixed(1);
      path += ` C ${cx} ${p0.y.toFixed(1)}, ${cx} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
    }
    const baseY = H - padBottom;
    const area = `${path} L ${pts[n - 1].x.toFixed(1)} ${baseY} L ${pts[0].x.toFixed(1)} ${baseY} Z`;

    let labelsSvg = '';
    pts.forEach((p, i) => {
      if (i % 3 !== 0) return;
      labelsSvg += `
        <circle class="chart-dot" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${i === 0 ? 4.5 : 3}"></circle>
        <text class="chart-temp" x="${p.x.toFixed(1)}" y="${(p.y - 11).toFixed(1)}" text-anchor="middle">${Math.round(p.t)}°</text>
        <text class="chart-time" x="${p.x.toFixed(1)}" y="${H - 6}" text-anchor="middle">${i === 0 ? 'עכשיו' : labels[i]}</text>`;
    });

    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = `
      <defs>
        <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="currentColor" stop-opacity="0.22"></stop>
          <stop offset="100%" stop-color="currentColor" stop-opacity="0"></stop>
        </linearGradient>
      </defs>
      <path class="chart-area" d="${area}"></path>
      <path class="chart-line" d="${path}" pathLength="2000"></path>
      ${labelsSvg}`;
  }

  /* ---------- רינדור ---------- */

  function render(data, dataTime) {
    const c = data.current;
    const h = data.hourly;
    const d = data.daily;

    // אינדקס השעה הנוכחית בתחזית השעתית (הזמנים מקומיים לישראל)
    const nowHour = c.time.slice(0, 13) + ':00';
    let idx = h.time.findIndex((t) => t >= nowHour);
    if (idx < 0) idx = 0;

    const isDay = c.is_day === 1;
    const desc = describe(c.weather_code, isDay);
    applyTheme(desc.kind, isDay);

    // כותרת ראשית
    $('bigIcon').textContent = desc.icon;
    $('temp').textContent = `${Math.round(c.temperature_2m)}°`;
    $('condition').textContent = desc.text;
    const ltr = (n) => `<bdi dir="ltr">${Math.round(n)}°</bdi>`;
    $('hilo').innerHTML =
      `מקסימום ${ltr(d.temperature_2m_max[0])} · מינימום ${ltr(d.temperature_2m_min[0])}`;

    // תחזית שעתית
    const hourCount = Math.min(24, h.time.length - idx);
    const hourTemps = [];
    const hourLabels = [];
    const hoursHtml = [];
    for (let i = 0; i < hourCount; i++) {
      const j = idx + i;
      const label = h.time[j].slice(11, 16);
      const dayIdx = d.time.indexOf(h.time[j].slice(0, 10));
      const hourIsDay = dayIdx < 0
        ? isDay
        : h.time[j] >= d.sunrise[dayIdx] && h.time[j] < d.sunset[dayIdx];
      const hd = describe(h.weather_code[j], hourIsDay);
      const rain = h.precipitation_probability[j] ?? 0;
      hourTemps.push(h.temperature_2m[j]);
      hourLabels.push(label);
      hoursHtml.push(`
        <div class="hour${i === 0 ? ' now' : ''}">
          <span class="hour-time">${i === 0 ? 'עכשיו' : label}</span>
          <span class="hour-icon" aria-hidden="true">${hd.icon}</span>
          <span class="hour-temp">${Math.round(h.temperature_2m[j])}°</span>
          <span class="hour-rain">${rain >= 20 ? `${rain}%` : ''}</span>
        </div>`);
    }
    $('hours').innerHTML = hoursHtml.join('');
    if (hourTemps.length > 1) drawChart(hourTemps, hourLabels);

    // תחזית יומית
    const weekMin = Math.min(...d.temperature_2m_min);
    const weekMax = Math.max(...d.temperature_2m_max);
    const span = Math.max(weekMax - weekMin, 1);
    $('daily').innerHTML = d.time.map((date, i) => {
      const dd = describe(d.weather_code[i], true);
      const lo = d.temperature_2m_min[i];
      const hi = d.temperature_2m_max[i];
      const start = ((lo - weekMin) / span) * 100;
      const width = Math.max(((hi - lo) / span) * 100, 6);
      const rain = d.precipitation_probability_max?.[i] ?? 0;
      return `
        <li class="day-row">
          <span class="day-name">${i === 0 ? 'היום' : weekdayOf(date)}</span>
          <span class="day-icon" aria-hidden="true">${dd.icon}</span>
          <span class="day-rain">${rain >= 10 ? `${rain}%` : ''}</span>
          <span class="day-min">${Math.round(lo)}°</span>
          <span class="range" aria-hidden="true"><span class="range-fill" style="--start:${start.toFixed(1)}%;--w:${width.toFixed(1)}%"></span></span>
          <span class="day-max">${Math.round(hi)}°</span>
        </li>`;
    }).join('');

    // פרטים נוספים
    const diff = c.apparent_temperature - c.temperature_2m;
    $('feels').textContent = roundTemp(c.apparent_temperature);
    const actual = `<bdi dir="ltr">${Math.round(c.temperature_2m)}°</bdi>`;
    $('feelsSub').innerHTML =
      Math.abs(diff) < 1 ? 'דומה לטמפרטורה בפועל'
        : diff > 0 ? `חם מהטמפרטורה בפועל (${actual})`
          : `קר מהטמפרטורה בפועל (${actual})`;

    const humidity = Math.round(c.relative_humidity_2m);
    $('humidity').textContent = `${humidity}%`;
    $('humidityBar').style.setProperty('--v', `${humidity}%`);

    $('wind').textContent = `${Math.round(c.wind_speed_10m)} קמ״ש`;
    $('windDir').textContent = `מכיוון ${compass(c.wind_direction_10m)}`;
    $('windArrow').style.setProperty('--deg', `${(c.wind_direction_10m + 180) % 360}deg`);

    const rainNow = h.precipitation_probability[idx] ?? 0;
    $('rain').textContent = `${rainNow}%`;
    $('rainSub').textContent = `כמות משקעים כעת: ${c.precipitation} מ״מ`;

    $('sunrise').textContent = hhmm(d.sunrise[0]);
    $('sunset').textContent = hhmm(d.sunset[0]);

    // עדכון זמן
    $('updated').textContent = `עודכן ${timeInIsrael(dataTime)}`;
    $('fullUpdated').textContent = `עדכון אחרון: ${fullDateInIsrael(dataTime)}`;
    document.title = `${Math.round(c.temperature_2m)}° · מזג האוויר בבת ים`;
  }

  /* ---------- הודעות ---------- */

  function setBanner(message, type) {
    const el = $('banner');
    if (!message) {
      el.hidden = true;
      el.textContent = '';
      el.className = 'banner';
      return;
    }
    el.textContent = message;
    el.className = `banner${type === 'error' ? ' error' : ''}`;
    el.hidden = false;
  }

  /* ---------- טעינה ---------- */

  async function load() {
    if (inFlight) return;
    inFlight = true;
    $('app').classList.add('is-loading');
    $('refreshBtn').disabled = true;
    $('refreshBtn').classList.add('spin');

    try {
      const data = await fetchWeather();
      const now = Date.now();
      lastFetchedAt = now;
      saveCache(data, now);
      render(data, now);
      setBanner(null);
    } catch (err) {
      const cached = readCache();
      if (cached && cached.data) {
        render(cached.data, cached.savedAt);
        setBanner(
          `לא ניתן לעדכן את הנתונים כרגע. מוצגים נתונים שנשמרו בשעה ${timeInIsrael(cached.savedAt)}.`,
          'warn',
        );
      } else {
        setBanner(
          navigator.onLine
            ? 'לא ניתן לטעון נתוני מזג אוויר כרגע. נסו שוב בעוד מספר דקות.'
            : 'אין חיבור לאינטרנט. הנתונים יוצגו כשהחיבור יחזור.',
          'error',
        );
      }
      console.error('Weather load failed:', err);
    } finally {
      inFlight = false;
      $('app').classList.remove('is-loading');
      $('refreshBtn').disabled = false;
      $('refreshBtn').classList.remove('spin');
    }
  }

  /* ---------- אירועים ---------- */

  $('refreshBtn').addEventListener('click', load);

  setInterval(load, CONFIG.refreshMs);

  // רענון כשחוזרים לטאב/אפליקציה אם הנתונים ישנים
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && Date.now() - lastFetchedAt >= CONFIG.refreshMs) {
      load();
    }
  });

  window.addEventListener('online', load);

  // רמז להתקנה באייפון (Safari, מחוץ למצב אפליקציה)
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (isIos && !isStandalone) $('iosHint').hidden = false;

  // הצגת מטמון מיידית (אם קיים) לפני שהרשת מגיבה
  const cachedFirst = readCache();
  if (cachedFirst && cachedFirst.data) {
    try { render(cachedFirst.data, cachedFirst.savedAt); } catch { /* מטמון פגום */ }
  }

  load();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => { /* לא קריטי */ });
    });
  }
})();
