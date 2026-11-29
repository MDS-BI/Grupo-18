---

description: "Task list for RR.HH. y Planilla feature implementation"
---

# Tasks: Módulo de Recursos Humanos y Planilla

**Input**: Design documents from `/specs/001-rrhh-planilla/`

**Prerequisites**: `plan.md`, `spec.md`, `data-model.md`, `contracts/`, `quickstart.md`, `.specify/memory/constitution.md`. `research.md` es referencia histórica no normativa; ante discrepancias prevalecen `spec.md`, `tasks.md` y el código vigente.

**Tests**: Incluidas porque `spec.md` define una Prueba Independiente por historia y la constitución exige verificación automatizada. La suite completa (49 archivos, 407 pruebas) se ejecuta con `npm run test:run`.
**Estado de la lista (2026-11-29)**: esta es la **versión de referencia** ya implementada en la página. `[X]` significa que la tarea está implementada en el código actual o que está **explícitamente fuera de alcance** y debe omitirse en una reimplementación desde `specs/`. Las tareas fuera de alcance se identifican con `Fuera de alcance` o `No aplica` y sus rutas no deben crearse. Las evidencias se verificaron contra el repositorio.

**Organization**: Tareas agrupadas por historia de usuario, en orden de prioridad P1 → P2. US9 y US11 se conservan como fases documentales cerradas (`Fuera de alcance`) para no reimplementarlas.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Puede ejecutarse en paralelo (archivos distintos, sin dependencias incompletas)
- **[Story]**: Historia de usuario US1–US8, US10 y US12; US9 y US11 aparecen solo como fuera de alcance.
- Incluir rutas de archivo exactas en cada descripción

## Path Conventions

- Proyecto único: `src/`, `tests/` en la raíz del repositorio
- Persistencia local: claves `erp_base_module:*` y `erp_rrhh:*`
- Extensiones RR.HH.: `src/rrhh/`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Confirmar toolchain Vite/Vitest, configuración del módulo de RR.HH. y arranque de la aplicación.

- [X] T001 Verificar y actualizar dependencias Vite, Vitest y jsdom en `package.json` y `package-lock.json`
- [X] T002 [P] Configurar scripts `dev`, `build`, `test:run`, `lint` y `format:check` en `package.json` usando `eslint.config.js` y `.prettierrc.json`
- [X] T003 [P] Preparar el entorno jsdom y la limpieza de `localStorage` en `tests/setup/setup.js`
- [X] T004 [P] Declarar la configuración RR.HH. (nombre del módulo, etiquetas de Trabajador, Contrato, Novedad y Liquidación, y datos de la empresa emisora) en `src/module-config.js`
- [X] T005 Implementar el arranque de la aplicación y los estilos globales en `src/main.js` y `src/styles.css`
  - Verificación: al abrir la página, main.js invoca la función de inicio y aparece la pantalla de ingreso; una página en blanco indica que el arranque no se ejecuta
  - Verificación: la pantalla de ingreso coincide con FR-051a y FR-113b (un solo ojo de ícono)
- [X] T006 Verificar el documento de entrada y el montaje del workspace en `index.html`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Núcleo compartido que BLOCKS todas las historias de usuario.

**⚠️ CRITICAL**: No iniciar ninguna historia hasta completar esta fase.

- [X] T007 Implementar la capa de almacenamiento compartida que usan las colecciones de RR.HH. (carga, guardado, IDs y marcas de tiempo) en `src/storage.js`
- [X] T008 [P] **Fuera de alcance**: no se implementa `src/utils/sanitize.js`. Los textos libres se insertan con `textContent` en los componentes (`src/rrhh/components/dom.js`), por lo que no se interpretan como HTML. No crear ese archivo en una reimplementación.
- [X] T009 Implementar el núcleo de auditoría de solo inserción con retención y aborto de operación si falla la escritura en `src/rrhh/seguridad/auditoria.js`
- [X] T010 [P] Definir los roles simulados y su catálogo de permisos en `src/rrhh/seguridad/roles.js`
- [X] T011 Implementar autenticación demo (login rol+clave), sesión autenticada y cierre de sesión en `src/rrhh/seguridad/auth.js` y `src/rrhh/seguridad/session.js` (sin cambio de rol en caliente)
- [X] T011b Implementar selección de Trabajador representado tras login para rol Jefatura y Trabajador. **Evidencia**: el selector está integrado en `src/app.js` y `src/rrhh/views/workspace.js` con el id `representado` en `index.html`; no existe `src/rrhh/components/representado-selector.js` como archivo separado.
- [X] T012 Implementar guardas de visibilidad por rol (ocultamiento UI) y denegación en accesos directos en `src/rrhh/seguridad/acceso-datos.js`
- [X] T013 Implementar las colecciones RR.HH. con prefijo `erp_rrhh:*` en `src/rrhh/storage-rrhh.js`
- [X] T014 [P] Implementar el esquema, los tipos y la validación de parámetros legales en `src/rrhh/calculo/parametros.js`
- [X] T015 **Fuera de alcance**: no existe `src/rrhh/calculo/parametros-mes.js` ni formulario de carga/bloqueo manual. Los parámetros se resuelven por fecha desde `src/rrhh/calculo/parametros.js` y `src/rrhh/utils/parametros-service.js` (ver T062). No crear ese archivo.
- [X] T016 [P] Cargar datos semilla de catálogos, conceptos, parámetros y casos de referencia en `src/rrhh/data/seed.js`
- [X] T017 **Fuera de alcance**: no se implementa `src/backup.js`, exportación ni importación JSON (FR-060 retirado). No crear ese archivo ni botones de respaldo.
- [X] T018 Implementar el marco de workspace RR.HH.-only sin barra lateral (pestañas superiores), router y pestaña **Resumen** en `src/rrhh/views/workspace.js`, `src/rrhh/views/rrhh-router.js` y `src/rrhh/views/resumen-view.js`
- [X] T019 Validar el flujo de inicio rápido de RR.HH. (login demo, representado, ficha, contrato, novedad) en `tests/integration/rrhh-quickstart.test.js`

**Checkpoint**: Foundation ready — user story implementation can now begin.

---

## Phase 3: User Story 1 — Fichas y Catálogos (Priority: P1) MVP

**Goal**: Registrar, buscar, actualizar y desactivar Trabajadores y mantener catálogos base sin duplicados.

**Independent Test**: Con catálogos semilla, crear un trabajador, buscarlo por nombre/código/RUT, editarlo, desactivarlo y verificar que conserva historia; crear/editar/desactivar un catálogo.

### Tests for User Story 1

- [X] T020 [P] [US1] Crear pruebas unitarias de RUT, unicidad normalizada y desactivación en `tests/unit/rrhh-trabajadores.test.js`
- [X] T021 [P] [US1] Crear prueba de integración del flujo completo de fichas y catálogos en `tests/integration/rrhh-trabajadores-flow.test.js`

### Implementation for User Story 1

- [X] T022 [P] [US1] Implementar validación de RUT módulo 11 y normalización en `src/rrhh/calculo/rut.js`
- [X] T023 [US1] Implementar servicios de ficha, jefatura y baja lógica en `src/rrhh/utils/trabajadores-service.js`
- [X] T024 [US1] Implementar servicios de cargos, departamentos y centros de costo en `src/rrhh/utils/catalogos-service.js`
- [X] T025 [P] [US1] Construir formulario de Trabajador con validaciones y selector de jefatura en `src/rrhh/components/trabajador-form.js`
- [X] T026 [US1] Construir vistas de fichas y catálogos en `src/rrhh/views/trabajadores-view.js` y `src/rrhh/views/catalogos-view.js`
- [X] T027 **No aplica en el modo RR.HH.-only**: la navegación Panel/Entidades/Documentos/Buscar de `src/components/shell.js` pertenece al ERP base y no forma parte del workspace de RR.HH. (`src/rrhh/views/workspace.js`). La búsqueda se resuelve dentro de cada pestaña. No ejecutar FR-012–FR-015, FR-019 ni FR-037 en esta reimplementación.
- [X] T028 [US1] Registrar creación, actualización y desactivación en bitácora desde `src/rrhh/utils/alertas-service.js` y `src/rrhh/seguridad/auditoria.js`

**Checkpoint**: US1 fully functional and independently testable.

---

## Phase 4: User Story 2 — Contratos y Alertas (Priority: P1)

**Goal**: Registrar contratos, cambios de condiciones, renovaciones y alertas de vencimiento sin solapes.

**Independent Test**: Con fichas semilla, registrar un contrato a plazo fijo, ver historial y alerta "por vencer"/"vencido" sin recorrer novedades ni liquidaciones.

### Tests for User Story 2

- [X] T029 [P] [US2] Crear pruebas unitarias de vigencias, estados y no superposición en `tests/unit/rrhh-contratos.test.js`
- [X] T030 [P] [US2] Crear prueba de integración de registro, renovación, término y alertas en `tests/integration/rrhh-contratos-flow.test.js`

### Implementation for User Story 2

- [X] T031 [US2] Implementar servicios de contratos, cambios y renovaciones en `src/rrhh/utils/contratos-service.js`
- [X] T032 [US2] Implementar alertas de próximo vencimiento y vencido en `src/rrhh/utils/alertas-service.js`
- [X] T033 [P] [US2] Construir formulario de contrato en `src/rrhh/components/contrato-form.js`
- [X] T034 [US2] Construir vista de historial de contratos en `src/rrhh/views/contratos-view.js`
- [X] T035 [US2] Aplicar transiciones, término automático por baja y auditoría en `src/rrhh/utils/contratos-service.js` y `src/rrhh/seguridad/auditoria.js`

**Checkpoint**: US1 and US2 independently functional.

---

## Phase 5: User Story 3 — Asistencia (Novedades) y Aprobación (Priority: P1)

**Goal**: Registrar horas extra, licencias y ausencias; aprobar o rechazar con segregación de funciones.

**Nota**: la pestaña superior se llama **Asistencia**; los registros del dominio siguen llamándose "novedades".

**Independent Test**: Con trabajadores y contratos semilla, registrar novedades, aprobar/rechazar y verificar bloqueo por pendientes y por período cerrado.

### Tests for User Story 3

- [X] T036 [P] [US3] Crear pruebas unitarias de estados, split mensual y aprobación en `tests/unit/rrhh-novedades.test.js` y `tests/unit/rrhh-novedades-aprobacion.test.js`
- [X] T037 [P] [US3] Crear prueba de integración de registro sin diagnóstico y superposiciones en `tests/integration/rrhh-novedades-registro.test.js`
- [X] T038 [P] [US3] Crear prueba de integración de aprobación, rechazo y cascada de baja en `tests/integration/rrhh-novedades-aprobacion.test.js` y `tests/integration/rrhh-novedades-cascade.test.js`

### Implementation for User Story 3

- [X] T039 [US3] Implementar privacidad de licencias y split atómico por mes en `src/rrhh/utils/novedades-privacidad.js` y `src/rrhh/utils/novedades-data.js`
- [X] T040 [US3] Implementar aprobación/rechazo segregada y justificación de horas extra en `src/rrhh/utils/novedades-aprobacion.js`
- [X] T041 [US3] Implementar servicio de novedades y bloqueo por período cerrado en `src/rrhh/utils/novedades-service.js`
- [X] T042 [P] [US3] Construir formulario y listado de novedades en `src/rrhh/components/novedad-form.js` y `src/rrhh/components/novedad-list.js`
- [X] T043 [US3] Construir vista de novedades y auditoría en `src/rrhh/views/novedades.js` y `src/rrhh/seguridad/auditoria.js`

**Checkpoint**: US1–US3 independently functional.

---

## Phase 6: User Story 4 — Cálculo y Ciclo de Liquidaciones (Priority: P1)

**Goal**: Calcular masivamente un período, generar liquidaciones explicables y cerrar congelando parámetros.

**Independent Test**: Ejecutar cálculo sobre datos semilla, comparar con caso de referencia cuadrado al peso, cerrar período y verificar bloqueo de cambios.

### Tests for User Story 4

- [X] T044 [P] [US4] Crear pruebas unitarias del motor y caso de referencia en `tests/unit/rrhh-calculo.test.js` y `tests/unit/rrhh-calculo-referencia.test.js`
- [X] T045 [P] [US4] Crear pruebas unitarias de períodos y estados en `tests/unit/rrhh-periodos.test.js`
- [X] T046 [P] [US4] Crear prueba de integración de cálculo masivo en `tests/integration/rrhh-calculo-periodo.test.js`
- [X] T047 [P] [US4] Crear prueba de integración de cierre y congelamiento en `tests/integration/rrhh-cierre-periodo.test.js`

### Implementation for User Story 4

- [X] T048 [US4] Implementar servicios de períodos, duplicados, estados y congelamiento de parámetros al cerrar en `src/rrhh/utils/periodos-service.js`. **Evidencia**: `cerrarPeriodo` no pide ni guarda `fechaPago` y `congelarParametrosDeFecha` guarda el snapshot (FR-082 revisado).
- [X] T049 [US4] Implementar motor de cálculo proporcional, cotizaciones, impuesto y redondeo en `src/rrhh/calculo/motor.js`
- [X] T050 [US4] Implementar ciclo de vida y recálculo de liquidaciones en `src/rrhh/utils/liquidacion-service.js` y `src/rrhh/utils/liquidacion-estados.js`. **Evidencia**: estados `borrador`, `calculada`, `aprobada`, `pagada`, `anulada` con transiciones declaradas; no existe lógica de desactualizada (FR-081 retirado).
- [X] T051 [US4] Construir vistas de períodos, planilla y resumen en `src/rrhh/views/periodos.js`, `src/rrhh/views/planilla.js` y `src/rrhh/components/calculo-resumen.js`. **Evidencia**: no hay campo `fechaPago` en ninguna vista; la liquidación se despliega bajo la fila seleccionada (FR-082 y FR-115 revisados).

**Checkpoint**: US1–US4 independently functional.

---

## Phase 7: User Story 6 — Seguridad, Roles y Gobierno (Priority: P1)

**Goal**: Restringir datos sensibles por rol simulado y auditar consultas, cambios y denegaciones.

**Independent Test**: Simular cada rol, verificar visibilidad y denegaciones (incluidos enlaces directos) y comprobar entradas en bitácora.

### Tests for User Story 6

- [X] T052 [P] [US6] Crear pruebas unitarias de seguridad y auditoría en `tests/unit/rrhh-seguridad.test.js` y `tests/unit/rrhh-auditoria.test.js`
- [X] T053 [P] [US6] Crear prueba de integración de matriz de roles en `tests/integration/rrhh-seguridad-jefatura.test.js`
- [X] T054 [P] [US6] Crear prueba de integración de accesos denegados y auditoría en `tests/integration/rrhh-auditoria.test.js`

### Implementation for User Story 6

- [X] T055 [US6] Refinar catálogo de roles y permisos efectivos en `src/rrhh/seguridad/roles.js`
- [X] T056 [US6] Construir selector de rol y representado en `src/rrhh/components/rol-switcher.js`
- [X] T057 [US6] Aplicar visibilidad transversal y denegación sin filtrar contenido en `src/rrhh/seguridad/acceso-datos.js`
- [X] T058 [US6] Construir vista de consulta de bitácora en `src/rrhh/views/auditoria.js`
- [X] T059 [US6] **Fuera de alcance**: no hay exportación/importación de respaldo ni `src/backup.js`. La exportación CSV de asistencia se registra en bitácora desde `src/rrhh/utils/asistencia-registro.js` (FR-117). No crear `src/backup.js`.

**Checkpoint**: Gobierno de datos activo para todas las historias.

---

## Phase 8: User Story 12 — Parámetros Legales (Priority: P1)

**Goal**: Resolver parámetros legales vigentes por fecha desde el dataset semilla y congelarlos al cerrar cada período.

**Independent Test**: Con los parámetros semilla, crear y calcular un período, verificar los valores vigentes usados y confirmar que el snapshot congelado al cerrar no se ve afectado por fechas posteriores (`tests/integration/rrhh-parametros-vigencia.test.js`).

### Tests for User Story 12

- [X] T060 [P] [US12] Crear pruebas unitarias de vigencia y validación en `tests/unit/rrhh-calculo-parametros.test.js`. **Evidencia**: archivo existente; verifica resolución por fecha y errores de parámetros faltantes.
- [X] T061 [P] [US12] Crear prueba de integración de vigencia y congelamiento en `tests/integration/rrhh-parametros-vigencia.test.js`. **Evidencia**: archivo existente; cubre el snapshot al cerrar el período.

### Implementation for User Story 12

- [X] T062 [US12] Implementar servicios de resolución y validación de parámetros por fecha en `src/rrhh/utils/parametros-service.js`, apoyados en `src/rrhh/calculo/parametros.js`. **Evidencia**: `listTramosAsignacion`, `tramosAsignacionVigentes` y `congelarParametrosDeFecha`.
- [X] T063 [P] [US12] **Fuera de alcance**: no existe `src/rrhh/components/parametros-form.js` ni formulario de parámetros en pantalla. No crear ese archivo.
- [X] T064 [US12] **Fuera de alcance**: no existe `src/rrhh/views/parametros.js` ni pestaña de administración de parámetros. No crear esa vista.
- [X] T065 [US12] **Fuera de alcance**: no existe `src/rrhh/calculo/parametros-mes.js` ni auditoría de cargas manuales. La validación se aplica en `src/rrhh/utils/periodos-service.js` y en el motor de cálculo; el congelamiento se registra al cerrar en `periodos-service.js`.

**Checkpoint**: Todos los P1 incluidos (US1–US4, US6, US12) son funcionales y auditables. T015, T063–T065 quedan fuera de alcance y no deben reimplementarse.

---

## Phase 9: User Story 5 — Explicación e Impresión (Priority: P2)

**Goal**: Explicar cada línea de liquidación y generar comprobante limpio imprimible/PDF.

**Independent Test**: Con liquidaciones semilla, seleccionar línea, ver base/fórmula/parámetro, imprimir comprobante y verificar permisos y marca de borrador.

### Tests for User Story 5

- [X] T066 [P] [US5] Crear pruebas unitarias de explicación y snapshots en `tests/unit/rrhh-liquidacion.test.js`
- [X] T067 [P] [US5] Crear pruebas de integración de vista e impresión en `tests/integration/rrhh-liquidacion-view.test.js` y `tests/integration/rrhh-liquidacion-print.test.js`

### Implementation for User Story 5

- [X] T068 [US5] Implementar desglose y snapshots por línea en `src/rrhh/utils/liquidacion-calculo.js` y `src/rrhh/utils/liquidacion-data.js`
- [X] T069 [US5] Construir vista explicativa por línea en `src/rrhh/views/liquidacion.js`
- [X] T070 [US5] Construir vista imprimible/PDF en `src/rrhh/views/liquidaciones.js` y `src/styles.css`
- [X] T071 [US5] Aplicar permisos y auditoría de consulta en `src/rrhh/seguridad/acceso-datos.js` y `src/rrhh/seguridad/auditoria.js`
- [X] T072 [US5] Cubrir líneas manuales, parámetros faltantes y estados sin impresión en `tests/integration/rrhh-liquidacion-edge-cases.test.js`

**Checkpoint**: US5 independently functional.

---

## Phase 10: User Story 7 — Vacaciones (Priority: P2)

**Goal**: Gestionar saldo, solicitudes, aprobación, feriados y recalculo cuando cambia el calendario.

**Independent Test**: Con trabajadores y feriados semilla, consultar saldo, solicitar, aprobar/rechazar/anular y verificar recalculo por feriado agregado y saldo congelado al desvincular.

### Tests for User Story 7

- [X] T073 [P] [US7] Crear pruebas unitarias de saldo y días hábiles en `tests/unit/rrhh-vacaciones-saldo.test.js` y `tests/unit/rrhh-vacaciones-dias-habiles.test.js`
  - Evidencia: `tests/unit/rrhh-vacaciones.test.js` (días hábiles, devengo, tope de 30 días, saldo proyectado y días completos; se agruparon en un solo archivo).
- [X] T074 [P] [US7] Crear pruebas unitarias de aprobación y validaciones en `tests/unit/rrhh-vacaciones-aprobacion.test.js` y `tests/unit/rrhh-vacaciones-validaciones.test.js`
  - Evidencia: `tests/unit/rrhh-vacaciones.test.js` (aprobación por jefatura directa o administrador/a, motivo de rechazo, anulación y superposición con licencias).
- [X] T075 [P] [US7] Crear prueba de integración del flujo completo en `tests/integration/rrhh-vacaciones-flow.test.js`
  - Evidencia: `tests/integration/rrhh-vacaciones-cargas-reportes.test.js` (solicitud desde la pantalla y aprobación por la jefatura).

### Implementation for User Story 7

- [X] T076 [US7] Implementar calendario de feriados y unicidad por fecha en `src/rrhh/utils/feriados-service.js`
  - Evidencia: `src/rrhh/utils/feriados-service.js` (solo administrador/a, sin fechas repetidas, auditado).
- [X] T077 [US7] Implementar devengo, saldo, solicitudes y recalculo por feriado en `src/rrhh/utils/vacaciones-service.js`
  - Evidencia: `src/rrhh/utils/vacaciones-service.js` (`saldoVacaciones`, `saldoProyectado`, `crearSolicitud`, `aprobarSolicitud`, `registrarFeriado` con recálculo).
- [X] T078 [P] [US7] Construir formulario de solicitud en `src/rrhh/components/vacacion-form.js`
  - Evidencia: Formulario integrado en `src/rrhh/views/vacaciones.js` (no se creó `vacacion-form.js` aparte).
- [X] T079 [US7] Construir vista de saldo, solicitudes y feriados en `src/rrhh/views/vacaciones.js`
  - Evidencia: `src/rrhh/views/vacaciones.js` (saldo, solicitudes paginadas y calendario de feriados).
- [X] T080 [US7] Agregar alerta de saldo máximo, congelamiento por baja y auditoría en `src/rrhh/utils/alertas-service.js` y `src/rrhh/seguridad/auditoria.js`
  - Evidencia: `alertasSaldoMaximo` en `vacaciones-service.js` mostrada en `src/rrhh/views/resumen-view.js`; saldo congelado al desvincular; auditoría vía `registrarAuditoria`.

**Checkpoint**: US7 independently functional.

---

## Phase 11: User Story 8 — Cargas y Asignación Familiar (Priority: P2)

**Goal**: Registrar cargas vigentes y pagar automáticamente asignación familiar por tramo.

**Independent Test**: Con trabajadores de tramo A y D semilla, registrar cargas, calcular y verificar que solo el tramo A recibe `ASIG_FAMILIAR`, con carga de invalidez doble.

### Tests for User Story 8

- [X] T081 [P] [US8] Crear pruebas unitarias de cargas, vigencia y asignación en `tests/unit/rrhh-cargas-familiares.test.js`
  - Evidencia: `tests/unit/rrhh-cargas-familiares.test.js`.
- [X] T082 [P] [US8] Crear prueba de integración del flujo de asignación en `tests/integration/rrhh-cargas-familiares.test.js`
  - Evidencia: `tests/integration/rrhh-vacaciones-cargas-reportes.test.js` (registro desde la pantalla) y la línea en `tests/unit/rrhh-cargas-familiares.test.js`.

### Implementation for User Story 8

- [X] T083 [US8] Implementar servicios de cargas, RUT y unicidad vigente en `src/rrhh/utils/cargas-service.js`
  - Evidencia: `src/rrhh/utils/cargas-service.js` (RUT módulo 11, resolución obligatoria, RUT vigente único, edad límite).
- [X] T084 [US8] Implementar tramos de asignación familiar vigentes por fecha en `src/rrhh/utils/parametros-service.js` y `src/rrhh/calculo/parametros.js`, usando el esquema de T014
  - Evidencia: Tramos versionados en la tabla `erp_rrhh:tramos_asignacion` (`listTramosAsignacion`, `tramosAsignacionVigentes`), con valores iniciales y `resolverTramoAsignacion` (tope inclusivo) en `src/rrhh/calculo/parametros.js`; el cálculo se bloquea si faltan para el período. No existe `parametros-mes.js` (US12 fuera de alcance).
- [X] T085 [US8] Agregar línea `ASIG_FAMILIAR` como haber no imponible en `src/rrhh/calculo/motor.js`
  - Evidencia: `src/rrhh/calculo/motor.js` (línea `ASIG_FAMILIAR`, no imponible ni tributable) y `liquidacion-service.js` (`cargasParaAsignacion`).
- [X] T086 [P] [US8] Construir vista y formulario de cargas en `src/rrhh/views/cargas.js` y `src/rrhh/components/carga-form.js`
  - Evidencia: Implementado inicialmente en `src/rrhh/views/cargas.js`; por cambio de producto el apartado separado se eliminó y las cargas se gestionan en la ficha del trabajador (`src/rrhh/components/cargas-ficha.js`, `src/rrhh/components/trabajador-form.js`, `src/rrhh/views/trabajadores-view.js`).
- [X] T087 [US8] Aplicar permisos de terceros y auditoría en `src/rrhh/seguridad/acceso-datos.js` y `src/rrhh/seguridad/auditoria.js`
  - Evidencia: Permisos en `cargas-service.js` (`puedeVerCargas`, `puedeGestionarCargas`) y en `workspace.js`; auditoría vía `registrarAuditoria`.

**Checkpoint**: US8 independently functional.

---

## Phase 12: User Story 10 — Reportes de Gestión y Equidad (Priority: P2)

**Goal**: Mostrar reportes agregados sobre períodos cerrados sin exponer personas identificables.

**Independent Test**: Con tres períodos cerrados y cargos/géneros semilla, ver dotación, costo, horas extra, ausentismo y brecha; verificar ocultamiento de grupos menores a 5 y permisos por rol.

### Tests for User Story 10

- [X] T088 [P] [US10] Crear pruebas unitarias de indicadores agregados en `tests/unit/rrhh-reportes.test.js`
  - Evidencia: `tests/unit/rrhh-reportes.test.js`.
- [X] T089 [P] [US10] Crear pruebas unitarias de permisos y ocultamiento de género en `tests/unit/rrhh-reportes-permisos.test.js`
  - Evidencia: `tests/unit/rrhh-reportes.test.js` (permisos por rol, mínimo de 5 personas y brecha Femenino/Masculino).
- [X] T090 [P] [US10] Crear prueba de integración de reportes y estado vacío en `tests/integration/rrhh-reportes-flow.test.js`
  - Evidencia: `tests/integration/rrhh-vacaciones-cargas-reportes.test.js` (estado vacío, grupos ocultos y opciones de la jefatura).

### Implementation for User Story 10

- [X] T091 [P] [US10] Implementar funciones de mediana y variación porcentual en `src/rrhh/calculo/estadisticas.js`
  - Evidencia: `src/rrhh/calculo/estadisticas.js` (`mediana`, `variacionPorcentual`, `brechaPorcentual`).
- [X] T092 [US10] Implementar servicios de reportes sobre períodos cerrados en `src/rrhh/utils/reportes-service.js`
  - Evidencia: `src/rrhh/utils/reportes-service.js` (dotación, costo, horas extra, ausentismo y brecha sobre períodos cerrados).
- [X] T093 [P] [US10] Declarar el campo opcional sensible `genero` en `src/module-config.js` y consumirlo en `src/rrhh/components/trabajador-form.js` (FR-099)
  - Evidencia: Campo `genero` en `src/rrhh/utils/trabajadores-service.js` (`GENEROS`, `generoDeTrabajador`) y `trabajador-form.js`; no se agrega a los listados (FR-099).
- [X] T094 [P] [US10] Construir componente de gráficos en `src/rrhh/components/grafico-reporte.js`
  - Evidencia: `src/rrhh/components/grafico-reporte.js` (ahora muestra valores con formato).
- [X] T095 [US10] Construir vista de reportes con filtros en `src/rrhh/views/reportes.js`
  - Evidencia: `src/rrhh/views/reportes.js` (filtros por rango de períodos y departamento; tabla + gráfico).
- [X] T096 [US10] Integrar ruta, permisos y auditoría de brecha en `src/rrhh/views/rrhh-router.js` y `src/rrhh/seguridad/auditoria.js`
  - Evidencia: Pestañas en `index.html`, `workspace.js` y `rrhh-router.js`; auditoría `ver_sensible` de la brecha y `acceso_denegado` en `reportes-service.js`.

**Checkpoint**: US10 independently functional.

---

## Phase 13: User Story 11 — Exportaciones Contables y de Pago (FUERA DE ALCANCE)

**Goal**: No implementar exportaciones contables ni de nómina en la versión de referencia. No ejecutar esta fase al implementar desde `specs/`.

**Independent Test**: No aplica. El único CSV vigente es el registro de asistencia de US3 (`registro_asistencia_YYYY-MM-DD.csv`, FR-117).

### Tests for User Story 11

- [X] T097 [P] [US11] **Fuera de alcance**: no crear `tests/unit/rrhh-exportaciones.test.js`. FR-101 está retirado.
- [X] T098 [P] [US11] **Fuera de alcance**: no crear `tests/integration/rrhh-exportaciones.test.js`. FR-102 está retirado.

### Implementation for User Story 11

- [X] T099 [US11] **Fuera de alcance**: no crear `src/rrhh/utils/exportaciones-service.js`, ni mapeo de cuentas, ni uso de `PERIODO.fechaPago`. FR-103 y FR-104 están retirados.
- [X] T100 [US11] **Fuera de alcance**: no agregar acciones de descarga contable/nómina en `src/rrhh/views/planilla.js`.
- [X] T101 [US11] **Fuera de alcance**: no aplicar permisos de exportación contable; la exportación de asistencia se audita en `src/rrhh/utils/asistencia-registro.js` (FR-117).

**Checkpoint**: US11 queda documentada como no implementada; SC-028 está retirado.

---

## Phase 14: User Story 9 — Simulador de Sueldo (FUERA DE ALCANCE)

**Goal**: No implementar simulador de sueldo en la versión de referencia. No ejecutar esta fase al implementar desde `specs/`.

**Independent Test**: No aplica. FR-095, FR-096 y SC-026 están retirados.

### Tests for User Story 9

- [X] T102 [P] [US9] **Fuera de alcance**: no crear `tests/unit/rrhh-simulador.test.js`.
- [X] T103 [P] [US9] **Fuera de alcance**: no crear `tests/integration/rrhh-simulador.test.js`.

### Implementation for User Story 9

- [X] T104 [US9] **Fuera de alcance**: no crear `src/rrhh/calculo/simulador.js`.
- [X] T105 [US9] **Fuera de alcance**: no crear `src/rrhh/calculo/simulador-inverso.js`.
- [X] T106 [P] [US9] **Fuera de alcance**: no crear `src/rrhh/views/simulador.js` ni acción de copiar desglose.
- [X] T107 [US9] **Fuera de alcance**: no agregar ruta, permisos ni marca de simulación en `src/rrhh/views/rrhh-router.js`.

**Checkpoint**: US9 queda documentada como no implementada.

---

## Phase 15: Polish & Cross-Cutting Concerns

**Purpose**: Verificación final, calidad, rendimiento y cierre documental.

- [X] T108 [P] Actualizar documentación funcional, modelo de datos y contratos en `docs/rrhh.md`, `specs/001-rrhh-planilla/data-model.md` y `specs/001-rrhh-planilla/contracts/`. **Evidencia**: esta revisión (2026-11-29) alinea esos archivos con `spec.md` y el código vigente.
- [X] T109 [P] Ejecutar y corregir la suite completa en `tests/unit/` y `tests/integration/`. **Evidencia**: `npm run test:run` pasa con 49 archivos y 407 pruebas. Las aserciones de latencia por línea (SC-011) y de respaldo JSON (SC-022) están retiradas; se conservan SC-012, SC-020 y SC-021.
- [X] T110 [P] Verificar `lint` y `format:check` usando `package.json`. **Evidencia**: `npm run lint` pasa sin errores; `npm run format:check` falla en `src/rrhh/views/trabajadores-view.js` y `tests/integration/rrhh-vacaciones-cargas-reportes.test.js`, documentado como brecha conocida en `docs/rrhh.md`; no se autoformateó el código para preservar la versión de referencia.
- [X] T111 Verificar rendimiento en `tests/integration/rrhh-rendimiento.test.js`: cálculo de hasta 200 trabajadores <10 s (SC-023 revisado) y generación de PDF <30 s (SC-012). **Evidencia**: archivo existente; no se mide latencia de selección de línea por SC-011 retirado.
- [X] T112 Validar el flujo completo de `quickstart.md` en `tests/integration/rrhh-quickstart.test.js`
- [X] T113 Endurecer seguridad de datos sensibles y enlaces directos en `src/rrhh/seguridad/`. **Evidencia**: `acceso-datos.js`, `roles.js`, `auditoria.js` y `src/rrhh/views/workspace.js`; la sanitización se resuelve con `textContent` en los componentes, sin `src/utils/sanitize.js` (T008).
- [X] T114 Verificar accesibilidad WCAG 2.2 AA en `src/styles.css` y `src/rrhh/components/`
- [X] T115 Validar retención de auditoría en `src/rrhh/seguridad/auditoria.js`, con aserciones de SC-020 (<5 min para reconstruir trazabilidad). **Fuera de alcance**: no se valida `src/backup.js` ni SC-022; la única excepción a append-only es la carga del dataset de prueba (FR-060a/DC-SPEC-002).
- [X] T116 Completar matriz de trazabilidad FR/XR/SC en `docs/rrhh.md` y `specs/001-rrhh-planilla/spec.md`
- [X] T117 **No aplica como archivo único**: no existe `src/rrhh/utils/common.js`. Los ayudantes compartidos están distribuidos en los módulos reales de `src/rrhh/utils/` y `src/rrhh/calculo/`; no crear ese archivo en una reimplementación.
- [X] T118 Finalizar datos semilla de las historias incluidas en `src/rrhh/data/seed.js`. **Evidencia**: claves `erp_rrhh:seedLoaded`, `erp_rrhh:seedClosedPeriod`, flag `__ERP_BASE_SEED_DISABLED__`, períodos `2026-08` (cerrado con pagadas), `2026-09` (calculado) y `2026-10` (abierto), y `resetAuditoria()` en `loadSeedData`.
- [X] T119 [P] Preparar README y checklist de release en `README.md` y `docs/rrhh.md`

---

## Phase 16: Actualizaciones de Historias de Usuario (FR-108–FR-116, Asistencia)

**Purpose**: Incorporar las tareas derivadas de los cambios aplicados a las historias de usuario. Ejecutar cada bloque dentro de la fase de su historia; se agrupan aquí para conservar los IDs existentes y la trazabilidad FR/SC.

### Tests para las actualizaciones

- [X] T121 [P] [US6] Crear pruebas de contraseña oculta/visible, escritura con el control activado conservando foco y cursor, etiquetas accesibles, ocultamiento al cerrar sesión o tras intento rechazado y no registro en bitácora en `tests/unit/rrhh-password.test.js` y `tests/integration/login-flow.test.js` (FR-113, US6 escenarios 12–14)
- [X] T124 [P] [US2] Crear pruebas de avisos del panel principal por rol (todos, jefatura sin alertas, Trabajador con "Mi contrato" y "Mis vacaciones y cargas", sin sueldo base, indefinido sin alerta, sin contrato y desvinculado histórico) en `tests/integration/rrhh-panel-principal.test.js` (FR-114, DC-SPEC-001, US2 escenarios 15–19).
- [X] T126 [P] [US5] Crear prueba de que el Trabajador ve las pestañas "Resumen", "Planilla y liquidaciones" (id `liquidaciones`) y "Vacaciones", y que "Resumen" muestra "Mi contrato" y "Mis vacaciones y cargas" en `tests/integration/rrhh-asistencia-pestanas.test.js` (FR-114, DC-SPEC-001, US5 escenario 9, US6 escenario 16).
- [X] T129 [P] [US4] Crear prueba de que la liquidación se despliega justo debajo de la fila del Trabajador seleccionado en cálculo y se contrae la anterior en `tests/integration/rrhh-liquidacion-ciclo.test.js` (FR-115, US4 escenario 19)
- [X] T130 [P] [US5] Crear prueba de "Ver liquidación" bajo la persona seleccionada, nunca al final del listado, con Trabajador solo suya y administrador/a o analista todas en `tests/integration/rrhh-ver-liquidacion.test.js` (FR-115, US5 escenarios 9–10)
- [X] T134 [P] [US1] Crear prueba del botón "Registrar trabajador"/"Nuevo registro de catálogo" y panel lateral derecho con Guardar/Cancelar, edición, confirmación al cerrar con cambios y ancho completo en pantallas estrechas en `tests/integration/rrhh-panel-lateral-us1.test.js` (FR-116, US1 escenarios 14–15)
- [X] T135 [P] [US2] Crear prueba del botón "Registrar contrato" y panel lateral derecho con Guardar/Cancelar, edición, confirmación y ancho completo en pantallas estrechas en `tests/integration/rrhh-panel-lateral-us1.test.js` (FR-116, US2 escenario 20)
- [X] T143 [P] Crear prueba unitaria de paginación de 25 filas, orden alfabético, controles anterior/siguiente, total de registros y conservación de búsqueda y filtros en `tests/unit/rrhh-pagination.test.js` (FR-108)
- [X] T154 [P] [US3] Crear prueba de que la pestaña superior se llama "Asistencia" y no "Novedades", y que al seleccionarla se accede al registro y aprobación de novedades en `tests/integration/rrhh-asistencia-pestanas.test.js` (US3 escenario 18)
- [X] T155 [P] **Reformulado**: SC-030 ya no exige una prueba por escenario ni un archivo `tests/integration/rrhh-cobertura-escenarios.test.js`. Se acredita con `npm run test:run` (49 archivos, 407 pruebas) y con la cobertura por historia documentada en este archivo; US9 y US11 están fuera de alcance.
- [X] T156 [P] [US6] Crear prueba de que la pantalla de selección del Trabajador representado queda extendida y centrada, sin tope estrecho, en `tests/integration/rrhh-representado-layout.test.js` (FR-110, US6 escenario 17)
- [X] T157 [P] [US5/US6] Crear pruebas de liquidaciones del Trabajador en período cerrado, del parche a instalaciones previas y del flujo completo hasta PDF en `tests/unit/rrhh-seed.test.js` y `tests/integration/rrhh-trabajador-liquidaciones.test.js` (US5 escenario 12, US6 escenarios 3–4, 16 y 18)
- [X] T158 [P] [US6] Crear prueba de que el resumen del Trabajador se muestra como tarjeta con título en negrita, estado destacado y tabla compacta, sin sueldo base, en `tests/integration/rrhh-panel-principal.test.js` y `tests/unit/rrhh-seed.test.js` (FR-110, US6 escenario 16)
- [X] T159 [P] [US5] Crear pruebas de que `Imprimir / Guardar en PDF` reproduce `Ver liquidación`, mueve el detalle a la hoja de impresión, lo restaura y empieza en la primera página sin hojas en blanco en `tests/integration/rrhh-liquidacion-print.test.js` y `tests/integration/rrhh-trabajador-liquidaciones.test.js` (FR-044, FR-046, US5 escenario 12)
- [X] T164 [P] [US5] Crear prueba de que el cargo del Trabajador aparece una sola vez y no se copia como departamento en la liquidación generada en `tests/unit/rrhh-seed.test.js` y `tests/integration/rrhh-trabajador-liquidaciones.test.js` (FR-046, US5 escenario 12)

### Implementación de las actualizaciones

- [X] T120 [P] [US6] Implementar control con ícono de ojo para mostrar/ocultar contraseña, operable por teclado, con etiquetas "Mostrar contraseña"/"Ocultar contraseña", conservando foco y cursor al seguir escribiendo, ocultándola al cerrar sesión o tras intento rechazado y sin registrarla en bitácora en `src/rrhh/components/password-toggle.js`. **Evidencia**: se integra desde `src/app.js`; no existe `src/rrhh/views/login.js` como archivo separado. El error de credenciales usa el texto de FR-119 (FR-113).
- [X] T122 [P] [US2] Implementar resumen del Trabajador con "Mi contrato" (tipo, fechas, días restantes y estado, sin sueldo base) y "Mis vacaciones y cargas" en `src/rrhh/views/resumen-view.js`, además de alertas de próximo vencimiento/vencido en `src/rrhh/utils/alertas-service.js` (FR-114, FR-072, DC-SPEC-001).
- [X] T123 [P] [US6] Aplicar visibilidad por rol del panel principal: administrador/a y analista ven todas las alertas; jefatura ninguna; Trabajador solo su resumen, también si es indefinido; sin contrato sin resumen; desvinculado solo histórico sin alertas en `src/rrhh/views/resumen-view.js` (FR-114, FR-052, FR-085)
- [X] T125 [P] [US5] Implementar pestañas superiores del Trabajador "Resumen", "Planilla y liquidaciones" (id `liquidaciones`) y "Vacaciones", con selector de período cerrado, en `src/rrhh/views/workspace.js` y `src/rrhh/views/rrhh-router.js` (FR-114).
- [X] T127 [US4] Implementar despliegue automático de la liquidación justo debajo de la fila del Trabajador seleccionado en la pantalla de cálculo, contrayendo la anterior al seleccionar otro, en `src/rrhh/views/planilla.js` (FR-115)
- [X] T128 [US5] Implementar botón "Ver liquidación" que despliega el detalle con líneas y explicaciones justo debajo de la persona seleccionada, nunca al final del listado: Trabajador solo suya de período cerrado; administrador/a y analista todas, en `src/rrhh/views/liquidaciones.js` y `src/rrhh/views/liquidacion.js`. **Evidencia**: el detalle se renderiza en `src/rrhh/views/liquidacion.js`; no existe `src/rrhh/components/liquidacion-detalle.js` como archivo separado (FR-115, US5 escenarios 9–10).
- [X] T131 [P] [US1] Implementar botón "Registrar trabajador" en la esquina superior derecha y panel lateral derecho con Guardar/Cancelar, edición en el mismo panel, confirmación al cerrar con cambios sin guardar y ancho completo en pantallas estrechas en `src/rrhh/views/trabajadores-view.js` y `src/rrhh/components/form-panel.js` (FR-116)
- [X] T132 [P] [US1] Implementar botón "Nuevo registro de catálogo" con el mismo panel lateral derecho en `src/rrhh/views/catalogos-view.js` (FR-116)
- [X] T133 [US2] Implementar botón "Registrar contrato" en la esquina superior derecha y panel lateral derecho con Guardar/Cancelar, edición, confirmación y ancho completo en pantallas estrechas en `src/rrhh/views/contratos-view.js` (FR-116)
- [X] T136 [P] Crear componente reutilizable de paginación de 25 filas, ordenado alfabéticamente por nombre del Trabajador, con páginas anterior/siguiente, total de registros y conservación de búsqueda y filtros en `src/rrhh/components/pagination.js` (FR-108)
- [X] T137 [P] [US1] Aplicar la paginación de T136 a fichas de trabajadores y catálogos en `src/rrhh/views/trabajadores-view.js` y `src/rrhh/views/catalogos-view.js` (FR-108)
- [X] T138 [P] [US2] Aplicar la paginación de T136 al historial de contratos en `src/rrhh/views/contratos-view.js` (FR-108)
- [X] T139 [P] [US3] Aplicar la paginación de T136 al listado de Asistencia/novedades en `src/rrhh/views/novedades.js` (FR-108)
- [X] T140 [P] [US5] Aplicar la paginación de T136 al listado de liquidaciones en `src/rrhh/views/liquidaciones.js` (FR-108)
- [X] T141 [P] [US7] Aplicar la paginación de T136 al listado de solicitudes de vacaciones en `src/rrhh/views/vacaciones.js` (FR-108). **Evidencia**: `createPagination` en `src/rrhh/views/vacaciones.js`; el formulario "Nueva solicitud" es permanente, no un panel lateral (FR-116).
- [X] T142 [P] [US8] Aplicar la paginación de T136 al listado de cargas familiares en `src/rrhh/views/cargas.js` (FR-108). **No aplica**: el apartado separado `cargas.js` fue eliminado; las cargas familiares se gestionan en la ficha del trabajador, sin listado independiente.
- [X] T144 [P] Crear componente de avisos visibles de éxito/error, anunciados a lectores de pantalla, y mostrar cada error de validación junto al campo que lo causa en `src/rrhh/components/feedback.js` (FR-109)
- [X] T145 [P] [US1] Aplicar el componente de T144 en formularios y listados de fichas y catálogos en `src/rrhh/views/trabajadores-view.js` y `src/rrhh/views/catalogos-view.js` (FR-109)
- [X] T146 [P] [US2] Aplicar el componente de T144 en contratos en `src/rrhh/views/contratos-view.js` (FR-109)
- [X] T147 [P] [US3] Aplicar el componente de T144 en Asistencia/novedades en `src/rrhh/views/novedades.js` (FR-109)
- [X] T148 [P] [US4] Aplicar el componente de T144 en períodos, cálculo y cierre en `src/rrhh/views/periodos.js`, `src/rrhh/views/planilla.js` y `src/rrhh/components/calculo-resumen.js` (FR-109)
- [X] T149 [P] [US5] Aplicar el componente de T144 en liquidaciones en `src/rrhh/views/liquidaciones.js` (FR-109)
- [X] T150 [P] Aplicar la guía de estilo común (colores, tipografía, espaciados, título y acciones principales en la misma posición, fila de encabezado de tablas, sin textos cortados o desbordados y contraste WCAG 2.2 AA) y verificar la lista de chequeo visual de SC-030 en `src/styles.css` y `src/rrhh/views/` (FR-110, SC-030). Valores concretos (tokens, componentes, capturas) en `design-system.md`
- [X] T151 [P] [US10] Agregar un gráfico de barras simple con los mismos datos de cada tabla de reporte, con título y descripción accesibles, en `src/rrhh/components/grafico-reporte.js` y `src/rrhh/views/reportes.js` (FR-111). **Evidencia**: `renderGraficoReporte` en `src/rrhh/views/reportes.js` y `src/rrhh/components/grafico-reporte.js`.
- [X] T152 [P] Verificar que todas las pantallas de RR.HH. se muestran completas y operables entre 768 px y 1920 px sin desplazamiento horizontal de la página, permitiendo scroll interno solo en tablas anchas, en `src/styles.css` y `tests/integration/workspace-shell.test.js` (SC-031)
- [X] T153 [P] [US3] Renombrar el rótulo de la pestaña superior de "Novedades" a "Asistencia" en `src/rrhh/views/workspace.js` y `src/rrhh/views/rrhh-router.js`, manteniendo "novedades" como término del dominio (US3 escenario 18)
- [X] T160 [P] [US6] Extender y centrar el selector del Trabajador representado en `index.html` y `src/styles.css`, ocupando todo el ancho disponible con la acción "Continuar" alineada a la derecha (FR-110, US6 escenario 17)
- [X] T161 [P] [US5/US6] Agregar el período cerrado `2026-08` con liquidaciones pagadas y el parche automático para datos previos en `src/rrhh/data/seed.js` (US5 escenario 12, US6 escenarios 3–4, 16 y 18)
- [X] T162 [P] [US6] Presentar el resumen del Trabajador como tarjeta atractiva con títulos en negrita, distintivo de estado y tabla compacta, sin sueldo base, en `src/rrhh/views/resumen-view.js` y `src/styles.css` (FR-110, US6 escenario 16)
- [X] T163 [P] [US5] Ajustar `Imprimir / Guardar en PDF` para reproducir exactamente `Ver liquidación`, extraer el detalle a una hoja de impresión, restaurarlo después y comenzar en la primera página sin hojas en blanco en `src/rrhh/views/liquidacion.js` y `src/styles.css` (FR-044, FR-046, US5 escenario 12)
- [X] T165 [P] [US5] Evitar que `trabajadorDesdeEntidad` copie `category` como `departamento` o `centroCosto` y ocultar en el render un `departamento` idéntico al cargo, de modo que el cargo aparezca una sola vez incluso con datos guardados anteriores, en `src/rrhh/utils/liquidacion-service.js` y `src/rrhh/views/liquidacion.js` (FR-046, US5 escenario 12)

**Checkpoint**: Todas las historias incluidas (US1–US8, US10 y US12) quedan alineadas con FR-108–FR-120, SC-030/SC-031 y el rótulo "Asistencia". Las tareas T156–T165 cubren los ajustes finales de representado, liquidaciones del Trabajador, resumen, impresión/PDF y cargo único en el comprobante. US9 y US11 permanecen fuera de alcance.

---

## Phase 17: Reproducibilidad desde los specs

**Purpose**: que una implementación regenerada solo a partir de estos specs (como la rama docente `implementation-test`, que contiene los specs sin `index.html`, `src/` ni `tests/`) produzca la misma aplicación: las mismas pruebas, el mismo aspecto y los mismos archivos.

**Independent Test**: en una copia sin código, implementar desde los specs y comprobar que `npm run test:run` ejecuta 49 archivos y 407 casos en verde, que cada pantalla coincide con su captura de `ui/` y que los archivos de `src/` coinciden con el árbol de `plan.md`.

### Pruebas que el catálogo exige y no tenían tarea

- [X] T166 [P] Mantener el catálogo de pruebas `specs/001-rrhh-planilla/test-plan.md` (49 archivos, 407 casos, entorno Vitest + jsdom) y regenerar cada archivo y caso listado en él (SC-030)
- [X] T167 [P] [US1] Crear prueba de búsqueda de trabajadores por nombre, RUT, código y cargo en `tests/integration/rrhh-trabajadores-busqueda.test.js` (FR-061–FR-063)
- [X] T168 [P] [US1] Crear pruebas del RUT (limpieza, dígito verificador módulo 11 y formato) en `tests/unit/rrhh-rut.test.js` (FR-061)
- [X] T169 [P] [US3] Crear pruebas de casos límite de novedades (bloqueos en período cerrado, aprobación solo por el rol autorizado, motivo de rechazo obligatorio y novedades duplicadas) en `tests/integration/rrhh-novedades-edge-cases.test.js` (FR-074–FR-078)
- [X] T170 [P] [US4] Crear pruebas del ciclo de vida de liquidaciones (transiciones válidas e inválidas) en `tests/unit/rrhh-liquidacion-estados.test.js` (FR-083)
- [X] T171 [P] [US10] Crear prueba del gráfico de barras accesible en `tests/unit/rrhh-grafico-reporte.test.js` (FR-111)
- [X] T172 [P] Crear pruebas de la configuración del módulo (valores por defecto, acento, bloque `rrhh`, errores de configuración) en `tests/unit/module-config.test.js`
- [X] T173 [P] Crear pruebas del almacenamiento común (`erp_base_module:entities`, validaciones e integridad) en `tests/unit/storage.test.js`
- [X] T174 [P] Crear pruebas de formato de pesos, fechas y porcentajes en `tests/unit/utils-format.test.js` (Apéndice B de `plan.md`)
- [X] T175 [P] [US1, US3, US7, US8] Crear prueba de la columna de cargas, el registro de cargas en la ficha y las reglas de fechas con sentido (incluida la licencia que continúa en meses futuros) en `tests/integration/rrhh-fichas-cargas-fechas.test.js` (FR-092, FR-108–FR-110)
- [X] T176 [P] [US3, US4] Crear prueba del Resumen con indicadores y gráficos, la hoja única "Planilla y liquidaciones" y el registro de asistencia en `tests/integration/rrhh-resumen-planilla-asistencia.test.js` (FR-109–FR-111, FR-117)

### Módulos de código que no tenían tarea

- [X] T177 [P] Implementar las utilidades de fechas `src/rrhh/utils/fechas.js` (hoy local, sumar días, meses y años, meses completos) y las reglas de fechas con sentido `src/rrhh/utils/limites-fechas.js` (sin períodos futuros; asistencia sin fechas futuras salvo la licencia médica hasta un año; ingreso, desvinculación y datos de cargas no futuros; vacaciones y contratos con horizonte acotado), aplicadas en servicios y selectores
- [X] T178 [P] [US1, US3] Implementar el equipo de cada jefatura en `src/rrhh/utils/jefatura.js` y los conceptos de remuneración en `src/rrhh/utils/conceptos-service.js`
- [X] T179 [P] [US4, US5] Implementar el resumen de costo empleador en `src/rrhh/utils/costo-empleador.js`, los datos de la empresa emisora en `src/rrhh/utils/empresa.js` y el listado de períodos en `src/rrhh/components/periodo-list.js`
- [X] T180 [P] [US4] Implementar los indicadores y series del Resumen en `src/rrhh/utils/resumen-metricas.js` y sus componentes visuales (indicadores, barras horizontales, columnas por período y medidor) en `src/rrhh/components/graficos-resumen.js`, según la sección 4 de `design-system.md`
- [X] T181 [P] Implementar la tabla accesible reutilizable `src/rrhh/components/tabla.js`

### Aspecto visual y limpieza

- [X] T182 [P] Documentar el sistema de diseño con valores concretos (tokens, estructura de pantalla, componentes, indicadores y gráficos, puntos de corte) en `specs/001-rrhh-planilla/design-system.md`, con capturas de referencia de cada pantalla en `specs/001-rrhh-planilla/ui/` (FR-110, SC-030, SC-031)
- [X] T183 Retirar los componentes genéricos del antiguo módulo base que ya no usaba ninguna pantalla ni prueba: `src/components/custom-fields.js`, `entity-form.js`, `entity-list.js`, `document-form.js`, `document-list.js`, `search-bar.js` y `dashboard.js`
- [X] T184 Completar el árbol de archivos de `plan.md` con los 77 archivos de `src/` y su propósito, para que la regeneración cree exactamente esos archivos
- [X] T185 [P] Dibujar al arrancar el monograma del módulo en la barra superior (`renderLogo` desde `initApp` en `src/app.js`), sin el marco genérico completo; verificado en `tests/integration/workspace-shell.test.js`
- [X] T186 [P] [US6] Versionar los datos de prueba (`SEED_VERSION` y `datosPruebaDesactualizados` en `src/rrhh/data/seed.js`) y avisar solo al administrador/a, con el botón "Actualizar datos de prueba", cuando el navegador guarda una versión anterior (`#rrhh-seed-update` en `index.html` y `src/app.js`); nunca se reemplazan datos sin confirmación (FR-060a). Pruebas en `tests/unit/rrhh-seed.test.js` y `tests/integration/workspace-shell.test.js`
- [X] T187 [P] Escribir en español los títulos de todos los grupos y casos de prueba (`describe`, `it`), con la numeración vigente de historias, y regenerar `test-plan.md`
- [X] T188 Retirar del repositorio la copia `specs/001-rrhh-planilla/tasks.md.bak` (los respaldos `*.bak` están en `.gitignore`)

**Checkpoint**: los specs bastan para regenerar el MVP con las mismas 407 pruebas, el mismo aspecto (acento `#0f766e`, pestañas superiores, encabezado "Espacio de trabajo") y la misma estructura de archivos.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: sin dependencias
- **Foundational (Phase 2)**: depende de Setup; BLOCKS todas las historias
- **User Stories incluidas (Phases 3–12 y Phase 16)**: dependen de Foundational. Phase 13 (US11) y Phase 14 (US9) están fuera de alcance y NO se ejecutan.
- **Phase 16 (actualizaciones)**: sus tareas se ejecutan dentro de la fase de su historia; las tareas compartidas (T136, T144, T150, T152, T155) se ejecutan después de Foundational y antes del cierre de la historia correspondiente
- **Polish (Phase 15)**: depende de todas las historias incluidas y de Phase 16

### User Story Completion Order

```text
Setup (T001–T006)
  ↓
Foundational (T007–T019)
  ↓
P1: US1 → US2 → US3 → US4
         ↘ US6 (cross-cutting, paralela desde Foundational)
          ↘ US12 (paralela; valida US2/US4)
  ↓
P2: US5 (tras US4) · US7 (tras US3/US6) · US8 (tras US4)
    US10 (tras US4/US7)
  ↓
FUERA DE ALCANCE: US11 (Phase 13) y US9 (Phase 14) — no ejecutar
  ↓
Actualizaciones US1–US8/US10/US12 (T120–T165): integrar en cada fase; Asistencia T153/T154 en US3; ajustes finales T156–T165 en US5/US6
   ↓
Polish (T108–T119)
```

### Within Each User Story

1. Pruebas unitarias/de integración primero
2. Modelos/servicios antes que componentes y vistas
3. Core implementation antes de integración con router/auditoría
4. Checkpoint de historia antes de avanzar a la siguiente prioridad

### Parallel Opportunities

- Setup: T002–T004
- Foundational: T010, T014, T016 (T008 está fuera de alcance)
- Cada historia: pruebas marcadas `[P]` y componentes independientes marcados `[P]`
- Las historias P2 incluidas pueden avanzar en paralelo una vez cerrados sus prerrequisitos; no se planifican US9 ni US11

### Parallel Examples per Story

| Story | Parallelizable tasks |
|---|---|
| US1 | T020 + T021; T022 + T025 |
| US2 | T029 + T030; T033 |
| US3 | T036 + T037 + T038; T042 |
| US4 | T044 + T045 + T046 + T047 |
| US5 | T066 + T067 |
| US6 | T052 + T053 + T054 |
| US7 | T073 + T074 + T075; T078 |
| US8 | T081 + T082; T086 |
| US9 | No aplica: fuera de alcance (T102–T107 no se ejecutan) |
| US10 | T088 + T089 + T090; T091 + T093 + T094 |
| US11 | No aplica: fuera de alcance (T097–T101 no se ejecutan) |
| US12 | T060 + T061; T062 (T063–T065 fuera de alcance) |
| Actualizaciones US1 | T131 + T132 + T134; T137 + T145 |
| Actualizaciones US2 | T122 + T124 + T133 + T135; T138 + T146 |
| Actualizaciones US3 | T139 + T147; T153 + T154 |
| Actualizaciones US4 | T127 + T129; T148 |
| Actualizaciones US5 | T125 + T126 + T128 + T130 + T157 + T159 + T164; T140 + T149; T161 + T163 + T165 |
| Actualizaciones US6 | T120 + T121 + T123 + T156 + T157 + T158; T160 + T161 + T162 |
| Actualizaciones US7/US8 | T141 + T142 |
| Actualizaciones US10 | T151 |
| Compartidas | T136 + T143; T144; T150 + T152 + T155 |

---

## Implementation Strategy

### MVP First (US1 + Foundational)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: US1
4. **STOP and VALIDATE**: ejecutar T020/T021, T131/T132/T134, T137/T145 y verificar US1 de forma independiente
5. Demo del workspace RR.HH.-only con fichas y catálogos, formulario oculto hasta pulsar "Registrar trabajador"/"Nuevo registro de catálogo"

### Incremental Delivery

1. Setup + Foundational → núcleo listo
2. US1 → activos maestros → validar
3. US2 + US12 → contratos y parámetros → validar
4. US3 → novedades aprobadas → validar
5. US4 → motor/cierre → primer valor completo de planilla
6. US6 → gobierno de datos transversal
7. US5, US7, US8, US10 → incrementos P2 incluidos (US9 y US11 no se implementan)
8. Phase 16 → integrar FR-108–FR-120, SC-030/SC-031 y el rótulo "Asistencia" en la fase de cada historia
9. Polish → release

### Parallel Team Strategy

1. Equipo completo ejecuta Setup + Foundational
2. Dev A: US1 → US2 → US3 → US4
3. Dev B: US6 + US12 + US5
4. Dev C: US7 → US8 → US10 (US9 y US11 no se ejecutan)
5. Integrar detrás del router y la bitácora comunes en cada checkpoint

---

## Notes

- `[P]` = archivos distintos y sin dependencias incompletas
- `[Story]` = trazabilidad hacia `spec.md`
- Cada historia termina con un checkpoint independent test
- Verificar que las pruebas fallan antes de la implementación
- Evitar tareas vagas, conflictos de mismo archivo y dependencias entre historias que rompan independencia
- **Referencia normativa**: el código actual de la página es la versión de referencia. Antes de crear un archivo indicado en una tarea, comprobar que no figure como `Fuera de alcance` o `No aplica` en esta lista.
