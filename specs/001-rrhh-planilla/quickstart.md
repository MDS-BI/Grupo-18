# Inicio Rápido: Módulo de Recursos Humanos y Planilla

## Configuración

1. Instale las dependencias con `npm install`.
2. Inicie el servidor de desarrollo con `npm run dev`.
3. Abra la URL local de Vite en un navegador.

## Flujo de RR.HH. y Planilla

1. Inicie sesión con una de las credenciales demo: `administrador/admin123`, `analista/analista123`, `jefatura/jefatura123` o `trabajador/trabajador123`. Use el botón **Cerrar sesión** en el encabezado para salir. Para usar otro rol, cierre sesión e ingrese de nuevo.
2. Si ingresa como **Jefatura** o **Trabajador**, seleccione el **Trabajador representado** cuando el sistema lo solicite (jefatura: equipo permitido; Trabajador: propio, activo o desvinculado según reglas).
3. Los parámetros legales y tramos ya están en el dataset semilla con vigencia por fecha; no hay carga manual ni conjuntos por mes/año. El cálculo resuelve los vigentes al período y el cierre congela el snapshot en `parametrosCongelados`.
4. Cree o abra la ficha de un Trabajador y registre su contrato con sueldo base, jornada, tipo y vigencia. Si cambia el sueldo, registre un nuevo contrato o anexo sin sobrescribir el anterior.
5. Abra el período mensual en **Planilla y liquidaciones** (alias interno `liquidaciones`) y registre las novedades del mes (horas extra, licencias médicas o ausencias). Las licencias solo guardan tipo y días, sin diagnósticos.
6. Con rol Jefatura, apruebe o rechace las novedades pendientes. Con rol Analista no se permite aprobar; una novedad rechazada puede corregirse y reenviarse.
7. Ejecute el cálculo del período. El sistema valida contratos con vigencia en el período, novedades aprobadas y parámetros vigentes, y genera una liquidación por trabajador con líneas explicables. El sueldo proporcional usa el mes comercial de 30 días con tope 30.
8. Verifique el cálculo con las pruebas de integración. El caso histórico de días naturales (31 en enero) no se usa sin recalcularlo con el mes comercial de 30 días.
9. Abra la vista de liquidación, seleccione una línea para ver base, tasa o fórmula y el parámetro legal con su vigencia aplicada, y use **Imprimir / Guardar en PDF**.
10. Cierre el período con rol Jefatura. El cierre congela los parámetros vigentes y bloquea la edición o recálculo de liquidaciones y novedades. No se solicita ni guarda `fechaPago` en el período.
11. Consulte la auditoría (solo rol administrador/a de RR.HH.) para ver consultas/cambios de datos sensibles, accesos denegados, cambios de rol, exportación de asistencia, además de cálculo, aprobación, pago y anulación. No hay operaciones de respaldo JSON.

### Validación de RR.HH.

- Al abrir la aplicación aparece la pantalla de ingreso y no una página en blanco; una página en blanco indica que el arranque desde `main.js` no se ejecutó.
- Una liquidación no se genera para un trabajador sin contrato cuya vigencia comprenda al menos un día del período.
- Solo las novedades aprobadas se incluyen en el cálculo; las pendientes o rechazadas se excluyen con aviso.
- Un período cerrado no permite registrar, editar, aprobar, rechazar ni recalcular.
- Los parámetros se resuelven por fecha desde el seed; tras cerrar, el snapshot congelado no cambia aunque después se agreguen valores con vigencia posterior.
- Un trabajador con liquidaciones aprobadas o pagadas no se elimina; solo se da de baja lógica.
- Visibilidad por rol: la jefatura ve datos básicos y gestiona novedades de su equipo (incluidas licencias médicas sin diagnóstico clínico), sin sueldos base ni liquidaciones; el Trabajador ve 3 pestañas (Resumen con **Mi contrato** y **Mis vacaciones y cargas**, Planilla y liquidaciones, Vacaciones) y solo sus liquidaciones de períodos cerrados, históricas incluidas. Cada consulta sensible y acceso denegado queda auditado; el rol se elige al ingresar y, para usar otro rol, se cierra sesión y se ingresa de nuevo, sin auditoría de ingreso ni de salida.
- El registro de asistencia (pestaña **Asistencia**) lo consultan administrador/a, analista y jefatura; el Trabajador no tiene acceso. Su exportación CSV se registra en la bitácora como `exportar`/`registro-asistencia`.

### Validación de carga del dataset de prueba (FR-060a)

- Use **Cargar/Restaurar Datos de Prueba** (oculto para roles distintos de administrador/a). El mensaje de confirmación es: `Esto reemplazará los datos de RR.HH. de ejemplo por el dataset de prueba, incluidos catálogos, contratos, liquidaciones y períodos, y reiniciará la bitácora de auditoría. ¿Continuar?`
- Tras confirmar, verifique que quedan los períodos `2026-08` (cerrado con liquidaciones pagadas), `2026-09` (calculado) y `2026-10` (abierto), y que la bitácora se reinició. Esta es la única excepción a append-only.
- Cancele la confirmación y verifique que no se escribe nada.
- No hay exportación ni importación JSON: `src/backup.js` no existe y FR-060 está retirado.

### Registro de verificación

Fecha: 2026-11-29.

- `npm run test:run`: 49 archivos y 407 pruebas aprobadas.
- US5: desglose por línea, panel explicativo, snapshot legal congelado, líneas manuales, modo de impresión limpia, cancelación de impresión y estados sin impresión verificados por las pruebas de integración de liquidación.
- US3: registro con privacidad, licencia médica sin datos clínicos, aprobación y rechazo con motivo, reenvío, bloqueo por período cerrado, alcance de Jefatura, cierre de período y cascada de baja verificados.
- US4: cálculo proporcional sobre mes comercial de 30 días, redondeo por línea, parámetros vigentes por fecha, cierre con snapshot congelado, ciclo de vida y cálculo de 200 trabajadores en 10 s o menos (SC-023) verificados.
- US6: matriz de roles, datos sensibles, bitácora de solo inserción con reinicio solo en seed, auditoría automática de consultas y cambios, y denegaciones auditadas verificadas.
- La bitácora rechaza edición y eliminación; guarda nombres de campos en `camposModificados`, sin valores anteriores/nuevos ni marcas `[REDACTADO]`.
- Clarificaciones 2026-11-29: sesión simulada con 4 credenciales demo, parámetros versionados por fecha, retención de auditoría de 6 años y control de dataset de prueba reflejados en plan, modelo de datos, contratos y este inicio rápido. Simulador, exportaciones contables/nómina y respaldo JSON quedan fuera de alcance.
