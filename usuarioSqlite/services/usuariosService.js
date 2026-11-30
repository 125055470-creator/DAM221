import { obtenerUsuarios, agregarUsuario, actualizarUsuario, eliminarUsuario } from '../repositories/usuariosRepository';

export async function consultarUsuarios() {
    return await obtenerUsuarios();
}

export async function registrarUsuario(nombre, edad) {
    if (nombre.trim() === '') {
        return false;
    }

    const edadNumero = Number(edad);

    if (!Number.isInteger(edadNumero) || edadNumero <= 0) {
        return false;
    }

    await agregarUsuario(nombre, edadNumero);
    return true;
}

export async function modificarUsuario(id, nombre, edad) {
    if (nombre.trim() === '') {
        return false;
    }

    const edadNumero = Number(edad);

    if (!Number.isInteger(edadNumero) || edadNumero <= 0) {
        return false;
    }

    await actualizarUsuario(id, nombre, edadNumero);
    return true;
}

export async function borrarUsuario(id) {
    await eliminarUsuario(id);
    return true;
}