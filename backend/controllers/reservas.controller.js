import * as servicio from "../services/reservas.service.js";
import { validarNuevaReserva, fechaValida } from "../utils/reservas.utils.js";
import { ErrorApp } from "../utils/errores.utils.js";

export const disponibilidad = (req, res) => {
  const mes = String(req.query.mes || "");
  if (!/^\d{4}-\d{2}$/.test(mes)) throw new ErrorApp(400, "Indica el mes como AAAA-MM.");
  res.json(servicio.disponibilidadMes(mes));
};
export const listar = (req, res) => {
  const fecha = String(req.query.fecha || "");
  if (!fechaValida(fecha)) throw new ErrorApp(400, "Indica la fecha como AAAA-MM-DD.");
  res.json(servicio.listarPorFecha(fecha));
};
export const obtener = (req, res) => res.json(servicio.obtener(req.params.id));
export const crear = (req, res) => {
  const { errores, datos } = validarNuevaReserva(req.body);
  if (errores.length) throw new ErrorApp(400, errores.join(" "));
  res.status(201).json(servicio.crear(datos));
};
export const actualizar = (req, res) => {
  const { errores, datos } = validarNuevaReserva(req.body);
  if (errores.length) throw new ErrorApp(400, errores.join(" "));
  res.json(servicio.actualizar(req.params.id, datos));
};
export const cancelar = (req, res) => {
  servicio.cancelar(req.params.id);
  res.status(204).end();
};
