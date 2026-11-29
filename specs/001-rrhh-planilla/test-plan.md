# Catálogo de pruebas: Módulo de Recursos Humanos y Planilla

**Propósito**: describir, archivo por archivo y caso por caso, la batería de pruebas automatizadas que acompaña al MVP, de modo que una implementación regenerada desde estos specs reproduzca **las mismas pruebas** y no un subconjunto. Materializa SC-030: todas las historias incluidas (US1–US8, US10 y US12) cuentan con pruebas automatizadas que pasan con `npm run test:run`.

**Total esperado**: 49 archivos de prueba y 407 casos (`it`/`test`), todos en verde con `npm run test:run`.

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
| `tests/integration/workspace-shell.test.js` | Integración | Transversal (infraestructura, configuración, interfaz común) | 7 |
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
| `tests/unit/rrhh-seed.test.js` | Unitaria | Transversal (infraestructura, configuración, interfaz común) | 11 |
| `tests/unit/rrhh-seguridad.test.js` | Unitaria | US6 | 15 |
| `tests/unit/rrhh-trabajadores.test.js` | Unitaria | US1 | 13 |
| `tests/unit/rrhh-vacaciones.test.js` | Unitaria | US7 | 16 |
| `tests/unit/storage.test.js` | Unitaria | Transversal (infraestructura, configuración, interfaz común) | 34 |
| `tests/unit/utils-format.test.js` | Unitaria | Transversal (infraestructura, configuración, interfaz común) | 3 |
| **Total** | | | **407** |

## Casos por archivo

Cada viñeta es un caso que debe existir con esa intención (el título puede variar levemente). Los grupos en negrita corresponden a bloques `describe`.

### `tests/integration/login-flow.test.js`

Historia: US6 · 10 caso(s).

- **Flujo de inicio de sesión (demo)**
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

- **US6 - auditoría automática de consultas y cambios sensibles**
  - audita cada creación y cambio de estado con actor, rol, fecha y registro
  - audita las lecturas sensibles de sueldos, cuentas bancarias y cuotas sindicales
  - audita los intentos denegados sin guardar valores sensibles
  - rechaza editar o eliminar registros de auditoría
  - muestra la bitácora en Auditoría y filtra por tabla
  - niega la vista de auditoría a un rol sin permiso
  - pagina la bitácora en 25 registros y usa la grilla de 6 columnas
  - muestra la fecha y hora de auditoría en hora local

### `tests/integration/rrhh-calculo-periodo.test.js`

Historia: US4 · 9 caso(s).

- **US4 - cálculo de planilla de un período**
  - calcula una liquidación por trabajador con contrato vigente
  - usa solo novedades aprobadas e ignora las pendientes o rechazadas
  - bloquea el cálculo mientras existan novedades pendientes
  - reemplaza el cálculo anterior en vez de duplicarlo
  - marca el período como calculado
  - niega el cálculo a los roles sin permiso
  - excluye a los trabajadores cuyo contrato no cubre el período
  - incluye un contrato terminado que cubrió parte del período
  - rechaza el cálculo cuando el RUT de un trabajador es inválido

### `tests/integration/rrhh-cierre-periodo.test.js`

Historia: US4 · 6 caso(s).

- **US4 - cierre del período, valores congelados e historial de solo lectura**
  - congela UF, UTM, IMM y la copia completa de los parámetros legales
  - bloquea el recálculo y los cambios de estado después del cierre
  - mantiene intactas las liquidaciones tras cerrar y agregar parámetros
  - no permite reabrir ni recalcular un período cerrado
  - rechaza cerrar un período que ya está cerrado
  - rechaza un período inválido antes de guardarlo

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

- **US4 - aprobación, pago, anulación y trazabilidad de liquidaciones**
  - aprueba y paga una liquidación calculada con actor y marcas de tiempo
  - rechaza las transiciones inválidas
  - anula una liquidación calculada con motivo obligatorio
  - registra usuario, rol y acción en cada cambio de estado y lectura sensible
  - recorre el mismo ciclo de vida desde la vista de la liquidación
- **UI de cálculo de planilla**
  - mantiene resultados y feedback en Planilla y no navega automáticamente tras calcular
  - navega a Liquidaciones solo al pulsar el botón explícito con el período elegido
  - entrega pendingPayload como initialPeriodo al renderer de Liquidaciones
  - usa grilla de 5 columnas y paginador en Planilla
  - pagina Liquidaciones a 25 y conserva el foco al paginar y filtrar
  - mantiene el detalle como hermano de la fila activa y lo reemplaza al elegir otra (T129)

### `tests/integration/rrhh-liquidacion-edge-cases.test.js`

Historia: US4 · 7 caso(s).

- **US5 - casos límite de explicación e impresión**
  - muestra el motivo de una línea manual en vez de una fórmula, sin omitir la línea
  - conserva una línea sin parámetro legal y muestra una advertencia clara
  - advierte cuando el parámetro congelado no regía en el período
  - no ofrece imprimir borradores ni liquidaciones anuladas
  - usa los valores congelados de un período cerrado y pagado aunque cambien los parámetros vigentes
  - advierte si faltan datos del emisor pero igual muestra el comprobante
  - restaura la vista y la selección al cancelar el diálogo de impresión

### `tests/integration/rrhh-liquidacion-print.test.js`

Historia: US5 · 9 caso(s).

- **US5 - impresión limpia y PDF**
  - ofrece la acción de imprimir para una liquidación calculada
  - restaura el estado de la pantalla tras imprimir o cancelar el diálogo
  - mueve el detalle de Ver liquidación a la hoja de impresión y lo devuelve después
  - usa matchMedia como respaldo cuando no hay eventos de impresión
  - oculta la acción de imprimir en un borrador y la mantiene en una liquidación pagada
  - incluye empresa, trabajador, período, detalle, totales, líquido y fecha de emisión en el contenido imprimible
  - no repite el cargo cuando un dato guardado lo trae también como departamento
  - no muestra controles de edición ni de navegación en la vista imprimible
  - declara reglas de impresión que aíslan el comprobante y conservan las explicaciones seleccionadas

### `tests/integration/rrhh-novedades-aprobacion.test.js`

Historia: US3 · 5 caso(s).

- **US3 - aprobación y rechazo individual**
  - permite a la Jefatura aprobar una novedad y actualiza el estado visible y la elegibilidad
  - exige motivo para rechazar y solo las novedades pendientes bloquean la elegibilidad
  - no muestra acciones de aprobación al analista
  - entrega solo las novedades aprobadas al procesamiento posterior
  - no permite corregir en el mismo registro una novedad rechazada

### `tests/integration/rrhh-novedades-cascade.test.js`

Historia: US3 · 4 caso(s).

- **US3 - vínculo con el trabajador y conservación del historial**
  - exige que la novedad haga referencia a un trabajador existente
  - conserva al trabajador, sus documentos, novedades y contratos después de la desvinculación
  - bloquea la desvinculación mientras el trabajador tenga novedades pendientes
  - deja a los subordinados sin jefatura

### `tests/integration/rrhh-novedades-edge-cases.test.js`

Historia: US3 · 10 caso(s).

- **US3 - casos límite de novedades**
  - bloquea el registro en un período cerrado
  - bloquea aprobar, rechazar y anular en un período cerrado
  - rechaza la aprobación cuando el rol del actor no es Jefatura
  - exige motivo de rechazo y mantiene inmutables los registros rechazados
  - detecta novedades duplicadas del mismo trabajador, período y rango
  - rechaza fechas fuera del período y rangos incoherentes
  - rechaza referencias a un trabajador que no existe
  - acepta una ausencia sin justificación clínica
  - mantiene intacto el registro guardado cuando una corrección no pasa la validación
  - conserva las novedades anuladas en vez de eliminarlas

### `tests/integration/rrhh-novedades-registro.test.js`

Historia: US3 · 7 caso(s).

- **US3 - formulario de registro de novedades**
  - muestra los campos de registro y un aviso de privacidad sin campos clínicos
  - registra una novedad de horas extra en estado pendiente
  - muestra errores junto a los campos y no guarda nada si los datos son inválidos
  - rechaza fechas fuera del período seleccionado
  - guarda solo tipo y días de una licencia médica y descarta el texto clínico
  - pagina el listado de novedades en 25 filas y vuelve a la página 1 al cambiar de período
  - muestra un error en el campo cuando el motivo de rechazo está vacío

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

- **US12 - parámetros legales versionados por fecha de vigencia**
  - resuelve cada versión del parámetro según la fecha consultada
  - aplica un cambio de vigencia solo a los períodos posteriores
  - mantiene intacta la copia guardada de un período anterior
  - no aplica versiones posteriores de un parámetro a períodos anteriores
  - rechaza versiones incompletas de parámetros

### `tests/integration/rrhh-periodos.test.js`

Historia: US4 · 4 caso(s).

- **US4 - pantalla de gestión de períodos**
  - permite a la Jefatura abrir un período y luego cerrarlo
  - muestra un período cerrado como solo lectura para el analista
  - bloquea las operaciones una vez cerrado el período
  - informa un período inválido sin crear ningún registro

### `tests/integration/rrhh-rendimiento.test.js`

Historia: Transversal (infraestructura, configuración, interfaz común) · 2 caso(s).

- **US4 - rendimiento y agregación del costo empleador**
  - calcula 200 trabajadores en menos de un segundo
  - agrega el costo empleador por centro de costo sin exponer sueldos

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

- **US6 - alcance de la Jefatura y restricciones de datos sensibles**
  - muestra solo las novedades del equipo de la Jefatura
  - no permite a la Jefatura acceder a liquidaciones ni sueldos
  - aplica las mismas restricciones en la capa de datos
  - no muestra equipos ajenos a la Jefatura a través del selector de período
  - impide que la Jefatura calcule o apruebe liquidaciones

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
  - pagina los trabajadores en 25 filas, conserva la búsqueda y reinicia con una consulta nueva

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

Historia: Transversal (infraestructura, configuración, interfaz común) · 7 caso(s).

- **Marco del espacio de trabajo solo RR.HH.**
  - muestra la pantalla de login al iniciar sin sesión
  - aplica el acento configurado y dibuja el monograma sin el shell completo
- **Aviso de datos de prueba desactualizados**
  - avisa al administrador cuando los datos son de una versión anterior
  - no muestra el aviso a otros roles
- **Verificación estructural T152/SC-031 de src/styles.css**
  - cubre 768 px con reglas responsive y 1920 px con el layout base
  - usa ancho completo con tope y confina el scroll a tablas y listas anchas
  - no define variables --color-* ni oculta el desbordamiento horizontal global

### `tests/unit/module-config.test.js`

Historia: Transversal (infraestructura, configuración, interfaz común) · 22 caso(s).

- **Configuración del módulo**
  - usa los valores por defecto cuando no hay configuración
  - devuelve los valores por defecto también con configuración indefinida
  - acepta un perfil completo de otro tipo de módulo (ventas)
  - informa un nombre de módulo inválido en vez de fallar sin aviso
  - rechaza tipos de campo personalizado desconocidos
  - rechaza claves de campo personalizado que chocan con campos base
  - rechaza campos de selección sin opciones
  - rechaza claves de campo personalizado duplicadas en un mismo destino
  - rechaza transiciones de ciclo de vida que usan estados desconocidos
  - mantiene en su valor por defecto las etiquetas no indicadas
  - trata un ciclo de vida nulo como estado de texto libre
  - loadModuleConfig refleja userConfig (nulo por defecto)
  - expone la configuración activa y las etiquetas después de setActiveConfig
  - admite todos los tipos de campo declarados
- **Tema**
  - entrega un color de acento por defecto cuando no hay tema configurado
  - acepta un color de acento hexadecimal de seis dígitos
  - acepta un color de acento hexadecimal de tres dígitos con contraste AA
  - acepta dígitos hexadecimales en mayúsculas con contraste AA
  - rechaza colores de acento claros sin contraste AA y mantiene el valor por defecto
  - rechaza colores de acento no hexadecimales y mantiene el valor por defecto
  - rechaza un tema que no es objeto y mantiene los valores por defecto
  - mantiene el acento por defecto cuando falta accentColor

### `tests/unit/rrhh-auditoria.test.js`

Historia: US6 · 6 caso(s).

- **US6 - bitácora de solo inserción**
  - guarda usuario, rol, marca de tiempo, acción y registro afectado
  - nunca guarda valores de campos, solo sus nombres
  - conserva el orden de inserción y permite filtros
  - permite consultas por rango de fechas
  - registra las consultas sensibles como ver_sensible
  - rechaza todo intento de editar o eliminar un registro

### `tests/unit/rrhh-calculo-parametros.test.js`

Historia: US12 · 10 caso(s).

- **US12 - resolución de parámetros legales por fecha de vigencia**
  - elige el parámetro más reciente vigente en la fecha consultada
  - no devuelve un parámetro antes de que empiece su vigencia
  - respeta vigenciaHasta y devuelve null para códigos desconocidos
  - resuelve valores con respaldo y conversión de porcentajes
  - lista todos los códigos vigentes en una fecha
  - congela los parámetros con su fuente y vigencia
- **US12 - topes imponibles y tramos del impuesto único**
  - expone los topes legales
  - resuelve los límites de los tramos sin huecos
  - usa los tramos y factores oficiales
  - devuelve null para una base tributable inválida

### `tests/unit/rrhh-calculo-referencia.test.js`

Historia: US4 · 4 caso(s).

- **US4 - caso de referencia y redondeo por línea**
  - coincide al peso con la liquidación de referencia
  - cuadra los aportes del empleador línea por línea
  - redondea cada línea al entero más cercano (mitad hacia arriba)
  - calcula 200 trabajadores en menos de un segundo (motor)

### `tests/unit/rrhh-calculo.test.js`

Historia: US4 · 9 caso(s).

- **US4 - motor de planilla puro**
  - redondea cada línea al peso
  - calcula el sueldo proporcional sobre un mes de 30 días
  - calcula el valor de la hora extra con recargo del 50 %
  - aplica el tope legal de gratificación de 4,75 IMM / 12
  - calcula el impuesto único según el tramo en UTM
  - calcula sueldo, horas extra, gratificación, haberes no imponibles y cotizaciones
  - usa solo novedades aprobadas y descuenta los días de licencia y ausencia
  - limita los descuentos voluntarios al 15 % de los haberes
  - obtiene los totales desde las líneas ya redondeadas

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
  - rechaza la falta de trabajador, sueldo, jornada, tipo y fechas
  - exige fecha de término en contratos a plazo fijo y valida su orden
  - rechaza un trabajador desconocido
- **US2 - historial y vigencia de contratos**
  - guarda entityId y entity_id y marca el contrato como vigente
  - elige el contrato vigente en una fecha
  - registra un cambio de sueldo cerrando el contrato anterior el día previo
  - devuelve un contrato por trabajador, en el formato del motor, para una fecha
  - permite editar y terminar un contrato
- **US2 - alertas de vencimiento**
  - calcula los días enteros hasta el vencimiento usando solo fechas
  - alerta los contratos que vencen en 30 días o menos y marca los vencidos
  - no alerta los contratos terminados

### `tests/unit/rrhh-grafico-reporte.test.js`

Historia: US10 · 1 caso(s).

- **Gráfico accesible de reportes (FR-111)**
  - muestra barras con la misma información que la tabla

### `tests/unit/rrhh-liquidacion-estados.test.js`

Historia: US4 · 8 caso(s).

- **US4 - ciclo de vida de la liquidación**
  - declara cada estado del ciclo de vida y sus transiciones permitidas
  - acepta las transiciones válidas y rechaza las inválidas
  - verifica los permisos según el estado de destino y el rol
  - valida una transición completa con actor y motivo
  - exige motivo para anular
  - bloquea toda transición cuando el período está cerrado
  - lanza un error con código desde la función de verificación
  - solo permite editar en borrador o calculada dentro de un período abierto

### `tests/unit/rrhh-liquidacion.test.js`

Historia: US4 · 11 caso(s).

- **Modelo de lectura de la liquidación**
  - formatea pesos chilenos, fechas y porcentajes de forma consistente
  - construye y valida una liquidación de ejemplo con totales consistentes
  - obtiene la explicación de una línea automática
  - muestra el motivo registrado de una línea manual en vez de una fórmula
  - advierte, sin omitirla, cuando una línea no tiene parámetro legal
  - marca un parámetro legal que no regía en el período
  - marca una línea antigua sin copia congelada
  - rechaza liquidaciones mal formadas y líneas manuales sin motivo
- **Cálculo de la liquidación y copia congelada**
  - congela los valores de los parámetros legales al calcular y los guarda
  - devuelve una liquidación guardada por id y una de ejemplo si no hay datos
  - clasifica la vigencia del parámetro respecto del fin del período

### `tests/unit/rrhh-novedades-aprobacion.test.js`

Historia: US3 · 9 caso(s).

- **US3 - máquina de estados de aprobación de novedades**
  - define las transiciones pendiente, aprobada, rechazada y anulada
  - da registro y edición al Analista y aprobación a Jefatura y Administrador
  - rechaza la aprobación de un rol sin permiso
  - exige motivo para rechazar
  - aplica aprobación, rechazo y anulación registrando al actor
  - no permite aprobar ni rechazar una novedad registrada por uno mismo
  - deja fuera al administrador de las novedades que tienen jefatura directa
  - bloquea toda acción cuando el período está cerrado
  - rechaza transiciones y acciones inválidas

### `tests/unit/rrhh-novedades.test.js`

Historia: US3 · 11 caso(s).

- **US3 - validación del modelo de novedad**
  - acepta un registro válido por cada tipo admitido
  - exige el trabajador, un período válido y un tipo conocido
  - exige una cantidad positiva y días enteros
  - exige fechas coherentes dentro del período
  - limita las horas extra a dos por día
  - valida que el trabajador exista en el almacenamiento común
  - bloquea licencias médicas con campos de diagnóstico o texto clínico
  - conserva solo tipo y días de una licencia médica al limpiarla
  - detecta campos y textos clínicos prohibidos
  - resume las cantidades aprobadas por tipo
  - normaliza el registro mediante crearNovedad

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

- **US4 - modelo del período**
  - construye e interpreta identificadores AAAA-MM
  - obtiene la etiqueta y el rango completo del mes
  - crea un período abierto normalizado
  - valida los campos obligatorios y quién cerró el período
  - solo permite transiciones válidas del ciclo de vida
  - informa si está abierto o cerrado y si contiene una fecha
- **US4 - servicio de períodos, roles y cierre de solo lectura**
  - abre períodos y trata los inexistentes como editables
  - solo permite a Jefatura o Administrador gestionar períodos
  - marca un período como calculado sin cerrarlo
  - cierra un período, registra al actor y congela los valores legales
  - mantiene un período cerrado estrictamente en solo lectura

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

- **US1 - validación del RUT chileno**
  - normaliza puntos, guiones y espacios
  - calcula el dígito verificador módulo 11
  - separa y formatea un RUT
  - acepta RUT válidos con y sin formato
  - rechaza dígitos verificadores inválidos, formatos erróneos y valores vacíos
  - lanza un error con código desde la función de verificación

### `tests/unit/rrhh-seed.test.js`

Historia: Transversal (infraestructura, configuración, interfaz común) · 11 caso(s).

- **Datos de prueba RRHH**
  - carga 12 trabajadores con códigos y RUT únicos
  - asigna dos equipos de 3 y 4 trabajadores mediante jefeId
  - incluye un desvinculado y una alerta de contrato próxima a vencer
  - muestra el resumen del Trabajador como tabla con etiquetas destacadas
  - deja liquidaciones en borrador, aprobada y pagada
  - no repite el cargo como departamento en la liquidación generada
  - incluye liquidaciones pagadas en un período cerrado
  - parchea instalaciones previas que no tenían el período cerrado
- **Versión de los datos de prueba**
  - guarda la versión al cargar y no avisa si está al día
  - detecta datos de una versión anterior o sin versión
  - no avisa cuando nunca se cargaron datos de prueba

### `tests/unit/rrhh-seguridad.test.js`

Historia: US6 · 15 caso(s).

- **US3/US6 - matriz de roles y controles de permisos**
  - permite al analista registrar y editar, pero nunca aprobar ni cerrar
  - reserva la aprobación, el rechazo y el cierre de período a la Jefatura
  - da al administrador todos los permisos sensibles
  - admite los nombres de rol antiguos que usa la vista de liquidación
  - niega por defecto los roles desconocidos o ausentes
  - limita las liquidaciones del rol Trabajador a su propio registro
  - oculta los conceptos sensibles según el rol
- **US6 - persistencia de la sesión simulada**
  - guarda el rol y expone el contexto del usuario
  - vuelve a la sesión por defecto si el almacenamiento está dañado
  - conserva un rol guardado desconocido para negar el acceso en vez de concederlo
- **US6 - protección de datos sensibles y rastro de auditoría**
  - lanza un error y audita una lectura sensible denegada
  - permite el acceso autorizado sin registrar una denegación
  - registra las consultas con usuario, rol, acción y marca de tiempo
  - rechaza editar y eliminar registros de auditoría
  - filtra las líneas no autorizadas y enmascara montos confidenciales y datos bancarios

### `tests/unit/rrhh-trabajadores.test.js`

Historia: US1 · 13 caso(s).

- **US1 - catálogos base**
  - rechaza tipos de catálogo desconocidos y la falta de código o nombre
  - mantiene códigos únicos por tipo, pero permite repetirlos entre tipos
  - crea, lista y desactiva catálogos sin eliminarlos
  - niega la gestión de catálogos a los roles sin permiso
- **US1 - fichas de trabajadores**
  - valida campos obligatorios, RUT, correo y referencias a catálogos
  - guarda el RUT como taxId y agrega los nombres de los catálogos
  - filtra nombres por prefijo desde el primer carácter sin mezclar campos
  - filtra RUT y código por prefijo desde el primer carácter
  - filtra por cargo según el catálogo, y la opción vacía no filtra
  - mantiene el alcance de la jefatura en cada criterio de búsqueda
  - actualiza los datos básicos y el perfil de RR.HH.
  - marca a un trabajador como desvinculado sin borrar su historial
  - niega la gestión de trabajadores a los roles sin permiso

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

- **Almacenamiento común**
  - valida el nombre y el código del registro
  - agrega y carga registros
  - genera un entity_id único para cada registro
  - actualiza un registro
  - elimina un registro
  - guarda los campos de identidad y contacto
  - rechaza un correo mal formado
  - valida que el límite de crédito sea un número no negativo
  - acepta una fecha objetivo válida
  - rechaza una fecha objetivo inválida
  - permite una fecha objetivo vacía
  - guarda la fecha objetivo al crear y actualizar
  - busca por fecha objetivo
  - busca por RUT y correo
  - valida los campos personalizados obligatorios declarados en la configuración
  - rechaza valores no numéricos en campos personalizados numéricos
  - guarda los campos personalizados junto a los básicos sin cambiar el esquema
  - incluye los campos personalizados en los resultados de búsqueda
  - ignora las claves personalizadas no declaradas al guardar
- **Almacenamiento de documentos**
  - valida un documento con las reglas básicas
  - exige un folio entero positivo
  - valida subtotal, descuento, impuesto y su relación
  - agrega y carga documentos vinculados por entity_id
  - actualiza un documento
  - elimina un documento
  - elimina los documentos de un registro
  - elimina en cascada los documentos al eliminar un registro
  - guarda los campos personalizados declarados del documento
- **Ciclo de vida del estado del documento**
  - mantiene el estado como texto libre si no hay ciclo de vida configurado
  - rechaza estados desconocidos al crear cuando hay ciclo de vida configurado
  - permite cualquier estado configurado al crear
  - aplica las transiciones permitidas al actualizar, sin importar cómo se envíe el cambio
  - permite mantener el mismo estado al actualizar
- **clearAll: vaciado completo**
  - vacía ambos almacenes

### `tests/unit/utils-format.test.js`

Historia: Transversal (infraestructura, configuración, interfaz común) · 3 caso(s).

- **Utilidades de formato compartidas**
  - formatea montos como pesos chilenos
  - formatea fechas ISO para la interfaz chilena
  - formatea porcentajes y factores con coma decimal
