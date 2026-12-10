// Tiempo real con Server-Sent Events: avisa a todos los clientes cuando cambian las reservas
const clientes = new Set();
export function suscribir(req, res) {
  res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache", Connection: "keep-alive" });
  res.write(": conectado\n\n");
  clientes.add(res);
  req.on("close", () => clientes.delete(res));
}
export function emitir(tipo, datos = {}) {
  const mensaje = `data: ${JSON.stringify({ tipo, ...datos })}\n\n`;
  for (const res of clientes) res.write(mensaje);
}
export const totalClientes = () => clientes.size;
setInterval(() => { for (const res of clientes) res.write(": ping\n\n"); }, 25000).unref();
