
import { harmattanLevel, HARMATTAN_LABEL } from "../lib/harmattan";

export default function CityCard({ name, weather, dust }) {
  const cur = weather.current;
  const u = weather.current_units;
  const d = dust.current;
  const du = dust.current_units;
  const level = harmattanLevel(cur.relative_humidity_2m, d.dust);
  const hour = Number(cur.time.slice(11, 13));
  const real = cur.is_day == null ? hour >= 6 && hour < 18 : cur.is_day === 1;
  const isDay = real;
  return (
    <section className={`card ${isDay ? "day" : "night"}`}>
      <h2>{name}</h2>
      <div className="temp">
        {Math.round(cur.temperature_2m)}
        {u.temperature_2m}
      </div>
      <div className="stats">
        <div>
          <span>Humidity</span>
          <strong>{cur.relative_humidity_2m}{u.relative_humidity_2m}</strong>
        </div>
        <div>
          <span>Wind</span>
          <strong>{cur.wind_speed_10m} {u.wind_speed_10m}</strong>
        </div>
        <div>
          <span>Dust (model)</span>
          <strong>
            {d.dust == null ? "n/a" : `${Math.round(d.dust)} ${du.dust}`}
          </strong>
        </div>
      </div>
      {level && (
        <div className={"harmattan " + level}>
          <span className="hm-label">{HARMATTAN_LABEL}</span>
          <span className="hm-badge">{level[0].toUpperCase() + level.slice(1)}</span>
        </div>
      )}
      <p className="meta">Updated {cur.time.replace("T", " ")} · Model data</p>
    </section>
  );
}
