const Ciudad = require('../models/ciudad');

exports.createCiudad = async (req, res) => {
  try {
    const nuevaCiudad = await Ciudad.create(req.body);
    res.status(201).json(nuevaCiudad);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllCiudades = async (req, res) => {
  try {
    const ciudades = await Ciudad.findAll();
    res.status(200).json(ciudades);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};