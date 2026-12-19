const TZ = "Africa/Lagos";
const TTL_MS = 30 * 60 * 1000;
const inflight = new Map();

function readCache(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const { t, data } = JSON.parse(raw);
    return typeof t === "number" && data ? { t, data } : null;
  } catch {
    return null;
  }
}

function writeCache(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify({ t: Date.now(), data }));
  } catch {
    // storage full or unavailable: skip caching
  }
}

function cachedFetch(key, url, label) {
  const hit = readCache(key);
  if (hit && Date.now() - hit.t < TTL_MS) return Promise.resolve(hit.data);
  if (inflight.has(key)) return inflight.get(key);

  const p = (async () => {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`${label} ${res.status}`);
      const data = await res.json();
      writeCache(key, data);
      return data;
    } catch (err) {
      if (hit) return hit.data;
      throw err;
    }
  })().finally(() => inflight.delete(key));

  inflight.set(key, p);
  return p;
}

export function getWeather({ lat, lon }) {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,is_day,weather_code` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,sunrise,sunset` +
    `&timezone=${TZ}`;
  return cachedFetch(`naijasky:v4:weather:${lat},${lon}`, url, "Weather API");
}

export function getDust({ lat, lon }) {
  const url =
    `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}` +
    `&current=dust&timezone=${TZ}`;
  return cachedFetch(`naijasky:v3:dust:${lat},${lon}`, url, "Air quality API");
}
