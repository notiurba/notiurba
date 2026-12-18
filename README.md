# NotiUrba

PWA de reporte ciudadano georreferenciado para la zona urbana de Tuluá (Valle del Cauca).
El ciudadano crea un reporte con foto y ubicación; el sistema lo asigna a una de las **10 comunas urbanas**
con PostGIS y lo hace llegar por correo a la entidad competente (Alcaldía a través del CAIC, o la empresa de
servicios públicos). Proyecto académico de Gestión de Proyectos, Universidad del Valle, sede Tuluá (29 sep – 13 dic 2026).

- Frontend: https://notiurba.netlify.app
- API: https://notiurba-api.onrender.com (Render Free: si está dormida, tarda de 1 a 2,5 minutos en despertar)

## Estado

- Los tres sprints están cerrados; MVP desplegado desde `main`. Última etiqueta: `v1.1.1` (22/11/2026).
- En producción el correo a las entidades sale a una bandeja de pruebas hasta que se active el envío real
  ([guía](docs/contexto/14-activar-envio-real.md)).
- La capa de comunas y los 133 barrios (PMGR 2020) son provisionales, con la limitación aceptada por el docente
  ([ADR-0003](docs/decisiones/0003-fuente-cartografica-comunas.md)).
- Qué falta y decisiones abiertas: [docs/contexto/12-estado-actual-y-traspaso.md](docs/contexto/12-estado-actual-y-traspaso.md).

## Qué hace

- Registro e ingreso con correo o con Google, verificación de correo y recuperación de contraseña.
- Reporte en 4 pasos: categoría, ubicación (GPS o mapa), detalles con hasta 3 fotos y confirmación con código `NU-000001`.
- 14 categorías (10 de Alcaldía y 4 de empresas). Gas, energía y aseo muestran sus canales oficiales y no generan correo.
- Seguimiento del reporte y del envío por correo.
- Panel de administración: listado con filtros, cambio de estado, mapa, mapa de calor, puntos críticos, estadísticas y configuración.
- Instalable como PWA; solo guarda recursos estáticos, nunca la API ni las teselas del mapa.

## Stack

| Capa | Tecnología |
| --- | --- |
| Backend | Java 21, Spring Boot 3.3, Maven, Flyway, Spring Security + JWT |
| Datos | PostgreSQL + PostGIS 3.4 (Neon en producción), Hibernate Spatial |
| Frontend | React 19, Vite 8, react-router 7, Leaflet + OpenStreetMap + Leaflet.heat, pnpm |
| Servicios | Cloudinary (fotos), Resend (correo, dominio `reportes.notiurba.com`), Google Identity Services |
| Hosting | Netlify (frontend), Render (backend), Neon (base de datos) |

## Estructura

```
backend/    API Spring Boot y migraciones Flyway (src/main/resources/db/migration)
frontend/   App React (zonas /app y /admin)
db/         Scripts para probar el SQL en una base desechable
docs/       Contexto, decisiones (ADR), SDD, validaciones y guías
tools/      Scripts de QA y verificación de despliegue
postman/    Colecciones de la API
```

## Cómo correrlo

Requisitos: Java 21, Maven, Docker, Node 20.19 o superior y pnpm (`corepack enable`).

**Base de datos y backend**

```bash
cp .env.example .env          # cambie la contraseña
docker compose up -d          # PostGIS en el puerto 5433
cd backend
# defina DB_URL, DB_USER, DB_PASSWORD y las demás variables de ../.env.example
mvn spring-boot:run
# comprobar: GET http://localhost:8080/api/health
```

Flyway crea el esquema al arrancar. Guía detallada: [backend/README.md](backend/README.md).

**Frontend**

```bash
cd frontend
pnpm install
pnpm dev
```

Con `VITE_USAR_MOCKS=true` la API se simula y el envío queda como «Envío simulado».

**Pruebas**

```bash
cd backend  && mvn clean test     # use clean al cambiar de rama
cd frontend && pnpm test && pnpm lint && pnpm build
```

Detalle de variables, bases de prueba y QA de punta a punta: [sección 4 del traspaso](docs/contexto/12-estado-actual-y-traspaso.md).

## Despliegue

Netlify y Render despliegan desde `main`. Montaje, respaldo con `pg_dump` y administrador real:
[docs/contexto/15-guia-de-despliegue.md](docs/contexto/15-guia-de-despliegue.md). Los secretos van en variables de
entorno; nunca se versionan.

## Documentación

- Índice: [docs/README.md](docs/README.md)
- Decisiones de arquitectura: [docs/decisiones/](docs/decisiones/)
- Contrato de la API: [docs/contexto/11-contrato-api.md](docs/contexto/11-contrato-api.md)
- Modelo de datos: [docs/contexto/10-modelo-de-datos.md](docs/contexto/10-modelo-de-datos.md)
- Cómo contribuir: [CONTRIBUTING.md](CONTRIBUTING.md) · Historial de cambios: [CHANGELOG.md](CHANGELOG.md)

La planeación formal (acta, EDT, cronograma, riesgos) vive en un Google Doc para la universidad;
`docs/` es la copia de trabajo para el código.

## Equipo

- Andrés Mauricio Peña López — líder, backend y GIS
- Katherine López Unás — frontend
- Luz Amelia Ibarguen — UX/UI y pruebas
- Docente: Jairo Rodríguez Martínez

## Licencia

Apache License 2.0. Ver [LICENSE](LICENSE).
