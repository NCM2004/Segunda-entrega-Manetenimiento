# Manteni | Registro de solicitudes de mantenimiento

Prototipo académico de la segunda entrega de la propuesta **Registro de solicitudes de mantenimiento**. Contiene una interfaz React, una API REST con Express y documentación interactiva OpenAPI/Swagger.

## Requisitos

- Node.js 20 o superior y npm.
- Dos terminales para ejecutar la interfaz y la API.

## Inicio rápido

```bash
npm install
npm --prefix backend install
npm --prefix frontend install
npm run dev
```

La interfaz queda en http://localhost:5173 y la API en http://localhost:4000/api. La documentación interactiva está en http://localhost:4000/api-docs. La API expone `GET /api/health`, `GET /api/requests`, `POST /api/requests` y `PATCH /api/requests/:id/status`.

La lista de ejemplo se guarda en memoria y se reinicia al apagar el servidor. El modelo relacional propuesto se encuentra en `docs/modelo-datos.md`; para un uso real se requiere conectar una base de datos, agregar autenticación y proteger la API.

## Variables de entorno

En producción, configura `VITE_API_URL` con la URL pública de la API antes de compilar el frontend. En la API puedes configurar `PORT` y `FRONTEND_ORIGIN`.

## Despliegue sugerido

- **GitHub:** versionamiento del repositorio y colaboración del equipo.
- **Render:** servicio web Node para `backend`; comando de inicio `npm start` desde la carpeta `backend`.
- **Vercel:** proyecto frontend con raíz `frontend`, comando de compilación `npm run build` y directorio de salida `dist`. Agrega `VITE_API_URL` al entorno del proyecto.

Las URL y credenciales de despliegue pertenecen a quien administre las cuentas del equipo. La aplicación presentada es un prototipo didáctico y no debe usarse con datos personales reales.
