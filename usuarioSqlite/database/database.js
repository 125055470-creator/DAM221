import { openDatabaseAsync } from 'expo-sqlite';

export async function conectarDB() {
    const db = await openDatabaseAsync('usuarios.db');

    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS usuarios (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            edad INTEGER NOT NULL
        );
    `);

    return db;
}