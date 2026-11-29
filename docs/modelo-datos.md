# Modelo de datos propuesto

La aplicación necesita conservar los reportes aunque el servidor se reinicie. Para la versión de producción se propone una base de datos relacional con las siguientes entidades:

```text
USUARIO (1) ───────────< SOLICITUD (N)
                              |
                              | (1)
                              └──────────< HISTORIAL_ESTADO (N)
```

| Tabla | Campos principales | Descripción |
|---|---|---|
| Usuario | id_usuario PK, nombre, correo UNIQUE, rol, creado_en | Personas que reportan o atienden casos. |
| Solicitud | id_solicitud PK, titulo, descripcion, ubicacion, categoria, prioridad, estado, fecha_creacion, fecha_actualizacion, id_reportante FK, id_responsable FK nullable | Registro vigente de cada novedad. |
| Historial_estado | id_historial PK, id_solicitud FK, estado_anterior, estado_nuevo, fecha_cambio, comentario, id_usuario FK | Trazabilidad de los cambios de estado. |

Se usarían claves primarias enteras o UUID, restricciones para los estados y prioridades permitidos, y claves foráneas con reglas de integridad. Los índices sugeridos son `Solicitud(estado, fecha_creacion)` y `Solicitud(id_reportante, fecha_creacion)`, porque la consulta más común es listar pendientes y filtrar lo reportado por una persona. El prototipo conserva los tres primeros campos y el ciclo de estado en memoria; no persiste usuarios ni historial, por lo cual la tabla es el diseño para una siguiente iteración.
