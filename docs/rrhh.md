# Módulo de Recursos Humanos y Planilla

**Funcionalidad**: `001-rrhh-planilla` | **Actualizado**: 2026-11-29
**Fuentes**: `specs/001-rrhh-planilla/spec.md`, `plan.md`, `data-model.md`, `contracts/entity-storage.md`, `quickstart.md`, `tasks.md`, `checklists/visual.md`.

## 1. Alcance y arquitectura

Módulo de Recursos Humanos y Planilla. Aplicación web Vite (HTML/CSS/JS). Persistencia local (`localStorage`). **Modo RR.HH.-only**: no se muestran pantallas base genéricas del ERP en el flujo principal. Tras **inicio de sesión con rol y clave demo** se muestra un espacio de trabajo **sin barra lateral**, con pestañas superiores y una pestaña **Resumen** con alertas de contratos por vencer.

- Código: `src/rrhh/`, configuración `src/module-config.js`.
- Trabajadores y liquidaciones: `erp_base_module:entities` / `erp_base_module:documents`; resto: prefijo `erp_rrhh:*`.
- Líneas de liquidación: `erp_rrhh:lineas-liquidacion`.
- Inventario real: 10 pestañas — Resumen, Trabajadores, Contratos, Catálogos, Asistencia, Períodos, Planilla y liquidaciones, Vacaciones, Reportes, Auditoría. `Asistencia` es la etiqueta visible de la pestaña interna `novedades`; `planilla` es solo alias interno de `liquidaciones`. No existen pestañas de simulador, parámetros ni exportaciones contables/nómina.
- Fuera de alcance de la versión de referencia: US9 (simulador), US11 (exportaciones contables/nómina), FR-060 (respaldo JSON) y sus tareas asociadas. Están documentados como retirados en `spec.md` y `tasks.md`; no deben ejecutarse.

## 2. Configuración y acceso

`src/module-config.js` define nombre del módulo, etiquetas y datos de empresa emisora.

**Login demo (sin backend):** el usuario ingresa **rol** y **clave**. Tras un login válido se crea sesión en el navegador; existe **Cerrar sesión** en el encabezado. Para **cambiar de rol** debe cerrar sesión e iniciar sesión de nuevo.

| Rol | Clave |
|---|---|
| `administrador` | `admin123` |
| `analista` | `analista123` |
| `jefatura` | `jefatura123` |
| `trabajador` | `trabajador123` |

La matriz de `src/rrhh/seguridad/roles.js` declara 6 perfiles, pero solo estas 4 credenciales son funcionales.

**Representado:** si el rol es **Jefatura** o **Trabajador**, se solicita elegir el **Trabajador representado** según corresponda (equipo para jefatura; propio histórico/cerrado según reglas) antes de operar con alcance restringido.

## 3. Modelo y claves de almacenamiento

| Entidad | Clave | Estados / notas |
| --- | --- | --- |
| Trabajador | `erp_base_module:entities` | Activo / Desvinculado |
| Liquidación | `erp_base_module:documents` | Borrador / Calculada / Aprobada / Pagada / Anulada |
| Contrato | `erp_rrhh:contratos` | Vigente / Vencido / Terminado |
| Período | `erp_rrhh:periodos` | Abierto / Calculado / Cerrado; snapshot en `parametrosCongelados` al cerrar |
| Novedad | `erp_rrhh:novedades` | Pendiente / Aprobada / Rechazada / Anulada |
| Concepto | `erp_rrhh:conceptos` | Catálogo de haberes y descuentos |
| Parámetro legal | `erp_rrhh:parametros` | Vigente por fecha (`vigenciaDesde`/`vigenciaHasta`) |
| Tramo impuesto | `erp_rrhh:tramos-impuesto` | Vigente por fecha |
| Tramo asignación familiar | `erp_rrhh:tramos_asignacion` | Vigente por fecha (US8) |
| Solicitud de vacación | `erp_rrhh:solicitudes-vacacion` | Recalculable al agregar feriados (US7) |
| Feriado | `erp_rrhh:feriados` | Fecha y resolución |
| Carga familiar | `erp_rrhh:cargas-familiares` | RUT vigente único; aviso por edad (US8) |
| Líneas liquidación | `erp_rrhh:lineas-liquidacion` | Base, tasa/fórmula y parámetro aplicado |
| Auditoría | `erp_rrhh:auditoria` | Solo inserción; `resetAuditoria()` solo en carga del dataset de prueba |

Detalle: `specs/001-rrhh-planilla/data-model.md`.

## 4. Roles y permisos (resumen)

| Rol | Pestañas | Acceso (resumen) |
| --- | --- | --- |
| Administrador/a RR.HH. | 10 | Gestión amplia, cierre, bitácora y control de carga del dataset de prueba; sin respaldo JSON |
| Analista remuneraciones | 9 | Fichas/catálogos/contratos/novedades/períodos/cálculo y consulta liquidaciones; no cierra; no aprueba/rechaza; sin bitácora ni control de carga |
| Jefatura | 8 | Datos básicos del equipo, asistencia y novedades del equipo (aprueba/rechaza las que no registró); sin Períodos, Auditoría, sueldos base ni liquidaciones de terceros |
| Trabajador | 3 | Resumen (Mi contrato y Mis vacaciones y cargas), Planilla y liquidaciones, Vacaciones; solo sus liquidaciones de períodos cerrados, históricas incluidas |

La interfaz aplica **ocultamiento proactivo** de lo no permitido; accesos directos denegados muestran mensaje sin revelar contenido protegido. Las restricciones se aplican también en la capa de servicios.

## 5. Flujos funcionales

- **US1**: fichas con RUT normalizado y código único; catálogos sin eliminación; desactivación irreversible, bloqueada por novedades Pendientes, con término de contrato y cascada de jefatura.
- **US2**: contratos con vigencia, máximo uno vigente y sin solapamientos; sin estado “cancelado”; alertas a 30 días; cambios por nuevo registro; término automático al desvincular.
- **US3**: novedades con split mensual atómico; licencia médica sin diagnóstico; segregación de funciones; solo Pendientes se editan/anulan; rechazo con motivo; auditoría. Incluye el registro consultable de **Asistencia** y su exportación CSV (`registro_asistencia_YYYY-MM-DD.csv`, FR-117).
- **US4**: período por mes/año; cálculo proporcional sobre **mes comercial de 30 días** (tope 30) con contratos cuya vigencia comprenda al menos un día del período y novedades aprobadas; resumen de excluidos; recálculo idempotente; cierre que congela los parámetros vigentes (`parametrosCongelados`); redondeo por línea y totales por suma. No hay campo `fechaPago` en el período ni estado de desactualización (FR-081 retirado).
- **US5**: explicación por línea con base, tasa/factor, fórmula y parámetro con su vigencia; comprobante carta/A4, máximo dos páginas, sin controles y con identificación de la empresa.
- **US6**: auditoría append-only con retención de 6 años, filtros, intentos denegados, `camposModificados` sin valores anterior/nuevo ni `[REDACTADO]`. Única excepción: `loadSeedData()` invoca `resetAuditoria()` al cargar/restaurar el dataset de prueba (FR-060a/DC-SPEC-002). Sin auditoría de ingreso ni de salida.
- **US7**: solicitudes de vacaciones y feriados; recálculo de días hábiles y saldo al agregar feriados en el rango.
- **US8**: cargas familiares dentro de la ficha del Trabajador, RUT vigente único, aviso con 30 días de anticipación al cumplir la edad límite y asignación familiar por tramos vigentes.
- **US10**: reportes de gestión y equidad derivados de períodos cerrados, con umbral de privacidad para brecha salarial por cargo.
- **US12**: tramos y valores legales versionados por fecha en el dataset semilla, resueltos por `src/rrhh/utils/parametros-service.js`; sin carga manual ni conjuntos mensuales.

### Buscador de Trabajadores

El listado usa un selector **Buscar por:** con cuatro criterios excluyentes, de modo que los campos no se cruzen entre sí:

- **Nombre** (predeterminado): prefijo del nombre completo desde el primer carácter (`c` → `ca` → `camila s`). No coincide con apellidos sueltos, RUT, código ni cargo.
- **RUT**: prefijo del RUT normalizado desde el primer dígito (acepta puntos y guion).
- **Código**: prefijo del código desde el primer carácter.
- **Cargo**: desplegable con los cargos activos y la opción “Todos los cargos” por defecto; filtra al instante al seleccionar.

Al cambiar de criterio se limpia la consulta anterior. El alcance por rol se conserva: Jefatura ve solo a su equipo; Admin/Analista ve toda la empresa.

### Datos de prueba (seed)

`src/rrhh/data/seed.js` carga **12 trabajadores** (`TR-001`–`TR-012`), 12 contratos, 13 catálogos, 3 períodos (`2026-08` cerrado con liquidaciones pagadas, `2026-09` calculado y `2026-10` abierto) y 10 liquidaciones de `2026-09`. Ana Rivas Molina y Luis Herrera Pavez son las dos jefaturas: tienen 3 y 4 personas asignadas mediante `jefeId`, respectivamente, para probar el alcance de Jefatura.

Los nombres incluyen grupos con inicial compartida (`Claudia`/`Carlos`/`Cristóbal`, `Marta`/`Mauricio`/`Marcela`) y cargos variados para ejercitar el buscador por criterio. Diego Valenzuela está desvinculado (filtro de inactivos) y Marcela Ruiz tiene un contrato a plazo fijo que vence 12 días después de la carga, de modo que **Resumen** siempre muestra una alerta activa. Las liquidaciones nuevas cubren los estados `borrador`, `aprobada` y `pagada`; las tres originales permanecen en `calculada`.

El control **Cargar/Restaurar Datos de Prueba** pide confirmación explícita con el mensaje: `Esto reemplazará los datos de RR.HH. de ejemplo por el dataset de prueba, incluidos catálogos, contratos, liquidaciones y períodos, y reiniciará la bitácora de auditoría. ¿Continuar?`. Es el único mecanismo de restauración; no hay `exportBackup()`/`importBackup()`.

## 6. Contratos públicos

- **Storage**: operaciones `load*`, `save*`, `add*`, `update*`; `getEntityId`, `loadEntities`, `saveLiquidaciones`, `loadLiquidaciones`, `saveLineas`, `listLineas`. La vía genérica rechaza borrar Trabajadores y Liquidaciones con `TRABAJADOR_RRHH_NO_ELIMINABLE` / `LIQUIDACION_RRHH_NO_ELIMINABLE`.
- **Períodos y parámetros**: `cerrarPeriodo`, `listParametros`, `parametrosVigentes`, `obtenerParametro`, `congelarParametrosDeFecha`, `listTramosAsignacion`, `tramosAsignacionVigentes`. No hay `getConjuntoPorMes` ni `parametros-mes`.
- **Auditoría**: `registrarAuditoria(registro)` es de solo inserción; `editarAuditoria`/`eliminarAuditoria` lanzan error. Guarda usuario, rol, fecha, acción, registro afectado y nombres de campos en `camposModificados`; rechaza edición/eliminación y aborta la operación si falla la escritura.
- **Asistencia**: `consultarRegistroAsistencia`, `asistenciaCsv` y `registrarExportacionAsistencia` (CSV UTF-8 con BOM, separador `;`, auditoría `exportar`/`registro-asistencia`). No hay contrato de exportación contable ni de nómina.
- Detalle: `specs/001-rrhh-planilla/contracts/entity-storage.md`.

## 7. Criterios de rendimiento

- **SC-012**: comprobante impreso/PDF en menos de 30 segundos.
- **SC-015**: montos coincidentes y máximo dos páginas.
- **SC-020**: auditoría reconstruible en menos de 5 minutos.
- **SC-021**: al menos 95% de pruebas de acceso confirman que datos ocultos no son recuperables por UI o enlaces directos.
- **SC-023 (revisado)**: cálculo de hasta **200 Trabajadores** en 10 segundos o menos, evidencia en `tests/integration/rrhh-rendimiento.test.js`.
- Retirados: SC-011 (explicación en menos de 1 segundo), SC-022 (respaldo/restauración), SC-026 y SC-028. SC-030 se reformuló como cobertura documental por historia de la versión de referencia.

## 8. Estado y brechas

Los artefactos de `specs/001-rrhh-planilla/` están alineados con el código de referencia. `tasks.md` tiene 0 tareas pendientes: `[X]` significa implementado o explícitamente fuera de alcance. US9, US11, FR-060, FR-081, FR-095, FR-096, FR-101–FR-104, SC-022, SC-026 y SC-028 están retirados y no deben ejecutarse. SC-030 quedó reformulado; FR-117–FR-120 y DC-SPEC-001/DC-SPEC-002 quedaron incorporados.

Brecha conocida: `npm run format:check` no pasa en `src/rrhh/views/trabajadores-view.js` y `tests/integration/rrhh-vacaciones-cargas-reportes.test.js`. No se autoformateó el código para preservar la versión de referencia; el resto de la verificación está en verde. El checklist visual SC-030/SC-031 está en `specs/001-rrhh-planilla/checklists/visual.md`.

## 9. Verificación de calidad

Ejecutada el 2026-11-29 desde la raíz del repositorio:

| Comando | Resultado |
| --- | --- |
| `npm run lint` | OK, sin errores ni advertencias |
| `npm run format:check` | **FAIL**: 2 archivos con diferencias de Prettier (ver sección 8) |
| `npm run test:run` | OK, 49/49 archivos y 402/402 pruebas |
| `npm run build` | OK, build de producción generado en `dist/` |

No se ejecutó `/speckit.implement`, no se hicieron commits ni se ejecutaron hooks `git` pre/post analyze.
