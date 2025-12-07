/**
 * Configuración de Swagger
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 */

const swaggerJsdoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Biblioteca Digital API',
            version: '1.0.0',
            description: 'API REST para administrar una biblioteca digital. Desarrollado por Gael Ramses Escobedo Huerta. "Como Ace Visconti, cada endpoint cuenta una historia" 🍀',
            contact: {
                name: 'Gael Ramses Escobedo Huerta',
            },
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Servidor de desarrollo',
            },
        ],
        tags: [
            {
                name: 'Libros v1',
                description: 'Endpoints para gestión de libros - Versión 1',
            },
            {
                name: 'Usuarios v1',
                description: 'Endpoints para gestión de usuarios - Versión 1',
            },
            {
                name: 'Calificaciones v1',
                description: 'Endpoints para calificar libros - Versión 1',
            },
            {
                name: 'Recomendaciones v1',
                description: 'Endpoints para obtener recomendaciones - Versión 1',
            },
            {
                name: 'Libros v2',
                description: 'Endpoints para gestión de libros - Versión 2',
            },
            {
                name: 'Usuarios v2',
                description: 'Endpoints para gestión de usuarios - Versión 2',
            },
            {
                name: 'Calificaciones v2',
                description: 'Endpoints para calificar libros - Versión 2',
            },
            {
                name: 'Recomendaciones v2',
                description: 'Endpoints para obtener recomendaciones - Versión 2',
            },
        ],
        components: {
            schemas: {
                Libro: {
                    type: 'object',
                    properties: {
                        id: {
                            type: 'integer',
                            description: 'ID único del libro',
                            example: 1,
                        },
                        titulo: {
                            type: 'string',
                            description: 'Título del libro',
                            example: 'El Quijote',
                        },
                        autor: {
                            type: 'string',
                            description: 'Autor del libro',
                            example: 'Miguel de Cervantes',
                        },
                        isbn: {
                            type: 'string',
                            description: 'ISBN del libro',
                            example: '978-84-376-0494-7',
                        },
                        genero: {
                            type: 'string',
                            description: 'Género literario',
                            example: 'Novela',
                        },
                        descripcion: {
                            type: 'string',
                            description: 'Descripción del libro',
                            example: 'La obra maestra de la literatura española',
                        },
                        fechaPublicacion: {
                            type: 'string',
                            format: 'date',
                            description: 'Fecha de publicación',
                            example: '1605-01-16',
                        },
                        calificacionPromedio: {
                            type: 'number',
                            description: 'Calificación promedio del libro',
                            example: 4.5,
                        },
                        totalCalificaciones: {
                            type: 'integer',
                            description: 'Total de calificaciones recibidas',
                            example: 10,
                        },
                    },
                },
                Usuario: {
                    type: 'object',
                    properties: {
                        id: {
                            type: 'integer',
                            description: 'ID único del usuario',
                            example: 1,
                        },
                        nombre: {
                            type: 'string',
                            description: 'Nombre del usuario',
                            example: 'Gael Escobedo',
                        },
                        email: {
                            type: 'string',
                            format: 'email',
                            description: 'Email del usuario',
                            example: 'gael@example.com',
                        },
                        fechaNacimiento: {
                            type: 'string',
                            format: 'date',
                            description: 'Fecha de nacimiento',
                            example: '1995-01-15',
                        },
                        fechaRegistro: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Fecha de registro',
                        },
                        librosCalificados: {
                            type: 'array',
                            items: {
                                type: 'integer',
                            },
                            description: 'IDs de libros calificados por el usuario',
                        },
                    },
                },
                Calificacion: {
                    type: 'object',
                    properties: {
                        id: {
                            type: 'integer',
                            description: 'ID único de la calificación',
                            example: 1,
                        },
                        libroId: {
                            type: 'integer',
                            description: 'ID del libro calificado',
                            example: 1,
                        },
                        usuarioId: {
                            type: 'integer',
                            description: 'ID del usuario que califica',
                            example: 1,
                        },
                        puntuacion: {
                            type: 'integer',
                            minimum: 1,
                            maximum: 5,
                            description: 'Puntuación del 1 al 5',
                            example: 5,
                        },
                        comentario: {
                            type: 'string',
                            description: 'Comentario opcional',
                            example: 'Excelente libro, muy recomendado',
                        },
                        fechaCalificacion: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Fecha de la calificación',
                        },
                    },
                },
                Error: {
                    type: 'object',
                    properties: {
                        success: {
                            type: 'boolean',
                            example: false,
                        },
                        message: {
                            type: 'string',
                            example: 'Error message',
                        },
                    },
                },
                SuccessResponse: {
                    type: 'object',
                    properties: {
                        success: {
                            type: 'boolean',
                            example: true,
                        },
                        data: {
                            type: 'object',
                        },
                        message: {
                            type: 'string',
                            example: 'Operación exitosa',
                        },
                        version: {
                            type: 'string',
                            example: 'v1',
                        },
                    },
                },
            },
        },
    },
    apis: ['./src/routes/**/*.js', './app.js'],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;

