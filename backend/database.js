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
    db.run(`CREATE TABLE templates (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      file_path TEXT NOT NULL UNIQUE,
      file_type TEXT NOT NULL,
      coord_x INTEGER NOT NULL,
      coord_y INTEGER NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    (err) => {
      if (err) {
        // La tabla ya existe
        console.log('La tabla "templates" ya existe.');
      } else {
        // La tabla acaba de ser creada
        console.log('Tabla "templates" creada exitosamente.');
        // Opcional: Añadir datos de ejemplo
        // const insert = 'INSERT INTO templates (name, file_path, file_type, coord_x, coord_y) VALUES (?,?,?,?,?)';
        // db.run(insert, ["ejemplo.pdf", "/uploads/ejemplo.pdf", "pdf", 100, 200]);
      }
    });
  }
});

module.exports = db;
