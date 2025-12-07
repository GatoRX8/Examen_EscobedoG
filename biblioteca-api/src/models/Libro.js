/**
 * Modelo de Libro
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 * "Como Ace Visconti, cada libro tiene su propia historia que contar"
 */

class Libro {
    constructor(id, titulo, autor, isbn, genero, descripcion, fechaPublicacion) {
        this.id = id;
        this.titulo = titulo;
        this.autor = autor;
        this.isbn = isbn;
        this.genero = genero;
        this.descripcion = descripcion;
        this.fechaPublicacion = fechaPublicacion;
        this.calificacionPromedio = 0;
        this.totalCalificaciones = 0;
        this.fechaCreacion = new Date();
    }
}

module.exports = Libro;

