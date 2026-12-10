import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import mesasRoutes from "./routes/mesas.routes.js";
import reservasRoutes from "./routes/reservas.routes.js";
import { suscribir } from "./services/tiempoReal.service.js";
import { noEncontrado, manejadorErrores } from "./middleware/error.middleware.js";

dotenv.config();
const app = express();
const origenes = (process.env.CORS_ORIGIN || "http://localhost:5173").split(",").map((o) => o.trim());
app.use(cors({ origin: origenes }));
app.use(express.json());

app.get("/api/salud", (req, res) => res.json({ ok: true }));
app.get("/api/eventos", suscribir); // tiempo real (SSE)
app.use("/api/auth", authRoutes);
app.use("/api/mesas", mesasRoutes);
app.use("/api/reservas", reservasRoutes);
app.use(noEncontrado);
app.use(manejadorErrores);

export default app;
