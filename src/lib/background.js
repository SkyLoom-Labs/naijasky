const NAMES = ["clear-day", "cloudy", "rain", "haze", "night"];
const TZ = "Africa/Lagos";

// Day or night from the live clock against today's sunrise and sunset.
// Returns null when today's entry is missing, so the caller falls back.
function isDayNow(daily) {
  try {
    const now = new Date()
      .toLocaleString("sv-SE", { timeZone: TZ })
      .slice(0, 16)
      .replace(" ", "T");
    const i = daily.time.indexOf(now.slice(0, 10));
    if (i < 0) return null;
    return now >= daily.sunrise[i] && now < daily.sunset[i];
  } catch {
    return null;
  }
}

export function pickBackground(cur, override, daily) {
  if (override && NAMES.includes(override)) return override;
  const clockDay = isDayNow(daily);
  const day =
    clockDay != null
      ? clockDay
      : cur.is_day != null
        ? cur.is_day === 1
        : Number(cur.time.slice(11, 13)) >= 6 && Number(cur.time.slice(11, 13)) < 18;
  if (!day) return "night";
  const c = cur.weather_code;
  if (c === 45 || c === 48) return "haze";
  if (c >= 51) return "rain";
  if (c === 2 || c === 3) return "cloudy";
  return "clear-day";
}
