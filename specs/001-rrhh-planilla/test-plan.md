# Catálogo de pruebas: Módulo de Recursos Humanos y Planilla

**Propósito**: describir, archivo por archivo y caso por caso, la batería de pruebas automatizadas que acompaña al MVP, de modo que una implementación regenerada desde estos specs reproduzca **las mismas pruebas** y no un subconjunto. Materializa SC-030: todas las historias incluidas (US1–US8, US10 y US12) cuentan con pruebas automatizadas que pasan con `npm run test:run`.

**Total esperado**: 49 archivos de prueba y 402 casos (`it`/`test`), todos en verde con `npm run test:run`.

## Entorno de pruebas

- **Herramientas**: Vitest 4 con jsdom 30 (`devDependencies` de `package.json`); scripts `test` (modo observación) y `test:run` (una pasada).
- **Configuración** (`vitest.config.mjs`): `fileParallelism: false`, `include: ['tests/**/*.test.js', 'tests/**/*.spec.js']`, `setupFiles: ['./tests/setup/setup.js']`.
- **Setup común** (`tests/setup/setup.js`): fija `globalThis.__ERP_BASE_SEED_DISABLED__ = true` para que los datos de ejemplo no se carguen solos, crea un `localStorage` en memoria si el entorno no lo trae y ejecuta `setActiveConfig(null)` antes de cada caso.
- **Aislamiento**: cada archivo prepara su propio `localStorage` (en memoria o el de un `JSDOM`) y crea sus datos con los servicios públicos; las pruebas de pantalla montan las vistas sobre un `JSDOM` con `index.html`.
- **Fechas**: las pruebas que dependen del día actual calculan sus fechas relativas a hoy (`hoyISO`, `sumarDias`) para no quedar obsoletas.

## Resumen por archivo

| Archivo | Tipo | Historia | Casos |
|---|---|---|---|
| `tests/integration/login-flow.test.js` | Integración | US6 | 10 |
| `tests/integration/rrhh-asistencia-pestanas.test.js` | Integración | US3 | 3 |
| `tests/integration/rrhh-auditoria.test.js` | Integración | US6 | 8 |
| `tests/integration/rrhh-calculo-periodo.test.js` | Integración | US4 | 9 |
| `tests/integration/rrhh-cierre-periodo.test.js` | Integración | US4 | 6 |
| `tests/integration/rrhh-fichas-cargas-fechas.test.js` | Integración | US1, US3, US4, US7, US8, US10 (pantallas) | 11 |
| `tests/integration/rrhh-liquidacion-ciclo.test.js` | Integración | US4 | 11 |
| `tests/integration/rrhh-liquidacion-edge-cases.test.js` | Integración | US4 | 7 |
| `tests/integration/rrhh-liquidacion-print.test.js` | Integración | US5 | 9 |
| `tests/integration/rrhh-novedades-aprobacion.test.js` | Integración | US3 | 5 |
| `tests/integration/rrhh-novedades-cascade.test.js` | Integración | US3 | 4 |
| `tests/integration/rrhh-novedades-edge-cases.test.js` | Integración | US3 | 10 |
| `tests/integration/rrhh-novedades-registro.test.js` | Integración | US3 | 7 |
| `tests/integration/rrhh-panel-lateral-us1.test.js` | Integración | US1 | 17 |
| `tests/integration/rrhh-panel-principal.test.js` | Integración | Transversal (infraestructura, configuración, interfaz común) | 3 |
| `tests/integration/rrhh-parametros-vigencia.test.js` | Integración | US12 | 5 |
| `tests/integration/rrhh-periodos.test.js` | Integración | US4 | 4 |
| `tests/integration/rrhh-rendimiento.test.js` | Integración | Transversal (infraestructura, configuración, interfaz común) | 2 |
| `tests/integration/rrhh-representado-layout.test.js` | Integración | US6 | 1 |
| `tests/integration/rrhh-resumen-planilla-asistencia.test.js` | Integración | US1, US3, US4, US7, US8, US10 (pantallas) | 8 |
| `tests/integration/rrhh-seguridad-jefatura.test.js` | Integración | US6 | 5 |
| `tests/integration/rrhh-trabajador-liquidaciones.test.js` | Integración | US5 | 1 |
| `tests/integration/rrhh-trabajadores-busqueda.test.js` | Integración | US1 | 5 |
| `tests/integration/rrhh-vacaciones-cargas-reportes.test.js` | Integración | US1, US3, US4, US7, US8, US10 (pantallas) | 8 |
| `tests/integration/rrhh-ver-liquidacion.test.js` | Integración | US5 | 2 |
| `tests/integration/workspace-shell.test.js` | Integración | Transversal (infraestructura, configuración, interfaz común) | 5 |
| `tests/unit/module-config.test.js` | Unitaria | Transversal (infraestructura, configuración, interfaz común) | 22 |
| `tests/unit/rrhh-auditoria.test.js` | Unitaria | US6 | 6 |
| `tests/unit/rrhh-calculo-parametros.test.js` | Unitaria | US12 | 10 |
| `tests/unit/rrhh-calculo-referencia.test.js` | Unitaria | US4 | 4 |
| `tests/unit/rrhh-calculo.test.js` | Unitaria | US4 | 9 |
| `tests/unit/rrhh-cargas-familiares.test.js` | Unitaria | US8 | 13 |
| `tests/unit/rrhh-contratos.test.js` | Unitaria | US2 | 11 |
| `tests/unit/rrhh-grafico-reporte.test.js` | Unitaria | US10 | 1 |
| `tests/unit/rrhh-liquidacion-estados.test.js` | Unitaria | US4 | 8 |
| `tests/unit/rrhh-liquidacion.test.js` | Unitaria | US4 | 11 |
| `tests/unit/rrhh-novedades-aprobacion.test.js` | Unitaria | US3 | 9 |
| `tests/unit/rrhh-novedades.test.js` | Unitaria | US3 | 11 |
| `tests/unit/rrhh-pagination.test.js` | Unitaria | Transversal (infraestructura, configuración, interfaz común) | 6 |
| `tests/unit/rrhh-password.test.js` | Unitaria | US6 | 2 |
| `tests/unit/rrhh-periodos.test.js` | Unitaria | US4 | 11 |
| `tests/unit/rrhh-reportes.test.js` | Unitaria | US10 | 7 |
| `tests/unit/rrhh-rut.test.js` | Unitaria | US1 | 6 |
| `tests/unit/rrhh-seed.test.js` | Unitaria | Transversal (infraestructura, configuración, interfaz común) | 8 |
| `tests/unit/rrhh-seguridad.test.js` | Unitaria | US6 | 15 |
| `tests/unit/rrhh-trabajadores.test.js` | Unitaria | US1 | 13 |
| `tests/unit/rrhh-vacaciones.test.js` | Unitaria | US7 | 16 |
| `tests/unit/storage.test.js` | Unitaria | Transversal (infraestructura, configuración, interfaz común) | 34 |
| `tests/unit/utils-format.test.js` | Unitaria | Transversal (infraestructura, configuración, interfaz común) | 3 |
| **Total** | | | **402** |

## Casos por archivo

Cada viñeta es un caso que debe existir con esa intención (el título puede variar levemente). Los grupos en negrita corresponden a bloques `describe`.

### `tests/integration/login-flow.test.js`

Historia: US6 · 10 caso(s).

- **Login flow (demo)**
  - muestra credenciales demo en pantalla
  - muestra error con credenciales inválidas
  - inicia sesión como administrador y muestra workspace RRHH
  - inicia sesión como analista y muestra workspace RRHH
  - inicia sesión como jefatura y muestra selección de representado
  - inicia sesión como trabajador y muestra selección de representado
  - envía el formulario de acceso una sola vez al pulsar Entrar
  - muestra el botón de datos de prueba solo para Administrador
  - restaura datos con feedback claro y conserva la pestaña activa
  - muestra el aviso de rol al pulsar Ver sin permiso y lo limpia al cerrar sesión

### `tests/integration/rrhh-asistencia-pestanas.test.js`

Historia: US3 · 3 caso(s).

- **Rótulo Asistencia y pestañas del Trabajador**
  - usa Asistencia como rótulo de la pestaña superior
  - vincula pestañas y paneles con aria-controls y aria-labelledby
  - muestra solo Resumen y Liquidaciones al Trabajador

### `tests/integration/rrhh-auditoria.test.js`

Historia: US6 · 8 caso(s).

- **US6 - automatic audit of sensitive consultations and changes**
  - audits every creation and state change with actor, role, date and record
  - audits sensitive reads of salaries, bank accounts and union dues
  - audits denied attempts without storing sensitive values
  - rejects editing or deleting audit records
  - renders the audit log for Auditoria and filters by table
  - denies the audit view to a role without permission
  - pagina la bitácora en 25 registros y usa la grilla de 6 columnas
  - muestra la fecha y hora de auditoría en hora local

### `tests/integration/rrhh-calculo-periodo.test.js`

Historia: US4 · 9 caso(s).

- **US15 - payroll calculation for a period**
  - calculates one liquidation per worker with an active contract
  - uses only approved novedades and ignores pending/rejected ones
  - blocks the calculation while pending novedades exist
  - replaces the previous calculation instead of duplicating it
  - marks the period as calculated
  - denies calculation to roles without permission
  - excludes workers whose contract does not overlap the period
  - includes a terminated contract that covered part of the period
  - rejects a calculation when a worker RUT is invalid

### `tests/integration/rrhh-cierre-periodo.test.js`

Historia: US4 · 6 caso(s).

- **US15 - period closure, frozen values and read-only history**
  - freezes UF, UTM, IMM and the complete legal parameter snapshot
  - blocks recalculation and state changes after closing
  - keeps existing liquidations unchanged after closing and adding parameters
  - does not allow a closed period to be reopened or recalculated
  - rejects closing a period that is already closed
  - rejects an invalid period record before saving

### `tests/integration/rrhh-fichas-cargas-fechas.test.js`

Historia: US1, US3, US4, US7, US8, US10 (pantallas) · 11 caso(s).

- **Trabajadores - columna de cargas familiares**
  - muestra cuántas cargas vigentes tiene cada trabajador
  - la jefatura no ve la columna de cargas
- **Trabajadores - registrar cargas junto con la ficha**
  - crea el trabajador y sus cargas en una sola acción
  - no guarda nada si una carga es inválida
- **Fechas sin sentido**
  - no permite abrir un período futuro ni lo ofrece en la pantalla
  - rechaza ingreso, desvinculación y nacimiento en el futuro
  - no registra asistencia que aún no ocurrió (salvo la licencia que sigue corriendo)
  - acota vacaciones y feriados a un horizonte razonable
- **Licencia médica que continúa en meses futuros**
  - crea automáticamente el período del mes siguiente y registra ambas partes
  - no crea períodos si la licencia no es válida
  - abrir a mano un período futuro sigue prohibido

### `tests/integration/rrhh-liquidacion-ciclo.test.js`

Historia: US4 · 11 caso(s).

- **US15 - liquidation approval, payment, annulment and traceability**
  - approves and pays a calculated liquidation with actor and timestamps
  - rejects invalid transitions
  - annuls a calculated liquidation with a mandatory motive
  - records user, role and action for every lifecycle change and sensitive read
  - drives the same lifecycle from the liquidation view
- **UI de cálculo de planilla**
  - mantiene resultados y feedback en Planilla y no navega automáticamente tras calcular
  - navega a Liquidaciones solo al pulsar el botón explícito con el período elegido
  - entrega pendingPayload como initialPeriodo al renderer de Liquidaciones
  - usa grilla de 5 columnas y paginador en Planilla
  - pagina Liquidaciones a 25 y conserva el foco al paginar y filtrar
  - mantiene el detalle como hermano de la fila activa y lo reemplaza al elegir otra (T129)

### `tests/integration/rrhh-liquidacion-edge-cases.test.js`

Historia: US4 · 7 caso(s).

- **US5 - explanation and printing edge cases**
  - shows a manual line reason instead of a formula without omitting the line
  - keeps a line that has no legal parameter and displays a clear warning
  - warns when the frozen parameter was not in force for the period
  - does not offer printing for drafts or annulled liquidations
  - uses frozen values for a closed paid period even if current parameters change
  - warns when issuer data is missing but still renders the receipt
  - restores the view and selection after cancelling the print dialog

### `tests/integration/rrhh-liquidacion-print.test.js`

Historia: US5 · 9 caso(s).

- **US5 - clean printing and PDF**
  - offers a print action for a calculated liquidation
  - restores the screen state after printing or cancelling the dialog
  - mueve el detalle de Ver liquidación a la hoja de impresión y lo devuelve después
  - uses matchMedia as a fallback when print events are unavailable
  - hides the print action for a draft and keeps it for a paid liquidation
  - includes company, worker, period, detail, totals, net pay and issue date in the printable content
  - no repite el cargo cuando un dato guardado lo trae también como departamento
  - does not render editable or navigation controls inside the printable view
  - declares print rules that isolate the comprobante and keep selected explanations

### `tests/integration/rrhh-novedades-aprobacion.test.js`

Historia: US3 · 5 caso(s).

- **US14 - individual approval and rejection**
  - lets Jefatura approve a novedad and updates the visible state and eligibility
  - requires a motive to reject and only pending novedades block eligibility
  - does not expose approval actions to an analyst
  - exposes only approved novedades to later processing
  - does not allow correcting a rejected novedad in place

### `tests/integration/rrhh-novedades-cascade.test.js`

Historia: US3 · 4 caso(s).

- **US14 - worker link and historical preservation**
  - requires the novedad to reference an existing worker entity
  - preserves the worker, documents, novedades and contracts after desvinculación
  - blocks desvinculación while the worker has pending novedades
  - leaves direct reports without a jefatura

### `tests/integration/rrhh-novedades-edge-cases.test.js`

Historia: US3 · 10 caso(s).

- **US14 - novedades edge cases**
  - blocks registration in a closed period
  - blocks approval, rejection and annulment in a closed period
  - rejects approval when the actor role is not Jefatura
  - requires a rejection motive and keeps rejected records immutable
  - detects duplicate novedades for the same worker, period and range
  - rejects dates outside the period and incoherent ranges
  - rejects references to a worker entity that does not exist
  - accepts an absence without clinical justification
  - keeps the stored record unchanged when a correction fails validation
  - keeps annulled novedades instead of deleting them

### `tests/integration/rrhh-novedades-registro.test.js`

Historia: US3 · 7 caso(s).

- **US14 - novedad registration form**
  - renders the registration fields and a privacy notice without clinical fields
  - registers an hours-extra novedad in pending state
  - shows inline validation errors and persists nothing on invalid input
  - rejects dates outside the selected period
  - stores only type and days for medical leave and discards clinical text
  - paginates the novedades list at 25 rows and resets to page 1 on period change
  - shows a field error when the rejection reason is empty

### `tests/integration/rrhh-panel-lateral-us1.test.js`

Historia: US1 · 17 caso(s).

- **Panel lateral de formularios de alta (FR-116)**
  - deja el listado a todo el ancho y el botón arriba a la derecha
  - abre el formulario de trabajador solo al pulsar Registrar trabajador
  - abre el formulario de contrato desde el botón superior derecho
  - abre el formulario de catálogo desde el botón superior derecho
  - mantiene el mensaje de éxito visible tras registrar trabajador
  - mantiene el mensaje de éxito visible tras registrar contrato
  - confina el foco dentro del drawer modal
  - solo pide descartar cambios cuando hubo una edición real
  - expone los drawers como diálogos modales etiquetados
  - envuelve Shift+Tab desde el primer focusable al último
  - cierra con Escape y devuelve el foco al botón que abrió el drawer
  - deja el drawer sin cambios pendientes tras guardar
  - muestra paginación accesible en catálogos y reinicia la página al filtrar
  - muestra paginación accesible en contratos y reinicia la página al filtrar
  - asocia errores por campo del trabajador con aria-invalid y aria-describedby
  - asocia errores por campo del catálogo con aria-invalid y aria-describedby
  - asocia errores por campo del contrato con aria-invalid y aria-describedby

### `tests/integration/rrhh-panel-principal.test.js`

Historia: Transversal (infraestructura, configuración, interfaz común) · 3 caso(s).

- **Avisos del panel principal por rol (FR-114)**
  - la jefatura no ve alertas de contratos
  - el Trabajador ve su resumen sin sueldo base
  - administrador/a y analista ven las alertas generales

### `tests/integration/rrhh-parametros-vigencia.test.js`

Historia: US12 · 5 caso(s).

- **US15 - versioned legal parameters by validity date**
  - resolves each parameter version against the requested date
  - applies a validity change only to later periods
  - keeps the stored snapshot of an earlier period untouched
  - does not leak later parameter versions into earlier periods
  - rejects incomplete parameter versions

### `tests/integration/rrhh-periodos.test.js`

Historia: US4 · 4 caso(s).

- **US14 - period management view**
  - lets Jefatura open a period and then close it
  - shows a closed period as read-only for an analyst
  - blocks operations once the period is closed
  - reports invalid period input without creating a record

### `tests/integration/rrhh-rendimiento.test.js`

Historia: Transversal (infraestructura, configuración, interfaz común) · 2 caso(s).

- **US15 - performance and employer-cost aggregation**
  - calculates 200 workers in less than one second
  - aggregates employer cost by cost center without exposing salaries

### `tests/integration/rrhh-representado-layout.test.js`

Historia: US6 · 1 caso(s).

- **Selección de Trabajador representada extendida al centro (US6/FR-110)**
  - la pantalla de representado usa un formulario ancho y centrado sin tope estrecho

### `tests/integration/rrhh-resumen-planilla-asistencia.test.js`

Historia: US1, US3, US4, US7, US8, US10 (pantallas) · 8 caso(s).

- **Resumen - indicadores y gráficos**
  - calcula los indicadores generales y el costo por período
  - muestra KPI, gráficos con tooltip y vista de tabla al administrador
  - la jefatura ve solo indicadores de su equipo y sin montos
- **Planilla y liquidaciones en una sola hoja**
  - muestra el cálculo y las liquidaciones en la misma pestaña
  - el trabajador solo ve la sección de liquidaciones
- **Asistencia - registro consultable**
  - consulta todo el historial con filtros y totales
  - limita la jefatura a su equipo y niega el acceso al trabajador
  - exporta CSV compatible con Excel y lo registra en la bitácora

### `tests/integration/rrhh-seguridad-jefatura.test.js`

Historia: US6 · 5 caso(s).

- **US6 - Jefatura scope and sensitive-data restrictions**
  - shows only the novedades of the Jefatura team
  - does not let Jefatura access liquidations or salary data
  - enforces the same restrictions at the data layer
  - does not expose hidden teams to Jefatura through the period selector
  - keeps the Jefatura role unable to calculate or approve liquidations

### `tests/integration/rrhh-trabajador-liquidaciones.test.js`

Historia: US5 · 1 caso(s).

- **Liquidaciones del Trabajador (US5/US6)**
  - muestra las liquidaciones del período cerrado del representado

### `tests/integration/rrhh-trabajadores-busqueda.test.js`

Historia: US1 · 5 caso(s).

- **Buscador de Trabajadores por criterio**
  - empieza en Nombre y reduce los resultados con cada carácter
  - cambia el control activo y limpia la consulta anterior
  - filtra al instante con el desplegable de cargos y lo reinicia al salir
  - aplica el alcance de jefatura a todos los criterios
  - paginates workers at 25 rows, preserves the search and resets on a new query

### `tests/integration/rrhh-vacaciones-cargas-reportes.test.js`

Historia: US1, US3, US4, US7, US8, US10 (pantallas) · 8 caso(s).

- **US7 - pantalla de vacaciones**
  - el trabajador ve su saldo, solicita y la jefatura aprueba desde la pantalla
  - muestra el error junto al campo cuando la solicitud supera el saldo
- **US10 - pantalla de reportes**
  - muestra el estado vacío sin períodos cerrados
  - muestra tabla y oculta grupos de menos de 5 personas
  - la jefatura solo puede elegir horas extra y ausentismo
- **Navegación por rol**
  - muestra las pestañas nuevas según el rol
- **FR-112 - resumen en la ficha del trabajador**
  - muestra saldo y cargas en el resumen del trabajador, sin apartado separado
  - la jefatura ve el resumen de vacaciones pero no el de cargas

### `tests/integration/rrhh-ver-liquidacion.test.js`

Historia: US5 · 2 caso(s).

- **Ver liquidación despliega bajo la persona seleccionada (FR-115)**
  - no muestra ningún detalle calculado antes de pulsar Ver liquidación
  - el detalle queda dentro del registro seleccionado, no al final

### `tests/integration/workspace-shell.test.js`

Historia: Transversal (infraestructura, configuración, interfaz común) · 5 caso(s).

- **RRHH-only workspace shell**
  - muestra la pantalla de login al iniciar sin sesión
  - aplica el acento configurado sin renderizar el shell completo
- **Verificación estructural T152/SC-031 de src/styles.css**
  - cubre 768 px con reglas responsive y 1920 px con el layout base
  - usa ancho completo con tope y confina el scroll a tablas y listas anchas
  - no define variables --color-* ni oculta el desbordamiento horizontal global

### `tests/unit/module-config.test.js`

Historia: Transversal (infraestructura, configuración, interfaz común) · 22 caso(s).

- **module-config**
  - falls back to built-in defaults when no configuration is provided
  - returns defaults for undefined configuration too
  - accepts a complete sales-style profile
  - reports an invalid module name instead of failing silently
  - rejects unknown custom field types
  - rejects custom field keys colliding with base fields
  - rejects select fields without options
  - rejects duplicate custom field keys per target
  - rejects lifecycle transitions referencing unknown statuses
  - keeps unspecified labels at their defaults
  - treats null lifecycle as free-form status
  - loadModuleConfig reflects the userConfig slot (null by default)
  - exposes active config and label helpers after setActiveConfig
  - supports all declared field types
- **theme**
  - provides a default accent color when no theme is configured
  - accepts a six-digit hex accent color
  - accepts a three-digit hex accent color with AA contrast
  - accepts uppercase hex digits with AA contrast
  - rejects light accent colors that fail AA contrast and keeps the default
  - rejects non-hex accent colors and keeps the default
  - rejects a non-object theme and keeps defaults
  - keeps the default accent when accentColor is omitted

### `tests/unit/rrhh-auditoria.test.js`

Historia: US6 · 6 caso(s).

- **US6 - insert-only audit log**
  - persists user, role, timestamp, action and affected record
  - never stores field values, only field names
  - keeps insertion order and supports filters
  - supports date-range queries
  - records sensitive queries as ver_sensible
  - rejects every attempt to edit or delete an entry

### `tests/unit/rrhh-calculo-parametros.test.js`

Historia: US12 · 10 caso(s).

- **US15 - legal parameter resolution by validity date**
  - selects the newest parameter valid on the requested date
  - does not return a parameter before its validity starts
  - respects vigenciaHasta and returns null for unknown codes
  - resolves values with fallbacks and percentage conversion
  - maps every code valid on a date
  - freezes parameters with source and validity metadata
- **US15 - taxable caps and income-tax brackets**
  - exposes the legal caps
  - resolves bracket boundaries without gaps
  - uses the official brackets and factors
  - returns null for an invalid taxable base

### `tests/unit/rrhh-calculo-referencia.test.js`

Historia: US4 · 4 caso(s).

- **US15 - plan 002 reference case and line rounding**
  - matches the reference liquidation to the peso
  - reconciles employer contributions line by line
  - uses half-up rounding for every line
  - calculates 200 workers in under one second

### `tests/unit/rrhh-calculo.test.js`

Historia: US4 · 9 caso(s).

- **US15 - pure payroll engine**
  - rounds every line to the peso
  - calculates proportional salary over a 30-day month
  - calculates the overtime hour value with a 50% surcharge
  - applies the legal gratification cap of 4.75 IMM / 12
  - calculates the single tax by UTM bracket
  - calculates salary, overtime, gratification, non-taxable items and contributions
  - uses only approved novedades and excludes medical/absence days
  - caps voluntary discounts at 15% of haberes
  - prints totals from the already-rounded lines

### `tests/unit/rrhh-cargas-familiares.test.js`

Historia: US8 · 13 caso(s).

- **US8 - registro de cargas**
  - registra una carga vigente con datos completos y la audita
  - exige el número y la fecha de la resolución
  - rechaza un RUT inválido y un RUT ya vigente para otro trabajador
  - permite reutilizar el RUT cuando la carga anterior terminó
  - la jefatura no ve cargas y el trabajador solo las suyas
- **US8 - asignación familiar**
  - cuenta doble la carga de invalidez
  - un hijo deja de contar al cumplir 18 años (24 si es estudiante)
  - el tope de cada tramo es inclusivo y el tramo D no paga
  - agrega la línea no imponible ni tributable al cálculo del tramo A
  - no paga asignación en el tramo D aunque haya cargas
- **US8 - avisos de edad límite**
  - avisa 30 días antes de que un hijo cumpla 18 años
- **US8/US12 - tramos de asignación como parámetro legal**
  - se guardan en la tabla de parámetros y el último tramo sigue abierto
  - impide calcular la planilla si faltan los tramos del período

### `tests/unit/rrhh-contratos.test.js`

Historia: US2 · 11 caso(s).

- **US2 - validación de contratos**
  - rejects missing worker, salary, journey, type and dates
  - requires a term date for fixed-term contracts and validates its order
  - rejects an unknown worker
- **US2 - historial y vigencia de contratos**
  - stores both entityId and entity_id and marks the contract as vigente
  - selects the contract active on a date
  - registers a salary change closing the previous contract the day before
  - returns one engine-shaped contract per worker for a date
  - supports editing and terminating a contract
- **US2 - alertas de vencimiento**
  - computes whole days to expiry using date-only values
  - alerts contracts that expire within 30 days and flags expired ones
  - does not alert terminated contracts

### `tests/unit/rrhh-grafico-reporte.test.js`

Historia: US10 · 1 caso(s).

- **Gráfico accesible de reportes (FR-111)**
  - muestra barras con la misma información que la tabla

### `tests/unit/rrhh-liquidacion-estados.test.js`

Historia: US4 · 8 caso(s).

- **US15 - liquidation lifecycle**
  - declares every lifecycle state and its allowed transitions
  - accepts valid transitions and rejects invalid ones
  - checks permissions by target state and role
  - validates a complete transition with actor and motive
  - requires a motive to annul
  - freezes every transition when the period is closed
  - throws a coded error from the assertion helper
  - only allows edits in draft/calculated states of an open period

### `tests/unit/rrhh-liquidacion.test.js`

Historia: US4 · 11 caso(s).

- **RRHH liquidation read model**
  - formats Chilean pesos, dates and percentages consistently
  - builds and validates a demo liquidation with consistent totals
  - derives the explanation for an automatic line
  - shows the registered reason for a manual line instead of a formula
  - warns without omitting a line that lacks a legal parameter
  - flags a legal parameter that was not in force for the period
  - flags a legacy line without a frozen snapshot
  - rejects malformed liquidations and manual lines without a reason
- **RRHH liquidation calculation and snapshot**
  - freezes the legal parameter values at calculation time and persists them
  - returns a saved liquidation by id and a demo when the store is empty
  - classifies parameter validity against the period end

### `tests/unit/rrhh-novedades-aprobacion.test.js`

Historia: US3 · 9 caso(s).

- **HU14 - novedad approval state machine**
  - defines the pending/approved/rejected/annulled transitions
  - grants registration/editing to Analista and approval to Jefatura/Admin
  - rejects approval by a role without permission
  - requires a reason to reject
  - applies approval, rejection and annulment recording the actor
  - does not allow a user to approve or reject a novedad they registered
  - keeps the administrator out of novedades covered by a direct jefatura
  - blocks every action when the period is closed
  - rejects invalid transitions and actions

### `tests/unit/rrhh-novedades.test.js`

Historia: US3 · 11 caso(s).

- **HU14 - novedad model validation**
  - accepts one valid record per supported type
  - requires the worker reference, a valid period and a known type
  - requires a positive quantity and integer days
  - requires coherent dates inside the period
  - limits overtime to two hours per day
  - validates that the worker exists as a base Entity
  - blocks medical leave with diagnosis fields or clinical text
  - keeps only type and days for a medical leave when sanitizing
  - detects prohibited clinical fields and text
  - summarizes approved quantities by type
  - normalizes the record through crearNovedad

### `tests/unit/rrhh-pagination.test.js`

Historia: Transversal (infraestructura, configuración, interfaz común) · 6 caso(s).

- **Paginación de 25 filas (FR-108)**
  - divide las filas en páginas de 25
  - muestra controles anterior/siguiente y conserva el total
  - conserva el foco y los textos accesibles al paginar
  - deshabilita Anterior en la primera página y Siguiente en la última
  - maneja totales límite y reinicia la página con reset()
  - acota paginateRows ante páginas fuera de rango

### `tests/unit/rrhh-password.test.js`

Historia: US6 · 2 caso(s).

- **Control de visibilidad de contraseña (FR-113)**
  - muestra y oculta sin alterar el valor y actualiza la etiqueta accesible
  - conserva foco y cursor al alternar y al forzar ocultamiento

### `tests/unit/rrhh-periodos.test.js`

Historia: US4 · 11 caso(s).

- **US14 - period model**
  - builds and parses YYYY-MM identifiers
  - derives the label and the full month range
  - creates a normalized open period
  - validates required fields and closed-period ownership
  - only allows valid lifecycle transitions
  - reports open/closed state and date containment
- **US14 - period service, roles and read-only closure**
  - opens periods and treats missing periods as editable
  - only allows Jefatura or Administrador to manage periods
  - marks a period as calculated without closing it
  - closes a period, records the actor and freezes legal values
  - keeps a closed period strictly read-only

### `tests/unit/rrhh-reportes.test.js`

Historia: US10 · 7 caso(s).

- **US10 - estadísticas**
  - calcula mediana, variación y brecha
- **US10 - reportes**
  - muestra un estado vacío cuando no hay períodos cerrados
  - calcula la brecha entre Femenino y Masculino y cuenta aparte al resto
  - oculta la brecha de un cargo con menos de 5 personas en un grupo
  - cuenta dotación, altas y bajas y oculta grupos pequeños
  - aplica los permisos por rol
  - oculta las cifras del equipo pequeño de una jefatura

### `tests/unit/rrhh-rut.test.js`

Historia: US1 · 6 caso(s).

- **US15 - Chilean RUT validation**
  - normalizes dots, hyphens and whitespace
  - computes the module-11 check digit
  - splits and formats a RUT
  - accepts valid RUTs with and without formatting
  - rejects invalid check digits, formats and empty values
  - throws a coded error from the assertion helper

### `tests/unit/rrhh-seed.test.js`

Historia: Transversal (infraestructura, configuración, interfaz común) · 8 caso(s).

- **Datos de prueba RRHH**
  - carga 12 trabajadores con códigos y RUT únicos
  - asigna dos equipos de 3 y 4 trabajadores mediante jefeId
  - incluye un desvinculado y una alerta de contrato próxima a vencer
  - muestra el resumen del Trabajador como tabla con etiquetas destacadas
  - deja liquidaciones en borrador, aprobada y pagada
  - no repite el cargo como departamento en la liquidación generada
  - incluye liquidaciones pagadas en un período cerrado
  - parchea instalaciones previas que no tenían el período cerrado

### `tests/unit/rrhh-seguridad.test.js`

Historia: US6 · 15 caso(s).

- **US14/US6 - role matrix and permission guards**
  - allows the analyst to register and edit but never approve or close
  - reserves approval, rejection and period closure for Jefatura
  - gives the administrator every sensitive permission
  - supports legacy role names used by the liquidation view
  - denies unknown or missing roles by default
  - scopes liquidations to the worker role and its own record
  - hides sensitive line concepts according to the role
- **US14 - simulated session persistence**
  - stores the role and exposes a viewer context
  - falls back to the default session when storage is corrupted
  - preserves an unknown stored role so access is denied instead of granted
- **US6 - sensitive data guards and audit trail**
  - throws and audits a denied sensitive read
  - allows authorised access without an audit denial
  - registers consultations with user, role, action and timestamp
  - rejects editing and deleting audit entries
  - filters unauthorised lines and masks confidential amounts and bank data

### `tests/unit/rrhh-trabajadores.test.js`

Historia: US1 · 13 caso(s).

- **US1 - catálogos base**
  - rejects unknown catalog types and missing code or name
  - keeps codes unique per type but allows the same code across types
  - creates, lists and logically deactivates catalogs
  - denies catalog management to roles without the permission
- **US1 - fichas de trabajadores**
  - validates required fields, RUT, email and catalog references
  - stores the RUT as the entity taxId and joins catalog labels
  - filters names by prefix from the first character without crossing fields
  - filters RUT and code by prefix from the first character
  - filters cargo by catalog id with an empty option meaning no filter
  - keeps the jefatura scope for every search criterion
  - updates base data and the RRHH profile
  - marks a worker as desvinculado without deleting history
  - denies worker management to roles without the permission

### `tests/unit/rrhh-vacaciones.test.js`

Historia: US7 · 16 caso(s).

- **US7 - días hábiles y devengo**
  - cuenta lunes a viernes y excluye feriados
  - devenga 1,25 días por mes completo (8 meses = 10 días)
  - limita el saldo a 30 días y genera alerta
- **US7 - solicitudes**
  - registra una solicitud pendiente con sus días hábiles
  - rechaza una solicitud que supera el saldo e informa el máximo
  - solo permite días completos de un saldo con decimales
  - acepta una solicitud futura usando el saldo proyectado
  - rechaza una solicitud que se superpone con una licencia médica
  - impide que un trabajador solicite para otra persona
- **US7 - aprobación, rechazo y anulación**
  - la jefatura directa aprueba y los días se descuentan del saldo
  - exige motivo para rechazar
  - la jefatura no aprueba lo que ella registró; el administrador sí
  - anula una aprobada antes de su inicio y devuelve los días; después no
  - recalcula una aprobada cuando se agrega un feriado en su rango
  - solo el administrador mantiene el calendario y no repite fechas
  - limita el listado al alcance de cada rol

### `tests/unit/storage.test.js`

Historia: Transversal (infraestructura, configuración, interfaz común) · 34 caso(s).

- **entity storage**
  - validates entity name and code
  - adds and loads entities
  - generates a unique entity_id for each entity
  - updates an entity
  - deletes an entity
  - persists ERP identity and contact fields
  - rejects a malformed email address
  - validates the credit limit as a non-negative number
  - accepts a valid target date
  - rejects an invalid target date
  - allows an empty target date
  - persists target date on create and update
  - searches by target date
  - searches by tax id and email
  - validates required custom fields declared in configuration
  - rejects non-numeric values for number custom fields
  - persists custom field values alongside base fields without schema changes
  - includes custom field values in search results
  - ignores undeclared custom keys when persisting
- **document storage**
  - validates a document against base rules
  - requires a positive integer folio
  - validates subtotal, discount, tax and their relationship
  - adds and loads documents linked by entity_id
  - updates a document
  - deletes a document
  - deletes documents for an entity
  - cascades document deletion when an entity is deleted
  - persists declared document custom fields
- **document status lifecycle**
  - keeps status free-form when no lifecycle is configured
  - rejects unknown statuses on creation when a lifecycle is configured
  - allows any configured status on creation
  - enforces permitted transitions on update regardless of how a change is submitted
  - allows keeping the same status on update
- **clearAll**
  - empties both stores

### `tests/unit/utils-format.test.js`

Historia: Transversal (infraestructura, configuración, interfaz común) · 3 caso(s).

- **shared formatting helpers**
  - formats amounts as Chilean pesos
  - formats ISO dates for the Chilean UI
  - formats percentages and factors with a decimal comma
