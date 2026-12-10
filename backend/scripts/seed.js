// Crea reservas de ejemplo en data/reservas.json: npm run seed
import fs from "node:fs";
import { randomUUID } from "node:crypto";
const hoy = new Date();
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const base = [["12:30", "Ana Ruiz", 2, 1], ["13:00", "Luis Peña", 4, 3], ["20:00", "Marta Díaz", 6, 5], ["20:30", "Carlos Vega", 4, 4]];
const lista = base.map(([hora, nombre, personas, mesaId], i) => ({
  id: randomUUID(), fecha: iso(hoy), hora, nombre, telefono: `99988877${i}`, personas, mesaId, creadaEn: new Date().toISOString(),
}));
fs.writeFileSync(new URL("../data/reservas.json", import.meta.url), JSON.stringify(lista, null, 2));
console.log(`Se crearon ${lista.length} reservas de ejemplo para hoy (${iso(hoy)}).`);
