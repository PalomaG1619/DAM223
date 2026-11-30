
import {
  registrarUsuarioDB,
  consultarUsuariosDB,
  actualizarUsuarioDB,
  eliminarUsuarioDB
} from "../repositories/usuariosRepository";

// Validar datos del usuario
function validarUsuario(nombre, edad) {
  if (!nombre || nombre.trim().length < 3) {
    throw new Error('El nombre debe tener al menos 3 caracteres');
  }

  if (!edad || !/^\d+$/.test(String(edad)) || Number(edad) <= 0) {
    throw new Error('Ingresa una edad entera válida');
  }
}


// Registrar usuario
export async function registrarUsuario(nombre, edad) {
  validarUsuario(nombre, edad);

  return await registrarUsuarioDB(
    nombre.trim(),
    Number(edad)
  );
}

// Consultar usuarios
export async function consultarUsuarios() {
  return await consultarUsuariosDB();
}

// Actualizar usuario
export async function actualizarUsuario(id, nombre, edad) {
  validarUsuario(nombre, edad);

  return await actualizarUsuarioDB(
    id,
    nombre.trim(),
    Number(edad)
  );
}

// Eliminar usuario
export async function eliminarUsuario(id) {
  return await eliminarUsuarioDB(id);
}
