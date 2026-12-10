# API MesaLista

Base: `http://localhost:4000` · Respuestas JSON · Errores: `{ "error": "mensaje" }`

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| GET | /api/salud | público | Comprobación del servidor |
| GET | /api/mesas | público | Lista de mesas (id, nombre, capacidad) |
| GET | /api/reservas/disponibilidad?mes=AAAA-MM | público | Reservas del mes sin datos personales |
| POST | /api/reservas | público | Crea una reserva. 201, 400 (datos), 409 (mesa ocupada) |
| GET | /api/reservas/:id | público | Una reserva por su id (UUID) |
| GET | /api/reservas?fecha=AAAA-MM-DD | admin | Reservas completas del día |
| DELETE | /api/reservas/:id | admin | Cancela una reserva (204) |
| POST | /api/auth/login | público | `{usuario, password}` → `{token}` (JWT, 8 h) |
| GET | /api/eventos | público | Tiempo real (Server-Sent Events) |

Autenticación admin: cabecera `Authorization: Bearer <token>`.

Regla anti-duplicados: cada reserva ocupa una mesa 90 minutos; dos reservas de la misma mesa y fecha no pueden traslaparse.
