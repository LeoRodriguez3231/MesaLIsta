// API externa: Open-Meteo (gratuita, sin API key). Cambia la ciudad aquí.
export const CITY = { name: "Lima", lat: -12.0464, lon: -77.0428 };
const url = (c) =>
  `https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}` +
  `&daily=temperature_2m_max,precipitation_probability_max&timezone=auto&forecast_days=14`;
/** Devuelve { "AAAA-MM-DD": { max, rain } } */
export async function obtenerPronostico(city = CITY, signal) {
  const res = await fetch(url(city), { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const j = await res.json();
  const days = {};
  j.daily.time.forEach((d, i) => {
    days[d] = { max: j.daily.temperature_2m_max[i], rain: j.daily.precipitation_probability_max[i] };
  });
  return days;
}
