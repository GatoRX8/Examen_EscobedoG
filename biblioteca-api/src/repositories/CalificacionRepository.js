/**
 * Repository Pattern - CalificacionRepository
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 */

class CalificacionRepository {
    constructor() {
        this.calificaciones = [];
        this.contadorId = 1;
    }

    async findAll() {
        return this.calificaciones;
    }

    async findById(id) {
        return this.calificaciones.find(cal => cal.id === parseInt(id));
    }

    async findByLibroId(libroId) {
        return this.calificaciones.filter(cal => cal.libroId === parseInt(libroId));
    }

    async findByUsuarioId(usuarioId) {
        return this.calificaciones.filter(cal => cal.usuarioId === parseInt(usuarioId));
    }

    async findByLibroAndUsuario(libroId, usuarioId) {
        return this.calificaciones.find(cal => 
            cal.libroId === parseInt(libroId) && cal.usuarioId === parseInt(usuarioId)
        );
    }

    async create(calificacionData) {
        const nuevaCalificacion = {
            ...calificacionData,
            id: this.contadorId++,
            fechaCalificacion: new Date()
        };
        this.calificaciones.push(nuevaCalificacion);
        return nuevaCalificacion;
    }

    async update(id, calificacionData) {
        const index = this.calificaciones.findIndex(cal => cal.id === parseInt(id));
        if (index === -1) return null;
        
        this.calificaciones[index] = { ...this.calificaciones[index], ...calificacionData };
        return this.calificaciones[index];
    }

    async delete(id) {
        const index = this.calificaciones.findIndex(cal => cal.id === parseInt(id));
        if (index === -1) return false;
        
        this.calificaciones.splice(index, 1);
        return true;
    }
}

module.exports = CalificacionRepository;

