import { guardarUsuario, buscarUsuario } from '../repositories/usuariosRepository';

export async function registrarUsuario(nombre, correo, contrasena) {
  // 1. que no haya campos vacíos
  if (nombre === '' || correo === '' || contrasena === '') {
    throw new Error('Llena todos los campos');
  }

  // 2. que la contraseña tenga mínimo 8 caracteres
  if (contrasena.length < 8) {
    throw new Error('La contraseña debe tener mínimo 8 caracteres');
  }

  // 3. que el correo no esté repetido
  const yaExiste = await buscarUsuario(correo);
  if (yaExiste !== null) {
    throw new Error('Ese correo ya está registrado');
  }

  // 4. si todo está bien, se guarda
  await guardarUsuario(nombre, correo, contrasena);
}

export async function entrarUsuario(correo, contrasena) {
  const usuario = await buscarUsuario(correo);

  if (usuario === null || usuario.contrasena !== contrasena) {
    throw new Error('Correo o contraseña incorrectos');
  }

  return usuario;
}