// PROVISIONAL threshold, not validated. Calibrated on 60 days of model data
// (Oct-Dec 2026). Reassess with Jan-Feb data. Model signal, not an observed event.
export const HARMATTAN = { dust: 150, humidity: 40 };
export const HARMATTAN_LABEL = "Harmattan-like conditions (model)";

export function harmattanLevel(humidity, dust) {
  if (humidity == null || dust == null) return null;
  const dry = humidity < HARMATTAN.humidity;
  const dusty = dust >= HARMATTAN.dust;
  if (dry && dusty) return "likely";
  if (dry || dusty) return "possible";
  return "unlikely";
}
