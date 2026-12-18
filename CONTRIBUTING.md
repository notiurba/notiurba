# Cómo contribuir a NotiUrba

## Antes de empezar

1. Lea [docs/contexto/12-estado-actual-y-traspaso.md](docs/contexto/12-estado-actual-y-traspaso.md): qué funciona, qué falta y cómo se corre.
2. Las decisiones cerradas están en [docs/decisiones/](docs/decisiones/) (ADR). No se reabren sin pasar por el control de cambios.
3. Lo marcado como pendiente o propuesto no se cierra por cuenta propia: se pregunta o se deja señalado.
4. Reutilice los IDs de `docs/contexto/` (`RF-xx`, `RNF-xx`, `RN-xx`, `ADR-xxxx`). No invente endpoints, tablas ni reglas.

## Flujo de trabajo: Spec-Driven Development

Todo cambio de funcionalidad sigue este orden, sin saltar fases:
**especificación → plan → tareas → implementación → pruebas.**

| Fase | Archivo | Para avanzar |
| --- | --- | --- |
| Especificación | `docs/sdd/spec.md` (qué y por qué, criterios Dado-Cuando-Entonces) | Aprobada |
| Plan | `docs/sdd/plan.md` (capas, migración, API, pruebas, riesgos) | Aprobado |
| Tareas | `docs/sdd/tasks.md` (pasos pequeños ligados a criterios) | Plan aprobado |
| Implementación | código, una tarea a la vez | Tareas escritas |
| Pruebas | trazabilidad en `tasks.md` | Todo en verde |

Al terminar la funcionalidad, los tres archivos se archivan en `docs/sdd/historico/<NOT-nn>-<nombre>/`.

## Ramas, commits y PR

- Ramas `feature/*`, `fix/*` o `docs/*` desde `main`. `main` y `develop` están protegidas contra borrado y forzado.
- **Un PR por historia**, con commits atómicos por tarea.
- Mensajes de commit en español, con prefijo convencional (`feat`, `fix`, `docs`, `test`, `refactor`).
- Sin líneas de coautoría de herramientas de IA en commits ni en PR.
- No se citan tareas ni historias (`NOT-xx`, EDT) dentro del código; eso va en commits, PR y `docs/`.
- Lo que toque pantallas de otra persona se señala en el PR para su revisión.

## Reglas de código

- Stack fijado ([README](README.md#stack)); otro framework o base de datos requiere una decisión explícita (ADR).
- Interfaz en español. Código y nombres técnicos en inglés es aceptable.
- La asignación de comuna es una función de PostGIS (`fn_asignar_comuna`); la fuente de verdad es el backend, no el frontend.
- **Migraciones Flyway:** las ya aplicadas no se editan; se corrige con una migración nueva (`V<n+1>__...`).
- **Frontend:** use **pnpm**, no npm, y no suba `package-lock.json`.
- **Botones de un solo clic:** todo botón o formulario que envíe datos usa `useUnaVez` (`frontend/src/compartido/hooks/useUnaVez.js`) para bloquearse hasta recibir la respuesta.
- **MVP sin sobreingeniería:** lo que no sea necesario va a [docs/contexto/08-pendientes.md](docs/contexto/08-pendientes.md).
- Comentarios en el código: pocos, cortos y solo donde hagan falta.

## Pruebas

```bash
cd backend  && mvn clean test
cd frontend && pnpm test && pnpm lint && pnpm build
```

- Las pruebas de integración necesitan `DB_URL`, `DB_USER` y `DB_PASSWORD`; sin ellas se omiten en silencio.
- Detalle de bases de prueba y QA de punta a punta: sección 4 del [traspaso](docs/contexto/12-estado-actual-y-traspaso.md).
- Revise su rama completa (por ejemplo con el subagente `code-reviewer` del repo) antes de abrir el PR y corrija los hallazgos con pruebas.

## Seguridad y datos

- **Nunca** suba secretos (claves de Resend, Cloudinary, base de datos, `JWT_SECRET`). Van en variables de entorno; el modelo está en `.env.example`.
- Mientras dure la etapa de pruebas, `RESEND_PRUEBA_DESTINO` debe seguir configurada para que ningún correo llegue a una entidad real. Ver [14-activar-envio-real.md](docs/contexto/14-activar-envio-real.md).
- No mezcle en un PR nada que cambie datos de producción sin aprobación del líder.

## Cierre de una historia

Una historia no está cerrada hasta que su documentación está al día: `docs/`, archivo del SDD, modelo de datos y
gestión en Linear. Si algo cambia de fondo en la planeación, se actualiza también el Google Doc.
Detalle: skill del repo [`cierre-de-historia`](.claude/skills/cierre-de-historia/SKILL.md).
