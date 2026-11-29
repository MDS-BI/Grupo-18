# Plan de Implementación: Módulo de Recursos Humanos y Planilla

**Rama**: `001-rrhh-planilla` | **Fecha**: 2026-07-08 | **Actualizado**: 2026-11-17 | **Especificación**: [spec.md](spec.md)
**Entrada**: Especificación de la funcionalidad desde `/specs/001-rrhh-planilla/spec.md`

> **Enfoque de la funcionalidad**: este plan describe el módulo de **Recursos Humanos y Planilla (RR.HH.)**; el dominio funcional, las historias de usuario y los entregables son exclusivamente de RR.HH. El diseño original de RR.HH. se incorporó en el [Apéndice A](#apéndice-a--diseño-original-del-módulo-rrhh) junto con los [diagramas MER](mer.png) y [MER resumido](mer-resumen.png).

## Resumen

Construir una aplicación web ligera con Vite para el módulo de Recursos Humanos y Planilla, con HTML, CSS y JavaScript vanilla y persistencia local en el navegador. La aplicación se presenta en modo **RR.HH.-only** (sin pantallas base genéricas del ERP en el flujo principal): tras **inicio de sesión con rol y clave demo** (ver `spec.md`), se muestra un **espacio de trabajo sin barra lateral**, con **pestañas superiores**: Resumen, Trabajadores, Contratos, Catálogos, Asistencia, Períodos, Planilla y liquidaciones, Vacaciones, Reportes y Auditoría según permisos. Simulador, exportaciones contables/nómina, formulario de parámetros y respaldo JSON están fuera de alcance. Las cargas familiares se gestionan dentro de la ficha del trabajador, sin apartado separado. El nombre del módulo, las etiquetas y los datos de la empresa emisora se declaran en `src/module-config.js`.

### Cobertura del spec vigente (US1–US8, US10 y US12; FR-040–FR-120 con retiros documentados)

El plan cubre la especificación vigente de la versión de referencia. US9 y US11 se documentan como fuera de alcance; FR-060, FR-081, FR-095, FR-096 y FR-101–FR-104 están retirados.

- **US1 – Fichas de trabajadores y catálogos (FR-061–FR-067 y reglas relacionadas)**: validación de RUT/correo/fechas, unicidad normalizada de RUT y código, catálogos (cargo, departamento, centro de costo) con crear/editar/ocultar/reactivar sin eliminación, estado laboral Activo/Desvinculado, desactivación irreversible que bloquea si hay novedades Pendientes, termina automáticamente el contrato vigente o vencido y deja al equipo de una jefatura desvinculada como "sin jefatura directa" (novedades pendientes a cargo del administrador/a), jefatura directa opcional (activa, no autoasignada) y auditoría de creación/actualización/desactivación de fichas y catálogos.
- **US2 – Contratos y alertas (FR-068–FR-073)**: contratos con sueldo/jornada/tipo/vigencia, estados (vigente, vencido, terminado) e historial sin superposición, máximo un contrato vigente por Trabajador y vigencias sin solapamiento (puede no tener contratos), validación de sueldo mínimo y jornada máxima con parámetros legales, transiciones y restricciones (término de contratos vigentes o vencidos, sin eliminación lógica/física, cambios y renovaciones mediante nuevo registro), alertas de próximo vencimiento/vencido y obligación de contrato con vigencia en la fecha de la novedad o en el período de cálculo.
- **US3 – Novedades y aprobación (FR-074–FR-078)**: tipos (horas extra, licencia médica, ausencia), asociación a trabajador/período activo, split atómico por meses, estados (pendiente, aprobada, rechazada, anulada), licencia médica sin diagnóstico clínico, bloqueo en períodos cerrados, segregación de funciones (jefatura no aprueba lo que registra; analista registra/ve pero no aprueba ni rechaza; solo Pendientes se editan/anulan y las Aprobadas/Rechazadas no se modifican), validación de superposición de licencias/ausencias, tope de horas extra con justificación escrita, motivo obligatorio de rechazo y auditoría.
- **US4 – Períodos y cálculo (FR-079–FR-084, FR-082 revisado)**: creación de período único, cálculo con cualquier contrato cuya vigencia comprenda al menos un día del período (incluidos terminados/vencidos con vigencia en el período y cálculo proporcional sobre mes comercial de 30 días) y novedades aprobadas, resumen de liquidaciones generadas y Trabajadores excluidos con motivo, estados Abierto/Calculado/Cerrado con recálculo idempotente, cierre con congelamiento del snapshot de parámetros y registro de quién/cuándo, sin campo `fechaPago` ni estado de desactualización (FR-081 retirado), y redondeo por línea al peso con totales por suma de líneas.
- **US5 – Explicación e impresión de liquidaciones (FR-040–FR-050)**: explicación por línea (base, tasa/factor, fórmula, parámetro legal y vigencia) coherente con borrador/cerrado y valores congelados, indicación de carencia de fórmula/parámetro, comprobante imprimible/guardable en PDF (carta/A4, máximo dos páginas) sin mutar contenido, con datos requeridos (incluida identificación de la empresa emisora) y respeto de permisos.
- **US6 – Seguridad, roles y gobierno de datos (FR-051–FR-060a, FR-085–FR-087, FR-117–FR-120)**: sesión simulada con credenciales demo (administrador/a, analista, jefatura, Trabajador), permisos y visibilidad por rol, rol elegido al ingresar y, para usar otro rol, cierre de sesión e ingreso de nuevo, denegación sin revelar contenido protegido, bitácora de auditoría de solo inserción con retención y reinicio explícito solo en la carga del dataset de prueba (FR-060a/DC-SPEC-002), sin auditoría de ingreso ni de salida, y exportación CSV de asistencia auditada (FR-117). La matriz declara 6 roles, pero solo hay 4 credenciales demo. No hay respaldo/restauración JSON (FR-060 retirado).
- **US7 – Vacaciones y feriados (FR-088–FR-091)**: solicitudes de vacaciones en días hábiles, descuento de saldo y recálculo cuando se agrega un feriado en el rango, con auditoría.
- **US8 – Cargas familiares y asignación familiar (FR-092–FR-094)**: cargas con RUT vigente único, aviso de edad límite y cálculo por tramos vigentes.
- **US9 – Simulador de sueldo (FR-095–FR-096)**: **fuera de alcance** en la versión de referencia; no hay vista, servicios ni tareas ejecutables (T102–T107).
- **US10 – Reportes de gestión y equidad salarial (FR-097–FR-100)**: reportes sobre períodos cerrados con ocultamiento de grupos pequeños y permisos por rol.
- **US11 – Exportaciones contables y de pago (FR-101–FR-104)**: **fuera de alcance**; el único CSV es el registro de asistencia de US3 (FR-117). T097–T101 no se ejecutan.
- **US12 – Parámetros legales (FR-105–FR-107)**: tramos y valores legales versionados por fecha en el dataset semilla, resueltos por `src/rrhh/utils/parametros-service.js` y congelados al cerrar el período; sin carga manual ni conjunto mensual independiente (T015/T063–T065 fuera de alcance).

### Módulo de Recursos Humanos y Planilla

El código del módulo vive en `src/rrhh/` y su configuración en `src/module-config.js`; los Trabajadores se guardan en el almacenamiento común (`src/storage.js`) y las demás tablas usan el prefijo `erp_rrhh:*`. El detalle de atributos y relaciones se documenta en `specs/001-rrhh-planilla/data-model.md` (documento vigente).

Incluye: fichas y catálogos; contratos con historial, vigencia y alertas; parámetros legales versionados por fecha; períodos con apertura, cálculo y cierre; novedades con segregación de funciones y aprobación; motor de cálculo con líneas explicables y snapshot congelado al cierre; ciclo de vida de liquidaciones y comprobante imprimible; sesión simulada por rol; bitácora de auditoría de solo inserción; exportación CSV de asistencia; vacaciones y feriados; cargas familiares y asignación familiar; y reportes de gestión y equidad. El motor calcula, para cada trabajador con un contrato cuya vigencia comprenda al menos un día del período, haberes/descuentos/impuestos y costo empleador de forma proporcional a los días naturales de vigencia sobre un mes comercial de 30 días (tope 30), conservando por línea base, tasa/fórmula y parámetro aplicado; los totales se obtienen de líneas redondeadas al peso.

## Clarificaciones y Decisiones

**2026-11-08 (clarify inicial)**:
- Entidades RR.HH. definidas en 001 con detalle en `specs/001-rrhh-planilla/data-model.md`.
- Sesión simulada con inicio de sesión con rol y clave demo, sin autenticación real.
- Parámetros legales cargados manualmente como conjuntos completos por mes/año; sin integración externa de indicadores.
- Bitácora conservada durante la relación laboral y 6 años después del término (Ley 21.719).
- Carga/restauración del dataset de prueba con confirmación explícita (FR-060a); reinicia la bitácora. No hay respaldo JSON (FR-060 retirado).

**2026-11-16/2026-11-29 (alineación con la versión de referencia)**:
- **FR-085–FR-087 (US6)**: el plan incorpora explícitamente permisos detallados por rol (administrador/a de RR.HH., analista de remuneraciones, jefatura, Trabajador), rol elegido al ingresar y, para usar otro rol, cierre de sesión e ingreso de nuevo (`src/app.js:194`, `src/app.js:269`), sin cambio de rol en caliente ni reselección/autorregistro en bitácora (`src/rrhh/seguridad/session.js:89-105`), y consulta de bitácora exclusiva del administrador/a de RR.HH.
- **Bitácora inmutable con excepción controlada (FR-056, FR-060a, DC-SPEC-002)**: la bitácora es append-only y rechaza edición/eliminación; solo `loadSeedData()` invoca `resetAuditoria()` al cargar/restaurar el dataset de prueba. No existe exportación/importación JSON (FR-060 retirado).
- **Visibilidad transversal por rol (US6, FR-048/FR-049/FR-052/FR-054, FR-114/FR-115)**: la jefatura ve de su equipo datos básicos y gestiona novedades (incluidas licencias médicas sin diagnóstico), sin sueldos base ni liquidaciones; el Trabajador ve 3 pestañas (Resumen con Mi contrato y Mis vacaciones y cargas, Planilla y liquidaciones, Vacaciones) y solo sus liquidaciones de períodos cerrados, históricas incluidas. Las restricciones se aplican en interfaz y capa de datos; las denegaciones no revelan contenido protegido. La matriz declara 6 roles, pero solo hay 4 credenciales demo.
- **Auditoría y parámetros como núcleo fundacional (FR-055/FR-056/FR-058/FR-079)**: el núcleo append-only de auditoría (`src/rrhh/seguridad/auditoria.js`), el esquema/validación (`src/rrhh/calculo/parametros.js`, T014) y la resolución por fecha (`src/rrhh/utils/parametros-service.js`, T062) se implementan antes de las historias de usuario. No hay `parametros-mes.js` ni formulario de parámetros (T015/T063–T065 fuera de alcance).
- **2026-11-17/2026-11-29 (alcance real)**: se incorporan vacaciones, cargas familiares, reportes y las actualizaciones FR-108–FR-120. Simulador, exportaciones contables/nómina y respaldo JSON quedan documentados como fuera de alcance; no se documentan formatos CSV contables ni entidades inexistentes.

## Contexto Técnico

**Lenguaje/Versión**: JavaScript (ES2022), HTML, CSS  
**Dependencias Principales**: Vite, sin framework de interfaz pesado  
**Almacenamiento**: localStorage del navegador para una instancia de espacio único; control disponible: carga/restauración del dataset de prueba (FR-060a). No hay exportación/importación JSON (FR-060 retirado).
**Pruebas**: Vitest con jsdom para pruebas unitarias y de interacción  
**Plataforma Objetivo**: Navegadores modernos de escritorio y móviles  
**Tipo de Proyecto**: Aplicación web  
**Objetivos de Rendimiento**: comprobante PDF <30 s (SC-012); cálculo de un período de hasta 200 trabajadores en 10 s o menos (SC-023 revisado); auditoría reconstruible en <5 min (SC-020); y pruebas de acceso con al menos 95% de cumplimiento (SC-021). SC-011 y SC-022 están retirados.
**Restricciones**: Huella mínima de librerías, despliegue simple, sin backend requerido; sesión simulada con inicio de sesión con rol y clave demo (sin autenticación real); parámetros legales versionados por fecha en el dataset semilla; bitácora de solo inserción conservada durante la relación laboral y 6 años después del término, con reinicio solo en carga del dataset de prueba; configuración del módulo centralizada en `src/module-config.js`.
**Escala/Alcance**: módulo de RR.HH. y Planilla (US1–US8, US10 y US12) para 1 empresa, hasta 200 trabajadores en la prueba de rendimiento y 24 períodos de historia en el MVP.

## UI/Presentación

Estado actual del workspace RR.HH.-only, derivado de `index.html`, `src/module-config.js` y `src/styles.css`.

- **Arranque**: `index.html:209` carga `/src/main.js` como módulo (`<script type="module" src="/src/main.js">`). `src/main.js:1-5` importa `boot` desde `./app.js` e invoca `boot({ exclusive: true })` al cargar; el `catch` solo registra el error en consola. Sin esa invocación, la página queda en blanco.
- **Orden de ejecución** (`src/app.js:328-353`): tras `clearCorruptedStorage()`, `boot()` espera `loadModuleConfig()` y delega en `initApp()`; este aplica la configuración del módulo (`setActiveConfig()`/`getConfig()`), el tema (`applyTheme()`), los datos de prueba (`ensureSeedOnFirstBoot()`), enlaza eventos (`bindEvents()`), consulta la sesión (`showConfigErrors()`, `updateUserBadge()`, `updateSeedControl()`, `getViewer()`) y dibuja la pantalla: sin rol, `showSection('login')`; con representado pendiente, `showRepresentadoScreen()`; en los demás casos, `showSection('rrhh')` y `renderRrhh('resumen')`.

- **Acento y configuración**: `src/module-config.js:34` define `theme.accentColor: '#0f766e'`; `src/module-config.js:35` fija `rrhh.label = 'RRHH / Planilla'`, `roleSelector: true` y `only: true`.
- **Puntos de corte responsive** declarados en `src/styles.css`:
  - `max-width: 1020px`: `.management-grid` pasa a una sola columna (`src/styles.css:694`).
  - `max-width: 900px`: `.rrhh-split` pasa a `minmax(0, 1fr)` (`src/styles.css:1067`).
  - `max-width: 768px`: `.view-header` permite envoltura y `.hero-badge` puede romperse en varias líneas (`src/styles.css:700`).
  - `max-width: 760px`: `.topbar` reduce padding, se oculta `.brand-tagline`, el workspace queda en `68px minmax(0, 1fr)`, `.nav-label` se oculta para lectores de pantalla, se oculta `.sidebar-footer`, `.main-content` usa `22px 16px 42px`, `.hero` pasa a columna y `.field-grid`, `.custom-fields` y `.search-results` pasan a una columna (`src/styles.css:713`).
  - `max-width: 640px`: `.rrhh-worker-summary__header` pasa a columna y `table.rrhh-resumen-table th` usa `width: 50%` (`src/styles.css:1047`).
  - `prefers-reduced-motion: reduce`: se anulan `transition` y `animation` en todos los elementos (`src/styles.css:767`).
- **Host de impresión limpia**: `@media print` define `@page { size: letter portrait; margin: 8mm; }` (`src/styles.css:1547`). Con `body.print-clean`, `.print-clean .app-shell` se oculta y `#rrhh-print-host` se muestra como bloque a ancho completo sin padding/margen (`src/styles.css:1574-1589`). También se ocultan topbar, sidebar, navegación, pestañas, toolbar, acciones de fila, encabezados de sección, botones, campos de formulario, feedback de liquidaciones y lista de liquidaciones; los bloques `.liq-line`, `.liq-group`, `.liq-header`, `.liq-totals`, `.liq-explanation-body` y `.liq-meta-block` evitan cortes de página (`src/styles.css:1553-1655`).
- **Vistas con paginación de 25 filas**: `src/rrhh/components/pagination.js:6` fija `PAGE_SIZE = 25`; `paginateRows()` rebanza las filas y `createPagination()` conserva el estado de búsqueda/filtro del llamador. Las vistas/componentes que la usan son:
  - `src/rrhh/views/liquidaciones.js:103`
  - `src/rrhh/views/auditoria.js:94`
  - `src/rrhh/views/novedades.js:175`
  - `src/rrhh/views/planilla.js:139`
  - `src/rrhh/views/contratos-view.js:199`
  - `src/rrhh/views/catalogos-view.js:272`
  - `src/rrhh/views/trabajadores-view.js:193`
  - `src/rrhh/views/vacaciones.js:241`
  - `src/rrhh/components/registro-asistencia.js:141`
  - El componente genera `<nav>` con `aria-label="Paginación de resultados"`, botones `Anterior`/`Siguiente` y estado accesible `Página ${page} de ${pages} · ${total} registro(s)` (`src/rrhh/components/pagination.js:18-21,54-59`).

## Verificación de la Constitución

*COMPROBACIÓN: Debe pasar antes de la investigación de la Fase 0. Reverificar tras el diseño de la Fase 1.*

- **I. Calidad y Mantenibilidad (PASS)**: estructura modular con separación de almacenamiento, dominio, cálculo, seguridad/auditoría y vistas; configuración centralizada; reglas de negocio y permisos encapsulados.
- **II. Pruebas primero y Verificación (PASS con alcance revisado)**: las tareas incluidas siguen el patrón pruebas antes que implementación; US9 y US11 están fuera de alcance. Las aserciones vigentes son SC-012, SC-020, SC-021 y SC-023 (revisado); SC-011, SC-022, SC-026 y SC-028 están retirados. `npm run test:run`: 49 archivos, 402 pruebas.
- **III. Consistencia de Experiencia de Usuario (PASS)**: mensajes de validación, estados vacíos, estados de solo lectura/bloqueo, denegaciones sin revelar contenido y marco consistente **barra superior + pestañas superiores** (RR.HH.-only, sin barra lateral) en todas las pantallas, incluida la vista imprimible; los Casos Límite están declarados como comportamientos verificables.
- **IV. Rendimiento y Fiabilidad (PASS con alcance revisado)**: `tests/integration/rrhh-rendimiento.test.js` cubre SC-023 con hasta 200 trabajadores; T109/T111/T115 registran la verificación de SC-012/020/021. No se mide SC-011 ni SC-022.
- **Quality Standards (verificado en `tasks.md`)**: documentación `docs/rrhh.md` y artefactos de `specs/001-rrhh-planilla/` alineados (T108/T116/T119). `npm run lint` y `npm run build` pasan; `npm run format:check` falla en `src/rrhh/views/trabajadores-view.js` y `tests/integration/rrhh-vacaciones-cargas-reportes.test.js` y se documenta como brecha conocida (T110). La verificación automatizada principal es `npm run test:run`.

**Resultado**: la versión de referencia está implementada y verificada; no hay bloqueantes de diseño. Brecha documentada: `format:check`. Las tareas fuera de alcance no deben ejecutarse.

## Fases de Diseño

### Fase 0: Investigación

`research.md` conserva decisiones técnicas históricas: Vite con JavaScript vanilla, persistencia local y configuración centralizada del módulo, sesión simulada por rol, bitácora de solo inserción con retención. Las decisiones de respaldo JSON, conjuntos manuales por mes/año, simulador y exportaciones contables quedan fuera de la versión de referencia; no se regenera `research.md`.

### Fase 1: Modelo de Datos, Contratos e Inicio Rápido

- `data-model.md`: modelo del módulo RR.HH. (Trabajador, Catálogo, Contrato, Novedad, Período, tramos y parámetros vigentes por fecha, conceptos, líneas, auditoría, vacaciones, feriados, cargas, solicitudes, asistencia y reportes) alineado a US1–US8, US10 y US12 y a FR-040–FR-120 con retiros documentados.
- `contracts/`: contrato de almacenamiento RR.HH. y contrato de exportación CSV de asistencia; reglas de auditoría/visibilidad por rol. No hay contrato de respaldo JSON ni de exportaciones contables/nómina.
- `quickstart.md`: escenarios de validación end-to-end de la versión de referencia: sesión simulada, parámetros vigentes por fecha, permisos/visibilidad por rol, bitácora inmutable, carga/restauración del dataset de prueba (FR-060a), asistencia, vacaciones, cargas, reportes y liquidaciones.

### Fase 2: Núcleo Fundacional de Implementación

Antes de las historias de usuario se implementan el núcleo append-only de auditoría (`src/rrhh/seguridad/auditoria.js`), el esquema/validación de parámetros (`src/rrhh/calculo/parametros.js`, T014) y la resolución por fecha (`src/rrhh/utils/parametros-service.js`, T062). No existe `parametros-mes.js` ni carga manual (T015/T063–T065 fuera de alcance).

## Estructura del Proyecto

### Documentación (esta funcionalidad)

```text
specs/001-rrhh-planilla/
├── spec.md               (historias, requisitos y criterios)
├── plan.md               (este plan)
├── research.md
├── data-model.md
├── quickstart.md
├── design-system.md      (tokens, estructura de pantalla y componentes con valores concretos)
├── test-plan.md          (catálogo de pruebas: 49 archivos y 402 casos)
├── ui/                   (capturas de referencia de cada pantalla a 1280 px)
├── contracts/
│   └── entity-storage.md
├── checklists/
└── tasks.md
```

### Código Fuente (raíz del repositorio)

Cada archivo listado debe existir en una implementación regenerada; las pruebas que los ejercitan están en `test-plan.md` y el aspecto visual en `design-system.md`.

```text
index.html                         (barra superior, inicio de sesión, selección de representado, pestañas y paneles de RR.HH.; carga /src/main.js)
vitest.config.mjs                  (Vitest + jsdom, sin paralelismo entre archivos, setup común)
eslint.config.js · .prettierrc.json (calidad: npm run lint y npm run format:check)
src/
├── main.js                        (arranque: boot({ exclusive: true }))
├── app.js                         (boot e initApp: tema, datos de prueba, inicio de sesión, representado y pestañas)
├── module-config.js               (perfil del módulo: nombre, etiquetas, acento #0f766e, bloque rrhh y empresa emisora)
├── storage.js                     (almacenamiento común en localStorage: fichas en erp_base_module:entities, validaciones)
├── styles.css                     (hoja de estilos única; ver design-system.md)
├── utils/
│   └── format.js                  (formato de pesos chilenos, fechas y porcentajes; Apéndice B)
├── components/
│   └── shell.js                   (marca, monograma del logo e identidad de la barra superior)
└── rrhh/
    ├── storage-rrhh.js            (tablas erp_rrhh:<tabla>: leer, insertar, actualizar, eliminar)
    ├── calculo/
    │   ├── README.md              (notas del motor)
    │   ├── motor.js               (motor puro de planilla, pasos 1–14, incluida la asignación familiar)
    │   ├── parametros.js          (parámetros legales y tramos de impuesto y de asignación familiar por vigencia)
    │   ├── estadisticas.js        (mediana, variación y brecha porcentual para reportes)
    │   └── rut.js                 (RUT chileno: limpieza, dígito verificador módulo 11, formato)
    ├── data/
    │   └── seed.js                (datos de prueba: 12 trabajadores, contratos, novedades, períodos, liquidaciones, feriados, cargas y vacaciones)
    ├── seguridad/
    │   ├── auth.js                (claves demo y autenticación simulada en sessionStorage)
    │   ├── session.js             (sesión: rol, usuario, representado y equipo)
    │   ├── roles.js               (matriz de permisos por rol)
    │   ├── acceso-datos.js        (datos sensibles: enmascarado, acceso y consulta auditada)
    │   └── auditoria.js           (bitácora de solo inserción)
    ├── utils/
    │   ├── trabajadores-service.js   (fichas, búsqueda, género sensible, desvinculación)
    │   ├── catalogos-service.js      (cargos, departamentos y centros de costo)
    │   ├── jefatura.js               (equipo de cada jefatura y jefatura directa)
    │   ├── contratos-service.js      (contratos, vigencias, cambios de sueldo, término)
    │   ├── alertas-service.js        (contratos por vencer y vencidos)
    │   ├── novedades-data.js         (tipos, unidades, estados y validación de novedades)
    │   ├── novedades-privacidad.js   (sin datos clínicos en licencias, Ley 21.719)
    │   ├── novedades-aprobacion.js   (permisos y transiciones de aprobación)
    │   ├── novedades-service.js      (registro por mes, superposición, licencias que continúan en meses futuros)
    │   ├── asistencia-registro.js    (registro consultable de asistencia, totales y CSV)
    │   ├── periodos.js               (modelo y rango de un período AAAA-MM)
    │   ├── periodos-service.js       (abrir, cerrar y congelar períodos; sin períodos futuros a mano)
    │   ├── parametros-service.js     (parámetros y tramos persistidos y vigentes por fecha)
    │   ├── conceptos-service.js      (conceptos de remuneración y su sensibilidad)
    │   ├── liquidacion-calculo.js    (cálculo de una liquidación con parámetros congelados)
    │   ├── liquidacion-data.js       (líneas, totales, explicación de cada línea)
    │   ├── liquidacion-estados.js    (ciclo de vida: borrador, calculada, aprobada, pagada, anulada)
    │   ├── liquidacion-service.js    (cálculo masivo del período, guardado y cambios de estado)
    │   ├── costo-empleador.js        (resumen de costo empleador)
    │   ├── empresa.js                (datos de la empresa emisora del comprobante)
    │   ├── fechas.js                 (fechas ISO: hoy local, sumar días/meses/años, meses completos)
    │   ├── limites-fechas.js         (reglas de fechas con sentido para servicios y selectores)
    │   ├── vacaciones-service.js     (saldo, días hábiles, solicitudes, aprobación, alertas)
    │   ├── feriados-service.js       (calendario de feriados)
    │   ├── cargas-service.js         (cargas familiares, edad límite, conteo para asignación)
    │   ├── reportes-service.js       (dotación, costo, horas extra, ausentismo y brecha, ocultando grupos < 5)
    │   └── resumen-metricas.js       (indicadores y series del Resumen)
    ├── components/
    │   ├── dom.js                 (helpers de DOM sin innerHTML)
    │   ├── feedback.js            (errores junto a cada campo y aviso de resultado)
    │   ├── form-panel.js          (panel lateral de formularios con aviso de cambios sin guardar)
    │   ├── pagination.js          (paginación de 25 filas)
    │   ├── tabla.js               (tabla accesible reutilizable)
    │   ├── password-toggle.js     (mostrar u ocultar la clave)
    │   ├── rol-switcher.js        (selección de representado para jefatura y trabajador)
    │   ├── trabajador-form.js     (ficha del trabajador)
    │   ├── cargas-ficha.js        (cargas familiares dentro de la ficha)
    │   ├── contrato-form.js       (formulario de contrato)
    │   ├── novedad-form.js        (formulario de novedad sin campos clínicos)
    │   ├── novedad-list.js        (listado de novedades con aprobación y rechazo)
    │   ├── registro-asistencia.js (registro de asistencia al final de la pestaña Asistencia)
    │   ├── periodo-list.js        (listado de períodos con cierre)
    │   ├── calculo-resumen.js     (resumen previo a confirmar el cálculo)
    │   ├── graficos-resumen.js    (indicadores, barras, columnas y medidor del Resumen)
    │   └── grafico-reporte.js     (gráfico de barras accesible de los reportes)
    └── views/
        ├── workspace.js           (controlador de pestañas por rol; "Planilla y liquidaciones" en una sola hoja)
        ├── rrhh-router.js         (punto de entrada y etiquetas de pestañas)
        ├── resumen-view.js        (Resumen por rol: indicadores, gráficos y alertas)
        ├── trabajadores-view.js   (Trabajadores: tabla con cargas, ficha, desvinculación y resumen)
        ├── catalogos-view.js      (Catálogos)
        ├── contratos-view.js      (Contratos)
        ├── novedades.js           (Asistencia)
        ├── periodos.js            (Períodos)
        ├── planilla.js            (cálculo de planilla, parte superior de la hoja)
        ├── liquidaciones.js       (liquidaciones, parte inferior de la hoja)
        ├── liquidacion.js         (detalle explicable e impresión de una liquidación)
        ├── vacaciones.js          (Vacaciones y feriados)
        ├── reportes.js            (Reportes)
        └── auditoria.js           (Auditoría, solo administrador/a)

tests/
├── setup/setup.js       (desactiva la carga automática de datos de prueba y prepara localStorage)
├── unit/                (23 archivos; detalle en test-plan.md)
└── integration/         (26 archivos; detalle en test-plan.md)
```

**Decisión de Estructura**: aplicación Vite con módulos JavaScript y CSS separados, persistencia en localStorage y contrato de almacenamiento aislado. `module-config.js` centraliza la configuración del módulo; el código de RR.HH. vive en `src/rrhh/`. No se crean `backup.js`, `utils/sanitize.js`, `calculo/parametros-mes.js`, simulador ni exportaciones contables: están fuera de alcance. Tampoco se crean los componentes genéricos del antiguo módulo base (formularios y listas de entidades y documentos, búsqueda genérica, campos personalizados ni panel genérico): se retiraron por no corresponder a RR.HH. y Planilla. Las cargas familiares se gestionan desde la ficha del trabajador (sin pestaña propia).

## Seguimiento de Complejidad

No se introdujeron violaciones de diseño. **Deuda explícita** rastreada:

| Violación / Deuda | Por qué es necesaria | Alternativa simple rechazada | Mitigación |
|---|---|---|---|
| Documentación `docs/rrhh.md` y artefactos de `specs/001-rrhh-planilla/` pendientes | Quality Standards exige documentar comportamiento, configuración y contratos antes de release | Publicar sin documentación | Alineados en esta revisión (T108/T116/T119) |
| Aserciones de SC-011, SC-022 y SC-028 pendientes | Los umbrales retirados no deben verificarse | Medir requisitos fuera de alcance | SC-012/020/021/023 verificados en T109/T111/T115 |

---

## Apéndice A — Diseño original del módulo RR.HH.

Contenido incorporado desde `specs/000-rrhh-planilla/plan.md` al unificar la documentación del módulo en esta carpeta. Es material de referencia histórica del diseño de RR.HH.; en caso de discrepancia prevalecen el cuerpo principal de este plan y [`spec.md`](spec.md). Las rutas se actualizaron a `specs/001-rrhh-planilla/`. Los elementos marcados históricamente (simulador, exportaciones contables/nómina, conjuntos de parámetros cargados manualmente y respaldo JSON) **no pertenecen a la versión de referencia** y no deben reimplementarse.

### A.1 Problema y propuesta de valor

**Problema.** En muchas Pymes o Empresas las remuneraciones se calculan en planillas Excel: fórmulas copiadas mes a mes, parámetros legales escritos a mano (que cambian varias veces al año), sin historial de quién modificó qué, y con datos personales y de salud guardados sin control de acceso. Los errores de cálculo generan multas, reclamos de trabajadores y diferencias con la contabilidad.

**Propuesta.** Un módulo que:

1. Centraliza la ficha del trabajador y su contrato vigente.
2. Recoge las novedades del mes con un flujo de aprobación (jefatura → RR.HH.).
3. Calcula las liquidaciones de todo un período con un clic, mostrando cada línea y su fórmula (cálculo explicable).
4. Congela el período al cerrarlo (UF, UTM, ingreso mínimo y parámetros quedan fijos) para que una liquidación pagada no cambie después.
5. Entrega a otros módulos del ERP el costo de la planilla por centro de costo y la nómina de pago.
6. Protege los datos sensibles por diseño (Ley 21.719 de Protección de Datos Personales, vigente desde el 1 de diciembre de 2026).

### A.2 Cliente y usuarios

**Cliente objetivo**: Pyme chilena de 20 a 200 trabajadores (por ejemplo, una empresa de servicios o comercio en el Gran Concepción) que hoy calcula sueldos en Excel o terceriza todo en un contador externo.

| Usuario | Necesidad principal | Qué hace en el módulo |
|---|---|---|
| **Administrador/a de RR.HH.** (usuario principal) | Mantener los datos del personal al día y pagar a tiempo y sin errores | Fichas, contratos, catálogos, parámetros legales, apertura y cierre del período |
| **Analista de remuneraciones** | Calcular la planilla rápido y poder explicar cada monto | Registra novedades, calcula y revisa liquidaciones, corrige líneas manuales con motivo |
| **Jefatura de área** | Que las horas extra y ausencias de su equipo se paguen bien | Ingresa o aprueba las novedades de su equipo (no ve sueldos) |
| **Gerencia / Finanzas** (actor externo, sin sesión) | Controlar el costo de personal | Consume reportes y totales por centro de costo; aprueba el cierre fuera del módulo |
| **Contador/a externo** (actor externo, sin sesión) | Hacer el asiento contable y las declaraciones | Consume los CSV contable y de nómina generados desde períodos cerrados |
| **Trabajador/a** (rol del MVP) | Ver su liquidación y sus datos | Consulta sus liquidaciones de períodos cerrados en modo de solo lectura |

### A.3 Pantallas, menús y herramientas

El formato exigido (página principal, acciones/menús/herramientas, documentación, análisis de escalabilidad) se cubre así:

#### A.3.1 Página principal (Panel de RR.HH.)

- **Tarjetas**: dotación activa · costo de la planilla del último período cerrado · horas extra del mes · contratos por vencer en 30 días · liquidaciones pendientes de aprobar.
- **Acciones rápidas**: Nuevo trabajador · Registrar novedad · Calcular período · Ver liquidaciones · Buscar trabajador.
- **Alertas**: período abierto con novedades sin aprobar · trabajadores sin contrato vigente · parámetro legal sin vigencia para el período.

#### A.3.2 Navegación por pestañas superiores

`Panel` · `Trabajadores` · `Contratos` · `Catálogos` · `Asistencia` · `Períodos` · `Planilla y liquidaciones` · `Vacaciones` · `Reportes` · `Auditoría` (según permisos). `Planilla` es alias de `liquidaciones`. Las pestañas de simulador, parámetros y exportaciones son históricas y no existen.

#### A.3.3 Herramientas clave

| Herramienta | Descripción |
|---|---|
| Asistente de cálculo del período | Valida novedades aprobadas y parámetros vigentes, calcula todas las liquidaciones y muestra un resumen antes de confirmar |
| Vista "¿de dónde sale este monto?" | Cada línea de la liquidación muestra su base, su tasa o fórmula y el parámetro legal usado |
| Simulador de sueldo | **Histórico / fuera de alcance**: no existe en la versión de referencia (FR-095/FR-096 retirados) |
| Validador de RUT | Comprueba el dígito verificador al ingresar el RUT |
| Selector de rol | Cambia entre roles para mostrar qué datos ve cada uno (MVP simulado) |

### A.4 Método de cálculo (motor de planilla)

Para cada trabajador con contrato cuya vigencia comprenda al menos un día del período, usando el mes comercial de 30 días del motor (`days / 30`, tope 30; ver FR-082 revisado):

| Paso | Cálculo | Parámetro / tabla |
|---|---|---|
| 1 | Sueldo proporcional = sueldoBase × díasTrabajados / 30 (tope 30) | CONTRATO, NOVEDAD (licencias y ausencias restan días) |
| 2 | Valor hora extra = sueldoBase / 30 × 7 / jornadaSemanal × 1,5 | JORNADA, RECARGO_HORA_EXTRA |
| 3 | Gratificación (art. 50) = mín(25 % × haberes imponibles; 4,75 × IMM / 12) | TOPE_GRATIF_ANUAL_IMM, IMM |
| 4 | Total imponible = sueldo + horas extra + gratificación + bonos imponibles | CONCEPTO.imponible |
| 5 | Base de cotización = mín(imponible; 90 UF) — seguro de cesantía: mín(imponible; 135,2 UF) | TOPE_IMPONIBLE_*, valorUF del período |
| 6 | AFP = base × (10 % + comisión de la AFP) | INSTITUCION_PREVISIONAL |
| 7 | Salud = base × 7 % (FONASA) o el mayor entre 7 % y el plan Isapre en UF | TASA_SALUD_LEGAL, planIsapreUF |
| 8 | Seguro de cesantía del trabajador = 0,6 % (indefinido) o 0 % (plazo fijo) | TASA_AFC_* |
| 9 | Base tributable = imponible − AFP − salud (tope 7 %) − cesantía | — |
| 10 | Impuesto único = base × factor − rebaja, según el tramo en UTM | TRAMO_IMPUESTO, valorUTM |
| 11 | Descuentos voluntarios (anticipos, cuota sindical, etc.), con tope del 15 % de la remuneración | TOPE_DESC_VOLUNTARIOS |
| 12 | **Líquido** = haberes − descuentos − impuesto | — |
| 13 | Aportes del empleador = cesantía (2,4 % / 3,0 %) + aporte previsional de la reforma (3,5 % desde agosto 2026) + mutual | APORTE_EMP_*, MUTUAL |
| 14 | Costo empleador = haberes + aportes | — |

**Caso de prueba histórico — no usar sin recalcular con mes comercial de 30 días en T044/T049**. Contrato indefinido, sueldo base $1.200.000, jornada de 42 h, 5 horas extra, colación $50.000, movilización $40.000, AFP con comisión de 1,27 % (ejemplo), FONASA, IMM $553.553, UTM $71.649:

| Concepto | Monto |
|---|---|
| Sueldo base | 1.200.000 |
| Horas extra (5 × 10.000) | 50.000 |
| Gratificación (tope 4,75 IMM / 12) | 219.115 |
| **Total imponible** | **1.469.115** |
| Colación + movilización (no imponibles) | 90.000 |
| **Total haberes** (`subtotal`) | **1.559.115** |
| AFP 11,27 % | −165.569 |
| Salud 7 % | −102.838 |
| Seguro de cesantía 0,6 % | −8.815 |
| **Total descuentos** (`discount`) | **−277.222** |
| Base tributable (16,64 UTM → tramo 4 %) | 1.191.893 |
| Impuesto único (`taxAmount`) | −8.985 |
| **Líquido a pagar** (`totalAmount`) | **1.272.908** |
| Aportes del empleador (2,4 % + 3,5 % + 0,93 %) | 100.341 |
| **Costo empleador** | **1.659.456** |

Reglas de redondeo: cada línea se redondea al peso, y los totales se obtienen sumando las líneas ya redondeadas, para que lo impreso siempre cuadre.

### A.5 Integración con otros módulos del ERP

| Módulo | Qué entrega RR.HH. | Llave compartida |
|---|---|---|
| Contabilidad | **Fuera de alcance**: no se genera asiento contable ni CSV contable (FR-101–FR-104 retirados) | — |
| Finanzas / Tesorería | **Fuera de alcance**: no se genera nómina de pago ni se usa `PERIODO.fechaPago` (FR-104 retirado) | — |
| Proyectos / Control de gestión | Costo empleador por centro de costo y por período | `centroCosto` |

Los únicos formatos CSV vigentes son el registro de asistencia de US3 (`registro_asistencia_YYYY-MM-DD.csv`, FR-117) y los reportes exportables definidos en `spec.md`; no hay contrato de exportación contable/nómina.

### A.6 Riesgos de datos y sesgos

#### A.6.1 Datos sensibles (Ley 21.719)

| Riesgo | Medida en el diseño |
|---|---|
| Datos de salud (licencias médicas) | Solo se guardan tipo y días; **está prohibido registrar diagnósticos** (validación en el formulario y en la observación) |
| Afiliación sindical revelada por el descuento de cuota sindical | `CONCEPTO.esSensible = true` → solo RR.HH. ve esa línea y cada consulta queda en la auditoría |
| Datos bancarios y RUT | Clasificados como confidenciales; ocultos para jefaturas y gerencia |
| Información en `localStorage` sin cifrar | El MVP usa **solo datos ficticios** (seed). Para producción se documenta la necesidad de servidor, cifrado y autenticación |
| Uso de un dato para otra finalidad | Consentimiento por finalidad; `genero` se usa solo para reportes agregados de equidad |
| Exceso de datos | Minimización: no se piden estado civil, religión, foto ni otros datos que no sirven para remunerar |
| Cambios no autorizados | Bitácora de solo inserción que guarda qué campos cambiaron (`camposModificados`), quién y cuándo; no almacena valores anterior/nuevo ni marcas `[REDACTADO]` |

#### A.6.2 Sesgos

| Sesgo posible | Medida |
|---|---|
| Brecha salarial de género escondida en los promedios | Reporte por cargo (no global), con medianas; se oculta si un grupo tiene menos de 5 personas para no identificar a nadie |
| Bandas salariales que copian desigualdades históricas | Referencia histórica fuera de alcance; esta versión no define bandas salariales ni alertas asociadas |
| Indicador de ausentismo que castiga maternidad o enfermedad | El ausentismo cuenta solo ausencias injustificadas; licencias y permisos legales se muestran aparte y nunca en rankings |
| Decisiones automáticas sobre personas | El módulo **no** puntúa ni recomienda despidos ni aumentos; solo calcula lo que la ley y el contrato determinan, y cada monto es explicable |
| Formularios que excluyen identidades | Género con "No binario" y "Prefiere no informar" |
| Edad o nacionalidad usadas para discriminar | Se usan solo para validaciones legales (edad mínima, art. 19 CT) y no aparecen en filtros de reportes |

#### A.6.3 Riesgos del proyecto

| Riesgo | Mitigación |
|---|---|
| Errores de cálculo legal | Casos de prueba de referencia en `tests/unit/` y `tests/integration/`; parámetros con fuente citada. El simulador público citado históricamente no está integrado |
| Parámetros que cambian durante el semestre (IMM en enero 2027, aporte del empleador) | Valores y tramos versionados por fecha en `src/rrhh/data/seed.js`, resueltos por `parametros-service.js` y congelados al cerrar; sin pantalla de carga manual |
| Alcance demasiado grande | P1 cerrado antes del 20-nov; P2 solo si P1 está probado |

### A.7 Cronograma y organización del grupo

| Fase | Fechas | Entregable |
|---|---|---|
| 0. Diseño | hasta jue 22-oct, 15:00 | **MER (data-model.md + imagen) y plan.md** — revisión intermedia |
| 1. Especificación | 23-oct → 2-nov | `spec.md` con historias de usuario y criterios de aceptación (`/speckit.specify`, `/speckit.clarify`), `research.md`, `contracts/` |
| 2. Tareas y base de datos | 3-nov → 9-nov | `tasks.md` (`/speckit.tasks`), `module-config.js`, `storage-rrhh.js`, datos iniciales |
| 3. Planilla | 10-nov → 20-nov | Motor de cálculo con pruebas, períodos, novedades, liquidaciones e impresión |
| 4. Panel, reportes y gobierno de datos | 21-nov → 26-nov | Panel, reportes, roles, auditoría, P2 si alcanza |
| 5. Cierre | 27-nov → semana del 30-nov | README con instrucciones, MER final, demo con datos ficticios, ensayo de la presentación de 5 minutos |

| Línea de trabajo | Responsable |
|---|---|
| Fichas, contratos y catálogos (F1–F3) | Rodrigo y Benjamín |
| Parámetros legales y motor de cálculo (F4, F7) | Vicente |
| Períodos, novedades, liquidaciones e impresión (F5, F6, F8, F9) | Constanza y Yelena |
| Panel, reportes, roles y auditoría (F10, F11, P2) | Karla |

Las decisiones se registran como *issues* de GitHub (una por decisión de diseño) y cada línea de trabajo usa su propia rama y *pull request* hacia `main`.

### A.8 Criterios de aceptación del MVP

1. Se puede crear un trabajador con contrato y calcular su liquidación de un período con el resultado del caso de referencia (sección A.4), cuadrado al peso.
2. Un período cerrado no permite editar liquidaciones ni novedades.
3. Un conjunto de parámetros legales cargado para otro mes/año afecta solo a los períodos posteriores; el conjunto ya usado permanece bloqueado.
4. Un trabajador con liquidaciones pagadas no se puede eliminar, solo dar de baja.
5. Con el rol "Jefatura" no se ven sueldos, datos bancarios ni conceptos sensibles.
6. Toda edición, anulación o consulta de datos sensibles queda en la auditoría.
7. `npm test` pasa con las pruebas del motor y de los flujos principales.

### A.9 Fuentes de los parámetros legales

Ley 21.830 (ingreso mínimo), Superintendencia de Pensiones (tope imponible, reforma Ley 21.735), Ley 21.561 (jornada de 40 horas), Ley 21.719 (protección de datos personales), Código del Trabajo (arts. 19, 31, 32, 47, 50, 58, 159–161), SII (tramos del impuesto único). Los valores se verifican en Previred y el SII antes de la demo.

## Apéndice B — Utilidades de formato (`src/utils/format.js`)

Comportamiento vigente de las funciones puras de formato usadas por la interfaz:

| Utilidad | Entrada | Salida / regla exacta |
|---|---|---|
| `formatMoney(value)` (`src/utils/format.js:2-9`) | `Number(value)` | Devuelve `—` si no es finito; redondea con `Math.round`, usa `-` delante de `$` para negativos, agrupa miles con `.` y devuelve `${sign}$${digits}` (p. ej., `$1.200.000`). |
| `formatDate(value)` (`src/utils/format.js:12-18`) | ISO `YYYY-MM-DD`, `Date` u otro valor | Devuelve `—` para valores vacíos o no parseables; para `Date` usa `toISOString().slice(0, 10)`; para texto aplica `/^(\d{4})-(\d{2})-(\d{2})/` y devuelve `dd/mm/yyyy`. |
| `trimDecimal(value)` (`src/utils/format.js:20-25`) | Número ya validado como finito | Aplica `toFixed(2)`, elimina ceros finales y reemplaza `.` por `,`; se usa internamente por porcentajes y factores. |
| `formatPercent(value)` (`src/utils/format.js:28-32`) | Fracción, p. ej. `0.105` | Devuelve `—` si no es finito; multiplica por 100 y aplica `trimDecimal`, p. ej. `10,5%`. |
| `formatFactor(value)` (`src/utils/format.js:35-39`) | Factor, p. ej. `1.5` | Devuelve `—` si no es finito; aplica `trimDecimal`, p. ej. `1,5`. |

Estas utilidades no mutan los datos ni dependen de `Intl`; centralizan el formato chileno de moneda, fecha, porcentaje y factor para que tablas, liquidaciones y comprobantes imprimibles usen presentación consistente.
