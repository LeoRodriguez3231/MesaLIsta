export const noEncontrado = (req, res) => res.status(404).json({ error: "Ruta no encontrada." });
// eslint-disable-next-line no-unused-vars
export const manejadorErrores = (err, req, res, next) => {
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? "Error interno del servidor." : err.message });
};
