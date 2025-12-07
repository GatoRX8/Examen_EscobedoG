# Diagrama UML - Biblioteca Digital API


## Diagrama de Clases - Arquitectura en Capas

```
┌─────────────────────────────────────────────────────────────────────┐
│                        CAPA DE PRESENTACIÓN                          │
│                         (Controllers)                                │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────────┐  ┌──────────────────┐                         │
│  │ LibroController  │  │ UsuarioController│                         │
│  │      (v1/v2)     │  │      (v1/v2)     │                         │
│  ├──────────────────┤  ├──────────────────┤                         │
│  │ +obtenerTodos()  │  │ +obtenerTodos()  │                         │
│  │ +obtenerPorId()  │  │ +obtenerPorId()  │                         │
│  │ +crear()         │  │ +crear()         │                         │
│  │ +actualizar()    │  │ +actualizar()    │                         │
│  │ +eliminar()      │  │ +eliminar()      │                         │
│  └────────┬─────────┘  └────────┬─────────┘                         │
│           │                     │                                    │
│  ┌────────┴─────────┐  ┌────────┴─────────┐                         │
│  │CalificacionCtrl  │  │RecomendacionCtrl │                         │
│  │     (v1/v2)      │  │     (v1/v2)      │                         │
│  ├──────────────────┤  ├──────────────────┤                         │
│  │ +calificar()     │  │ +obtenerRecom()  │                         │
│  │ +obtenerPorLibro│  │                  │                         │
│  │ +obtenerPorUser │  │                  │                         │
│  └──────────────────┘  └──────────────────┘                         │
│                                                                       │
└───────────────────────────────┬─────────────────────────────────────┘
                                │ usa
                                ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    CAPA DE LÓGICA DE NEGOCIO                        │
│                         (Services)                                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────────┐  ┌──────────────────┐                         │
│  │  LibroService    │  │ UsuarioService   │                         │
│  ├──────────────────┤  ├──────────────────┤                         │
│  │ +obtenerTodos()  │  │ +obtenerTodos()  │                         │
│  │ +obtenerPorId()  │  │ +obtenerPorId()  │                         │
│  │ +crearLibro()    │  │ +crearUsuario()  │                         │
│  │ +actualizarLibro│  │ +actualizarUser()│                         │
│  │ +eliminarLibro() │  │ +eliminarUser()  │                         │
│  │ +obtenerRecom()  │  │                  │                         │
│  └────────┬─────────┘  └────────┬─────────┘                         │
│           │                     │                                    │
│  ┌────────┴─────────┐  ┌────────┴─────────┐                         │
│  │CalificacionService│ │RecomendacionService│                        │
│  ├───────────────────┤ ├───────────────────┤                         │
│  │ +calificarLibro() │ │ +obtenerRecom()   │                         │
│  │ +obtenerPorLibro()│ │ +obtenerGeneros() │                         │
│  │ +obtenerPorUser() │ │                   │                         │
│  │ +recalcularProm() │ │                   │                         │
│  └───────────────────┘ └───────────────────┘                         │
│                                                                       │
└───────────────────────────────┬─────────────────────────────────────┘
                                │ usa
                                ▼
┌─────────────────────────────────────────────────────────────────────┐
│                   CAPA DE ACCESO A DATOS                            │
│                    (Repository Pattern)                              │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────────┐  ┌──────────────────┐                         │
│  │ LibroRepository  │  │UsuarioRepository │                         │
│  ├──────────────────┤  ├──────────────────┤                         │
│  │ +findAll()       │  │ +findAll()       │                         │
│  │ +findById()      │  │ +findById()      │                         │
│  │ +create()        │  │ +findByEmail()   │                         │
│  │ +update()        │  │ +create()        │                         │
│  │ +delete()        │  │ +update()        │                         │
│  │ +findByGenero()  │  │ +delete()        │                         │
│  │ +updateCalif()   │  │ +addLibroCalif() │                         │
│  └────────┬─────────┘  └────────┬─────────┘                         │
│           │                     │                                    │
│           └──────────┬──────────┘                                    │
│                      │                                               │
│           ┌──────────┴──────────┐                                   │
│           │CalificacionRepository│                                   │
│           ├──────────────────────┤                                   │
│           │ +findAll()           │                                   │
│           │ +findById()          │                                   │
│           │ +findByLibroId()     │                                   │
│           │ +findByUsuarioId()   │                                   │
│           │ +findByLibroAndUser()│                                   │
│           │ +create()            │                                   │
│           │ +update()            │                                   │
│           │ +delete()            │                                   │
│           └──────────────────────┘                                   │
│                                                                       │
└───────────────────────────────┬─────────────────────────────────────┘
                                │ gestiona
                                ▼
┌─────────────────────────────────────────────────────────────────────┐
│                         MODELOS DE DATOS                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────┐      ┌──────────┐      ┌──────────┐                  │
│  │  Libro   │      │ Usuario   │      │Calificacion│                 │
│  ├──────────┤      ├──────────┤      ├──────────┤                  │
│  │ -id      │      │ -id      │      │ -id      │                  │
│  │ -titulo  │      │ -nombre  │      │ -libroId │                  │
│  │ -autor   │      │ -email   │      │ -usuarioId│                 │
│  │ -isbn    │      │ -fechaNac│      │ -puntuacion│                 │
│  │ -genero  │      │ -fechaReg│      │ -comentario│                 │
│  │ -descrip │      │ -librosCal│     │ -fechaCal │                 │
│  │ -fechaPub│      │          │      │          │                  │
│  │ -califProm│     │          │      │          │                  │
│  │ -totalCal│      │          │      │          │                  │
│  └──────────┘      └──────────┘      └──────────┘                  │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘
```

## Diagrama de Flujo - Proceso de Calificación

```
                    ┌─────────────┐
                    │   Cliente   │
                    └──────┬──────┘
                           │ POST /api/v1/calificaciones
                           ▼
            ┌───────────────────────────┐
            │  CalificacionController   │
            │        (v1/v2)            │
            └─────────────┬─────────────┘
                          │
                          ▼
            ┌───────────────────────────┐
            │  CalificacionService      │
            │  - Validar puntuación     │
            │  - Verificar libro existe │
            │  - Verificar usuario existe│
            └─────────────┬─────────────┘
                          │
        ┌─────────────────┴─────────────────┐
        │                                   │
        ▼                                   ▼
┌───────────────┐              ┌──────────────────────┐
│LibroRepository│              │UsuarioRepository    │
│  -findById()  │              │  -findById()        │
└───────┬───────┘              └──────────┬──────────┘
        │                                  │
        └──────────┬───────────────────────┘
                   │
                   ▼
        ┌──────────────────────────┐
        │CalificacionRepository    │
        │  -findByLibroAndUsuario()│
        │  -create() o update()    │
        └──────────┬───────────────┘
                   │
        ┌──────────┴───────────────┐
        │                          │
        ▼                          ▼
┌───────────────┐      ┌──────────────────────┐
│LibroRepository│      │UsuarioRepository     │
│updateCalif()  │      │addLibroCalificado()  │
└───────────────┘      └──────────────────────┘
        │
        ▼
┌───────────────────────────┐
│   Respuesta JSON          │
│   { success: true, ... }  │
└───────────────────────────┘
```

## Diagrama de Componentes - Versionamiento

```
                    ┌─────────────────┐
                    │   Express App   │
                    │    (app.js)     │
                    └────────┬────────┘
                             │
        ┌────────────────────┴────────────────────┐
        │                                          │
        ▼                                          ▼
┌───────────────┐                        ┌───────────────┐
│   Routes v1   │                        │   Routes v2   │
│ /api/v1/*     │                        │ /api/v2/*     │
└───────┬───────┘                        └───────┬───────┘
        │                                          │
        ▼                                          ▼
┌───────────────┐                        ┌───────────────┐
│Controllers v1 │                        │Controllers v2  │
│ - Respuestas  │                        │ - Respuestas   │
│   básicas     │                        │   mejoradas    │
│               │                        │   +timestamp   │
└───────┬───────┘                        └───────┬───────┘
        │                                          │
        └──────────────┬───────────────────────────┘
                       │
                       ▼
            ┌──────────────────────┐
            │    Services Layer    │
            │  (Lógica de Negocio) │
            └──────────┬───────────┘
                       │
                       ▼
            ┌──────────────────────┐
            │  Repositories Layer  │
            │  (Acceso a Datos)    │
            └──────────────────────┘
```

## Relaciones entre Componentes

### Dependencias
- **Controllers** → **Services** (depende de)
- **Services** → **Repositories** (depende de)
- **Repositories** → **Models** (gestiona)

### Flujo de Datos
1. Cliente hace petición HTTP
2. Route dirige a Controller apropiado
3. Controller llama a Service
4. Service ejecuta lógica de negocio y usa Repository
5. Repository accede a los datos (Modelos)
6. Respuesta fluye de vuelta por las capas

## Características del Diseño

✅ **Separación de Responsabilidades**: Cada capa tiene una función específica
✅ **Inversión de Dependencias**: Repository Pattern invierte la dependencia de datos
✅ **Versionamiento**: v1 y v2 coexisten sin conflictos
✅ **Escalabilidad**: Fácil agregar nuevas versiones o cambiar fuente de datos
✅ **Mantenibilidad**: Código organizado y fácil de modificar

---

**Desarrollado por: Gael Ramses Escobedo Huerta**
*"Como Ace Visconti, cada componente tiene su propósito en el sistema"* 🍀

