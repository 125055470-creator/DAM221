
import { conectarBD } from '../database/database';

export async function listarServicios(usuarioId) {
  const bd = await conectarBD();

  return await bd.getAllAsync(
    'SELECT * FROM servicios WHERE usuario_id = ? ORDER BY id DESC',
    [usuarioId]
  );
}

export async function listarCatalogoServicios() {
  const bd = await conectarBD();

  return await bd.getAllAsync(
    `SELECT servicios.*, usuarios.nombre AS nombre_usuario
    FROM servicios
    INNER JOIN usuarios ON servicios.usuario_id = usuarios.id
    WHERE servicios.activo = 1
    ORDER BY servicios.id DESC`
  );
}

export async function guardarServicio(usuarioId, titulo, categoria, descripcion, duracion, disponibilidad, activo) {
  const bd = await conectarBD();

  await bd.runAsync(
    `INSERT INTO servicios
    (usuario_id, titulo, categoria, descripcion, duracion, disponibilidad, activo)
    VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [usuarioId, titulo, categoria, descripcion, duracion, disponibilidad, activo]
  );
}
