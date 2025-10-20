// index.js
const express = require('express');
const app = express();

app.use(express.json());

// Rutas
const productosRouter = require('./routes/productos.routes');
app.use('/api/productos', productosRouter);

// Middleware simple para ruta raíz
app.get('/', (req, res) => {
  res.send('API REST simulada - /api/productos');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API REST simulada escuchando en http://localhost:${PORT}`);
});
