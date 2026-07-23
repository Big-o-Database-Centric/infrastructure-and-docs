---
sidebar_position: 1
---

# Visión General

## Los 3 deployables

El sistema se despliega como tres proyectos independientes, cada uno con su propio pipeline de CI/CD y su propio subdominio bajo `big-o.andrescortes.dev`:

| Deployable | Subdominio | Repositorio |
|---|---|---|
| Frontend | `https://big-o.andrescortes.dev` | `frontend-landing` |
| Backend (API) | `https://api.big-o.andrescortes.dev` | `backend-core` |
| Documentación | `https://docs.big-o.andrescortes.dev` | `infrastructure-and-docs` |

## Flujo general

```
Cliente (Frontend)
      │
      ▼
Backend (NestJS) ── monolito modular, Clean Architecture
      │
      ▼
SQL Server ── Stored Procedures / Views / Functions (100% de la lógica de negocio)
```

## Módulos internos del backend

🚧 **Pendiente de confirmar** — los módulos de dominio (por ejemplo `AuthModule`, `ProvisioningModule`) se definirán conforme avance el Epic 6 (Núcleo de Lógica de Negocio) y el Epic 7 (Backend Middleware). Esta sección se actualizará con la lista real de módulos y sus responsabilidades.

Para la justificación de por qué el backend es un monolito modular y no microservicios, ver [Decisión: Monolito Modular](./decision-monolito-modular.md).

Para el detalle de por qué la lógica vive en la base de datos, ver [Database-Centric](./database-centric.md).
