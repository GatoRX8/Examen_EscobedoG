/**
 * Rutas v2 - Usuarios
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 * Versión mejorada con timestamps y conteos
 */

const express = require('express');
const router = express.Router();

function createUsuarioRoutes(usuarioController) {
    /**
     * @swagger
     * /api/v2/usuarios:
     *   get:
     *     summary: Obtener todos los usuarios (v2)
     *     tags: [Usuarios v2]
     *     description: Versión mejorada que incluye conteo y timestamp
     *     responses:
     *       200:
     *         description: Lista de usuarios obtenida exitosamente
     */
    router.get('/', (req, res) => usuarioController.obtenerTodos(req, res));
    
    /**
     * @swagger
     * /api/v2/usuarios/{id}:
     *   get:
     *     summary: Obtener un usuario por ID (v2)
     *     tags: [Usuarios v2]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       200:
     *         description: Usuario encontrado
     */
    router.get('/:id', (req, res) => usuarioController.obtenerPorId(req, res));
    
    /**
     * @swagger
     * /api/v2/usuarios:
     *   post:
     *     summary: Crear un nuevo usuario (v2)
     *     tags: [Usuarios v2]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/Usuario'
     *     responses:
     *       201:
     *         description: Usuario creado exitosamente
     */
    router.post('/', (req, res) => usuarioController.crear(req, res));
    
    /**
     * @swagger
     * /api/v2/usuarios/{id}:
     *   put:
     *     summary: Actualizar un usuario (v2)
     *     tags: [Usuarios v2]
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
     */
    router.put('/:id', (req, res) => usuarioController.actualizar(req, res));
    
    /**
     * @swagger
     * /api/v2/usuarios/{id}:
     *   delete:
     *     summary: Eliminar un usuario (v2)
     *     tags: [Usuarios v2]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       200:
     *         description: Usuario eliminado exitosamente
     */
    router.delete('/:id', (req, res) => usuarioController.eliminar(req, res));

    return router;
}

module.exports = createUsuarioRoutes;

