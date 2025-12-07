/**
 * Error Handler Middleware
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 */

const errorHandler = (err, req, res, next) => {
    console.error('Error:', err);
    
    res.status(err.status || 500).json({
        success: false,
        message: err.message || 'Error interno del servidor',
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
};

module.exports = errorHandler;

