/**
 * Rutas v2 - Recomendaciones
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 * Versión mejorada con timestamps y conteos
 */

const express = require('express');
const router = express.Router();

function createRecomendacionRoutes(recomendacionController) {
    /**
     * @swagger
     * /api/v2/recomendaciones/{usuarioId}:
     *   get:
     *     summary: Obtener recomendaciones de libros para un usuario (v2)
     *     tags: [Recomendaciones v2]
     *     description: Versión mejorada que incluye conteo y timestamp
     *     parameters:
     *       - in: path
     *         name: usuarioId
     *         required: true
     *         schema:
     *           type: integer
     *         description: ID del usuario
     *     responses:
     *       200:
     *         description: Recomendaciones obtenidas exitosamente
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
     *       404:
     *         description: Usuario no encontrado
     */
    router.get('/:usuarioId', (req, res) => 
        recomendacionController.obtenerRecomendaciones(req, res)
    );

    return router;
}

module.exports = createRecomendacionRoutes;

