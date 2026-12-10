import { memo, useMemo } from "react";
import { SLOTS, mesasLibres } from "../utils/reservas";

const Slot = memo(function Slot({ time, free, selected, onPick }) {
  return (
    <button disabled={free === 0} onClick={() => onPick(time)} aria-pressed={selected}
      className={`slot ${selected ? "sel" : ""} ${free <= 1 ? "low" : ""}`}>
      {time}<small>{free === 0 ? "Lleno" : `${free} libres`}</small>
    </button>
  );
});

export default function Availability({ mesas, dayList, fecha, personas, selectedTime, onPick }) {
  const slots = useMemo(
    () => SLOTS.map((t) => ({ t, free: mesasLibres(mesas, dayList, fecha, t, personas).length })),
    [mesas, dayList, fecha, personas]
  );
  return (
    <div className="slots">
      {slots.map(({ t, free }) => <Slot key={t} time={t} free={free} selected={t === selectedTime} onPick={onPick} />)}
    </div>
  );
}
