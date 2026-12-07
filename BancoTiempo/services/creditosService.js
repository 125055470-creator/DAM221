
import { consultarSaldo, listarMovimientos } from '../repositories/creditosRepository';

export async function obtenerSaldo(usuarioId) {
  if (!usuarioId) {
    throw new Error('No se encontró el usuario');
  }

  return await consultarSaldo(Number(usuarioId));
}

export async function obtenerMovimientos(usuarioId) {
  if (!usuarioId) {
    throw new Error('No se encontró el usuario');
  }

  return await listarMovimientos(Number(usuarioId));
}
