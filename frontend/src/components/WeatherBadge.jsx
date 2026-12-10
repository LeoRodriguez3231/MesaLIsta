import { memo } from "react";
function WeatherBadge({ weather, date }) {
  const { status, days, updatedAt, refresh } = weather;
  if (status === "loading") return <div className="skeleton" aria-busy="true" aria-label="Cargando clima" />;
  if (status === "error" && !updatedAt)
    return (
      <div className="weather err" role="status">
        No se pudo cargar el clima. <button className="link" onClick={refresh}>Reintentar</button>
      </div>
    );
  const d = days[date];
  if (!d) return <div className="weather">Pronóstico disponible solo para los próximos 14 días.</div>;
  const rainy = d.rain >= 50;
  return (
    <div className="weather" role="status">
      <b>{Math.round(d.max)}°C</b> · lluvia {d.rain}% ·{" "}
      <span className={rainy ? "tag rain" : "tag sun"}>{rainy ? "Mesas interiores" : "Terraza recomendada"}</span>
      <small> Actualizado {updatedAt}</small>
    </div>
  );
}
export default memo(WeatherBadge);
