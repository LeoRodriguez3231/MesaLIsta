# MesaLista (frontend + backend)

Reservas de mesas para restaurantes. Evaluación final de Desarrollo de Interfaces 2 · Zegel.

- **Integrantes:** Leo Rodriguez Quito, Dayana Bermeo Curo, Richard Cerna Huamani
- **Figma:** https://www.figma.com/design/mGQ5nw218DWx9Xr1bOnkBm
- **Repositorio:** https://github.com/LeoRodriguez3231/mesalista · **App publicada:** https://mesa-l-ista.vercel.app

```
frontend/   React 18 + Vite + React Router (loaders y actions)
backend/    Node + Express + JWT + tiempo real (SSE)
docs/       DESPLIEGUE.md y guías
render.yaml Blueprint del backend · .github/workflows/ci.yml
```

## Ejecutar en local (VS Code, dos terminales)
Requiere Node.js 18 o superior.
```bash
# Terminal 1 – backend
cd backend
npm install
copy .env.example .env      # Windows (en Mac/Linux: cp .env.example .env)
npm run seed                # opcional: reservas de ejemplo
npm run dev                 # http://localhost:4000

# Terminal 2 – frontend
cd frontend
npm install
copy .env.example .env
npm run dev                 # http://localhost:5173
```
Administrador: `http://localhost:5173/admin` → usuario `admin`, contraseña `admin123` (se cambian en `backend/.env`).

## Pruebas
```bash
cd backend  && npm test          # test runner de Node
cd frontend && npm test          # Jest + Testing Library
```

## Qué se aplicó
- **React Router:** `createBrowserRouter`, rutas anidadas, `errorElement`, ruta protegida de administrador.
- **Loaders:** `disponibilidadLoader`, `reservaLoader`, `adminReservasLoader` (cargan datos antes de pintar la página).
- **Actions:** `crearReservaAction`, `loginAction`, `adminAction` (envían formularios con `<Form>` y `useSubmit`).
- **useCallback / useMemo / React.memo:** calendario, disponibilidad, formulario, panel de administrador, contexto de autenticación.
- **CRUD del administrador (visible en `/admin`):** pestaña *Reservas* (crear manual, ver en tabla, editar, cancelar con confirmación) y pestaña *Mesas* (crear, ver, editar, eliminar). Cada operación es un *action* de React Router y un endpoint protegido del backend.
- **Contexto de autenticación** (`AuthProvider` + `useAuth`), servicios HTTP, hook `useWeather` (API externa Open-Meteo) y `useTiempoReal` (SSE).
- **Backend:** controladores, rutas, middleware, servicios, utilidades y regla anti-duplicados validada también en el servidor.
- **Despliegue:** Vercel (frontend) + Render (backend). Ver `docs/DESPLIEGUE.md`.
