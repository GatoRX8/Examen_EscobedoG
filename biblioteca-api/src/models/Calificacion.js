/**
 * Modelo de Calificacion
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 */

class Calificacion {
    constructor(id, libroId, usuarioId, puntuacion, comentario) {
        this.id = id;
        this.libroId = libroId;
        this.usuarioId = usuarioId;
        this.puntuacion = puntuacion; // 1-5
        this.comentario = comentario || '';
        this.fechaCalificacion = new Date();
    }
}

module.exports = Calificacion;

