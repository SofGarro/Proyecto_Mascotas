const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const mascotaControlador = require('../controladores/mascotaControlador');

// Carpeta uploads
const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// Configuración de Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// Rutas
router.post('/upload', upload.single('imagen'), mascotaControlador.crearMascota);
router.get('/feed', mascotaControlador.obtenerFeed);
// ...existing code...
router.delete('/mascota/:id', mascotaControlador.eliminarMascota);
router.put('/mascota/:id', upload.single('imagen'), mascotaControlador.editarMascota);
// ...existing code...

module.exports = router;
