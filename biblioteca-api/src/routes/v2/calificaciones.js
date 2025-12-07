/**
 * Rutas v2 - Calificaciones
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 * Versión mejorada con timestamps y conteos
 */

const express = require('express');
const router = express.Router();

function createCalificacionRoutes(calificacionController) {
    /**
     * @swagger
     * /api/v2/calificaciones:
     *   post:
     *     summary: Calificar un libro (v2)
     *     tags: [Calificaciones v2]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/Calificacion'
     *     responses:
     *       201:
     *         description: Libro calificado exitosamente
     */
    router.post('/', (req, res) => calificacionController.calificar(req, res));
    
    /**
     * @swagger
     * /api/v2/calificaciones/libro/{libroId}:
     *   get:
     *     summary: Obtener calificaciones de un libro (v2)
     *     tags: [Calificaciones v2]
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
     * /api/v2/calificaciones/usuario/{usuarioId}:
     *   get:
     *     summary: Obtener calificaciones de un usuario (v2)
     *     tags: [Calificaciones v2]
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

