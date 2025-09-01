const sqlite3 = require('sqlite3').verbose();

// Se conectará a este archivo, creándolo si no existe.
const DB_SOURCE = 'suticert.sqlite';

const db = new sqlite3.Database(DB_SOURCE, (err) => {
  if (err) {
    // No se puede abrir la base de datos
    console.error(err.message);
    throw err;
  } else {
    console.log('Conectado a la base de datos SQLite.');
    db.serialize(() => {
      // Crear tabla de plantillas
      db.run(`CREATE TABLE IF NOT EXISTS templates (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        file_path TEXT NOT NULL UNIQUE,
        file_type TEXT NOT NULL,
        coord_x INTEGER NOT NULL,
        coord_y INTEGER NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )`, (err) => {
        if (err) {
          console.error('Error al crear la tabla "templates":', err.message);
        } else {
          console.log('Tabla "templates" asegurada.');
        }
      });

      // Crear tabla de historial de generación
      db.run(`CREATE TABLE IF NOT EXISTS generation_history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        template_name TEXT NOT NULL,
        certificate_count INTEGER NOT NULL,
        generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )`, (err) => {
        if (err) {
          console.error('Error al crear la tabla "generation_history":', err.message);
        } else {
          console.log('Tabla "generation_history" asegurada.');
        }
      });
    });
  }
});

module.exports = db;
