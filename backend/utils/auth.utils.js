import jwt from "jsonwebtoken";
const secreto = () => process.env.JWT_SECRET || "secreto-solo-desarrollo";
export const firmarToken = (usuario) => jwt.sign({ usuario, rol: "admin" }, secreto(), { expiresIn: "8h" });
export const verificarToken = (token) => jwt.verify(token, secreto());
