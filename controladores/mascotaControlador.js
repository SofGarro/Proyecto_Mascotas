const Mascota = require('../modelos/mascotaEsquema');
const fs = require('fs');
const path = require('path');


// Crear publicación
exports.crearMascota = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ ok: false, error: 'No se subió ninguna imagen' });
    }

    const nueva = new Mascota({
      imagen: '/uploads/' + req.file.filename,
      comentario: req.body.comentario
    });

    await nueva.save();
    res.json({ ok: true, mascota: nueva });

  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
};

// Obtener todas las publicaciones
exports.obtenerFeed = async (req, res) => {
  try {
    const mascotas = await Mascota.find().sort({ fecha: -1 });
    res.json(mascotas);
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
};

// Eliminar publicación
exports.eliminarMascota = async (req, res) => {
  try {
    const mascota = await Mascota.findById(req.params.id);
    if (!mascota) return res.status(404).json({ ok: false, error: 'No encontrada' });

    // Elimina la imagen del disco
    const rutaImagen = path.join(__dirname, '..', mascota.imagen);
    if (fs.existsSync(rutaImagen)) fs.unlinkSync(rutaImagen);

    await Mascota.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (error) {
    res.status(500).json({ ok: false, error: 'Error al eliminar' });
  }
};

exports.editarMascota = async (req, res) => {
  try {
    const mascota = await Mascota.findById(req.params.id);
    if (!mascota) return res.status(404).json({ ok: false, error: 'No encontrada' });

    // Si hay nueva imagen, elimina la anterior y guarda la nueva
    if (req.file) {
      const rutaImagen = path.join(__dirname, '..', mascota.imagen);
      if (fs.existsSync(rutaImagen)) fs.unlinkSync(rutaImagen);
      mascota.imagen = '/uploads/' + req.file.filename;
    }

    if (req.body.comentario) mascota.comentario = req.body.comentario;
    await mascota.save();
    res.json({ ok: true, mascota });
  } catch (error) {
    res.status(500).json({ ok: false, error: 'Error al editar' });
  }
};