import { describeCode } from "../lib/weatherCodes";

const fmt = (v) => (v == null ? "–" : Math.round(v));

function dayParts(iso, i) {
  const d = new Date(iso);
  const tz = { timeZone: "UTC" };
  return {
    top:
      i === 0
        ? "Today"
        : d.toLocaleDateString("en-US", { ...tz, weekday: "short" }),
    sub: d.toLocaleDateString("en-US", { ...tz, month: "short", day: "numeric" }),
  };
}

export default function Forecast({ daily, units }) {
  return (
    <section className="forecast">
      <h2>7-day forecast</h2>
      <ul>
        {daily.time.map((date, i) => {
          const { Icon, label } = describeCode(daily.weather_code[i]);
          const day = dayParts(date, i);
          const rain = daily.precipitation_sum[i];
          return (
            <li key={date}>
              <span className="fday">
                <strong>{day.top}</strong>
                <small>{day.sub}</small>
              </span>
              <span className="fcond">
                <Icon size={20} aria-hidden="true" />
                <span>
                  {label}
                  {rain > 0 && (
                    <small>{rain} {units.precipitation_sum} rain</small>
                  )}
                </span>
              </span>
              <span className="ftemp">
                <span>{fmt(daily.temperature_2m_min[i])}°</span> / {fmt(daily.temperature_2m_max[i])}°
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
