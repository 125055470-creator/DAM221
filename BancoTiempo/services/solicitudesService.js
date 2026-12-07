import { guardarSolicitud, consultarServicio, listarRecibidas, listarEnviadas, actualizarEstado, completarSolicitud } from '../repositories/solicitudesRepository';

export async function registrarSolicitud(usuarioId, servicioId, fecha) {
  if (!usuarioId || !servicioId || !fecha.trim()) {
    throw new Error('Llena todos los campos');
  }

  await guardarSolicitud(
    Number(usuarioId),
    Number(servicioId),
    fecha.trim()
  );
}

export async function obtenerDetalleServicio(servicioId) {
  if (!servicioId) {
    throw new Error('No se encontró el servicio');
  }

  const servicio = await consultarServicio(Number(servicioId));

  if (!servicio) {
    throw new Error('El servicio no existe');
  }

  return servicio;
}

export async function obtenerRecibidas(usuarioId) {
  if (!usuarioId) {
    throw new Error('No se encontró el usuario');
  }

  return await listarRecibidas(Number(usuarioId));
}

export async function obtenerEnviadas(usuarioId) {
  if (!usuarioId) {
    throw new Error('No se encontró el usuario');
  }

  return await listarEnviadas(Number(usuarioId));
}

export async function cambiarEstado(solicitudId, usuarioId, estado) {
  if (!solicitudId || !usuarioId) {
    throw new Error('Faltan datos');
  }

  await actualizarEstado(
    Number(solicitudId),
    Number(usuarioId),
    estado
  );
}

export async function finalizarIntercambio(solicitudId, usuarioId) {
  if (!solicitudId || !usuarioId) {
    throw new Error('Faltan datos');
  }

  await completarSolicitud(
    Number(solicitudId),
    Number(usuarioId)
  );
}

