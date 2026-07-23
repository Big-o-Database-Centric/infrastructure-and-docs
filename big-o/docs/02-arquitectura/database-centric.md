---
sidebar_position: 2
---

# Database-Centric

## Filosofía

En este proyecto se rompe el paradigma tradicional donde el backend procesa las reglas de negocio. Se adopta un enfoque donde el motor de base de datos (SQL Server) es el único lugar donde vive la lógica de negocio.

## Rol de cada elemento en SQL Server

### Stored Procedures (SPs)
Usados para **toda operación de escritura o modificación**: crear, actualizar, eliminar. Incluyen validaciones, cálculos y reglas de negocio. El uso de parámetros es obligatorio — está prohibida la concatenación de cadenas para construir consultas.

### Views
Usadas para **consultas complejas**: cuando una consulta involucra múltiples tablas, agregaciones o lógica de presentación de datos, se resuelve mediante una View en lugar de construir la consulta desde el backend.

### Functions
Usadas para **cálculos o transformaciones de datos** reutilizables entre distintos SPs o Views.

## Qué NO hace el backend

- No valida reglas de negocio complejas.
- No calcula nada relacionado con el dominio.
- No asigna permisos.
- No decide flujos.

El backend solo: recibe la petición → la traslada al SP/View/Function correspondiente → retorna la respuesta estructurada al cliente.

🚧 **Pendiente**: catálogo real de SPs, Views y Functions una vez el Epic 6 (Núcleo de Lógica de Negocio) esté en desarrollo. Ver [Stored Procedures](../05-stored-procedures/convenciones.md).
