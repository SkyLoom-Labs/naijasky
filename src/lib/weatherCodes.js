import {
  Sun,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudLightning,
  Thermometer,
} from "lucide-react";

const CODES = {
  0: [Sun, "Clear"],
  1: [CloudSun, "Mostly clear"],
  2: [CloudSun, "Partly cloudy"],
  3: [Cloud, "Overcast"],
  45: [CloudFog, "Fog"],
  48: [CloudFog, "Rime fog"],
  51: [CloudDrizzle, "Light drizzle"],
  53: [CloudDrizzle, "Drizzle"],
  55: [CloudDrizzle, "Heavy drizzle"],
  61: [CloudRain, "Light rain"],
  63: [CloudRain, "Rain"],
  65: [CloudRain, "Heavy rain"],
  80: [CloudRain, "Light showers"],
  81: [CloudRain, "Showers"],
  82: [CloudRain, "Heavy showers"],
  95: [CloudLightning, "Thunderstorm"],
  96: [CloudLightning, "Thunderstorm, hail"],
  99: [CloudLightning, "Severe thunderstorm"],
};

export function describeCode(code) {
  const hit = CODES[code];
  return hit
    ? { Icon: hit[0], label: hit[1] }
    : { Icon: Thermometer, label: "Unknown" };
}
