# Checkpoint — Rediseño Minimalista Posada Chelem 2026

**Última actualización:** 2026-11-28  
**Estado actual:** **Rediseño Minimalista 3.0 completado y validado (Pasos 1 al 6)**  
**Modo de trabajo preferido por el usuario:** Paso por paso (pedir confirmación antes de cada paso).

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

---

## Cómo Retomar en la Siguiente Sesión

Indica: *"Retomemos el rediseño de Posada Chelem desde el Paso 2 leyendo `REDESIGN_CHECKPOINT.md`."*
