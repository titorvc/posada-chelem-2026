(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.PosadaModules = root.PosadaModules || {};
    root.PosadaModules.TitlesEngine = api;
  }
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this), function () {
  "use strict";

  const ORGANIZER_EMAIL = "titorvc08@gmail.com";
  const HOST_EMAIL = "reyvelljk87@gmail.com";

  const EPICITY_TIERS = [
    { key: "épico",      slug: "epico",      rank: 5, label: "Épico",      color: "#DC2626", tint: "#FEF2F2", border: "#FECACA" },
    { key: "legendario", slug: "legendario", rank: 4, label: "Legendario", color: "#D97706", tint: "#FFFBEB", border: "#FDE68A" },
    { key: "mítico",     slug: "mitico",     rank: 3, label: "Mítico",     color: "#7C3AED", tint: "#F5F3FF", border: "#DDD6FE" },
    { key: "especial",   slug: "especial",   rank: 2, label: "Especial",   color: "#2563EB", tint: "#EFF6FF", border: "#BFDBFE" },
    { key: "base",       slug: "base",       rank: 1, label: "Base",       color: "#64748B", tint: "#F8FAFC", border: "#CBD5E1" }
  ];

  const RARITY_META = EPICITY_TIERS.reduce((acc, tier) => {
    acc[tier.key] = tier;
    return acc;
  }, {});

  const RARITY_RANKS = EPICITY_TIERS.reduce((acc, tier) => {
    acc[tier.key] = tier.rank;
    return acc;
  }, {});

  function getRaritySlug(rarity) {
    const raw = String(rarity || "base").trim().toLowerCase();
    if (RARITY_META[raw]) return RARITY_META[raw].slug;
    const normalized = raw
      .replace(/[á]/g, "a")
      .replace(/[é]/g, "e")
      .replace(/[í]/g, "i")
      .replace(/[ó]/g, "o")
      .replace(/[ú]/g, "u");
    if (
      normalized === "epico" ||
      normalized === "legendario" ||
      normalized === "mitico" ||
      normalized === "especial" ||
      normalized === "base"
    ) {
      return normalized;
    }
    return "base";
  }

  const TITLE_BRANCHES = [
    { key: "org",       label: "Organización & Sede",          count: 12 },
    { key: "caravan",   label: "Caravana & Transporte",        count: 16 },
    { key: "food",      label: "Parrilla, Comida & Bebidas",   count: 23 },
    { key: "vibe",      label: "Música, Juegos & Ambiente",    count: 23 },
    { key: "finance",   label: "Finanzas & Equidad",           count: 17 },
    { key: "democracy", label: "Democracia & Decisiones",      count: 15 },
    { key: "pusio",     label: "Cultura Pus.io & Creatividad", count: 15 },
    { key: "libre",     label: "Vibra Libre (Elección)",       count: 25 }
  ];

  const BRANCH_LABEL_MAP = TITLE_BRANCHES.reduce((acc, b) => {
    acc[b.key] = b.label;
    return acc;
  }, {});

  function def(id, label, branch, rarity, hint, extra) {
    return {
      id,
      label,
      branch,
      branchLabel: BRANCH_LABEL_MAP[branch] || branch,
      rarity,
      rarityRank: RARITY_RANKS[rarity] || 1,
      hint,
      ...(extra && typeof extra === "object" ? extra : {})
    };
  }

  const TITLE_CATALOG = [
    // 1. org — Organización & Sede (12)
    def("organizador_supremo",     "Organizador Supremo",     "org", "épico",      "Coordina la posada como organizador principal."),
    def("anfitrion_de_chelem",     "Anfitrión de Chelem",     "org", "épico",      "Recibe al grupo en casa en Chelem."),
    def("arquitecto_del_plan",     "Arquitecto del Plan",     "org", "legendario", "Propón 2 o más actividades para el itinerario."),
    def("guardian_del_itinerario", "Guardián del Itinerario", "org", "mítico",     "Propón al menos 1 actividad confirmada en la agenda."),
    def("mente_maestra",           "Mente Maestra",           "org", "épico",      "Completa 6 hitos de participación integral (el organizador inicia con +2 de ventaja)."),
    def("cacique_de_la_costa",     "Cacique de la Costa",     "org", "épico",      "Participa en los 4 bloques horarios: Tarde, Noche, Trasnoche y Mañana."),
    def("leyenda_total_chelem",    "Leyenda Total de Chelem", "org", "épico",      "Activa participación real en 5 o más ramas distintas de la posada."),
    def("estratega_supremo",       "Estratega Supremo",       "org", "épico",      "Propón 3 o más actividades y logra al menos 2 confirmadas."),
    def("senor_del_itinerario",    "Señor del Itinerario",    "org", "épico",      "Combo: propón 2+ actividades y aparta 3+ insumos para el grupo."),
    def("mente_del_caos",          "Mente del Caos",          "org", "épico",      "Combo: propón una actividad, emite 6+ votos y participa en Trasnoche."),
    def("director_de_logistica",   "Director de Logística",   "org", "legendario", "Confirma tu asistencia y aporta 2+ insumos de equipo ($0 MXN)."),
    def("arquitecto_de_chelem",    "Arquitecto de Chelem",    "org", "legendario", "Activa participación en 4 o más ramas distintas del evento."),

    // 2. caravan — Caravana & Transporte (16)
    def("piloto_vip",             "Piloto VIP",             "caravan", "legendario", "Ofrece tu auto en la caravana hacia Chelem."),
    def("capitan_de_caravana",    "Capitán de Caravana",    "caravan", "épico",      "Conduce un auto con zona, hora y al menos 2 pasajeros."),
    def("rayo_de_periferico",     "Rayo de Periférico",     "caravan", "mítico",     "Configura hora de salida y zona de punto de encuentro en tu coche."),
    def("ruta_segura",            "Ruta Segura",            "caravan", "mítico",     "Lleva tu coche confirmado con plazas disponibles o completas."),
    def("copiloto_oficial",       "Copiloto Oficial",       "caravan", "especial",   "Asegura tu asiento como pasajero en la caravana."),
    def("pasajero_puntual",       "Pasajero Puntual",       "caravan", "base",       "Confirma tu asistencia y súmate a un coche de la caravana."),
    def("navegante_de_chelem",    "Navegante de Chelem",    "caravan", "base",       "Define tu modo de viaje (conductor o pasajero)."),
    def("escudero_de_ruta",       "Escudero de Ruta",       "caravan", "especial",   "Viaja en un coche de la caravana con 3 o más ocupantes."),
    def("caravana_full",          "Caravana Full",          "caravan", "épico",      "Llena todos los asientos disponibles de tu coche hacia Chelem."),
    def("titan_de_la_caravana",   "Titán de la Caravana",   "caravan", "épico",      "Combo: llena tu auto hacia Chelem y además aparta 2+ insumos."),
    def("general_del_periferico", "General del Periférico", "caravan", "épico",      "Conduce un coche configurado con 3 o más pasajeros a bordo."),
    def("guardian_del_malecon",   "Guardián del Malecón",   "caravan", "épico",      "Combo: conduce coche configurado hacia Chelem y aporta parrilla o bebidas."),
    def("expreso_progreso",       "Expreso Progreso",       "caravan", "épico",      "Combo: ofrece coche configurado y cubre al menos tu cuota comunitaria."),
    def("comandante_de_ruta",     "Comandante de Ruta",     "caravan", "legendario", "Conduce coche configurado y participa en al menos 2 bloques horarios."),
    def("copiloto_de_oro",        "Copiloto de Oro",        "caravan", "mítico",     "Viaja como pasajero confirmado y aparta 2+ insumos para el grupo."),
    def("explorador_del_puerto",  "Explorador del Puerto",  "caravan", "especial",   "Confirma asistencia, asegura lugar en caravana y vota en la agenda."),

    // 3. food — Parrilla, Comida & Bebidas (23)
    def("maestro_parrillero",    "Maestro Parrillero",    "food", "épico",      "Aparta cortes, carne, pollo o carbón para la parrilla."),
    def("chef_de_la_costa",      "Chef de la Costa",      "food", "legendario", "Lleva platillos principales o aporta 2+ insumos de comida."),
    def("sommelier_del_grupo",   "Sommelier del Grupo",   "food", "mítico",     "Aparta cerveza, destilados o bebidas especiales."),
    def("senor_del_hielo",       "Señor del Hielo",       "food", "mítico",     "Asegura bolsas de hielo o hieleras para el grupo."),
    def("proveedor_de_botanas",  "Proveedor de Botanas",  "food", "base",       "Lleva botanas, papas, totopos o dips."),
    def("rey_del_carbon",        "Rey del Carbón",        "food", "especial",   "Asegura el carbón y encendedor para el asador."),
    def("banquetero_oficial",    "Banquetero Oficial",    "food", "legendario", "Cubre insumos de comida junto con platos, cubiertos o salsas."),
    def("mixologo_de_playa",     "Mixólogo de Playa",     "food", "especial",   "Lleva refrescos, mezcladores, limones o agua natural."),
    def("desayunador_estrella",  "Desayunador Estrella",  "food", "especial",   "Aporta insumos para el bloque de Domingo Mañana."),
    def("salva_hambres",         "Salva-Hambres",         "food", "base",       "Aparta al menos 1 insumo comestible o básico de comida."),
    def("rey_del_ceviche",       "Rey del Ceviche",       "food", "mítico",     "Aparta mariscos, ceviche, pescado o platillo del bloque playero."),
    def("maestro_taquero",       "Maestro Taquero",       "food", "especial",   "Asegura tacos, tortillas, salsas o guacamole para el grupo."),
    def("guardian_del_desayuno", "Guardián del Desayuno", "food", "base",       "Aporta café, pan, huevo, chilaquiles o fruta para la mañana."),
    def("emperador_del_fuego",   "Emperador del Fuego",   "food", "épico",      "Aparta parrilla o carne junto con carbón o 3+ insumos comestibles."),
    def("dios_del_asador",       "Dios del Asador",       "food", "épico",      "Combo: aporta parrilla o plato principal y registra $400+ MXN comunitarios."),
    def("salvador_de_la_cruda",  "Salvador de la Cruda",  "food", "épico",      "Aporta desayuno en Domingo Mañana y además asegura bebidas o hielo."),
    def("cacique_del_banquete",  "Cacique del Banquete",  "food", "épico",      "Aparta 5 o más insumos comestibles o básicos de comida."),
    def("alquimista_de_la_barra","Alquimista de la Barra","food", "épico",      "Asegura alcohol, hielo y mezcladores o refrescos para la barra."),
    def("capitan_de_las_chelas", "Capitán de las Chelas", "food", "legendario", "Asegura cervezas o destilados junto con hielo o hielera."),
    def("senor_de_los_tacos",    "Señor de los Tacos",    "food", "legendario", "Aporta tacos o carne junto con tortillas, salsas o guacamole."),
    def("patron_de_la_hielera",  "Patrón de la Hielera",  "food", "mítico",     "Lleva hielo o hielera junto con botanas o refrescos."),
    def("chef_de_trasnoche",     "Chef de Trasnoche",     "food", "mítico",     "Aporta botanas o comida para el bloque de Trasnoche."),
    def("guardian_del_limon",    "Guardián del Limón",    "food", "especial",   "Aporta limones, salsas, guacamole o desechables esenciales."),

    // 4. vibe — Música, Juegos & Ambiente (23)
    def("dj_del_atardecer",           "DJ del Atardecer",           "vibe", "mítico",     "Lleva equipo o coordina música en el bloque Sáb. Tarde."),
    def("dj_de_piscina",              "DJ de Piscina",              "vibe", "mítico",     "Lleva música o sonido para el bloque Dom. Mañana."),
    def("rey_de_los_juegos",          "Rey de los Juegos",          "vibe", "legendario", "Aporta consolas, controles o 2+ juegos para el grupo."),
    def("estratega_de_mesa",          "Estratega de Mesa",          "vibe", "especial",   "Ofrece llevar al menos 1 juego de mesa del tablero."),
    def("director_de_reels",          "Director de Reels",          "vibe", "especial",   "Vota en 2 o más dinámicas/reels de Instagram."),
    def("alma_de_la_trasnoche",       "Alma de la Trasnoche",       "vibe", "especial",   "Participa o aporta en actividades del bloque Trasnoche."),
    def("curador_de_cine",            "Curador de Cine",            "vibe", "especial",   "Vota o propone actividades nocturnas, cine o fogata."),
    def("rey_del_cotorreo",           "Rey del Cotorreo",           "vibe", "base",       "Vota en dinámicas o juegos de mesa del evento."),
    def("maestro_del_sonido",         "Maestro del Sonido",         "vibe", "legendario", "Aparta bocina, controlador DJ, cables o equipo de audio."),
    def("productor_de_equipo",        "Productor de Equipo",        "vibe", "especial",   "Lleva equipo o montaje no comestible ($0 MXN) para una dinámica."),
    def("anfitrion_de_fogata",        "Anfitrión de Fogata",        "vibe", "mítico",     "Participa o aporta en fogata, terror o velada nocturna."),
    def("campeon_de_retas",           "Campeón de Retas",           "vibe", "mítico",     "Vota por 2+ juegos de mesa o lleva un juego para armar reta."),
    def("cazador_de_reels",           "Cazador de Reels",           "vibe", "base",       "Vota en al menos 1 dinámica de Instagram de la posada."),
    def("senor_del_ritmo",            "Señor del Ritmo",            "vibe", "épico",      "Aporta equipo de sonido o DJ y participa en 2+ bloques horarios."),
    def("monarca_del_after",          "Monarca del After",          "vibe", "épico",      "Participa en Trasnoche, vota en 3+ dinámicas/juegos y aparta 1+ insumo."),
    def("campeon_absoluto_de_juegos", "Campeón Absoluto de Juegos", "vibe", "épico",      "Lleva consola o 2+ juegos de mesa y vota en 3+ opciones de juegos."),
    def("productor_estelar",          "Productor Estelar",          "vibe", "épico",      "Aporta 3 o más equipos o montajes ($0 MXN) para la posada."),
    def("alma_inmortal_de_chelem",    "Alma Inmortal de Chelem",    "vibe", "épico",      "Combo: aporta audio o juegos, vota dinámicas y participa en 3+ bloques."),
    def("leyenda_de_la_fogata",       "Leyenda de la Fogata",       "vibe", "legendario", "Participa en Trasnoche y aporta equipo, leña o snacks nocturnos."),
    def("maestro_de_dinamicas",       "Maestro de Dinámicas",       "vibe", "legendario", "Vota en 4 o más reels o dinámicas de Instagram."),
    def("dj_residente_chelem",        "DJ Residente Chelem",        "vibe", "mítico",     "Confirma asistencia y aparta audio, bocina o consola DJ."),
    def("coleccionista_de_tableros",  "Coleccionista de Tableros",  "vibe", "mítico",     "Ofrece llevar 2 o más juegos de mesa distintos."),
    def("animador_de_alberca",        "Animador de Alberca",        "vibe", "especial",   "Participa o vota en actividades de Domingo Mañana / Piscina."),

    // 5. finance — Finanzas & Equidad (17)
    def("patrocinador_epico",       "Patrocinador Épico",       "finance", "épico",      "Cubre al menos 1.5x la cuota justa comunitaria."),
    def("mecenas_de_la_posada",     "Mecenas de la Posada",     "finance", "legendario", "Registra gastos comunitarios reales por $500+ MXN."),
    def("cuentas_claras",           "Cuentas Claras",           "finance", "especial",   "Registra al menos 1 gasto real (comunitario o personal)."),
    def("tesorero_transparente",    "Tesorero Transparente",    "finance", "mítico",     "Vincula un gasto real directo a un insumo de la lista."),
    def("inversionista_temprano",   "Inversionista Temprano",   "finance", "mítico",     "Alcanza la cuota estimada o comunitaria con anticipación."),
    def("equilibrista_financiero",  "Equilibrista Financiero",  "finance", "mítico",     "Mantén tu balance dentro del equilibrio justo de la posada."),
    def("soporte_logistico_0",      "Soporte Logístico ($0)",   "finance", "especial",   "Aporta equipo, montaje o logística de $0 MXN."),
    def("pilar_comunitario",        "Pilar Comunitario",        "finance", "especial",   "Aparta 2 o más insumos entre actividades confirmadas y básicos."),
    def("angel_de_la_posada",       "Ángel de la Posada",       "finance", "épico",      "Supera $800 MXN en aportaciones o gastos comunitarios."),
    def("almacen_andante",          "Almacén Andante",          "finance", "legendario", "Aparta 4 o más insumos distintos entre actividades y básicos."),
    def("magnate_de_chelem",        "Magnate de Chelem",        "finance", "épico",      "Supera $1,200 MXN en aportaciones o gastos comunitarios."),
    def("coloso_del_abasto",        "Coloso del Abasto",        "finance", "épico",      "Aparta 6 o más insumos distintos entre actividades y básicos."),
    def("patron_de_cuentas_claras", "Patrón de Cuentas Claras", "finance", "épico",      "Registra 3+ gastos reales y vincula al menos 2 a insumos."),
    def("escudo_financiero",        "Escudo Financiero",        "finance", "épico",      "Combo: cubre 1.2x la cuota justa y además aporta equipo de $0 MXN."),
    def("tesorero_legendario",      "Tesorero Legendario",      "finance", "legendario", "Vincula 2 o más gastos reales directamente a insumos."),
    def("proveedor_estrella",       "Proveedor Estrella",       "finance", "mítico",     "Aparta 3 o más insumos entre actividades y básicos."),
    def("cazador_de_tickets",       "Cazador de Tickets",       "finance", "especial",   "Registra 2 o más gastos reales (comunitarios o personales)."),

    // 6. democracy — Democracia & Decisiones (15)
    def("votante_decisivo",       "Votante Decisivo",       "democracy", "legendario", "Emite 4 o más votos en actividades del itinerario."),
    def("voz_del_pueblo",         "Voz del Pueblo",         "democracy", "especial",   "Emite 2 o más votos en propuestas de la agenda."),
    def("impulsor_de_ideas",      "Impulsor de Ideas",      "democracy", "especial",   "Propón al menos 1 actividad nueva al tablero."),
    def("visionario_del_grupo",   "Visionario del Grupo",   "democracy", "legendario", "Logra que una propuesta tuya sea confirmada por el grupo."),
    def("juez_de_actividades",    "Juez de Actividades",    "democracy", "base",       "Participa votando a favor o en contra de al menos 1 plan."),
    def("rompe_empates",          "Rompe-Empates",          "democracy", "mítico",     "Vota tanto en actividades principales como en sub-votaciones."),
    def("pionero_confirmado",     "Pionero Confirmado",     "democracy", "base",       "Confirma tu asistencia a la Posada Chelem 2026."),
    def("senador_de_chelem",      "Senador de Chelem",      "democracy", "mítico",     "Participa votando en 3 o más actividades del itinerario."),
    def("cronista_multietapa",    "Cronista Multietapa",    "democracy", "legendario", "Participa o vota en al menos 3 bloques horarios distintos."),
    def("oraculo_de_chelem",      "Oráculo de Chelem",      "democracy", "épico",      "Emite 8 o más votos totales entre actividades, juegos y reels."),
    def("presidente_de_la_posada","Presidente de la Posada","democracy", "épico",      "Propón 2+ actividades confirmadas y emite 5+ votos en la agenda."),
    def("juez_supremo_del_plan",  "Juez Supremo del Plan",  "democracy", "épico",      "Vota en 6+ actividades y participa en al menos 3 bloques horarios."),
    def("parlamentario_vip",      "Parlamentario VIP",      "democracy", "legendario", "Vota en actividades, juegos de mesa y reels de Instagram."),
    def("estratega_de_votos",     "Estratega de Votos",     "democracy", "mítico",     "Emite 5 o más votos totales combinando planes y sub-votaciones."),
    def("voz_activa",             "Voz Activa",             "democracy", "especial",   "Confirma asistencia y vota en al menos 2 planes o dinámicas."),

    // 7. pusio — Cultura Pus.io & Creatividad (15)
    def("disenador_de_pusio",       "Diseñador de Pus.io",       "pusio", "legendario", "Postula tu propio diseño de Pus.io al concurso."),
    def("leyenda_del_concurso",     "Leyenda del Concurso",      "pusio", "épico",      "Lidera en votos o alcanza 3+ votos con tu Pus.io."),
    def("critico_de_arte_pusio",    "Crítico de Arte Pus.io",    "pusio", "especial",   "Vota por un diseño participante en el Concurso de Pus.io."),
    def("estilista_de_munequitos",  "Estilista de Robots",       "pusio", "mítico",     "Personaliza tu robot con accesorio festivo o aura propia."),
    def("proponente_de_premios",    "Proponente de Premios",     "pusio", "especial",   "Propón o vota una idea de premio para el concurso."),
    def("coleccionista_de_estilos", "Coleccionista de Estilos",  "pusio", "base",       "Configura color de aura propio o textura en tu robot."),
    def("fan_1_de_pusio",           "Fan #1 de Pus.io",          "pusio", "base",       "Interactúa con el Concurso de Pus.io o personaliza tu robot."),
    def("icono_del_tablero",        "Ícono del Tablero",         "pusio", "mítico",     "Personaliza tu robot con accesorio, textura y color de aura."),
    def("disenador_estrella",       "Diseñador Estrella",        "pusio", "legendario", "Alcanza 2 o más votos con tu diseño en el Concurso de Pus.io."),
    def("vanguardia_robot",         "Vanguardia Robot",          "pusio", "especial",   "Personaliza tu robot con textura o accesorio único."),
    def("arquitecto_de_pusio",      "Arquitecto de Pus.io",      "pusio", "épico",      "Postula tu Pus.io, personaliza robot al máximo y vota en el concurso."),
    def("gran_maestro_bot",         "Gran Maestro Bot",          "pusio", "épico",      "Alcanza 4+ votos o lidera el concurso y además propón un premio."),
    def("creador_multiverso",       "Creador Multiverso",        "pusio", "épico",      "Combo: postula un diseño de Pus.io y propón al menos 1 actividad."),
    def("curador_del_concurso",     "Curador del Concurso",      "pusio", "legendario", "Postula tu diseño, vota por otro robot y participa en premios."),
    def("mecenas_de_premios",       "Mecenas de Premios",        "pusio", "mítico",     "Propón una idea de premio original para el Concurso de Pus.io."),

    // 8. libre — Vibra Libre (Elección) (25) — Desbloqueados por defecto para todos
    def("libre_brisa_de_chelem",       "Brisa de Chelem",       "libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_rey_de_la_hamaca",      "Rey de la Hamaca",      "libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_patron_del_hielo",      "Patrón del Hielo",      "libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_modo_vacaciones",       "Modo Vacaciones",       "libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_alma_de_la_terraza",    "Alma de la Terraza",    "libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_capitan_de_chanclas",   "Capitán de Chanclas",   "libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_leyenda_del_bloqueador","Leyenda del Bloqueador","libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_navegante_de_alberca",  "Navegante de Alberca",  "libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_cazador_de_atardeceres","Cazador de Atardeceres","libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_espiritu_costero",      "Espíritu Costero",      "libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_senor_del_coco_frio",   "Señor del Coco Frío",   "libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_dueno_de_la_bocina",    "Dueño de la Bocina",    "libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_maestro_del_chisme",    "Maestro del Chisme",    "libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_rey_del_meme",          "Rey del Meme",          "libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_jefe_de_las_risas",     "Jefe de las Risas",     "libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_cero_estres",           "Cero Estrés",           "libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_energia_positiva",      "Energía Positiva",      "libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_modo_nocturno",         "Modo Nocturno",         "libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_piloto_de_fiesta",      "Piloto de Fiesta",      "libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_explorador_yucateco",   "Explorador Yucateco",   "libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_amigo_de_todos",        "Amigo de Todos",        "libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_buena_onda_vip",        "Buena Onda VIP",        "libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_guardian_del_ambiente", "Guardián del Ambiente", "libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_estrella_de_diciembre", "Estrella de Diciembre", "libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true }),
    def("libre_corazon_de_posada",     "Corazón de Posada",     "libre", "base", "Título de libre elección disponible desde el inicio.", { isUnlocked: true })
  ];

  const FALLBACK_TITLES = [
    "Invitado de Chelem",
    "Espíritu Playero",
    "Brisa de la Costa",
    "Turista de Chelem",
    "Rumbo a la Posada",
    "Lista de Diciembre",
    "Energía Chelem",
    "Marea Tranquila",
    "Primera Fila",
    "Estrella de Playa",
    "Ola Navideña",
    "Sol de Yucatán",
    "Arena y Cumbia",
    "Vibe Decembrino",
    "Socio Costero",
    "Guardia de Terraza",
    "Atardecer Progreso",
    "Faro de Chelem",
    "Huésped Estrella",
    "Compa de Posada",
    "Señal en Camino",
    "Invitado Especial",
    "Brújula Costera",
    "Alma Festiva"
  ];

  const CATALOG_BY_ID = {};
  const CATALOG_BY_LABEL = {};
  const CATALOG_BY_LABEL_LOWER = {};
  TITLE_CATALOG.forEach((t) => {
    CATALOG_BY_ID[t.id] = t;
    CATALOG_BY_LABEL[t.label] = t;
    CATALOG_BY_LABEL_LOWER[t.label.toLowerCase()] = t;
  });

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeJsSingleQuote(str) {
    return String(str == null ? "" : str)
      .replace(/\\/g, "\\\\")
      .replace(/'/g, "\\'")
      .replace(/\r/g, "")
      .replace(/\n/g, " ");
  }

  function normEmail(v) {
    return String(v || "").trim().toLowerCase();
  }

  function getItemClaimers(item) {
    if (!item || typeof item !== "object") return [];
    if (Array.isArray(item.claimers) && item.claimers.length > 0) {
      return item.claimers.filter((c) => c && (c.name || c.email));
    }
    if (item.claimedBy || item.claimedByEmail) {
      return [{ name: item.claimedBy || "", email: item.claimedByEmail || "" }];
    }
    return [];
  }

  function getTitleCatalog() {
    return TITLE_CATALOG.map((t) => ({ ...t }));
  }

  function getTitleBranches() {
    return TITLE_BRANCHES.map((b) => ({ ...b }));
  }

  function extractAttendee(member) {
    if (!member || typeof member !== "object") return { email: "", name: "" };
    if (member.user && typeof member.user === "object") return member.user;
    return member;
  }

  function computeMemberSignals(member, context) {
    const ctx = context && typeof context === "object" ? context : {};
    const user = extractAttendee(member);
    const email = normEmail(user.email || member.email);
    const name = String(user.name || member.name || "").trim();
    const orgEmail = normEmail(ctx.organizerEmail || ORGANIZER_EMAIL);
    const hostEmail = normEmail(ctx.hostEmail || HOST_EMAIL);

    const cars = Array.isArray(ctx.cars) ? ctx.cars : [];
    const collabs = Array.isArray(ctx.collaborations) ? ctx.collaborations : [];
    const additionals = Array.isArray(ctx.additionals) ? ctx.additionals : [];
    const expenses = Array.isArray(ctx.expenses) ? ctx.expenses : [];
    const pusioContest = ctx.pusioContest && typeof ctx.pusioContest === "object" ? ctx.pusioContest : {};
    const finMember = ctx.financeMember || (member && member.user ? member : null) || {};

    const isOrganizer = Boolean(finMember.isOrganizer) || (Boolean(email) && email === orgEmail);
    const isHost = Boolean(finMember.isHost) || (Boolean(email) && email === hostEmail);
    const attendance = user.attendance || "pending";
    const isConfirmed = attendance === "confirmed";

    // Caravana / Transporte
    const driverCar = cars.find((c) => normEmail(c.driverEmail) === email) || null;
    const passengerCar = cars.find((c) =>
      Array.isArray(c.passengers) && c.passengers.some((p) => normEmail(p && p.email) === email)
    ) || null;
    const isDriver = Boolean(finMember.isDriver) || Boolean(driverCar) || user.travelMode === "driver" || Number(user.puedo_dar_coche) === 1;
    const isPassenger = Boolean(passengerCar) || user.travelMode === "passenger";
    const driverPassengersCount = driverCar && Array.isArray(driverCar.passengers) ? driverCar.passengers.length : 0;
    const passengerCarOccupants = passengerCar ? 1 + (Array.isArray(passengerCar.passengers) ? passengerCar.passengers.length : 0) : 0;
    const driverConfigured = Boolean(driverCar && String(driverCar.zone || "").trim() && String(driverCar.time || "").trim() && !driverCar.needsConfig);

    // Actividades, votos, items, juegos, reels
    let proposalsCount = 0;
    let confirmedProposalsCount = 0;
    let collabVotesCount = 0;
    let collabDownvotesCount = 0;
    let boardGameVotesCount = 0;
    let reelVotesCount = 0;
    let claimedItemsCount = 0;
    let claimedNonEdibleCount = 0;
    let claimedEdibleCount = 0;
    let claimedBoardGamesCount = 0;
    let basicsCount = 0;
    const claimedItemTexts = [];
    const stagesParticipated = new Set();

    const matchesClaimer = (cl) => {
      const ce = normEmail(cl && cl.email);
      if (email && ce) return ce === email;
      const cn = String((cl && cl.name) || "").trim().toLowerCase();
      return Boolean(name && cn && cn === name.toLowerCase());
    };

    collabs.forEach((c) => {
      if (!c) return;
      const isCancelled = c.decisionStatus === "cancelled";
      const isConf = c.decisionStatus === "confirmed";
      const stage = c.stage || "stage2";

      if (email && normEmail(c.authorEmail) === email) {
        proposalsCount += 1;
        if (isConf) confirmedProposalsCount += 1;
      }
      if (Array.isArray(c.votes) && email && c.votes.some((v) => normEmail(v) === email)) {
        collabVotesCount += 1;
        stagesParticipated.add(stage);
      }
      if (Array.isArray(c.downvotes) && email && c.downvotes.some((v) => normEmail(v) === email)) {
        collabDownvotesCount += 1;
      }

      if (!isCancelled) {
        (Array.isArray(c.items) ? c.items : []).forEach((it) => {
          const claimers = getItemClaimers(it);
          if (claimers.some(matchesClaimer)) {
            claimedItemsCount += 1;
            const txt = `${it.name || ""} ${c.title || ""}`.toLowerCase();
            claimedItemTexts.push(txt);
            if (it.isNonEdible) claimedNonEdibleCount += 1;
            else claimedEdibleCount += 1;
            stagesParticipated.add(stage);
          }
        });

        (Array.isArray(c.boardGames) ? c.boardGames : []).forEach((bg) => {
          if (Array.isArray(bg.votes) && email && bg.votes.some((v) => normEmail(v) === email)) {
            boardGameVotesCount += 1;
          }
          if (email && normEmail(bg.ownerEmail) === email) {
            claimedBoardGamesCount += 1;
            claimedItemsCount += 1;
            claimedNonEdibleCount += 1;
            claimedItemTexts.push(`${bg.name || ""} juego de mesa`.toLowerCase());
            stagesParticipated.add(stage);
          }
        });
      }

      (Array.isArray(c.reels) ? c.reels : []).forEach((rl) => {
        if (Array.isArray(rl.votes) && email && rl.votes.some((v) => normEmail(v) === email)) {
          reelVotesCount += 1;
        }
      });
    });

    additionals.forEach((add) => {
      if (!add) return;
      const claimers = getItemClaimers(add);
      if (claimers.some(matchesClaimer)) {
        claimedItemsCount += 1;
        basicsCount += 1;
        claimedItemTexts.push((add.name || "").toLowerCase());
        if (add.isNonEdible) claimedNonEdibleCount += 1;
        else claimedEdibleCount += 1;
      }
    });

    // También considerar métricas agregadas si vienen del wrapper financiero
    if (claimedItemsCount === 0 && Number(finMember.itemsCount) > 0) {
      claimedItemsCount = Number(finMember.itemsCount) || 0;
      claimedNonEdibleCount = Number(finMember.equipmentCount) || 0;
      claimedEdibleCount = Number(finMember.edibleItemsCount) || 0;
      basicsCount = Number(finMember.basicsCount) || 0;
      claimedBoardGamesCount = Number(finMember.boardGamesCount) || 0;
      if (Array.isArray(finMember.claimedNames)) {
        finMember.claimedNames.forEach((cn) => claimedItemTexts.push(String(cn || "").toLowerCase()));
      }
    }
    if (proposalsCount === 0 && Number(finMember.proposalsCount) > 0) {
      proposalsCount = Number(finMember.proposalsCount) || 0;
    }
    if (collabVotesCount === 0 && Number(finMember.votesCastCount) > 0) {
      collabVotesCount = Number(finMember.votesCastCount) || 0;
    }

    const joinedItems = claimedItemTexts.join(" ");

    // Finanzas
    let communityPaid = Number(finMember.communityPaid) || 0;
    let personalPaid = Number(finMember.personalPaid) || 0;
    let linkedExpenseCount = 0;
    let expensesCount = 0;
    expenses.forEach((exp) => {
      if (!exp) return;
      if (email && normEmail(exp.paidByEmail) === email) {
        expensesCount += 1;
        if (exp.linkedItemId) linkedExpenseCount += 1;
        if (expenses.length > 0 && !finMember.communityPaid && !finMember.personalPaid) {
          const amt = Math.round(Number(exp.amount) || 0);
          if (exp.type === "personal") personalPaid += amt;
          else communityPaid += amt;
        }
      }
    });

    const fairShare = Number(ctx.fairShare ?? finMember.fairShare ?? 0);
    const effectiveSpend = Number(finMember.effectiveSpend ?? (communityPaid > 0 ? communityPaid : finMember.estimatedCost ?? 0));

    // Pus.io & Robot
    const submissions = Array.isArray(pusioContest.submissions) ? pusioContest.submissions : [];
    const mySubmissions = submissions.filter((s) => email && normEmail(s.authorEmail) === email);
    const maxContestVotes = submissions.reduce((mx, s) => Math.max(mx, Number(s.votesCount) || 0), 0);
    const myMaxSubmissionVotes = mySubmissions.reduce((mx, s) => Math.max(mx, Number(s.votesCount) || 0), 0);
    const isContestLeader = mySubmissions.length > 0 && maxContestVotes > 0 && myMaxSubmissionVotes === maxContestVotes;

    const contestVotesMap = pusioContest.votes && typeof pusioContest.votes === "object" ? pusioContest.votes : {};
    const hasVotedContestDesign = Boolean(email && contestVotesMap[email] !== undefined && contestVotesMap[email] !== null);

    const rewardIdeas = Array.isArray(pusioContest.rewardIdeas) ? pusioContest.rewardIdeas : [];
    const proposedReward = rewardIdeas.some((r) => email && normEmail(r.authorEmail) === email);
    const votedReward = rewardIdeas.some((r) => Array.isArray(r.votes) && email && r.votes.some((v) => normEmail(v) === email));

    const robot = user.robot || {};
    const hasAccessory = Boolean(robot.accessory && robot.accessory.shape && robot.accessory.shape !== "none");
    const hasCustomAura = Boolean(user.auraColor && String(user.auraColor).trim());
    const hasCustomTexture = Boolean(robot.texture && robot.texture.shape && robot.texture.shape !== "none");

    return {
      email,
      name,
      isOrganizer,
      isHost,
      isConfirmed,
      attendance,
      isDriver,
      isPassenger,
      driverCar,
      driverPassengersCount,
      passengerCarOccupants,
      driverConfigured,
      proposalsCount,
      confirmedProposalsCount,
      collabVotesCount,
      collabDownvotesCount,
      totalVotesCast: collabVotesCount + collabDownvotesCount + boardGameVotesCount + reelVotesCount,
      boardGameVotesCount,
      reelVotesCount,
      claimedItemsCount,
      claimedNonEdibleCount,
      claimedEdibleCount,
      claimedBoardGamesCount,
      basicsCount,
      joinedItems,
      stagesParticipated,
      communityPaid,
      personalPaid,
      expensesCount,
      linkedExpenseCount,
      fairShare,
      effectiveSpend,
      mySubmissionsCount: mySubmissions.length,
      myMaxSubmissionVotes,
      isContestLeader,
      hasVotedContestDesign,
      proposedReward,
      votedReward,
      hasAccessory,
      hasCustomAura,
      hasCustomTexture
    };
  }

  function evaluateMenteMaestraProgress(signals, activeBranchesCount) {
    const s = signals && typeof signals === "object" ? signals : {};
    const branchesCount = Number(activeBranchesCount) || 0;
    const checks = [
      Boolean(s.isConfirmed),
      Number(s.claimedItemsCount || 0) >= 2,
      Number(s.claimedItemsCount || 0) >= 3,
      Number(s.totalVotesCast || 0) >= 3,
      Number(s.proposalsCount || 0) >= 1,
      branchesCount >= 3
    ];
    const criteriaPts = checks.reduce((sum, ok) => sum + (ok ? 1 : 0), 0);
    const organizerBonus = s.isOrganizer ? 2 : 0;
    const required = 6;
    const current = Math.min(required, criteriaPts + organizerBonus);
    const pct = Math.round((current / required) * 100);
    const unlocked = current >= required;
    return {
      current,
      criteriaPts,
      organizerBonus,
      required,
      pct,
      unlocked
    };
  }

  function evaluateUnlockedTitles(member, context = {}) {
    const s = computeMemberSignals(member, context);
    const j = s.joinedItems;

    const hasGrillMeat = /carne|arrachera|rib|sirloin|bistec|costilla|asador|parrilla|chorizo|chistorra|pollo/.test(j);
    const hasFoodDish = /pizza|hamburguesa|taco|ceviche|camar[oó]n|pescado|pasta|lasa[ñn]a|alita|cochinita|salchicha|comida|pan|queso/.test(j);
    const hasAlcohol = /cerveza|chela|alcohol|ron\b|tequila|mezcal|vodka|vino|michelada/.test(j);
    const hasIce = /hielo|hielera/.test(j);
    const hasSnacks = /botana|papa|totopo|dorito|sabrita|cacahuate|guacamole/.test(j);
    const hasCarbon = /carb[oó]n|encendedor/.test(j);
    const hasTableware = /plato|cubierto|servilleta|salsa|lim[oó]n|basura/.test(j);
    const hasMixers = /refresco|coca|soda|agua|lim[oó]n|jugo|horchata|jamaica/.test(j);
    const hasSound = /\bdj\b|controlador|bocina|parlante|altavoz|sonido|audio|cable|rca|amplificador|mezcladora|micr[oó]fono/.test(j);
    const hasGamesEquip = /nintendo|switch|smash|mario|consola|control|mando|ps[45]|xbox|juego|cartas|baraja|torneo|reta/.test(j);
    const hasCinemaNight = /terror|cine|pel[ií]cula|fogata|malvavisco|trasnoche|proyector/.test(j) || s.stagesParticipated.has("stage2b");

    // Señales por rama para la regla de "Mente Maestra"
    const activeBranches = new Set();
    if (s.isOrganizer || s.isHost || s.proposalsCount > 0) activeBranches.add("org");
    if (s.isDriver || s.isPassenger) activeBranches.add("caravan");
    if (s.claimedEdibleCount > 0 || s.basicsCount > 0) activeBranches.add("food");
    if (hasSound || hasGamesEquip || s.claimedBoardGamesCount > 0 || s.reelVotesCount > 0) activeBranches.add("vibe");
    if (s.communityPaid > 0 || s.expensesCount > 0 || s.claimedNonEdibleCount > 0) activeBranches.add("finance");
    if (s.totalVotesCast >= 2 || s.proposalsCount > 0) activeBranches.add("democracy");
    if (s.mySubmissionsCount > 0 || s.hasVotedContestDesign || s.proposedReward || s.hasAccessory) activeBranches.add("pusio");

    const menteMaestraProgress = evaluateMenteMaestraProgress(s, activeBranches.size);

    const isCarFull = Boolean(s.driverCar) && Number(s.driverCar.seats || 0) >= 1 && s.driverPassengersCount >= Number(s.driverCar.seats || 0);
    const hasMorningFood = /caf[eé]|pan\b|huevo|chilaquil|fruta|jugo|leche|mollete|desayuno/.test(j) || (s.stagesParticipated.has("stage3") && s.claimedEdibleCount > 0);
    const hasTacos = /taco|tortilla|salsa|guacamole|frijol|cebolla|cilantro/.test(j);

    const unlockedChecks = {
      // 1. org
      organizador_supremo: s.isOrganizer,
      anfitrion_de_chelem: s.isHost,
      arquitecto_del_plan: s.proposalsCount >= 2,
      guardian_del_itinerario: s.confirmedProposalsCount >= 1 || (s.proposalsCount >= 1 && s.isConfirmed),
      mente_maestra: menteMaestraProgress.unlocked,
      cacique_de_la_costa: s.stagesParticipated.size >= 4,
      leyenda_total_chelem: activeBranches.size >= 5,
      estratega_supremo: s.proposalsCount >= 3 && s.confirmedProposalsCount >= 2,
      senor_del_itinerario: s.proposalsCount >= 2 && s.claimedItemsCount >= 3,
      mente_del_caos: s.proposalsCount >= 1 && s.totalVotesCast >= 6 && s.stagesParticipated.has("stage2b"),
      director_de_logistica: s.isConfirmed && s.claimedNonEdibleCount >= 2,
      arquitecto_de_chelem: activeBranches.size >= 4,

      // 2. caravan
      piloto_vip: s.isDriver,
      capitan_de_caravana: s.isDriver && s.driverConfigured && s.driverPassengersCount >= 2,
      rayo_de_periferico: s.driverConfigured,
      ruta_segura: Boolean(s.driverCar) && Number(s.driverCar.seats || 0) >= 1,
      copiloto_oficial: s.isPassenger,
      pasajero_puntual: s.isPassenger && s.isConfirmed,
      navegante_de_chelem: s.isDriver || s.isPassenger,
      escudero_de_ruta: (s.isDriver && (1 + s.driverPassengersCount) >= 3) || s.passengerCarOccupants >= 3,
      caravana_full: isCarFull,
      titan_de_la_caravana: isCarFull && s.claimedItemsCount >= 2,
      general_del_periferico: s.isDriver && s.driverConfigured && s.driverPassengersCount >= 3,
      guardian_del_malecon: s.isDriver && s.driverConfigured && (hasGrillMeat || hasAlcohol || hasIce || hasMixers),
      expreso_progreso: s.isDriver && s.driverConfigured && s.fairShare > 0 && s.effectiveSpend >= s.fairShare,
      comandante_de_ruta: s.isDriver && s.driverConfigured && s.stagesParticipated.size >= 2,
      copiloto_de_oro: s.isPassenger && s.isConfirmed && s.claimedItemsCount >= 2,
      explorador_del_puerto: s.isConfirmed && (s.isDriver || s.isPassenger) && s.totalVotesCast >= 1,

      // 3. food
      maestro_parrillero: hasGrillMeat || (hasCarbon && s.claimedEdibleCount >= 1),
      chef_de_la_costa: hasFoodDish || s.claimedEdibleCount >= 2,
      sommelier_del_grupo: hasAlcohol,
      senor_del_hielo: hasIce,
      proveedor_de_botanas: hasSnacks,
      rey_del_carbon: hasCarbon,
      banquetero_oficial: (hasFoodDish || hasGrillMeat) && hasTableware,
      mixologo_de_playa: hasMixers,
      desayunador_estrella: s.stagesParticipated.has("stage3") && (s.claimedEdibleCount > 0 || hasFoodDish),
      salva_hambres: s.claimedEdibleCount >= 1 || s.basicsCount >= 1,
      rey_del_ceviche: /ceviche|camar[oó]n|pescado|marisco|aguachile|pulpo/.test(j) || (s.stagesParticipated.has("stage1") && hasFoodDish),
      maestro_taquero: hasTacos,
      guardian_del_desayuno: /caf[eé]|pan\b|huevo|chilaquil|fruta|jugo|leche|mollete|desayuno/.test(j) || s.stagesParticipated.has("stage3"),
      emperador_del_fuego: hasGrillMeat && (hasCarbon || s.claimedEdibleCount >= 3),
      dios_del_asador: (hasGrillMeat || hasFoodDish) && s.communityPaid >= 400,
      salvador_de_la_cruda: hasMorningFood && (hasMixers || hasIce || hasAlcohol),
      cacique_del_banquete: (s.claimedEdibleCount + s.basicsCount) >= 5,
      alquimista_de_la_barra: hasAlcohol && hasIce && hasMixers,
      capitan_de_las_chelas: hasAlcohol && hasIce,
      senor_de_los_tacos: hasTacos && (hasGrillMeat || hasFoodDish || hasTableware),
      patron_de_la_hielera: hasIce && (hasSnacks || hasMixers),
      chef_de_trasnoche: s.stagesParticipated.has("stage2b") && (s.claimedEdibleCount >= 1 || hasSnacks),
      guardian_del_limon: hasTableware,

      // 4. vibe
      dj_del_atardecer: hasSound && (s.stagesParticipated.has("stage1") || s.isOrganizer),
      dj_de_piscina: hasSound && s.stagesParticipated.has("stage3"),
      rey_de_los_juegos: hasGamesEquip || s.claimedBoardGamesCount >= 2,
      estratega_de_mesa: s.claimedBoardGamesCount >= 1 || /juego\s*de\s*mesa|skull|catan|codenames|splendor|isaac|mind/.test(j),
      director_de_reels: s.reelVotesCount >= 2,
      alma_de_la_trasnoche: s.stagesParticipated.has("stage2b"),
      curador_de_cine: hasCinemaNight,
      rey_del_cotorreo: s.boardGameVotesCount >= 1 || s.reelVotesCount >= 1,
      maestro_del_sonido: hasSound,
      productor_de_equipo: s.claimedNonEdibleCount >= 1,
      anfitrion_de_fogata: s.stagesParticipated.has("stage2b") || /fogata|malvavisco|terror|le[ñn]a|linterna/.test(j),
      campeon_de_retas: s.boardGameVotesCount >= 2 || s.claimedBoardGamesCount >= 1,
      cazador_de_reels: s.reelVotesCount >= 1,
      senor_del_ritmo: hasSound && s.stagesParticipated.size >= 2,
      monarca_del_after: s.stagesParticipated.has("stage2b") && (s.boardGameVotesCount + s.reelVotesCount) >= 3 && s.claimedItemsCount >= 1,
      campeon_absoluto_de_juegos: (hasGamesEquip || s.claimedBoardGamesCount >= 2) && s.boardGameVotesCount >= 3,
      productor_estelar: s.claimedNonEdibleCount >= 3,
      alma_inmortal_de_chelem: (hasSound || hasGamesEquip || s.claimedBoardGamesCount >= 1) && (s.boardGameVotesCount + s.reelVotesCount) >= 2 && s.stagesParticipated.size >= 3,
      leyenda_de_la_fogata: s.stagesParticipated.has("stage2b") && (s.claimedNonEdibleCount >= 1 || /fogata|malvavisco|le[ñn]a|botana|snack/.test(j)),
      maestro_de_dinamicas: s.reelVotesCount >= 4,
      dj_residente_chelem: s.isConfirmed && hasSound,
      coleccionista_de_tableros: s.claimedBoardGamesCount >= 2,
      animador_de_alberca: s.stagesParticipated.has("stage3"),

      // 5. finance
      patrocinador_epico: s.fairShare > 0 && s.communityPaid >= s.fairShare * 1.5,
      mecenas_de_la_posada: s.communityPaid >= 500,
      cuentas_claras: s.expensesCount >= 1,
      tesorero_transparente: s.linkedExpenseCount >= 1,
      inversionista_temprano: s.fairShare > 0 && s.effectiveSpend >= s.fairShare,
      equilibrista_financiero: s.fairShare > 0 && Math.abs(s.effectiveSpend - s.fairShare) <= 60 && s.effectiveSpend > 0,
      soporte_logistico_0: s.claimedNonEdibleCount >= 1,
      pilar_comunitario: s.claimedItemsCount >= 2,
      angel_de_la_posada: s.communityPaid >= 800 || s.effectiveSpend >= 800,
      almacen_andante: s.claimedItemsCount >= 4,
      magnate_de_chelem: s.communityPaid >= 1200 || s.effectiveSpend >= 1200,
      coloso_del_abasto: s.claimedItemsCount >= 6,
      patron_de_cuentas_claras: s.expensesCount >= 3 && s.linkedExpenseCount >= 2,
      escudo_financiero: s.fairShare > 0 && s.effectiveSpend >= s.fairShare * 1.2 && s.claimedNonEdibleCount >= 1,
      tesorero_legendario: s.linkedExpenseCount >= 2,
      proveedor_estrella: s.claimedItemsCount >= 3,
      cazador_de_tickets: s.expensesCount >= 2,

      // 6. democracy
      votante_decisivo: s.collabVotesCount >= 4 || s.totalVotesCast >= 5,
      voz_del_pueblo: s.collabVotesCount >= 2 || s.totalVotesCast >= 3,
      impulsor_de_ideas: s.proposalsCount >= 1,
      visionario_del_grupo: s.confirmedProposalsCount >= 1,
      juez_de_actividades: (s.collabVotesCount + s.collabDownvotesCount) >= 1,
      rompe_empates: s.collabVotesCount >= 1 && (s.boardGameVotesCount + s.reelVotesCount) >= 1,
      pionero_confirmado: s.isConfirmed,
      senador_de_chelem: (s.collabVotesCount + s.collabDownvotesCount) >= 3,
      cronista_multietapa: s.stagesParticipated.size >= 3,
      oraculo_de_chelem: s.totalVotesCast >= 8,
      presidente_de_la_posada: s.confirmedProposalsCount >= 2 && s.totalVotesCast >= 5,
      juez_supremo_del_plan: (s.collabVotesCount + s.collabDownvotesCount) >= 6 && s.stagesParticipated.size >= 3,
      parlamentario_vip: s.collabVotesCount >= 1 && s.boardGameVotesCount >= 1 && s.reelVotesCount >= 1,
      estratega_de_votos: s.totalVotesCast >= 5,
      voz_activa: s.isConfirmed && s.totalVotesCast >= 2,

      // 7. pusio
      disenador_de_pusio: s.mySubmissionsCount >= 1,
      leyenda_del_concurso: s.isContestLeader || s.myMaxSubmissionVotes >= 3,
      critico_de_arte_pusio: s.hasVotedContestDesign,
      estilista_de_munequitos: s.hasAccessory || s.hasCustomAura,
      proponente_de_premios: s.proposedReward || s.votedReward,
      coleccionista_de_estilos: s.hasCustomAura || s.hasCustomTexture,
      fan_1_de_pusio: s.mySubmissionsCount >= 1 || s.hasVotedContestDesign || s.proposedReward || s.votedReward || s.hasAccessory,
      icono_del_tablero: s.hasAccessory && s.hasCustomTexture && s.hasCustomAura,
      disenador_estrella: s.myMaxSubmissionVotes >= 2,
      vanguardia_robot: s.hasAccessory || s.hasCustomTexture,
      arquitecto_de_pusio: s.mySubmissionsCount >= 1 && s.hasAccessory && s.hasCustomTexture && s.hasCustomAura && s.hasVotedContestDesign,
      gran_maestro_bot: (s.isContestLeader || s.myMaxSubmissionVotes >= 4) && s.proposedReward,
      creador_multiverso: s.mySubmissionsCount >= 1 && s.proposalsCount >= 1,
      curador_del_concurso: s.mySubmissionsCount >= 1 && s.hasVotedContestDesign && (s.proposedReward || s.votedReward),
      mecenas_de_premios: s.proposedReward
    };

    const unlocked = [];
    const locked = [];
    const byBranch = {};
    TITLE_BRANCHES.forEach((b) => {
      byBranch[b.key] = [];
    });

    TITLE_CATALOG.forEach((title) => {
      if (title.branch === "libre" || title.isUnlocked || unlockedChecks[title.id]) {
        unlocked.push(title);
        if (!byBranch[title.branch]) byBranch[title.branch] = [];
        byBranch[title.branch].push(title);
      } else {
        locked.push(title);
      }
    });

    // lockedPreview: hasta 6 títulos bloqueados priorizando diversidad de ramas y menor rareza
    const lockedSorted = [...locked].sort((a, b) => a.rarityRank - b.rarityRank);
    const lockedPreview = [];
    const previewUsedIds = new Set();
    const previewBranchCount = {};

    // Primera pasada: 1 por rama (hasta 6)
    for (let i = 0; i < lockedSorted.length && lockedPreview.length < 6; i++) {
      const t = lockedSorted[i];
      if (!previewBranchCount[t.branch]) {
        previewBranchCount[t.branch] = 1;
        previewUsedIds.add(t.id);
        lockedPreview.push(t);
      }
    }
    // Segunda pasada: rellenar hasta 6 si faltan
    for (let i = 0; i < lockedSorted.length && lockedPreview.length < 6; i++) {
      const t = lockedSorted[i];
      if (!previewUsedIds.has(t.id)) {
        previewUsedIds.add(t.id);
        lockedPreview.push(t);
      }
    }

    return {
      unlocked,
      lockedPreview,
      byBranch,
      menteMaestraProgress
    };
  }

  function resolveMemberContext(member, contextMap) {
    if (!contextMap || typeof contextMap !== "object") return {};
    const user = extractAttendee(member);
    const em = normEmail(user.email || member.email);
    if (em && contextMap[em] && typeof contextMap[em] === "object" && !Array.isArray(contextMap[em])) {
      // Puede ser un mapa por email si tiene llaves propias de contexto o atendees
      if ("cars" in contextMap[em] || "collaborations" in contextMap[em] || "financeMember" in contextMap[em] || "pusioContest" in contextMap[em]) {
        return contextMap[em];
      }
    }
    // Contexto compartido
    const membersArr = Array.isArray(contextMap.members) ? contextMap.members : [];
    const finMatch = membersArr.find((m) => normEmail((m.user && m.user.email) || m.email) === em) || null;
    return {
      ...contextMap,
      financeMember: finMatch || contextMap.financeMember || (member && member.user ? member : null)
    };
  }

  function resolveUniqueEquippedTitles(attendees = [], contextMap = {}) {
    const list = Array.isArray(attendees) ? attendees : [];
    const evaluated = list.map((member, index) => {
      const user = extractAttendee(member);
      const email = normEmail(user.email || member.email);
      const name = String(user.name || member.name || `Miembro ${index + 1}`).trim();
      const ctx = resolveMemberContext(member, contextMap);
      const signals = computeMemberSignals(member, ctx);
      const evalRes = evaluateUnlockedTitles(member, ctx);

      return {
        index,
        member,
        user,
        email,
        name,
        signals,
        unlocked: evalRes.unlocked,
        lockedPreview: evalRes.lockedPreview,
        byBranch: evalRes.byBranch,
        menteMaestraProgress: evalRes.menteMaestraProgress
      };
    });

    // Orden determinista por prioridad de contribución
    const sorted = [...evaluated].sort((a, b) => {
      const sa = a.signals;
      const sb = b.signals;
      if (sa.isOrganizer !== sb.isOrganizer) return sa.isOrganizer ? -1 : 1;
      if (sa.isHost !== sb.isHost) return sa.isHost ? -1 : 1;
      if (sa.isDriver !== sb.isDriver) return sa.isDriver ? -1 : 1;
      if (sa.claimedItemsCount !== sb.claimedItemsCount) return sb.claimedItemsCount - sa.claimedItemsCount;
      if (sa.communityPaid !== sb.communityPaid) return sb.communityPaid - sa.communityPaid;
      if (sa.proposalsCount !== sb.proposalsCount) return sb.proposalsCount - sa.proposalsCount;
      if (sa.totalVotesCast !== sb.totalVotesCast) return sb.totalVotesCast - sa.totalVotesCast;
      if (sa.isConfirmed !== sb.isConfirmed) return sa.isConfirmed ? -1 : 1;
      const nameCmp = a.name.localeCompare(b.name);
      if (nameCmp !== 0) return nameCmp;
      return a.email.localeCompare(b.email);
    });

    const usedLabels = new Set();
    const equippedByEmail = {};
    const unlockedByEmail = {};
    const takenByEmail = {};
    let fallbackCounter = 1;

    sorted.forEach((entry) => {
      const key = entry.email || `__idx_${entry.index}`;
      unlockedByEmail[key] = entry.unlocked;

      const customRaw = String((entry.user && entry.user.customTitle) || "").trim();
      let chosen = null;
      let isCustom = false;

      if (customRaw) {
        const customLower = customRaw.toLowerCase();
        const unlockedMatch = entry.unlocked.find((t) =>
          t.id === customRaw ||
          t.id.toLowerCase() === customLower ||
          t.label.toLowerCase() === customLower
        );
        if (unlockedMatch && !usedLabels.has(unlockedMatch.label)) {
          chosen = unlockedMatch;
          isCustom = true;
        }
      }

      if (!chosen && entry.unlocked.length > 0) {
        const branchPriority = { org: 7, caravan: 6, finance: 5, food: 4, vibe: 3, pusio: 2, democracy: 1, libre: 0 };
        const ranked = [...entry.unlocked].sort((a, b) => {
          if (b.rarityRank !== a.rarityRank) return b.rarityRank - a.rarityRank;
          const pa = branchPriority[a.branch] || 0;
          const pb = branchPriority[b.branch] || 0;
          if (pb !== pa) return pb - pa;
          return a.label.localeCompare(b.label);
        });
        chosen = ranked.find((t) => !usedLabels.has(t.label)) || null;
      }

      if (!chosen) {
        const fbLabel = FALLBACK_TITLES.find((lbl) => !usedLabels.has(lbl));
        if (fbLabel) {
          chosen = {
            id: `fallback_${fbLabel.toLowerCase().replace(/[^a-z0-9]+/g, "_")}`,
            label: fbLabel,
            branch: "democracy",
            branchLabel: BRANCH_LABEL_MAP.democracy,
            rarity: "base",
            rarityRank: 1,
            hint: "Participa para desbloquear títulos especiales."
          };
        } else {
          let uniqueLabel = `Miembro #${fallbackCounter++}`;
          while (usedLabels.has(uniqueLabel)) {
            uniqueLabel = `Miembro #${fallbackCounter++}`;
          }
          chosen = {
            id: `fallback_member_${fallbackCounter}`,
            label: uniqueLabel,
            branch: "democracy",
            branchLabel: BRANCH_LABEL_MAP.democracy,
            rarity: "base",
            rarityRank: 1,
            hint: "Participa para desbloquear títulos especiales."
          };
        }
      }

      usedLabels.add(chosen.label);
      const equippedObj = {
        id: chosen.id,
        label: chosen.label,
        branch: chosen.branch,
        branchLabel: chosen.branchLabel,
        rarity: chosen.rarity,
        rarityRank: chosen.rarityRank,
        hint: chosen.hint,
        isCustom
      };

      equippedByEmail[key] = equippedObj;
      const holder = { email: entry.email, name: entry.name };
      takenByEmail[chosen.id] = holder;
      takenByEmail[chosen.label] = holder;
    });

    return {
      equippedByEmail,
      unlockedByEmail,
      takenByEmail
    };
  }

  function getEquippedTitle(member, contextOrResolved) {
    if (!member) return null;
    const user = extractAttendee(member);
    const email = normEmail(user.email || member.email);
    if (contextOrResolved && contextOrResolved.equippedByEmail) {
      return contextOrResolved.equippedByEmail[email] || null;
    }
    const ctx = contextOrResolved && typeof contextOrResolved === "object" ? contextOrResolved : {};
    const attendees = Array.isArray(ctx.attendees) && ctx.attendees.length > 0 ? ctx.attendees : [member];
    const resolved = resolveUniqueEquippedTitles(attendees, ctx);
    return resolved.equippedByEmail[email] || Object.values(resolved.equippedByEmail)[0] || null;
  }

  function renderTitleSelectorHtml(member, unlockedTitles = [], takenByOthersMap = {}, equippedId = "") {
    const user = extractAttendee(member);
    const myEmail = normEmail(user.email || (member && member.email));
    const list = Array.isArray(unlockedTitles) ? unlockedTitles : [];
    const takenMap = takenByOthersMap && typeof takenByOthersMap === "object" ? takenByOthersMap : {};
    const equippedNorm = String(equippedId || "").trim().toLowerCase();

    if (list.length === 0) {
      return `<div class="title-selector-empty">Aún no desbloqueas títulos del catálogo. Confirma asistencia, vota o aparta un insumo para desbloquear.</div>`;
    }

    const grouped = {};
    list.forEach((t) => {
      if (!t || !t.label) return;
      const bKey = t.branch || "democracy";
      if (!grouped[bKey]) grouped[bKey] = [];
      grouped[bKey].push(t);
    });

    const orderedBranchKeys = TITLE_BRANCHES.map((b) => b.key).filter((k) => grouped[k] && grouped[k].length > 0);
    Object.keys(grouped).forEach((k) => {
      if (!orderedBranchKeys.includes(k)) orderedBranchKeys.push(k);
    });

    const sectionsHtml = orderedBranchKeys.map((bKey) => {
      const branchLabel = BRANCH_LABEL_MAP[bKey] || (grouped[bKey][0] && grouped[bKey][0].branchLabel) || bKey;
      const chipsHtml = grouped[bKey].map((t) => {
        const isEquipped = Boolean(
          equippedNorm &&
          (String(t.id || "").toLowerCase() === equippedNorm || String(t.label || "").toLowerCase() === equippedNorm)
        );
        const holder = takenMap[t.id] || takenMap[t.label] || null;
        const holderEmail = holder ? normEmail(holder.email) : "";
        const isTakenByOther = Boolean(holder && holderEmail && holderEmail !== myEmail);
        const holderName = holder && holder.name ? holder.name : "otro";

        const raritySlug = getRaritySlug(t.rarity || "base");
        const rarityMeta = RARITY_META[t.rarity] || RARITY_META.base;
        const classes = ["title-chip-btn", `rarity-${raritySlug}`];
        if (isEquipped) classes.push("is-equipped");
        if (isTakenByOther) classes.push("is-taken-by-other");

        const safeValueForAttr = escapeHtml(escapeJsSingleQuote(t.id || t.label));
        const safeTitleHint = escapeHtml(t.hint || t.label);
        const safeLabel = escapeHtml(t.label);
        const safeRarity = escapeHtml((rarityMeta && rarityMeta.label) || t.rarity || "Base");

        if (isTakenByOther) {
          return (
            `<button type="button" class="${classes.join(" ")}" disabled aria-disabled="true" title="${safeTitleHint}">` +
              `<span class="title-chip-main">${safeLabel}</span>` +
              `<span class="title-chip-sub">En uso por ${escapeHtml(holderName)}</span>` +
            `</button>`
          );
        }

        return (
          `<button type="button" class="${classes.join(" ")}" onclick="setUserCustomTitle('${safeValueForAttr}')" aria-pressed="${isEquipped ? "true" : "false"}" title="${safeTitleHint}">` +
            `<span class="title-chip-main">${isEquipped ? "&#10003; " : ""}${safeLabel}</span>` +
            `<span class="title-chip-rarity">${safeRarity}</span>` +
          `</button>`
        );
      }).join("");

      return (
        `<div class="title-branch-group" data-branch="${escapeHtml(bKey)}">` +
          `<div class="title-branch-head">${escapeHtml(branchLabel)}</div>` +
          `<div class="title-chips-grid">${chipsHtml}</div>` +
        `</div>`
      );
    }).join("");

    return `<div class="title-selector-branches">${sectionsHtml}</div>`;
  }

  return {
    ORGANIZER_EMAIL,
    HOST_EMAIL,
    EPICITY_TIERS,
    RARITY_META,
    RARITY_RANKS,
    TITLE_BRANCHES,
    TITLE_CATALOG,
    FALLBACK_TITLES,
    getRaritySlug,
    evaluateMenteMaestraProgress,
    getTitleCatalog,
    getTitleBranches,
    evaluateUnlockedTitles,
    resolveUniqueEquippedTitles,
    getEquippedTitle,
    renderTitleSelectorHtml,
    escapeHtml
  };
});
