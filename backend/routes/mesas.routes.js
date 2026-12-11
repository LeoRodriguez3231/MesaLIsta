import { Router } from "express";
import * as c from "../controllers/mesas.controller.js";
import { requiereAdmin } from "../middleware/auth.middleware.js";
import { asyncHandler as h } from "../utils/async.utils.js";
const router = Router();
router.get("/", c.listar); // público
router.post("/", requiereAdmin, h(c.crear)); // solo administrador
router.put("/:id", requiereAdmin, h(c.actualizar));
router.delete("/:id", requiereAdmin, h(c.eliminar));
export default router;
