# media-tecnica

Primer servidor web en ExpressJS para la actividad de Media Técnica.

## Tecnologías

- Node.js
- ExpressJS
- Nodemon

## Instalación

```bash
npm install
```

## Ejecución en desarrollo

```bash
npm run dev
```

## Ejecución en producción

```bash
npm run start
```

Servidor disponible en:

`http://localhost:5057`

## Rutas

- `GET /` - Hola Mundo PCJIC.
- `GET /json` - Respuesta JSON.
- `GET /estudiante` - Información del estudiante.
- `GET /user/:name` - Ejemplo de `req.params`.
- `GET /buscar?nombre=Juan&curso=11.1` - Ejemplo de `req.query`.
- `POST /datos` - Ejemplo de `req.body`.

## Git

El proyecto se mantiene bajo control de versiones mediante Git y se publica en GitHub.
