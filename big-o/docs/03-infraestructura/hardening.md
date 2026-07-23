---
sidebar_position: 3
---

# Hardening

🚧 **Pendiente** — depende del Epic 4 (Seguridad de la VPS y Simulación Ofensiva).

Esta página documentará, con los valores reales aplicados en el servidor Big-o:

- Configuración de firewall (UFW/iptables): puertos permitidos y política por defecto.
- Configuración de límites en el proxy inverso (Nginx/Traefik): `limit_conn`, `limit_req`, timeouts anti-Slowloris.
- Configuración de Fail2Ban: jails activos (SSH, HTTP 4xx/5xx) y tiempos de baneo.
- Resultado de la prueba de estrés en vivo (herramienta usada, duración, disponibilidad observada).

Ver puertos justificados en [Servidor y Puertos](./servidor-y-puertos.md).
