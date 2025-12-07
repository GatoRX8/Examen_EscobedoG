/**
 * Controller Layer v1 - RecomendacionController
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 * "Sláinte! Aquí están tus recomendaciones"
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
                message: 'Recomendaciones obtenidas exitosamente',
                version: 'v1'
            });
        } catch (error) {
            res.status(404).json({
                success: false,
                message: error.message
            });
        }
    }
}

module.exports = RecomendacionController;

