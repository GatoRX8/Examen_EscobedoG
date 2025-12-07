/**
 * Service Layer - UsuarioService
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 * Capa de lógica de negocio para usuarios
 */

class UsuarioService {
    constructor(usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    async obtenerTodosLosUsuarios() {
        return await this.usuarioRepository.findAll();
    }

    async obtenerUsuarioPorId(id) {
        const usuario = await this.usuarioRepository.findById(id);
        if (!usuario) {
            throw new Error('Usuario no encontrado');
        }
        return usuario;
    }

    async crearUsuario(usuarioData) {
        // Validaciones de negocio
        if (!usuarioData.nombre || !usuarioData.email) {
            throw new Error('Nombre y email son obligatorios');
        }

        // Validar formato de email básico
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(usuarioData.email)) {
            throw new Error('Email inválido');
        }

        // Verificar si el email ya existe
        const usuarioExistente = await this.usuarioRepository.findByEmail(usuarioData.email);
        if (usuarioExistente) {
            throw new Error('Ya existe un usuario con este email');
        }

        return await this.usuarioRepository.create(usuarioData);
    }

    async actualizarUsuario(id, usuarioData) {
        const usuario = await this.usuarioRepository.findById(id);
        if (!usuario) {
            throw new Error('Usuario no encontrado');
        }

        // Si se actualiza el email, verificar que no exista
        if (usuarioData.email && usuarioData.email !== usuario.email) {
            const emailExistente = await this.usuarioRepository.findByEmail(usuarioData.email);
            if (emailExistente) {
                throw new Error('Ya existe un usuario con este email');
            }
        }

        return await this.usuarioRepository.update(id, usuarioData);
    }

    async eliminarUsuario(id) {
        const usuario = await this.usuarioRepository.findById(id);
        if (!usuario) {
            throw new Error('Usuario no encontrado');
        }
        return await this.usuarioRepository.delete(id);
    }
}

module.exports = UsuarioService;

