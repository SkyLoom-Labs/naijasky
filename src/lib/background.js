const NAMES = ["clear-day", "cloudy", "rain", "haze", "night"];

export function pickBackground(cur, override) {
  if (override && NAMES.includes(override)) return override;
  const day =
    cur.is_day != null
      ? cur.is_day === 1
      : Number(cur.time.slice(11, 13)) >= 6 && Number(cur.time.slice(11, 13)) < 18;
  if (!day) return "night";
  const c = cur.weather_code;
  if (c === 45 || c === 48) return "haze";
  if (c >= 51) return "rain";
  if (c === 2 || c === 3) return "cloudy";
  return "clear-day";
}
