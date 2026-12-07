import { conectarBD } from '../database/database';

// guarda un usuario nuevo
export async function guardarUsuario(nombre, correo, contrasena) {
  const bd = await conectarBD();
  await bd.runAsync(
    'INSERT INTO usuarios (nombre, correo, contrasena) VALUES (?, ?, ?)',
    [nombre, correo, contrasena]
  );
}

// busca un usuario por su correo (si no existe regresa null)
export async function buscarUsuario(correo) {
  const bd = await conectarBD();
  const usuario = await bd.getFirstAsync(
    'SELECT * FROM usuarios WHERE correo = ?',
    [correo]
  );
  return usuario;
}