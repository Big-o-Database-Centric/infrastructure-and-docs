---
sidebar_position: 2
---

# Modelo de Acceso

🚧 **Bloqueada** — pendiente de una decisión de arquitectura sin resolver.

## La pregunta pendiente

¿El estudiante interactúa con su base de datos aprovisionada **solo** a través de la API/dashboard de la plataforma, o recibe un **connection string de conexión directa** (para usar con SSMS, DBeaver, su propio backend de práctica, etc.)?

## Por qué esto importa

La respuesta cambia por completo el modelo de amenazas de la plataforma:

- **Si es acceso mediado (solo vía API):** el rate limiting en el backend y la prevención de inyección SQL en los SPs cubren el vector de ataque principal.
- **Si es acceso directo (connection string):** el backend nunca ve esas conexiones. El control real deja de ser "prevenir inyección SQL desde la API" (el estudiante ya es dueño legítimo de su propia BD) y pasa a ser **aislamiento de recursos entre tenants a nivel del motor** — límites de CPU/IO por login, Resource Governor, restricción de comandos peligrosos (`xp_cmdshell`, linked servers, CLR) a nivel de permisos del login.

Esta página se completa una vez el equipo tenga la respuesta — no antes, para evitar documentar un modelo de seguridad basado en un supuesto incorrecto.
