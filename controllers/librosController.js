const db = require('../config/db'); 

// Métodos exportados
exports.crearLibro = async (req, res) => {
  const { titulo, numpaginas, categoria } = req.body;
  // Validación de backend
  if (!titulo || !numpaginas || !categoria) {
    return res.status(400).json({ mensaje: 'Falta completar los campos' });
  }
  const sql = "INSERT INTO libros (titulo, numpaginas, categoria) VALUES (?, ?, ?)";
  try {
    const [result] = await db.query(sql, [titulo, numpaginas, categoria]);
    res.status(201).json({
      id: result.insertId,
      mensaje: 'Libro registrado correctamente'
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ mensaje: 'Error interno del servidor' });
  }
};

exports.obtenerLibros = async (req, res) => {
  const sql = "SELECT id, titulo, numpaginas, categoria FROM libros";
  try {
    const [libros] = await db.query(sql);
    res.status(200).json(libros);
  } catch (e) {
    console.error(e);
    res.status(500).json({ mensaje: 'Error interno del servidor' });
  }
};

exports.obtenerLibroPorId = async (req, res) => {
  const { id } = req.params;
  const sql = "SELECT id, titulo, numpaginas, categoria FROM libros WHERE id = ?";
  try {
    const [libros] = await db.query(sql, [id]);
    if (libros.length === 0) {
      return res.status(404).json({ mensaje: 'No encontramos el libro' });
    }
    res.status(200).json(libros[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ mensaje: 'Error interno del servidor' });
  }
};

exports.actualizarLibro = async (req, res) => {
  const { id } = req.params;
  const { titulo, numpaginas, categoria } = req.body;
  let sqlParts = [];
  let values = [];
  if (titulo) {
    sqlParts.push('titulo = ?');
    values.push(titulo);
  }
  if (numpaginas) {
    sqlParts.push('numpaginas = ?');
    values.push(numpaginas);
  }
  if (categoria) {
    sqlParts.push('categoria = ?');
    values.push(categoria);
  }
  if (sqlParts.length === 0) {
    return res.status(400).json({ mensaje: 'No hay datos por actualizar' });
  }
  const sql = `UPDATE libros SET ${sqlParts.join(', ')} WHERE id = ?`;
  values.push(id);
  try {
    const [result] = await db.query(sql, values);
    if (result.affectedRows === 0) {
      return res.status(404).json({ mensaje: 'No encontramos el libro con el ID' });
    }
    res.status(200).json({ mensaje: 'Libro actualizado correctamente' });
  } catch (e) {
    console.error(e);
    res.status(500).json({ mensaje: 'Error interno en el servidor' });
  }
};

exports.eliminarLibro = async (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM libros WHERE id = ?";
  try {
    const [result] = await db.query(sql, [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ mensaje: 'No encontramos el libro' });
    }
    res.status(200).json({ mensaje: 'Libro eliminado correctamente' });
  } catch (e) {
    console.error(e);
    res.status(500).json({ mensaje: 'Error interno del servidor' });
  }
};