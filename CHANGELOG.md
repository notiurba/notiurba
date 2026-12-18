# Historial de cambios

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). Las fechas son AAAA-MM-DD.
Reconstruido a partir de las etiquetas, los PR integrados y `docs/contexto/12-estado-actual-y-traspaso.md`.

## [Sin publicar]

### Añadido
- Ventanas de carga animadas en el ingreso y el registro (PR #56, 2026-11-29).

## [1.1.1] - 2026-11-22

Cierre del Sprint 3. No existe una etiqueta `1.1.0`.

### Añadido
- Panel de administración: mapa con datos reales, mapa de calor, puntos críticos, estadísticas y pestaña «Configuración» (PR #53).
- Instalación como PWA (PR #50) y mejoras de accesibilidad y tono (PR #51), 2026-11-18.
- Mapa del panel y vista de reportes sin ubicación (PR #52, 2026-11-19).

### Cambiado
- Netlify y Render despliegan desde `main`; `develop` quedó sin uso (2026-11-18/19).
- Migración V23: la asignación de comuna exige cobertura exacta (`comuna_distancia_maxima_m` pasa de 50 a 0); un punto en un hueco devuelve `FUERA_DE_COBERTURA` (422).

### Corregido
- Reintento del envío sin parpadeo del botón «Reintentar» (PR #54, 2026-11-20).
- El panel muestra un error con «Reintentar» en lugar de una pantalla en blanco o reportes ficticios.
- Correcciones de QA y despliegue (PR #47, #49, #53).

## [1.0.0] - 2026-11-13

### Añadido
- Envío real por correo con Resend: cola persistente con reintentos, enrutamiento por categoría y webhook de rebotes (PR #38 a #40).
- Correo como carta formal en primera persona, canales oficiales para gas, energía y aseo, y «Copiar mi mensaje» si el correo rebota (PR #35).
- Registro rápido y límites antiabuso: bloqueo tras 3 fallos de ingreso, 2 reportes por cuenta al día, aviso de reporte parecido y foto obligatoria al repetir un problema resuelto; ajustables en «Configuración» (V22, PR #37).
- API del mapa de calor y de estadísticas (PR #34).
- Verificación de correo, ingreso con Google, recuperación de contraseña y aviso de privacidad v3.

### Sprint 2 (2026-10-20 a 2026-11-10): núcleo de la app
- Registro, ingreso y reporte con foto (Cloudinary) y GPS; consulta del reporte.
- Asignación de comuna con PostGIS (`fn_asignar_comuna`, V13) y capa de comunas experimental (NOT-31, V14).
- Catálogo de 133 barrios del PMGR 2020 (V17).
- Colecciones de Postman y validaciones técnicas del EDT 5.1.
- Panel de administración: estados, observaciones y vigencia.
- Frontend con flujo de reporte, sesión y contrato de la API.

### Sprint 1 (2026-09-29 a 2026-10-19): planeación
- Requisitos, reglas de negocio, diseño técnico y prototipo de la interfaz.
- Decisión de usar comunas en lugar de cuadrantes (ADR-0001, 2026-10-05).

### Decisiones de Sprint 2
- Hosting gratuito con Netlify, Render y Neon (ADR-0004), fotos en Cloudinary (ADR-0006), correo con Resend (ADR-0002) y dominio `notiurba.com` (ADR-0007).
