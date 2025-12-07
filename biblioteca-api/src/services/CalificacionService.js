/**
 * Service Layer - CalificacionService
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 * Capa de lógica de negocio para calificaciones
 * "Como Ace Visconti, cada calificación cuenta una historia"
 */

class CalificacionService {
    constructor(calificacionRepository, libroRepository, usuarioRepository) {
        this.calificacionRepository = calificacionRepository;
        this.libroRepository = libroRepository;
        this.usuarioRepository = usuarioRepository;
    }

    async calificarLibro(libroId, usuarioId, puntuacion, comentario) {
        // Validaciones de negocio
        if (puntuacion < 1 || puntuacion > 5) {
            throw new Error('La puntuación debe estar entre 1 y 5');
        }

        // Verificar que el libro existe
        const libro = await this.libroRepository.findById(libroId);
        if (!libro) {
            throw new Error('Libro no encontrado');
        }

        // Verificar que el usuario existe
        const usuario = await this.usuarioRepository.findById(usuarioId);
        if (!usuario) {
            throw new Error('Usuario no encontrado');
        }

        // Verificar si el usuario ya calificó este libro
        const calificacionExistente = await this.calificacionRepository
            .findByLibroAndUsuario(libroId, usuarioId);
        
        if (calificacionExistente) {
            // Actualizar calificación existente
            const calificacionActualizada = await this.calificacionRepository.update(
                calificacionExistente.id,
                { puntuacion, comentario }
            );
            
            // Recalcular promedio del libro
            await this.recalcularPromedioLibro(libroId);
            
            return calificacionActualizada;
        }

        // Crear nueva calificación
        const nuevaCalificacion = await this.calificacionRepository.create({
            libroId: parseInt(libroId),
            usuarioId: parseInt(usuarioId),
            puntuacion,
            comentario: comentario || ''
        });

        // Actualizar promedio del libro
        await this.libroRepository.updateCalificacion(libroId, puntuacion);
        
        // Agregar libro a la lista de calificados del usuario
        await this.usuarioRepository.addLibroCalificado(usuarioId, libroId);

        return nuevaCalificacion;
    }

    async obtenerCalificacionesPorLibro(libroId) {
        return await this.calificacionRepository.findByLibroId(libroId);
    }

    async obtenerCalificacionesPorUsuario(usuarioId) {
        return await this.calificacionRepository.findByUsuarioId(usuarioId);
    }

    async recalcularPromedioLibro(libroId) {
        const calificaciones = await this.calificacionRepository.findByLibroId(libroId);
        if (calificaciones.length === 0) return;

        const suma = calificaciones.reduce((acc, cal) => acc + cal.puntuacion, 0);
        const promedio = suma / calificaciones.length;

        const libro = await this.libroRepository.findById(libroId);
        if (libro) {
            libro.calificacionPromedio = promedio;
            libro.totalCalificaciones = calificaciones.length;
        }
    }
}

module.exports = CalificacionService;

