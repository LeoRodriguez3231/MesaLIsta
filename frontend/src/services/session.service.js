export const SESSION_EVENT = "mesalista:sesion";
const K_TOKEN = "mesalista:token";
const K_USER = "mesalista:usuario";
const avisar = () => window.dispatchEvent(new Event(SESSION_EVENT));
export const getToken = () => sessionStorage.getItem(K_TOKEN);
export const getUsuario = () => sessionStorage.getItem(K_USER);
export function setSession({ token, usuario }) {
  sessionStorage.setItem(K_TOKEN, token);
  sessionStorage.setItem(K_USER, usuario);
  avisar();
}
export function clearSession() {
  sessionStorage.removeItem(K_TOKEN);
  sessionStorage.removeItem(K_USER);
  avisar();
}
