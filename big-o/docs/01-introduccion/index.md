---
sidebar_position: 1
---

# Introducción

## ¿Qué es esta plataforma?

Un proveedor de servicios de bases de datos gratuitas (y herramientas de prueba) para estudiantes y desarrolladores. El objetivo es que cualquier estudiante o dev pueda aprovisionar una base de datos lista para usar en minutos, sin costo, para practicar y probar proyectos.

## La Regla de Oro

> ⚠️ El Backend es "tonto" y la Base de Datos es "inteligente".

Esta plataforma rompe el paradigma tradicional donde el backend procesa las reglas de negocio. Aquí se adopta un enfoque **Database-Centric**:

- Ninguna regla de validación compleja, cálculo, asignación de permisos o flujo de negocio se escribe en el código del servidor de aplicaciones.
- El backend solo recibe la petición, la traslada a la base de datos, y retorna la respuesta estructurada.
- El 100% de la lógica de negocio vive en SQL Server, mediante Stored Procedures, Views y Functions.

## Roles de cada componente

| Componente | Rol |
|---|---|
| **Motor de Base de Datos (SQL Server)** | Almacena los datos y ejecuta el 100% de la lógica de negocio (SPs, Views, Functions) |
| **Backend (NestJS / TypeScript)** | Middleware de paso: expone endpoints HTTP, gestiona autenticación/autorización, aplica rate limiting y mapea resultados hacia el cliente |

Para el detalle de arquitectura, ver [Visión General](../02-arquitectura/vision-general.md).
