/**
 * Controller Layer v2 - LibroController
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 * Versión mejorada con más funcionalidades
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
                count: libros.length,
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

    async obtenerPorId(req, res) {
        try {
            const libro = await this.libroService.obtenerLibroPorId(req.params.id);
            res.status(200).json({
                success: true,
                data: libro,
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

    async crear(req, res) {
        try {
            const nuevoLibro = await this.libroService.crearLibro(req.body);
            res.status(201).json({
                success: true,
                data: nuevoLibro,
                message: 'Libro creado exitosamente',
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

    async eliminar(req, res) {
        try {
            await this.libroService.eliminarLibro(req.params.id);
            res.status(200).json({
                success: true,
                message: 'Libro eliminado exitosamente',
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

module.exports = LibroController;

