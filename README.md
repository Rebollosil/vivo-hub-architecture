# VIVO HUB (LiveSales-OS) — Architecture & Integrations

Documentación técnica y ejemplos sanitizados de **VIVO HUB**, una plataforma **SaaS multi-tenant** orientada a automatizar y escalar operaciones de **Live Commerce** en Instagram, integrando webhooks en tiempo real con **Meta Graph API**, generación de cobros con **Mercado Pago** y persistencia en **PostgreSQL / Supabase** con **Docker**.

## 🎯 Enfoque Funcional y de Producto (Problema → Solución)

* **Desafío:** Gestionar consultas y pedidos durante transmisiones en vivo manualmente genera demoras, pérdida de oportunidades y errores de registro cuando aumenta el volumen de interacción.
* **Solución:** Centralizar la captura de eventos en tiempo real desde Instagram vía webhooks, asociar cada operación al comercio correspondiente (`tenant_id`), generar links/preferencias de pago con **Mercado Pago** y mantener trazabilidad del estado de cada orden.
* **Cumplimiento y Validación:** Configuración de permisos en Meta Graph API, ejecución de pruebas de integración, preparación de videos demostrativos y envío a **Meta App Review**.

## 🏗️ Arquitectura General

```mermaid
flowchart LR
    A[Instagram Live / Webhooks] --> B[Webhook Endpoint / Edge Function]
    B --> C{Validación & Idempotencia}
    C --> D[PostgreSQL / Supabase Multi-Tenant]
    C --> E[Mercado Pago Checkout API]
    E --> F[Actualización Estado de Orden]
    F --> D
```

## 🛠️ Stack y Componentes Clave
* **Base de Datos & Backend:** PostgreSQL, Supabase (Edge Functions, RLS, esquema multi-tenant), Docker
* **Integraciones Externas:** Meta Graph API (Webhooks de Instagram), Mercado Pago (preferencias/pagos)
* **Gestión y Calidad:** Pruebas de API, documentación de flujos, proceso de Meta App Review, Git / GitHub

## 📌 Rol Desempeñado
* **Análisis Funcional & Arquitectura:** Definición del flujo de captura, estados de orden, aislamiento multi-tenant y criterios de validación para App Review.
* **Integraciones & Backend:** Diseño de esquemas relacionales, endpoints de webhooks, manejo de estados de pago y pruebas de extremo a extremo.
