---
sidebar_position: 4
---

# Contrato de Endpoints - MongoDB Provisioning API

## Contexto general

La API de provisión de bases de datos MongoDB está desplegada en:

- Base URL pública: `https://mongo.szapatar.dev`
- Host de conexión de MongoDB: `connection.szapatar.dev`

Esta interfaz expone operaciones de creación, eliminación, rotación de credenciales y administración de API keys para equipos.

## Autenticación

Todos los endpoints que leen o modifican metadata de aprovisionamiento requieren el encabezado HTTP `X-API-Key` con una API key válida.

Existen dos tipos de clave:

| Tipo | Permisos |
|---|---|
| `team` | Permite crear, eliminar y rotar bases propiedad del equipo asociado. |
| `admin` | Permite ver estadísticas globales y crear nuevas API keys para equipos. |

La API key admin se configura en la variable de entorno `ADMIN_API_KEY`.

## Variables de entorno relevantes

Las siguientes variables de entorno se usan para construir las cadenas de conexión públicas que se entregan al cliente:

- `MONGO_PUBLIC_HOST`
- `MONGO_PUBLIC_PORT`
- `MONGO_USE_SRV`

En desarrollo local, la clave admin de ejemplo se define en el archivo de composición de Docker como `ADMIN_API_KEY`.

## Endpoints disponibles

### GET /health

Verifica que la aplicación esté disponible y responda correctamente.

- Autenticación: no requiere `X-API-Key`.
- Respuesta 200:

```json
{
  "status": "ok"
}
```

### POST /databases

Crea una nueva base de datos MongoDB con nombre físico generado aleatoriamente y crea un usuario propietario.

- Autenticación: requiere `X-API-Key` de tipo `team` o `admin`.
- Body esperado:

```json
{
  "username": "empresa-abc"
}
```

Comportamiento:

- Genera un nombre físico de base de datos aleatorio, independiente del `username`.
- Asocia la base al equipo propietario de la API key usada.
- Crea un usuario con permisos scoped a esa base.
- Devuelve las credenciales de acceso y la cadena de conexión.
- El mismo `username` puede repetirse en solicitudes distintas, porque cada base es independiente.

Respuesta 201:

```json
{
  "id": "<id-de-la-base>",
  "database": "<nombre-fisico>",
  "username": "<username>",
  "password": "<password>",
  "connectionString": "mongodb://<username>:<password>@connection.szapatar.dev<puerto>/<database>",
  "createdAt": "<fecha>"
}
```

### DELETE `/databases/{id}`

Elimina la base de datos provisionada identificada por `id`.

- Autenticación: requiere `X-API-Key` de tipo `team` o `admin`.
- Comportamiento:
  - Solo el equipo propietario de la base o un admin puede eliminarla.
  - Borra la base de datos, el usuario asociado y marca el metadata como eliminada.
  - Devuelve un mensaje de confirmación.

Respuesta 200:

```json
{
  "message": "Database '<id-de-la-base>' was deleted successfully",
  "id": "<id-de-la-base>",
  "deletedAt": "<fecha>"
}
```

### POST `/databases/{id}/credentials/reset`

Regenera las credenciales de acceso para una base existente.

- Autenticación: requiere `X-API-Key` de tipo `team` o `admin`.
- Comportamiento:
  - Solo el equipo propietario de la base o un admin puede rotar credenciales.
  - Genera una nueva contraseña segura para el usuario existente.
  - Devuelve la nueva cadena de conexión sin recrear la base de datos.

Respuesta 200:

```json
{
  "database": "<nombre-fisico>",
  "username": "<username>",
  "password": "<password>",
  "connectionString": "mongodb://<username>:<password>@connection.szapatar.dev<puerto>/<database>",
  "rotatedAt": "<fecha>"
}
```

### POST /admin/api-keys

Crea una nueva API key para un equipo.

- Autenticación: requiere `X-API-Key` admin.
- Body esperado:

```json
{
  "team": "equipo-x",
  "role": "team"
}
```

Comportamiento:

- Genera una API key segura y la asocia al equipo especificado.
- Solo la clave admin puede crear nuevas API keys.

Respuesta 201:

```json
{
  "apiKey": "<api-key>",
  "team": "equipo-x",
  "role": "team",
  "createdAt": "<fecha>"
}
```

### GET /admin/stats

Devuelve estadísticas agregadas de todas las bases y equipos.

- Autenticación: requiere `X-API-Key` admin.
- Comportamiento:
  - Devuelve el número total de bases activas, eliminadas y el detalle por equipo.

Respuesta 200:

```json
{
  "totalDatabases": 10,
  "activeDatabases": 8,
  "deletedDatabases": 2,
  "teamStats": [
    {
      "team": "equipo-x",
      "activeDatabases": 4,
      "deletedDatabases": 1,
      "totalDatabases": 5
    }
  ]
}
```

### GET `/teams/{team}/databases`

Lista las bases de datos asociadas a un equipo.

- Autenticación: requiere `X-API-Key` de ese equipo o admin.
- Comportamiento:
  - Devuelve todas las bases que pertenecen al equipo solicitado.
  - Un equipo no puede listar las bases de otro equipo.

Respuesta 200:

```json
{
  "databases": [
    {
      "id": "<id-de-la-base>",
      "database": "<nombre-fisico>",
      "username": "<username>",
      "team": "<team>",
      "status": "active|deleted",
      "createdAt": "<fecha>",
      "updatedAt": "<fecha>"
    }
  ]
}
```

## Notas importantes

- La propiedad `team` se almacena en la metadata de cada base y determina quién puede ejercer acciones sobre ella.
- Las API keys de tipo `team` solo permiten operar sobre recursos del equipo asociado.
- La API key admin puede ver estadísticas y crear API keys, pero no crea bases por cuenta de otro equipo a menos que se use para gestionar equipos.
- El proyecto está diseñado para que la API exponga únicamente los endpoints útiles y deje la protección de acceso en la capa de infraestructura.

## Relación con la infraestructura

Para el detalle de puertos y exposición de servicios, ver [Servidor y Puertos](./servidor-y-puertos.md). Para el planteamiento de seguridad del entorno, ver [Hardening](./hardening.md).
