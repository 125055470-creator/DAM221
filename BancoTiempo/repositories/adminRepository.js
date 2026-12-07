import { conectarBD } from '../database/database';

// busca un admin por su correo (si no existe regresa null)
export async function buscarAdmin(correo) {
  const bd = await conectarBD();
  const admin = await bd.getFirstAsync(
    'SELECT * FROM administradores WHERE correo = ?',
    [correo]
  );
  return admin;
}

// guarda un administrador nuevo (siempre con rol 'admin')
export async function guardarAdmin(nombre, correo, contrasena) {
  const bd = await conectarBD();
  await bd.runAsync(
    'INSERT INTO administradores (nombre, correo, contrasena, rol) VALUES (?, ?, ?, ?)',
    [nombre, correo, contrasena, 'admin']
  );
}

export async function listarAdmins() {
  const bd = await conectarBD();
  const lista = await bd.getAllAsync('SELECT * FROM administradores');
  return lista;
}

export async function cambiarActivo(id, activo) {
  const bd = await conectarBD();
  await bd.runAsync(
    'UPDATE administradores SET activo = ? WHERE id = ?',
    [activo, id]
  );
}