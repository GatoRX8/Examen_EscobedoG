/**
 * Modelo de Usuario
 * Biblioteca Digital - Desarrollado por Gael Ramses Escobedo Huerta
 */

class Usuario {
    constructor(id, nombre, email, fechaNacimiento) {
        this.id = id;
        this.nombre = nombre;
        this.email = email;
        this.fechaNacimiento = fechaNacimiento;
        this.fechaRegistro = new Date();
        this.librosCalificados = [];
    }
}

module.exports = Usuario;

