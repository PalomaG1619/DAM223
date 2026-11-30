
import { inicializarBaseDatos } from "../database/database";

// Registrar usuario
export async function registrarUsuarioDB(nombre, edad) {
  const db = await inicializarBaseDatos();

  const resultado = await db.runAsync(
    "INSERT INTO usuarios (nombre, edad) VALUES (?, ?)",
    nombre,
    edad
  );

  return resultado.lastInsertRowId;
}

// Consultar usuarios
export async function consultarUsuariosDB() {
  const db = await inicializarBaseDatos();

  const usuarios = await db.getAllAsync(
    "SELECT * FROM usuarios ORDER BY id DESC"
  );

  return usuarios;
}

// Actualizar usuario
export async function actualizarUsuarioDB(id, nombre, edad) {
  const db = await inicializarBaseDatos();

  const resultado = await db.runAsync(
    "UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?",
    nombre,
    edad,
    id
  );

  return resultado.changes;
}

// Eliminar usuario
export async function eliminarUsuarioDB(id) {
  const db = await inicializarBaseDatos();

  const resultado = await db.runAsync(
    "DELETE FROM usuarios WHERE id = ?",
    id
  );

  return resultado.changes;
}
