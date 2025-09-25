const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const ordersRoutes = require('./routes/orders');

const app = express();
app.use(bodyParser.json());
app.use(cors());

// Servir frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// Rutas backend
app.use('/orders', ordersRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor iniciado en puerto ${PORT}`);
});