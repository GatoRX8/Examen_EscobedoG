/**
 * Rutas v2 - Libros
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 * Versión mejorada con timestamps y conteos
 */

const express = require('express');
const router = express.Router();

function createLibroRoutes(libroController) {
    /**
     * @swagger
     * /api/v2/libros:
     *   get:
     *     summary: Obtener todos los libros (v2)
     *     tags: [Libros v2]
     *     description: Versión mejorada que incluye conteo y timestamp
     *     responses:
     *       200:
     *         description: Lista de libros obtenida exitosamente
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
     *                     $ref: '#/components/schemas/Libro'
     *                 count:
     *                   type: integer
     *                 version:
     *                   type: string
     *                 timestamp:
     *                   type: string
     */
    router.get('/', (req, res) => libroController.obtenerTodos(req, res));
    
    /**
     * @swagger
     * /api/v2/libros/{id}:
     *   get:
     *     summary: Obtener un libro por ID (v2)
     *     tags: [Libros v2]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       200:
     *         description: Libro encontrado
     *       404:
     *         description: Libro no encontrado
     */
    router.get('/:id', (req, res) => libroController.obtenerPorId(req, res));
    
    /**
     * @swagger
     * /api/v2/libros:
     *   post:
     *     summary: Crear un nuevo libro (v2)
     *     tags: [Libros v2]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/Libro'
     *     responses:
     *       201:
     *         description: Libro creado exitosamente
     */
    router.post('/', (req, res) => libroController.crear(req, res));
    
    /**
     * @swagger
     * /api/v2/libros/{id}:
     *   put:
     *     summary: Actualizar un libro (v2)
     *     tags: [Libros v2]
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
     *             $ref: '#/components/schemas/Libro'
     *     responses:
     *       200:
     *         description: Libro actualizado exitosamente
     */
    router.put('/:id', (req, res) => libroController.actualizar(req, res));
    
    /**
     * @swagger
     * /api/v2/libros/{id}:
     *   delete:
     *     summary: Eliminar un libro (v2)
     *     tags: [Libros v2]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       200:
     *         description: Libro eliminado exitosamente
     */
    router.delete('/:id', (req, res) => libroController.eliminar(req, res));

    return router;
}

module.exports = createLibroRoutes;

