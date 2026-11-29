# Guía de diseño: Módulo de Recursos Humanos y Planilla

**Propósito**: fijar con valores concretos cómo se ve la aplicación, para que una implementación regenerada desde los specs tenga **el mismo aspecto** que el MVP de referencia. Completa FR-110 (guía de estilo común), FR-111 (gráficos de reportes), SC-030 (revisión visual) y SC-031 (768 a 1920 px).

**Fuente de verdad visual**: las capturas de `ui/` (1280 px, rol Administrador/a de RR.HH., datos de prueba cargados). Ante una duda, la pantalla regenerada debe parecerse a la captura correspondiente.

| Captura | Pantalla |
|---|---|
| [`ui/01-login.png`](ui/01-login.png) | Inicio de sesión |
| [`ui/02-resumen.png`](ui/02-resumen.png) | Resumen: indicadores, gráficos y alertas |
| [`ui/03-trabajadores.png`](ui/03-trabajadores.png) | Trabajadores (tabla con columna de cargas familiares) |
| [`ui/04-contratos.png`](ui/04-contratos.png) | Contratos |
| [`ui/05-catalogos.png`](ui/05-catalogos.png) | Catálogos |
| [`ui/06-asistencia.png`](ui/06-asistencia.png) | Asistencia y registro de asistencia |
| [`ui/07-periodos.png`](ui/07-periodos.png) | Períodos |
| [`ui/08-planilla-liquidaciones.png`](ui/08-planilla-liquidaciones.png) | Planilla y liquidaciones (una sola hoja) |
| [`ui/09-vacaciones.png`](ui/09-vacaciones.png) | Vacaciones y calendario de feriados |
| [`ui/10-reportes.png`](ui/10-reportes.png) | Reportes |
| [`ui/11-auditoria.png`](ui/11-auditoria.png) | Auditoría |

## 1. Tokens de diseño

Se declaran como variables CSS en `:root` de `src/styles.css`; todo el resto de la hoja usa estas variables.

| Token | Valor | Uso |
|---|---|---|
| `--accent` | `#2563eb` por defecto; **`#0f766e` en la configuración del módulo** (`theme.accentColor` de `src/module-config.js`), aplicado al arrancar | Botones primarios, barras de gráficos, pestaña activa, foco |
| `--accent-soft` | `color-mix(in srgb, var(--accent) 12%, white)` | Fondos suaves (insignia de usuario, estados) |
| `--accent-strong` | `color-mix(in srgb, var(--accent) 82%, black)` | Texto de acento, hover del botón primario, *eyebrow* |
| `--bg` | `#f4f6fb` | Fondo de la página |
| `--surface` | `#ffffff` | Paneles, tarjetas, campos |
| `--surface-alt` | `#f8fafc` | Encabezado de tablas, barra de pestañas, avisos |
| `--text` | `#0f172a` | Texto principal |
| `--muted` | `#5b6475` | Texto secundario, descripciones |
| `--border` | `#dfe4ee` | Bordes de paneles, tablas y campos |
| `--danger` / `--danger-soft` | `#b42318` / `#fef3f2` | Errores, estados vencido/anulado |
| `--radius` | `16px` | Radio de los paneles |
| `--shadow` | `0 18px 40px rgba(15, 23, 42, 0.08)` | Paneles destacados |
| `--font` | `'Segoe UI', 'Inter', system-ui, -apple-system, sans-serif` | Toda la interfaz |

- **Fondo del `body`**: `radial-gradient(circle at 10% 0%, rgba(37, 99, 235, 0.08), transparent 45%), var(--bg)`.
- **Texto base**: 15 px, `line-height: 1.5`. Títulos: `h1` `clamp(1.8rem, 3vw, 2.5rem)`, `h2` 1.6rem, `h3` 1.05rem, todos con `letter-spacing: -0.02em` y sin margen.
- **Colores de estado** (insignias `.rrhh-badge-*`): ok `#ecfdf3` / texto `#067647` / borde `#abefc6`; advertencia `#fffaeb` / `#b54708` / `#fedf89`; peligro `var(--danger-soft)` / `var(--danger)` / `#fecdca`; neutro `var(--surface-alt)` / `var(--muted)` / `var(--border)`.
- **No hay modo oscuro.** La interfaz es solo clara.

## 2. Estructura de la pantalla

1. **Barra superior** (`header.topbar`, fija arriba): fondo `rgba(255,255,255,0.92)` con `backdrop-filter: blur(12px)`, borde inferior `var(--border)`, `padding: 14px 28px`. A la izquierda la marca: monograma de 44 × 44 px (iniciales del módulo, "RH", en blanco sobre `--accent`, radio 12 px, sombra `0 8px 18px rgba(15,23,42,0.18)`), luego el nombre del módulo ("Recursos Humanos y Planilla", 1.08rem, 700) y debajo el lema en mayúsculas espaciadas ("Espacio de trabajo RR.HH.", 0.76rem, `--muted`). A la derecha, con sesión iniciada: insignia del rol (píldora `--accent-soft` con texto `--accent-strong` en mayúsculas) y botón secundario "Cerrar sesión".
2. **Contenido** (`main.main-content.rrhh-main-only`): ancho máximo 1400 px centrado, `padding: 0 28px 40px`. **No hay barra lateral**: la navegación es por pestañas.
3. **Encabezado del espacio de trabajo**: *eyebrow* "RRHH / PLANILLA" (0.74rem, mayúsculas, `letter-spacing: 0.16em`, `--accent-strong`), título "Espacio de trabajo" y descripción "Gestione personal, contratos, nómina y reportes del módulo." (`--muted`). A la derecha, solo para el Administrador/a, el botón "Cargar/Restaurar Datos de Prueba".
4. **Barra de pestañas** (`.rrhh-tabs`, `role="tablist"`): contenedor `--surface-alt` con borde y radio 14 px, `padding: 6px`, `gap: 6px`. Pestaña (`.rrhh-tab`): `padding: 9px 16px`, radio 10 px, peso 600, color `--muted`; activa (`aria-selected="true"`): fondo `--surface`, texto `--accent-strong`, borde `--border` y sombra `0 4px 12px rgba(15,23,42,0.08)`. Orden: Resumen, Trabajadores, Contratos, Catálogos, Asistencia, Períodos, Planilla y liquidaciones, Vacaciones, Reportes, Auditoría (cada rol ve solo las suyas, FR-114b).
5. **Panel de la pestaña** (`.rrhh-panel`): una sección por pestaña con encabezado propio (título `h3` a la izquierda, descripción `.panel-copy` a su lado y acción principal arriba a la derecha).
6. **Inicio de sesión**: centrado vertical y horizontalmente; *eyebrow* "ACCESO", título "Iniciar sesión", subtítulo, y tarjeta `.panel` de máximo 420 px con Rol, Clave (con botón propio para mostrarla), ayuda con las claves demo y botón primario "Entrar" alineado a la derecha.

## 3. Componentes

| Componente | Especificación |
|---|---|
| **Panel** (`.panel`) | Borde `--border`, radio `--radius` (16 px), fondo `--surface`, sombra `0 1px 2px rgba(15,23,42,0.04)`, `padding: 22px` |
| **Botón primario** (`.button.button-primary`) | Fondo `--accent`, texto blanco, `padding: 11px 18px`, radio 11 px, peso 700, sombra `0 10px 22px` del acento al 28 %; hover `--accent-strong` y sube 1 px |
| **Botón secundario / fantasma** | Fondo `--surface` (secundario) o transparente (fantasma), borde `--border`, texto `--text` |
| **Botón pequeño** (`.button-small`) | `padding: 7px 12px`, 0.82rem |
| **Botón de peligro** | Fondo `--danger-soft`, texto `--danger`, borde del peligro al 26 % |
| **Campo** (`.field`) | Etiqueta 0.8rem/700 color `#334155`; control con `padding: 10px 12px`, borde `--border`, radio 10 px; foco: borde `--accent` y anillo `0 0 0 3px` del acento al 18 % |
| **Rejilla de formulario** (`.field-grid`) | `grid-template-columns: repeat(auto-fit, minmax(210px, 1fr))`, `gap: 14px 18px`; `.field-wide` ocupa toda la fila |
| **Error de campo** | Texto 0.78rem en `--danger` bajo el control, con `aria-invalid="true"` en el control (FR-109) |
| **Aviso de resultado** (`.rrhh-feedback`) | `padding: 10px 14px`, radio 10 px; éxito en verde `#15803d`, error con fondo `--danger-soft`; `role="status"` y `aria-live="polite"` (FR-109) |
| **Barra de filtros** (`.rrhh-toolbar`) | Fondo `--surface`, borde, radio 14 px, `padding: 14px 16px`, `gap: 12px`; etiquetas 0.85rem/600 |
| **Tabla** (`.rrhh-table`) | Fondo `--surface`, borde y radio 14 px; celdas `padding: 10px 12px` con borde inferior; encabezado 0.78rem en mayúsculas (`letter-spacing: 0.04em`), color `--muted`, fondo `--surface-alt`. RUT y acciones de fila sin saltos de línea; en pantallas angostas la tabla se desplaza dentro de su panel |
| **Insignia** (`.rrhh-badge`) | Píldora `padding: 3px 10px`, 0.75rem/700, colores de estado de la sección 1 |
| **Elemento de lista** (`.rrhh-list-item`) | Tarjeta `padding: 16px`, radio 14 px; título en negrita, metadatos en `--muted`, insignia de estado a la derecha (liquidaciones, novedades) |
| **Panel lateral de formulario** (`.rrhh-drawer`) | Capa fija con fondo `rgba(15,23,42,0.45)`; panel derecho de `min(560px, 100%)`, sombra `-8px 0 24px`; se abre con la acción principal ("Registrar trabajador", "Registrar contrato", etc.) y avisa de cambios sin guardar (FR-116) |
| **Paginación** (`.rrhh-pagination`) | Alineada a la derecha: "Anterior", estado "Página X de Y · N registro(s)" y "Siguiente" (FR-108, 25 filas) |
| **Avisos** (`.rrhh-notice`, `.rrhh-warning`, `.rrhh-privacy-notice`) | `padding: 12px 16px`, radio 12 px, fondo `--surface-alt`, texto `--muted` 0.9rem |
| **Estado vacío** (`.empty-state`) | Borde punteado, radio 14 px, `padding: 26px`, centrado, `--muted` |

## 4. Indicadores y gráficos (Resumen y Reportes)

- **Fila de indicadores** (`.rrhh-kpi-row`): `repeat(auto-fit, minmax(180px, 1fr))`, `gap: 12px`. Cada tarjeta `.rrhh-kpi`: etiqueta y detalle 0.85rem `--muted`, valor 1.75rem con cifras tabulares. Los indicadores que requieren acción llevan borde izquierdo de 4 px `#b45309`.
- **Rejilla de gráficos** (`.rrhh-chart-grid`): `repeat(auto-fit, minmax(300px, 1fr))`, `gap: 16px`.
- **Barras horizontales** (`.rrhh-hbar-*`): nombre, barra y cifra por fila, ordenadas de mayor a menor; barra de 14 px de alto en `--accent` con extremo redondeado de 4 px. Bajo 768 px la barra pasa a la línea siguiente.
- **Columnas por período** (`.rrhh-col-*`): 180 px de alto, base con línea `--border`; columnas en el acento al 45 % y la del último período en `--accent` sólido; solo la última muestra su cifra encima.
- **Interacción y accesibilidad**: cada barra o columna es enfocable (`tabindex="0"`), tiene `aria-label` y un *tooltip* al pasar el mouse o enfocar con teclado; cada gráfico ofrece "Ver datos en tabla" (`<details>`). Un solo color por gráfico (una serie), sin leyenda.
- **Medidor** (`.rrhh-meter`): saldo de vacaciones del Trabajador sobre el máximo de 30 días; pista de 10 px en el acento al 14 % y relleno `--accent`.

## 5. Diseño adaptable

- Puntos de corte: 1020 px, 900 px, **768 px** (formularios a una columna, filas de gráficos reacomodadas), 760 px y 640 px.
- Entre 768 y 1920 px no hay desplazamiento horizontal de la página; solo las tablas anchas se desplazan dentro de su contenedor (SC-031).
- Se respeta `prefers-reduced-motion: reduce`.
- **Impresión** (`@media print`): la liquidación se imprime limpia, sin barra superior, pestañas ni botones (FR-044).

## 6. Lista de chequeo visual por pantalla

Antes de dar por terminada una historia, su pantalla debe cumplir (SC-030):

1. Usa solo los tokens de la sección 1; el acento visible es `#0f766e`.
2. Tiene la estructura de la sección 2: barra superior, encabezado del espacio de trabajo y barra de pestañas.
3. Título a la izquierda y acción principal arriba a la derecha.
4. Tablas con fila de encabezado y paginación de 25 filas cuando corresponde.
5. Sin textos cortados ni desbordados entre 768 y 1920 px.
6. Contraste WCAG 2.2 AA y foco visible.
7. Se parece a su captura de `ui/`.
