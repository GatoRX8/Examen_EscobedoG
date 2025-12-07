/**
 * Rutas v1 - Libros
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 */

const express = require('express');
const router = express.Router();

function createLibroRoutes(libroController) {
    /**
     * @swagger
     * /api/v1/libros:
     *   get:
     *     summary: Obtener todos los libros
     *     tags: [Libros v1]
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
     */
    router.get('/', (req, res) => libroController.obtenerTodos(req, res));
    
    /**
     * @swagger
     * /api/v1/libros/{id}:
     *   get:
     *     summary: Obtener un libro por ID
     *     tags: [Libros v1]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: ID del libro
     *     responses:
     *       200:
     *         description: Libro encontrado
     *       404:
     *         description: Libro no encontrado
     */
    router.get('/:id', (req, res) => libroController.obtenerPorId(req, res));
    
    /**
     * @swagger
     * /api/v1/libros:
     *   post:
     *     summary: Crear un nuevo libro
     *     tags: [Libros v1]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - titulo
     *               - autor
     *             properties:
     *               titulo:
     *                 type: string
     *               autor:
     *                 type: string
     *               isbn:
     *                 type: string
     *               genero:
     *                 type: string
     *               descripcion:
     *                 type: string
     *               fechaPublicacion:
     *                 type: string
     *                 format: date
     *     responses:
     *       201:
     *         description: Libro creado exitosamente
     *       400:
     *         description: Error en la validación
     */
    router.post('/', (req, res) => libroController.crear(req, res));
    
    /**
     * @swagger
     * /api/v1/libros/{id}:
     *   put:
     *     summary: Actualizar un libro
     *     tags: [Libros v1]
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
     *       404:
     *         description: Libro no encontrado
     */
    router.put('/:id', (req, res) => libroController.actualizar(req, res));
    
    /**
     * @swagger
     * /api/v1/libros/{id}:
     *   delete:
     *     summary: Eliminar un libro
     *     tags: [Libros v1]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       200:
     *         description: Libro eliminado exitosamente
     *       404:
     *         description: Libro no encontrado
     */
    router.delete('/:id', (req, res) => libroController.eliminar(req, res));
    
    /**
     * @swagger
     * /api/v1/libros/recomendaciones/{usuarioId}:
     *   get:
     *     summary: Obtener recomendaciones de libros para un usuario
     *     tags: [Libros v1]
     *     parameters:
     *       - in: path
     *         name: usuarioId
     *         required: true
     *         schema:
     *           type: integer
     *       - in: query
     *         name: genero
     *         schema:
     *           type: string
     *         description: Filtrar por género
     *     responses:
     *       200:
     *         description: Recomendaciones obtenidas exitosamente
     */
    router.get('/recomendaciones/:usuarioId', (req, res) => 
        libroController.obtenerRecomendaciones(req, res)
    );

    return router;
}

module.exports = createLibroRoutes;

