# Checklist visual SC-030/SC-031

Fecha: 2026-11-29.

Referencia de valores: los colores, la tipografía, los espaciados y los componentes se verifican contra `../design-system.md`, y el aspecto de cada pantalla contra su captura en `../ui/`.

Alcance verificado: login, selección de representado y las 10 pestañas superiores del módulo RR.HH. (Resumen, Trabajadores, Contratos, Catálogos, Asistencia, Períodos, Planilla y liquidaciones, Vacaciones, Reportes, Auditoría). US8 (cargas familiares y asignación familiar) **sí está incluida** y se gestiona dentro de la ficha del Trabajador, sin pestaña propia. US9 (simulador) y US11 (exportaciones contables/nómina) están fuera de alcance.

| Criterio FR-110 / SC-030 / SC-031 | Resultado | Evidencia |
| --- | --- | --- |
| Colores del tema común, sin variables `--color-*` sin definir | OK | `src/styles.css`, `src/components/shell.js`, `tests/integration/workspace-shell.test.js` |
| Contraste AA del acento configurable frente a texto blanco | OK | `src/module-config.js`, `tests/unit/module-config.test.js` |
| Tipografía y espaciados consistentes; sin textos cortados | OK | `src/styles.css`, revisión de las 10 pestañas |
| Título y acción principal en la misma posición en pantallas con alta | OK | `.rrhh-section-header` + `.rrhh-primary-action`, `tests/integration/rrhh-panel-lateral-us1.test.js` |
| Fila de encabezado de tablas y grillas | OK | `src/rrhh/views/`, grillas `.rrhh-table-row` |
| Sin desplazamiento horizontal de página entre 768 px y 1920 px | OK | `.rrhh-list-container` con `overflow-x:auto`, `tests/integration/workspace-shell.test.js` |
| Errores visibles, anunciados y asociados al campo | OK | `src/rrhh/components/feedback.js`, tests de integración de formularios |
| Paginación de 25 filas con foco y estado accesible | OK | `src/rrhh/components/pagination.js`, tests unitarios y de integración |
| Cobertura por historia (SC-030 reformulado) | OK | `spec.md`, `tasks.md` y `npm run test:run` (49 archivos, 402 pruebas); no se exige un archivo de escenarios único |

Verificación ejecutada el 2026-11-29 desde la raíz del repositorio: `npm run test:run` (49/49 archivos, 402/402 pruebas), `npm run lint` (OK) y `npm run build` (OK). `npm run format:check` falla en `src/rrhh/views/trabajadores-view.js` y `tests/integration/rrhh-vacaciones-cargas-reportes.test.js`; no se autoformateó el código para preservar la versión de referencia.

## Pestañas superiores actuales (10)

Estado observable en `index.html:120-130`:

1. Resumen (`data-rrhh-tab="resumen"`)
2. Trabajadores (`data-rrhh-tab="trabajadores"`)
3. Contratos (`data-rrhh-tab="contratos"`)
4. Catálogos (`data-rrhh-tab="catalogos"`)
5. Asistencia (`data-rrhh-tab="novedades"`)
6. Períodos (`data-rrhh-tab="periodos"`)
7. Planilla y liquidaciones (`data-rrhh-tab="liquidaciones"`)
8. Vacaciones (`data-rrhh-tab="vacaciones"`)
9. Reportes (`data-rrhh-tab="reportes"`)
10. Auditoría (`data-rrhh-tab="auditoria"`)

- `Vacaciones` (US7) y `Reportes` (US10) aparecen en el `role="tablist"` con `aria-label="Secciones de RRHH y Planilla"`.
- `Planilla` y `Liquidaciones` están unificadas en una sola pestaña `Planilla y liquidaciones` (`data-rrhh-tab="liquidaciones"`, `aria-controls="rrhh-panel-liquidaciones"`); `planilla` se conserva solo como alias interno (`TAB_ALIASES` en `src/rrhh/views/workspace.js`).
- `Asistencia` es la etiqueta visible de la pestaña interna `novedades` (`data-rrhh-tab="novedades"`, `aria-controls="rrhh-panel-novedades"`).
- Las 10 pestañas son el inventario total de la navegación; cada rol ve solo las suyas según `filterTabsByRole()` en `src/rrhh/views/workspace.js`.

## Matriz real de pestañas por rol (FR-114b)

| Rol | Pestañas visibles | Cantidad |
| --- | --- | --- |
| Administrador/a de RR.HH. | Resumen, Trabajadores, Contratos, Catálogos, Asistencia, Períodos, Planilla y liquidaciones, Vacaciones, Reportes, Auditoría | 10 |
| Analista de remuneraciones | Las mismas que administrador/a, sin Auditoría | 9 |
| Jefatura | Resumen, Trabajadores, Contratos, Catálogos, Asistencia, Planilla y liquidaciones, Vacaciones, Reportes | 8 |
| Trabajador | Resumen, Planilla y liquidaciones, Vacaciones | 3 |

Notas:

- El rol Trabajador ve en Resumen **Mi contrato** y **Mis vacaciones y cargas**, sin sueldo base (DC-SPEC-001).
- Jefatura no ve Períodos ni Auditoría, y no accede a sueldos base ni liquidaciones de terceros.
- La matriz de `src/rrhh/seguridad/roles.js` declara 6 perfiles, pero solo existen 4 credenciales demo (`administrador`, `analista`, `jefatura`, `trabajador`).
- No hay pestañas de simulador, parámetros ni exportaciones contables/nómina.

## Decisiones sobre contradicciones histórias

- **DC-VIS-001 (resuelto)**: el texto histórico declaraba 9 pestañas y separaba `Planilla` y `Liquidaciones`; el código actual tiene 10 pestañas y las unifica en `Planilla y liquidaciones` (`index.html:120-130`).
- **DC-VIS-002 (resuelto)**: el texto histórico decía que US7 Vacaciones y US10 Reportes quedaban fuera; el código actual ya expone ambas pestañas (`index.html:128-129`).
- **DC-VIS-003 (resuelto)**: la cantidad correcta de pestañas para Jefatura es 8, no 7; Períodos y Auditoría están ocultos para ese rol (`src/rrhh/views/workspace.js:151-188`).
- **DC-VIS-004 (resuelto)**: US8 no queda fuera; las cargas familiares se gestionan dentro de la ficha del Trabajador (`src/rrhh/views/trabajadores-view.js` y componentes de ficha).

## Revisión visual: ingreso y selección de persona representada (FR-051a, FR-051b, FR-113b)

Verificado contra el código vigente (`index.html`, `src/app.js`, `src/styles.css` y `src/rrhh/components/password-toggle.js`); sirve como guía para comparar la reimplementación.

- [X] Encabezado superior izquierdo "Recursos Humanos y Planilla" con la línea "Espacio de trabajo RR.HH." (visible como "ESPACIO DE TRABAJO RR.HH." por `text-transform: uppercase`).
- [X] Pantalla de ingreso centrada: `.hero` y `#login-form` comparten `width: min(100%, 420px)` y están centrados en `#view-login` (FR-110a); la tarjeta del formulario es blanca (`--surface: #ffffff`).
- [X] Textos del ingreso: etiqueta "Acceso" (visible "ACCESO"), título "Iniciar sesión", subtítulo "Ingrese rol y clave demo para continuar.", campos "Rol *" y "Clave *", línea "Demo: administrador/admin123, analista/analista123, jefatura/jefatura123, trabajador/trabajador123" y botón "Entrar" alineado a la derecha al pie de la tarjeta.
- [X] Desplegable "Rol *" con las cuatro opciones exactas: "Administrador/a de RR.HH.", "Analista de remuneraciones", "Jefatura" y "Trabajador".
- [X] Botón "Entrar" y botón "Continuar" con `.button-primary` sobre el acento configurado `#0f766e` (verde petróleo), sin botones de otro color en la acción principal.
- [X] Campo "Clave *": un solo control de visibilidad, el botón `#login-password-toggle` a la derecha y de la misma altura; sin texto visible "Mostrar contraseña" (solo `aria-label`/`title`), con glifo `👁` oculto y `🙈` visible, y sin segundo ojo nativo en `input[type='password']::-ms-reveal` / `::-ms-clear`.
- [X] Pantalla "Seleccionar persona representada": etiqueta "Representación" (visible "REPRESENTACIÓN"), título "Seleccionar persona representada", campo "Trabajador *" con la opción inicial "Seleccione..." y opciones con formato "Nombre Apellidos (TR-001)" en orden alfabético, y botón "Continuar" a la derecha.
- [X] Texto de ayuda de Jefatura: "En Jefatura seleccione su propia ficha de jefe/a para cargar su equipo a cargo."; el marcado inicial "Elija el trabajador correspondiente." es reemplazado por `showRepresentadoScreen()`.
- [X] Barra superior de la pantalla de representación: insignia del rol (por ejemplo "Jefatura", visible "JEFATURA") y botón "Cerrar sesión".
- [X] Selector de representado extendido y centrado en el área principal, sin recuadro estrecho, sin desplazamiento horizontal entre 768 px y 1920 px (FR-110, SC-031).
