---
order: 4
title: horApp API
stack: [NestJS, PostgreSQL, Prisma, Docker, TypeScript, Fastify, Jest]
repo: https://github.com/vizarra/horapp-api
cover: ../../assets/horapp/escaparate.png
coverAlt:
  es: Respuesta del reparto de carga, con la ronda, el profesor y el motivo de cada asignación (datos ficticios)
  en: Load-allocation response, with the round, the teacher and the reason for each assignment (fictitious data)
gallery:
  - src: ../../assets/horapp/reparto.png
    alt:
      es: "Reparto de carga: 46 asignaciones, cada una con su ronda, la antigüedad del profesor y el motivo en texto (datos ficticios)"
      en: "Load allocation: 46 assignments, each with its round, the teacher's seniority and the reason in words (fictitious data)"
  - src: ../../assets/horapp/importacion.png
    alt:
      es: Vista previa de una importación por Excel; la segunda fila trae una especialidad que no existe y el error lista las válidas
      en: Preview of an Excel import; the second row has a specialty that does not exist and the error lists the valid ones
  - src: ../../assets/horapp/openapi.png
    alt:
      es: Documentación OpenAPI de la API en Swagger UI
      en: OpenAPI documentation of the API in Swagger UI
es:
  summary: "API multi-tenant para el reparto docente de un instituto: PostgreSQL con Row-Level Security garantiza que cada centro solo ve sus datos."
  highlights:
    - value: "50"
      label: "tests de integración del aislamiento entre centros con RLS"
    - value: "1"
      label: "comando para levantarlo todo: Postgres 17, migraciones y datos de demostración"
  tagline: API multi-tenant para preparar el reparto docente y el horario de un instituto. Cada centro solo ve sus datos, y eso lo garantiza PostgreSQL con Row-Level Security, no solo el código.
  achievements:
    - text: "50 tests de integración demuestran el aislamiento entre centros con RLS en 7 tablas: con el rol de la API, el centro A no lee, modifica, borra ni crea datos del centro B, y sin contexto de centro la consulta falla."
      source: medido
    - text: "Todo se levanta con un comando: docker compose arranca Postgres 17 y la API, aplica las migraciones, crea el rol de la API y carga datos de demostración ficticios."
      source: comprobado desde un volumen vacío
    - text: Importación desde Excel con validación fila a fila. La vista previa muestra los errores de cada fila antes de confirmar, y la confirmación escribe todo en una sola transacción.
      source: cubierto por tests de integración
  decision:
    title: El aislamiento lo garantiza la base de datos
    body:
      - Si una consulta olvida filtrar por centro, PostgreSQL sigue filtrando. 18 tablas tienen políticas RLS forzadas, y cada petición fija su centro dentro de una transacción, así que el valor no se queda pegado a la conexión del pool para la petición siguiente.
      - Hay una trampa que es fácil pasar por alto. Un superusuario, o el dueño de las tablas, se salta RLS. Por eso la API se conecta con un rol aparte, sin BYPASSRLS, que crea un script. La API no arranca si falta esa conexión, y un test comprueba los permisos del rol.
      - El reparto busca ser explicable, no óptimo. Los profesores eligen por antigüedad, con sus preferencias y su cupo de horas. Cada asignación lleva el motivo en texto, y lo que no se puede cubrir sale como huérfana con su causa.
  limits:
    - No cuadra el horario automáticamente; el reparto decide quién da qué, no a qué hora.
    - Las reglas duras 6 a 9 (cobertura de horas, bloques de optativas, indisponibilidades y tipo de aula) no se comprueban todavía.
    - El alta de centros y usuarios no tiene control de acceso; sirve para desarrollo, no para un despliegue real.
en:
  summary: "Multi-tenant API for a secondary school's teaching-load allocation: PostgreSQL Row-Level Security makes sure each school only sees its own data."
  highlights:
    - value: "50"
      label: "integration tests of the isolation between schools with RLS"
    - value: "1"
      label: "command to bring everything up: Postgres 17, migrations and demo data"
  tagline: Multi-tenant API for preparing a secondary school's teaching-load allocation and timetable. Each school only sees its own data, and PostgreSQL Row-Level Security enforces that, not just the code.
  achievements:
    - text: "50 integration tests prove the isolation between schools with RLS on 7 tables: with the API's role, school A cannot read, update, delete or create school B's data, and without a school context the query fails."
      source: measured
    - text: "Everything starts with one command: docker compose brings up Postgres 17 and the API, applies the migrations, creates the API's role and loads fictitious demo data."
      source: checked from an empty volume
    - text: Excel import with row-by-row validation. The preview shows each row's errors before confirming, and the confirmation writes everything in a single transaction.
      source: covered by integration tests
  decision:
    title: The database enforces the isolation
    body:
      - If a query forgets to filter by school, PostgreSQL still filters. 18 tables have forced RLS policies, and each request sets its school inside a transaction, so the value does not stick to the pooled connection for the next request.
      - There is a trap that is easy to miss. A superuser, or the table owner, bypasses RLS. That is why the API connects with a separate role, without BYPASSRLS, created by a script. The API will not start without that connection, and a test checks the role's permissions.
      - The allocation aims to be explainable, not optimal. Teachers pick by seniority, with their preferences and their hour quota. Each assignment carries its reason in words, and anything that cannot be covered comes back as an orphan with its cause.
  limits:
    - It does not build the timetable automatically; the allocation decides who teaches what, not when.
    - Hard rules 6 to 9 (hour coverage, elective blocks, unavailability and room type) are not checked yet.
    - Creating schools and users has no access control; fine for development, not for a real deployment.
---
