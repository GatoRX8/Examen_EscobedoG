/**
 * Request Logger Middleware
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 */

const requestLogger = (req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.path}`);
    next();
};

module.exports = requestLogger;

