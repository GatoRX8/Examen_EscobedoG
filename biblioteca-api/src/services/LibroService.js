/**
 * Service Layer - LibroService
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 * Capa de lógica de negocio para libros
 */

class LibroService {
    constructor(libroRepository, calificacionRepository) {
        this.libroRepository = libroRepository;
        this.calificacionRepository = calificacionRepository;
    }

    async obtenerTodosLosLibros() {
        return await this.libroRepository.findAll();
    }

    async obtenerLibroPorId(id) {
        const libro = await this.libroRepository.findById(id);
        if (!libro) {
            throw new Error('Libro no encontrado');
        }
        return libro;
    }

    async crearLibro(libroData) {
        // Validaciones de negocio
        if (!libroData.titulo || !libroData.autor) {
            throw new Error('Título y autor son obligatorios');
        }

        // Verificar si ya existe un libro con el mismo ISBN
        const libros = await this.libroRepository.findAll();
        if (libroData.isbn && libros.some(l => l.isbn === libroData.isbn)) {
            throw new Error('Ya existe un libro con este ISBN');
        }

        return await this.libroRepository.create(libroData);
    }

    async obtenerRecomendaciones(usuarioId, generoPreferido) {
        const libros = await this.libroRepository.findAll();
        
        // Filtrar por género preferido
        let recomendados = generoPreferido 
            ? libros.filter(libro => 
                libro.genero.toLowerCase().includes(generoPreferido.toLowerCase())
            )
            : libros;

        // Ordenar por calificación promedio (mejores primero)
        recomendados = recomendados.sort((a, b) => 
            b.calificacionPromedio - a.calificacionPromedio
        );

        // Obtener los 5 mejores
        return recomendados.slice(0, 5);
    }

    async actualizarLibro(id, libroData) {
        const libro = await this.libroRepository.findById(id);
        if (!libro) {
            throw new Error('Libro no encontrado');
        }
        return await this.libroRepository.update(id, libroData);
    }

    async eliminarLibro(id) {
        const libro = await this.libroRepository.findById(id);
        if (!libro) {
            throw new Error('Libro no encontrado');
        }
        return await this.libroRepository.delete(id);
    }
}

module.exports = LibroService;

