export default function CityCard({ name, weather, dust }) {
  const cur = weather.current;
  const u = weather.current_units;
  const d = dust.current;
  const du = dust.current_units;
  return (
    <section className="card">
      <svg className="scene" viewBox="0 0 200 140" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
        <defs>
          <radialGradient id="sunglow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fbb12c" stopOpacity=".55" />
            <stop offset="100%" stopColor="#fbb12c" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="130" cy="60" r="55" fill="url(#sunglow)" />
        <circle cx="130" cy="62" r="22" fill="#fbb12c" />
        <rect x="85" y="60" width="95" height="3" rx="1.5" fill="#0a1230" opacity=".35" />
        <rect x="95" y="70" width="85" height="3" rx="1.5" fill="#0a1230" opacity=".3" />
        <path d="M60 140 L60 118 Q90 96 125 108 Q155 90 200 112 L200 140 Z" fill="#0a1230" opacity=".8" />
      </svg>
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
      <p className="meta">Updated {cur.time.replace("T", " ")} · Model data</p>
    </section>
  );
}
