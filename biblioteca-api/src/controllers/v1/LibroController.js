/**
 * Controller Layer v1 - LibroController
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 */

class LibroController {
    constructor(libroService) {
        this.libroService = libroService;
    }

    async obtenerTodos(req, res) {
        try {
            const libros = await this.libroService.obtenerTodosLosLibros();
            res.status(200).json({
                success: true,
                data: libros,
                version: 'v1'
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async obtenerPorId(req, res) {
        try {
            const libro = await this.libroService.obtenerLibroPorId(req.params.id);
            res.status(200).json({
                success: true,
                data: libro,
                version: 'v1'
            });
        } catch (error) {
            res.status(404).json({
                success: false,
                message: error.message
            });
        }
    }

    async crear(req, res) {
        try {
            const nuevoLibro = await this.libroService.crearLibro(req.body);
            res.status(201).json({
                success: true,
                data: nuevoLibro,
                message: 'Libro creado exitosamente',
                version: 'v1'
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                message: error.message
            });
        }
    }

    async actualizar(req, res) {
        try {
            const libroActualizado = await this.libroService.actualizarLibro(
                req.params.id,
                req.body
            );
            res.status(200).json({
                success: true,
                data: libroActualizado,
                message: 'Libro actualizado exitosamente',
                version: 'v1'
            });
        } catch (error) {
            res.status(404).json({
                success: false,
                message: error.message
            });
        }
    }

    async eliminar(req, res) {
        try {
            await this.libroService.eliminarLibro(req.params.id);
            res.status(200).json({
                success: true,
                message: 'Libro eliminado exitosamente',
                version: 'v1'
            });
        } catch (error) {
            res.status(404).json({
                success: false,
                message: error.message
            });
        }
    }

    async obtenerRecomendaciones(req, res) {
        try {
            const genero = req.query.genero;
            const recomendaciones = await this.libroService.obtenerRecomendaciones(
                req.params.usuarioId,
                genero
            );
            res.status(200).json({
                success: true,
                data: recomendaciones,
                version: 'v1'
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
}

module.exports = LibroController;

