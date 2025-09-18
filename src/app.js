const express = require('express');
const { sequelize, connectDB } = require('./config/database');
const usuarioRoutes = require('./routes/usuarioRoutes');
const ciudadRoutes = require('./routes/ciudadRoutes');

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const syncModels = async () => {
  try {
    await sequelize.sync();
    console.log('Modelos sincronizados con la base de datos.');
  } catch (error) {
    console.error('Error al sincronizar los modelos:', error);
  }
};

app.use('/api/usuarios', usuarioRoutes);
app.use('/api/ciudades', ciudadRoutes);

// Ruta para la documentación de Swagger UI
app.use('/api', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const startServer = async () => {
  await connectDB();
  await syncModels();
  app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
  });
};

startServer();