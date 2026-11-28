
import {
    guardarUsuarios,
    obtenerUsuarios
} from "../storage/LocalStorage";

// Validar los datos del usuario
function validarDatos(nombre, edad) {

    // Validar que el nombre no esté vacío
    if (!nombre || !nombre.trim()) {
        throw new Error("El nombre es obligatorio");
    }

    // Validar que tenga mínimo 3 caracteres
    if (nombre.trim().length < 3) {
        throw new Error("El nombre debe tener al menos 3 caracteres");
    }

    // Validar que la edad no esté vacía
    if (edad === "" || edad === null || edad === undefined || String(edad).trim() === "") {
        throw new Error("La edad es obligatoria");
    }

    // Validar que la edad sea un número positivo
    const edadNumero = Number(edad);

    if (!Number.isFinite(edadNumero) || edadNumero <= 0) {
        throw new Error("Ingresa una edad válida");
    }

    return {
        nombre: nombre.trim(),
        edad: edadNumero
    };
}


// Registrar un usuario
export async function registrarUsuario(nombre, edad) {

    const datos = validarDatos(nombre, edad);

    const usuarios = await obtenerUsuarios();

    const nuevoUsuario = {
        id: Date.now().toString(),
        nombre: datos.nombre,
        edad: datos.edad
    };

    usuarios.push(nuevoUsuario);

    await guardarUsuarios(usuarios);

    return nuevoUsuario;
}


// Consultar usuarios
export async function consultarUsuarios() {

    return await obtenerUsuarios();

}


// Eliminar un usuario
export async function eliminarUsuario(id) {

    const usuarios = await obtenerUsuarios();

    const nuevosUsuarios = usuarios.filter(
        usuario => usuario.id !== String(id)
    );

    await guardarUsuarios(nuevosUsuarios);

}


// Actualizar un usuario
export async function actualizarUsuario(id, nombre, edad) {

    const datos = validarDatos(nombre, edad);

    const usuarios = await obtenerUsuarios();

    const indice = usuarios.findIndex(
        usuario => usuario.id === String(id)
    );

    if (indice === -1) {
        throw new Error("No se encontró el usuario");
    }

    usuarios[indice] = {
        ...usuarios[indice],
        nombre: datos.nombre,
        edad: datos.edad
    };

    await guardarUsuarios(usuarios);

    return usuarios[indice];

}
