const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const Ciudad = require('./ciudad');

const Usuario = sequelize.define('Usuario', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  edad: {
    type: DataTypes.INTEGER,
  },
}, {
  tableName: 'usuarios',
});

// Relación: Un Usuario pertenece a una Ciudad
Usuario.belongsTo(Ciudad, {
  foreignKey: 'ciudadId', // Sequelize creará esta columna
  targetKey: 'id',
});

// Opcional: Una Ciudad tiene muchos Usuarios
Ciudad.hasMany(Usuario, {
  foreignKey: 'ciudadId',
});

module.exports = Usuario;