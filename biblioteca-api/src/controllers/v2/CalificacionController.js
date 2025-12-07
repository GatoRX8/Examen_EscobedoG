/**
 * Controller Layer v2 - CalificacionController
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 */

class CalificacionController {
    constructor(calificacionService) {
        this.calificacionService = calificacionService;
    }

    async calificar(req, res) {
        try {
            const { libroId, usuarioId, puntuacion, comentario } = req.body;
            
            const calificacion = await this.calificacionService.calificarLibro(
                libroId,
                usuarioId,
                puntuacion,
                comentario
            );
            
            res.status(201).json({
                success: true,
                data: calificacion,
                message: 'Libro calificado exitosamente',
                version: 'v2',
                timestamp: new Date().toISOString()
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                message: error.message,
                version: 'v2'
            });
        }
    }

    async obtenerPorLibro(req, res) {
        try {
            const calificaciones = await this.calificacionService
                .obtenerCalificacionesPorLibro(req.params.libroId);
            res.status(200).json({
                success: true,
                data: calificaciones,
                count: calificaciones.length,
                version: 'v2',
                timestamp: new Date().toISOString()
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message,
                version: 'v2'
            });
        }
    }

    async obtenerPorUsuario(req, res) {
        try {
            const calificaciones = await this.calificacionService
                .obtenerCalificacionesPorUsuario(req.params.usuarioId);
            res.status(200).json({
                success: true,
                data: calificaciones,
                count: calificaciones.length,
                version: 'v2',
                timestamp: new Date().toISOString()
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message,
                version: 'v2'
            });
        }
    }
}

module.exports = CalificacionController;

