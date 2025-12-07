/**
 * Biblioteca Digital API
 * Desarrollado por: Gael Ramses Escobedo Huerta
 * "Como Ace Visconti, cada línea de código cuenta una historia"
 * 
 * Arquitectura en capas con versionamiento de APIs
 */

const express = require('express');
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos (interfaz HTML)
app.use(express.static('public'));

// Importar middleware personalizado
const requestLogger = require('./src/middleware/requestLogger');
const errorHandler = require('./src/middleware/errorHandler');

// Swagger
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./src/config/swagger');

app.use(requestLogger);

// Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: 'Biblioteca Digital API - Documentación'
}));

// Repositories (Capa de Acceso a Datos)
const LibroRepository = require('./src/repositories/LibroRepository');
const UsuarioRepository = require('./src/repositories/UsuarioRepository');
const CalificacionRepository = require('./src/repositories/CalificacionRepository');

// Instanciar repositorios
const libroRepository = new LibroRepository();
const usuarioRepository = new UsuarioRepository();
const calificacionRepository = new CalificacionRepository();

// Services (Capa de Lógica de Negocio)
const LibroService = require('./src/services/LibroService');
const UsuarioService = require('./src/services/UsuarioService');
const CalificacionService = require('./src/services/CalificacionService');
const RecomendacionService = require('./src/services/RecomendacionService');

// Instanciar servicios
const libroService = new LibroService(libroRepository, calificacionRepository);
const usuarioService = new UsuarioService(usuarioRepository);
const calificacionService = new CalificacionService(
    calificacionRepository,
    libroRepository,
    usuarioRepository
);
const recomendacionService = new RecomendacionService(
    libroRepository,
    calificacionRepository,
    usuarioRepository
);

// Controllers v1 (Capa de Presentación)
const LibroControllerV1 = require('./src/controllers/v1/LibroController');
const UsuarioControllerV1 = require('./src/controllers/v1/UsuarioController');
const CalificacionControllerV1 = require('./src/controllers/v1/CalificacionController');
const RecomendacionControllerV1 = require('./src/controllers/v1/RecomendacionController');

const libroControllerV1 = new LibroControllerV1(libroService);
const usuarioControllerV1 = new UsuarioControllerV1(usuarioService);
const calificacionControllerV1 = new CalificacionControllerV1(calificacionService);
const recomendacionControllerV1 = new RecomendacionControllerV1(recomendacionService);

// Controllers v2 (Capa de Presentación)
const LibroControllerV2 = require('./src/controllers/v2/LibroController');
const UsuarioControllerV2 = require('./src/controllers/v2/UsuarioController');
const CalificacionControllerV2 = require('./src/controllers/v2/CalificacionController');
const RecomendacionControllerV2 = require('./src/controllers/v2/RecomendacionController');

const libroControllerV2 = new LibroControllerV2(libroService);
const usuarioControllerV2 = new UsuarioControllerV2(usuarioService);
const calificacionControllerV2 = new CalificacionControllerV2(calificacionService);
const recomendacionControllerV2 = new RecomendacionControllerV2(recomendacionService);

// Routes v1
const createLibroRoutesV1 = require('./src/routes/v1/libros');
const createUsuarioRoutesV1 = require('./src/routes/v1/usuarios');
const createCalificacionRoutesV1 = require('./src/routes/v1/calificaciones');
const createRecomendacionRoutesV1 = require('./src/routes/v1/recomendaciones');

// Routes v2
const createLibroRoutesV2 = require('./src/routes/v2/libros');
const createUsuarioRoutesV2 = require('./src/routes/v2/usuarios');
const createCalificacionRoutesV2 = require('./src/routes/v2/calificaciones');
const createRecomendacionRoutesV2 = require('./src/routes/v2/recomendaciones');

// Configurar rutas v1
app.use('/api/v1/libros', createLibroRoutesV1(libroControllerV1));
app.use('/api/v1/usuarios', createUsuarioRoutesV1(usuarioControllerV1));
app.use('/api/v1/calificaciones', createCalificacionRoutesV1(calificacionControllerV1));
app.use('/api/v1/recomendaciones', createRecomendacionRoutesV1(recomendacionControllerV1));

// Configurar rutas v2
app.use('/api/v2/libros', createLibroRoutesV2(libroControllerV2));
app.use('/api/v2/usuarios', createUsuarioRoutesV2(usuarioControllerV2));
app.use('/api/v2/calificaciones', createCalificacionRoutesV2(calificacionControllerV2));
app.use('/api/v2/recomendaciones', createRecomendacionRoutesV2(recomendacionControllerV2));

// Ruta raíz
app.get('/', (req, res) => {
    res.json({
        message: 'Biblioteca Digital API - Desarrollado por Gael Ramses Escobedo Huerta',
        version: '1.0.0',
        documentation: '/api-docs',
        endpoints: {
            v1: {
                libros: '/api/v1/libros',
                usuarios: '/api/v1/usuarios',
                calificaciones: '/api/v1/calificaciones',
                recomendaciones: '/api/v1/recomendaciones'
            },
            v2: {
                libros: '/api/v2/libros',
                usuarios: '/api/v2/usuarios',
                calificaciones: '/api/v2/calificaciones',
                recomendaciones: '/api/v2/recomendaciones'
            }
        }
    });
});

// Manejo de errores
app.use(errorHandler);

// Puerto
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📚 Biblioteca Digital API - Desarrollado por Gael Ramses Escobedo Huerta`);
    console.log(`📖 Documentación Swagger: http://localhost:${PORT}/api-docs`);
    console.log(`🌐 Interfaz Web: http://localhost:${PORT}`);
    console.log(`🍀 Sláinte! La API está lista para recibir peticiones`);
});

module.exports = app;

