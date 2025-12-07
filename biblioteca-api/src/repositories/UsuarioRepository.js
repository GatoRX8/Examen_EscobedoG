/**
 * Repository Pattern - UsuarioRepository
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 */

class UsuarioRepository {
    constructor() {
        this.usuarios = [];
        this.contadorId = 1;
    }

    async findAll() {
        return this.usuarios;
    }

    async findById(id) {
        return this.usuarios.find(usuario => usuario.id === parseInt(id));
    }

    async findByEmail(email) {
        return this.usuarios.find(usuario => usuario.email === email);
    }

    async create(usuarioData) {
        const nuevoUsuario = {
            ...usuarioData,
            id: this.contadorId++,
            fechaRegistro: new Date(),
            librosCalificados: []
        };
        this.usuarios.push(nuevoUsuario);
        return nuevoUsuario;
    }

    async update(id, usuarioData) {
        const index = this.usuarios.findIndex(usuario => usuario.id === parseInt(id));
        if (index === -1) return null;
        
        this.usuarios[index] = { ...this.usuarios[index], ...usuarioData };
        return this.usuarios[index];
    }

    async addLibroCalificado(usuarioId, libroId) {
        const usuario = await this.findById(usuarioId);
        if (!usuario) return null;

        if (!usuario.librosCalificados.includes(libroId)) {
            usuario.librosCalificados.push(libroId);
        }
        return usuario;
    }

    async delete(id) {
        const index = this.usuarios.findIndex(usuario => usuario.id === parseInt(id));
        if (index === -1) return false;
        
        this.usuarios.splice(index, 1);
        return true;
    }
}

module.exports = UsuarioRepository;

