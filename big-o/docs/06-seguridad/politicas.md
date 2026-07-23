---
sidebar_position: 1
---

# Políticas de Seguridad

Dado que el servicio es gratuito y de acceso público, es mandatorio mitigar exploits, abusos de recursos y ataques maliciosos. Estas son las 5 políticas definidas:

| Control | Nivel de aplicación | Descripción |
|---|---|---|
| **Rate Limiting** | Backend / Gateway | Limitar peticiones HTTP por minuto por IP/usuario, para evitar DoS en la API de creación de bases de datos. |
| **Límite de almacenamiento** | SQL Server / Backend | Cada base de datos aprovisionada tiene un peso máximo estricto (20 MB). Se valida el espacio antes de permitir nuevas escrituras. |
| **Conexiones concurrentes** | SQL Server (User Policy) | Restricción estricta de usuarios concurrentes por base de datos aprovisionada, para evitar agotar el pool de conexiones del servidor principal. |
| **Prevención de inyección SQL** | Backend & DB | Prohibición absoluta de concatenación de cadenas. Uso de parámetros en los SPs es obligatorio. |
| **Ciclo de vida (TTL)** | SQL Server / Jobs | Las bases de datos tienen una duración máxima de actividad. Sin actividad detectada en un periodo determinado, se pausan o eliminan automáticamente. |

🚧 **Pendiente**: implementación real de cada control (valores exactos de rate limit, mecanismo de TTL, etc.) conforme avance el Epic 8 (Seguridad y Aislamiento Multi-tenant).

Ver también [Modelo de Acceso](./modelo-de-acceso.md), que define un punto crítico aún sin resolver sobre cómo se conectan los estudiantes a sus bases de datos.
