import { describeCode } from "../lib/weatherCodes";

const fmt = (v) => (v == null ? "–" : Math.round(v));

function dayLabel(iso, i) {
  if (i === 0) return "Today";
  return new Date(iso).toLocaleDateString("en-GB", {
    weekday: "short",
    timeZone: "UTC",
  });
}

export default function Forecast({ daily, units }) {
  return (
    <section className="forecast">
      <h2>7-day forecast</h2>
      <ul>
        {daily.time.map((date, i) => {
          const { Icon, label } = describeCode(daily.weather_code[i]);
          return (
            <li key={date}>
              <span className="fday">{dayLabel(date, i)}</span>
              <span className="fcond">
                <Icon size={18} aria-hidden="true" /> {label}
              </span>
              <span className="frain">
                {daily.precipitation_sum[i] ?? "–"} {units.precipitation_sum}
              </span>
              <span className="ftemp">
                {fmt(daily.temperature_2m_min[i])}° / {fmt(daily.temperature_2m_max[i])}°
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
