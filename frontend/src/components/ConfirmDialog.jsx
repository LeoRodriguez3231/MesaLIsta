import { useEffect, useRef } from "react";
export default function ConfirmDialog({ title, message, confirmLabel, onConfirm, onCancel }) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current?.focus();
    const h = (e) => { if (e.key === "Escape") onCancel(); };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [onCancel]);
  return (
    <div className="overlay" onClick={onCancel}>
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="dlg-title" onClick={(e) => e.stopPropagation()}>
        <h3 id="dlg-title">{title}</h3>
        <p className="muted">{message}</p>
        <button ref={ref} className="danger-solid" onClick={onConfirm}>{confirmLabel}</button>
        <button className="secondary" onClick={onCancel}>Volver</button>
      </div>
    </div>
  );
}
