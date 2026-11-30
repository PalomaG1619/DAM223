
import * as SQLite from 'expo-sqlite';

// Abrir base de datos
const dbPromise = SQLite.openDatabaseAsync('usuarios.db');

// Crear tabla de usuarios
export async function inicializarBaseDatos() {
  const db = await dbPromise;

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      edad INTEGER NOT NULL
    );
  `);

  return db;
}

// Obtener conexión
export async function obtenerConexion() {
  return await dbPromise;
}
