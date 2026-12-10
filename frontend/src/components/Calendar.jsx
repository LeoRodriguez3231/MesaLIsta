import { useState, useMemo, memo } from "react";
import { isoDate, diaMasOcupado } from "../utils/reservas";
const DAYS = ["L", "M", "X", "J", "V", "S", "D"];

const DayCell = memo(function DayCell({ iso, n, label, count, nivel, selected, onSelect }) {
  return (
    <button className={`day ${nivel} ${selected ? "sel" : ""}`} onClick={() => onSelect(iso)}
      aria-label={`${label}: ${count} reservas`} aria-pressed={selected}>
      {n}{count > 0 && <small>{count}</small>}
    </button>
  );
});

export default function Calendar({ byDate, selected, onSelect, totalMesas = 6 }) {
  const [cursor, setCursor] = useState(() => { const d = new Date(selected + "T00:00"); d.setDate(1); return d; });
  const y = cursor.getFullYear(), m = cursor.getMonth();
  const first = (cursor.getDay() + 6) % 7;
  const total = new Date(y, m + 1, 0).getDate();
  const busiest = useMemo(() => diaMasOcupado(byDate, y, m), [byDate, y, m]);
  const monthName = cursor.toLocaleDateString("es-PE", { month: "long" });
  const move = (n) => setCursor(new Date(y, m + n, 1));
  const cells = [...Array(first).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)];
  return (
    <div>
      <div className="cal-head">
        <button onClick={() => move(-1)} aria-label="Mes anterior">‹</button>
        <strong>{cursor.toLocaleDateString("es-PE", { month: "long", year: "numeric" })}</strong>
        <button onClick={() => move(1)} aria-label="Mes siguiente">›</button>
      </div>
      <div className="cal-grid">
        {DAYS.map((d) => <span key={d} className="dow">{d}</span>)}
        {cells.map((n, i) => {
          if (!n) return <span key={`e${i}`} />;
          const iso = isoDate(new Date(y, m, n));
          const count = (byDate[iso] || []).length;
          const nivel = count === 0 ? "" : count < totalMesas ? "mid" : "full";
          return <DayCell key={iso} iso={iso} n={n} label={`${n} de ${monthName}`} count={count} nivel={nivel} selected={iso === selected} onSelect={onSelect} />;
        })}
      </div>
      <p className="legend"><i className="dot mid" /> Con reservas <i className="dot full" /> Alta demanda</p>
      <p className="busiest">{busiest ? `Día más ocupado: día ${busiest.day} (${busiest.count} reservas)` : "Aún no hay reservas este mes."}</p>
    </div>
  );
}
