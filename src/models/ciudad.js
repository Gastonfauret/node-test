const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Ciudad = sequelize.define('Ciudad', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
}, {
  tableName: 'ciudades',
  timestamps: false,
});

module.exports = Ciudad;