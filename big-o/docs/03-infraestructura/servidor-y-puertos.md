---
sidebar_position: 1
---

# Servidor y Puertos

## Servidor

| Campo | Valor |
|---|---|
| Nombre del servidor | Big-o |
| IPv4 | 91.99.146.122/32 |
| IPv6 | 2a01:4f8:c013:b8d::/64 |
| Dominio raíz asignado | big-o.andrescortes.dev |

Este es el servidor sobre el cual corren los 3 deployables de la célula (frontend, backend, documentación), cada uno resuelto mediante un subdominio distinto sobre el mismo dominio raíz. Ver [Subdominios](./subdominios.md).

## Puertos abiertos y justificación

Dado que el servicio es de acceso público y gratuito, solo se mantienen abiertos los puertos estrictamente necesarios:

| Puerto | Protocolo | Justificación |
|---|---|---|
| 22 | SSH | Administración remota del servidor. Solo autenticación por clave pública — autenticación por contraseña deshabilitada. |
| 80 | HTTP | Requerido para la validación/renovación de certificados SSL y redirección automática a HTTPS. |
| 443 | HTTPS | Tráfico público de la landing, la API y la documentación. |

Todos los demás puertos permanecen cerrados a nivel de firewall (UFW/iptables). Ver detalle de configuración en [Hardening](./hardening.md).
