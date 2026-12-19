import Background from "./components/Background";
import Logo from "./components/Logo";
import "./theme.css";
import { useEffect, useState } from "react";
import { CITIES } from "./config/cities";
import { getWeather, getDust } from "./lib/api";
import CityCard from "./components/CityCard";
import Methodology from "./components/Methodology";
import Forecast from "./components/Forecast";
import "./App.css";

export default function App() {
  const [city, setCity] = useState("Akure");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    let cancelled = false;
    setData(null);
    setError("");
    const c = CITIES[city];
    Promise.all([getWeather(c), getDust(c)])
      .then(([weather, dust]) => {
        if (!cancelled) setData({ weather, dust });
      })
      .catch((e) => {
        if (!cancelled) setError(e.message);
      });
    return () => {
      cancelled = true;
    };
  }, [city]);

  useEffect(() => {
    let cancelled = false;
    const id = setInterval(() => {
      const c = CITIES[city];
      Promise.all([getWeather(c), getDust(c)])
        .then(([weather, dust]) => {
          if (!cancelled) setData({ weather, dust });
        })
        .catch(() => {});
    }, 5 * 60 * 1000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [city]);

  if (hash === "#methodology") return <Methodology />;

  return (
    <div className="app">
      <Background current={data?.weather?.current} daily={data?.weather?.daily} />
      <Logo />
      <div className="tabs">
        {Object.keys(CITIES).map((name) => (
          <button
            key={name}
            className={name === city ? "active" : ""}
            onClick={() => setCity(name)}
          >
            {name}
          </button>
        ))}
      </div>
      {error && <p className="msg error">Couldn't load data: {error}</p>}
      {!data && !error && <p className="msg">Loading…</p>}
      {data && <CityCard name={city} weather={data.weather} dust={data.dust} />}
      {data && (
        <Forecast
          daily={data.weather.daily}
          units={data.weather.daily_units}
        />
      )}
      <p className="footer">
        Weather data by <a href="https://open-meteo.com/">Open-Meteo.com</a>.
        Dust: <a href="https://atmosphere.copernicus.eu/">Copernicus CAMS</a> model
        data (≈45 km resolution), not station observations. Background photos are AI-generated and illustrative and may not exactly match current conditions.{" "}
        <a href="#methodology">Methodology</a>
      </p>
    </div>
  );
}
