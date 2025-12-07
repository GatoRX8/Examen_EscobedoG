/**
 * Service Layer - RecomendacionService
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 * "Como un buen irlandés, siempre tenemos una recomendación lista"
 */

class RecomendacionService {
    constructor(libroRepository, calificacionRepository, usuarioRepository) {
        this.libroRepository = libroRepository;
        this.calificacionRepository = calificacionRepository;
        this.usuarioRepository = usuarioRepository;
    }

    async obtenerRecomendaciones(usuarioId) {
        const usuario = await this.usuarioRepository.findById(usuarioId);
        if (!usuario) {
            throw new Error('Usuario no encontrado');
        }

        // Obtener libros calificados por el usuario
        const calificacionesUsuario = await this.calificacionRepository
            .findByUsuarioId(usuarioId);

        // Si el usuario no ha calificado libros, recomendar los más populares
        if (calificacionesUsuario.length === 0) {
            const todosLosLibros = await this.libroRepository.findAll();
            return todosLosLibros
                .sort((a, b) => b.calificacionPromedio - a.calificacionPromedio)
                .slice(0, 5);
        }

        // Obtener géneros preferidos del usuario (basado en sus calificaciones altas)
        const generosPreferidos = this.obtenerGenerosPreferidos(calificacionesUsuario);
        
        // Obtener todos los libros
        const todosLosLibros = await this.libroRepository.findAll();
        
        // Filtrar libros que el usuario no ha calificado
        const librosNoCalificados = todosLosLibros.filter(libro => 
            !calificacionesUsuario.some(cal => cal.libroId === libro.id)
        );

        // Priorizar libros de géneros preferidos
        const recomendados = librosNoCalificados
            .map(libro => ({
                ...libro,
                prioridad: generosPreferidos.includes(libro.genero.toLowerCase()) 
                    ? libro.calificacionPromedio + 1 
                    : libro.calificacionPromedio
            }))
            .sort((a, b) => b.prioridad - a.prioridad)
            .slice(0, 5)
            .map(({ prioridad, ...libro }) => libro); // Remover prioridad del resultado

        return recomendados;
    }

    obtenerGenerosPreferidos(calificaciones) {
        // Obtener géneros de libros con calificación alta (4 o 5)
        const calificacionesAltas = calificaciones.filter(cal => cal.puntuacion >= 4);
        // Por simplicidad, asumimos que tenemos acceso a los libros
        // En un caso real, necesitaríamos obtener los géneros de los libros calificados
        return [];
    }
}

module.exports = RecomendacionService;

