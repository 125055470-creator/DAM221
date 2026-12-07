
import {listarServicios,guardarServicio,listarCatalogoServicios} from '../repositories/serviciosRepository';

export async function obtenerServicios(usuarioId) {
  if (!usuarioId) {
    throw new Error('No se encontró el usuario');
  }

  return await listarServicios(Number(usuarioId));
}

export async function obtenerCatalogoServicios() {
  return await listarCatalogoServicios();
}

export async function registrarServicio(
  usuarioId, titulo, categoria, descripcion, duracion, disponibilidad, activo
) {
  if (
    !usuarioId ||
    !titulo.trim() ||
    !categoria.trim() ||
    !descripcion.trim() ||
    !duracion ||
    !disponibilidad
  ) {
    throw new Error('Llena todos los campos');
  }

  if (descripcion.trim().length < 50) {
    throw new Error('La descripción debe tener mínimo 50 caracteres');
  }

  await guardarServicio(
    Number(usuarioId),
    titulo.trim(),
    categoria.trim(),
    descripcion.trim(),
    duracion,
    disponibilidad,
    activo ? 1 : 0
  );
}
