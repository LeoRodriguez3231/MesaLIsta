# Guía de despliegue de MesaLista

Arquitectura: **frontend (React + Vite) en Vercel** y **backend (Node + Express) en Render**. Ambos tienen plan gratuito.

## 0. Antes de empezar
1. Sube el proyecto completo (carpetas `frontend/` y `backend/`) a un repositorio de GitHub.
2. Comprueba que funciona en tu computadora (ver README): `npm test` en ambas carpetas.

## 1. Backend en Render
1. Entra a **render.com** e inicia sesión con GitHub. Pulsa **New + → Web Service** y elige tu repositorio.
   (Alternativa: **New + → Blueprint**, que lee el archivo `render.yaml` de la raíz.)
2. Configura:
   - **Root Directory:** `backend`
   - **Runtime:** Node · **Build Command:** `npm install` · **Start Command:** `npm start`
   - **Plan:** Free
3. En **Environment** agrega las variables:
   | Variable | Valor |
   |---|---|
   | `JWT_SECRET` | una cadena larga y aleatoria |
   | `ADMIN_USER` | `admin` (o el que quieras) |
   | `ADMIN_PASSWORD` | una contraseña propia (no uses `admin123`) |
   | `CORS_ORIGIN` | por ahora `http://localhost:5173` (lo cambias en el paso 3) |
4. Pulsa **Create Web Service**. Cuando termine, copia la URL (por ejemplo `https://mesalista-api.onrender.com`).
5. Prueba abrir `https://TU-URL.onrender.com/api/salud`: debe responder `{"ok":true}`.

## 2. Frontend en Vercel
1. Entra a **vercel.com**, inicia sesión con GitHub y pulsa **Add New → Project**. Elige el mismo repositorio.
2. Configura:
   - **Root Directory:** `frontend`
   - **Framework Preset:** Vite (se detecta solo)
   - **Environment Variables:** `VITE_API_URL` = la URL de Render del paso anterior (sin barra final)
3. Pulsa **Deploy**. Vercel te da una URL como `https://mesalista.vercel.app`.
   El archivo `frontend/vercel.json` hace que las rutas (`/admin`, `/confirmacion/...`) funcionen al recargar la página.

## 3. Conectar ambos (CORS)
1. Vuelve a Render → tu servicio → **Environment** y cambia `CORS_ORIGIN` por la URL de Vercel (si tienes varias, sepáralas con coma).
2. Guarda: Render reinicia solo el servicio.

## 4. Verificación final
- [ ] Abre la URL de Vercel: se ve el calendario y la disponibilidad.
- [ ] Crea una reserva: te lleva a la confirmación.
- [ ] Intenta reservar la misma hora y mesa: no la permite.
- [ ] En `/admin/login` entra con tu usuario y contraseña; ves y cancelas reservas.
- [ ] Abre la app en dos ventanas: lo que reservas en una aparece en la otra (tiempo real).

## 5. Cosas importantes que debes saber
- **Render gratis se duerme** tras ~15 minutos sin uso: la primera petición tarda unos 30 a 50 segundos. Antes de exponer, abre la app 1 minuto antes.
- **Las reservas se guardan en un archivo** del servidor; en Render gratis el disco se borra al reiniciar o redesplegar. Para producción real se usaría una base de datos (por ejemplo PostgreSQL o MongoDB). Dilo en la exposición como mejora futura.
- Cambia siempre `ADMIN_PASSWORD` y `JWT_SECRET`; no subas el archivo `.env` a GitHub.
- Alternativa al frontend en Vercel: **Netlify** (carpeta base `frontend`, comando `npm run build`, carpeta de publicación `dist`; ya incluye `public/_redirects`).
- GitHub Pages no sirve para este frontend porque usa rutas del navegador (`BrowserRouter`).

## 6. Despliegue continuo
Cada `git push` a `main` vuelve a desplegar en Render y en Vercel. El workflow `.github/workflows/ci.yml` ejecuta las pruebas de backend y frontend en cada push.
