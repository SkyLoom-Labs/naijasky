import "./Methodology.css";
import { useEffect } from "react";

export default function Methodology() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="app method-page">
      <p>
        <a href="#">Back to NaijaSky</a>
      </p>
      <h2>Methodology</h2>
      <p>
        NaijaSky is a personal portfolio project, not an official forecast or
        warning service. Last updated 19 December 2026.
      </p>

      <section className="forecast method">
        <h3>Data sources</h3>
        <p>
          Temperature, humidity, wind and the 7-day forecast come from the
          Open-Meteo forecast API. Dust comes from the Copernicus Atmosphere
          Monitoring Service (CAMS) through the Open-Meteo air quality API.
        </p>
      </section>

      <section className="forecast method">
        <h3>Model data, not observations</h3>
        <p>
          Every value is model output for a grid cell, not a measurement at a
          weather station. Dust is on a grid of about 45 km, so it smooths out
          local conditions. Values can differ by a few degrees from other
          weather apps, which may use other models or stations.
        </p>
      </section>

      <section className="forecast method">
        <h3>How fresh the data is</h3>
        <p>
          Your browser keeps each reading for up to 30 minutes and the page
          checks for new data every 5 minutes, so a reading can be up to about
          30 minutes old. The Updated line shows the reading time in Lagos time
          (WAT).
        </p>
      </section>

      <section className="forecast method">
        <h3>Variables</h3>
        <ul>
          <li>Temperature at 2 m (°C)</li>
          <li>Relative humidity at 2 m (%)</li>
          <li>Wind speed at 10 m (km/h)</li>
          <li>Dust (µg/m³), a modelled concentration</li>
          <li>Daily maximum and minimum temperature, weather condition and rain total</li>
          <li>Sunrise and sunset, used to choose day or night backgrounds</li>
        </ul>
      </section>

      <section className="forecast method">
        <h3>Weather conditions</h3>
        <p>
          Conditions are Open-Meteo weather codes. A fog code, for example in
          Lagos, can sometimes mean dust haze, because the code does not
          separate fog from dust.
        </p>
      </section>

      <section className="forecast method">
        <h3>Harmattan-like conditions (model)</h3>
        <ul>
          <li>Likely: dust at least 150 µg/m³ and relative humidity below 40%</li>
          <li>Possible: exactly one of those two conditions</li>
          <li>Unlikely: neither condition</li>
        </ul>
        <p>
          This is a provisional model signal, not an official Harmattan
          designation and not validated against observations. It does not use
          wind direction or visibility. For official information, consult the
          Nigerian Meteorological Agency (NiMet).
        </p>
        <p>
          Calibration: 1,445 hourly model values per city, 19 Oct to 18 Dec
          2026, past hours only. Akure had 55 hours with humidity below 40%,
          all with dust of at least 150 µg/m³, in 12 episodes (longest 7
          hours). Lagos had 5 such hours in a single 5-hour episode, so the
          evidence for Lagos is very weak; the same thresholds are used for
          consistency. Dust of at least 150 µg/m³ occurred in 19.7% of Akure
          hours and 11.6% of Lagos hours, mostly with humid air, so dust alone
          is not the signal.
        </p>
        <p>
          Next step: reassess with January and February data, including
          episode counts.
        </p>
      </section>

      <section className="forecast method">
        <h3>Background photos</h3>
        <p>
          The photos are AI-generated and illustrative, not live images. The
          weather condition picks the photo, and day or night follows today’s
          sunrise and sunset in Lagos time. At night the night photo is shown
          whatever the weather, so it may not match actual conditions.
        </p>
      </section>

      <section className="forecast method">
        <h3>Attribution</h3>
        <p>
          Weather data by <a href="https://open-meteo.com/">Open-Meteo.com</a>.
          Dust: <a href="https://atmosphere.copernicus.eu/">Copernicus CAMS</a>{" "}
          model data.
        </p>
      </section>

      <p>
        <a href="#">Back to NaijaSky</a>
      </p>
    </div>
  );
}
