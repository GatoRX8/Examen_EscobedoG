/**
 * Repository Pattern - LibroRepository
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 * "El patrón Repository nos permite cambiar la fuente de datos sin afectar la lógica de negocio"
 */

class LibroRepository {
    constructor() {
        // Simulación de base de datos en memoria
        this.libros = [];
        this.contadorId = 1;
    }

    async findAll() {
        return this.libros;
    }

    async findById(id) {
        return this.libros.find(libro => libro.id === parseInt(id));
    }

    async findByGenero(genero) {
        return this.libros.filter(libro => 
            libro.genero.toLowerCase().includes(genero.toLowerCase())
        );
    }

    async create(libroData) {
        const nuevoLibro = {
            ...libroData,
            id: this.contadorId++,
            calificacionPromedio: 0,
            totalCalificaciones: 0,
            fechaCreacion: new Date()
        };
        this.libros.push(nuevoLibro);
        return nuevoLibro;
    }

    async update(id, libroData) {
        const index = this.libros.findIndex(libro => libro.id === parseInt(id));
        if (index === -1) return null;
        
        this.libros[index] = { ...this.libros[index], ...libroData };
        return this.libros[index];
    }

    async updateCalificacion(id, nuevaCalificacion) {
        const libro = await this.findById(id);
        if (!libro) return null;

        const totalPuntos = libro.calificacionPromedio * libro.totalCalificaciones;
        libro.totalCalificaciones += 1;
        libro.calificacionPromedio = (totalPuntos + nuevaCalificacion) / libro.totalCalificaciones;
        
        return libro;
    }

    async delete(id) {
        const index = this.libros.findIndex(libro => libro.id === parseInt(id));
        if (index === -1) return false;
        
        this.libros.splice(index, 1);
        return true;
    }
}

module.exports = LibroRepository;

