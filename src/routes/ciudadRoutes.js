const express = require("express");
const router = express.Router();
const ciudadController = require("../controllers/ciudadController");

/**
 * @swagger
 * tags:
 *   name: Ciudades
 *   description: Endpoints para la gestión de ciudades.
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Ciudad:
 *       type: object
 *       required:
 *         - nombre
 *       properties:
 *         id:
 *           type: integer
 *           description: El ID autogenerado de la ciudad.
 *           example: 1
 *         nombre:
 *           type: string
 *           description: El nombre de la ciudad.
 *           example: "Buenos Aires"
 */

/**
 * @swagger
 * /ciudades:
 *   post:
 *     summary: Crea una nueva ciudad.
 *     tags: [Ciudades]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Ciudad'
 *     responses:
 *       201:
 *         description: La ciudad fue creada exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Ciudad'
 *       500:
 *         description: Error del servidor.
 */
router.post("/", ciudadController.createCiudad);

/**
 * @swagger
 * /ciudades:
 *   get:
 *     summary: Retorna la lista de todas las ciudades.
 *     tags: [Ciudades]
 *     responses:
 *       200:
 *         description: Lista de ciudades recuperada exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Ciudad'
 *       500:
 *         description: Error del servidor.
 */
router.get("/", ciudadController.getAllCiudades);

module.exports = router;