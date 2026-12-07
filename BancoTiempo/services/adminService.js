import { buscarAdmin, listarAdmins, cambiarActivo, guardarAdmin } from '../repositories/adminRepository';

export async function entrarAdmin(correo, contrasena) {
  const admin = await buscarAdmin(correo);

  if (admin === null || admin.contrasena !== contrasena) {
    throw new Error('Correo o contraseña incorrectos');
  }

  // si el super admin la desactivó, no puede entrar
  if (admin.activo === 0) {
    throw new Error('Esta cuenta está desactivada');
  }

  return admin;
}

export async function crearAdmin(nombre, correo, contrasena) {
  // 1. que no haya campos vacíos
  if (nombre === '' || correo === '' || contrasena === '') {
    throw new Error('Llena todos los campos');
  }

  // 2. contraseña mínimo 8 caracteres
  if (contrasena.length < 8) {
    throw new Error('La contraseña debe tener mínimo 8 caracteres');
  }

  // 3. que el correo no esté repetido
  const yaExiste = await buscarAdmin(correo);
  if (yaExiste !== null) {
    throw new Error('Ya existe un administrador con ese correo');
  }

  // 4. si todo está bien, se guarda
  await guardarAdmin(nombre, correo, contrasena);
}

export async function obtenerAdmins() {
  return await listarAdmins();
}

export async function cambiarEstadoAdmin(admin) {
  if (admin.rol === 'super') {
    throw new Error('No se puede desactivar al super administrador');
  }

  let nuevoEstado = 1;

  if (admin.activo === 1) {
    nuevoEstado = 0;
  }

  await cambiarActivo(admin.id, nuevoEstado);
}

