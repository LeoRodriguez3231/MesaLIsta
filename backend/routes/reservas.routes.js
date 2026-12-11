import { Router } from "express";
import * as c from "../controllers/reservas.controller.js";
import { requiereAdmin } from "../middleware/auth.middleware.js";
import { asyncHandler as h } from "../utils/async.utils.js";
const router = Router();
router.get("/disponibilidad", h(c.disponibilidad)); // público, sin datos personales
router.post("/", h(c.crear)); // público
router.get("/:id", h(c.obtener)); // público (id aleatorio UUID)
router.get("/", requiereAdmin, h(c.listar)); // solo administrador
router.put("/:id", requiereAdmin, h(c.actualizar)); // solo administrador
router.delete("/:id", requiereAdmin, h(c.cancelar)); // solo administrador
export default router;
