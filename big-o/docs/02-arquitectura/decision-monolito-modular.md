---
sidebar_position: 3
---

# Decisión: Monolito Modular

## Por qué no microservicios

El proyecto contempla un esquema de N subdominios de servicio (`api.big-o`, `auth.big-o`, etc.), lo cual podría sugerir microservicios independientes. Se decidió **no** ir por ese camino por dos razones:

1. **No hay lógica de dominio que aislar entre servicios.** Toda la lógica de negocio vive en SQL Server (ver [Database-Centric](./database-centric.md)). El backend es deliberadamente "tonto" — separar un middleware sin lógica en servicios independientes multiplica el overhead de despliegue, hardening y monitoreo sin ganar nada a cambio.
2. **Tamaño del equipo.** Microservicios reales exigen poder mantener cada servicio de forma independiente (pipeline propio, esquema propio, versión propia). Con un equipo reducido, operar N servicios independientes es más carga operativa de la que se puede sostener de forma sana.

## La decisión: Monolito Modular

Un único deployable (`backend-core`), organizado internamente en módulos por dominio (ej. `AuthModule`, `ProvisioningModule`). El requisito de N subdominios de servicio se resuelve mediante **enrutamiento a nivel de proxy inverso** (Nginx/Traefik): cada subdominio apunta al mismo backend, a una ruta/controlador distinto.

Si en el futuro un módulo específico crece lo suficiente como para justificar vida propia, se extrae en ese momento — se empieza simple.

## Clean Architecture dentro del monolito

```
backend-core/
├── Domain/          → Interfaces (contratos de repositorio), entidades, DTOs
├── Application/       → Casos de uso: orquestan la llamada al repositorio
├── Infrastructure/    → Implementación concreta: SOLO aquí se invocan los SPs/Views
└── Presentation/       → Controladores, endpoints HTTP, rate limiting, auth
```

### Sobre el Domain Layer en este proyecto

Como la lógica real vive en SQL Server, la capa `Domain` es más delgada de lo habitual en Clean Architecture: mayormente interfaces, sin reglas de negocio. Esto es correcto y esperado en este modelo — no es una desviación del patrón.

### Dependency Inversion Principle (DIP)

`Application` y `Presentation` nunca conocen SQL Server directamente. Solo conocen la interfaz (ej. `IProvisioningRepository`). Quien sabe que por debajo hay una llamada a un Stored Procedure es exclusivamente la capa `Infrastructure`.

**Stack elegido:** NestJS + TypeScript.
