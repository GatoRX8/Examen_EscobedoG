/**
 * Controller Layer v2 - UsuarioController
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 */

class UsuarioController {
    constructor(usuarioService) {
        this.usuarioService = usuarioService;
    }

    async obtenerTodos(req, res) {
        try {
            const usuarios = await this.usuarioService.obtenerTodosLosUsuarios();
            res.status(200).json({
                success: true,
                data: usuarios,
                count: usuarios.length,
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
            const usuario = await this.usuarioService.obtenerUsuarioPorId(req.params.id);
            res.status(200).json({
                success: true,
                data: usuario,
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
            const nuevoUsuario = await this.usuarioService.crearUsuario(req.body);
            res.status(201).json({
                success: true,
                data: nuevoUsuario,
                message: 'Usuario creado exitosamente',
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
            const usuarioActualizado = await this.usuarioService.actualizarUsuario(
                req.params.id,
                req.body
            );
            res.status(200).json({
                success: true,
                data: usuarioActualizado,
                message: 'Usuario actualizado exitosamente',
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
            await this.usuarioService.eliminarUsuario(req.params.id);
            res.status(200).json({
                success: true,
                message: 'Usuario eliminado exitosamente',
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

module.exports = UsuarioController;

