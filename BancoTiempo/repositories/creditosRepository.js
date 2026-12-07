
import { conectarBD } from '../database/database';

export async function consultarSaldo(usuarioId) {
  const bd = await conectarBD();

  const resultado = await bd.getFirstAsync(
    `SELECT COALESCE(SUM(cantidad), 0) AS total
    FROM movimientos
    WHERE usuario_id = ?`,
    [usuarioId]
  );

  return 5 + resultado.total;
}

export async function listarMovimientos(usuarioId) {
  const bd = await conectarBD();

  return await bd.getAllAsync(
    `SELECT * FROM movimientos
    WHERE usuario_id = ?
    ORDER BY id DESC`,
    [usuarioId]
  );
}
