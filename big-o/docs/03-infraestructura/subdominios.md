---
sidebar_position: 2
---

# Subdominios

## Jerarquía de direccionamiento

El sistema ofrece un esquema de direccionamiento dinámico basado en el dominio principal `andrescortes.dev`. Cada célula tiene un espacio de nombres aislado tanto para su interfaz de usuario como para sus servicios de backend.

## Jerarquía real — Célula Big-o

| Servicio | Subdominio |
|---|---|
| Frontend | `https://big-o.andrescortes.dev` |
| Backend (API) | `https://api.big-o.andrescortes.dev` |
| Documentación | `https://docs.big-o.andrescortes.dev` |

## Cómo se resuelve internamente

El backend es un **monolito modular** (ver [Decisión: Monolito Modular](../02-arquitectura/decision-monolito-modular.md)) — no hay N servicios físicamente separados. Los distintos subdominios de servicio se resuelven mediante enrutamiento a nivel de proxy inverso (Nginx/Traefik), que dirige cada subdominio a la ruta/controlador correspondiente dentro del mismo backend desplegado.

## Alta de un nuevo subdominio

🚧 **Pendiente** — se documentará el procedimiento exacto una vez el Epic 3 (CI/CD y Monitoreo) y el Epic 9 (Aprovisionamiento de Subdominios) estén completos.
