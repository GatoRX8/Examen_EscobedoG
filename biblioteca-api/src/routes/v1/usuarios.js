/**
 * Rutas v1 - Usuarios
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 */

const express = require('express');
const router = express.Router();

function createUsuarioRoutes(usuarioController) {
    /**
     * @swagger
     * /api/v1/usuarios:
     *   get:
     *     summary: Obtener todos los usuarios
     *     tags: [Usuarios v1]
     *     responses:
     *       200:
     *         description: Lista de usuarios obtenida exitosamente
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 success:
     *                   type: boolean
     *                 data:
     *                   type: array
     *                   items:
     *                     $ref: '#/components/schemas/Usuario'
     */
    router.get('/', (req, res) => usuarioController.obtenerTodos(req, res));
    
    /**
     * @swagger
     * /api/v1/usuarios/{id}:
     *   get:
     *     summary: Obtener un usuario por ID
     *     tags: [Usuarios v1]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       200:
     *         description: Usuario encontrado
     *       404:
     *         description: Usuario no encontrado
     */
    router.get('/:id', (req, res) => usuarioController.obtenerPorId(req, res));
    
    /**
     * @swagger
     * /api/v1/usuarios:
     *   post:
     *     summary: Crear un nuevo usuario
     *     tags: [Usuarios v1]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - nombre
     *               - email
     *             properties:
     *               nombre:
     *                 type: string
     *               email:
     *                 type: string
     *                 format: email
     *               fechaNacimiento:
     *                 type: string
     *                 format: date
     *     responses:
     *       201:
     *         description: Usuario creado exitosamente
     *       400:
     *         description: Error en la validación
     */
    router.post('/', (req, res) => usuarioController.crear(req, res));
    
    /**
     * @swagger
     * /api/v1/usuarios/{id}:
     *   put:
     *     summary: Actualizar un usuario
     *     tags: [Usuarios v1]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/Usuario'
     *     responses:
     *       200:
     *         description: Usuario actualizado exitosamente
     *       404:
     *         description: Usuario no encontrado
     */
    router.put('/:id', (req, res) => usuarioController.actualizar(req, res));
    
    /**
     * @swagger
     * /api/v1/usuarios/{id}:
     *   delete:
     *     summary: Eliminar un usuario
     *     tags: [Usuarios v1]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       200:
     *         description: Usuario eliminado exitosamente
     *       404:
     *         description: Usuario no encontrado
     */
    router.delete('/:id', (req, res) => usuarioController.eliminar(req, res));

    return router;
}

module.exports = createUsuarioRoutes;

