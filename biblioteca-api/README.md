# Biblioteca Digital API

**Desarrollado por: Gael Ramses Escobedo Huerta**

API REST para administrar una biblioteca digital implementando desarrollo en capas, versionamiento de APIs, patrón Repository y buenas prácticas.

## Características

- Alta de libros
- Alta de usuarios
- Recomendaciones de libros
- Calificar libros
- Arquitectura en capas (Layers)
- Versionamiento de APIs (v1 y v2)
- Patrón Repository
- Buenas prácticas de APIs REST
- Documentación Swagger completa

## Estructura del Proyecto

```
biblioteca-api/
├── src/
│   ├── controllers/     # Capa de Presentación
│   │   ├── v1/         # Controladores versión 1
│   │   └── v2/         # Controladores versión 2
│   ├── services/        # Capa de Lógica de Negocio
│   ├── repositories/    # Capa de Acceso a Datos (Repository Pattern)
│   ├── models/          # Modelos de datos
│   ├── routes/          # Definición de rutas
│   │   ├── v1/
│   │   └── v2/
│   └── middleware/      # Middleware personalizado
├── app.js               # Aplicación principal
└── package.json
```

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm start
```

O en modo desarrollo:

```bash
npm run dev
```

El servidor se ejecutará en `http://localhost:3000`

### Interfaz Gráfica Web

El proyecto incluye una interfaz gráfica web para probar todas las funcionalidades sin necesidad de Postman o curl.

Simplemente abre tu navegador y ve a: **http://localhost:3000**

La interfaz incluye pestañas para:
- Gestionar libros
- Gestionar usuarios  
- Calificar libros
- Obtener recomendaciones

Puedes cambiar entre las versiones v1 y v2 usando los botones en la parte superior.

### Documentación Swagger

La API incluye documentación completa con Swagger. Accede a:

**http://localhost:3000/api-docs**

Aquí encontrarás:
- Documentación interactiva de todos los endpoints
- Esquemas de datos (Libro, Usuario, Calificacion)
- Ejemplos de peticiones y respuestas
- Pruebas directas desde el navegador
- Documentación separada para v1 y v2

## Endpoints

### Versión 1 (v1)

#### Libros
- `GET /api/v1/libros` - Obtener todos los libros
- `GET /api/v1/libros/:id` - Obtener libro por ID
- `POST /api/v1/libros` - Crear nuevo libro
- `PUT /api/v1/libros/:id` - Actualizar libro
- `DELETE /api/v1/libros/:id` - Eliminar libro
- `GET /api/v1/libros/recomendaciones/:usuarioId` - Obtener recomendaciones

#### Usuarios
- `GET /api/v1/usuarios` - Obtener todos los usuarios
- `GET /api/v1/usuarios/:id` - Obtener usuario por ID
- `POST /api/v1/usuarios` - Crear nuevo usuario
- `PUT /api/v1/usuarios/:id` - Actualizar usuario
- `DELETE /api/v1/usuarios/:id` - Eliminar usuario

#### Calificaciones
- `POST /api/v1/calificaciones` - Calificar un libro
- `GET /api/v1/calificaciones/libro/:libroId` - Obtener calificaciones por libro
- `GET /api/v1/calificaciones/usuario/:usuarioId` - Obtener calificaciones por usuario

#### Recomendaciones
- `GET /api/v1/recomendaciones/:usuarioId` - Obtener recomendaciones para un usuario

### Versión 2 (v2)

Los mismos endpoints están disponibles en `/api/v2/` con respuestas mejoradas que incluyen timestamps y conteos.

## Ejemplos de Uso

### Crear un libro
```bash
POST /api/v1/libros
Content-Type: application/json

{
  "titulo": "El Señor de los Anillos",
  "autor": "J.R.R. Tolkien",
  "isbn": "978-84-450-7123-4",
  "genero": "Fantasía",
  "descripcion": "Una épica aventura en la Tierra Media",
  "fechaPublicacion": "1954-07-29"
}
```

### Crear un usuario
```bash
POST /api/v1/usuarios
Content-Type: application/json

{
  "nombre": "Gael Escobedo",
  "email": "gael@example.com",
  "fechaNacimiento": "1995-01-15"
}
```

### Calificar un libro
```bash
POST /api/v1/calificaciones
Content-Type: application/json

{
  "libroId": 1,
  "usuarioId": 1,
  "puntuacion": 5,
  "comentario": "Excelente libro, muy recomendado"
}
```

### Obtener recomendaciones
```bash
GET /api/v1/recomendaciones/1
```

## Arquitectura

### Desarrollo en Capas (Layers)

1. **Capa de Presentación (Controllers)**: Maneja las peticiones HTTP y respuestas
2. **Capa de Lógica de Negocio (Services)**: Contiene la lógica de negocio y validaciones
3. **Capa de Acceso a Datos (Repositories)**: Gestiona el acceso a los datos

### Patrón Repository

Los repositorios abstraen el acceso a los datos, permitiendo cambiar la fuente de datos sin afectar la lógica de negocio.

### Versionamiento de APIs

Se implementan dos versiones (v1 y v2) que pueden coexistir, permitiendo migraciones graduales.


## Autor

**Gael Ramses Escobedo Huerta**

