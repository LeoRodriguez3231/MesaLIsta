import { useState, useMemo, useCallback } from "react";
import { useLoaderData, useActionData, useNavigation, useSearchParams } from "react-router-dom";
import Calendar from "../../components/Calendar";
import Availability from "../../components/Availability";
import ReservaForm from "../../components/ReservaForm";
import WeatherBadge from "../../components/WeatherBadge";
import useWeather from "../../hooks/useWeather";
import { groupByDate, mesasLibres } from "../../utils/reservas";

export default function HomeCliente() {
  const { fecha, reservas, mesas } = useLoaderData(); // datos que trae el loader
  const actionData = useActionData(); // respuesta del action (errores del formulario)
  const navigation = useNavigation();
  const [, setSearchParams] = useSearchParams();
  const weather = useWeather();
  const [draft, setDraft] = useState({ personas: 2, hora: "" });

  const byDate = useMemo(() => groupByDate(reservas), [reservas]);
  const dayList = useMemo(() => byDate[fecha] || [], [byDate, fecha]);
  const disponibles = useMemo(
    () => (draft.hora ? mesasLibres(mesas, dayList, fecha, draft.hora, draft.personas) : []),
    [mesas, dayList, fecha, draft]
  );
  const onSelectDate = useCallback((iso) => setSearchParams({ fecha: iso }), [setSearchParams]);
  const onPickTime = useCallback((hora) => setDraft((d) => ({ ...d, hora })), []);
  const onPersonas = useCallback((personas) => setDraft((d) => ({ ...d, personas })), []);

  return (
    <div className="grid">
      <section className="card">
        <h2>Calendario</h2>
        <Calendar byDate={byDate} selected={fecha} onSelect={onSelectDate} totalMesas={mesas.length} />
      </section>
      <section className="card">
        <h2>Disponibilidad · {fecha}</h2>
        <WeatherBadge weather={weather} date={fecha} />
        <Availability mesas={mesas} dayList={dayList} fecha={fecha} personas={draft.personas}
          selectedTime={draft.hora} onPick={onPickTime} />
      </section>
      <section className="card">
        <h2>Nueva reserva</h2>
        <ReservaForm fecha={fecha} hora={draft.hora} personas={draft.personas} disponibles={disponibles}
          onPersonas={onPersonas} onHora={onPickTime} error={actionData?.error}
          enviando={navigation.state === "submitting"} />
      </section>
    </div>
  );
}
