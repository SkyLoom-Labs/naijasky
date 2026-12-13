import { useEffect, useState } from "react";
import { CITIES } from "./config/cities";
import { getWeather, getDust } from "./lib/api";

export default function App() {
  const [out, setOut] = useState("Loading...");
  useEffect(() => {
    (async () => {
      try {
        const res = {};
        for (const [name, c] of Object.entries(CITIES)) {
          const [w, d] = await Promise.all([getWeather(c), getDust(c)]);
          res[name] = {
            current: w.current,
            dust: d.current,
            dust_units: d.current_units,
            grid: [d.latitude, d.longitude],
          };
        }
        setOut(JSON.stringify(res, null, 2));
      } catch (e) {
        setOut("ERROR: " + e.message);
      }
    })();
  }, []);
  return <pre style={{ whiteSpace: "pre-wrap", fontSize: 12 }}>{out}</pre>;
}
