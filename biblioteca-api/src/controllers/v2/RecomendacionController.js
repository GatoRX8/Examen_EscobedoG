/**
 * Controller Layer v2 - RecomendacionController
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 * "Top of the morning! Aquí están tus recomendaciones mejoradas"
 */

class RecomendacionController {
    constructor(recomendacionService) {
        this.recomendacionService = recomendacionService;
    }

    async obtenerRecomendaciones(req, res) {
        try {
            const recomendaciones = await this.recomendacionService
                .obtenerRecomendaciones(req.params.usuarioId);
            
            res.status(200).json({
                success: true,
                data: recomendaciones,
                count: recomendaciones.length,
                message: 'Recomendaciones obtenidas exitosamente',
                version: 'v2',
                timestamp: new Date().toISOString()
            });
        } catch (error) {
            res.status(404).json({
                success: false,
                message: error.message,
                version: 'v2'
            });
        }
    }
}

module.exports = RecomendacionController;

