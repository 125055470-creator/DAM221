
import { conectarBD } from '../database/database';

export async function listarHabilidades(usuarioId) {
  const bd = await conectarBD();

  const habilidades = await bd.getAllAsync(
    'SELECT * FROM habilidades WHERE usuario_id = ? ORDER BY id DESC',
    [usuarioId]
  );

  return habilidades;
}

export async function guardarHabilidad(usuarioId, titulo, categoria, nivel, descripcion, activo) {
  const bd = await conectarBD();

  await bd.runAsync(
    `INSERT INTO habilidades
    (usuario_id, titulo, categoria, nivel, descripcion, activo)
    VALUES (?, ?, ?, ?, ?, ?)`,
    [usuarioId, titulo, categoria, nivel, descripcion, activo]
  );
}
