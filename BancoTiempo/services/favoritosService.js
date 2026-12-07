
import { listarFavoritos, guardarFavorito, eliminarFavorito } from '../repositories/favoritosRepository';

export async function obtenerFavoritos(usuarioId) {
  if (!usuarioId) {
    throw new Error('No se encontró el usuario');
  }

  return await listarFavoritos(Number(usuarioId));
}

export async function agregarFavorito(usuarioId, servicioId) {
  if (!usuarioId || !servicioId) {
    throw new Error('Faltan datos');
  }

  await guardarFavorito(Number(usuarioId), Number(servicioId));
}

export async function quitarFavorito(usuarioId, servicioId) {
  if (!usuarioId || !servicioId) {
    throw new Error('Faltan datos');
  }

  await eliminarFavorito(Number(usuarioId), Number(servicioId));
}
