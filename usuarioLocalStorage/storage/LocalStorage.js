
const CLAVE = "usuarios";

// Guardar usuarios
export async function guardarUsuarios(usuarios) {
    localStorage.setItem(CLAVE, JSON.stringify(usuarios));
}

// Obtener usuarios
export async function obtenerUsuarios() {
    const datos = localStorage.getItem(CLAVE);

    return datos ? JSON.parse(datos) : [];
}

// Eliminar usuarios
export async function eliminarUsuarios() {
    localStorage.removeItem(CLAVE);
}
