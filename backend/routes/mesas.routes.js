import { Router } from "express";
import { listar } from "../controllers/mesas.controller.js";
const router = Router();
router.get("/", listar);
export default router;
