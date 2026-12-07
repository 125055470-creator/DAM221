
import { listarHabilidades, guardarHabilidad } from '../repositories/habilidadesRepository';

export async function obtenerHabilidades(usuarioId) {
  if (!usuarioId) {
    throw new Error('No se encontró el usuario');
  }

  return await listarHabilidades(Number(usuarioId));
}

export async function registrarHabilidad(usuarioId, titulo, categoria, nivel, descripcion, activo) {
  if (
    !usuarioId ||
    !titulo.trim() ||
    !categoria.trim() ||
    !nivel ||
    !descripcion.trim()
  ) {
    throw new Error('Llena todos los campos');
  }

  await guardarHabilidad(
    Number(usuarioId),
    titulo.trim(),
    categoria.trim(),
    nivel,
    descripcion.trim(),
    activo ? 1 : 0
  );
}
