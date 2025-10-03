const express = require('express');
const libroRoutes = require('./routes/librosRoutes'); 
const app = express();
const PORT = process.env.PORT || 3000;

// Comunicación en JSON
app.use(express.json());

// Rutas
app.use('/api/libros', libroRoutes); 

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});