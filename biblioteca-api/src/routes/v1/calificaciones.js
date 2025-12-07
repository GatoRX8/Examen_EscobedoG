/**
 * Rutas v1 - Calificaciones
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 */

const express = require('express');
const router = express.Router();

function createCalificacionRoutes(calificacionController) {
    /**
     * @swagger
     * /api/v1/calificaciones:
     *   post:
     *     summary: Calificar un libro
     *     tags: [Calificaciones v1]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - libroId
     *               - usuarioId
     *               - puntuacion
     *             properties:
     *               libroId:
     *                 type: integer
     *               usuarioId:
     *                 type: integer
     *               puntuacion:
     *                 type: integer
     *                 minimum: 1
     *                 maximum: 5
     *               comentario:
     *                 type: string
     *     responses:
     *       201:
     *         description: Libro calificado exitosamente
     *       400:
     *         description: Error en la validación
     */
    router.post('/', (req, res) => calificacionController.calificar(req, res));
    
    /**
     * @swagger
     * /api/v1/calificaciones/libro/{libroId}:
     *   get:
     *     summary: Obtener calificaciones de un libro
     *     tags: [Calificaciones v1]
     *     parameters:
     *       - in: path
     *         name: libroId
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       200:
     *         description: Calificaciones obtenidas exitosamente
     */
    router.get('/libro/:libroId', (req, res) => 
        calificacionController.obtenerPorLibro(req, res)
    );
    
    /**
     * @swagger
     * /api/v1/calificaciones/usuario/{usuarioId}:
     *   get:
     *     summary: Obtener calificaciones de un usuario
     *     tags: [Calificaciones v1]
     *     parameters:
     *       - in: path
     *         name: usuarioId
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       200:
     *         description: Calificaciones obtenidas exitosamente
     */
    router.get('/usuario/:usuarioId', (req, res) => 
        calificacionController.obtenerPorUsuario(req, res)
    );

    return router;
}

module.exports = createCalificacionRoutes;

