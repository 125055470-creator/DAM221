
import { conectarBD } from '../database/database';

export async function guardarSolicitud(usuarioId, servicioId, fecha) {
  const bd = await conectarBD();

  const servicio = await bd.getFirstAsync(
    'SELECT * FROM servicios WHERE id = ? AND activo = 1',
    [servicioId]
  );

  if (!servicio) {
    throw new Error('El servicio no está disponible');
  }

  if (Number(servicio.usuario_id) === usuarioId) {
    throw new Error('No puedes solicitar tu propio servicio');
  }

  const existente = await bd.getFirstAsync(
    `SELECT * FROM solicitudes
    WHERE servicio_id = ? AND solicitante_id = ?
    AND estado IN ('pendiente', 'aceptada')`,
    [servicioId, usuarioId]
  );

  if (existente) {
    throw new Error('Ya tienes una solicitud para este servicio');
  }

  await bd.runAsync(
    `INSERT INTO solicitudes
    (servicio_id, solicitante_id, proveedor_id, fecha, estado)
    VALUES (?, ?, ?, ?, ?)`,
    [servicioId, usuarioId, servicio.usuario_id, fecha, 'pendiente']
  );
}

export async function consultarServicio(servicioId) {
  const bd = await conectarBD();

  return await bd.getFirstAsync(
    `SELECT servicios.*, usuarios.nombre AS usuario
    FROM servicios
    INNER JOIN usuarios ON servicios.usuario_id = usuarios.id
    WHERE servicios.id = ?`,
    [servicioId]
  );
}

export async function listarRecibidas(usuarioId) {
  const bd = await conectarBD();

  return await bd.getAllAsync(
    `SELECT solicitudes.*, servicios.titulo AS servicio,
    servicios.duracion, usuarios.nombre AS usuario
    FROM solicitudes
    INNER JOIN servicios ON solicitudes.servicio_id = servicios.id
    INNER JOIN usuarios ON solicitudes.solicitante_id = usuarios.id
    WHERE solicitudes.proveedor_id = ?
    ORDER BY solicitudes.id DESC`,
    [usuarioId]
  );
}

export async function listarEnviadas(usuarioId) {
  const bd = await conectarBD();

  return await bd.getAllAsync(
    `SELECT solicitudes.*, servicios.titulo AS servicio,
    servicios.duracion, usuarios.nombre AS usuario
    FROM solicitudes
    INNER JOIN servicios ON solicitudes.servicio_id = servicios.id
    INNER JOIN usuarios ON solicitudes.proveedor_id = usuarios.id
    WHERE solicitudes.solicitante_id = ?
    ORDER BY solicitudes.id DESC`,
    [usuarioId]
  );
}

export async function actualizarEstado(solicitudId, usuarioId, estado) {
  const bd = await conectarBD();

  const solicitud = await bd.getFirstAsync(
    'SELECT * FROM solicitudes WHERE id = ?',
    [solicitudId]
  );

  if (!solicitud) {
    throw new Error('No se encontró la solicitud');
  }

  if (estado === 'cancelada') {
    if (solicitud.solicitante_id !== usuarioId || solicitud.estado !== 'pendiente') {
      throw new Error('No puedes cancelar esta solicitud');
    }
  } else if (estado === 'aceptada' || estado === 'rechazada') {
    if (solicitud.proveedor_id !== usuarioId || solicitud.estado !== 'pendiente') {
      throw new Error('No puedes modificar esta solicitud');
    }
  } else {
    throw new Error('Estado no válido');
  }

  const resultado = await bd.runAsync(
    'UPDATE solicitudes SET estado = ? WHERE id = ? AND estado = ?',
    [estado, solicitudId, solicitud.estado]
  );

  if (resultado.changes === 0) {
    throw new Error('La solicitud ya fue modificada');
  }
}

export async function completarSolicitud(solicitudId, usuarioId) {
  const bd = await conectarBD();

  await bd.withTransactionAsync(async () => {

    const solicitud = await bd.getFirstAsync(
      `SELECT solicitudes.*, servicios.titulo, servicios.duracion
      FROM solicitudes
      INNER JOIN servicios ON solicitudes.servicio_id = servicios.id
      WHERE solicitudes.id = ?`,
      [solicitudId]
    );

    if (!solicitud) {
      throw new Error('No se encontró la solicitud');
    }

    if (solicitud.estado !== 'aceptada') {
      throw new Error('La solicitud no está aceptada');
    }

    if (solicitud.solicitante_id !== usuarioId) {
      throw new Error('Solo el solicitante puede confirmar el intercambio');
    }

    const costo = Number(solicitud.duracion);

    if (!Number.isFinite(costo) || costo <= 0) {
      throw new Error('La duración del servicio no es válida');
    }

    const resultado = await bd.getFirstAsync(
      `SELECT COALESCE(SUM(cantidad), 0) AS total
      FROM movimientos
      WHERE usuario_id = ?`,
      [solicitud.solicitante_id]
    );

    const saldo = 5 + resultado.total;

    if (saldo < costo) {
      throw new Error('No tienes suficientes créditos');
    }

    const actualizacion = await bd.runAsync(
      `UPDATE solicitudes
      SET estado = 'completada'
      WHERE id = ? AND estado = 'aceptada'`,
      [solicitudId]
    );

    if (actualizacion.changes === 0) {
      throw new Error('El intercambio ya fue modificado');
    }

    const fecha = new Date().toISOString();

    await bd.runAsync(
      `INSERT INTO movimientos
      (usuario_id, solicitud_id, concepto, cantidad, fecha)
      VALUES (?, ?, ?, ?, ?)`,
      [
        solicitud.solicitante_id,
        solicitudId,
        'Servicio recibido: ' + solicitud.titulo,
        -costo,
        fecha
      ]
    );

    await bd.runAsync(
      `INSERT INTO movimientos
      (usuario_id, solicitud_id, concepto, cantidad, fecha)
      VALUES (?, ?, ?, ?, ?)`,
      [
        solicitud.proveedor_id,
        solicitudId,
        'Servicio realizado: ' + solicitud.titulo,
        costo,
        fecha
      ]
    );

  });
}
