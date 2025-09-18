const express = require("express");
const router = express.Router();
const usuarioController = require("../controllers/usuarioController");

/**
 * @swagger
 * tags:
 *   name: Usuarios
 *   description: Endpoints para la gestión de usuarios.
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Usuario:
 *       type: object
 *       required:
 *         - nombre
 *         - email
 *       properties:
 *         id:
 *           type: integer
 *           description: El ID autogenerado del usuario.
 *           example: 1
 *         nombre:
 *           type: string
 *           description: El nombre del usuario.
 *           example: "Juan Pérez"
 *         email:
 *           type: string
 *           description: El correo electrónico del usuario.
 *           example: "juan.perez@example.com"
 *         edad:
 *           type: integer
 *           description: La edad del usuario.
 *           example: 30
 *         ciudadId:
 *           type: integer
 *           description: El ID de la ciudad a la que pertenece el usuario.
 *           example: 1
 */

/**
 * @swagger
 * /usuarios:
 *   post:
 *     summary: Crea un nuevo usuario.
 *     tags: [Usuarios]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Usuario'
 *     responses:
 *       201:
 *         description: El usuario fue creado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Usuario'
 *       500:
 *         description: Error del servidor.
 */
router.post("/", usuarioController.createUsuario);

/**
 * @swagger
 * /usuarios:
 *   get:
 *     summary: Retorna la lista de todos los usuarios.
 *     tags: [Usuarios]
 *     responses:
 *       200:
 *         description: Lista de usuarios recuperada exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Usuario'
 *       500:
 *         description: Error del servidor.
 */
router.get("/", usuarioController.getAllUsuarios);

/**
 * @swagger
 * /usuarios/{id}:
 *   get:
 *     summary: Obtiene un usuario por su ID.
 *     tags: [Usuarios]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: El ID del usuario.
 *     responses:
 *       200:
 *         description: Usuario encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Usuario'
 *       404:
 *         description: El usuario no fue encontrado.
 */
router.get("/:id", usuarioController.getUsuarioById);

/**
 * @swagger
 * /usuarios/{id}:
 *   put:
 *     summary: Actualiza un usuario por su ID.
 *     tags: [Usuarios]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: El ID del usuario.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Usuario'
 *     responses:
 *       200:
 *         description: El usuario fue actualizado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Usuario'
 *       404:
 *         description: El usuario no fue encontrado.
 */
router.put("/:id", usuarioController.updateUsuario);

/**
 * @swagger
 * /usuarios/{id}:
 *   delete:
 *     summary: Elimina un usuario por su ID.
 *     tags: [Usuarios]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: El ID del usuario.
 *     responses:
 *       204:
 *         description: El usuario fue eliminado exitosamente.
 *       404:
 *         description: El usuario no fue encontrado.
 */
router.delete("/:id", usuarioController.deleteUsuario);

module.exports = router;