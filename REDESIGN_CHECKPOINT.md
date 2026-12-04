# Checkpoint — Rediseño Minimalista Posada Chelem 2026

**Última actualización:** 2026-12-03  
**Estado actual:** **Rediseño Minimalismo 6.0 completado y validado** (Arquitectura Modular `PosadaModules.*` + UI 5 Pestañas + Motor de 54 Títulos Únicos + Estimador/Splitwise + Recomendador Qué Llevar + Concurso Pus.io Restaurado + Pie Editorial v6.0)  
**Modo de trabajo preferido por el usuario:** Hacer todo sin consultar (confirmado en sesión 2026-11-29).

---

## Decisiones de Diseño Confirmadas por el Usuario

1. **Filosofía Minimalista Total:** Reducir al mínimo la información en pantalla sin perder lo esencial para lograr organizar la posada. Sin glassmorphism/blur (`Patrones_de_Codigo.md`).
2. **Coche de Reyvell:** Pre-cargado con **4 lugares para pasajeros**, dejado abierto/editable para que Reyvell configure modelo, zona y horario sin perder pasajeros.
3. **Unificación Personajes + Progreso (Escala Épica tipo Videojuegos):**
   - **Rojo Carmesí (`#DC2626`) — Líder:** Top aportador / por encima del promedio.
   - **Dorado (`#D97706`) — Pilar:** Al día / equilibrado o Conductor VIP aportando.
   - **Morado (`#7C3AED`) — Impulsor:** Confirmado y aportando activamente.
   - **Azul (`#2563EB`) — Activo:** Confirmado/visto, pero aún sin aportes.
   - **Gris (`#94A3B8`) — Pendiente:** Sin confirmar *(si marcó "No va", atenuado y excluido de la división de gastos)*.
4. **Votaciones en Actividades + Claridad de "Quién lleva qué":** Voto toggle por actividad (`collab.votes`), orden por más votadas, filtros (`Todos` / `Sin responsable` / `Mis insumos`), Básicos integrados y Cronograma colapsable.
5. **No Comestibles = `$0 MXN`:** Laptops, bocinas, equipo de sonido, proyectores, consolas, cables, hieleras, sillas, etc. no cuentan como gasto (`isNonEdibleItem()` + toggle manual `toggleItemNonEdible()`).
6. **Gastos Personales y Comunitarios:** Sección dedicada con registro transparente (comunitarios entran a cuota justa; personales visibles sin inflar cuota), ranking de quién ha gastado más y balance neto.
7. **Resumen Visual Compartible (WhatsApp):** Sección con selector de miembro + vista **Mi Resumen** y vista **Estado General de la Posada**, con **gráficas SVG muy bonitas y pulidas** (anillos donut, barras comparativas) y exportación directa a **imagen PNG HD (`<canvas>` 2x)** + texto para WhatsApp.
8. **Chat Pus.io Minimalista y Ocultable:** Eliminar personalización de Pus.io, concurso Pus.io y bandeja estática de sugerencias. Reemplazar por un **botón flotante minimalista** que el usuario puede mostrar/ocultar para abrir un chat organizacional con chips de sugerencias dinámicas según brechas en vivo de la posada.

---

## Restricciones Técnicas Críticas (No Romper)

- **Sesión permanente Google OAuth (`ERR-070`):** Conservar intacta la bóveda (`FINAL_GOOGLE_AUTH_EPOCH`, `IndexedDB`, cookie 10 años, escudo `isExplicitUserSignOut`).
- **Prevención de regresiones CSS (`ERR-069`):** Definir todas las variables `var(--*)` en `:root`, mantener breakpoints responsivos unificados y evitar `1fr` vertical stretch.
- **Producción 100% estática:** GitHub Pages sincroniza vía Supabase REST (`posada_sync`, `key=eq.global_state`).

---

## Avance por Pasos

- [x] **Paso 1 — Datos y Lógica Base (Completado y validado con `node --check` y `py_compile`)**
  - `js/app.js`: `isNonEdibleItem()`, `estimateTotalCostMXNFor13()` ($0 equipo), `expensesList` en `localStorage` + Supabase `global_state`, `ensureReyvellCar()` (4 pasajeros), `openEditCarModal()` y edición in-place en `carForm`, `toggleVoteCollab()`, `toggleItemNonEdible()`, `addExpenseRecord()`, `deleteExpenseRecord()`, `computePosadaFinanceAndTiers()` (escala épica + fix de conteo `seats + 1`).
  - `backend/initial_data.py`: Reyvell `puedo_dar_coche: 1` + coche de Reyvell (4 pasajeros).
  - `scripts/send_posada_reminders.py`: `is_non_edible_item()` retornando `$0` en `estimate_cost_mxn()`.
- [x] **Paso 2 — Estructura HTML Minimalista (`index.html`) (Completado y validado)**
  - Reducido de 984 a 846 líneas eliminando el panel 3-columnas del hero, pestañas móviles redundantes, guía fija de 4 pasos, menú de personalización de Pus.io y modal del Concurso Pus.io.
  - Nueva arquitectura de 5 secciones esenciales: `Gente & Progreso` (unificado con leyenda de Escala Épica), `Caravana & Autos`, `Actividades` (con filtro `Todos / Sin responsable / Mis insumos`, Básicos integrados y Cronograma colapsable `<details>`), `Gastos & Ranking` (comunitarios vs personales) y `Resumen Visual` (SVG + PNG HD + WhatsApp).
  - Nuevo widget flotante ocultable de Chat Pus.io (`#pusioFloatingRoot` / `#pusioFloatingChat` / `#btnTogglePusioChat`) con chips dinámicos de brechas.
  - Conservado intacto `#modalAuth` (Google OAuth permanente `ERR-070`), `#modalRobotStudio`, `#modalCar`, `#modalCarDetail` y `#modalMoveSubItem`.
- [x] **Paso 3 — Estilos CSS Minimalistas y Escala Épica (`css/style.css`) (Completado y validado)**
  - Eliminados todos los `backdrop-filter: blur(...)` restantes (0 desenfoques/glassmorphism, superficies sólidas editoriales).
  - Definidos los tokens de la **Escala Épica** en `:root` (`--tier-leader` `#DC2626`, `--tier-pillar` `#D97706`, `--tier-booster` `#7C3AED`, `--tier-active` `#2563EB`, `--tier-pending` `#94A3B8` y sus tintes).
  - Añadidos estilos completos para las 5 secciones minimalistas (Gente & Progreso unificado, Caravana sin estiramiento vertical `ERR-069`, Actividades con botones de votación y badges `$0`, Cronograma colapsable `<details>`, Gastos & Ranking, Resumen Visual SVG) y el widget flotante ocultable de Pus.io, con breakpoints responsivos en `1024px` y `640px`.
- [x] **Paso 4 — Vistas Interactivas en JS (`js/app.js`) (Completado y validado con `node --check`)**
  - **Gente & Progreso unificado:** Tarjetas ordenadas por Escala Épica (`Líder`, `Pilar`, `Impulsor`, `Activo`, `Pendiente`, `No va`), barra de progreso individual coloreada por rango, KPIs clickeables y avance global en tiempo real.
  - **Caravana editable:** Botón `"Editar modelo, zona u horario"` en `openCarDetailModal()` para conductores (incluyendo el coche pre-cargado de Reyvell) y cálculo de asientos `seats + 1` en barra superior y KPIs.
  - **Actividades con votación y responsables:** Ordenamiento por más votadas (`collab.votes`), botón toggle `▲ N` en cada tarjeta, filtro `Todos / Sin responsable / Mis insumos` con auto-expansión, y badge `Equipo • $0` + botón toggle `$0 / $+` por insumo.
  - **Gastos & Ranking (`renderExpensesSection`):** Resumen financiero (cuota justa comunitaria, comunitario real, personales, equipo `$0`), ranking con balance neto (`+$X a favor` / `-$X por cubrir` / `Al día`) y bitácora transparente con eliminación para autor/admin.
  - **Quick-Nav, Scroll-Spy y Chat Pus.io flotante:** Scroll-spy actualizado a las 5 secciones, contadores en vivo (`#qnCarsCount`, `#qnExpensesTotal`) y `togglePusioChat()` / `focusPusioWithPrompt()` conectados al panel flotante.
- [x] **Paso 5 — Resumen Visual Compartible con Gráficas SVG + Export PNG HD + Botón Flotante de Chat Pus.io Dinámico (`js/app.js`) (Completado y validado con `node --check`)**
  - Gráficas SVG nativas (`buildSvgDonutChart`, `buildSvgBarChart`) para vista **Mi Resumen** (cobertura de cuota coloreada por Escala Épica + comparativa MXN) y vista **Estado General** (avance global + distribución del grupo en la Escala Épica).
  - Exportación nativa **PNG HD 2x** (`exportVisualSummaryPng()` sobre `<canvas>` sin dependencias externas ni errores CORS) + texto formateado para **WhatsApp** (`shareVisualSummaryWhatsApp()`).
  - `renderDynamicSparks()` actualizado en el panel flotante de Pus.io para mostrar chips de brechas organizacionales en vivo (asientos faltantes, insumos sin responsable, invitados por confirmar) + sugerencias frescas no duplicadas.
- [x] **Paso 6 — Validación (`node --check`, `py_compile`, `tests/test_backend_headless.py` 8/8 OK, Google OAuth `ERR-070` intacto, 0 `backdrop-filter`) y commit/push**
- [x] **Zen 4.0 / 4.1 (`1290d62`, `ad0ad72`)** — Aporte Integral, 4 bloques horarios, DJ sets, 10 Reels IG, Juegos de Mesa con sub-votación, sin barra de clima, tarjetas de 1 fila por horario, vista Agenda + panel lateral y Pus.io animado.
- [x] **Zen 4.2 (Ajustes de Líder, Montaje/Participación `$0` y consistencia)**
  - `js/app.js`: Organizador (`titorvc08@gmail.com`) sube a `orgPts = 50` y garantiza rango **Líder** (`m.isOrganizer || (m.score >= 55 && (ratio >= 0.78 || m.score === maxScore))`) para evitar desplazamiento por el combo Casa + Auto VIP.
  - `js/app.js` y `scripts/send_posada_reminders.py`: `NON_EDIBLE_REGEX` / `NON_EDIBLE_RE` ampliados para incluir montaje, coordinación, logística, limpieza y participación en actividades con costo `$0 MXN`.
  - `js/app.js`: Corregidos 9 llamados que pasaban `.name` en vez del objeto a `estimateTotalCostMXNFor13()`, ignorando `isNonEdible` y actividades canceladas; unificado el KPI `"Sin responsable"` con `setAgendaBoardView('unclaimed')`.
  - `index.html`: Cache-busting actualizado a `?v=20261128_04`.
- [x] **Claridad 5.0 (Rediseño Conceptual Ultra-Limpio — 2026-11-29)**
  - **Hero en 1 sola franja:** `Posada Chelem · Casa de Reyvell · Sáb 19 Dic 2026` + contador inline compacto en `JetBrains Mono` (gana ~140px de espacio útil inmediato).
  - **Plan dividido en 2 sub-vistas cristalinas (`Itinerario` vs `Qué llevar`):**
    - **Itinerario:** Línea de tiempo editorial por **2 Días (`Sábado 19 Dic` / `Domingo 20 Dic`)** y **4 Momentos del Día** (`Tarde 14:00–18:30`, `Noche 19:00–22:30`, `Trasnoche 22:30+`, `Mañana 09:00–14:00`) con riel vertical continuo, columna de hora protagonista (`17:00`, `20:00`, etc.) y orden cronológico real (`parseTimeToMinutes`).
    - **Qué llevar:** Lista plana unificada que reúne todos los insumos de actividades + juegos de mesa + Básicos de la Casa en un solo lugar, filtrable por `Faltan` (default), `Mis cosas` y `Todo` (con bloque colapsable para ya cubiertos) y enlace directo al horario/actividad de cada insumo.
  - **Panel lateral con Modo Invitado vs Modo Edición (`Editar`):** Al abrir una actividad solo se muestran lectura, votos y botón `Yo lo llevo`; los controles administrativos (cambiar bloque horario, input de hora exacta `<input type="time">`, Elegir/Descartar/↑/↓/Eliminar, `$0/$+`, editar/mover/borrar insumos y agregar nuevos) permanecen ocultos hasta pulsar `Editar`. Cierre con tecla `Escape`.
  - **Firma Especial de Organizador (Blanco Puro & Azul Celeste Lumínico):** Tokens `--org-sky` (`#0284C7`), `--org-azure` (`#0EA5E9`), `--org-halo` (`#38BDF8`), `--org-cloud` (`#F0F9FF`), `--org-mist` (`#E0F2FE`) aplicados a la tarjeta de Tito en `Gente & Progreso`, leyenda de rangos (`✦ Organizador`), cápsula de sesión superior, ranking de gastos y Resumen Visual (SVG + PNG HD).
  - **Validación:** `node --check`, `py_compile`, auditoría de 26 CSS vars en `:root`, `0 backdrop-filter`, `ERR-070` intacto y `tests/test_backend_headless.py` 8/8 OK. Cache-busting `?v=20261129_05`.
- [x] **Minimalismo 6.0 (Arquitectura Modular + 5 Pestañas + Títulos + Splitwise — 2026-12-03)**
  - **4 Módulos Browser de Lógica Pura (`js/modules/*.js` -> `window.PosadaModules.*`, patrón UMD dual Browser + Node.js sin dependencias DOM en top-level):**
    - `js/modules/titles_engine.js` (`TitlesEngine`, 825 líneas): Catálogo de **54 títulos únicos** distribuidos en **7 ramas** (`org` 5, `caravan` 7, `food` 10, `vibe` 10, `finance` 8, `democracy` 7, `pusio` 7) + **24 fallbacks determinísticos** (`FALLBACK_TITLES`), con niveles de rareza (`común`, `raro`, `épico`, `legendario`). Incluye los nombres exactos aprobados (`"Rey de los Juegos"`, `"Diseñador de Pus.io"`, `"Estilista de Muñequitos"`, `"Proponente de Premios"`), desbloqueo directo de `"Mente Maestra"` para el organizador (`titorvc08@gmail.com`), selector HTML seguro contra XSS y `resolveUniqueEquippedTitles()` garantizando **cero títulos equipados duplicados**.
    - `js/modules/expenses_calculator.js` (`ExpensesCalculator`, 365 líneas): `computeBudgetEstimate()` considerando exclusivamente actividades `confirmed` + `additionals` + equipo/dinámicas en `$0 MXN` + `budgetOverrides` (respetando overrides en `0`), atribución estricta de gasto real por `linkedItemId` (separando `unlinkedRealTotal`), `computeMinimumTransfers()` (algoritmo greedy estilo Splitwise con guardas `Number.isFinite` y tolerancia near-zero `[-1, 1]`) y `formatSettlementForWhatsApp()`.
    - `js/modules/bring_recommender.js` (`BringRecommender`, 200 líneas): `suggestItemsForMember()` que propone 1–2 insumos sin responsable (excluyendo `proposed`/`cancelled` y respetando `targetQty` parcial) ajustados al `gapMxn` personal, con fallback limpio a apoyo `$0 MXN` cuando no hay brecha monetaria o solo resta equipo.
    - `js/modules/organize_schedule.js` (`OrganizeSchedule`, 200 líneas): `isOrganizeScheduleMode` con valor inicial `false`, habilitación de arrastrar y soltar (drag & drop) entre bloques `stage1`/`stage2`/`stage2b`/`stage3` y controles móviles (`↑`/`↓` + selector de bloque) con `event.stopPropagation()` para evitar abrir el cajón lateral al reordenar.
  - **UI Minimalista de 5 Pestañas y CSS Depurado (`index.html` 861 líneas, `css/style.css` 4,574 líneas depuradas desde 13,873):**
    - **Header y mini-perfil fijo:** Franja compacta con `Posada Chelem · Sáb 19 Dic 2026`, contador regresivo inline (`#cdDays`, `#cdHours`, `#cdMins`, `#cdSecs`) y tarjeta `#headerMiniProfile` con avatar Bottts dentro de anillo de Escala Épica, título equipado único y barra de progreso (`#headerMiniProgressFill`), además de botón hermano `#btnHeaderEditRobot` (sin botones anidados).
    - **5 pestañas principales (`#quickNavBar`):** `1. Decidir` (`#paneDecide`), `2. Llevar` (`#paneBring`), `3. Gastos` (`#paneExpenses`), `4. Coches` (`#paneCars`) y `5. Grupo & Pus.io` (`#paneGroup`).
    - **Separación estricta de identidades:** `"Tu muñequito"` (`#crewAvatarBoard` + `#modalMemberQuickSummary`) separado del `"Concurso de Pus.io"` (`#pusioContestSection` restaurado con podio Top 3 `#contestPodium`, `selectPusioForCustomization()`, `submitCurrentPusioToContest()`, `#contestSubmissionsGrid` y `#contestRewardChips`).
    - **Pie de página editorial minimalista (`<footer class="site-footer-credit">`):** Visible en las 5 pestañas con `Posada Chelem 2026 · v6.0` y enlace externo `Roberto Vargas — Agentic AI Engineer` -> `https://titorvc.github.io/` (sin referencias a `radar.html` ni `job-hunter`). Cache-busting `?v=20261203_01`.
    - **Cumplimiento `ERR-069`:** `0` ocurrencias de `backdrop-filter`, `67` tokens declarados en `:root` (`57` usados, `0` indefinidos), breakpoints estrictamente unificados en `1024px` y `640px` (más `@media (prefers-reduced-motion: reduce)`), grids `minmax(min(100%, ...), 1fr)` sin desborde horizontal a `390px`, objetivos táctiles `>= 44px` y 4 paletas sólidas de alto contraste por momento del día (`--moment-tarde-*`, `--moment-noche-*`, `--moment-trasnoche-*`, `--moment-manana-*`).
  - **Cableado en `js/app.js` (9,960 líneas), Retrocompatibilidad y Guardrails:**
    - Retrocompatibilidad con Supabase `posada_sync` (`global_state.data`) preservando cargas previas y sumando `budgetOverrides` (persistido en `localStorage` `posada_budget_overrides_v1` y sincronizado en la nube), `linkedItemId` opcional en `expensesList` y `member.customTitle`.
    - Integridad de Google OAuth permanente (`ERR-070`): líneas `1–989` (incluyendo bloques `374–387` y `596–989`, `FINAL_GOOGLE_AUTH_EPOCH`, `posada_auth_vault_v1`, `isExplicitUserSignOut`) intactas (primer hunk de diff en línea `1091`), y `#modalAuth` (`index.html` líneas `499–563`) conservado sin cambios.
  - **Resultados de Verificación (Gate 1 + Gate 2):**
    - `node --check` en los 4 `js/modules/*.js`, `js/app.js` y `tests/test_modules_headless.js`: **PASS** (código de salida `0`, 6/6 archivos).
    - `grep -c "backdrop-filter" css/style.css`: **`0`** (código de salida `1`).
    - Auditoría `ERR-070` OAuth (`js/app.js` `1–989` y `#modalAuth`) + auditoría de pie editorial, tokens `:root` (`67` declarados / `0` indefinidos) y `@media` (`1024px`/`640px`): **PASS**.
    - `python3 tests/test_backend_headless.py`: **8/8 PASS** (`Ran 8 tests in 0.182s — OK`).
    - `node tests/test_modules_headless.js`: **23/23 PASS** (`0` fallos, validado en 2 ejecuciones consecutivas).
    - Revisores Cold-Start de Gate 2 (Shard 1 y Shard 2) + Challenger Empírico (VM DOM headless + casos borde): **PASS**.

---

## Cómo Retomar en la Siguiente Sesión

El rediseño **Minimalismo 6.0** está completado y validado (`tests/test_backend_headless.py` 8/8 OK, `tests/test_modules_headless.js` 23/23 OK). Para futuras mejoras, indica: *"Revisemos `REDESIGN_CHECKPOINT.md` antes de continuar."*
