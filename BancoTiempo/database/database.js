
import * as SQLite from 'expo-sqlite';

let baseDatos = null;

export async function conectarBD() {
  if (baseDatos === null) {
    baseDatos = await SQLite.openDatabaseAsync('bancotiempo.db');

    await baseDatos.execAsync(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT,
        correo TEXT,
        contrasena TEXT
      );

      CREATE TABLE IF NOT EXISTS administradores (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT,
        correo TEXT,
        contrasena TEXT,
        rol TEXT,
        activo INTEGER DEFAULT 1
      );

      CREATE TABLE IF NOT EXISTS habilidades (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        usuario_id INTEGER,
        titulo TEXT,
        categoria TEXT,
        nivel TEXT,
        descripcion TEXT,
        activo INTEGER DEFAULT 1,
        intercambiosCompletados INTEGER DEFAULT 0
      );

      CREATE TABLE IF NOT EXISTS servicios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        usuario_id INTEGER,
        titulo TEXT,
        categoria TEXT,
        descripcion TEXT,
        duracion INTEGER,
        disponibilidad TEXT,
        activo INTEGER DEFAULT 1
      );

      CREATE TABLE IF NOT EXISTS favoritos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        usuario_id INTEGER,
        servicio_id INTEGER,
        UNIQUE(usuario_id, servicio_id)
      );

      CREATE TABLE IF NOT EXISTS solicitudes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        servicio_id INTEGER,
        solicitante_id INTEGER,
        proveedor_id INTEGER,
        fecha TEXT,
        estado TEXT DEFAULT 'pendiente'
      );

      CREATE TABLE IF NOT EXISTS movimientos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        usuario_id INTEGER,
        solicitud_id INTEGER,
        concepto TEXT,
        cantidad REAL,
        fecha TEXT
      );

    `);

    const resultado = await baseDatos.getFirstAsync(
      'SELECT COUNT(*) AS total FROM administradores'
    );

    if (resultado.total === 0) {
      await baseDatos.runAsync(
        'INSERT INTO administradores (nombre, correo, contrasena, rol) VALUES (?, ?, ?, ?)',
        ['Super Administrador', 'super@correo.com', 'super1234', 'super']
      );

      await baseDatos.runAsync(
        'INSERT INTO administradores (nombre, correo, contrasena, rol) VALUES (?, ?, ?, ?)',
        ['Alexa', 'admin1@correo.com', 'admin1234', 'admin']
      );

      await baseDatos.runAsync(
        'INSERT INTO administradores (nombre, correo, contrasena, rol) VALUES (?, ?, ?, ?)',
        ['Danilo', 'admin2@correo.com', 'admin1234', 'admin']
      );

      await baseDatos.runAsync(
        'INSERT INTO administradores (nombre, correo, contrasena, rol) VALUES (?, ?, ?, ?)',
        ['Hernan', 'admin3@correo.com', 'admin1234', 'admin']
      );

      await baseDatos.runAsync(
        'INSERT INTO administradores (nombre, correo, contrasena, rol) VALUES (?, ?, ?, ?)',
        ['Renata', 'admin4@correo.com', 'admin1234', 'admin']
      );
    }
  }

  return baseDatos;
}
