# Contrato de Almacenamiento: Recursos Humanos y Planilla

## Propósito

La aplicación guarda los datos del módulo de Recursos Humanos y Planilla localmente en el navegador usando `localStorage`.

## Ficha del Trabajador — clave `erp_base_module:entities`

Las fichas de los Trabajadores se guardan en el almacenamiento común de la aplicación (`src/storage.js`). Cada ficha incluye:

- `id`: cadena única
- `entity_id`: cadena única, generada automáticamente, usada para vincular contratos, novedades, liquidaciones y demás tablas del módulo
- `name`: nombre legal completo, no vacío
- `code`: número de ficha, no vacío
- `taxId`: RUT con dígito verificador
- `email`: correo con formato válido cuando está presente
- `phone`, `address`, `description`: cadenas opcionales
- `category`: código del departamento
- `targetDate`: fecha de término del contrato vigente (YYYY-MM-DD) cuando corresponde
- `paymentTerms`: forma de pago
- `createdAt` y `updatedAt`: marcas de tiempo ISO
- Campos propios de RR.HH. (`fechaIngreso`, `fechaNacimiento`, `estadoLaboral`, `afp`, `sistemaSalud`, `banco`, `numeroCuenta`, etc.), detallados en `data-model.md`.

Operaciones: `loadEntities()` devuelve todas las fichas y `saveEntities(entities)` persiste la lista completa.

Validación:

- Una ficha sin `name` o `code` debe rechazarse antes de la persistencia.
- Un `email` presente debe tener formato de correo válido.
- El `entity_id` se genera automáticamente y es único.
- Las operaciones preservan el orden de la lista y actualizan las marcas de tiempo.
- Las fichas de Trabajadores no se eliminan: se desactivan según la Historia de Usuario 1.

## Tablas del módulo RR.HH. y Planilla

Las demás tablas del módulo usan las mismas garantías de identidad, marcas de tiempo e integridad referencial, bajo el prefijo `erp_rrhh:*`. El detalle del MER está en `specs/001-rrhh-planilla/data-model.md`.

### Claves y operaciones

- `erp_rrhh:contratos`: `loadContratos()`, `saveContratos()`, `addContrato()`, `updateContrato()`, `deleteContrato()`, `getContratoVigente(entityId, fecha)`.
- `erp_rrhh:periodos`: `loadPeriodos()`, `savePeriodos()`, `addPeriodo()`, `updatePeriodo()`, `cerrarPeriodo(periodoId, usuario)`, `getPeriodo(anio, mes)`.
- `erp_rrhh:novedades`: `loadNovedades()`, `saveNovedades()`, `addNovedad()`, `updateNovedad()`, `deleteNovedad()`, `listNovedadesPorPeriodo(periodoId)`, `listNovedadesAprobadas(periodoId)`.
- `erp_rrhh:conceptos`: `loadConceptos()`, `saveConceptos()`, `addConcepto()`, `updateConcepto()`.
- `erp_rrhh:parametros`, `erp_rrhh:tramos-impuesto` y `erp_rrhh:tramos_asignacion`: `listParametros()`, `parametrosVigentes(fecha)`, `congelarParametrosDeFecha(fecha)`, `listTramosAsignacion()` y `tramosAsignacionVigentes(fecha)`. No hay conjunto mensual ni `erp_rrhh:parametros-mes`.
- `erp_rrhh:solicitudes-vacacion`: `loadSolicitudesVacacion()`, `addSolicitudVacacion()`, `updateSolicitudVacacion()`, `recalcularPorFeriado(feriadoId)`.
- `erp_rrhh:feriados`: `loadFeriados()`, `addFeriado()`, `esFeriado(fecha)`.
- `erp_rrhh:cargas-familiares`: `loadCargasFamiliares()`, `addCargaFamiliar()`, `updateCargaFamiliar()`, `listCargasPorEdad(fechaReferencia)`.
- `erp_rrhh:liquidaciones` y `erp_rrhh:lineas-liquidacion`: `loadLiquidaciones()`, `saveLiquidaciones()`, `addLiquidacion()`, `updateLiquidacion()`, `getLiquidacion(entityId, periodoId)`, `saveLineas()`, `listLineas(liquidacionId)`.
- `erp_rrhh:auditoria`: `registrarAuditoria(registro)` de solo inserción; `editarAuditoria`/`eliminarAuditoria` lanzan error. Registra consultas/cambios de datos sensibles, cambios de rol, accesos denegados y exportación de asistencia. `loadSeedData()` llama a `resetAuditoria()` al cargar/restaurar el dataset de prueba (FR-060a); no hay respaldo JSON.

### Invariantes

- Toda novedad, contrato y liquidación debe referenciar un `entity_id` existente.
- Una liquidación pertenece a exactamente un trabajador y un período; no puede haber duplicados para el mismo par.
- Solo novedades aprobadas se incluyen en el cálculo; las pendientes o rechazadas se excluyen y se informan.
- Un período cerrado es de solo lectura: no se recalculan liquidaciones ni se modifican novedades.
- Cada línea conserva el snapshot del parámetro legal usado (código, valor aplicado, vigencia y fuente).
- Al calcular se persiste primero la liquidación y luego sus líneas; si falla una escritura, no debe quedar una liquidación sin líneas.
- La eliminación de un trabajador sin liquidaciones cerradas elimina en cascada contratos, novedades y liquidaciones; con liquidaciones aprobadas o pagadas solo se permite baja lógica.
- La auditoría registra cálculo, aprobación, pago, anulación y consultas de datos sensibles con nombres de campos en `camposModificados`; no almacena valores anteriores/nuevos ni marcas `[REDACTADO]`.
- Los parámetros legales y tramos resuelven por fecha y se congelan al cerrar el período (`parametrosCongelados`); no hay conjuntos mensuales inmutables (US12 revisado).
- Una solicitud de vacaciones recalcula sus días hábiles y saldo al agregar un feriado en el rango, y registra el cambio en auditoría (US7).
- Una carga familiar con RUT duplicado vigente se rechaza; las cargas que alcanzan la edad límite generan aviso con 30 días de anticipación (US8).
- El único CSV es el registro de asistencia de US3: no exige período cerrado, no muta registros y deja auditoría `exportar`/`registro-asistencia` (FR-117). No hay exportaciones contables ni de nómina (US11 fuera de alcance).

### Eliminación por la vía genérica

La vía genérica de `src/storage.js` rechaza la eliminación de registros que pertenecen al módulo RR.HH.; desde esa pantalla no se eliminan ni en cascada. El error se lanza con el código en `error.code`:

- `deleteEntity(id)` lanza `TRABAJADOR_RRHH_NO_ELIMINABLE` cuando la entidad detectada es un Trabajador (`isTrabajadorEntity`), con el mensaje `Los Trabajadores se gestionan en RR.HH. y no se eliminan desde la pantalla genérica.`
- `deleteEntity(id)` lanza `LIQUIDACION_RRHH_NO_ELIMINABLE` cuando el `id` corresponde a una Liquidación (`isLiquidacionRecord`) aunque ya no exista la ficha genérica; `deleteDocument(id)` lanza el mismo código cuando el documento es una Liquidación (`isLiquidacionDocument`) o cuando el `id` se reconoce como liquidación, con el mensaje `Las Liquidaciones se gestionan en RR.HH. y no se eliminan desde la pantalla genérica.`
- La baja de Trabajadores y el ciclo de vida de Liquidaciones se gestionan en los servicios de RR.HH. (`desactivarTrabajador`, `cambiarEstadoLiquidacion`), no mediante `deleteEntity` ni `deleteDocument`.

## Contrato de Exportación CSV de Asistencia (FR-117)

La versión de referencia no incluye respaldo/restauración JSON (FR-060 retirado) ni exportaciones contables/nómina (US11 y FR-101–FR-104 retirados). El control disponible es la carga/restauración del dataset de prueba (FR-060a), que reemplaza los datos y reinicia la bitácora tras confirmación; no es un respaldo exportable.

- **Archivo**: `registro_asistencia_YYYY-MM-DD.csv` (fecha ISO de hoy).
- **Codificación**: UTF-8 con BOM (`\uFEFF`), separador `;`, filas terminadas en `\r\n`; las celdas con `;`, `"`, `\r` o `\n` se entrecomillan duplicando comillas.
- **Encabezados**: `trabajador`, `rut`, `periodo`, `tipo`, `cantidad`, `unidad`, `fecha_inicio`, `fecha_fin`, `estado`, `registrado_por`, `motivo_rechazo`.
- **Alcance**: historial filtrable de novedades de todos los períodos, sin exigir período cerrado. Lo consultan `administrador`, `analista` y `jefatura` (esta última solo su equipo); el Trabajador no tiene acceso.
- **Auditoría**: `registrarExportacionAsistencia()` registra `accion: 'exportar'`, `tabla: 'novedades'`, `registroId: 'registro-asistencia'` y la cantidad de filas. No modifica datos operativos.

## Contradicciones detectadas

- DC-ES-001: el invariante "La eliminación de un trabajador sin liquidaciones cerradas elimina en cascada contratos, novedades y liquidaciones" no se modifica, pero `src/storage.js` ya no implementa esa cascada desde la vía genérica: `deleteEntity(id)` y `deleteDocument(id)` rechazan con `TRABAJADOR_RRHH_NO_ELIMINABLE` y `LIQUIDACION_RRHH_NO_ELIMINABLE`. La baja lógica de Trabajadores y el cambio de estado de Liquidaciones siguen siendo la vía RR.HH.
- DC-ES-002: los contratos de respaldo JSON y de exportación CSV contable/nómina se retiran porque `src/backup.js` y `src/rrhh/utils/exportaciones-service.js` no existen en la versión de referencia. El único CSV vigente es el registro de asistencia (FR-117).
