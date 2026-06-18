# DiscoStore API

API REST para el catálogo de álbumes de una tienda de música. Construida con **Node.js + Express** y persistencia en **SQLite** (módulo nativo `node:sqlite`). Permite listar, consultar, filtrar por género, buscar, crear, actualizar y eliminar álbumes.

> Laboratorio individual del curso.

## Tecnologías

- **Node.js 22+** (usa el módulo nativo `node:sqlite`)
- **Express 5** — framework de rutas
- **Zod 4** — validación de cuerpo de peticiones
- **dotenv** — variables de entorno desde `.env`
- **nodemon** (solo desarrollo)

## Estructura del proyecto

```
.
│   .env                  # Variables de entorno (HOST, PORT)
│   .gitignore
│   index.js              # Servidor Express y definición de rutas
│   package.json
│
├───data
│       CREATE.SQL        # Script SQL que crea la tabla albumes
│       createdb.js       # Puebla la BD SQLite a partir de data.json
│       data.json         # Datos fuente (7 álbumes de John Mayer)
│       albumes.js        # Patrón repositorio (consultas a SQLite)
│       albumes.db        # Base de datos SQLite (generada, NO versionada)
│
├───public
│   └───imagenes          # Imágenes .avif de cada álbum
│
└───routes
    └───albumes
            getAll.js
            getBySlug.js
            getByGenero.js
            search.js
            search.schema.js  # Esquema Zod para búsqueda
            create.js
            update.js
            delete.js
            album.schema.js   # Esquema Zod para crear/actualizar álbum
```

## Variables de entorno

Crear un archivo `.env` en la raíz del proyecto (ya incluido):

```
HOST=localhost
PORT=3000
```

Si no existe `.env`, la API usa los valores por defecto (`localhost:3000`).

## Requisitos previos

- [Node.js](https://nodejs.org/) **22 o superior**. Comprobar con `node --version`.
- **npm** o **pnpm** como gestor de paquetes.

## Instalación

```bash
npm install
```

## Poblar la base de datos

La base de datos SQLite (`data/albumes.db`) **no** se versiona. Se genera a partir de `data/data.json`. Ejecutar **una sola vez** antes de levantar el servidor:

```bash
npm run createdb
# equivale a: node data/createdb.js
```

Salida esperada:

```
Base de datos creada con 7 albumes en .../data/albumes.db
```

## Ejecutar el servidor

```bash
npm start          # node --watch index.js (recarga al guardar)
# o en desarrollo:
npm run dev        # nodemon index.js
```

El servidor queda en **http://localhost:3000/** (o el HOST/PORT configurado en `.env`).

## Endpoints

| Método   | Ruta               | Descripción                                          |
| -------- | ------------------ | ---------------------------------------------------- |
| `GET`    | `/`                | Información de la API                                |
| `GET`    | `/albumes`         | Lista de *slugs* de todos los álbumes                |
| `GET`    | `/album/:slug`     | Detalle completo de un álbum. **404** si no existe   |
| `GET`    | `/genero/:genero`  | *Slugs* de los álbumes de ese género                 |
| `GET`    | `/search/:text`    | Búsqueda por texto. **400** si tiene menos de 3 caracteres |
| `POST`   | `/albumes`         | Crear un álbum (slug generado desde el título). **201** con cabecera `Location`. **409** si ya existe el slug. **400** si el cuerpo es inválido |
| `PUT`    | `/album/:slug`     | Actualizar un álbum completo. **200** si OK. **404** si no existe. **400** si inválido |
| `DELETE` | `/album/:slug`     | Eliminar un álbum. **204** si OK. **404** si no existe |
| `GET`    | `/imagenes/*`      | Imágenes estáticas (ej. `/imagenes/continuum.avif`)  |

## Códigos de estado

| Código | Significado    | Cuándo                                          |
| ------ | -------------- | ----------------------------------------------- |
| `200`  | OK             | Lectura exitosa o actualización (PUT) exitosa   |
| `201`  | Created        | POST creó un recurso. Incluye cabecera `Location` |
| `204`  | No Content     | DELETE exitoso. Sin cuerpo en la respuesta      |
| `400`  | Bad Request    | La validación del cuerpo (Zod) falló            |
| `404`  | Not Found      | El recurso no existe                            |
| `409`  | Conflict       | POST intenta crear un álbum cuyo slug ya existe |

## Estructura de un álbum

```json
{
  "slug": "continuum",
  "titulo": "Continuum",
  "artista": "John Mayer",
  "genero": "Blues Rock",
  "anio": 2006,
  "sello": "Columbia",
  "pistas": 12,
  "imagen": "continuum.avif",
  "resumen": "El album que consolido a John Mayer como guitarrista de blues.",
  "descripcion": "Continuum es considerado la obra maestra de Mayer..."
}
```

## Pruebas rápidas

Con `xh` o `httpie` instalado:

```bash
# Listar todos los slugs
xh GET :3000/albumes

# Ver álbum completo
xh GET :3000/album/continuum

# Álbumes por género
xh GET :3000/genero/Folk Rock

# Búsqueda
xh GET :3000/search/blues

# Crear álbum
xh POST :3000/albumes titulo="Sob Rock" artista="John Mayer" \
  genero="Pop Rock" anio:=2021 sello="Columbia" pistas:=10 \
  imagen="sob_rock.avif" resumen="El album mas reciente." \
  descripcion="Con influencias del soft rock de los 80."

# Actualizar álbum
xh PUT :3000/album/sob-rock titulo="Sob Rock" artista="John Mayer" \
  genero="Soft Rock" anio:=2021 sello="Columbia" pistas:=10 \
  imagen="sob_rock.avif" resumen="El octavo album." descripcion="Actualizado."

# Eliminar álbum
xh DELETE :3000/album/sob-rock
```

## Datos incluidos

Se incluyen **7 álbumes** de John Mayer (mínimo requerido: 6), cubriendo géneros como Pop Rock, Blues Rock y Folk Rock.

Ver fuentes en [REFERENCIAS.md](REFERENCIAS.md).
