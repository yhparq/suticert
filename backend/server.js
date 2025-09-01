const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('./database.js');

const app = express();
const PORT = 4000;

// --- Middlewares ---
app.use(cors());
app.use(express.json());

// ¡LÍNEA CLAVE AÑADIDA AQUÍ!
// Sirve los archivos de la carpeta 'uploads' de forma estática en la ruta '/uploads'
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// --- Configuración de Multer ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage: storage });

// --- API Endpoints ---

// GET: Obtener todas las plantillas
app.get('/api/templates', (req, res) => {
  const sql = "SELECT * FROM templates ORDER BY created_at DESC";
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(400).json({ "error": err.message });
    res.json({ "message": "success", "data": rows });
  });
});

// POST: Subir una nueva plantilla
app.post('/api/templates', upload.single('templateFile'), (req, res) => {
  const { coord_x, coord_y } = req.body;
  const file = req.file;
  if (!file) return res.status(400).json({ "error": "No se ha subido ningún archivo." });

  const sql = 'INSERT INTO templates (name, file_path, file_type, coord_x, coord_y) VALUES (?,?,?,?,?)';
  const params = [file.originalname, `/uploads/${file.filename}`, file.mimetype, coord_x, coord_y];
  
  db.run(sql, params, function(err) {
    if (err) return res.status(400).json({ "error": err.message });
    res.json({ "message": "success", "data": { id: this.lastID } });
  });
});

// DELETE: Eliminar una plantilla
app.delete('/api/templates/:id', (req, res) => {
  const { id } = req.params;
  const findSql = "SELECT file_path FROM templates WHERE id = ?";
  db.get(findSql, [id], (err, row) => {
    if (err) return res.status(400).json({ "error": err.message });
    if (row) {
      const filePath = path.join(__dirname, 'uploads', path.basename(row.file_path));
      fs.unlink(filePath, (fsErr) => {
        if (fsErr) console.error("Error al borrar el archivo:", fsErr);
      });
    }
  });

  const deleteSql = 'DELETE FROM templates WHERE id = ?';
  db.run(deleteSql, [id], function(err) {
    if (err) return res.status(400).json({ "error": err.message });
    if (this.changes === 0) return res.status(404).json({ "error": "No se encontró la plantilla." });
    res.json({ "message": "deleted" });
  });
});

// --- Historial Endpoints ---

// GET: Obtener todo el historial de generación
app.get('/api/history', (req, res) => {
  const sql = "SELECT * FROM generation_history ORDER BY generated_at DESC";
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(400).json({ "error": err.message });
    res.json({ "message": "success", "data": rows });
  });
});

// POST: Añadir una nueva entrada al historial
app.post('/api/history', (req, res) => {
  const { template_name, certificate_count } = req.body;
  if (!template_name || !certificate_count) {
    return res.status(400).json({ "error": "Faltan datos requeridos." });
  }

  const sql = 'INSERT INTO generation_history (template_name, certificate_count) VALUES (?,?)';
  const params = [template_name, certificate_count];
  
  db.run(sql, params, function(err) {
    if (err) return res.status(400).json({ "error": err.message });
    res.json({ "message": "success", "data": { id: this.lastID } });
  });
});

// --- Iniciar el servidor ---
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});