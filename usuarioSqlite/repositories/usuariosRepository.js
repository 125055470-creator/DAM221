import { conectarDB } from '../database/database';

export async function obtenerUsuarios() {
    const db = await conectarDB();

    const usuarios = await db.getAllAsync(
        'SELECT * FROM usuarios'
    );

    return usuarios;
}

export async function agregarUsuario(nombre, edad) {
    const db = await conectarDB();

    await db.runAsync(
        'INSERT INTO usuarios (nombre, edad) VALUES (?, ?)',
        [nombre, edad]
    );
}

export async function actualizarUsuario(id, nombre, edad) {
    const db = await conectarDB();

    await db.runAsync(
        'UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?',
        [nombre, edad, id]
    );
}

export async function eliminarUsuario(id) {
    const db = await conectarDB();

    await db.runAsync(
        'DELETE FROM usuarios WHERE id = ?',
        [id]
    );
}