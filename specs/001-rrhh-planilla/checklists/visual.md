# Checklist visual SC-030/SC-031

Fecha: 2026-11-23.

Alcance verificado: login, selección de representado y 10 pestañas superiores del módulo RR.HH. (Resumen, Trabajadores, Contratos, Catálogos, Asistencia, Períodos, Planilla y liquidaciones, Vacaciones, Reportes, Auditoría). Quedan fuera US8 Cargas familiares y la cobertura SC-030 completa de US1–US12, pendientes de sus historias.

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

Verificación ejecutada desde la raíz del repositorio: `npm run test:run`, `npm run lint`, `npm run format:check` y `npm run build`, todos en verde.

## Pestañas superiores actuales (10)

Estado observable en `index.html:120-130`, sin cambios al texto histórico de este checklist:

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

- `Vacaciones` (US7) y `Reportes` (US10) ya aparecen en el `role="tablist"` con `aria-label="Secciones de RRHH y Planilla"`.
- `Planilla` y `Liquidaciones` están unificadas en una sola pestaña `Planilla y liquidaciones` (`data-rrhh-tab="liquidaciones"`, `aria-controls="rrhh-panel-liquidaciones"`); no hay pestañas superiores separadas para `Planilla` ni `Liquidaciones`.
- `Asistencia` es la etiqueta visible de la pestaña interna `novedades` (`data-rrhh-tab="novedades"`, `aria-controls="rrhh-panel-novedades"`).
- Las 10 pestañas son el inventario total de la navegación; cada rol ve solo las suyas según FR-114b.

## Contradicciones detectadas

- **DC-VIS-001**: el texto histórico de este checklist declara 9 pestañas y describe `Planilla` y `Liquidaciones` por separado; el código actual tiene 10 pestañas y las unifica en `Planilla y liquidaciones` (`index.html:120-130`).
- **DC-VIS-002**: el texto histórico dice que `US7 Vacaciones` y `US10 Reportes` quedan fuera de la verificación; el código actual ya expone ambas pestañas (`index.html:128-129`).

## Revisión visual: ingreso y selección de persona representada (FR-051a, FR-051b, FR-113b)

Puntos a revisar en cada pantalla, con los textos exactos del código actual:

- [ ] Encabezado superior izquierdo "Recursos Humanos y Planilla" con la línea "Espacio de trabajo RR.HH." (visible como "ESPACIO DE TRABAJO RR.HH." por `text-transform: uppercase`).
- [ ] Pantalla de ingreso centrada: `.hero` y `#login-form` comparten `width: min(100%, 420px)` y están centrados en `#view-login` (FR-110a); la tarjeta del formulario es blanca (`--surface: #ffffff`).
- [ ] Textos del ingreso: etiqueta "Acceso" (visible "ACCESO"), título "Iniciar sesión", subtítulo "Ingrese rol y clave demo para continuar.", campos "Rol *" y "Clave *", línea "Demo: administrador/admin123, analista/analista123, jefatura/jefatura123, trabajador/trabajador123" y botón "Entrar" alineado a la derecha al pie de la tarjeta.
- [ ] Desplegable "Rol *" con las cuatro opciones exactas: "Administrador/a de RR.HH.", "Analista de remuneraciones", "Jefatura" y "Trabajador".
- [ ] Botón "Entrar" y botón "Continuar" con `.button-primary` sobre el acento configurado `#0f766e` (verde petróleo), sin botones de otro color en la acción principal.
- [ ] Campo "Clave *": un solo control de visibilidad, el botón `#login-password-toggle` a la derecha y de la misma altura; sin texto visible "Mostrar contraseña" (solo `aria-label`/`title`), con glifo `👁` oculto y `🙈` visible, y sin segundo ojo nativo en `input[type='password']::-ms-reveal` / `::-ms-clear`.
- [ ] Pantalla "Seleccionar persona representada": etiqueta "Representación" (visible "REPRESENTACIÓN"), título "Seleccionar persona representada", campo "Trabajador *" con la opción inicial "Seleccione..." y opciones con formato "Nombre Apellidos (TR-001)" en orden alfabético, y botón "Continuar" a la derecha.
- [ ] Texto de ayuda de Jefatura: "En Jefatura seleccione su propia ficha de jefe/a para cargar su equipo a cargo."; el marcado inicial "Elija el trabajador correspondiente." es reemplazado por `showRepresentadoScreen()`.
- [ ] Barra superior de la pantalla de representación: insignia del rol (por ejemplo "Jefatura", visible "JEFATURA") y botón "Cerrar sesión".
- [ ] Selector de representado extendido y centrado en el área principal, sin recuadro estrecho, sin desplazamiento horizontal entre 768 px y 1920 px (FR-110, SC-031).
