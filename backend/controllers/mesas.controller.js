import * as servicio from "../services/mesas.service.js";
import { reservasPorMesa } from "../services/reservas.service.js";
import { validarMesa } from "../utils/mesas.utils.js";
import { ErrorApp } from "../utils/errores.utils.js";

const validar = (body) => {
  const { errores, datos } = validarMesa(body);
  if (errores.length) throw new ErrorApp(400, errores.join(" "));
  return datos;
};
export const listar = (req, res) => res.json(servicio.listar());
export const crear = (req, res) => res.status(201).json(servicio.crear(validar(req.body)));
export const actualizar = (req, res) =>
  res.json(servicio.actualizar(req.params.id, validar(req.body), reservasPorMesa(req.params.id)));
export const eliminar = (req, res) => {
  servicio.eliminar(req.params.id, reservasPorMesa(req.params.id));
  res.status(204).end();
};
