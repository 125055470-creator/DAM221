
import { conectarBD } from '../database/database';

export async function listarFavoritos(usuarioId) {
  const bd = await conectarBD();

  return await bd.getAllAsync(
    `SELECT servicios.*, usuarios.nombre AS usuario
    FROM favoritos
    INNER JOIN servicios ON favoritos.servicio_id = servicios.id
    INNER JOIN usuarios ON servicios.usuario_id = usuarios.id
    WHERE favoritos.usuario_id = ?`,
    [usuarioId]
  );
}

export async function guardarFavorito(usuarioId, servicioId) {
  const bd = await conectarBD();

  await bd.runAsync(
    'INSERT OR IGNORE INTO favoritos (usuario_id, servicio_id) VALUES (?, ?)',
    [usuarioId, servicioId]
  );
}

export async function eliminarFavorito(usuarioId, servicioId) {
  const bd = await conectarBD();

  await bd.runAsync(
    'DELETE FROM favoritos WHERE usuario_id = ? AND servicio_id = ?',
    [usuarioId, servicioId]
  );
}
