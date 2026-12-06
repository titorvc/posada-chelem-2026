/**
 * POSADA CHELEM 2026 — MOTOR AUTÉNTICO BOTTTS CON COLOR PRIMARIO/SECUNDARIO POR PIEZA
 * - Utiliza las ilustraciones vectoriales originales de Pablo Stanley (Bottts)
 * - Cada pieza (Cabeza, Ojos, Boca, Antena, Laterales, Textura, Fondo) tiene su propio
 *   Color Principal y Color Secundario controlados con Rueda de Hue + Saturación/Brillo
 * - Autenticación única con PIN/Clave secreta y Tablero de Planes y Propuestas
 * - Cero emojis
 */

const EVENT_DATE = new Date("2026-12-19T15:00:00-06:00").getTime();

const CATALOG_KEYS = {
  face:      ["round01", "round02", "square01", "square02", "square03", "square04", "hexagon", "retroTv", "capsule", "diamond", "heartBot", "octagon"],
  eyes:      ["eva", "shade01", "robocop", "happy", "glow", "sensor", "roundFrame01", "roundFrame02", "bulging", "hearts", "dizzy", "frame1", "frame2", "round", "stars", "wink", "pixelShades", "sleepy", "angry", "laser", "spiral", "money", "cuteSparkle", "monocle"],
  mouth:     ["smile01", "smile02", "grill03", "bite", "diagram", "grill01", "grill02", "square01", "square02", "mustache", "tongue", "surprised", "whistle", "equalizer", "catSmile", "zigzag", "vampire", "kiss", "none"],
  top:       ["radar", "glowingBulb01", "horns", "lights", "pyramid", "antenna", "antennaCrooked", "bulb01", "glowingBulb02", "kingCrown", "propeller", "starAntenna", "catEars", "mohawk", "satellite", "none"],
  sides:     ["cables01", "cables02", "antenna01", "antenna02", "round", "square", "squareAssymetric", "headphones", "elfEars", "ornaments", "wings", "thrusters", "gears", "none"],
  texture:   ["none", "circuits", "dots", "camo01", "camo02", "grunge01", "grunge02", "dirty01", "dirty02", "snowflakes", "candyStripes", "starsTex", "sweater", "cyberGrid", "beachWaves"],
  accessory: ["none", "santaHat", "reindeerAntlers", "elfHat", "scarf", "santaBeard", "giftBow", "fairyLights", "starCrown", "treeGlasses", "holly", "snowmanHat", "partyGlasses", "rudolphNose", "angelHalo"],
  bg:        ["solid", "linear", "radial", "rings", "grid", "split", "snow", "sparkles", "sunburst", "bokeh", "confetti", "waves"]
};

const PART_LABELS = {
  face:      { title: "Diseños de Cabeza",    pri: "Color Principal",   sec: "Sombra y Detalle" },
  eyes:      { title: "Diseños de Ojos",      pri: "Mirada",            sec: "Marco y Gafas" },
  mouth:     { title: "Diseños de Boca",      pri: "Sonrisa",           sec: "Contorno" },
  top:       { title: "Detalle Superior",     pri: "Elemento Superior", sec: "Base" },
  sides:     { title: "Diseños Laterales",    pri: "Laterales",         sec: "Conectores" },
  texture:   { title: "Patrón y Acabado",     pri: "Color del Patrón",  sec: "Fondo del Patrón" },
  accessory: { title: "Accesorios y Navidad", pri: "Color Principal",   sec: "Detalle / Adorno" },
  bg:        { title: "Estilo de Fondo",      pri: "Fondo Primario",    sec: "Fondo Secundario" }
};

const QUICK_HSL_SWATCHES = [
  { h: 198, s: 90, l: 48 }, // Ocean Cyan
  { h: 168, s: 85, l: 42 }, // Emerald Teal
  { h: 350, s: 85, l: 58 }, // Coral Berry
  { h: 38,  s: 95, l: 54 }, // Sunny Gold
  { h: 262, s: 78, l: 58 }, // Electric Violet
  { h: 18,  s: 90, l: 55 }, // Sunset Orange
  { h: 145, s: 72, l: 45 }, // Nordic Pine
  { h: 215, s: 25, l: 22 }, // Dark Slate
  { h: 195, s: 75, l: 90 }, // Soft Sky
  { h: 42,  s: 80, l: 92 }  // Warm Cream
];

function createBotConfig(hue, fIdx, eIdx, mIdx, tIdx, sIdx, txIdx = 0) {
  return {
    face:      { shape: CATALOG_KEYS.face[fIdx % 6],       pri: { h: hue, s: 82, l: 52 }, sec: { h: (hue + 20) % 360, s: 75, l: 32 } },
    eyes:      { shape: CATALOG_KEYS.eyes[eIdx % 14],      pri: { h: (hue + 150) % 360, s: 95, l: 60 }, sec: { h: 215, s: 30, l: 15 } },
    mouth:     { shape: CATALOG_KEYS.mouth[mIdx % 9],      pri: { h: 165, s: 90, l: 62 }, sec: { h: 215, s: 28, l: 16 } },
    top:       { shape: CATALOG_KEYS.top[tIdx % 9],        pri: { h: (hue + 45) % 360, s: 88, l: 56 }, sec: { h: 42, s: 92, l: 58 } },
    sides:     { shape: CATALOG_KEYS.sides[sIdx % 7],      pri: { h: hue, s: 78, l: 48 }, sec: { h: 210, s: 32, l: 24 } },
    texture:   { shape: CATALOG_KEYS.texture[txIdx % 9],   pri: { h: (hue + 180) % 360, s: 80, l: 75 }, sec: { h: hue, s: 82, l: 52 } },
    accessory: { shape: "none",                            pri: { h: 355, s: 84, l: 50 }, sec: { h: 42, s: 88, l: 92 } },
    bg:        { shape: "linear",                          pri: { h: hue, s: 68, l: 92 }, sec: { h: (hue + 35) % 360, s: 65, l: 83 } }
  };
}

function ensureRobotParts(r) {
  if (!r) return createBotConfig(200, 0, 0, 0, 0, 0);
  if (!r.accessory) {
    r.accessory = { shape: "none", pri: { h: 355, s: 84, l: 50 }, sec: { h: 42, s: 88, l: 92 } };
  }
  return r;
}

const DEFAULT_ATTENDEES = [
  { id: 1,  name: "Roybolas",  email: "reyvelljk87@gmail.com",          pinHash: null, attendance: "pending", travelMode: null, puedo_dar_coche: 0, robot: createBotConfig(38,  0, 1,  1, 0, 4, 0) },
  { id: 2,  name: "Tito",      email: "titorvc08@gmail.com",            pinHash: null, attendance: "pending", travelMode: null, puedo_dar_coche: 0, robot: createBotConfig(198, 2, 0,  0, 1, 0, 1) },
  { id: 3,  name: "Diarrea",   email: "fjvc091002@gmail.com",           pinHash: null, attendance: "pending", travelMode: null, puedo_dar_coche: 0, robot: createBotConfig(332, 1, 11, 3, 6, 4, 0) },
  { id: 4,  name: "Luis",      email: "mendoza.lpinzon@gmail.com",      pinHash: null, attendance: "pending", travelMode: "driver", puedo_dar_coche: 1, robot: createBotConfig(350, 3, 2,  0, 2, 1, 0) },
  { id: 5,  name: "Alex",      email: "alejandroaltamiranopuc@gmail.com",pinHash: null, attendance: "pending", travelMode: "driver", puedo_dar_coche: 1, robot: createBotConfig(265, 0, 4,  4, 4, 4, 2) },
  { id: 6,  name: "Joserik",   email: "joserikb@gmail.com",             pinHash: null, attendance: "pending", travelMode: null, puedo_dar_coche: 0, robot: createBotConfig(22,  4, 5,  5, 5, 0, 0) },
  { id: 9,  name: "Papaddzul", email: "danielitoestabonito16@gmail.com",pinHash: null, attendance: "pending", travelMode: null, puedo_dar_coche: 0, robot: createBotConfig(162, 1, 3,  2, 3, 2, 0) },
  { id: 10, name: "César",     email: "cesar.amigo@posadachelem.com",   pinHash: null, attendance: "pending", travelMode: null, puedo_dar_coche: 0, robot: createBotConfig(140, 2, 8,  6, 3, 2, 1) },
  { id: 12, name: "Noé",       email: "noe.amigo@posadachelem.com",     pinHash: null, attendance: "pending", travelMode: null, puedo_dar_coche: 0, robot: createBotConfig(45,  1, 10, 2, 5, 0, 2) },
  { id: 1796494192623, name: "Otis",      email: "albertocarlos34188@gmail.com",   pinHash: null, attendance: "seen", travelMode: "driver", puedo_dar_coche: 1, robot: createBotConfig(150, 0, 1, 0, 3, 2, 0) },
  { id: 1795137186754, name: "Shalom",    email: "ayorasuasteandresmiguel@gmail.com",pinHash: null, attendance: "seen", travelMode: null, puedo_dar_coche: 0, robot: createBotConfig(51, 1, 3, 2, 1, 0, 0) },
  { id: 1795022352684, name: "Alpaquiña", email: "aldopantoja2002@gmail.com",       pinHash: null, attendance: "seen", travelMode: null, puedo_dar_coche: 0, robot: createBotConfig(166, 0, 1, 0, 3, 2, 0) }
];

// Tablero inicial completamente limpio y vacío para la versión final de producción
const DEFAULT_COLLABORATIONS = [];

// Sección de Adicionales & Básicos (calculados para 13 personas; sin vasos desechables)
const DEFAULT_ADDITIONALS = [
  { id: "add_botanas",   name: "Botanas / Papas / Totopos",   qtyHint: "~6–8 bolsas grandes (2 c/u)",            targetQty: 3, claimers: [] },
  { id: "add_refrescos", name: "Refrescos / Bebidas",         qtyHint: "~10–12 L (5–6 botellas de 2L)",          targetQty: 3, claimers: [] },
  { id: "add_hielo",     name: "Hielo (bolsas de 5 kg)",      qtyHint: "~6 bolsas / 30 kg para hieleras",        targetQty: 3, claimers: [] },
  { id: "add_agua",      name: "Agua natural",                qtyHint: "~20 L (1 garrafón + 1 paq. botellas)",   targetQty: 2, claimers: [] },
  { id: "add_platos",    name: "Platos desechables",          qtyHint: "~40–50 platos resistentes (2 paq.)",     targetQty: 2, claimers: [] },
  { id: "add_cubiertos", name: "Cubiertos y servilletas",     qtyHint: "~2 paq. servilletas + 30 cubiertos",     targetQty: 2, claimers: [] },
  { id: "add_salsas",    name: "Salsas, limones y sal",       qtyHint: "~1 kg limones + 2–3 salsas + sal",       targetQty: 1, claimers: [] },
  { id: "add_basura",    name: "Bolsas de basura",            qtyHint: "~1 rollo jumbo resistente",              targetQty: 1, claimers: [] },
  { id: "add_carbon",    name: "Carbón y encendedor",         qtyHint: "~6 kg (2 bolsas) + encendedor",          targetQty: 1, claimers: [] }
];

// Detector de insumos NO comestibles, equipo, montaje o participación en actividades (no cuentan como gasto: $0 MXN)
const NON_EDIBLE_REGEX = /laptop|computadora|pc|macbook|equipo\s*de\s*sonido|bocina|parlante|altavoz|audio|amplificador|mezcladora|controlador|\bdj\b|tornamesa|micr[oó]fono|proyector|pantalla|televisi[oó]n|\btv\b|monitor|nintendo|switch|playstation|\bps[45]\b|xbox|consola|control(es)?|mando(s)?|joystick|cable|hdmi|rca|extensi[oó]n|multicontacto|regulador|cargador|adaptador|hielera|silla|mesa|toldo|sombrilla|asador|parrilla|pinzas|juego\s*de\s*mesa|skull\s*king|the\s*mind|isaac|codenames|dnup|splendor|catan|dixit|monopoly|cartas|baraja|jenga|uno\b|pelota|bal[oó]n|c[aá]mara|tripi[eé]|l[aá]mpara|linterna|ventilador|cobija|sleeping|tienda\s*de\s*campa[ñn]a|toalla|yeti|termo|guitarra|instrumento|montaje|armado|armar|instalaci[oó]n|instalar|coordinaci[oó]n|coordinar|organizaci[oó]n|organizar|log[ií]stica|acomodo|acomodar|limpieza|limpiar|recoger|set\s*up|setup|participaci[oó]n|participar|inscripci[oó]n|inscribir|jugar|jugador|retas?|torneo|competir|moderador|\bhost\b|anfitri[oó]n|[aá]rbitro|juez|animaci[oó]n|animador|din[aá]mica|castigo|votaci[oó]n|asistencia|presencia|apoyo|ayuda|staff|playlist|m[uú]sica|iluminaci[oó]n|luces|bracket|llave|marcador|puntaje|registro/i;

function isNonEdibleItem(itemOrName) {
  if (!itemOrName) return false;
  if (typeof itemOrName === "object") {
    if (itemOrName.isNonEdible === true) return true;
    if (itemOrName.isNonEdible === false) return false;
    return NON_EDIBLE_REGEX.test(itemOrName.name || "");
  }
  return NON_EDIBLE_REGEX.test(String(itemOrName));
}

// Estimación de costo total en MXN para 13 personas por tipo de insumo (equipo/no comestible = $0)
function estimateTotalCostMXNFor13(itemOrName) {
  if (isNonEdibleItem(itemOrName)) return 0;
  const rawName = typeof itemOrName === "object" ? (itemOrName.name || "") : (itemOrName || "");
  const n = rawName.toLowerCase();
  if (/carne|arrachera|rib|sirloin|bistec|pastor|cochinita|costilla/.test(n)) return 950;
  if (/pizza/.test(n)) return 780;
  if (/hamburguesa|carne molida/.test(n)) return 650;
  if (/ceviche|camar[oó]n|pescado|pulpo/.test(n)) return 720;
  if (/cerveza|chela|alcohol|ron|tequila|mezcal|vodka/.test(n)) return 600;
  if (/pollo|pechuga/.test(n)) return 480;
  if (/salchicha|chistorra|chorizo|tocino/.test(n)) return 280;
  if (/botana|papa|totopo|dorito|sabrita|cacahuate/.test(n)) return 260;
  if (/refresco|coca|soda|jugo/.test(n)) return 240;
  if (/queso/.test(n)) return 220;
  if (/hielo/.test(n)) return 180;
  if (/carb[oó]n/.test(n)) return 170;
  if (/verdura|lechuga|tomate|jitomate|cebolla|aguacate|cilantro|guacamole/.test(n)) return 180;
  if (/pan|bollo|medias noches|tortilla/.test(n)) return 160;
  if (/postre|pastel|brownie|galleta|helado/.test(n)) return 240;
  if (/plato|desechable/.test(n)) return 140;
  if (/agua|garraf[oó]n/.test(n)) return 130;
  if (/cubierto|servilleta/.test(n)) return 120;
  if (/salsa|lim[oó]n|catsup|mayonesa|mostaza|aderezo|sal/.test(n)) return 110;
  if (/basura/.test(n)) return 70;
  return 150;
}

// Estimación automática de cantidades sugeridas para 13 personas en consumibles
function estimateConsumableFor13(itemName) {
  const n = (itemName || "").toLowerCase();
  if (/carne|arrachera|rib|sirloin|bistec|pastor|cochinita|pollo|pechuga|costilla/.test(n)) return "~3–3.5 kg (13 pers.)";
  if (/hamburguesa|carne molida/.test(n)) return "~20–26 carnes / ~3 kg (13 pers.)";
  if (/pan|bollo|medias noches|bimbo/.test(n)) return "~20–24 pzas / 3 paq. (13 pers.)";
  if (/salchicha|chistorra|chorizo|tocino/.test(n)) return "~2–2.5 kg / 3–4 paq. (13 pers.)";
  if (/queso/.test(n)) return "~1–1.5 kg / 2–3 paq. (13 pers.)";
  if (/tortilla/.test(n)) return "~3 kg (13 pers.)";
  if (/totopo|botana|papa|dorito|sabrita|cacahuate/.test(n)) return "~6–8 bolsas grandes (13 pers.)";
  if (/refresco|coca|soda|jugo|agua|horchata|jamaica/.test(n)) return "~10–12 L (13 pers.)";
  if (/cerveza|chela|alcohol|ron|tequila|mezcal|vodka/.test(n)) return "~2–3 cartones / 2–3 botellas (13 pers.)";
  if (/hielo/.test(n)) return "~6 bolsas / 30 kg (13 pers.)";
  if (/ceviche|camar[oó]n|pescado|pulpo/.test(n)) return "~2.5–3 kg (13 pers.)";
  if (/verdura|lechuga|tomate|jitomate|cebolla|aguacate|cilantro|guacamole/.test(n)) return "~1.5–2 kg / 6–8 pzas (13 pers.)";
  if (/lim[oó]n/.test(n)) return "~1–1.5 kg (13 pers.)";
  if (/salsa|catsup|mayonesa|mostaza|aderezo|chile/.test(n)) return "~2–3 frascos/botellas (13 pers.)";
  if (/carb[oó]n/.test(n)) return "~6 kg / 2 bolsas (13 pers.)";
  if (/postre|pastel|brownie|galleta|helado/.test(n)) return "~15–20 porciones (13 pers.)";
  if (/plato|servilleta|cubierto/.test(n)) return "~40–50 pzas / 2 paq. (13 pers.)";
  return "";
}

// Recompensas iniciales sugeridas para el concurso de personalización de Pus.io (relevantes para la posada)
const DEFAULT_REWARD_IDEAS = [
  { id: "rew_cancion",   text: "Elegir la primera canción que sonará al llegar a Chelem", authorEmail: "", authorName: "Posada", votes: [] },
  { id: "rew_plato",     text: "El primer plato servido en la comida principal",            authorEmail: "", authorName: "Posada", votes: [] },
  { id: "rew_capitan",   text: "Título honorario de Capitán de Playa Chelem 2026",        authorEmail: "", authorName: "Posada", votes: [] },
  { id: "rew_limpieza",  text: "Exento de recoger basura o limpiar al final",             authorEmail: "", authorName: "Posada", votes: [] },
  { id: "rew_asiento",   text: "El mejor lugar con sombra y ventilador en la terraza",    authorEmail: "", authorName: "Posada", votes: [] }
];

let currentUser = null;
let activePart = "face";
let activeColorChannel = "pri"; // "pri" o "sec"
let attendeesList = [];
let carsList = [];
let collaborations = [];
let additionalsList = [];
let expensesList = [];
let pusioRobot = null;
let editingTarget = "user"; // "user" o "pusio"
let studioOriginalState = null; // Snapshot al abrir el estudio para descartar si no guarda
let studioIsDirty = false; // Indica si hubo cambios sin guardar
let pusioContest = {
  submissions: [],
  rewardIdeas: [...DEFAULT_REWARD_IDEAS],
  votes: {} // email -> submissionId
};
let uidCounter = 1;

// Configuración por defecto de Pus.io: robot alegre, amigable y cómico
const DEFAULT_PUSIO_ROBOT = createBotConfig(165, 0, 1, 0, 3, 2, 0);

document.addEventListener("DOMContentLoaded", () => {
  initCountdown();
  loadState();
  initQuickSwatches();
  renderAll();
  setupEventListeners();
  setupModernHueWheel();
  setupMobileTabs();
  initQuickNavScrollSpy();
  initSupabaseAuth();
  initChelemWeather();
});

function hslStr(c) {
  if (!c) return "hsl(200, 80%, 50%)";
  return `hsl(${Math.round(c.h)}, ${Math.round(c.s)}%, ${Math.round(c.l)}%)`;
}

function computePinHash(email, pin) {
  const str = `${email.toLowerCase().trim()}::posada2026::${pin.trim()}`;
  let h1 = 0xdeadbeef ^ str.length;
  let h2 = 0x41c6ce57 ^ str.length;
  for (let i = 0, ch; i < str.length; i++) {
    ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
}

// ==========================================================================
// ENSAMBLADOR SVG AUTÉNTICO DE BOTTTS CON COLORES INDEPENDIENTES POR CAPA
// ==========================================================================
function renderRobotSVG(robotCfg, overridePart = null, overrideShape = null, noBackground = false) {
  const lib = window.BOTTTS_LIBRARY;
  if (!lib) return `<svg viewBox="0 0 180 180"></svg>`;

  const r = ensureRobotParts(JSON.parse(JSON.stringify(robotCfg || createBotConfig(200, 0, 0, 0, 0, 0))));
  if (overridePart && overrideShape !== null) {
    if (!r[overridePart]) ensureRobotParts(r);
    r[overridePart].shape = overrideShape;
  }

  const uid = "u" + (uidCounter++);

  // 1. Fondo personalizado (omitido si noBackground es true)
  let bgSvg = "";
  if (!noBackground) {
    const bgPri = hslStr(r.bg.pri);
    const bgSec = hslStr(r.bg.sec);
    bgSvg = `<rect width="180" height="180" fill="${bgPri}"/>`;
    if (r.bg.shape === "linear") {
      bgSvg = `<defs><linearGradient id="bg_${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bgPri}"/><stop offset="100%" stop-color="${bgSec}"/></linearGradient></defs><rect width="180" height="180" fill="url(#bg_${uid})"/>`;
    } else if (r.bg.shape === "radial") {
      bgSvg = `<rect width="180" height="180" fill="${bgPri}"/><circle cx="90" cy="95" r="68" fill="${bgSec}"/>`;
    } else if (r.bg.shape === "rings") {
      bgSvg = `<rect width="180" height="180" fill="${bgPri}"/><circle cx="90" cy="95" r="72" fill="none" stroke="${bgSec}" stroke-width="10"/><circle cx="90" cy="95" r="50" fill="none" stroke="${bgSec}" stroke-width="6"/>`;
    } else if (r.bg.shape === "grid") {
      bgSvg = `<rect width="180" height="180" fill="${bgPri}"/><path d="M0 45 H180 M0 90 H180 M0 135 H180 M45 0 V180 M90 0 V180 M135 0 V180" stroke="${bgSec}" stroke-width="2.5"/>`;
    } else if (r.bg.shape === "split") {
      bgSvg = `<rect width="180" height="180" fill="${bgPri}"/><polygon points="0,180 180,0 180,180" fill="${bgSec}"/>`;
    } else if (r.bg.shape === "snow") {
      bgSvg = `<rect width="180" height="180" fill="${bgPri}"/><g fill="${bgSec}" fill-opacity=".85"><circle cx="24" cy="24" r="4"/><circle cx="62" cy="16" r="2.5"/><circle cx="118" cy="22" r="3.5"/><circle cx="158" cy="34" r="4.5"/><circle cx="18" cy="78" r="3"/><circle cx="164" cy="86" r="3.5"/><circle cx="28" cy="144" r="4"/><circle cx="148" cy="148" r="3.5"/><circle cx="88" cy="164" r="3"/></g>`;
    } else if (r.bg.shape === "sparkles") {
      bgSvg = `<rect width="180" height="180" fill="${bgPri}"/><g fill="${bgSec}"><path d="M26 18 L29 27 L38 30 L29 33 L26 42 L23 33 L14 30 L23 27 Z"/><path d="M150 20 L152 27 L159 29 L152 31 L150 38 L148 31 L141 29 L148 27 Z"/><path d="M22 136 L24 142 L30 144 L24 146 L22 152 L20 146 L14 144 L20 142 Z"/><path d="M154 134 L157 142 L165 145 L157 148 L154 156 L151 148 L143 145 L151 142 Z"/></g>`;
    } else if (r.bg.shape === "sunburst") {
      bgSvg = `<rect width="180" height="180" fill="${bgPri}"/><g fill="${bgSec}" fill-opacity=".55"><polygon points="90,90 70,0 110,0"/><polygon points="90,90 180,70 180,110"/><polygon points="90,90 70,180 110,180"/><polygon points="90,90 0,70 0,110"/><polygon points="90,90 155,0 180,25"/><polygon points="90,90 0,25 25,0"/><polygon points="90,90 180,155 155,180"/><polygon points="90,90 25,180 0,155"/></g>`;
    } else if (r.bg.shape === "bokeh") {
      bgSvg = `<rect width="180" height="180" fill="${bgPri}"/><g fill="${bgSec}"><circle cx="30" cy="34" r="22" fill-opacity=".35"/><circle cx="152" cy="40" r="26" fill-opacity=".3"/><circle cx="24" cy="146" r="24" fill-opacity=".3"/><circle cx="150" cy="148" r="20" fill-opacity=".4"/><circle cx="92" cy="24" r="14" fill-opacity=".28"/></g>`;
    } else if (r.bg.shape === "confetti") {
      bgSvg = `<rect width="180" height="180" fill="${bgPri}"/><g fill="${bgSec}"><rect x="18" y="20" width="12" height="5" rx="2" transform="rotate(25 18 20)"/><rect x="144" y="24" width="12" height="5" rx="2" transform="rotate(-30 144 24)"/><rect x="22" y="142" width="12" height="5" rx="2" transform="rotate(-20 22 142)"/><rect x="148" y="146" width="12" height="5" rx="2" transform="rotate(35 148 146)"/><circle cx="52" cy="22" r="3.5"/><circle cx="126" cy="18" r="3.5"/><circle cx="162" cy="96" r="3.5"/><circle cx="16" cy="90" r="3.5"/></g>`;
    } else if (r.bg.shape === "waves") {
      bgSvg = `<rect width="180" height="180" fill="${bgPri}"/><path d="M0 124 Q45 104 90 124 T180 124 V180 H0 Z" fill="${bgSec}" fill-opacity=".55"/><path d="M0 148 Q45 130 90 148 T180 148 V180 H0 Z" fill="${bgSec}" fill-opacity=".85"/>`;
    }
  }

  // 2. Laterales (sides)
  let sidesSvg = "";
  if (r.sides.shape && r.sides.shape !== "none" && lib.sides[r.sides.shape]) {
    sidesSvg = lib.sides[r.sides.shape]
      .replace(/\{\{UID\}\}/g, uid)
      .replace(/\{\{PRI\}\}/g, hslStr(r.sides.pri))
      .replace(/\{\{SEC\}\}/g, hslStr(r.sides.sec));
  }

  // 3. Antena (top)
  let topSvg = "";
  if (r.top.shape && r.top.shape !== "none" && lib.top[r.top.shape]) {
    topSvg = lib.top[r.top.shape]
      .replace(/\{\{UID\}\}/g, uid)
      .replace(/\{\{PRI\}\}/g, hslStr(r.top.pri))
      .replace(/\{\{SEC\}\}/g, hslStr(r.top.sec));
  }

  // 4. Textura dentro de Cabeza (texture)
  let texSvg = "";
  const texKey = r.texture ? r.texture.shape : "none";
  if (texKey && texKey !== "none" && lib.texture[texKey]) {
    const texColor = activePart === "texture" ? hslStr(r.texture.pri) : hslStr(r.face.sec);
    texSvg = lib.texture[texKey]
      .replace(/\{\{UID\}\}/g, uid)
      .replace(/\{\{SEC\}\}/g, texColor);
  }

  // 5. Cabeza (face)
  const faceKey = lib.face[r.face.shape] ? r.face.shape : "round01";
  const faceSvg = lib.face[faceKey]
    .replace(/\{\{UID\}\}/g, uid)
    .replace(/\{\{PRI\}\}/g, hslStr(r.face.pri))
    .replace(/\{\{TEXTURE\}\}/g, texSvg);

  // 6. Boca (mouth)
  let mouthSvg = "";
  if (r.mouth.shape && r.mouth.shape !== "none" && lib.mouth[r.mouth.shape]) {
    mouthSvg = lib.mouth[r.mouth.shape]
      .replace(/\{\{UID\}\}/g, uid)
      .replace(/\{\{PRI\}\}/g, hslStr(r.mouth.pri))
      .replace(/\{\{SEC\}\}/g, hslStr(r.mouth.sec));
  }

  // 7. Ojos (eyes)
  const eyesKey = lib.eyes[r.eyes.shape] ? r.eyes.shape : "eva";
  const eyesSvg = lib.eyes[eyesKey]
    .replace(/\{\{UID\}\}/g, uid)
    .replace(/\{\{PRI\}\}/g, hslStr(r.eyes.pri))
    .replace(/\{\{SEC\}\}/g, hslStr(r.eyes.sec));

  // 8. Accesorios / Navidad (capa frontal)
  let accSvg = "";
  const accKey = r.accessory ? r.accessory.shape : "none";
  if (accKey && accKey !== "none" && lib.accessory && lib.accessory[accKey]) {
    accSvg = lib.accessory[accKey]
      .replace(/\{\{UID\}\}/g, uid)
      .replace(/\{\{PRI\}\}/g, hslStr(r.accessory.pri))
      .replace(/\{\{SEC\}\}/g, hslStr(r.accessory.sec));
  }

  return `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">${bgSvg}${sidesSvg}${topSvg}${faceSvg}${mouthSvg}${eyesSvg}${accSvg}</svg>`;
}

// ----------------- Contador y Metadatos ----------------- //
function initCountdown() {
  const elMeta = document.getElementById("heroMetaText");
  const elDays = document.getElementById("cdDays");
  const elHours = document.getElementById("cdHours");
  const elMins = document.getElementById("cdMins");
  const elSecs = document.getElementById("cdSecs");

  if (elMeta) elMeta.innerHTML = "Casa de Reyvell &bull; S&aacute;bado 19/DIC/26";

  function update() {
    const now = new Date().getTime();
    const diff = EVENT_DATE - now;

    if (diff <= 0) {
      if (elDays) elDays.textContent = "00";
      if (elHours) elHours.textContent = "00";
      if (elMins) elMins.textContent = "00";
      if (elSecs) elSecs.textContent = "00";
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    if (elDays) elDays.textContent = String(d).padStart(2, "0");
    if (elHours) elHours.textContent = String(h).padStart(2, "0");
    if (elMins) elMins.textContent = String(m).padStart(2, "0");
    if (elSecs) elSecs.textContent = String(s).padStart(2, "0");
  }

  update();
  setInterval(update, 1000);
}

// ----------------- Estado Local & Nube (Supabase Sync + Auth) ----------------- //
const SUPABASE_URL = "https://zrxingfpnczypophqbai.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_kRulPNGJbnmw-Gj8FG_ljg_RWMFbzL2";

const supabaseClient = (window.supabase && typeof window.supabase.createClient === "function")
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    })
  : null;

let supabaseAuthUser = null;

function buildUserSummaryData(user) {
  if (!user) return null;
  const emailLow = (user.email || "").toLowerCase();
  const driverCar = (carsList || []).find(c => (c.driverEmail || "").toLowerCase() === emailLow);
  const passengerCar = (carsList || []).find(c =>
    Array.isArray(c.passengers) && c.passengers.some(p => (p.email || "").toLowerCase() === emailLow)
  );
  let transport = "Sin auto asignado todavía";
  if (driverCar) {
    transport = `Conductor de ${driverCar.model} (${(driverCar.passengers || []).length}/${driverCar.seats} ocupados)`;
  } else if (passengerCar) {
    transport = `Pasajero en auto de ${passengerCar.driver} (${passengerCar.model})`;
  }

  const items = [];
  let myTotal = 0;

  (collaborations || []).forEach(c => {
    if (c.decisionStatus === "cancelled") return;
    (c.items || []).forEach(it => {
      const claimers = getItemClaimers(it);
      if (claimers.some(cl => (cl.email || "").toLowerCase() === emailLow)) {
        const shareCount = Math.max(1, claimers.length);
        const myCost = Math.round(estimateTotalCostMXNFor13(it) / shareCount);
        myTotal += myCost;
        const others = claimers.filter(cl => (cl.email || "").toLowerCase() !== emailLow).map(cl => cl.name);
        const qtyHint = estimateConsumableFor13(it.name);
        items.push({
          name: it.name,
          context: c.title,
          qtyHint,
          others,
          myCost
        });
      }
    });
  });

  (additionalsList || []).forEach(addItem => {
    const claimers = getItemClaimers(addItem);
    if (claimers.some(cl => (cl.email || "").toLowerCase() === emailLow)) {
      const shareCount = Math.max(1, claimers.length);
      const divisor = Math.max(shareCount, Math.max(1, Number(addItem.targetQty) || 1));
      const myCost = Math.round(estimateTotalCostMXNFor13(addItem) / divisor);
      myTotal += myCost;
      const others = claimers.filter(cl => (cl.email || "").toLowerCase() !== emailLow).map(cl => cl.name);
      items.push({
        name: addItem.name,
        context: "Adicionales y básicos",
        qtyHint: addItem.qtyHint || "",
        others,
        myCost
      });
    }
  });

  return { transport, items, myTotal };
}

function buildUserSummaryPlainText(user) {
  const data = buildUserSummaryData(user);
  if (!data) return "";
  const attMap = {
    confirmed: "Confirmado",
    seen: "Visto",
    pending: "Pendiente",
    declined: "No voy"
  };
  const attLabel = attMap[user.attendance] || "Pendiente";
  const lines = [
    `Posada Chelem 2026 — Resumen de ${user.name}`,
    `Fecha: Sábado 19 de diciembre 2026 (Casa de Reyvell, Chelem)`,
    `Asistencia: ${attLabel}`,
    `Transporte: ${data.transport}`,
    `Recordatorio obligatorio: Llevar YETI (no habrá vasos desechables)`,
    ""
  ];
  if (data.items.length > 0) {
    lines.push(`Mis aportes (${data.items.length}) — Estimado: ~$${data.myTotal} MXN:`);
    data.items.forEach(it => {
      const shared = it.others.length > 0 ? ` [compartido con ${it.others.join(", ")}]` : "";
      const qty = it.qtyHint ? ` (${it.qtyHint})` : "";
      lines.push(`- ${it.name}${qty}${shared} (~$${it.myCost} MXN)`);
    });
  } else {
    lines.push("Aportes: Todavía sin insumos apartados. Entra al tablero para elegir uno.");
  }
  lines.push("");
  lines.push("Tablero en vivo: https://titorvc.github.io/posada-chelem-2026/");
  return lines.join("\n");
}

async function shareMySummaryWhatsApp() {
  if (!currentUser) {
    openModal("modalAuth");
    return;
  }
  const text = buildUserSummaryPlainText(currentUser);
  const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");
}

function wmoWeatherLabel(code) {
  const map = {
    0: "Despejado",
    1: "Mayormente despejado",
    2: "Parcialmente nublado",
    3: "Nublado",
    45: "Neblina",
    48: "Neblina densa",
    51: "Llovizna ligera",
    53: "Llovizna",
    55: "Llovizna fuerte",
    61: "Lluvia ligera",
    63: "Lluvia moderada",
    65: "Lluvia fuerte",
    80: "Chubascos ligeros",
    81: "Chubascos",
    82: "Chubascos fuertes",
    95: "Tormenta eléctrica"
  };
  return map[code] || "Clima costero";
}

function renderChelemWeatherStrip(payload) {
  const bar = document.getElementById("chelemWeatherBar");
  if (!bar || !payload) return;

  const tempStr = typeof payload.temp === "number" ? `${Math.round(payload.temp)}°C` : "--";
  const condStr = payload.condition || "Clima costero";
  const windStr = typeof payload.wind === "number" ? `${Math.round(payload.wind)} km/h` : null;
  const rainStr = typeof payload.rainProb === "number" ? `${Math.round(payload.rainProb)}%` : null;
  const sunsetStr = payload.sunset || null;
  const waveStr = typeof payload.wave === "number" ? `${payload.wave.toFixed(1)} m` : null;

  const parts = [
    `<span class="weather-live-badge"><span class="weather-live-dot"></span>Chelem hoy: ${tempStr} &bull; ${condStr}</span>`
  ];
  if (windStr) parts.push(`<span class="weather-sep"></span><span class="weather-metric">Viento <strong>${windStr}</strong></span>`);
  if (waveStr) parts.push(`<span class="weather-sep"></span><span class="weather-metric">Oleaje <strong>${waveStr}</strong></span>`);
  if (rainStr) parts.push(`<span class="weather-sep"></span><span class="weather-metric">Lluvia <strong>${rainStr}</strong></span>`);
  if (sunsetStr) parts.push(`<span class="weather-sep"></span><span class="weather-metric">Atardecer <strong>${sunsetStr}</strong></span>`);

  bar.innerHTML = parts.join("");
  bar.classList.remove("hidden");

  const sunsetChip = document.getElementById("timelineSunsetChip");
  if (sunsetChip && sunsetStr) {
    sunsetChip.textContent = `Atardecer hoy ${sunsetStr}`;
  }
}

async function initChelemWeather() {
  const CACHE_KEY = "posada_chelem_weather_v1";
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (raw) {
      const cached = JSON.parse(raw);
      if (cached && cached.ts && Date.now() - cached.ts < 30 * 60 * 1000 && cached.data) {
        renderChelemWeatherStrip(cached.data);
        return;
      }
    }
  } catch (e) {}

  const weatherUrl =
    "https://api.open-meteo.com/v1/forecast?latitude=21.2694&longitude=-89.7442" +
    "&current=temperature_2m,weather_code,wind_speed_10m" +
    "&daily=precipitation_probability_max,sunset&timezone=America%2FMerida&forecast_days=1";
  const marineUrl =
    "https://marine-api.open-meteo.com/v1/marine?latitude=21.2694&longitude=-89.7442" +
    "&current=wave_height&timezone=America%2FMerida";

  try {
    const [wRes, mRes] = await Promise.allSettled([
      fetch(weatherUrl).then(r => (r.ok ? r.json() : null)),
      fetch(marineUrl).then(r => (r.ok ? r.json() : null))
    ]);

    const wData = wRes.status === "fulfilled" ? wRes.value : null;
    const mData = mRes.status === "fulfilled" ? mRes.value : null;
    if (!wData || !wData.current) return;

    const sunsetRaw = wData.daily && Array.isArray(wData.daily.sunset) ? wData.daily.sunset[0] : "";
    const sunsetTime = sunsetRaw && sunsetRaw.includes("T") ? sunsetRaw.split("T")[1].slice(0, 5) : null;
    const rainProb = wData.daily && Array.isArray(wData.daily.precipitation_probability_max)
      ? wData.daily.precipitation_probability_max[0]
      : null;

    const payload = {
      temp: wData.current.temperature_2m,
      condition: wmoWeatherLabel(wData.current.weather_code),
      wind: wData.current.wind_speed_10m,
      rainProb,
      sunset: sunsetTime,
      wave: mData && mData.current ? mData.current.wave_height : null
    };

    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: payload }));
    } catch (e) {}
    renderChelemWeatherStrip(payload);
  } catch (err) {
    console.warn("Open-Meteo weather fetch warning:", err);
  }
}

const FINAL_GOOGLE_AUTH_EPOCH = "posada_final_google_login_v20261123";
const TEN_YEARS_SECONDS = 315360000; // 10 años
let isExplicitUserSignOut = false;

function isFinalGoogleAuthCompleted() {
  try {
    if (localStorage.getItem(FINAL_GOOGLE_AUTH_EPOCH) === "1") return true;
  } catch (e) {}
  try {
    const m = document.cookie.match(new RegExp(`(?:^|;\\s*)${FINAL_GOOGLE_AUTH_EPOCH}=([^;]+)`));
    if (m && m[1] === "1") return true;
  } catch (e) {}
  return false;
}

function isGoogleOAuthInFlight() {
  try {
    if (localStorage.getItem("posada_google_oauth_in_flight") === "1") return true;
  } catch (e) {}
  try {
    if (/(?:^|;\s*)posada_google_oauth_in_flight=1/.test(document.cookie)) return true;
  } catch (e) {}
  const h = window.location.hash || "";
  const s = window.location.search || "";
  return h.includes("access_token=") || h.includes("refresh_token=") || s.includes("code=");
}

function clearGoogleOAuthInFlight() {
  try {
    localStorage.removeItem("posada_google_oauth_in_flight");
  } catch (e) {}
  try {
    document.cookie = "posada_google_oauth_in_flight=; path=/; max-age=0; SameSite=Lax";
  } catch (e) {}
}

function writeSessionToIndexedDBVault(sessionRecord) {
  try {
    if (typeof indexedDB === "undefined") return;
    const req = indexedDB.open("posada_auth_vault_v1", 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains("session")) {
        db.createObjectStore("session");
      }
    };
    req.onsuccess = () => {
      try {
        const db = req.result;
        const tx = db.transaction("session", "readwrite");
        const store = tx.objectStore("session");
        if (sessionRecord) {
          store.put(sessionRecord, "permanent_user");
        } else {
          store.delete("permanent_user");
        }
      } catch (e) {}
    };
  } catch (e) {}
}

function restoreSessionFromIndexedDBVault() {
  try {
    if (typeof indexedDB === "undefined") return;
    const req = indexedDB.open("posada_auth_vault_v1", 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains("session")) {
        db.createObjectStore("session");
      }
    };
    req.onsuccess = () => {
      try {
        const db = req.result;
        const tx = db.transaction("session", "readonly");
        const store = tx.objectStore("session");
        const getReq = store.get("permanent_user");
        getReq.onsuccess = () => {
          const rec = getReq.result;
          if (rec && rec.email && rec.epoch === FINAL_GOOGLE_AUTH_EPOCH) {
            try {
              localStorage.setItem(FINAL_GOOGLE_AUTH_EPOCH, "1");
            } catch (e) {}
            setSavedSessionEmail(rec.email);
            if (!currentUser) {
              const found = (attendeesList || []).find(u =>
                (rec.authUserId && u.authUserId === rec.authUserId) ||
                (u.email && u.email.toLowerCase() === rec.email.toLowerCase())
              );
              if (found) {
                currentUser = found;
                renderAll();
              }
            }
          }
        };
      } catch (e) {}
    };
  } catch (e) {}
}

function persistPermanentGoogleSession(attendee, authUser = null) {
  if (!attendee || !attendee.email) return;
  const cleanEmail = attendee.email.trim().toLowerCase();
  const authId = (authUser && authUser.id) || attendee.authUserId || null;

  try {
    localStorage.setItem(FINAL_GOOGLE_AUTH_EPOCH, "1");
    localStorage.setItem("posada_permanent_user_v1", JSON.stringify({
      email: cleanEmail,
      authUserId: authId,
      name: attendee.name,
      epoch: FINAL_GOOGLE_AUTH_EPOCH,
      savedAt: Date.now()
    }));
  } catch (e) {}

  try {
    document.cookie = `${FINAL_GOOGLE_AUTH_EPOCH}=1; path=/; max-age=${TEN_YEARS_SECONDS}; SameSite=Lax`;
  } catch (e) {}

  setSavedSessionEmail(cleanEmail);
  clearGoogleOAuthInFlight();

  writeSessionToIndexedDBVault({
    email: cleanEmail,
    authUserId: authId,
    name: attendee.name,
    epoch: FINAL_GOOGLE_AUTH_EPOCH,
    savedAt: Date.now()
  });

  try {
    if (navigator.storage && typeof navigator.storage.persist === "function") {
      navigator.storage.persist().catch(() => {});
    }
  } catch (e) {}
}

async function handleGoogleSignIn() {
  const errEl = document.getElementById("authErrorMsg");
  const googleBtn = document.getElementById("btnGoogleLogin");
  if (errEl) errEl.style.display = "none";

  if (!supabaseClient) {
    if (errEl) {
      errEl.textContent = "No se pudo inicializar Supabase Auth. Recarga la página.";
      errEl.style.display = "block";
    }
    return;
  }

  try {
    localStorage.setItem("posada_google_oauth_in_flight", "1");
    document.cookie = "posada_google_oauth_in_flight=1; path=/; max-age=3600; SameSite=Lax";
  } catch (e) {}

  if (googleBtn) googleBtn.disabled = true;
  try {
    const { error } = await supabaseClient.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin + window.location.pathname,
        queryParams: {
          access_type: "offline"
        }
      }
    });
    if (error) {
      clearGoogleOAuthInFlight();
      if (errEl) {
        errEl.textContent = error.message || "No se pudo iniciar sesión con Google.";
        errEl.style.display = "block";
      }
      if (googleBtn) googleBtn.disabled = false;
    }
  } catch (err) {
    clearGoogleOAuthInFlight();
    if (errEl) {
      errEl.textContent = "Error al conectar con Google OAuth.";
      errEl.style.display = "block";
    }
    if (googleBtn) googleBtn.disabled = false;
  }
}

function linkSupabaseUserToAttendee(authUser, preferredName = "", allowCreate = true) {
  if (!authUser || !authUser.email) return null;
  const emailVal = authUser.email.trim().toLowerCase();
  const authId = authUser.id;
  const metaName = normalizeAttendeeName(
    preferredName ||
    (authUser.user_metadata && (authUser.user_metadata.name || authUser.user_metadata.full_name)) ||
    ""
  );

  // 1. Coincidencia exacta por Supabase Auth UUID (conserva la cuenta siempre)
  let existing = attendeesList.find(u => u.authUserId && u.authUserId === authId);

  // 2. Coincidencia exacta por correo (migra cuentas previas sin duplicar)
  if (!existing) {
    existing = attendeesList.find(u => u.email && u.email.toLowerCase() === emailVal);
  }

  // 3. Reclamo explícito o coincidencia inteligente con personaje pre-cargado
  if (!existing && pendingClaimedMatch) {
    existing = pendingClaimedMatch;
    pendingClaimedMatch = null;
  }
  if (!existing) {
    existing = findPotentialMatch(emailVal, metaName);
  }

  if (existing) {
    let mutated = false;
    if (existing.authUserId !== authId) {
      existing.authUserId = authId;
      mutated = true;
    }
    if (!existing.email || existing.email.toLowerCase() !== emailVal) {
      existing.email = emailVal;
      mutated = true;
    }
    if (!existing.attendance || (!existing.attendanceSetByUser && existing.attendance !== "confirmed" && existing.attendance !== "declined")) {
      existing.attendance = "seen";
      mutated = true;
    }
    currentUser = existing;
    persistPermanentGoogleSession(existing, authUser);
    if (mutated) saveState(true);
    return existing;
  }

  if (!allowCreate) return null;

  // 4. Solo si realmente no existe ningún perfil previo, crear uno nuevo vinculado al authUserId
  const fallbackName = metaName || normalizeAttendeeName(emailVal.split("@")[0]) || "Invitado";
  const rndHue = Math.floor(Math.random() * 360);
  const newUser = {
    id: Date.now(),
    authUserId: authId,
    name: fallbackName,
    email: emailVal,
    attendance: "seen",
    attendanceSetByUser: false,
    travelMode: null,
    puedo_dar_coche: 0,
    robot: createBotConfig(rndHue, 0, 0, 0, 0, 0)
  };
  attendeesList.push(newUser);
  currentUser = newUser;
  persistPermanentGoogleSession(newUser, authUser);
  saveState(true);
  return newUser;
}

async function initSupabaseAuth() {
  const returningFromOAuth = isGoogleOAuthInFlight();
  const alreadyCompletedFinalAuth = isFinalGoogleAuthCompleted();

  // Si aún NO ha hecho el último inicio de sesión con Google y NO viene regresando del callback de Google:
  // solicitarle una última vez iniciar sesión con Google y limpiar sesión previa no migrada.
  if (!alreadyCompletedFinalAuth && !returningFromOAuth) {
    currentUser = null;
    supabaseAuthUser = null;
    setSavedSessionEmail("");
    if (supabaseClient) {
      try {
        isExplicitUserSignOut = true;
        await supabaseClient.auth.signOut();
      } catch (e) {} finally {
        isExplicitUserSignOut = false;
      }
    }
    renderAll();
    setTimeout(() => {
      openModal("modalAuth");
    }, 180);
  } else {
    // Restaurar también desde IndexedDB en caso de que el navegador móvil haya limpiado localStorage
    restoreSessionFromIndexedDBVault();
  }

  if (!supabaseClient) return;
  try {
    const { data, error } = await supabaseClient.auth.getSession();
    if (!error && data && data.session && data.session.user) {
      supabaseAuthUser = data.session.user;
      await syncFetchFromCloud();
      const pendingName = localStorage.getItem("posada_pending_signup_name") || "";
      const linked = linkSupabaseUserToAttendee(supabaseAuthUser, pendingName, true);
      if (pendingName) localStorage.removeItem("posada_pending_signup_name");
      if (linked) {
        persistPermanentGoogleSession(linked, supabaseAuthUser);
      }
      closeModal("modalAuth");
      renderAll();
      if (returningFromOAuth) {
        showToast(`¡Sesión permanente activada para ${linked ? linked.name : supabaseAuthUser.email}!`);
      }
    }
  } catch (err) {
    console.warn("Supabase Auth getSession error:", err);
  }

  supabaseClient.auth.onAuthStateChange(async (event, session) => {
    if (session && session.user) {
      supabaseAuthUser = session.user;
      if (event === "SIGNED_IN" || event === "TOKEN_REFRESHED" || event === "INITIAL_SESSION") {
        await syncFetchFromCloud();
        const pendingName = localStorage.getItem("posada_pending_signup_name") || "";
        const linked = linkSupabaseUserToAttendee(supabaseAuthUser, pendingName, true);
        if (pendingName) localStorage.removeItem("posada_pending_signup_name");
        if (linked) {
          persistPermanentGoogleSession(linked, supabaseAuthUser);
        }
        closeModal("modalAuth");
        renderAll();
      }
    } else if (event === "SIGNED_OUT") {
      // IMPORTANTE: Nunca cerrar la sesión permanente del usuario por expiración de token en segundo plano.
      // Solo cerrar si el usuario pulsó explícitamente "Cerrar sesión".
      if (isExplicitUserSignOut) {
        supabaseAuthUser = null;
        currentUser = null;
        setSavedSessionEmail("");
        renderAll();
      }
    }
  });
}

async function handleSignOut() {
  isExplicitUserSignOut = true;
  if (supabaseClient) {
    try {
      await supabaseClient.auth.signOut();
    } catch (err) {
      console.warn("Supabase signOut error:", err);
    }
  }
  supabaseAuthUser = null;
  currentUser = null;
  setSavedSessionEmail("");
  try {
    localStorage.removeItem(FINAL_GOOGLE_AUTH_EPOCH);
    localStorage.removeItem("posada_permanent_user_v1");
    document.cookie = `${FINAL_GOOGLE_AUTH_EPOCH}=; path=/; max-age=0; SameSite=Lax`;
  } catch (e) {}
  writeSessionToIndexedDBVault(null);
  isExplicitUserSignOut = false;
  closeModal("modalUserSummary");
  renderAll();
  showToast("Sesión cerrada");
}

let syncDebounceTimer = null;
let lastLocalMutationAt = 0;
let pendingCloudPush = false;

function getSavedSessionEmail() {
  if (!isFinalGoogleAuthCompleted()) return null;
  try {
    const ls = localStorage.getItem("posada_active_email_v10");
    if (ls && ls.trim()) return ls.trim();
  } catch (e) {}
  try {
    const permRaw = localStorage.getItem("posada_permanent_user_v1");
    if (permRaw) {
      const parsed = JSON.parse(permRaw);
      if (parsed && parsed.email) return parsed.email.trim();
    }
  } catch (e) {}
  try {
    const match = document.cookie.match(/(?:^|;\s*)posada_session_email=([^;]+)/);
    if (match && match[1]) return decodeURIComponent(match[1]).trim();
  } catch (e) {}
  return null;
}

function setSavedSessionEmail(email) {
  const clean = (email || "").trim();
  try {
    if (clean) localStorage.setItem("posada_active_email_v10", clean);
    else localStorage.removeItem("posada_active_email_v10");
  } catch (e) {}
  try {
    if (clean) {
      document.cookie = `posada_session_email=${encodeURIComponent(clean)}; path=/; max-age=${TEN_YEARS_SECONDS}; SameSite=Lax`;
    } else {
      document.cookie = "posada_session_email=; path=/; max-age=0; SameSite=Lax";
    }
  } catch (e) {}
}

// Expansión v6.2 de CATALOG_KEYS y wrapper de fondos SVG (estrictamente en líneas >= 991)
if (typeof CATALOG_KEYS === "object" && typeof window !== "undefined") {
  const mergePartKeys = (part, keysList) => {
    if (!Array.isArray(keysList)) return;
    if (!Array.isArray(CATALOG_KEYS[part])) CATALOG_KEYS[part] = [];
    const hadNone = CATALOG_KEYS[part].includes("none");
    keysList.forEach(k => {
      if (k && !CATALOG_KEYS[part].includes(k)) {
        CATALOG_KEYS[part].push(k);
      }
    });
    if (hadNone && !CATALOG_KEYS[part].includes("none")) {
      CATALOG_KEYS[part].push("none");
    }
  };

  if (window.BOTTTS_EXTRA_KEYS) {
    Object.keys(window.BOTTTS_EXTRA_KEYS).forEach(part => {
      mergePartKeys(part, window.BOTTTS_EXTRA_KEYS[part]);
    });
  }
  if (window.BOTTTS_LIBRARY) {
    Object.keys(window.BOTTTS_LIBRARY).forEach(part => {
      const groupObj = window.BOTTTS_LIBRARY[part];
      if (groupObj && typeof groupObj === "object") {
        mergePartKeys(part, Object.keys(groupObj));
      }
    });
  }
}

if (typeof renderRobotSVG === "function") {
  const _baseRenderRobotSVG = renderRobotSVG;
  renderRobotSVG = function (robotCfg, overridePart = null, overrideShape = null, noBackground = false) {
    const svg = _baseRenderRobotSVG(robotCfg, overridePart, overrideShape, noBackground);
    if (noBackground) return svg;
    const lib = typeof window !== "undefined" ? window.BOTTTS_LIBRARY : null;
    if (!lib || !lib.bg) return svg;

    const r = ensureRobotParts(JSON.parse(JSON.stringify(robotCfg || createBotConfig(200, 0, 0, 0, 0, 0))));
    const effectiveBgShape = (overridePart === "bg" && overrideShape !== null)
      ? overrideShape
      : (r.bg && r.bg.shape);
    if (!effectiveBgShape || !lib.bg[effectiveBgShape]) return svg;

    const uid = "bgx" + (uidCounter++);
    const bgPri = hslStr(r.bg.pri);
    const bgSec = hslStr(r.bg.sec);
    const customBg = lib.bg[effectiveBgShape]
      .replace(/\{\{UID\}\}/g, uid)
      .replace(/\{\{PRI\}\}/g, bgPri)
      .replace(/\{\{SEC\}\}/g, bgSec);

    const fallbackRect = `<rect width="180" height="180" fill="${bgPri}"/>`;
    if (svg.includes(fallbackRect)) {
      return svg.replace(fallbackRect, customBg);
    }
    return svg.replace(
      `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">`,
      `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">${customBg}`
    );
  };
}

function triggerReactiveButton(elOrSelector, variant = "pop") {
  if (typeof document === "undefined" || !elOrSelector) return;
  const nodes = typeof elOrSelector === "string"
    ? Array.from(document.querySelectorAll(elOrSelector))
    : [elOrSelector];
  const cls = variant === "pulse" ? "is-reactive-pulse" : "is-reactive-pop";
  nodes.forEach(node => {
    if (!node || !node.classList) return;
    node.classList.remove("is-reactive-pop", "is-reactive-pulse");
    void node.offsetWidth;
    node.classList.add(cls);
    setTimeout(() => {
      if (node && node.classList) node.classList.remove(cls);
    }, 460);
  });
}

function sanitizeActivityVotes(collab) {
  if (!collab || typeof collab !== "object") return false;
  const pool = (Array.isArray(attendeesList) && attendeesList.length > 0)
    ? attendeesList
    : (typeof DEFAULT_ATTENDEES !== "undefined" ? DEFAULT_ATTENDEES : []);
  const byEmail = new Map();
  const byName = new Map();
  pool.forEach(u => {
    if (!u || !u.email) return;
    const em = String(u.email).trim().toLowerCase();
    if (!em || (typeof isExcludedPerson === "function" && isExcludedPerson(em, u.name))) return;
    byEmail.set(em, em);
    if (u.name) {
      const nm = String(u.name).trim().toLowerCase();
      if (nm && !byName.has(nm)) byName.set(nm, em);
    }
  });

  const resolveVoter = (raw) => {
    const val = String(raw || "").trim().toLowerCase();
    if (!val) return null;
    if (typeof isExcludedPerson === "function" && isExcludedPerson(val, val)) return null;
    if (byEmail.has(val)) return byEmail.get(val);
    if (byName.has(val)) return byName.get(val);
    // Conservar cualquier correo válido (ej. nuevo usuario autenticado con Google)
    if (val.includes("@")) return val;
    return null;
  };

  let changed = false;
  const dedupList = (arr, blockedSet = null) => {
    if (!Array.isArray(arr)) return { next: [], modified: Boolean(arr !== undefined) };
    const seen = new Set();
    const next = [];
    arr.forEach(raw => {
      const resolved = resolveVoter(raw);
      if (!resolved || seen.has(resolved) || (blockedSet && blockedSet.has(resolved))) return;
      seen.add(resolved);
      next.push(resolved);
    });
    const modified = next.length !== arr.length || next.some((v, i) => v !== arr[i]);
    return { next, modified };
  };

  const upRes = dedupList(Array.isArray(collab.votes) ? collab.votes : []);
  if (!Array.isArray(collab.votes) || upRes.modified) {
    collab.votes = upRes.next;
    changed = true;
  }

  const upSet = new Set(collab.votes);
  if (Array.isArray(collab.downvotes)) {
    const downRes = dedupList(collab.downvotes, upSet);
    if (downRes.modified) {
      collab.downvotes = downRes.next;
      changed = true;
    }
  }

  if (Array.isArray(collab.reels)) {
    collab.reels.forEach(rl => {
      if (!rl) return;
      const rRes = dedupList(Array.isArray(rl.votes) ? rl.votes : []);
      if (!Array.isArray(rl.votes) || rRes.modified) {
        rl.votes = rRes.next;
        changed = true;
      }
    });
  }

  if (Array.isArray(collab.boardGames)) {
    collab.boardGames.forEach(bg => {
      if (!bg) return;
      const gRes = dedupList(Array.isArray(bg.votes) ? bg.votes : []);
      if (!Array.isArray(bg.votes) || gRes.modified) {
        bg.votes = gRes.next;
        changed = true;
      }
    });
  }

  return changed;
}

function sanitizeAllCollaborationsVotes() {
  if (!Array.isArray(collaborations)) return false;
  let changed = false;
  collaborations.forEach(c => {
    if (sanitizeActivityVotes(c)) changed = true;
  });
  if (changed) {
    try { localStorage.setItem("posada_collabs_v10", JSON.stringify(collaborations)); } catch (e) {}
  }
  return changed;
}

const unlockedTitleBaselineByEmail = {};

function evaluateCurrentUserUnlockedTitles(user = currentUser) {
  if (!user || !user.email) return [];
  const te = typeof window !== "undefined" && window.PosadaModules && window.PosadaModules.TitlesEngine;
  if (!te || typeof te.evaluateUnlockedTitles !== "function") return [];
  const ctx = typeof getTitlesEngineContext === "function" ? getTitlesEngineContext() : {
    attendees: attendeesList,
    cars: carsList,
    collaborations,
    additionals: additionalsList,
    expenses: expensesList,
    pusioContest,
    organizerEmail: "titorvc08@gmail.com",
    hostEmail: "reyvelljk87@gmail.com"
  };
  const res = te.evaluateUnlockedTitles(user, ctx);
  return Array.isArray(res && res.unlocked) ? res.unlocked : [];
}

function seedUnlockedTitlesBaseline(user = currentUser) {
  if (!user || !user.email) return;
  const em = String(user.email).trim().toLowerCase();
  const list = evaluateCurrentUserUnlockedTitles(user);
  unlockedTitleBaselineByEmail[em] = new Set(list.map(t => t.id));
}

function showAchievementUnlockToast(titleObj) {
  if (typeof document === "undefined" || !titleObj) return;
  const root = document.getElementById("achievementToastRoot");
  if (!root) return;

  const toast = document.createElement("div");
  toast.className = "achievement-toast";
  toast.setAttribute("role", "status");
  const safeId = String(titleObj.id || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
  toast.innerHTML = `
    <span class="achievement-toast-text">Nuevo t&iacute;tulo desbloqueado: <strong>${escapeHtmlSafe(titleObj.label)}</strong></span>
    <button type="button" class="achievement-toast-btn" onclick="setUserCustomTitle('${safeId}'); this.closest('.achievement-toast')?.remove();">Equipar</button>
    <button type="button" class="achievement-toast-close" aria-label="Cerrar" onclick="this.closest('.achievement-toast')?.remove();">&times;</button>
  `;
  root.appendChild(toast);
  setTimeout(() => {
    if (toast && toast.parentNode) toast.remove();
  }, 4000);
}

function checkAndNotifyNewAchievements() {
  if (!currentUser || !currentUser.email) return;
  const em = String(currentUser.email).trim().toLowerCase();
  const unlocked = evaluateCurrentUserUnlockedTitles(currentUser);
  if (unlocked.length === 0) return;

  const prev = unlockedTitleBaselineByEmail[em];
  if (!prev) {
    unlockedTitleBaselineByEmail[em] = new Set(unlocked.map(t => t.id));
    return;
  }

  const newlyUnlocked = unlocked.filter(t => !prev.has(t.id));
  unlocked.forEach(t => prev.add(t.id));

  if (newlyUnlocked.length > 0) {
    const rank = { "mítico": 4, "mitico": 4, "épico": 3, "epico": 3, "especial": 2, "base": 1 };
    const top = [...newlyUnlocked].sort((a, b) => (rank[b.rarity] || 0) - (rank[a.rarity] || 0))[0];
    showAchievementUnlockToast(top);
  }
}

// Perfiles redundantes eliminados (conservando Otis albertocarlos34188@gmail.com, Alpaquiña y Shalom)
const REMOVED_ATTENDEE_IDS = new Set([8, 11, 13, 1795019785482, 1795018647356]);
const REMOVED_ATTENDEE_EMAILS = new Set([
  "cplus.lat@gmail.com",
  "aldo.amigo@posadachelem.com",
  "andres.amigo@posadachelem.com",
  "ayorasuasteandresmiguel@gmai.com",
  "alberto34188@gmail.com"
]);
const REMOVED_ATTENDEE_NAMES = new Set(["beto", "aldo", "andrés", "andres"]);

const MAX_USERNAME_LEN = 11;

function normalizeAttendeeName(rawName) {
  return (rawName || "").trim().slice(0, MAX_USERNAME_LEN);
}

function sanitizeAttendeeNames() {
  if (!Array.isArray(attendeesList)) return false;
  let changed = false;
  attendeesList.forEach(u => {
    if (!u || typeof u.name !== "string") return;
    const trimmed = u.name.trim();
    if (trimmed.length > MAX_USERNAME_LEN) {
      u.name = "Shory";
      changed = true;
    }
  });
  if (changed) {
    localStorage.setItem("posada_attendees_v10", JSON.stringify(attendeesList));
  }
  return changed;
}

function filterRemovedAttendees(list) {
  if (!Array.isArray(list)) return [];
  return list.filter(u => {
    if (!u) return false;
    const idNum = Number(u.id);
    const email = (u.email || "").trim().toLowerCase();
    const name = (u.name || "").trim().toLowerCase();
    if (REMOVED_ATTENDEE_IDS.has(idNum)) return false;
    if (REMOVED_ATTENDEE_EMAILS.has(email)) return false;
    if (REMOVED_ATTENDEE_NAMES.has(name)) return false;
    return true;
  });
}

// Reglas para detectar insumos que pertenecen a Adicionales & Básicos y sacarlos de Comida/Actividades
const ADDITIONAL_ITEM_RULES = [
  { regex: /botana|papa|totopo|dorito|sabrita|cacahuate/i, targetId: "add_botanas" },
  { regex: /refresco|coca|soda|bebida/i, targetId: "add_refrescos" },
  { regex: /\bhielo/i, targetId: "add_hielo" },
  { regex: /agua\s*(natural|embotellada|garraf[oó]n)?|garraf[oó]n/i, targetId: "add_agua" },
  { regex: /plato|desechable/i, targetId: "add_platos" },
  { regex: /vaso\s*desechable|vasos/i, targetId: null }, // Sin vasos desechables (se lleva Yeti)
  { regex: /cubierto|servilleta|tenedor|cuchillo/i, targetId: "add_cubiertos" },
  { regex: /bolsa.*basura|basura/i, targetId: "add_basura" },
  { regex: /carb[oó]n|encendedor|ocote/i, targetId: "add_carbon" }
];

function stripAdditionalsFromCollabs() {
  if (!Array.isArray(collaborations) || collaborations.length === 0) return false;
  let changed = false;

  collaborations.forEach(collab => {
    if (!Array.isArray(collab.items)) return;
    const kept = [];
    collab.items.forEach(item => {
      const name = (item && item.name) ? item.name.trim() : "";
      const matchedRule = ADDITIONAL_ITEM_RULES.find(r => r.regex.test(name));
      if (matchedRule) {
        changed = true;
        if (matchedRule.targetId) {
          const targetAdd = (additionalsList || []).find(a => a.id === matchedRule.targetId);
          const itemClaimers = getItemClaimers(item);
          if (targetAdd && itemClaimers.length > 0) {
            const existing = getItemClaimers(targetAdd);
            itemClaimers.forEach(cl => {
              const dup = existing.some(e =>
                (e.email && cl.email && e.email.toLowerCase() === cl.email.toLowerCase()) ||
                (e.name && cl.name && e.name.toLowerCase() === cl.name.toLowerCase())
              );
              if (!dup) existing.push(cl);
            });
            syncItemClaimFields(targetAdd, existing);
          }
        }
      } else {
        kept.push(item);
      }
    });
    collab.items = kept;
  });

  if (changed) {
    localStorage.setItem("posada_collabs_v10", JSON.stringify(collaborations));
    localStorage.setItem("posada_additionals_v10", JSON.stringify(additionalsList));
  }
  return changed;
}

let budgetOverrides = {};

function getBudgetOverrideStorage() {
  try {
    const raw = localStorage.getItem("posada_budget_overrides_v1");
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch (e) {
    return {};
  }
}

function getEffectiveItemCostMXN(sourceType, collabIdOrNull, itemOrName) {
  if (!itemOrName) return 0;
  if (isNonEdibleItem(itemOrName)) return 0;
  const calc = window.PosadaModules && window.PosadaModules.ExpensesCalculator;
  const itemId = typeof itemOrName === "object" ? itemOrName.id : null;
  if (calc && typeof calc.getItemOverrideKey === "function" && itemId !== undefined && itemId !== null) {
    const key = calc.getItemOverrideKey(sourceType, collabIdOrNull, itemId);
    if (budgetOverrides && Object.prototype.hasOwnProperty.call(budgetOverrides, key)) {
      const ov = Number(budgetOverrides[key]);
      if (Number.isFinite(ov) && ov >= 0) return Math.round(ov);
    }
    if (budgetOverrides && Object.prototype.hasOwnProperty.call(budgetOverrides, itemId)) {
      const ovRaw = Number(budgetOverrides[itemId]);
      if (Number.isFinite(ovRaw) && ovRaw >= 0) return Math.round(ovRaw);
    }
  }
  return estimateTotalCostMXNFor13(itemOrName);
}

let hasInitialCloudSync = false;
let queuedCloudPushBeforeInit = false;

async function syncFetchFromCloud() {
  const fetchStartedAt = Date.now();
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/posada_sync?key=eq.global_state&select=data`, {
      headers: {
        "apikey": SUPABASE_ANON_KEY,
        "Authorization": `Bearer ${SUPABASE_ANON_KEY}`
      },
      cache: "no-store"
    });
    if (!res.ok) return;
    // Si ya completamos la sincronización inicial y el usuario hizo un cambio local mientras esta descarga estaba en vuelo, NO sobrescribir
    if (hasInitialCloudSync && (lastLocalMutationAt > fetchStartedAt || pendingCloudPush)) {
      return;
    }
    const rows = await res.json();
    hasInitialCloudSync = true;
    if (rows && rows.length > 0 && rows[0].data) {
      const cloud = rows[0].data;
      let needsCloudCleanup = false;

      // Fusionar lista de participantes conservando los datos más recientes
      if (Array.isArray(cloud.attendees) && cloud.attendees.length > 0) {
        const cleanedAttendees = filterRemovedAttendees(cloud.attendees);
        if (cleanedAttendees.length !== cloud.attendees.length) {
          needsCloudCleanup = true;
        }
        attendeesList = cleanedAttendees.map(u => ({
          ...u,
          attendance: u.attendance || (u.pinHash ? "seen" : "unanswered")
        }));
        localStorage.setItem("posada_attendees_v10", JSON.stringify(attendeesList));
      }

      if (Array.isArray(cloud.cars)) {
        carsList = cloud.cars;
        localStorage.setItem("posada_cars_v10", JSON.stringify(carsList));
      }

      if (Array.isArray(cloud.collabs)) {
        collaborations = cloud.collabs;
        localStorage.setItem("posada_collabs_v10", JSON.stringify(collaborations));
      }

      if (Array.isArray(cloud.additionals) && cloud.additionals.length > 0) {
        additionalsList = cloud.additionals;
        localStorage.setItem("posada_additionals_v10", JSON.stringify(additionalsList));
      }

      if (Array.isArray(cloud.expenses)) {
        expensesList = cloud.expenses;
        localStorage.setItem("posada_expenses_v10", JSON.stringify(expensesList));
      }

      if (cloud.pusioRobot) {
        pusioRobot = cloud.pusioRobot;
        localStorage.setItem("posada_pusio_robot_v10", JSON.stringify(pusioRobot));
      }

      if (cloud.pusioContest) {
        pusioContest = cloud.pusioContest;
        if (typeof sanitizePusioContestVotes === "function" && sanitizePusioContestVotes(true)) {
          needsCloudCleanup = true;
        }
        localStorage.setItem("posada_pusio_contest_v10", JSON.stringify(pusioContest));
      }

      if (cloud.budgetOverrides && typeof cloud.budgetOverrides === "object" && !Array.isArray(cloud.budgetOverrides)) {
        budgetOverrides = cloud.budgetOverrides;
        try {
          localStorage.setItem("posada_budget_overrides_v1", JSON.stringify(budgetOverrides));
        } catch (e) {}
      }

      // Re-vincular sesión activa del usuario local (prioridad: Supabase Auth UUID -> correo guardado)
      if (supabaseAuthUser && supabaseAuthUser.id) {
        const byAuthId = attendeesList.find(u => u.authUserId === supabaseAuthUser.id);
        const byEmail = supabaseAuthUser.email
          ? attendeesList.find(u => u.email && u.email.toLowerCase() === supabaseAuthUser.email.toLowerCase())
          : null;
        currentUser = byAuthId || byEmail || currentUser;
      } else {
        const savedEmail = getSavedSessionEmail();
        if (savedEmail) {
          currentUser = attendeesList.find(u => u.email && u.email.toLowerCase() === savedEmail.toLowerCase()) || currentUser;
        }
      }

      if (stripAdditionalsFromCollabs()) {
        needsCloudCleanup = true;
      }
      if (sanitizeAttendeeNames()) {
        needsCloudCleanup = true;
      }
      if (ensureReyvellCar()) {
        needsCloudCleanup = true;
      }
      if (typeof ensureCuratedActivities === "function" && ensureCuratedActivities()) {
        needsCloudCleanup = true;
      }
      if (sanitizeAllCollaborationsVotes()) {
        needsCloudCleanup = true;
      }
      if (typeof removeExcludedAttendees === "function" && removeExcludedAttendees()) {
        needsCloudCleanup = true;
      }
      if (typeof ensureUniqueAuraColors === "function" && ensureUniqueAuraColors()) {
        needsCloudCleanup = true;
      }

      // Reinicio limpio de una sola vez (gastos, asignaciones, votos y confirmaciones -> volver a elegir sobre propuestas existentes)
      if (cloud.resetEpoch !== CLEAN_RESET_EPOCH) {
        applyCleanResetEpoch();
        needsCloudCleanup = true;
      } else {
        appliedResetEpoch = cloud.resetEpoch;
        try { localStorage.setItem("posada_reset_epoch_v1", appliedResetEpoch); } catch (e) {}
      }

      seedUnlockedTitlesBaseline(currentUser);
      renderAll();
      if (needsCloudCleanup || queuedCloudPushBeforeInit) {
        queuedCloudPushBeforeInit = false;
        syncPushToCloud(true);
      }
    }
  } catch (err) {
    console.warn("Supabase fetch warning:", err);
  }
}

const EXCLUDED_EMAILS = new Set(["ivan.raygosa@gmail.com"]);

function isExcludedPerson(email, name) {
  const em = (email || "").toLowerCase().trim();
  if (em && EXCLUDED_EMAILS.has(em)) return true;
  const nm = (name || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  return nm === "ruben";
}

function removeExcludedAttendees() {
  let changed = false;
  const beforeAtt = (attendeesList || []).length;
  attendeesList = (attendeesList || []).filter(u => !isExcludedPerson(u.email, u.name));
  if (attendeesList.length !== beforeAtt) changed = true;

  const beforeCars = (carsList || []).length;
  carsList = (carsList || []).filter(c => !isExcludedPerson(c.driverEmail, c.driver));
  if (carsList.length !== beforeCars) changed = true;
  (carsList || []).forEach(c => {
    if (Array.isArray(c.passengers)) {
      const n = c.passengers.length;
      c.passengers = c.passengers.filter(p => !isExcludedPerson(p.email, p.name));
      if (c.passengers.length !== n) changed = true;
    }
  });

  (collaborations || []).forEach(c => {
    ["votes", "downvotes"].forEach(k => {
      if (Array.isArray(c[k])) {
        const n = c[k].length;
        c[k] = c[k].filter(v => !isExcludedPerson(v, ""));
        if (c[k].length !== n) changed = true;
      }
    });
    (c.items || []).forEach(it => {
      if (Array.isArray(it.claimers)) {
        const n = it.claimers.length;
        it.claimers = it.claimers.filter(cl => !isExcludedPerson(cl.email, cl.name));
        if (it.claimers.length !== n) changed = true;
      }
    });
    (c.boardGames || []).forEach(bg => {
      if (isExcludedPerson(bg.ownerEmail, bg.ownerName)) {
        bg.ownerEmail = "";
        bg.ownerName = "";
        changed = true;
      }
    });
  });

  (additionalsList || []).forEach(a => {
    if (Array.isArray(a.claimers)) {
      const n = a.claimers.length;
      a.claimers = a.claimers.filter(cl => !isExcludedPerson(cl.email, cl.name));
      if (a.claimers.length !== n) changed = true;
    }
  });

  const beforeExp = (expensesList || []).length;
  expensesList = (expensesList || []).filter(e => !isExcludedPerson(e.paidByEmail, e.paidByName));
  if (expensesList.length !== beforeExp) changed = true;

  if (changed) {
    try {
      localStorage.setItem("posada_attendees_v10", JSON.stringify(attendeesList));
      localStorage.setItem("posada_cars_v10", JSON.stringify(carsList));
      localStorage.setItem("posada_collabs_v10", JSON.stringify(collaborations));
      localStorage.setItem("posada_additionals_v10", JSON.stringify(additionalsList));
      localStorage.setItem("posada_expenses_v10", JSON.stringify(expensesList));
    } catch (e) {}
  }
  return changed;
}

function ensureUniqueAuraColors() {
  if (!Array.isArray(attendeesList) || attendeesList.length === 0) return false;
  let changed = false;
  const resolvedMap = typeof resolveUniqueMemberAuraColors === "function"
    ? resolveUniqueMemberAuraColors(attendeesList)
    : {};

  attendeesList.forEach((u, idx) => {
    if (!u || isOrganizerEmail(u.email)) return; // Nunca sobrescribir el color del organizador
    const key = u.email ? String(u.email).trim().toLowerCase() : `__idx_${u.id ?? idx}`;
    const targetHex = resolvedMap[key];
    if (!targetHex) return;
    const cur = u.auraColor ? String(u.auraColor).trim().toUpperCase() : "";
    if (cur !== targetHex) {
      u.auraColor = targetHex;
      changed = true;
    }
  });

  if (changed) {
    try { localStorage.setItem("posada_attendees_v10", JSON.stringify(attendeesList)); } catch (e) {}
  }
  return changed;
}

const CLEAN_RESET_EPOCH = "posada_clean_reset_20261129_v1";
let appliedResetEpoch = (typeof localStorage !== "undefined" && localStorage.getItem("posada_reset_epoch_v1")) || "";

function applyCleanResetEpoch() {
  // 1. Vaciar todos los gastos registrados
  expensesList = [];

  // 2. Mantener propuestas/actividades existentes, pero devolverlas a "Por definir" y liberar selecciones/votos
  (collaborations || []).forEach(c => {
    if (c.decisionStatus !== "cancelled") {
      c.decisionStatus = "proposed";
    }
    c.votes = [];
    (c.items || []).forEach(it => {
      it.claimers = [];
      delete it.claimedBy;
      delete it.claimedByEmail;
    });
    (c.boardGames || []).forEach(bg => {
      bg.votes = [];
      bg.ownerName = "";
      bg.ownerEmail = "";
    });
    (c.reels || []).forEach(rl => {
      rl.votes = [];
    });
  });

  // 3. Liberar selecciones en Básicos de la Casa
  (additionalsList || []).forEach(add => {
    add.claimers = [];
    delete add.claimedBy;
    delete add.claimedByEmail;
  });

  appliedResetEpoch = CLEAN_RESET_EPOCH;
  try {
    localStorage.setItem("posada_expenses_v10", JSON.stringify(expensesList));
    localStorage.setItem("posada_collabs_v10", JSON.stringify(collaborations));
    localStorage.setItem("posada_additionals_v10", JSON.stringify(additionalsList));
    localStorage.setItem("posada_reset_epoch_v1", appliedResetEpoch);
  } catch (e) {}
}

async function flushCloudPushNow(isUnload = false) {
  clearTimeout(syncDebounceTimer);
  pendingCloudPush = false;
  // Guardrail anti-sobrescritura: jamás escribir en Supabase antes de haber descargado
  // el estado remoto al menos una vez (evita que un cliente vacío borre la nube).
  if (!hasInitialCloudSync) {
    queuedCloudPushBeforeInit = true;
    return;
  }
  try {
    const payload = {
      key: "global_state",
      data: {
        attendees: attendeesList,
        cars: carsList,
        collabs: collaborations,
        additionals: additionalsList,
        expenses: expensesList,
        pusioRobot: pusioRobot,
        pusioContest: pusioContest,
        budgetOverrides: budgetOverrides || {},
        resetEpoch: appliedResetEpoch || CLEAN_RESET_EPOCH,
        lastUpdated: Date.now()
      }
    };

    const bodyStr = JSON.stringify(payload);
    const fetchOpts = {
      method: "POST",
      headers: {
        "apikey": SUPABASE_ANON_KEY,
        "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
        "Content-Type": "application/json",
        "Prefer": "resolution=merge-duplicates"
      },
      body: bodyStr
    };
    if (isUnload && bodyStr.length < 60000) {
      fetchOpts.keepalive = true;
    }

    const res = await fetch(`${SUPABASE_URL}/rest/v1/posada_sync`, fetchOpts);
    if (!res.ok) {
      console.warn("Supabase push HTTP error:", res.status);
    }
  } catch (err) {
    console.warn("Supabase push warning:", err);
  }
}

async function syncPushToCloud(immediate = false) {
  pendingCloudPush = true;
  clearTimeout(syncDebounceTimer);
  if (immediate) {
    await flushCloudPushNow(false);
    return;
  }
  syncDebounceTimer = setTimeout(() => {
    flushCloudPushNow(false);
  }, 120);
}

window.addEventListener("pagehide", () => {
  if (pendingCloudPush) flushCloudPushNow(true);
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden" && pendingCloudPush) {
    flushCloudPushNow(true);
  }
});

function loadState() {
  const savedAttendees = localStorage.getItem("posada_attendees_v10");
  if (savedAttendees) {
    try {
      const parsed = filterRemovedAttendees(JSON.parse(savedAttendees));
      if (Array.isArray(parsed) && parsed.length > 0) {
        attendeesList = parsed.map(u => ({
          ...u,
          attendance: u.attendance || (u.pinHash ? "seen" : "unanswered")
        }));
        localStorage.setItem("posada_attendees_v10", JSON.stringify(attendeesList));
      } else {
        attendeesList = JSON.parse(JSON.stringify(DEFAULT_ATTENDEES));
      }
    } catch (e) {
      attendeesList = JSON.parse(JSON.stringify(DEFAULT_ATTENDEES));
    }
  } else {
    attendeesList = JSON.parse(JSON.stringify(DEFAULT_ATTENDEES));
  }

  const savedCars = localStorage.getItem("posada_cars_v10");
  carsList = savedCars ? JSON.parse(savedCars) : [];

  const savedCollabs = localStorage.getItem("posada_collabs_v10");
  collaborations = savedCollabs ? JSON.parse(savedCollabs) : [];

  const savedAdditionals = localStorage.getItem("posada_additionals_v10");
  if (savedAdditionals) {
    try {
      const parsedAdd = JSON.parse(savedAdditionals);
      additionalsList = Array.isArray(parsedAdd) && parsedAdd.length > 0
        ? parsedAdd
        : JSON.parse(JSON.stringify(DEFAULT_ADDITIONALS));
    } catch (e) {
      additionalsList = JSON.parse(JSON.stringify(DEFAULT_ADDITIONALS));
    }
  } else {
    additionalsList = JSON.parse(JSON.stringify(DEFAULT_ADDITIONALS));
  }

  const savedExpenses = localStorage.getItem("posada_expenses_v10");
  if (savedExpenses) {
    try {
      const parsedExp = JSON.parse(savedExpenses);
      expensesList = Array.isArray(parsedExp) ? parsedExp : [];
    } catch (e) {
      expensesList = [];
    }
  } else {
    expensesList = [];
  }

  const savedSessionEmail = getSavedSessionEmail();
  if (savedSessionEmail) {
    currentUser = attendeesList.find(u => u.email.toLowerCase() === savedSessionEmail.toLowerCase()) || null;
  }

  const savedPusio = localStorage.getItem("posada_pusio_robot_v10");
  pusioRobot = savedPusio ? JSON.parse(savedPusio) : JSON.parse(JSON.stringify(DEFAULT_PUSIO_ROBOT));

  const savedContest = localStorage.getItem("posada_pusio_contest_v10");
  if (savedContest) {
    try {
      pusioContest = JSON.parse(savedContest);
      if (!Array.isArray(pusioContest.rewardIdeas) || pusioContest.rewardIdeas.length === 0) {
        pusioContest.rewardIdeas = [...DEFAULT_REWARD_IDEAS];
      }
    } catch (e) {
      pusioContest = { submissions: [], rewardIdeas: [...DEFAULT_REWARD_IDEAS], votes: {} };
    }
  }

  budgetOverrides = getBudgetOverrideStorage();

  stripAdditionalsFromCollabs();
  sanitizeAttendeeNames();
  ensureReyvellCar();
  if (typeof removeExcludedAttendees === "function") removeExcludedAttendees();
  if (typeof ensureUniqueAuraColors === "function") ensureUniqueAuraColors();
  if (typeof ensureCuratedActivities === "function") {
    ensureCuratedActivities();
  }
  sanitizeAllCollaborationsVotes();
  seedUnlockedTitlesBaseline(currentUser);

  // Cargar estado actualizado desde la nube Supabase de inmediato
  syncFetchFromCloud();
}

function saveState(immediateCloud = false) {
  lastLocalMutationAt = Date.now();
  localStorage.setItem("posada_attendees_v10", JSON.stringify(attendeesList));
  localStorage.setItem("posada_cars_v10", JSON.stringify(carsList));
  localStorage.setItem("posada_collabs_v10", JSON.stringify(collaborations));
  localStorage.setItem("posada_additionals_v10", JSON.stringify(additionalsList));
  localStorage.setItem("posada_expenses_v10", JSON.stringify(expensesList));
  if (currentUser) {
    setSavedSessionEmail(currentUser.email);
  }
  if (pusioRobot) {
    localStorage.setItem("posada_pusio_robot_v10", JSON.stringify(pusioRobot));
  }
  localStorage.setItem("posada_pusio_contest_v10", JSON.stringify(pusioContest));
  try {
    localStorage.setItem("posada_budget_overrides_v1", JSON.stringify(budgetOverrides || {}));
  } catch (e) {}

  checkAndNotifyNewAchievements();
  // Sincronizar hacia Supabase (inmediato en login o debounce corto con keepalive)
  syncPushToCloud(immediateCloud);
}

function switchTab(tabId) {
  document.querySelectorAll(".tab-trigger").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tabId);
  });
  document.querySelectorAll(".tab-panel").forEach(panel => {
    panel.classList.toggle("active", panel.id === tabId);
  });
}

// ----------------- Renderizado General ----------------- //
function renderAll() {
  renderHeaderMiniProfile();
  renderMySummary();
  renderCrewAvatarBoard();
  renderCarsSection();
  renderContestSubmissions();
  renderContestRewards();
  renderPusioMascot();
  renderDynamicSparks();
  renderInlineRecentPlan();
  renderEquityBoard();
  renderDecideBoard();
  renderAdditionalsSection();
  renderBringTab();
  renderDynamicTimeline();
  renderExpensesSection();
  if (typeof renderVisualSummarySection === "function") {
    renderVisualSummarySection();
  }
  renderRobotStudio();
  renderWhosGoing();
  renderQuickNavBar();
}

function setActiveQuickNavTarget(targetId) {
  document.querySelectorAll("#quickNavBar .quick-nav-pill").forEach(pill => {
    pill.classList.toggle("active", pill.getAttribute("data-nav-target") === targetId);
  });
}

function initQuickNavScrollSpy() {
  // No-op: reemplazado por navegación directa de 6 pestañas
}

function jumpToSection(elementId) {
  if (elementId === "visualSummarySection") {
    setActiveMainTab("tab-summary");
  } else if (elementId === "caravanSection" || elementId === "summaryCarsGrid") {
    setActiveMainTab("tab-cars");
  } else if (elementId === "expensesSection" || elementId === "budgetEstimatorCard") {
    setActiveMainTab("tab-expenses");
  } else if (elementId === "activitiesSection" || elementId === "plansIntroAnchor" || elementId === "chronologicalBoardRoot") {
    setActiveMainTab("tab-decide");
  } else if (elementId === "additionalsSection" || elementId === "unifiedBringList") {
    setActiveMainTab("tab-bring");
  } else if (
    elementId === "peopleProgressSection" ||
    elementId === "crewAvatarBoard" ||
    elementId === "pusioContestSection"
  ) {
    setActiveMainTab("tab-group");
  }
  const el = document.getElementById(elementId);
  if (!el) return;
  setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 40);
}

let lastPusioOpenTs = 0;

function togglePusioChat(forceState) {
  const panel = document.getElementById("pusioFloatingChat");
  const btn = document.getElementById("btnTogglePusioChat");
  if (!panel) return;
  const isCurrentlyOpen = panel.classList.contains("is-open");
  const shouldOpen = typeof forceState === "boolean" ? forceState : !isCurrentlyOpen;
  if (shouldOpen) {
    lastPusioOpenTs = Date.now();
  }
  panel.classList.toggle("is-open", shouldOpen);
  panel.setAttribute("aria-hidden", shouldOpen ? "false" : "true");
  if (btn) {
    btn.classList.toggle("is-active", shouldOpen);
    btn.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
  }
  if (shouldOpen) {
    renderDynamicSparks();
    const input = document.getElementById("agendaProposalInput");
    if (input) setTimeout(() => input.focus(), 180);
  }
}

// Cierre suave de Pus.io al hacer clic fuera o presionar Escape
document.addEventListener("click", (e) => {
  const root = document.getElementById("pusioFloatingRoot");
  const panel = document.getElementById("pusioFloatingChat");
  if (!root || !panel || !panel.classList.contains("is-open")) return;
  if (Date.now() - lastPusioOpenTs < 150) return;
  if (e.target && typeof e.target.closest === "function" && e.target.closest(".clarity-propose-btn, [data-pusio-trigger]")) return;
  if (!root.contains(e.target)) {
    togglePusioChat(false);
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const panel = document.getElementById("pusioFloatingChat");
    if (panel && panel.classList.contains("is-open")) {
      togglePusioChat(false);
    }
    if (typeof closePlanDetailDrawer === "function" && activeDrawerCollabId) {
      closePlanDetailDrawer();
    }
  }
});

function focusPusioWithPrompt(prefix = "", evt = null) {
  if (evt && typeof evt.stopPropagation === "function") {
    evt.stopPropagation();
  }
  togglePusioChat(true);
  const input = document.getElementById("agendaProposalInput");
  setTimeout(() => {
    if (input) {
      if (prefix && !input.value.trim()) {
        input.value = prefix;
      }
      input.focus();
    }
  }, 140);
}

function jumpToPlanFromTimeline(collabId) {
  setActiveMainTab("tab-decide");
  if (agendaBoardView !== "all") {
    setAgendaBoardView("all");
  }
  expandedPlanIds.add(collabId);
  renderDecideBoard();
  const el = document.getElementById(`planCard_${collabId}`);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.remove("plan-card-flash");
    void el.offsetWidth;
    el.classList.add("plan-card-flash");
    setTimeout(() => el.classList.remove("plan-card-flash"), 1400);
    return;
  }
  if (typeof openPlanDetailDrawer === "function") {
    openPlanDetailDrawer(collabId);
  }
}

function renderQuickNavBar() {
  const summaryPctEl = document.getElementById("qnSummaryPct");
  const decideEl = document.getElementById("qnDecideCount") || document.getElementById("qnPlansCount");
  const bringEl = document.getElementById("bringMissingBadge");
  const expEl = document.getElementById("qnExpensesTotal");
  const carsEl = document.getElementById("qnCarsCount");
  const attEl = document.getElementById("qnAttendCount");
  const eqEl = document.getElementById("qnEquityPct");

  const fin = computePosadaFinanceAndTiers();
  const totalAtt = (attendeesList || []).length || 13;
  const confirmedAtt = (attendeesList || []).filter(u => u.attendance === "confirmed").length;
  if (attEl) attEl.textContent = `${confirmedAtt}/${totalAtt}`;

  const carsCount = (carsList || []).length;
  if (carsEl) carsEl.textContent = `${carsCount} ${carsCount === 1 ? "auto" : "autos"}`;

  const activeCollabsCount = (collaborations || []).filter(c => c && c.decisionStatus !== "cancelled").length;
  if (decideEl) decideEl.textContent = String(activeCollabsCount);

  const missingSlotsTotal = Math.max(0, (fin.totalSlots || 0) - (fin.filledSlots || 0));
  if (bringEl) {
    bringEl.textContent = String(missingSlotsTotal);
    bringEl.classList.toggle("is-done", missingSlotsTotal === 0);
  }

  let estTotal = fin.totalEstimatedConsumables;
  const calc = window.PosadaModules && window.PosadaModules.ExpensesCalculator;
  if (calc && typeof calc.computeBudgetEstimate === "function") {
    const estRes = calc.computeBudgetEstimate({
      collabs: collaborations,
      additionals: additionalsList,
      activeCount: fin.activeCount,
      budgetOverrides,
      expenses: expensesList,
      isNonEdibleFn: isNonEdibleItem,
      estimateCostFn: estimateTotalCostMXNFor13
    });
    estTotal = estRes.estimatedTotal;
  }
  const totalSpend = fin.hasRealExpenses ? fin.totalCommunityReal : estTotal;
  if (expEl) expEl.textContent = `$${totalSpend}`;
  if (summaryPctEl) summaryPctEl.textContent = `${fin.progressPct}%`;
  if (eqEl) eqEl.textContent = `${fin.progressPct}%`;
}

function renderMySummary() {
  const modalContainer = document.getElementById("modalUserSummaryBody");
  if (!modalContainer) return;

  const buildHTML = () => {
    if (!currentUser) {
      // Estado NO AUTENTICADO
      return `
        <div class="my-summary-guest-box">
          <div class="my-summary-guest-visual">
            <div class="guest-avatar-preview">
              ${renderRobotSVG(createBotConfig(198, 0, 0, 0, 0, 0), null, null, true)}
            </div>
          </div>
          <div class="my-summary-guest-info">
            <span class="my-summary-eyebrow">Paso 1: Identifícate en la Posada</span>
            <h3 class="my-summary-title">Verifica tu asistencia y dale estilo a tu personaje</h3>
            <p class="my-summary-desc">
              Todos los robots empiezan apagados en gris. Inicia sesión con tu correo para encender tu robot en azul (visto), confirmar si irás a Chelem y desbloquear tus propuestas.
            </p>
            <div class="my-summary-guest-actions">
              <button type="button" class="btn btn-pusio" onclick="closeModal('modalUserSummary'); openModal('modalAuth')">
                Iniciar sesión / Entrar con mi PIN
              </button>
            </div>
          </div>
        </div>
      `;
    }

    // Estado AUTENTICADO: Resumen personalizado
    const isVIP = currentUser.puedo_dar_coche === 1;
    const currentAtt = currentUser.attendance || "seen";

    let statusBadgeLabel = "Visto";
    let statusBadgeClass = "status-seen";
    if (currentAtt === "confirmed") {
      statusBadgeLabel = "Confirmado";
      statusBadgeClass = "status-confirmed";
    } else if (currentAtt === "declined") {
      statusBadgeLabel = "No voy";
      statusBadgeClass = "status-declined";
    } else if (currentAtt === "pending") {
      statusBadgeLabel = "Pendiente";
      statusBadgeClass = "status-pending";
    }

    // En qué auto viaja (conductor o pasajero)
    const driverCar = carsList.find(c => c.driverEmail.toLowerCase() === currentUser.email.toLowerCase());
    const passengerCar = carsList.find(c => Array.isArray(c.passengers) && c.passengers.some(p => p.email && p.email.toLowerCase() === currentUser.email.toLowerCase()));

    let transportSummary = "Sin auto asignado todavía";
    if (driverCar) {
      const passCount = (driverCar.passengers || []).length;
      transportSummary = `Conductor de ${driverCar.model} (${passCount}/${driverCar.seats} ocupados)`;
    } else if (passengerCar) {
      transportSummary = `Pasajero en auto de ${passengerCar.driver} (${passengerCar.model})`;
    }

    // Contar planes e insumos
    const userPlans = collaborations.filter(c =>
      (c.authorEmail && c.authorEmail.toLowerCase() === currentUser.email.toLowerCase()) ||
      (c.author && c.author.toLowerCase() === currentUser.name.toLowerCase())
    );

    let myCollabItems = [];
    let totalPosadaEstCost = 0;
    let myTotalEstCost = 0;

    collaborations.forEach(c => {
      if ((c.decisionStatus || "confirmed") !== "confirmed") return;
      (c.items || []).forEach(it => {
        const claimers = getItemClaimers(it);
        const itemCost = getEffectiveItemCostMXN("collab", c.id, it);
        totalPosadaEstCost += itemCost;
        const isMine = claimers.some(cl => (cl.email || "").toLowerCase() === currentUser.email.toLowerCase());
        if (isMine) {
          const shareCount = Math.max(1, claimers.length);
          const myShareCost = Math.round(itemCost / shareCount);
          myTotalEstCost += myShareCost;
          const others = claimers
            .filter(cl => (cl.email || "").toLowerCase() !== currentUser.email.toLowerCase())
            .map(cl => cl.name);
          const qtyHint = estimateConsumableFor13(it.name);
          myCollabItems.push({
            itemName: it.name,
            planTitle: c.title,
            category: c.category,
            qtyHint,
            others,
            shareCount,
            myShareCost
          });
        }
      });
    });

    let myAdditionalItems = [];
    (additionalsList || []).forEach(addItem => {
      const claimers = getItemClaimers(addItem);
      const itemCost = getEffectiveItemCostMXN("add", null, addItem);
      totalPosadaEstCost += itemCost;
      const isMine = claimers.some(cl => (cl.email || "").toLowerCase() === currentUser.email.toLowerCase());
      if (isMine) {
        const shareCount = Math.max(1, claimers.length);
        const targetQty = Math.max(1, Number(addItem.targetQty) || 1);
        const divisor = Math.max(shareCount, targetQty);
        const myShareCost = Math.round(itemCost / divisor);
        myTotalEstCost += myShareCost;
        const others = claimers
          .filter(cl => (cl.email || "").toLowerCase() !== currentUser.email.toLowerCase())
          .map(cl => cl.name);
        myAdditionalItems.push({
          name: addItem.name,
          qtyHint: addItem.qtyHint || estimateConsumableFor13(addItem.name) || "",
          others,
          shareCount,
          myShareCost
        });
      }
    });

    const activeAttendeesCount = Math.max(1, (attendeesList || []).filter(u => u.attendance !== "declined").length);
    const fairAvgCost = Math.round(totalPosadaEstCost / activeAttendeesCount);
    let costBalanceLabel = "Equilibrado";
    let costBalanceClass = "cost-balanced";
    if (myTotalEstCost === 0) {
      costBalanceLabel = "Sin gasto asignado aún";
      costBalanceClass = "cost-low";
    } else if (myTotalEstCost < fairAvgCost * 0.75) {
      costBalanceLabel = "Debajo del promedio (puedes sumarte a otro)";
      costBalanceClass = "cost-low";
    } else if (myTotalEstCost > fairAvgCost * 1.25) {
      costBalanceLabel = "Arriba del promedio (comparte un insumo)";
      costBalanceClass = "cost-high";
    }

    const claimedItemsCount = myCollabItems.length + myAdditionalItems.length;
    const totalAttendeesConfirmed = attendeesList.filter(u => u.attendance === "confirmed").length;
    const totalCarsActive = carsList.length;

    const myFin = computePosadaFinanceAndTiers();
    const myMember = (myFin.members || []).find(m => (m.user.email || "").toLowerCase() === currentUser.email.toLowerCase()) || null;
    const isOrg = isOrganizerEmail(currentUser.email);
    const te = window.PosadaModules && window.PosadaModules.TitlesEngine;
    const myBadges = (myMember && Array.isArray(myMember.specialtyBadges)) ? myMember.specialtyBadges : [];
    const myBadgesHtml = myBadges.length > 0
      ? myBadges.map(b => {
          const rSlug = (te && typeof te.getRaritySlug === "function") ? te.getRaritySlug(b.rarity || "base") : "base";
          return `<span class="specialty-badge rarity-${rSlug} is-sp-${escapeHtmlSafe(b.key)}">${escapeHtmlSafe(b.label)}</span>`;
        }).join("")
      : "";
    const eqLabel = myMember ? myMember.tierLabel : statusBadgeLabel;

    const allMyRows = [
      ...myCollabItems.map(x => ({
        title: x.itemName,
        sub: [x.planTitle, x.others.length > 0 ? `Con ${x.others.join(", ")}` : ""].filter(Boolean).join(" · "),
        costText: x.myShareCost > 0 ? `~$${x.myShareCost}` : "Sin costo"
      })),
      ...myAdditionalItems.map(x => ({
        title: x.name,
        sub: ["Básico de casa", x.others.length > 0 ? `Con ${x.others.join(", ")}` : ""].filter(Boolean).join(" · "),
        costText: x.myShareCost > 0 ? `~$${x.myShareCost}` : "Sin costo"
      }))
    ];

    const myItemsListHtml = allMyRows.length > 0
      ? `
        <div class="subm-section">
          <div class="subm-section-head">
            <span>Qué llevas (${allMyRows.length})</span>
            <span class="subm-quiet-note">Trae tu Yeti</span>
          </div>
          <div class="subm-flat-list">
            ${allMyRows.map(r => `
              <div class="subm-flat-row">
                <div class="subm-flat-left">
                  <span class="subm-flat-title">${escapeHtmlSafe(r.title)}</span>
                  ${r.sub ? `<span class="subm-flat-sub">${escapeHtmlSafe(r.sub)}</span>` : ""}
                </div>
                <span class="subm-flat-right ${r.costText === "Sin costo" ? "is-free" : ""}">${escapeHtmlSafe(r.costText)}</span>
              </div>
            `).join("")}
          </div>
        </div>
      `
      : `
        <div class="subm-empty">
          <span>Aún no apartas nada.</span>
          <button type="button" class="subm-inline-link" onclick="closeModal('modalUserSummary'); setActiveMainTab('tab-bring'); setBringFilter('missing');">Ver qué falta &rarr;</button>
        </div>
      `;

    const aura = (myMember && myMember.aura) || getUserAuraColor(currentUser);
    const pct = myMember ? (myMember.balancePct || 0) : 0;
    const intensity = Number((pct / 100).toFixed(2));
    const breakdownHtml = typeof buildScoreBreakdownHtml === "function" ? buildScoreBreakdownHtml(myMember) : "";

    return `
      <div class="subm-clean-shell">
        <div class="subm-aura-hero ${isOrg ? "is-organizer-hero" : ""}" style="--aura-color:${aura.hex}; --aura-text:${aura.textHex || aura.hex}; --aura-rgb:${aura.rgb}; --aura-intensity:${intensity};">
          <div class="subm-header">
            ${buildAuraRingAvatarHtml(currentUser, pct, aura.hex, `onclick="closeModal('modalUserSummary'); selectUserForCustomization(${currentUser.id})" title="Editar personaje"`)}
            <div class="subm-identity">
              <div class="subm-name-row">
                <h3 class="subm-name">${escapeHtmlSafe(currentUser.name)}</h3>
                <span class="subm-pct-pill" style="color:${aura.textHex || aura.hex};">${pct} pts</span>
              </div>
              <div class="subm-badges-row">
                ${myBadgesHtml}
                <span class="subm-status-tag ${myMember && myMember.isBalanced ? "is-balanced" : ""}">${escapeHtmlSafe(eqLabel)}</span>
              </div>
            </div>
          </div>
          ${buildAuraColorPickerHtml(aura.hex, currentUser.email)}
          ${buildCustomTitlePickerHtml(currentUser, myMember, "summary", myFin)}
        </div>

        <div class="subm-facts-grid">
          <div class="subm-fact-cell">
            <span class="subm-fact-label">Transporte</span>
            <strong class="subm-fact-val">${escapeHtmlSafe(transportSummary)}</strong>
          </div>
          <div class="subm-fact-cell">
            <span class="subm-fact-label">Estimado</span>
            <strong class="subm-fact-val">${myTotalEstCost > 0 ? `~$${myTotalEstCost} MXN` : "$0 MXN"}</strong>
          </div>
        </div>

        ${breakdownHtml}

        ${myItemsListHtml}

        <div class="subm-section">
          <div class="subm-section-head"><span>Tu asistencia</span></div>
          <div class="subm-att-segment">
            <button type="button" class="subm-att-opt ${currentAtt === 'confirmed' ? 'active' : ''}" onclick="setAttendanceStatus('confirmed')">Voy</button>
            <button type="button" class="subm-att-opt ${currentAtt === 'seen' ? 'active' : ''}" onclick="setAttendanceStatus('seen')">Visto</button>
            <button type="button" class="subm-att-opt ${currentAtt === 'pending' ? 'active' : ''}" onclick="setAttendanceStatus('pending')">Pendiente</button>
            <button type="button" class="subm-att-opt ${currentAtt === 'declined' ? 'active' : ''}" onclick="setAttendanceStatus('declined')">No voy</button>
          </div>
        </div>

        <div class="subm-footer-actions">
          <button type="button" class="subm-foot-btn is-primary" onclick="closeModal('modalUserSummary'); selectUserForCustomization(${currentUser.id})">Personaje</button>
          <button type="button" class="subm-foot-btn is-muted" onclick="handleSignOut()">Salir</button>
        </div>
      </div>
    `;
  };

  modalContainer.innerHTML = buildHTML();
}

function isOrganizerEmail(email) {
  return (email || "").toLowerCase() === "titorvc08@gmail.com";
}

function escapeHtmlSafe(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderHeaderMiniProfile() {
  const avatarWrap = document.getElementById("navUserAvatar");
  const nameEl = document.getElementById("navUserName");
  const statusEl = document.getElementById("navUserStatus");
  const authPill = document.getElementById("btnOpenAuthModal");
  const progressTrack = document.getElementById("headerMiniProgressTrack");
  const progressFill = document.getElementById("headerMiniProgressFill");
  const editRobotBtn = document.getElementById("btnHeaderEditRobot");

  if (currentUser) {
    const isOrg = isOrganizerEmail(currentUser.email);
    const fin = computePosadaFinanceAndTiers();
    const myMember = (fin.members || []).find(
      m => m && m.user && (m.user.email || "").toLowerCase() === (currentUser.email || "").toLowerCase()
    ) || null;
    const aura = (myMember && myMember.aura) || getUserAuraColor(currentUser);
    const equippedTitleLabel =
      (myMember && myMember.uniqueTitle && myMember.uniqueTitle.label) ||
      (isOrg ? "Organizador Supremo" : "Ver mi resumen");
    const te = window.PosadaModules && window.PosadaModules.TitlesEngine;
    const equippedRaritySlug = (te && typeof te.getRaritySlug === "function")
      ? te.getRaritySlug((myMember && myMember.uniqueTitle && myMember.uniqueTitle.rarity) || (isOrg ? "épico" : "base"))
      : (isOrg ? "epico" : "base");
    const pct = myMember ? Math.max(0, Math.min(100, Number(myMember.balancePct) || 0)) : 0;

    if (avatarWrap) {
      avatarWrap.innerHTML = renderRobotSVG(currentUser.robot);
      avatarWrap.style.setProperty("--story-c1", aura.hex);
      avatarWrap.style.setProperty("--story-c2", aura.hex);
      avatarWrap.style.borderColor = aura.hex;
      avatarWrap.classList.add("has-story-ring", "is-unseen-story");
      avatarWrap.classList.remove("is-seen-story");
    }
    if (nameEl) nameEl.textContent = currentUser.name;
    if (authPill) {
      authPill.classList.toggle("is-organizer-session", isOrg);
      authPill.style.setProperty("--aura-color", aura.hex);
      authPill.style.setProperty("--aura-text", aura.textHex || aura.hex);
      authPill.style.setProperty("--aura-rgb", aura.rgb);
    }
    if (statusEl) {
      if (isOrg) {
        statusEl.innerHTML = `<span class="header-title-badge rarity-${equippedRaritySlug}">${escapeHtmlSafe(equippedTitleLabel)}</span><span class="org-status-sep" aria-hidden="true">&middot;</span><span class="org-summary-link">Mi resumen</span>`;
        statusEl.style.display = "inline-flex";
      } else {
        statusEl.innerHTML = `<span class="header-title-badge rarity-${equippedRaritySlug}">${escapeHtmlSafe(equippedTitleLabel)}</span>`;
        statusEl.style.display = "inline-flex";
      }
    }
    if (progressTrack) progressTrack.classList.remove("hidden");
    if (progressFill) {
      progressFill.style.width = `${pct}%`;
      progressFill.style.backgroundColor = aura.hex;
    }
    if (editRobotBtn) editRobotBtn.classList.remove("hidden");
  } else {
    if (avatarWrap) {
      avatarWrap.innerHTML = renderRobotSVG(createBotConfig(198, 0, 0, 0, 0, 0));
      avatarWrap.classList.remove("has-story-ring", "is-unseen-story", "is-seen-story");
      avatarWrap.style.borderColor = "";
    }
    if (authPill) authPill.classList.remove("is-organizer-session");
    if (nameEl) nameEl.textContent = "Iniciar sesión";
    if (statusEl) {
      statusEl.textContent = "Ver mi resumen";
      statusEl.style.display = "block";
    }
    if (progressTrack) progressTrack.classList.remove("hidden");
    if (progressFill) {
      progressFill.style.width = "0%";
      progressFill.style.backgroundColor = "";
    }
    if (editRobotBtn) editRobotBtn.classList.add("hidden");
  }
}

function updateNavUserBadge() {
  renderHeaderMiniProfile();
}

function renderSessionHeader() {
  renderHeaderMiniProfile();
}

function setAttendanceStatus(status) {
  if (!requireAuth()) return;
  currentUser.attendance = status;
  currentUser.attendanceSetByUser = true;
  saveState();
  renderAll();
  let label = "en pendiente";
  if (status === "confirmed") label = "confirmada";
  else if (status === "declined") label = "cancelada (no voy)";
  else if (status === "seen") label = "como visto";
  showToast(`Asistencia de ${currentUser.name} marcada ${label}`);
}

function setStudioAttendance(status) {
  if (editingTarget !== "user") return;
  if (!requireAuth()) return;
  currentUser.attendance = status;
  currentUser.attendanceSetByUser = true;
  studioIsDirty = true;
  renderRobotStudio();
}

function selectUserForCustomization(personId) {
  const person = attendeesList.find(u => u.id === personId);
  if (!person) return;

  // Si la cuenta tiene clave establecida o el usuario actual no tiene sesión, pedir autenticación
  if (!currentUser || currentUser.email.toLowerCase() !== person.email.toLowerCase()) {
    const errEl = document.getElementById("authErrorMsg");
    if (errEl) errEl.style.display = "none";
    const emailEl = document.getElementById("authInputEmail");
    if (emailEl) emailEl.value = person.email;
    const authNameEl = document.getElementById("authInputName");
    if (authNameEl) authNameEl.value = person.name;
    const pinEl = document.getElementById("authInputPin");
    if (pinEl) pinEl.value = "";
    checkAuthDeduplication();
    openModal("modalAuth");
    showToast(`Inicia sesión con tu PIN para personalizar el perfil y estado de ${person.name}.`);
    return;
  }

  editingTarget = "user";
  // Guardar snapshot original antes de cualquier modificación
  studioOriginalState = {
    target: "user",
    userId: person.id,
    name: person.name,
    attendance: person.attendance || "pending",
    robot: JSON.parse(JSON.stringify(person.robot))
  };
  studioIsDirty = false;

  renderRobotStudio();
  openModal("modalRobotStudio");
  showToast(`Personalizando a ${person.name}. Toca las piezas para editar.`);
}

function openPusioActionMenu() {
  if (!requireAuth()) return;
  openModal("modalPusioActions");
}

function selectPusioForCustomization() {
  if (!requireAuth()) return;
  editingTarget = "pusio";
  if (!pusioRobot) {
    pusioRobot = JSON.parse(JSON.stringify(DEFAULT_PUSIO_ROBOT));
  }
  // Guardar snapshot original de Pus.io
  studioOriginalState = {
    target: "pusio",
    robot: JSON.parse(JSON.stringify(pusioRobot))
  };
  studioIsDirty = false;

  renderRobotStudio();
  openModal("modalRobotStudio");
  showToast("Personalizando el avatar de Pus.io. Toca las piezas para cambiar su estilo.");
}

function renderPusioMascot() {
  const mascotWrap = document.getElementById("pusioMascotWrap");
  if (!mascotWrap) return;
  const cfg = pusioRobot || DEFAULT_PUSIO_ROBOT;
  // Render sin fondo plano para que se fusione con la insignia suave
  mascotWrap.innerHTML = renderRobotSVG(cfg, null, null, true);
}

let pendingPlanProposal = null;
let expandedPlanIds = new Set();
let newlyAddedPlanId = null;

function renderInlineRecentPlan() {
  const slot = document.getElementById("pusioInlineRecentPlan");
  const suggestionsDeck = document.querySelector(".pusio-suggestions-deck");
  if (!slot) return;

  if (!pendingPlanProposal) {
    slot.innerHTML = "";
    if (suggestionsDeck) {
      suggestionsDeck.classList.remove("is-hidden-by-plan");
    }
    return;
  }

  if (suggestionsDeck) {
    suggestionsDeck.classList.add("is-hidden-by-plan");
  }

  const p = pendingPlanProposal;
  const isFood = (p.category || "").toLowerCase().includes("comida") || (p.category || "").toLowerCase().includes("bebida");
  const catLabel = isFood ? "Comida o Bebida" : "Actividad o Dinámica";
  const itemsNoun = isFood ? "Ingredientes e insumos" : "Cosas y tareas necesarias";
  const targetBoard = isFood ? "Comidas" : "Actividades";

  const itemsListHtml = p.items.map((it, idx) => `
    <li class="preview-item-row">
      <span class="preview-item-dot"></span>
      <span class="preview-item-text">${it}</span>
      <button type="button" class="preview-item-del-btn" onclick="removePendingProposalItem(${idx})" title="Quitar este elemento">&times;</button>
    </li>
  `).join("");

  slot.innerHTML = `
    <div class="inline-plan-card plan-enter-anim preview-mode-card">
      <div class="inline-plan-head">
        <div>
          <div style="display:flex; align-items:center; gap:6px; margin-bottom:4px;">
            <span class="inline-plan-badge ${isFood ? 'badge-food' : 'badge-activity'}">${catLabel}</span>
            <span class="preview-tag-pill">&bull; Propuesta lista</span>
          </div>
          <h4 class="inline-plan-title">${p.title}</h4>
        </div>
        <button type="button" class="inline-plan-close-btn" onclick="discardPendingProposal()" title="Descartar esta propuesta">&times;</button>
      </div>

      <div class="preview-items-section">
        <span class="preview-items-title">${itemsNoun} sugeridas:</span>
        <ul class="preview-items-list">
          ${itemsListHtml}
        </ul>
      </div>

      <div class="preview-card-actions">
        <button type="button" class="btn btn-sm btn-confirm-plan" onclick="confirmPendingProposal()">
          <span>Añadir a ${targetBoard}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        </button>
        <button type="button" class="btn btn-sm btn-secondary" onclick="discardPendingProposal()">
          Descartar
        </button>
      </div>
    </div>
  `;
}

function removePendingProposalItem(idx) {
  if (!pendingPlanProposal || !pendingPlanProposal.items) return;
  pendingPlanProposal.items.splice(idx, 1);
  renderInlineRecentPlan();
}

function discardPendingProposal() {
  pendingPlanProposal = null;
  renderInlineRecentPlan();
  showToast("Propuesta descartada");
}

function confirmPendingProposal() {
  if (!pendingPlanProposal) return;
  if (!requireAuth()) return;

  const p = pendingPlanProposal;
  const isFood = (p.category || "").toLowerCase().includes("comida") || (p.category || "").toLowerCase().includes("bebida");

  const newCollab = {
    id: Date.now(),
    title: p.title,
    category: p.category,
    stage: p.stage || "stage2",
    author: currentUser.name,
    authorEmail: currentUser.email,
    items: p.items.map((name, idx) => ({
      id: `t_${Date.now()}_${idx}`,
      name: name,
      claimedBy: null,
      claimedByEmail: null
    }))
  };

  collaborations.unshift(newCollab);
  newlyAddedPlanId = newCollab.id;
  // Expandir por defecto el plan recién añadido para que el creador vea sus elementos
  expandedPlanIds.add(newCollab.id);
  pendingPlanProposal = null;

  saveState();
  renderAll();

  // Animación y scroll suave hacia la tarjeta acomodada en su columna
  setTimeout(() => {
    const el = document.getElementById(`planCard_${newCollab.id}`);
    if (el) {
      el.classList.add("plan-just-landed-anim");
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => {
        el.classList.remove("plan-just-landed-anim");
        newlyAddedPlanId = null;
      }, 2000);
    }
  }, 100);

  showToast(`¡Añadido a ${isFood ? 'Comidas' : 'Actividades'}!`);
}

let attendeeFilter = "all";

function setAttendeeFilter(mode) {
  attendeeFilter = mode || "all";
  renderCrewAvatarBoard();
}

function renderCrewAvatarBoard() {
  // Sincronizar barra de confirmación rápida del usuario activo vs CTA de invitado
  const myActionBox = document.getElementById("attendeeStatusActionBox");
  const guestCta = document.getElementById("guestAttendanceCta");
  const myBadge = document.getElementById("myAttendanceBadge");
  if (guestCta) {
    guestCta.style.display = currentUser ? "none" : "flex";
  }
  if (myActionBox && myBadge) {
    if (currentUser) {
      myActionBox.style.display = "block";
      const att = currentUser.attendance || "seen";
      myBadge.className = `attendance-badge status-${att}`;
      if (att === "confirmed") myBadge.textContent = "Confirmado";
      else if (att === "declined") myBadge.textContent = "No voy";
      else if (att === "seen") myBadge.textContent = "Visto";
      else myBadge.textContent = "Pendiente";

      const btnConf = myActionBox.querySelector(".btn-attend-confirmed");
      const btnSeen = myActionBox.querySelector(".btn-attend-seen");
      const btnPend = myActionBox.querySelector(".btn-attend-pending");
      const btnDecl = myActionBox.querySelector(".btn-attend-declined");
      if (btnConf) btnConf.classList.toggle("active", att === "confirmed");
      if (btnSeen) btnSeen.classList.toggle("active", att === "seen");
      if (btnPend) btnPend.classList.toggle("active", att === "pending");
      if (btnDecl) btnDecl.classList.toggle("active", att === "declined");
    } else {
      myActionBox.style.display = "none";
    }
  }

  const filterWrap = document.getElementById("attendeeFilterPills");
  if (filterWrap) {
    const confCount = (attendeesList || []).filter(u => u.attendance === "confirmed").length;
    const pendCount = (attendeesList || []).filter(u => u.attendance !== "confirmed" && u.attendance !== "declined").length;
    filterWrap.querySelectorAll(".mini-filter-pill").forEach(btn => {
      const f = btn.getAttribute("data-att-filter");
      btn.classList.toggle("active", f === attendeeFilter);
      if (f === "all") btn.textContent = `Todos (${(attendeesList || []).length})`;
      if (f === "confirmed") btn.textContent = `Confirmados (${confCount})`;
      if (f === "pending") btn.textContent = `Por confirmar (${pendCount})`;
    });
  }

  // 1. Gente & Progreso Unificado (Zona de Equilibrio + Títulos Desbloqueables Únicos)
  const fin = computePosadaFinanceAndTiers();

  const pctEl = document.getElementById("equityGlobalPct");
  const metaEl = document.getElementById("equityGlobalMeta");
  const fillEl = document.getElementById("equityGlobalFill");
  if (pctEl) pctEl.textContent = `${fin.progressPct}%`;
  if (metaEl) metaEl.textContent = `${fin.filledSlots}/${fin.totalSlots} listos · Meta justa: ${fin.fairItemsTarget} c/u`;
  if (fillEl) fillEl.style.width = `${fin.progressPct}%`;

  const kpiStrip = document.getElementById("equityKpiStrip");
  if (kpiStrip) {
    const confirmedCount = (attendeesList || []).filter(u => u.attendance === "confirmed").length;
    const totalSeats = (carsList || []).reduce((acc, c) => acc + (Number(c.seats) || 0) + 1, 0);
    const missingSlots = Math.max(0, fin.totalSlots - fin.filledSlots);
    const shareLabel = fin.hasRealExpenses ? "Cuota justa" : "Cuota est.";
    kpiStrip.innerHTML = `
      <button type="button" class="eq-kpi-chip is-action" onclick="setAttendeeFilter('confirmed')">
        <span>Confirmados</span><strong>${confirmedCount}/${(attendeesList || []).length || 13}</strong>
      </button>
      <button type="button" class="eq-kpi-chip is-action" onclick="jumpToSection('caravanSection')">
        <span>Asientos auto</span><strong>${totalSeats}/13 &rarr;</strong>
      </button>
      <button type="button" class="eq-kpi-chip is-action" onclick="jumpToSection('expensesSection')">
        <span>${shareLabel}</span><strong>$${fin.referenceShare} MXN &rarr;</strong>
      </button>
      <button type="button" class="eq-kpi-chip is-action ${missingSlots > 0 ? "is-alert" : "is-done"}" onclick="setActiveMainTab('tab-bring'); setBringFilter('missing');">
        <span>${missingSlots > 0 ? "Sin responsable" : "Todo cubierto"}</span>
        <strong>${missingSlots > 0 ? `${missingSlots} &rarr;` : "100%"}</strong>
      </button>
    `;
  }

  const avatarsGrid = document.getElementById("crewAvatarBoard") || document.getElementById("summaryAvatarsGrid");
  if (!avatarsGrid) return;

  avatarsGrid.innerHTML = "";
  const memberByEmail = {};
  (fin.members || []).forEach(m => {
    memberByEmail[(m.user.email || "").toLowerCase()] = m;
  });

  const tierOrder = { balanced: 0, progress: 1, confirmed_open: 2, pending: 3, declined: 4 };
  const filteredAttendees = (attendeesList || []).filter(person => {
    if (attendeeFilter === "confirmed") return person.attendance === "confirmed";
    if (attendeeFilter === "pending") return person.attendance !== "confirmed" && person.attendance !== "declined";
    return true;
  }).sort((a, b) => {
    const ma = memberByEmail[(a.email || "").toLowerCase()];
    const mb = memberByEmail[(b.email || "").toLowerCase()];
    if (Boolean(ma && ma.isOrganizer) !== Boolean(mb && mb.isOrganizer)) {
      return (ma && ma.isOrganizer) ? -1 : 1;
    }
    const oa = ma ? (tierOrder[ma.tierKey] ?? 3) : 3;
    const ob = mb ? (tierOrder[mb.tierKey] ?? 3) : 3;
    if (oa !== ob) return oa - ob;
    const sa = ma ? (ma.balancePct || 0) : 0;
    const sb = mb ? (mb.balancePct || 0) : 0;
    if (sb !== sa) return sb - sa;
    return (a.name || "").localeCompare(b.name || "");
  });

  if (filteredAttendees.length === 0) {
    avatarsGrid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:18px 10px; font-size:0.78rem; color:var(--ink-secondary); border:1px dashed var(--border-hover); border-radius:12px;">Nadie en este filtro todavía. <button type="button" class="btn btn-secondary btn-sm" style="margin-left:6px; padding:3px 10px; font-size:0.72rem;" onclick="setAttendeeFilter('all')">Ver todos</button></div>`;
    return;
  }

  const te = window.PosadaModules && window.PosadaModules.TitlesEngine;

  filteredAttendees.forEach(person => {
    const em = (person.email || "").toLowerCase();
    const m = memberByEmail[em] || {
      tierKey: "pending",
      tierLabel: "Por confirmar",
      itemsCount: 0,
      aportesCount: 0,
      balancePct: 0,
      effectiveUnits: 0,
      specialtyBadges: [],
      uniqueTitle: null,
      isDriver: false,
      isOrganizer: false,
      isBalanced: false
    };
    const isMe = currentUser && currentUser.email.toLowerCase() === em;
    const isOrg = Boolean(m.isOrganizer);
    const isBalanced = Boolean(m.isBalanced);
    const isDeclined = m.tierKey === "declined";
    const aura = m.aura || getUserAuraColor(person);
    const barPct = isDeclined ? 0 : Math.min(100, m.balancePct || 0);
    const intensity = isDeclined ? 0 : Number((barPct / 100).toFixed(2));
    const barBg = `linear-gradient(90deg, rgba(${aura.rgb}, 0.55) 0%, ${aura.hex} 100%)`;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `epic-member-card crew-avatar-card has-dynamic-aura is-${m.tierKey} ${isOrg ? "is-organizer" : ""} ${isMe ? "is-me" : ""} ${isDeclined ? "is-declined" : ""}`;
    btn.style.setProperty("--aura-color", aura.hex);
    btn.style.setProperty("--aura-text", aura.textHex || aura.hex);
    btn.style.setProperty("--aura-rgb", aura.rgb);
    btn.style.setProperty("--aura-intensity", String(intensity));
    btn.title = `${person.name} • ${m.tierLabel} (${barPct} pts). Clic para ver puntaje, perfil o elegir tu título.`;
    btn.onclick = () => openMemberSummaryModal(person.email || person.id);

    const svgIcon = renderRobotSVG(person.robot, null, null, true);
    const badges = Array.isArray(m.specialtyBadges) ? m.specialtyBadges : [];
    const titleLabel = (m.uniqueTitle && m.uniqueTitle.label) || (badges[0] && badges[0].label) || "";
    const titleHint = (m.uniqueTitle && m.uniqueTitle.hint) || "";
    const titleRaritySlug = (te && typeof te.getRaritySlug === "function")
      ? te.getRaritySlug((m.uniqueTitle && m.uniqueTitle.rarity) || "base")
      : "base";
    const specialtyHtml = titleLabel
      ? `<div class="epic-role-badges-row"><span class="specialty-badge crew-title-pill rarity-${titleRaritySlug} is-sp-${escapeHtmlSafe((m.uniqueTitle && m.uniqueTitle.key) || "voice")}" title="${escapeHtmlSafe(titleHint)}">${escapeHtmlSafe(titleLabel)}</span></div>`
      : "";

    const progressText = isDeclined ? "—" : `${m.balancePct} pts`;

    const tierTagHtml = `<span class="epic-card-tier-tag is-neutral-status">${escapeHtmlSafe(m.tierLabel)}</span>`;

    btn.innerHTML = `
      <div class="epic-card-top">
        <div class="epic-avatar-wrap crew-avatar-ring">${svgIcon}</div>
        <div class="epic-card-id">
          <span class="epic-card-name">${escapeHtmlSafe(person.name)}${isMe ? " (Tú)" : ""}</span>
          ${tierTagHtml}
        </div>
      </div>
      ${specialtyHtml}
      <div class="epic-card-metrics">
        <span>${(m.aportesCount ?? m.itemsCount ?? 0)} aporte${(m.aportesCount ?? m.itemsCount ?? 0) === 1 ? "" : "s"}</span>
        <strong>${progressText}</strong>
      </div>
      <div class="epic-card-bar">
        <div class="epic-card-bar-fill" style="width:${barPct}%; background:${barBg};"></div>
      </div>
    `;
    avatarsGrid.appendChild(btn);
  });
}

function renderCarsSection() {
  // 2. Coches y medidor de capacidad por lugares disponibles vs ocupados
  const capacityStats = document.getElementById("transportCapacityStats");
  const capacityFill = document.getElementById("transportCapacityFill");

  let totalCarCapacity = 0;
  let totalCarTaken = 0;

  carsList.forEach(c => {
    const s = Number(c.seats) || 3;
    const p = Array.isArray(c.passengers) ? c.passengers.length : 0;
    totalCarCapacity += (s + 1); // conductor + pasajeros
    totalCarTaken += (p + 1);
  });
  const totalFreeSeats = Math.max(0, totalCarCapacity - totalCarTaken);

  if (capacityStats) {
    capacityStats.textContent = `${totalFreeSeats} ${totalFreeSeats === 1 ? "asiento disponible" : "asientos disponibles"}`;
  }
  if (capacityFill) {
    const pct = totalCarCapacity > 0 ? Math.min(100, Math.round((totalCarTaken / totalCarCapacity) * 100)) : 0;
    capacityFill.style.width = `${pct}%`;
  }

  const carsGrid = document.getElementById("summaryCarsGrid");
  if (!carsGrid) return;

  carsGrid.innerHTML = "";
  const maxCars = Math.max(4, (carsList || []).length);
  for (let i = 0; i < maxCars; i++) {
    const car = carsList[i] || null;
    const isMine = car && currentUser && car.driverEmail.toLowerCase() === currentUser.email.toLowerCase();

    if (car) {
      const totalSeats = Math.max(1, Number(car.seats) || 3);
      const passengers = Array.isArray(car.passengers) ? car.passengers : [];
      const takenPassengerSeats = passengers.length;
      const freePassengerSeats = Math.max(0, totalSeats - takenPassengerSeats);

      const totalCapacity = totalSeats + 1;
      const totalPeople = takenPassengerSeats + 1;
      const passOccPct = Math.min(100, Math.round((takenPassengerSeats / totalSeats) * 100));

      let occClass = "car-occ-0";
      let occLabel = `${freePassengerSeats} lugares libres`;
      const isCarFull = freePassengerSeats === 0 || passOccPct >= 100;

      if (isCarFull) {
        occClass = "car-occ-full";
        occLabel = "Sin lugares libres";
      } else if (passOccPct >= 75) {
        occClass = "car-occ-high";
        occLabel = `${freePassengerSeats} libre${freePassengerSeats > 1 ? 's' : ''} · Casi lleno`;
      } else if (passOccPct >= 45) {
        occClass = "car-occ-mid";
        occLabel = `${freePassengerSeats} libre${freePassengerSeats > 1 ? 's' : ''} · Buena vibra`;
      } else if (passOccPct > 0) {
        occClass = "car-occ-low";
        occLabel = `${freePassengerSeats} libre${freePassengerSeats > 1 ? 's' : ''} · Arrancando`;
      }

      const slot = document.createElement("div");
      const safeCarId = String(car.id).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
      const isCarExpanded = expandedCarIds.has(String(car.id));
      const myEmailLow = (currentUser && currentUser.email || "").toLowerCase();
      const amIPassengerHere = Boolean(myEmailLow && passengers.some(p => (p.email || "").toLowerCase() === myEmailLow));
      const amIInAnyOtherCar = Boolean(myEmailLow && !amIPassengerHere && (carsList || []).some(other =>
        String(other.id) !== String(car.id) && Array.isArray(other.passengers) && other.passengers.some(p => (p.email || "").toLowerCase() === myEmailLow)
      ));

      slot.className = `car-slot filled ${occClass} ${isMine ? 'is-mine' : ''} ${isCarExpanded ? 'is-expanded' : ''}`;

      let dotsHtml = `<span class="seat-dot driver-dot" title="Conductor: ${escapeHtmlSafe(car.driver)}"></span>`;
      for (let s = 0; s < totalSeats; s++) {
        if (s < takenPassengerSeats) {
          const pName = passengers[s] ? passengers[s].name : "Pasajero";
          dotsHtml += `<span class="seat-dot dot-taken" title="Ocupado por ${escapeHtmlSafe(pName)}"></span>`;
        } else {
          dotsHtml += `<span class="seat-dot dot-free" title="Asiento libre para pasajero"></span>`;
        }
      }

      const ridersHtml = [
        `<div class="car-inline-rider is-driver"><strong>${escapeHtmlSafe(car.driver)}</strong><span class="car-inline-role">Piloto</span></div>`,
        ...(passengers.length > 0
          ? passengers.map(p => {
              const isMe = Boolean(myEmailLow && (p.email || "").toLowerCase() === myEmailLow);
              return `<div class="car-inline-rider ${isMe ? "is-me" : ""}"><span>${escapeHtmlSafe(p.name || p.email)}</span>${isMe ? `<span class="car-inline-role is-me">Tú</span>` : `<span class="car-inline-role">Pasajero</span>`}</div>`;
            })
          : [`<div class="car-inline-empty">Aún no hay pasajeros anotados.</div>`])
      ].join("");

      const inlineActionsHtml = [
        (!isMine && amIPassengerHere)
          ? `<button type="button" class="btn btn-secondary btn-sm" onclick="event.stopPropagation(); leaveCar('${safeCarId}')">Bajarme de este auto</button>`
          : "",
        (!isMine && !amIPassengerHere && !isCarFull)
          ? `<button type="button" class="btn btn-pusio btn-sm" onclick="event.stopPropagation(); joinCarAsPassenger('${safeCarId}')">${amIInAnyOtherCar ? "Cambiarme a este auto" : "Subirme a este auto"}</button>`
          : "",
        (isMine || (typeof isAdminUser === "function" && isAdminUser()))
          ? `<button type="button" class="btn btn-secondary btn-sm" onclick="event.stopPropagation(); openEditCarModal('${safeCarId}')">Editar auto</button>`
          : "",
        `<button type="button" class="subm-inline-link" onclick="event.stopPropagation(); openCarDetailModal('${safeCarId}')">Más opciones</button>`
      ].filter(Boolean).join("");

      slot.title = `Auto de ${car.driver}: ${occLabel} (${totalPeople}/${totalCapacity} a bordo). Clic para desplegar detalles.`;
      slot.onclick = (e) => {
        if (e.target.closest("button, a, select, input, .car-inline-drawer")) return;
        toggleCarCardExpand(car.id);
      };

      const canRetireCar = typeof canDeleteEntity === "function" ? canDeleteEntity("car", car) : isMine;
      slot.innerHTML = `
        ${canRetireCar ? `<button type="button" class="car-retire-quick-btn" title="${isMine ? 'Quitar mi auto' : 'Quitar auto (Admin)'}" onclick="event.stopPropagation(); retireCar('${safeCarId}')">&times;</button>` : ''}
        <div class="car-card-top-row">
          <svg class="car-silhouette-svg" viewBox="0 0 44 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 17h36v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5z"/>
            <path d="M8 17l4-9h20l4 9"/>
            <circle cx="12" cy="22" r="2.5" fill="currentColor"/>
            <circle cx="32" cy="22" r="2.5" fill="currentColor"/>
          </svg>
          <span class="car-zone-tag">${escapeHtmlSafe(car.zone || 'Mérida')}</span>
        </div>
        <span class="car-slot-title">${escapeHtmlSafe(car.driver)}</span>
        <div class="car-occ-bar">
          <div class="car-occ-fill" style="width:${passOccPct}%;"></div>
        </div>
        <div class="car-seats-dots">
          ${dotsHtml}
        </div>
        <span class="car-slot-desc">${escapeHtmlSafe(car.model)}</span>
        ${isCarFull ? `<span class="car-full-badge">¡Caravana completa!</span>` : ''}
        <div class="car-card-footer-row">
          <span class="car-status-pill">${escapeHtmlSafe(occLabel)}</span>
          <button type="button" class="car-expand-toggle" onclick="event.stopPropagation(); toggleCarCardExpand('${safeCarId}')" aria-expanded="${isCarExpanded}">${isCarExpanded ? "Ocultar &#9652;" : "Ver menú &#9662;"}</button>
        </div>
        ${isCarExpanded ? `
          <div class="car-inline-drawer" onclick="event.stopPropagation()">
            <div class="car-inline-meta">
              <span><strong>Salida:</strong> ${escapeHtmlSafe(car.time || "Horario por acordar")}</span>
              <span><strong>Zona:</strong> ${escapeHtmlSafe(car.zone || "Mérida")}</span>
            </div>
            <div class="car-inline-riders-head">Quiénes van (${totalPeople}/${totalCapacity})</div>
            <div class="car-inline-riders">${ridersHtml}</div>
            <div class="car-inline-actions">${inlineActionsHtml}</div>
          </div>
        ` : ""}
      `;
      carsGrid.appendChild(slot);
    } else {
      const slot = document.createElement("div");
      slot.className = "car-slot empty";
      slot.title = `Cupo libre ${i + 1}. Clic para registrar tu coche y ser Conductor VIP.`;
      slot.onclick = () => {
        if (!requireAuth()) return;
        openModal("modalCar");
      };
      slot.innerHTML = `
        <svg class="car-silhouette-svg" viewBox="0 0 44 28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3 3" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 17h36v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5z"/>
          <path d="M8 17l4-9h20l4 9"/>
          <circle cx="12" cy="22" r="2"/>
          <circle cx="32" cy="22" r="2"/>
        </svg>
        <span class="car-slot-title">Auto ${i + 1} libre</span>
        <span class="car-slot-desc">Llevaré mi coche</span>
        <span class="car-action-hint">+ Activar VIP</span>
      `;
      carsGrid.appendChild(slot);
    }
  }
}

let expandedCarIds = new Set();

function toggleCarCardExpand(carId) {
  const key = String(carId);
  if (expandedCarIds.has(key)) {
    expandedCarIds.delete(key);
  } else {
    expandedCarIds.add(key);
  }
  renderCarsSection();
}
window.toggleCarCardExpand = toggleCarCardExpand;

function renderSummaryPanel() {
  renderCrewAvatarBoard();
  renderCarsSection();
}

// ==========================================================================
// ESTUDIO MODERNO DE PERSONAJE (BOTTTS + RUEDA DE HUES UNIFICADA)
// ==========================================================================
function getEditingRobot() {
  if (editingTarget === "pusio") {
    if (!pusioRobot) pusioRobot = JSON.parse(JSON.stringify(DEFAULT_PUSIO_ROBOT));
    return ensureRobotParts(pusioRobot);
  }
  if (currentUser) return ensureRobotParts(currentUser.robot);
  return ensureRobotParts(attendeesList[1].robot);
}

function getOtherAttendeesUsedHexes(ownerEmail = "") {
  const myEmailLow = String(ownerEmail || (currentUser && currentUser.email) || "").trim().toLowerCase();
  const resolvedMap = typeof resolveUniqueMemberAuraColors === "function"
    ? resolveUniqueMemberAuraColors(attendeesList)
    : {};
  const used = [];
  (attendeesList || []).forEach((u, idx) => {
    if (!u) return;
    const em = (u.email || "").trim().toLowerCase();
    if (em && myEmailLow && em === myEmailLow) return;
    const key = em || `__idx_${u.id ?? idx}`;
    const hex = resolvedMap[key];
    if (hex) used.push(hex);
  });
  if (typeof isOrganizerEmail === "function" && !isOrganizerEmail(myEmailLow)) {
    if (typeof ORGANIZER_DEFAULT_AURA_HEX === "string" && !used.includes(ORGANIZER_DEFAULT_AURA_HEX)) {
      used.push(ORGANIZER_DEFAULT_AURA_HEX);
    }
  }
  return used;
}

function initQuickSwatches() {
  const row = document.getElementById("quickSwatchesRow");
  if (!row) return;
  row.innerHTML = "";

  const myEmail = (editingTarget !== "pusio" && currentUser && currentUser.email) ? currentUser.email : "";
  const takenHexes = (editingTarget !== "pusio" && myEmail) ? getOtherAttendeesUsedHexes(myEmail) : [];

  QUICK_HSL_SWATCHES.forEach(sw => {
    const swHex = hslToHex(sw);
    if (takenHexes.length > 0 && typeof isColorTooCloseToUsed === "function" && isColorTooCloseToUsed(swHex, takenHexes)) {
      return; // Ocultar colores ya ocupados por otros integrantes
    }
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mini-swatch";
    btn.style.backgroundColor = hslStr(sw);
    btn.title = swHex;
    btn.onclick = () => {
      if (editingTarget !== "pusio" && !requireAuth()) return;
      const r = getEditingRobot();
      r[activePart][activeColorChannel] = { h: sw.h, s: sw.s, l: sw.l };
      if (activePart === "texture") {
        r.face.sec = { h: sw.h, s: sw.s, l: sw.l };
      }
      studioIsDirty = true;
      renderRobotStudio();
      triggerReactiveButton("#studioCanvasWrap", "pulse");
    };
    row.appendChild(btn);
  });
}

function hslToHex(hslObj) {
  const c = hslObj || { h: 200, s: 80, l: 50 };
  const h = (((Number(c.h) || 0) % 360) + 360) % 360;
  const s = Math.max(0, Math.min(100, Number(c.s) || 0)) / 100;
  const l = Math.max(0, Math.min(100, Number(c.l) || 0)) / 100;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
}

function hexToHsl(rawHex) {
  const m = String(rawHex || "").trim().match(/^#?([0-9a-fA-F]{6})$/);
  if (!m) return null;
  const r = parseInt(m[1].slice(0, 2), 16) / 255;
  const g = parseInt(m[1].slice(2, 4), 16) / 255;
  const b = parseInt(m[1].slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d) + (g < b ? 6 : 0);
    else if (max === g) h = ((b - r) / d) + 2;
    else h = ((r - g) / d) + 4;
    h *= 60;
  }
  return {
    h: Math.round(h) % 360,
    s: Math.round(s * 100),
    l: Math.max(12, Math.min(92, Math.round(l * 100)))
  };
}

function selectStudioPart(part) {
  if (!PART_LABELS[part]) return;
  activePart = part;
  document.querySelectorAll("#anatomyTabs .anatomy-pill").forEach(b => {
    b.classList.toggle("active", b.dataset.part === part);
  });
  renderRobotStudio();
}

function renderShapesGrid(r) {
  const shapesGrid = document.getElementById("shapesGrid");
  const countBadge = document.getElementById("studioPartCountBadge");
  const keys = CATALOG_KEYS[activePart] || [];
  if (countBadge) {
    countBadge.textContent = `${keys.length} diseños`;
  }
  if (!shapesGrid || !r) return;
  shapesGrid.innerHTML = "";

  keys.forEach(shapeKey => {
    const isSel = r[activePart] && r[activePart].shape === shapeKey;
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = `shape-tile ${isSel ? "selected" : ""}`;
    tile.title = shapeKey === "none" ? "Sin pieza" : shapeKey;

    if (shapeKey === "none") {
      tile.innerHTML = `<span class="shape-none-label">Sin pieza</span>`;
    } else {
      tile.innerHTML = renderRobotSVG(r, activePart, shapeKey);
    }

    tile.onclick = () => {
      if (editingTarget !== "pusio" && !requireAuth()) return;
      r[activePart].shape = shapeKey;
      triggerCanvasPop();
      studioIsDirty = true;
      renderRobotStudio();
      triggerReactiveButton("#studioCanvasWrap", "pulse");
    };
    shapesGrid.appendChild(tile);
  });
}

function updateColorUI(r) {
  if (!r) return;
  const meta = PART_LABELS[activePart] || PART_LABELS.face;
  const titleEl = document.getElementById("activePartTitle");
  const lblPri = document.getElementById("lblChannelPri");
  const lblSec = document.getElementById("lblChannelSec");
  const dotPri = document.getElementById("dotChannelPri");
  const dotSec = document.getElementById("dotChannelSec");
  const btnPri = document.getElementById("btnChannelPri");
  const btnSec = document.getElementById("btnChannelSec");

  if (titleEl) titleEl.textContent = meta.title;
  if (lblPri) lblPri.textContent = meta.pri;
  if (lblSec) lblSec.textContent = meta.sec;
  if (dotPri && r[activePart]) dotPri.style.backgroundColor = hslStr(r[activePart].pri);
  if (dotSec && r[activePart]) dotSec.style.backgroundColor = hslStr(r[activePart].sec);
  if (btnPri) btnPri.classList.toggle("active", activeColorChannel === "pri");
  if (btnSec) btnSec.classList.toggle("active", activeColorChannel === "sec");

  const activeHsl = (r[activePart] && r[activePart][activeColorChannel]) || { h: 198, s: 85, l: 55 };
  syncWheelAndSliders(activeHsl);
}

function renderRobotStudio() {
  const r = getEditingRobot();
  const canvasWrap = document.getElementById("studioCanvasWrap");
  const nameInput = document.getElementById("studioNameInput");
  const hintEl = document.getElementById("studioAuthHint");

  if (canvasWrap) canvasWrap.innerHTML = renderRobotSVG(r);
  if (nameInput && document.activeElement !== nameInput) {
    if (editingTarget === "pusio") {
      nameInput.value = "Pus.io (Asistente Oficial)";
      nameInput.disabled = true;
      nameInput.placeholder = "Pus.io";
    } else {
      nameInput.value = currentUser ? currentUser.name : "";
      nameInput.disabled = !currentUser;
      nameInput.placeholder = currentUser ? "Tu nombre..." : "Inicia sesión para editar";
    }
  }
  if (hintEl) {
    if (editingTarget === "pusio") {
      hintEl.textContent = "Personalizando el avatar oficial de Pus.io. Se actualizará en la tarjeta de actividades.";
    } else {
      hintEl.textContent = currentUser
        ? `Editando el robot de ${currentUser.name} (${currentUser.email})`
        : "Vista previa libre. Inicia sesión arriba para guardar en tu perfil.";
    }
  }

  // Sincronizar sección de estado de asistencia en el estudio
  const studioAttendSec = document.getElementById("studioAttendanceSection");
  if (studioAttendSec) {
    if (editingTarget === "pusio") {
      studioAttendSec.style.display = "none";
    } else {
      studioAttendSec.style.display = "block";
      const curAtt = (currentUser && currentUser.attendance) ? currentUser.attendance : "pending";
      document.querySelectorAll(".studio-status-pill").forEach(pill => {
        pill.classList.toggle("active", pill.dataset.status === curAtt);
      });
    }
  }

  document.querySelectorAll("#anatomyTabs .anatomy-pill").forEach(b => {
    b.classList.toggle("active", b.dataset.part === activePart);
  });

  renderShapesGrid(r);
  initQuickSwatches();
  updateColorUI(r);
}

function syncWheelAndSliders(hslObj) {
  const centerSwatch = document.getElementById("activeColorCenterSwatch");
  const thumb = document.getElementById("hueThumb");
  const wheel = document.getElementById("interactiveHueWheel");
  const sSat = document.getElementById("sliderSat");
  const sLight = document.getElementById("sliderLight");
  const nativeColorEl = document.getElementById("studioNativeColorInput");
  const hexInputEl = document.getElementById("studioHexInput");

  if (centerSwatch) centerSwatch.style.backgroundColor = hslStr(hslObj);

  if (thumb) {
    const wheelWidth = (wheel && wheel.clientWidth) ? wheel.clientWidth : 136;
    const center = wheelWidth / 2;
    const radius = Math.max(40, wheelWidth / 2 - 14);
    const rad = ((hslObj.h - 90) * Math.PI) / 180;
    const x = center + radius * Math.cos(rad);
    const y = center + radius * Math.sin(rad);
    thumb.style.left = `${x}px`;
    thumb.style.top = `${y}px`;
    thumb.style.backgroundColor = `hsl(${hslObj.h}, 90%, 55%)`;
  }

  const valSatEl = document.getElementById("valSat");
  const valLightEl = document.getElementById("valLight");
  if (valSatEl) valSatEl.textContent = `${Math.round(hslObj.s)}%`;
  if (valLightEl) valLightEl.textContent = `${Math.round(hslObj.l)}%`;

  if (sSat) {
    sSat.value = hslObj.s;
    sSat.style.background = `linear-gradient(90deg, hsl(${hslObj.h}, 0%, ${hslObj.l}%), hsl(${hslObj.h}, 100%, ${hslObj.l}%))`;
  }
  if (sLight) {
    sLight.value = hslObj.l;
    sLight.style.background = `linear-gradient(90deg, hsl(${hslObj.h}, ${hslObj.s}%, 12%), hsl(${hslObj.h}, ${hslObj.s}%, 50%), hsl(${hslObj.h}, ${hslObj.s}%, 92%))`;
  }

  const hexVal = hslToHex(hslObj);
  if (nativeColorEl) {
    nativeColorEl.classList.add("hex-wheel-swatch");
    nativeColorEl.value = hexVal;
    nativeColorEl.style.setProperty("--picked-hex", hexVal);
  }
  if (hexInputEl && document.activeElement !== hexInputEl) {
    hexInputEl.value = hexVal;
  }
}

function setupModernHueWheel() {
  const wheel = document.getElementById("interactiveHueWheel");
  if (!wheel) return;

  let dragging = false;

  function applyStudioHex(rawHex, keepInputFocused = false) {
    if (editingTarget !== "pusio" && !requireAuth()) return false;
    const hsl = hexToHsl(rawHex);
    if (!hsl) return false;
    const r = getEditingRobot();
    r[activePart][activeColorChannel] = hsl;
    if (activePart === "texture") {
      r.face.sec = { ...hsl };
    }
    studioIsDirty = true;
    renderRobotStudio();
    triggerReactiveButton("#studioNativeColorInput", "pulse");
    if (keepInputFocused) {
      const hexInputEl = document.getElementById("studioHexInput");
      if (hexInputEl) hexInputEl.value = String(rawHex).toUpperCase().startsWith("#") ? String(rawHex).toUpperCase() : `#${String(rawHex).toUpperCase()}`;
    }
    return true;
  }

  function updateHueFromPointer(e) {
    if (editingTarget !== "pusio" && !requireAuth()) return;
    const rect = wheel.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    let angle = Math.atan2(clientY - cy, clientX - cx) * (180 / Math.PI) + 90;
    if (angle < 0) angle += 360;

    const r = getEditingRobot();
    r[activePart][activeColorChannel].h = Math.round(angle) % 360;
    if (activePart === "texture") {
      r.face.sec.h = r.texture.pri.h;
    }
    studioIsDirty = true;
    renderRobotStudio();
  }

  wheel.addEventListener("mousedown", (e) => { dragging = true; updateHueFromPointer(e); });
  window.addEventListener("mousemove", (e) => { if (dragging) updateHueFromPointer(e); });
  window.addEventListener("mouseup", () => { dragging = false; });

  wheel.addEventListener("touchstart", (e) => { e.preventDefault(); updateHueFromPointer(e); }, { passive: false });
  wheel.addEventListener("touchmove", (e) => { e.preventDefault(); updateHueFromPointer(e); }, { passive: false });

  // Botones de cambio entre Color Principal y Color Secundario
  document.getElementById("btnChannelPri").onclick = () => {
    activeColorChannel = "pri";
    renderRobotStudio();
  };
  document.getElementById("btnChannelSec").onclick = () => {
    activeColorChannel = "sec";
    renderRobotStudio();
  };

  // Sliders de Saturación y Brillo
  document.getElementById("sliderSat").addEventListener("input", (e) => {
    if (editingTarget !== "pusio" && !requireAuth()) return;
    const r = getEditingRobot();
    r[activePart][activeColorChannel].s = Number(e.target.value);
    if (activePart === "texture") r.face.sec.s = r.texture.pri.s;
    studioIsDirty = true;
    renderRobotStudio();
  });

  document.getElementById("sliderLight").addEventListener("input", (e) => {
    if (editingTarget !== "pusio" && !requireAuth()) return;
    const r = getEditingRobot();
    r[activePart][activeColorChannel].l = Number(e.target.value);
    if (activePart === "texture") r.face.sec.l = r.texture.pri.l;
    studioIsDirty = true;
    renderRobotStudio();
  });

  // Selector circular nativo + input HEX bidireccional
  const nativeColorEl = document.getElementById("studioNativeColorInput");
  if (nativeColorEl && !nativeColorEl.dataset.wired) {
    nativeColorEl.dataset.wired = "1";
    nativeColorEl.addEventListener("input", (e) => applyStudioHex(e.target.value, false));
    nativeColorEl.addEventListener("change", (e) => applyStudioHex(e.target.value, false));
  }

  const hexInputEl = document.getElementById("studioHexInput");
  if (hexInputEl && !hexInputEl.dataset.wired) {
    hexInputEl.dataset.wired = "1";
    hexInputEl.addEventListener("input", (e) => {
      const clean = String(e.target.value || "").trim();
      if (/^#?[0-9a-fA-F]{6}$/.test(clean)) {
        applyStudioHex(clean, true);
      }
    });
    hexInputEl.addEventListener("change", (e) => {
      const ok = applyStudioHex(e.target.value, false);
      if (!ok) {
        const r = getEditingRobot();
        const cur = (r && r[activePart] && r[activePart][activeColorChannel]) || { h: 198, s: 85, l: 55 };
        hexInputEl.value = hslToHex(cur);
      }
    });
  }
}

function triggerCanvasPop() {
  const wrap = document.getElementById("studioCanvasWrap");
  if (!wrap) return;
  wrap.classList.remove("pop");
  void wrap.offsetWidth;
  wrap.classList.add("pop");
  setTimeout(() => wrap.classList.remove("pop"), 240);
}

// ==========================================================================
// PLANES Y PROPUESTAS, CRECIMIENTO CON IA (PUS.IO) Y COLABORACIONES
// Catálogo curado de sugerencias vivas de Pus.io
const PUSIO_CANDIDATE_IDEAS = [
  {
    title: "Ceviche frente al mar",
    shortLabel: "Ceviche playero",
    category: "Comida",
    dot: "dot-teal",
    keywords: ["ceviche", "marisco", "pescado"],
    prompt: "Preparar ceviche playero y botanas de marisco frente al mar"
  },
  {
    title: "Hieleras comunitarias",
    shortLabel: "Hieleras y barra libre",
    category: "Comida",
    dot: "dot-pine",
    keywords: ["hielera", "bebida", "cerveza", "refresco"],
    prompt: "Hieleras con hielo, refrescos y bebidas frías"
  },
  {
    title: "Intercambio de regalos",
    shortLabel: "Intercambio de regalos",
    category: "Actividad",
    dot: "dot-coral",
    keywords: ["regalo", "intercambio", "elefante blanco"],
    prompt: "Intercambio de regalos chuscos estilo elefante blanco"
  },
  {
    title: "Karaoke en la terraza",
    shortLabel: "Karaoke en la terraza",
    category: "Actividad",
    dot: "dot-purple",
    keywords: ["karaoke", "cantar", "microfono"],
    prompt: "Sesión de karaoke y música con bocina frente al mar"
  },
  {
    title: "Retas de Beer Pong",
    shortLabel: "Beer Pong playero",
    category: "Actividad",
    dot: "dot-amber",
    keywords: ["beer pong", "pong", "vasos rojos"],
    prompt: "Armar mesa y retas de beer pong con vasos rojos y pelotas"
  },
  {
    title: "Fogata playera nocturna",
    shortLabel: "Fogata con malvaviscos",
    category: "Actividad",
    dot: "dot-coral",
    keywords: ["fogata", "malvavisco", "fuego en la playa"],
    prompt: "Fogata playera nocturna con malvaviscos y música acústica"
  },
  {
    title: "Voleibol en la playa",
    shortLabel: "Voleibol playero",
    category: "Actividad",
    dot: "dot-teal",
    keywords: ["voleibol", "voley", "balon", "playa"],
    prompt: "Partido de voleibol en la arena al atardecer"
  },
  {
    title: "Juegos de mesa rápidos",
    shortLabel: "Juegos de mesa",
    category: "Actividad",
    dot: "dot-slate",
    keywords: ["juegos de mesa", "uno", "cartas", "codenames", "catan"],
    prompt: "Juegos de mesa rápidos y cartas (Uno, Exploding Kittens, Codenames)"
  },
  {
    title: "Coctelería & Mojitos",
    shortLabel: "Barra de coctelería",
    category: "Comida",
    dot: "dot-pine",
    keywords: ["coctel", "mojito", "piña colada", "ron", "tequila"],
    prompt: "Barra de coctelería playera con mojitos, piña colada y escarchados"
  },
  {
    title: "Choripanes al carbón",
    shortLabel: "Choripanes argentinos",
    category: "Comida",
    dot: "dot-amber",
    keywords: ["choripan", "chorizo argentino", "chimichurri"],
    prompt: "Choripanes al carbón con chimichurri casero y pan rústico"
  }
];

function renderDynamicSparks() {
  const container = document.getElementById("sparksGridContainer");
  if (!container) return;

  const fin = computePosadaFinanceAndTiers();
  const gapChips = [];

  // 1. Brechas organizacionales en vivo
  const activeAttendeesCount = fin.activeCount || 13;
  const totalSeats = (carsList || []).reduce((acc, c) => acc + (Number(c.seats) || 0) + 1, 0);
  if (totalSeats < activeAttendeesCount) {
    const seatsMissing = activeAttendeesCount - totalSeats;
    gapChips.push(`
      <button type="button" class="spark-chip" onclick="togglePusioChat(false); jumpToSection('caravanSection');">
        <span class="spark-dot dot-amber"></span>
        <span>Faltan ${seatsMissing} asientos</span>
      </button>
    `);
  }

  const missingSlots = Math.max(0, (fin.totalSlots || 0) - (fin.filledSlots || 0));
  if (missingSlots > 0) {
    gapChips.push(`
      <button type="button" class="spark-chip" onclick="togglePusioChat(false); setActiveMainTab('tab-bring'); setBringFilter('missing');">
        <span class="spark-dot dot-coral"></span>
        <span>${missingSlots} insumos sin responsable</span>
      </button>
    `);
  }

  const pendingGuests = (attendeesList || []).filter(u => u.attendance !== "confirmed" && u.attendance !== "declined").length;
  if (pendingGuests > 0) {
    gapChips.push(`
      <button type="button" class="spark-chip" onclick="togglePusioChat(false); setAttendeeFilter('pending'); jumpToSection('peopleProgressSection');">
        <span class="spark-dot dot-teal"></span>
        <span>${pendingGuests} por confirmar</span>
      </button>
    `);
  }

  // 2. Sugerencias frescas que no existan aún en el tablero
  const existingTitles = collaborations.map(c => (c.title || "").toLowerCase());
  const filteredCandidates = PUSIO_CANDIDATE_IDEAS.filter(idea => {
    const isAlreadyPresent = existingTitles.some(title => {
      if (title.includes(idea.title.toLowerCase()) || idea.title.toLowerCase().includes(title)) return true;
      return idea.keywords.some(k => title.includes(k));
    });
    return !isAlreadyPresent;
  }).slice(0, 3);

  const ideaChips = filteredCandidates.map(idea => `
    <button type="button" class="spark-chip" onclick="handlePusioMessage('${idea.prompt.replace(/'/g, "\\'")}')">
      <span class="spark-dot ${idea.dot}"></span>
      <span>+ ${idea.shortLabel}</span>
    </button>
  `);

  const allChips = [...gapChips, ...ideaChips];
  if (allChips.length === 0) {
    container.innerHTML = `<div style="font-size:0.75rem; color:var(--ink-muted); padding:6px 0;">Todo al día. Escribe cualquier nueva idea abajo.</div>`;
    return;
  }
  container.innerHTML = allChips.join("");
}

const SMART_GROWTH_SUGGESTIONS = {
  pastor: [
    "Cebollitas cambray asadas con salsa inglesa",
    "Frijoles charros calientes en olla",
    "Piña asada picada y limones extra",
    "Refrescos de toronja y manzana fríos"
  ],
  asado: [
    "Chorizo artesanal / Chistorra para picar",
    "Queso provoleta / asadero para fundir",
    "Chiles toreados con salsa de soya y limón",
    "Bolsa extra de carbón e iniciador"
  ],
  hamburguesa: [
    "Tocino ahumado crujiente",
    "Papas a la francesa o gajo sazonadas",
    "Queso cheddar fundido extra",
    "Pepinillos dulces y salsa barbecue"
  ],
  ceviche: [
    "Galletas saladas y tostadas horneadas extra",
    "Clamato preparado con salsa inglesa y sal marina",
    "Salsa picante habanera casera",
    "Cervezas claras heladas para acompañar"
  ],
  smash: [
    "Pausa técnica para pizzas a domicilio",
    "Snacks salados para los espectadores",
    "Bracket impreso o digital para el torneo",
    "Extensión eléctrica de uso rudo y multicontacto"
  ],
  bebida: [
    "Vasos térmicos con marcador indeleble",
    "Hielo frappé extra para coctelería",
    "Cítricos y menta fresca para escarchar",
    "Garrafón de agua pura purificada"
  ],
  default: [
    "Botanas y papas para la espera",
    "Servilletas y platos desechables biodegradables",
    "Bolsas de basura para recoger al final",
    "Bolsa de hielo extra para hielera"
  ]
};

let activeGrowPlanId = null;

function toggleGrowPlan(collabId) {
  if (!requireAuth()) return;
  activeGrowPlanId = activeGrowPlanId === collabId ? null : collabId;
  renderEquityBoard();
  renderAgendaBoards();
  renderAdditionalsSection();
}

function addSuggestedItemToCollab(collabId, itemName) {
  if (!requireAuth()) return;
  const collab = collaborations.find(c => c.id === collabId);
  if (!collab) return;

  collab.items.push({
    id: "item_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
    name: itemName,
    claimedBy: null,
    claimedByEmail: null
  });

  saveState();
  renderAll();
  showToast(`Sumado a ${collab.title}: ${itemName}`);
}

function togglePlanCollapse(planId) {
  if (expandedPlanIds.has(planId)) {
    expandedPlanIds.delete(planId);
  } else {
    expandedPlanIds.add(planId);
  }
  renderEquityBoard();
  renderAgendaBoards();
  renderAdditionalsSection();
}

function getItemClaimers(item) {
  if (!item) return [];
  if (Array.isArray(item.claimers) && item.claimers.length > 0) {
    return item.claimers.filter(c => c && (c.name || c.email));
  }
  if (item.claimedBy) {
    return [{ name: item.claimedBy, email: item.claimedByEmail || "" }];
  }
  return [];
}

function syncItemClaimFields(item, claimers) {
  const clean = Array.isArray(claimers) ? claimers.filter(c => c && (c.name || c.email)) : [];
  item.claimers = clean;
  if (clean.length > 0) {
    item.claimedBy = clean[0].name;
    item.claimedByEmail = clean[0].email || null;
  } else {
    item.claimedBy = null;
    item.claimedByEmail = null;
  }
}

function calculateCollabTraction(collab) {
  const total = collab.items.length || 1;
  const claimed = collab.items.filter(i => getItemClaimers(i).length > 0).length;
  // Prioridad matemática: mayor porcentaje de cobertura y mayor cantidad de asignados
  return (claimed / total) * 100 + (claimed * 10);
}

let selectedEquityMemberEmail = null;
let modalMemberSummaryEmail = null;
let additionalsFilter = "all";

function setAdditionalsFilter(mode) {
  additionalsFilter = mode || "all";
  renderAdditionalsSection();
}

function openMemberSummaryModal(identifier) {
  if (!identifier) return;
  const target = (attendeesList || []).find(u =>
    String(u.id) === String(identifier) ||
    (u.email && u.email.toLowerCase() === String(identifier).toLowerCase()) ||
    (u.name && u.name.toLowerCase() === String(identifier).toLowerCase())
  );
  if (!target) return;
  modalMemberSummaryEmail = (target.email || "").toLowerCase();
  renderMemberQuickModal();
  openModal("modalMemberQuickSummary");
}

function stepMemberSummaryModal(delta) {
  const list = (attendeesList || []).filter(u => u.attendance !== "declined");
  if (list.length === 0) return;
  const idx = list.findIndex(u => (u.email || "").toLowerCase() === modalMemberSummaryEmail);
  const nextIdx = idx === -1 ? 0 : (idx + delta + list.length) % list.length;
  modalMemberSummaryEmail = (list[nextIdx].email || "").toLowerCase();
  renderMemberQuickModal();
}

function renderMemberQuickModal() {
  const body = document.getElementById("modalMemberQuickBody");
  if (!body || !modalMemberSummaryEmail) return;
  const user = (attendeesList || []).find(u => (u.email || "").toLowerCase() === modalMemberSummaryEmail);
  if (!user) return;

  const isMe = currentUser && (currentUser.email || "").toLowerCase() === (user.email || "").toLowerCase();
  const detail = getMemberDetailedContributions(user);
  const fin = computePosadaFinanceAndTiers();
  const m = (fin.members || []).find(x => (x.user.email || "").toLowerCase() === (user.email || "").toLowerCase()) || null;
  const isOrg = Boolean(m && m.isOrganizer);
  const te = window.PosadaModules && window.PosadaModules.TitlesEngine;
  const badges = (m && Array.isArray(m.specialtyBadges)) ? m.specialtyBadges : [];
  const badgesHtml = badges.map(b => {
    const rSlug = (te && typeof te.getRaritySlug === "function") ? te.getRaritySlug(b.rarity || "base") : "base";
    return `<span class="specialty-badge rarity-${rSlug} is-sp-${escapeHtmlSafe(b.key)}">${escapeHtmlSafe(b.label)}</span>`;
  }).join("");

  const itemsListHtml = detail.items.length > 0
    ? `
      <div class="subm-section">
        <div class="subm-section-head">
          <span>Qué lleva (${detail.items.length})</span>
        </div>
        <div class="subm-flat-list">
          ${detail.items.map(it => {
            const subBits = [it.context, it.companions.length > 0 ? `Con ${it.companions.map(c => c.name).join(", ")}` : ""].filter(Boolean).join(" · ");
            const costTxt = it.myShareCost > 0 ? `~$${it.myShareCost}` : "Sin costo";
            return `
              <div class="subm-flat-row">
                <div class="subm-flat-left">
                  <span class="subm-flat-title">${escapeHtmlSafe(it.name)}</span>
                  ${subBits ? `<span class="subm-flat-sub">${escapeHtmlSafe(subBits)}</span>` : ""}
                </div>
                <span class="subm-flat-right ${costTxt === "Sin costo" ? "is-free" : ""}">${escapeHtmlSafe(costTxt)}</span>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `
    : `<div class="subm-empty"><span>${escapeHtmlSafe(user.name)} aún no aparta insumos.</span></div>`;

  const aura = (m && m.aura) || getUserAuraColor(user);
  const pct = m ? (m.balancePct || 0) : 0;
  const intensity = Number((pct / 100).toFixed(2));
  const breakdownHtml = typeof buildScoreBreakdownHtml === "function" ? buildScoreBreakdownHtml(m) : "";

  body.innerHTML = `
    <div class="subm-clean-shell">
      <div class="subm-aura-hero ${isOrg ? "is-organizer-hero" : ""}" style="--aura-color:${aura.hex}; --aura-text:${aura.textHex || aura.hex}; --aura-rgb:${aura.rgb}; --aura-intensity:${intensity};">
        <div class="subm-header is-with-nav">
          ${buildAuraRingAvatarHtml(user, pct, aura.hex)}
          <div class="subm-identity">
            <div class="subm-name-row">
              <h3 class="subm-name">${escapeHtmlSafe(user.name)}${isMe ? " (Tú)" : ""}</h3>
              <span class="subm-pct-pill" style="color:${aura.textHex || aura.hex};">${pct} pts</span>
            </div>
            <div class="subm-badges-row">
              ${badgesHtml}
              <span class="subm-status-tag ${m && m.isBalanced ? "is-balanced" : ""}">${escapeHtmlSafe(m ? m.tierLabel : "Por confirmar")}</span>
            </div>
          </div>
          <div class="spotlight-controls">
            <button type="button" class="spotlight-nav-btn" onclick="stepMemberSummaryModal(-1)" title="Anterior" aria-label="Anterior">&lsaquo;</button>
            <button type="button" class="spotlight-nav-btn" onclick="stepMemberSummaryModal(1)" title="Siguiente" aria-label="Siguiente">&rsaquo;</button>
            <button type="button" class="spotlight-close-btn" onclick="closeModal('modalMemberQuickSummary')" title="Cerrar" aria-label="Cerrar">&times;</button>
          </div>
        </div>
        ${isMe ? buildAuraColorPickerHtml(aura.hex, user.email) : ""}
        ${isMe ? buildCustomTitlePickerHtml(user, m, "profile", fin) : ""}
      </div>

      <div class="subm-facts-grid">
        <div class="subm-fact-cell">
          <span class="subm-fact-label">Transporte</span>
          <strong class="subm-fact-val">${escapeHtmlSafe(detail.transport)}</strong>
        </div>
        <div class="subm-fact-cell">
          <span class="subm-fact-label">Estimado</span>
          <strong class="subm-fact-val">${detail.myTotalCost > 0 ? `~$${detail.myTotalCost} MXN` : "$0 MXN"}</strong>
        </div>
      </div>

      ${breakdownHtml}

      ${itemsListHtml}

      ${isMe ? `
        <div class="subm-footer-actions">
          <button type="button" class="subm-foot-btn is-primary" onclick="closeModal('modalMemberQuickSummary'); selectUserForCustomization(${user.id})">Personaje</button>
          <button type="button" class="subm-foot-btn" onclick="closeModal('modalMemberQuickSummary'); openModal('modalUserSummary')">Mi resumen</button>
        </div>
      ` : ""}
    </div>
  `;
}

function getItemVisualIconSvg(itemName = "", kind = "food") {
  const n = (itemName || "").toLowerCase();
  if (/hielo/.test(n)) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"/></svg>`;
  }
  if (/agua|garraf/.test(n)) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`;
  }
  if (/refresco|coca|soda|bebida|cerveza|chela|alcohol|trago|mezcal|tequila|ron|vino/.test(n)) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2h8l-1 7a4 4 0 0 1-6 0L8 2z"/><path d="M12 11v9"/><path d="M8 20h8"/></svg>`;
  }
  if (/carb[oó]n|encendedor|fogata|le[ñn]a|asador/.test(n)) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1 4 5 5.5 5 10a5 5 0 1 1-10 0c0-2.5 1.5-4.5 2.5-6 0 2 1.5 3 2.5 3 0-2.5-.5-5 0-7z"/></svg>`;
  }
  if (/botana|papa|totopo|dorito|sabrita|cacahuate|guacamole|dip/.test(n)) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11h16a8 8 0 0 1-16 0z"/><path d="M7 11l2-5 3 3 3-4 2 6"/></svg>`;
  }
  if (/plato|cubierto|servilleta|tenedor|cuchillo/.test(n)) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/></svg>`;
  }
  if (/basura|bolsa/.test(n)) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>`;
  }
  if (/salsa|lim[oó]n|sal|chile/.test(n)) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3h4v3l3 4v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9l3-4V3z"/><line x1="8" y1="13" x2="16" y2="13"/></svg>`;
  }
  if (kind === "activity" || /juego|carta|uno|karaoke|bocina|m[uú]sica|pel[ií]cula|pi[ñn]ata|torneo|regalo|intercambio/.test(n)) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="3"/><line x1="7" y1="12" x2="11" y2="12"/><line x1="9" y1="10" x2="9" y2="14"/><circle cx="15.5" cy="11" r="1"/><circle cx="17.5" cy="13" r="1"/></svg>`;
  }
  if (kind === "additional") {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`;
  }
  // Comida / platillo genérico
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h18"/><path d="M5 12a7 7 0 0 1 14 0"/><path d="M12 5V3"/><path d="M4 16h16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/></svg>`;
}

function getMemberDetailedContributions(user) {
  if (!user) return { items: [], counts: { food: 0, activity: 0, additional: 0 }, myTotalCost: 0, fairAvgCost: 0, transport: "Sin auto asignado todavía", isVIP: false };
  const emailLow = (user.email || "").toLowerCase();
  const nameLow = (user.name || "").toLowerCase();
  const matchesUser = (cl) =>
    (cl.email && emailLow && cl.email.toLowerCase() === emailLow) ||
    (!cl.email && cl.name && nameLow && cl.name.toLowerCase() === nameLow);

  const driverCar = (carsList || []).find(c => (c.driverEmail || "").toLowerCase() === emailLow);
  const passengerCar = (carsList || []).find(c =>
    Array.isArray(c.passengers) && c.passengers.some(p => (p.email || "").toLowerCase() === emailLow)
  );
  let transport = "Sin auto asignado todavía";
  if (driverCar) {
    transport = `Conductor VIP · ${driverCar.model} (${(driverCar.passengers || []).length}/${driverCar.seats})`;
  } else if (passengerCar) {
    transport = `Pasajero con ${passengerCar.driver} (${passengerCar.model})`;
  }

  let totalPosadaCost = 0;
  let myTotalCost = 0;
  const items = [];
  const counts = { food: 0, activity: 0, additional: 0 };

  (collaborations || []).forEach(c => {
    if ((c.decisionStatus || "confirmed") !== "confirmed") return;
    const isFood = (c.category || "").toLowerCase().includes("comida") || (c.category || "").toLowerCase().includes("bebida");
    const kind = isFood ? "food" : "activity";
    (c.items || []).forEach(it => {
      const claimers = getItemClaimers(it);
      const itemCost = getEffectiveItemCostMXN("collab", c.id, it);
      totalPosadaCost += itemCost;
      if (claimers.some(matchesUser)) {
        const shareCount = Math.max(1, claimers.length);
        const myShareCost = Math.round(itemCost / shareCount);
        myTotalCost += myShareCost;
        counts[kind] += 1;
        const companions = claimers
          .filter(cl => !matchesUser(cl))
          .map(cl => {
            const found = (attendeesList || []).find(a =>
              (cl.email && a.email && a.email.toLowerCase() === cl.email.toLowerCase()) ||
              (cl.name && a.name && a.name.toLowerCase() === cl.name.toLowerCase())
            );
            return { name: found ? found.name : cl.name, robot: found ? found.robot : null };
          });
        items.push({
          kind,
          kindLabel: isFood ? "Comida & Bebida" : "Juego / Dinámica",
          name: it.name,
          context: c.title,
          qtyHint: estimateConsumableFor13(it.name) || "",
          myShareCost,
          shareCount,
          companions
        });
      }
    });
  });

  (additionalsList || []).forEach(addItem => {
    const claimers = getItemClaimers(addItem);
    const itemCost = getEffectiveItemCostMXN("add", null, addItem);
    totalPosadaCost += itemCost;
    if (claimers.some(matchesUser)) {
      const shareCount = Math.max(1, claimers.length);
      const divisor = Math.max(shareCount, Math.max(1, Number(addItem.targetQty) || 1));
      const myShareCost = Math.round(itemCost / divisor);
      myTotalCost += myShareCost;
      counts.additional += 1;
      const companions = claimers
        .filter(cl => !matchesUser(cl))
        .map(cl => {
          const found = (attendeesList || []).find(a =>
            (cl.email && a.email && a.email.toLowerCase() === cl.email.toLowerCase()) ||
            (cl.name && a.name && a.name.toLowerCase() === cl.name.toLowerCase())
          );
          return { name: found ? found.name : cl.name, robot: found ? found.robot : null };
        });
      items.push({
        kind: "additional",
        kindLabel: "Adicional / Básico",
        name: addItem.name,
        context: "Básicos para 13 personas",
        qtyHint: addItem.qtyHint || estimateConsumableFor13(addItem.name) || "",
        myShareCost,
        shareCount,
        companions
      });
    }
  });

  const activeCount = Math.max(1, (attendeesList || []).filter(u => u.attendance !== "declined").length);
  const fairAvgCost = Math.round(totalPosadaCost / activeCount);

  return {
    items,
    counts,
    myTotalCost,
    fairAvgCost,
    transport,
    isVIP: user.puedo_dar_coche === 1 || Boolean(driverCar)
  };
}

function toggleEquityMemberSpotlight(email) {
  const clean = (email || "").trim().toLowerCase();
  if (!clean) return;
  if (selectedEquityMemberEmail === clean) {
    selectedEquityMemberEmail = null;
  } else {
    selectedEquityMemberEmail = clean;
  }
  renderEquityBoard();
  if (selectedEquityMemberEmail) {
    const spot = document.getElementById("equityMemberSpotlight");
    if (spot) {
      spot.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }
}

function stepEquityMemberSpotlight(delta) {
  const activeAttendees = (attendeesList || []).filter(u => u.attendance !== "declined");
  if (activeAttendees.length === 0) return;
  const idx = activeAttendees.findIndex(u => (u.email || "").toLowerCase() === selectedEquityMemberEmail);
  const nextIdx = idx === -1 ? 0 : (idx + delta + activeAttendees.length) % activeAttendees.length;
  selectedEquityMemberEmail = (activeAttendees[nextIdx].email || "").toLowerCase();
  renderEquityBoard();
}

function renderEquityMemberSpotlight(membersWithScore = []) {
  const spot = document.getElementById("equityMemberSpotlight");
  if (!spot) return;

  if (!selectedEquityMemberEmail) {
    spot.classList.add("hidden");
    spot.innerHTML = "";
    return;
  }

  const entry = membersWithScore.find(m => (m.user.email || "").toLowerCase() === selectedEquityMemberEmail);
  if (!entry) {
    selectedEquityMemberEmail = null;
    spot.classList.add("hidden");
    spot.innerHTML = "";
    return;
  }

  const { user, badgeText, tierClass } = entry;
  const isMe = currentUser && (currentUser.email || "").toLowerCase() === (user.email || "").toLowerCase();
  const detail = getMemberDetailedContributions(user);
  const hue = (user.robot && user.robot.face && user.robot.face.pri && typeof user.robot.face.pri.h === "number")
    ? user.robot.face.pri.h
    : 185;

  const attMap = {
    confirmed: { label: "Confirmado", cls: "status-confirmed" },
    seen: { label: "Visto", cls: "status-seen" },
    pending: { label: "Pendiente", cls: "status-pending" },
    declined: { label: "No voy", cls: "status-declined" }
  };
  const attInfo = attMap[user.attendance] || attMap.pending;

  const costRatio = detail.fairAvgCost > 0
    ? Math.min(100, Math.round((detail.myTotalCost / Math.max(detail.fairAvgCost * 1.4, detail.myTotalCost, 1)) * 100))
    : 0;

  const cardsHtml = detail.items.length > 0
    ? `<div class="spotlight-items-grid">
        ${detail.items.map(it => {
          const companionsHtml = it.companions.length > 0
            ? `<div class="spotlight-shared-row">
                <div class="spotlight-mini-avatars">
                  ${it.companions.slice(0, 4).map(c =>
                    c.robot
                      ? `<span class="spotlight-mini-bot" title="Compartido con ${escapeHtmlSafe(c.name)}">${renderRobotSVG(c.robot, null, null, true)}</span>`
                      : `<span class="spotlight-mini-initial" title="Compartido con ${escapeHtmlSafe(c.name)}">${escapeHtmlSafe((c.name || "?").slice(0, 1).toUpperCase())}</span>`
                  ).join("")}
                </div>
                <span class="spotlight-shared-text">Con ${escapeHtmlSafe(it.companions.map(c => c.name).join(", "))}</span>
              </div>`
            : `<span class="spotlight-solo-tag">Aporte individual</span>`;

          return `
            <div class="spotlight-item-card is-${it.kind}">
              <div class="spotlight-item-icon">${getItemVisualIconSvg(it.name, it.kind)}</div>
              <div class="spotlight-item-body">
                <div class="spotlight-item-top">
                  <span class="spotlight-item-cat">${escapeHtmlSafe(it.kindLabel)}</span>
                  <span class="spotlight-item-cost">~$${it.myShareCost} MXN</span>
                </div>
                <strong class="spotlight-item-name">${escapeHtmlSafe(it.name)}</strong>
                <span class="spotlight-item-context">${escapeHtmlSafe(it.context)}${it.qtyHint ? ` &bull; ${escapeHtmlSafe(it.qtyHint)}` : ""}</span>
                <div class="spotlight-item-foot">${companionsHtml}</div>
              </div>
            </div>
          `;
        }).join("")}
      </div>`
    : `<div class="spotlight-empty-visual">
        <div class="spotlight-empty-icon">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        </div>
        <div>
          <strong>${escapeHtmlSafe(user.name)} aún no aparta ningún insumo</strong>
          <p>Puede elegir comida, dinámicas o básicos en las secciones de abajo pulsando <em>&ldquo;Yo lo llevo&rdquo;</em>.</p>
        </div>
      </div>`;

  spot.style.setProperty("--spotlight-hue", String(Math.round(hue)));
  spot.innerHTML = `
    <div class="spotlight-header">
      <div class="spotlight-identity">
        <div class="spotlight-avatar-lg">${renderRobotSVG(user.robot, null, null, true)}</div>
        <div class="spotlight-id-meta">
          <div class="spotlight-name-row">
            <h3 class="spotlight-name">${escapeHtmlSafe(user.name)}${isMe ? " (Tú)" : ""}</h3>
            <span class="attendance-badge ${attInfo.cls}">${attInfo.label}</span>
            <span class="spotlight-tier-pill ${tierClass}">${escapeHtmlSafe(badgeText)}</span>
            ${detail.isVIP ? '<span class="avatar-vip-badge" style="position:static; display:inline-block;">VIP</span>' : ""}
          </div>
          <div class="spotlight-sub-pills">
            <span class="spotlight-meta-chip">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M5 17h14v-5l-2-5H7l-2 5v5z"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/></svg>
              ${escapeHtmlSafe(detail.transport)}
            </span>
            <span class="spotlight-meta-chip is-cost">
              Gasto estimado: <strong>~$${detail.myTotalCost} MXN</strong> (prom. ~$${detail.fairAvgCost})
            </span>
          </div>
          <div class="spotlight-cost-bar" title="Comparativa de gasto estimado contra el promedio del grupo">
            <div class="spotlight-cost-fill" style="width:${costRatio}%;"></div>
          </div>
        </div>
      </div>

      <div class="spotlight-controls">
        ${isMe ? `<button type="button" class="btn btn-secondary btn-sm" onclick="openModal('modalUserSummary')">Mi resumen</button>` : ""}
        <button type="button" class="spotlight-nav-btn" onclick="stepEquityMemberSpotlight(-1)" title="Persona anterior" aria-label="Persona anterior">&lsaquo;</button>
        <button type="button" class="spotlight-nav-btn" onclick="stepEquityMemberSpotlight(1)" title="Siguiente persona" aria-label="Siguiente persona">&rsaquo;</button>
        <button type="button" class="spotlight-close-btn" onclick="toggleEquityMemberSpotlight('${(user.email || "").replace(/'/g, "\\'")}')" title="Cerrar resumen" aria-label="Cerrar resumen">&times;</button>
      </div>
    </div>

    <div class="spotlight-summary-strip">
      <span class="spot-cat-pill is-food"><strong>${detail.counts.food}</strong> Comida</span>
      <span class="spot-cat-pill is-activity"><strong>${detail.counts.activity}</strong> Juegos</span>
      <span class="spot-cat-pill is-additional"><strong>${detail.counts.additional}</strong> Básicos</span>
      <span class="spot-yeti-note">Yeti obligatorio</span>
    </div>

    ${cardsHtml}
  `;
  spot.classList.remove("hidden");
}

function renderEquityBoard() {
  const grid = document.getElementById("equityMembersGrid");
  const pctEl = document.getElementById("equityGlobalPct");
  const metaEl = document.getElementById("equityGlobalMeta");
  const fillEl = document.getElementById("equityGlobalFill");
  if (!grid) return;

  const countsByEmail = {};
  const catCountsByEmail = {};
  let totalSlots = 0;
  let filledSlots = 0;

  const bumpCat = (key, kind) => {
    if (!key) return;
    countsByEmail[key] = (countsByEmail[key] || 0) + 1;
    if (!catCountsByEmail[key]) catCountsByEmail[key] = { food: 0, activity: 0, additional: 0 };
    catCountsByEmail[key][kind] += 1;
  };

  (collaborations || []).forEach(c => {
    const isFood = (c.category || "").toLowerCase().includes("comida") || (c.category || "").toLowerCase().includes("bebida");
    const kind = isFood ? "food" : "activity";
    (c.items || []).forEach(it => {
      totalSlots += 1;
      const claimers = getItemClaimers(it);
      if (claimers.length > 0) filledSlots += 1;
      claimers.forEach(cl => {
        const key = (cl.email || cl.name || "").toLowerCase();
        bumpCat(key, kind);
      });
    });
  });

  (additionalsList || []).forEach(addItem => {
    const qty = Math.max(1, Number(addItem.targetQty) || 1);
    const claimers = getItemClaimers(addItem);
    totalSlots += qty;
    filledSlots += Math.min(claimers.length, qty);
    claimers.forEach(cl => {
      const key = (cl.email || cl.name || "").toLowerCase();
      bumpCat(key, "additional");
    });
  });

  const pct = totalSlots > 0 ? Math.min(100, Math.round((filledSlots / totalSlots) * 100)) : 0;
  if (pctEl) pctEl.textContent = `${pct}%`;
  if (metaEl) metaEl.textContent = "completado";
  if (fillEl) fillEl.style.width = `${pct}%`;

  const kpiStrip = document.getElementById("equityKpiStrip");
  if (kpiStrip) {
    const confirmedCount = (attendeesList || []).filter(u => u.attendance === "confirmed").length;
    const totalSeats = (carsList || []).reduce((acc, c) => acc + Math.max(0, Number(c.seats) || 0), 0);
    const missingSlots = Math.max(0, totalSlots - filledSlots);
    let totalEstPosada = 0;
    (collaborations || []).forEach(c => {
      if (c.decisionStatus === "cancelled") return;
      (c.items || []).forEach(it => { totalEstPosada += estimateTotalCostMXNFor13(it); });
    });
    (additionalsList || []).forEach(a => { totalEstPosada += estimateTotalCostMXNFor13(a); });
    const activeCnt = Math.max(1, (attendeesList || []).filter(u => u.attendance !== "declined").length);
    const avgCost = Math.round(totalEstPosada / activeCnt);

    kpiStrip.innerHTML = `
      <button type="button" class="eq-kpi-chip is-action" onclick="jumpToSection('colAttendees')" title="Ver lista de asistencia">
        <span>Confirmados</span><strong>${confirmedCount}/${(attendeesList || []).length || 13} &rarr;</strong>
      </button>
      <button type="button" class="eq-kpi-chip is-action" onclick="jumpToSection('colTransport')" title="Ver autos y lugares disponibles">
        <span>Asientos auto</span><strong>${totalSeats}/13 &rarr;</strong>
      </button>
      <button type="button" class="eq-kpi-chip is-action" onclick="currentUser ? openModal('modalUserSummary') : openModal('modalAuth')" title="Ver tu balance estimado">
        <span>Promedio est.</span><strong>~$${avgCost} MXN</strong>
      </button>
      <button type="button" class="eq-kpi-chip is-action ${missingSlots > 0 ? "is-alert" : "is-done"}" onclick="setBringFilter('missing'); setActiveMainTab('tab-bring');">
        <span>${missingSlots > 0 ? "Por cubrir" : "Todo cubierto"}</span>
        <strong>${missingSlots > 0 ? `${missingSlots} cupos →` : "100%"}</strong>
      </button>
    `;
  }

  const activeAttendees = (attendeesList || []).filter(u => u.attendance !== "declined");
  const membersRaw = activeAttendees.map(u => {
    const eKey = (u.email || "").toLowerCase();
    const nKey = (u.name || "").toLowerCase();
    const count = countsByEmail[eKey] || countsByEmail[nKey] || 0;
    const cats = catCountsByEmail[eKey] || catCountsByEmail[nKey] || { food: 0, activity: 0, additional: 0 };
    return { user: u, count, cats };
  }).sort((a, b) => b.count - a.count || a.user.name.localeCompare(b.user.name));

  const maxCount = membersRaw.reduce((m, x) => Math.max(m, x.count), 0);
  const scaleMax = Math.max(3, maxCount);

  const membersWithScore = membersRaw.map(({ user, count, cats }) => {
    const ratio = count === 0 ? 0 : Math.min(100, Math.max(18, Math.round((count / scaleMax) * 100)));
    let badgeText = "Sin aportes";
    let tierClass = "eq-tier-none";
    if (count > 0 && count === maxCount && maxCount >= 2) {
      badgeText = "Líder";
      tierClass = "eq-tier-leader";
    } else if (ratio >= 75) {
      badgeText = "Pilar";
      tierClass = "eq-tier-pilar";
    } else if (ratio >= 45) {
      badgeText = "Impulsor";
      tierClass = "eq-tier-impulsor";
    } else if (count > 0) {
      badgeText = "Colaborador";
      tierClass = "eq-tier-colab";
    }
    return { user, count, cats, ratio, badgeText, tierClass };
  });

  grid.innerHTML = membersWithScore.map(({ user, count, cats, ratio, badgeText, tierClass }) => {
    const emailLow = (user.email || "").toLowerCase();
    const isMe = currentUser && (currentUser.email || "").toLowerCase() === emailLow;
    const isSelected = selectedEquityMemberEmail === emailLow;
    const miniSvg = renderRobotSVG(user.robot, null, null, true);

    const catPills = [];
    if (cats.food > 0) catPills.push(`<span class="eq-mini-pill is-food" title="${cats.food} de Comida/Bebida">${cats.food} Com.</span>`);
    if (cats.activity > 0) catPills.push(`<span class="eq-mini-pill is-activity" title="${cats.activity} de Juegos/Dinámicas">${cats.activity} Jueg.</span>`);
    if (cats.additional > 0) catPills.push(`<span class="eq-mini-pill is-additional" title="${cats.additional} de Básicos">${cats.additional} Bás.</span>`);

    const isCompactObserver = count === 0;
    const detailsHtml = !isCompactObserver
      ? `
        <div class="equity-member-cats">${catPills.join("")}</div>
        <div class="equity-member-bar">
          <div class="equity-member-bar-fill" style="width:${ratio}%;"></div>
        </div>
      `
      : "";

    return `
      <button type="button" class="equity-member-card ${tierClass} ${isCompactObserver ? "is-compact-observer" : ""} ${isMe ? "is-me" : ""} ${isSelected ? "is-selected" : ""}" onclick="toggleEquityMemberSpotlight('${emailLow.replace(/'/g, "\\'")}')" aria-expanded="${isSelected ? "true" : "false"}" title="Toca para ver el detalle de ${user.name}">
        <div class="equity-member-top">
          <span class="equity-member-avatar">${miniSvg}</span>
          <div class="equity-member-info">
            <span class="equity-member-name">${user.name}${isMe ? " (Tú)" : ""}</span>
            <span class="equity-member-badge">${count > 0 ? `${badgeText} · ${count}` : badgeText}</span>
          </div>
          <span class="equity-member-chevron" aria-hidden="true">${isSelected ? "▾" : "▸"}</span>
        </div>
        ${detailsHtml}
      </button>
    `;
  }).join("");

  renderEquityMemberSpotlight(membersWithScore);
}

let agendaBoardView = "all";

function setAgendaBoardView(view) {
  agendaBoardView = view || "all";
  if (agendaBoardView === "unclaimed" || agendaBoardView === "mine") {
    itemResponsibilityFilter = agendaBoardView;
  } else {
    itemResponsibilityFilter = "all";
  }
  const bar = document.getElementById("agendaViewFilterBar");
  if (bar) {
    bar.querySelectorAll(".agenda-view-pill").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-board-view") === agendaBoardView);
    });
  }
  renderDecideBoard();
}

function toggleActivitiesGuideDrawer() {
  const drawer = document.getElementById("activitiesGuideDrawer");
  const btn = document.getElementById("btnToggleGuideDrawer");
  if (!drawer) return;
  const isNowCollapsed = drawer.classList.toggle("is-collapsed");
  if (btn) {
    btn.classList.toggle("active", !isNowCollapsed);
    btn.setAttribute("aria-expanded", isNowCollapsed ? "false" : "true");
  }
}

let itemResponsibilityFilter = "all"; // "all" | "unclaimed" | "mine"

function setResponsibilityFilter(mode = "all") {
  if (mode === "unclaimed" || mode === "mine") {
    setActiveMainTab("tab-bring");
    if (typeof setBringFilter === "function") setBringFilter(mode === "mine" ? "mine" : "missing");
    return;
  }
  setAgendaBoardView("all");
}

function renderAgendaBoards() {
  if (typeof renderDecideBoard === "function" && renderDecideBoard()) {
    return;
  }
  const foodContainer = document.getElementById("foodBoardContainer");
  const activityContainer = document.getElementById("activityBoardContainer");
  const badgeFood = document.getElementById("badgeFoodCount");
  const badgeActivity = document.getElementById("badgeActivityCount");

  if (!foodContainer || !activityContainer) return;

  const sortByVotesAndTraction = (a, b) => {
    const va = Array.isArray(a.votes) ? a.votes.length : 0;
    const vb = Array.isArray(b.votes) ? b.votes.length : 0;
    if (vb !== va) return vb - va;
    return calculateCollabTraction(b) - calculateCollabTraction(a);
  };

  const foodPlans = collaborations
    .filter(c => (c.category || "").toLowerCase().includes("comida") || (c.category || "").toLowerCase().includes("bebida"))
    .sort(sortByVotesAndTraction);

  const activityPlans = collaborations
    .filter(c => !(c.category || "").toLowerCase().includes("comida") && !(c.category || "").toLowerCase().includes("bebida"))
    .sort(sortByVotesAndTraction);

  if (badgeFood) badgeFood.textContent = String(foodPlans.length);
  if (badgeActivity) badgeActivity.textContent = String(activityPlans.length);

  foodContainer.innerHTML = foodPlans.length === 0
    ? `<div class="empty-column-interactive">
        <div class="empty-col-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h18"/><path d="M5 12a7 7 0 0 1 14 0"/><path d="M12 5V3"/><path d="M4 16h16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/></svg>
        </div>
        <h4>A&uacute;n no hay platillos en la mesa</h4>
        <p>Toca una idea r&aacute;pida para que <strong>pus.io</strong> arme la lista de ingredientes para los 13:</p>
        <div class="empty-quick-chips">
          <button type="button" class="empty-quick-chip" onclick="handlePusioMessage('Tacos al pastor / Taquiza')">+ Taquiza al pastor</button>
          <button type="button" class="empty-quick-chip" onclick="handlePusioMessage('Carne asada en la terraza')">+ Carne asada</button>
          <button type="button" class="empty-quick-chip" onclick="handlePusioMessage('Preparar ceviche playero y botanas de marisco frente al mar')">+ Ceviche playero</button>
          <button type="button" class="empty-quick-chip" onclick="handlePusioMessage('Hamburguesas al carbón')">+ Hamburguesas</button>
        </div>
      </div>`
    : "";

  activityContainer.innerHTML = activityPlans.length === 0
    ? `<div class="empty-column-interactive">
        <div class="empty-col-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="3"/><line x1="7" y1="12" x2="11" y2="12"/><line x1="9" y1="10" x2="9" y2="14"/><circle cx="15.5" cy="11" r="1"/><circle cx="17.5" cy="13" r="1"/></svg>
        </div>
        <h4>Sin din&aacute;micas registradas todav&iacute;a</h4>
        <p>Inicia una actividad o torneo en 1 clic para que todos se sumen con lo necesario:</p>
        <div class="empty-quick-chips">
          <button type="button" class="empty-quick-chip" onclick="handlePusioMessage('Torneo de Super Smash Bros')">+ Torneo Smash Bros</button>
          <button type="button" class="empty-quick-chip" onclick="handlePusioMessage('Fogata playera nocturna con malvaviscos y música acústica')">+ Fogata nocturna</button>
          <button type="button" class="empty-quick-chip" onclick="handlePusioMessage('Intercambio de regalos chuscos estilo elefante blanco')">+ Intercambio</button>
          <button type="button" class="empty-quick-chip" onclick="handlePusioMessage('Armar mesa y retas de beer pong con vasos rojos y pelotas')">+ Beer Pong</button>
        </div>
      </div>`
    : "";

  foodPlans.forEach(plan => {
    foodContainer.appendChild(createPlanCardElement(plan, "cat-food"));
  });

  activityPlans.forEach(plan => {
    activityContainer.appendChild(createPlanCardElement(plan, "cat-activity"));
  });
}

function getPantryThemeClass(itemName = "") {
  const n = (itemName || "").toLowerCase();
  if (/hielo|agua|refresco|coca|soda|bebida/.test(n)) return "pantry-cold";
  if (/carb[oó]n|encendedor|fogata|salsa|lim[oó]n/.test(n)) return "pantry-fire";
  if (/botana|papa|totopo|dorito|sabrita|cacahuate/.test(n)) return "pantry-snack";
  return "pantry-table";
}

function renderAdditionalsSection() {
  const listEl = document.getElementById("additionalsBoardContainer");
  const statsEl = document.getElementById("additionalsProgressStats");
  const fillEl = document.getElementById("additionalsProgressFill");
  if (!listEl) return;

  const list = Array.isArray(additionalsList) ? additionalsList : [];
  let totalNeeded = 0;
  let totalCovered = 0;
  list.forEach(item => {
    const qty = Math.max(1, Number(item.targetQty) || 1);
    const count = getItemClaimers(item).length;
    totalNeeded += qty;
    totalCovered += Math.min(count, qty);
  });

  const allMet = totalNeeded > 0 && totalCovered >= totalNeeded;
  const pct = totalNeeded > 0 ? Math.min(100, Math.round((totalCovered / totalNeeded) * 100)) : 0;

  const readyCount = list.filter(it => getItemClaimers(it).length >= Math.max(1, Number(it.targetQty) || 1)).length;
  const missingCount = Math.max(0, list.length - readyCount);
  if (statsEl) {
    statsEl.textContent = `${readyCount} de ${list.length} básicos listos (${pct}%)`;
  }
  if (fillEl) {
    fillEl.style.width = `${pct}%`;
  }

  const filterBar = document.getElementById("additionalsFilterBar");
  if (filterBar) {
    filterBar.querySelectorAll(".pantry-filter-pill").forEach(btn => {
      const f = btn.dataset.filter;
      btn.classList.toggle("active", f === additionalsFilter);
      if (f === "all") btn.textContent = `Todos (${list.length})`;
      if (f === "missing") btn.textContent = `Faltan (${missingCount})`;
      if (f === "ready") btn.textContent = `Listos (${readyCount})`;
    });
  }

  const filteredList = list.filter(item => {
    const isMet = getItemClaimers(item).length >= Math.max(1, Number(item.targetQty) || 1);
    if (additionalsFilter === "missing") return !isMet;
    if (additionalsFilter === "ready") return isMet;
    return true;
  });

  listEl.innerHTML = "";
  listEl.classList.add("pantry-cards-grid");

  if (filteredList.length === 0) {
    listEl.innerHTML = `<div class="pantry-empty-filter">No hay básicos en esta vista. <button type="button" class="btn btn-secondary btn-sm" onclick="setAdditionalsFilter('all')">Ver todos</button></div>`;
    return;
  }

  filteredList.forEach(item => {
    const claimers = getItemClaimers(item);
    const targetQty = Math.max(1, Number(item.targetQty) || 1);
    const isMet = claimers.length >= targetQty;
    const remaining = Math.max(0, targetQty - claimers.length);
    const isMine = Boolean(
      currentUser &&
      claimers.some(c =>
        (c.email && c.email.toLowerCase() === currentUser.email.toLowerCase()) ||
        (c.name && c.name.toLowerCase() === currentUser.name.toLowerCase())
      )
    );
    const canJoinExtra = allMet && isMet && !isMine;
    const qtyHint = item.qtyHint || estimateConsumableFor13(item.name) || "";
    const totalEst = estimateTotalCostMXNFor13(item);
    const perPersonEst = Math.round(totalEst / Math.max(claimers.length, targetQty));
    const themeClass = getPantryThemeClass(item.name);

    // Avatares de quienes ya apartaron este básico + 1 solo botón CTA limpio
    const filledSlotsHtml = claimers.length > 0
      ? claimers.map(cl => {
          const matchedUser = (attendeesList || []).find(a =>
            (cl.email && a.email && a.email.toLowerCase() === cl.email.toLowerCase()) ||
            (cl.name && a.name && a.name.toLowerCase() === cl.name.toLowerCase())
          );
          const isMeSlot = Boolean(
            currentUser &&
            ((cl.email && cl.email.toLowerCase() === currentUser.email.toLowerCase()) ||
             (!cl.email && cl.name && cl.name.toLowerCase() === currentUser.name.toLowerCase()))
          );
          const avatarHtml = matchedUser && matchedUser.robot
            ? `<span class="pantry-slot-avatar">${renderRobotSVG(matchedUser.robot, null, null, true)}</span>`
            : `<span class="pantry-slot-initial">${(cl.name || "?").slice(0, 1).toUpperCase()}</span>`;
          const targetKey = ((matchedUser && matchedUser.email) || cl.email || cl.name || "").replace(/'/g, "\\'");

          return `
            <button type="button" class="pantry-slot pantry-slot-filled is-inspectable ${isMeSlot ? "is-mine" : ""}" onclick="openMemberSummaryModal('${targetKey}')" title="Ver resumen de ${matchedUser ? matchedUser.name : cl.name}">
              ${avatarHtml}
              <span class="pantry-slot-name">${matchedUser ? matchedUser.name : cl.name}${isMeSlot ? " (Tú)" : ""}</span>
            </button>
          `;
        }).join("")
      : `<span class="pantry-no-claimers">Sin asignar aún</span>`;

    let primaryCtaHtml = "";
    if (isMine) {
      primaryCtaHtml = `
        <button type="button" class="pantry-cta-btn is-release" onclick="toggleClaimAdditional('${item.id}')" title="Clic para liberar tu lugar en este básico">
          <span>✓ Lo llevas tú</span>
          <span aria-hidden="true">&times;</span>
        </button>
      `;
    } else if (!isMet) {
      primaryCtaHtml = `
        <button type="button" class="pantry-cta-btn is-primary-claim" onclick="toggleClaimAdditional('${item.id}')" title="Apartar 1 cupo de este básico">
          <span>+ Yo lo llevo</span>
        </button>
      `;
    } else if (canJoinExtra) {
      primaryCtaHtml = `
        <button type="button" class="pantry-cta-btn is-extra-join" onclick="toggleClaimAdditional('${item.id}')" title="Todos los básicos están cubiertos: súmate a este">
          <span>+ Sumarme</span>
        </button>
      `;
    }

    const statusBadgeHtml = isMet
      ? `<span class="pantry-status-pill is-ready">Cubierto &bull; ${claimers.length}/${targetQty}</span>`
      : `<span class="pantry-status-pill is-needed">Falta${remaining === 1 ? "" : "n"} ${remaining} de ${targetQty}</span>`;

    const card = document.createElement("div");
    card.className = `pantry-card ${themeClass} ${isMet ? "is-met" : (claimers.length > 0 ? "is-partial" : "is-open")}`;
    card.innerHTML = `
      <div class="pantry-card-top">
        <div class="pantry-icon-tile">${getItemVisualIconSvg(item.name, "additional")}</div>
        <div class="pantry-card-badges">
          ${statusBadgeHtml}
          <span class="pantry-cost-chip">~$${perPersonEst} MXN c/u</span>
        </div>
      </div>
      <div class="pantry-card-body">
        <h4 class="pantry-card-title">${item.name}</h4>
        ${qtyHint ? `<p class="pantry-card-hint">${qtyHint}</p>` : ""}
      </div>
      <div class="pantry-footer-row">
        <div class="pantry-claimers-wrap">
          ${filledSlotsHtml}
        </div>
        ${primaryCtaHtml}
      </div>
    `;
    listEl.appendChild(card);
  });
}

function toggleClaimAdditional(addId) {
  if (!requireAuth()) return;
  const item = additionalsList.find(a => String(a.id) === String(addId));
  if (!item) return;

  const claimers = getItemClaimers(item);
  const targetQty = Math.max(1, Number(item.targetQty) || 1);
  const myEmail = (currentUser.email || "").toLowerCase();
  const myName = (currentUser.name || "").toLowerCase();
  const existingIdx = claimers.findIndex(c =>
    (c.email && c.email.toLowerCase() === myEmail) ||
    (c.name && c.name.toLowerCase() === myName)
  );

  let didClaim = false;
  if (existingIdx !== -1) {
    claimers.splice(existingIdx, 1);
    syncItemClaimFields(item, claimers);
    showToast(`Liberaste: ${item.name}`);
  } else if (claimers.length < targetQty) {
    claimers.push({ name: currentUser.name, email: currentUser.email });
    syncItemClaimFields(item, claimers);
    didClaim = true;
    showToast(`${currentUser.name} lleva: ${item.name}`);
  } else {
    const allMet = additionalsList.every(a => getItemClaimers(a).length >= Math.max(1, Number(a.targetQty) || 1));
    if (!allMet) {
      showToast("Primero cubre los adicionales faltantes antes de sumarte a uno ya completo.");
      return;
    }
    claimers.push({ name: currentUser.name, email: currentUser.email });
    syncItemClaimFields(item, claimers);
    didClaim = true;
    showToast(`${currentUser.name} se sumó a: ${item.name}`);
  }

  saveState();
  renderAll();
  if (didClaim) {
    triggerReactiveButton(`[data-claim-key="add:${addId}"]`, "pop");
  }
}

function addCustomAdditional(e) {
  e.preventDefault();
  if (!requireAuth()) return;
  const nameInput = document.getElementById("newAdditionalName");
  const qtySelect = document.getElementById("newAdditionalQty");
  const val = nameInput ? nameInput.value.trim() : "";
  if (!val) return;

  const targetQty = qtySelect ? Math.max(1, Number(qtySelect.value) || 1) : 1;
  const formatted = val.charAt(0).toUpperCase() + val.slice(1);
  additionalsList.push({
    id: "add_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
    name: formatted,
    qtyHint: estimateConsumableFor13(formatted) || `Meta: ${targetQty} pers. (13 invitados)`,
    targetQty,
    claimers: []
  });

  if (nameInput) nameInput.value = "";
  saveState();
  renderAll();
  showToast(`Adicional agregado: ${formatted}`);
}

function getCollabVibeTier(claimed, total) {
  if (total === 0 || claimed === 0) return { tier: "vibe-tier-low", label: "Sin comenzar" };
  const ratio = claimed / total;
  if (ratio >= 1) return { tier: "vibe-tier-gold", label: "Top" };
  if (ratio >= 0.65) return { tier: "vibe-tier-purple", label: "Excelente" };
  if (ratio >= 0.35) return { tier: "vibe-tier-blue", label: "Buena" };
  return { tier: "vibe-tier-green", label: "Iniciada" };
}

function isAdminUser() {
  if (!currentUser) return false;
  const email = (currentUser.email || "").trim().toLowerCase();
  const name = (currentUser.name || "").trim().toLowerCase();
  return (
    email === "titorvc08@gmail.com" ||
    email === "roberto.vargas99@outlook.com" ||
    name.includes("tito") ||
    Number(currentUser.id) === 2
  );
}

// Configuración centralizada de permisos de eliminación:
// - Solo el organizador (Tito) puede eliminar elementos globales / de todos.
// - Cada participante puede eliminar únicamente lo que él propuso o aportó.
const DELETE_PERMISSIONS_CONFIG = {
  organizerOnlyGlobalDelete: true,
  allowSelfDeleteOwnContributions: true,
  organizerEmails: ["titorvc08@gmail.com", "roberto.vargas99@outlook.com"]
};

function isCurrentUserMatch(email, name) {
  if (!currentUser) return false;
  const myEmail = (currentUser.email || "").trim().toLowerCase();
  const myName = (currentUser.name || "").trim().toLowerCase();
  const targetEmail = (email || "").trim().toLowerCase();
  const targetName = (name || "").trim().toLowerCase();
  if (myEmail && targetEmail && myEmail === targetEmail) return true;
  if (!targetEmail && myName && targetName && myName === targetName) return true;
  return false;
}

function canDeleteEntity(entityType, entity, parentEntity = null) {
  if (!currentUser || !entity) return false;
  if (isAdminUser()) return true;
  if (!DELETE_PERMISSIONS_CONFIG.allowSelfDeleteOwnContributions) return false;

  switch (entityType) {
    case "collab": {
      if (entity.isCurated) return false;
      const authorNorm = (entity.author || "").trim().toLowerCase();
      if (!entity.authorEmail && (!authorNorm || authorNorm === "pus.io" || authorNorm === "posada chelem" || authorNorm === "todos")) {
        return false;
      }
      return isCurrentUserMatch(entity.authorEmail, entity.author);
    }
    case "subitem":
      if (isCurrentUserMatch(entity.addedByEmail, entity.addedByName)) return true;
      if (parentEntity && canDeleteEntity("collab", parentEntity)) return true;
      return false;
    case "car":
      return isCurrentUserMatch(entity.driverEmail, entity.driver);
    case "contestSubmission":
      return isCurrentUserMatch(entity.authorEmail, entity.authorName);
    case "rewardIdea":
      return isCurrentUserMatch(entity.authorEmail, entity.authorName);
    case "expense":
      return isCurrentUserMatch(entity.paidByEmail, entity.paidByName);
    case "boardGame":
      return isCurrentUserMatch(entity.addedByEmail, entity.addedByName);
    case "instagramReel":
      return isCurrentUserMatch(entity.addedByEmail, entity.addedByName);
    default:
      return false;
  }
}

let editingSubItem = null;
let movingSubItemState = null;

function openMoveSubItemModal(collabId, itemId) {
  if (!requireAuth()) return;
  const sourceCollab = collaborations.find(c => c.id === collabId);
  if (!sourceCollab) return;
  if (!canManagePlan(sourceCollab)) {
    showToast("Solo el creador o Tito (Admin) pueden mover este elemento.");
    return;
  }
  const item = sourceCollab.items.find(i => String(i.id) === String(itemId));
  if (!item) return;

  movingSubItemState = { collabId, itemId, mode: "existing" };

  const labelEl = document.getElementById("moveSubItemLabel");
  if (labelEl) {
    labelEl.innerHTML = `Mover <strong>"${item.name}"</strong> desde <em>${sourceCollab.title}</em>`;
  }

  const selectEl = document.getElementById("moveTargetCollabSelect");
  const otherCollabs = collaborations.filter(c => c.id !== collabId);
  if (selectEl) {
    if (otherCollabs.length > 0) {
      selectEl.innerHTML = otherCollabs
        .map(c => `<option value="${c.id}">${c.title} (${c.category})</option>`)
        .join("");
    } else {
      selectEl.innerHTML = `<option value="">No hay otras actividades aún</option>`;
    }
  }

  const titleInput = document.getElementById("moveNewCollabTitle");
  if (titleInput) titleInput.value = "";

  const catSelect = document.getElementById("moveNewCollabCategory");
  if (catSelect) {
    const isFood = (sourceCollab.category || "").toLowerCase().includes("comida") || (sourceCollab.category || "").toLowerCase().includes("bebida");
    catSelect.value = isFood ? "Comida y Bebida" : "Dinámica y Juegos";
  }

  toggleMoveSubItemMode(otherCollabs.length > 0 ? "existing" : "new");
  openModal("modalMoveSubItem");
}

function toggleMoveSubItemMode(mode) {
  if (movingSubItemState) movingSubItemState.mode = mode;

  const existingBtn = document.getElementById("moveModeExistingBtn");
  const newBtn = document.getElementById("moveModeNewBtn");
  const addBtn = document.getElementById("moveModeAdditionalBtn");
  const existingSec = document.getElementById("moveExistingSection");
  const newSec = document.getElementById("moveNewSection");
  const addSec = document.getElementById("moveAdditionalSection");

  if (existingBtn) existingBtn.classList.toggle("active", mode === "existing");
  if (newBtn) newBtn.classList.toggle("active", mode === "new");
  if (addBtn) addBtn.classList.toggle("active", mode === "additional");
  if (existingSec) existingSec.classList.toggle("hidden", mode !== "existing");
  if (newSec) newSec.classList.toggle("hidden", mode !== "new");
  if (addSec) addSec.classList.toggle("hidden", mode !== "additional");
}

function confirmMoveSubItem(e) {
  e.preventDefault();
  if (!movingSubItemState) return;

  const { collabId, itemId, mode } = movingSubItemState;
  const sourceCollab = collaborations.find(c => c.id === collabId);
  if (!sourceCollab) return;

  const itemIdx = sourceCollab.items.findIndex(i => String(i.id) === String(itemId));
  if (itemIdx === -1) return;

  if (mode === "existing") {
    const selectEl = document.getElementById("moveTargetCollabSelect");
    const targetId = selectEl ? Number(selectEl.value) : null;
    const targetCollab = collaborations.find(c => c.id === targetId);
    if (!targetCollab) {
      showToast("Selecciona una actividad destino o crea una nueva.");
      return;
    }

    const [movedItem] = sourceCollab.items.splice(itemIdx, 1);
    targetCollab.items.push(movedItem);
    expandedPlanIds.add(targetCollab.id);

    saveState();
    renderAll();
    closeModal("modalMoveSubItem");
    movingSubItemState = null;
    showToast(`Movido "${movedItem.name}" a ${targetCollab.title}`);
  } else if (mode === "additional") {
    const qtySelect = document.getElementById("moveAdditionalTargetQty");
    const targetQty = qtySelect ? Math.max(1, Number(qtySelect.value) || 2) : 2;
    const [movedItem] = sourceCollab.items.splice(itemIdx, 1);
    const existingClaimers = getItemClaimers(movedItem);

    additionalsList.push({
      id: "add_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
      name: movedItem.name,
      qtyHint: estimateConsumableFor13(movedItem.name) || `Meta: ${targetQty} pers. (13 invitados)`,
      targetQty,
      claimers: existingClaimers
    });

    saveState();
    renderAll();
    closeModal("modalMoveSubItem");
    movingSubItemState = null;
    showToast(`"${movedItem.name}" transferido a Adicionales`);
  } else {
    const titleInput = document.getElementById("moveNewCollabTitle");
    const catSelect = document.getElementById("moveNewCollabCategory");
    const stageSelect = document.getElementById("moveNewCollabStage");

    const newTitle = titleInput ? titleInput.value.trim() : "";
    if (!newTitle) {
      showToast("Escribe un nombre para la nueva actividad.");
      if (titleInput) titleInput.focus();
      return;
    }

    const [movedItem] = sourceCollab.items.splice(itemIdx, 1);
    const newCollab = {
      id: Date.now(),
      title: newTitle.charAt(0).toUpperCase() + newTitle.slice(1),
      category: catSelect ? catSelect.value : "Comida y Bebida",
      stage: stageSelect ? stageSelect.value : "stage2",
      author: currentUser ? currentUser.name : "Anfitrión",
      authorEmail: currentUser ? currentUser.email : "",
      items: [movedItem]
    };

    collaborations.unshift(newCollab);
    expandedPlanIds.add(newCollab.id);

    saveState();
    renderAll();
    closeModal("modalMoveSubItem");
    movingSubItemState = null;
    showToast(`Creada "${newCollab.title}" con "${movedItem.name}"`);
  }
}

function canManagePlan(collab) {
  return canDeleteEntity("collab", collab);
}

function startEditSubItem(collabId, itemId) {
  editingSubItem = { collabId, itemId };
  renderAll();
  setTimeout(() => {
    const input = document.getElementById(`editSubItemInput_${collabId}_${itemId}`);
    if (input) {
      input.focus();
      input.select();
    }
  }, 40);
}

function cancelEditSubItem() {
  editingSubItem = null;
  renderAll();
}

function saveEditSubItem(collabId, itemId) {
  const input = document.getElementById(`editSubItemInput_${collabId}_${itemId}`);
  if (!input) return;
  const newName = input.value.trim();
  if (!newName) {
    showToast("El nombre no puede estar vacío.");
    return;
  }

  const collab = collaborations.find(c => c.id === collabId);
  if (!collab) return;
  if (!canManagePlan(collab)) {
    showToast("Solo el creador o Tito (Admin) pueden modificar este elemento.");
    return;
  }

  const item = collab.items.find(i => String(i.id) === String(itemId));
  if (!item) return;

  item.name = newName.charAt(0).toUpperCase() + newName.slice(1);
  editingSubItem = null;
  saveState();
  renderAll();
  showToast("Elemento actualizado");
}

function deleteSubItem(collabId, itemId) {
  if (!requireAuth()) return;
  const collab = collaborations.find(c => String(c.id) === String(collabId));
  if (!collab) return;
  const itemIndex = collab.items.findIndex(i => String(i.id) === String(itemId));
  if (itemIndex === -1) return;
  const item = collab.items[itemIndex];

  if (!canDeleteEntity("subitem", item, collab)) {
    showToast("Solo Tito (organizador) puede eliminar insumos generales. Tú solo puedes eliminar los que agregaste.");
    return;
  }

  const itemName = item.name;
  collab.items.splice(itemIndex, 1);
  if (editingSubItem && editingSubItem.collabId === collabId && editingSubItem.itemId === itemId) {
    editingSubItem = null;
  }

  saveState();
  renderAll();
  showToast(`Elemento eliminado: ${itemName}`);
}

function createPlanCardElement(collab, catClass) {
  const claimedCount = collab.items.filter(i => getItemClaimers(i).length > 0).length;
  const totalCount = collab.items.length;
  const isComplete = totalCount > 0 && claimedCount === totalCount;
  const hasVolunteers = claimedCount > 0;
  const canManage = canManagePlan(collab);
  const isMine = canManage;
  const isExpanded = expandedPlanIds.has(collab.id);

  const isFood = (collab.category || "").toLowerCase().includes("comida") || (collab.category || "").toLowerCase().includes("bebida");
  const itemsNoun = isFood ? "ingredientes" : "cosas necesarias";
  const addItemPlaceholder = isFood ? "+ Sumar otro ingrediente o insumo..." : "+ Sumar otra cosa o tarea necesaria...";
  const addBtnLabel = isFood ? "Sumar" : "Agregar";

  const vibe = getCollabVibeTier(claimedCount, totalCount);

  const card = document.createElement("div");
  card.id = `planCard_${collab.id}`;
  card.className = `plan-item-card ${catClass} ${vibe.tier} ${isComplete ? 'is-complete' : (hasVolunteers ? 'has-traction' : '')} ${isExpanded ? 'is-expanded' : 'is-collapsed'}`;

  let itemsHtml = "";
  const visibleItems = (collab.items || []).filter(item => {
    const claimers = getItemClaimers(item);
    if (itemResponsibilityFilter === "unclaimed") return claimers.length === 0;
    if (itemResponsibilityFilter === "mine") {
      if (!currentUser) return false;
      return claimers.some(c =>
        (c.email && c.email.toLowerCase() === currentUser.email.toLowerCase()) ||
        (c.name && c.name.toLowerCase() === currentUser.name.toLowerCase())
      );
    }
    return true;
  });

  if (visibleItems.length === 0 && itemResponsibilityFilter !== "all") {
    itemsHtml = `<div style="font-size:0.78rem; color:var(--ink-muted); padding:8px 4px;">Sin insumos en este filtro.</div>`;
  }

  visibleItems.forEach(item => {
    const claimers = getItemClaimers(item);
    const isClaimed = claimers.length > 0;
    const isMineClaim = Boolean(
      currentUser &&
      claimers.some(c =>
        (c.email && c.email.toLowerCase() === currentUser.email.toLowerCase()) ||
        (c.name && c.name.toLowerCase() === currentUser.name.toLowerCase())
      )
    );
    const canJoinShared = isComplete && isClaimed && !isMineClaim;
    const firstClaimer = claimers[0] || null;
    const ownerObj = firstClaimer
      ? attendeesList.find(u => u.email.toLowerCase() === (firstClaimer.email || "").toLowerCase())
      : null;
    const miniSvg = ownerObj ? renderRobotSVG(ownerObj.robot, null, null, true) : "";
    const claimersLabel = claimers.map(c => c.name).join(" + ");
    const isEditing = editingSubItem && editingSubItem.collabId === collab.id && String(editingSubItem.itemId) === String(item.id);
    const nonEdible = isNonEdibleItem(item);

    if (isEditing) {
      itemsHtml += `
        <div class="task-row is-editing-subitem">
          <form class="edit-subitem-form" onsubmit="event.preventDefault(); saveEditSubItem(${collab.id}, '${item.id}');">
            <input type="text" id="editSubItemInput_${collab.id}_${item.id}" class="edit-subitem-input" value="${item.name.replace(/"/g, '&quot;')}" required />
            <div class="edit-subitem-actions">
              <button type="submit" class="btn-subitem-icon save" title="Guardar cambios">✔</button>
              <button type="button" class="btn-subitem-icon cancel" onclick="cancelEditSubItem()" title="Cancelar">✕</button>
            </div>
          </form>
        </div>
      `;
    } else {
      const canDelThisItem = canDeleteEntity("subitem", item, collab);
      const manageControls = canManage ? `
        <div class="subitem-manage-btns">
          <button type="button" class="subitem-btn-icon move" onclick="openMoveSubItemModal(${collab.id}, '${item.id}')" title="Mover a otra actividad o crear una nueva">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
          </button>
          <button type="button" class="subitem-btn-icon edit" onclick="startEditSubItem(${collab.id}, '${item.id}')" title="Modificar este elemento">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button type="button" class="subitem-btn-icon delete" onclick="deleteSubItem(${collab.id}, '${item.id}')" title="Eliminar este elemento">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </div>
      ` : (canDelThisItem ? `
        <div class="subitem-manage-btns">
          <button type="button" class="subitem-btn-icon delete" onclick="deleteSubItem(${collab.id}, '${item.id}')" title="Eliminar el elemento que agregaste">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </div>
      ` : "");

      const assigneeTooltip = isMineClaim
        ? `Asignado a ${claimersLabel}. Clic para salirte de este insumo.`
        : (canJoinShared
            ? `Asignado a ${claimersLabel}. Todos los insumos están cubiertos: clic para sumarte.`
            : `Asignado a ${claimersLabel}. Cubre primero los insumos libres para poder sumarte.`);

      const portionHint = isFood && !nonEdible ? estimateConsumableFor13(item.name) : "";
      const nonEdibleBadge = nonEdible
        ? `<span class="badge-non-edible" title="Equipo, montaje o participación: no cuenta como gasto ($0 MXN)">Sin costo &bull; $0</span>`
        : "";
      const toggleEdibleBtn = `<button type="button" class="btn-toggle-non-edible" onclick="toggleItemNonEdible(${collab.id}, '${item.id}')" title="${nonEdible ? 'Marcar como gasto/comestible (con costo)' : 'Marcar sin costo: equipo, montaje o participación ($0 MXN)'}">${nonEdible ? '$+' : '$0'}</button>`;

      itemsHtml += `
        <div class="task-row ${isClaimed ? 'claimed' : ''}">
          <div class="task-info-wrap">
            <div class="task-name-block">
              <span class="task-name">${item.name}</span>
              ${nonEdibleBadge}
              ${portionHint ? `<span class="portion-hint-badge">${portionHint}</span>` : ''}
              ${toggleEdibleBtn}
            </div>
            ${manageControls}
          </div>
          ${
            isClaimed
              ? `<div class="task-assignee-wrap">
                   <button type="button" class="task-assignee ${claimers.length > 1 ? 'is-shared' : ''} ${isMineClaim ? 'is-mine-claim' : ''}" onclick="toggleClaimItem(${collab.id}, '${item.id}')" title="${assigneeTooltip}">
                     <span class="task-assignee-icon">${miniSvg}</span>
                     <span>${claimersLabel}</span>
                   </button>
                   ${canJoinShared ? `<button type="button" class="task-join-btn" onclick="toggleClaimItem(${collab.id}, '${item.id}')" title="Todos los insumos están cubiertos. ¡Súmate para compartir este!">+ Sumarme</button>` : ''}
                 </div>`
              : `<button type="button" class="claim-btn" onclick="toggleClaimItem(${collab.id}, '${item.id}')">
                   Yo lo llevo
                 </button>`
          }
        </div>
      `;
    }
  });

  const isGrowing = activeGrowPlanId === collab.id;
  const lower = (collab.title + " " + collab.category).toLowerCase();
  let growthKey = "default";
  if (lower.includes("pastor") || lower.includes("taco")) growthKey = "pastor";
  else if (lower.includes("asado") || lower.includes("carne")) growthKey = "asado";
  else if (lower.includes("hamburguesa") || lower.includes("burger")) growthKey = "hamburguesa";
  else if (lower.includes("ceviche") || lower.includes("aguachile")) growthKey = "ceviche";
  else if (lower.includes("smash") || lower.includes("mario") || lower.includes("torneo")) growthKey = "smash";
  else if (lower.includes("hielera") || lower.includes("bebida") || lower.includes("cerveza")) growthKey = "bebida";

  const pool = SMART_GROWTH_SUGGESTIONS[growthKey] || SMART_GROWTH_SUGGESTIONS.default;
  const available = pool.filter(p => !collab.items.some(i => i.name.toLowerCase() === p.toLowerCase())).slice(0, 3);

  const stageLabels = {
    stage1: "Sábado Tarde (Llegada)",
    stage2: "Sábado Noche (Cena & Juegos)",
    stage3: "Domingo Mañana / Mediodía"
  };
  const stageName = stageLabels[collab.stage] || "Posada";

  // Puntitos indicadores de progreso estilo coche
  let dotsHtml = "";
  const maxDots = Math.min(totalCount, 8);
  for (let idx = 0; idx < maxDots; idx++) {
    const isTaken = idx < claimedCount;
    dotsHtml += `<span class="plan-seat-dot ${isTaken ? 'dot-taken' : 'dot-free'}"></span>`;
  }
  if (totalCount > 8) {
    dotsHtml += `<span style="font-size:0.68rem; font-weight:700; margin-left:2px; opacity:0.8;">+${totalCount - 8}</span>`;
  }

  const deleteVotes = Array.isArray(collab.deleteVotes) ? collab.deleteVotes : [];
  const activeCount = Math.max(1, (attendeesList || []).filter(u => u.attendance !== "declined").length);
  const majorityNeeded = Math.floor(activeCount / 2) + 1;
  const hasVotedDelete = Boolean(
    currentUser &&
    deleteVotes.some(e => e.toLowerCase() === (currentUser.email || "").toLowerCase())
  );
  const showVoteDeleteBar = !canManage;

  const votes = Array.isArray(collab.votes) ? collab.votes : [];
  const hasVotedPlan = Boolean(
    currentUser &&
    votes.some(e => (e || "").toLowerCase() === (currentUser.email || "").toLowerCase())
  );
  const autoExpandByFilter = itemResponsibilityFilter !== "all" && visibleItems.length > 0;
  const effectiveExpanded = isExpanded || autoExpandByFilter;

  card.className = `plan-item-card ${catClass} ${vibe.tier} ${isComplete ? 'is-complete' : (hasVolunteers ? 'has-traction' : '')} ${effectiveExpanded ? 'is-expanded' : 'is-collapsed'}`;

  card.innerHTML = `
    ${isMine ? `<button type="button" class="plan-delete-corner-btn" onclick="event.stopPropagation(); deleteCollab('${collab.id}')" title="Eliminar este plan">&times;</button>` : ''}
    
    <!-- Encabezado compacto / interactivo -->
    <div class="plan-card-head" onclick="togglePlanCollapse(${collab.id})" title="Clic para expandir o contraer">
      <div class="plan-head-left-info">
        <div class="plan-card-tags-row">
          <span class="plan-cat-pill">${collab.category}</span>
          <span class="plan-stage-pill">&bull; ${stageName}</span>
          <button type="button" class="btn-vote-collab ${hasVotedPlan ? 'is-voted' : ''}" onclick="event.stopPropagation(); toggleVoteCollab(${collab.id})" title="${hasVotedPlan ? 'Quitar tu voto' : 'Votar por esta actividad'}">
            &#9650; ${votes.length}
          </button>
        </div>
        <h4 class="plan-card-title">${collab.title}</h4>
        <div class="plan-card-author">Propuesto por ${collab.author}</div>
      </div>
      <div class="plan-head-right-status">
        <span class="plan-vibe-pill ${vibe.tier}">${vibe.label} &bull; ${claimedCount}/${totalCount}</span>
        <div class="plan-progress-dots">
          ${dotsHtml}
        </div>
        <span class="plan-expand-cta-pill">
          <span>${effectiveExpanded ? "Ocultar" : `Insumos (${totalCount})`}</span>
          <svg class="chevron-expand-icon ${effectiveExpanded ? 'rotated' : ''}" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </span>
      </div>
    </div>

    <!-- Cuerpo expandible con los insumos/tareas completas -->
    <div class="plan-body-collapsible ${effectiveExpanded ? 'open' : 'closed'}">
      <div class="plan-insumos-list">
        ${itemsHtml}
      </div>

      <form class="add-subitem-row" onsubmit="addCustomSubItem(event, ${collab.id})">
        <input type="text" class="add-subitem-input" placeholder="${addItemPlaceholder}" required>
        <button type="submit" class="btn btn-sm">${addBtnLabel}</button>
      </form>

      <div class="ai-grow-bar">
        <div class="plan-footer-actions-row">
          <button type="button" class="ai-grow-trigger" onclick="toggleGrowPlan(${collab.id})">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
            <span>${isGrowing ? 'Ocultar sugerencias pus.io' : 'Desarrollar esta idea con <strong>pus.io</strong>'}</span>
          </button>
          ${
            canManage
              ? `<button type="button" class="vote-delete-plan-btn" onclick="deleteCollab('${collab.id}')" title="Eliminar esta actividad definitivamente">
                   Eliminar actividad
                 </button>`
              : ``
          }
        </div>
        ${
          isGrowing
            ? `<div class="ai-grow-suggestions">
                 <span style="font-size:0.75rem; color:var(--ink-secondary); font-weight:600;">Sugerencias para sumar en 1 clic:</span>
                 ${
                   available.length > 0
                     ? available.map(sug => `
                         <button type="button" class="ai-suggestion-chip" onclick="addSuggestedItemToCollab(${collab.id}, '${sug.replace(/'/g, "\'")}')">
                           <span>+</span> <span>${sug}</span>
                         </button>
                       `).join("")
                     : `<span style="font-size:0.75rem; color:var(--ink-muted);">Plan completo con los elementos clave.</span>`
                 }
               </div>`
            : ""
        }
      </div>
    </div>
  `;

  return card;
}

let draggedTimelineCollabId = null;

function handleTimelineDragStart(e, collabId) {
  draggedTimelineCollabId = collabId;
  if (e.dataTransfer) {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", String(collabId));
  }
  if (e.currentTarget) {
    e.currentTarget.classList.add("is-dragging");
  }
}

function handleTimelineDragEnd(e) {
  if (e.currentTarget) {
    e.currentTarget.classList.remove("is-dragging");
  }
  document.querySelectorAll(".timeline-stage-card.is-drop-target").forEach(el => el.classList.remove("is-drop-target"));
  draggedTimelineCollabId = null;
}

function handleTimelineDragOver(e) {
  e.preventDefault();
  if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
  if (e.currentTarget) e.currentTarget.classList.add("is-drop-target");
}

function handleTimelineDragLeave(e) {
  if (e.currentTarget && !e.currentTarget.contains(e.relatedTarget)) {
    e.currentTarget.classList.remove("is-drop-target");
  }
}

function handleTimelineDrop(e, targetStage) {
  e.preventDefault();
  if (e.currentTarget) e.currentTarget.classList.remove("is-drop-target");
  const rawId = draggedTimelineCollabId || (e.dataTransfer ? Number(e.dataTransfer.getData("text/plain")) : null);
  if (!rawId) return;
  changeCollabStageQuick(rawId, targetStage);
}

function changeCollabStageQuick(collabId, newStage) {
  const collab = collaborations.find(c => String(c.id) === String(collabId));
  if (!collab) return;
  collab.stage = newStage;
  collab.stageOrder = Date.now();
  saveState(true);
  renderAll();
  const labels = {
    stage1: "Sábado Tarde",
    stage2: "Sábado Noche",
    stage3: "Domingo Mañana / Mediodía"
  };
  showToast(`"${collab.title}" movido a ${labels[newStage] || newStage}`);
}

function renderDynamicTimeline() {
  const s1 = document.getElementById("timelineStage1");
  const s2 = document.getElementById("timelineStage2");
  const s3 = document.getElementById("timelineStage3");

  if (!s1 || !s2 || !s3) return;

  s1.innerHTML = "";
  s2.innerHTML = "";
  s3.innerHTML = "";

  const buckets = { stage1: [], stage2: [], stage3: [] };

  collaborations.forEach((collab, idx) => {
    let targetStage = collab.stage || null;
    const lower = (collab.title + " " + collab.category).toLowerCase();

    if (!targetStage) {
      if (lower.includes("desayuno") || lower.includes("chilaquil") || lower.includes("café") || lower.includes("domingo") || lower.includes("despedida") || lower.includes("salida")) {
        targetStage = "stage3";
      } else if (lower.includes("ceviche") || lower.includes("bienvenida") || lower.includes("llegada") || lower.includes("playa") || lower.includes("voleibol") || lower.includes("tarde")) {
        targetStage = "stage1";
      } else {
        targetStage = "stage2";
      }
    }
    if (!buckets[targetStage]) targetStage = "stage2";
    buckets[targetStage].push({ collab, order: collab.stageOrder || idx });
  });

  const containers = { stage1: s1, stage2: s2, stage3: s3 };
  const emptyHints = {
    stage1: {
      text: "Arrastra aquí actividades para el Sábado por la tarde",
      cta: "+ Proponer plan de playa / llegada",
      prompt: "Ceviche frente al mar"
    },
    stage2: {
      text: "Arrastra aquí planes para el Sábado por la noche",
      cta: "+ Proponer cena o dinámica nocturna",
      prompt: "Tacos al pastor / Taquiza"
    },
    stage3: {
      text: "Arrastra aquí desayuno o planes del Domingo",
      cta: "+ Proponer desayuno del domingo",
      prompt: "Chilaquiles y café para desayuno del domingo"
    }
  };

  Object.keys(buckets).forEach(stageKey => {
    const list = buckets[stageKey].sort((a, b) => a.order - b.order);
    const container = containers[stageKey];
    if (list.length === 0) {
      const h = emptyHints[stageKey];
      container.innerHTML = `
        <div class="empty-stage-hint is-interactive-stage-empty">
          <span>${h.text}</span>
          <button type="button" class="btn-stage-empty-cta" onclick="handlePusioMessage('${h.prompt.replace(/'/g, "\\'")}')">${h.cta}</button>
        </div>
      `;
      return;
    }

    list.forEach(({ collab }) => {
      const items = collab.items || [];
      const claimedCount = items.filter(i => getItemClaimers(i).length > 0).length;
      const totalCount = items.length;
      const pct = totalCount > 0 ? Math.round((claimedCount / totalCount) * 100) : 0;
      const isComplete = totalCount > 0 && claimedCount === totalCount;
      const isPromoted = claimedCount > 0;
      const statusLabel = isComplete ? "Listo" : (isPromoted ? `${pct}% cubierto` : "Por empezar");

      const isFood = (collab.category || "").toLowerCase().includes("comida") || (collab.category || "").toLowerCase().includes("bebida");
      const kind = isFood ? "food" : "activity";

      // Recolectar participantes únicos que apartaron insumos en esta actividad
      const uniqueClaimers = [];
      const seenKeys = new Set();
      items.forEach(it => {
        getItemClaimers(it).forEach(cl => {
          const k = (cl.email || cl.name || "").toLowerCase();
          if (!k || seenKeys.has(k)) return;
          seenKeys.add(k);
          const matched = (attendeesList || []).find(a =>
            (cl.email && a.email && a.email.toLowerCase() === cl.email.toLowerCase()) ||
            (cl.name && a.name && a.name.toLowerCase() === cl.name.toLowerCase())
          );
          uniqueClaimers.push({ name: matched ? matched.name : cl.name, email: matched ? matched.email : (cl.email || cl.name), robot: matched ? matched.robot : null });
        });
      });

      const avatarsHtml = uniqueClaimers.length > 0
        ? `<div class="tl-avatars-stack" title="Clic para ver aportes de cada participante">
            ${uniqueClaimers.slice(0, 4).map(u => {
              const uKey = (u.email || u.name || "").replace(/'/g, "\\'");
              return u.robot
                ? `<button type="button" class="tl-mini-bot" onclick="event.stopPropagation(); openMemberSummaryModal('${uKey}')" title="Ver resumen de ${u.name}">${renderRobotSVG(u.robot, null, null, true)}</button>`
                : `<button type="button" class="tl-mini-init" onclick="event.stopPropagation(); openMemberSummaryModal('${uKey}')" title="Ver resumen de ${u.name}">${(u.name || "?").slice(0, 1).toUpperCase()}</button>`;
            }).join("")}
            ${uniqueClaimers.length > 4 ? `<span class="tl-mini-more">+${uniqueClaimers.length - 4}</span>` : ""}
          </div>`
        : "";

      const row = document.createElement("div");
      row.className = `timeline-plan-row timeline-draggable-card tl-atmo-card is-${kind} ${isComplete ? "is-complete" : (isPromoted ? "is-promoted" : "")}`;
      row.draggable = true;
      row.ondragstart = (ev) => handleTimelineDragStart(ev, collab.id);
      row.ondragend = (ev) => handleTimelineDragEnd(ev);

      row.innerHTML = `
        <div class="timeline-drag-handle" title="Mantén presionado y arrastra para mover de horario">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <circle cx="5" cy="3.5" r="1.4"/><circle cx="11" cy="3.5" r="1.4"/>
            <circle cx="5" cy="8" r="1.4"/><circle cx="11" cy="8" r="1.4"/>
            <circle cx="5" cy="12.5" r="1.4"/><circle cx="11" cy="12.5" r="1.4"/>
          </svg>
        </div>
        <div class="tl-atmo-icon">${getItemVisualIconSvg(collab.title, kind)}</div>
        <div class="timeline-plan-info">
          <div class="tl-title-row">
            <button type="button" class="timeline-plan-title tl-title-jump" onclick="jumpToPlanFromTimeline(${collab.id})" title="Ir a esta actividad en ¿Qué haremos?">${collab.title}</button>
            <span class="tl-cat-tag is-${kind}">${isFood ? "Comida" : "Dinámica"}</span>
          </div>
          <div class="tl-meta-row">
            <span class="timeline-plan-meta">Propuesto por ${collab.author}${totalCount > 0 ? ` &bull; ${claimedCount}/${totalCount} insumos` : ""}</span>
            ${avatarsHtml}
          </div>
          ${totalCount > 0 ? `<div class="tl-progress-track"><div class="tl-progress-fill" style="width:${pct}%;"></div></div>` : ""}
        </div>
        <div class="timeline-plan-controls">
          <span class="timeline-plan-pill ${isComplete ? "complete-badge" : (isPromoted ? "promoted-badge" : "")}">${statusLabel}</span>
          <select class="timeline-stage-quick-select" aria-label="Cambiar horario" title="Mover a otro horario" onchange="changeCollabStageQuick(${collab.id}, this.value)">
            <option value="stage1" ${stageKey === "stage1" ? "selected" : ""}>Sáb. Tarde</option>
            <option value="stage2" ${stageKey === "stage2" ? "selected" : ""}>Sáb. Noche</option>
            <option value="stage3" ${stageKey === "stage3" ? "selected" : ""}>Dom. Mañana</option>
          </select>
        </div>
      `;
      container.appendChild(row);
    });
  });
}

function requireAuth() {
  if (!currentUser) {
    openModal("modalAuth");
    showToast("Inicia sesión con tu correo y PIN para interactuar");
    return false;
  }
  return true;
}

function toggleClaimItem(collabId, itemId) {
  if (!requireAuth()) return;

  const collab = collaborations.find(c => c.id === collabId);
  if (!collab) return;
  const item = collab.items.find(i => String(i.id) === String(itemId));
  if (!item) return;

  const claimers = getItemClaimers(item);
  const myEmail = (currentUser.email || "").toLowerCase();
  const myName = (currentUser.name || "").toLowerCase();
  const existingIdx = claimers.findIndex(c =>
    (c.email && c.email.toLowerCase() === myEmail) ||
    (c.name && c.name.toLowerCase() === myName)
  );

  let didClaim = false;
  if (existingIdx !== -1) {
    claimers.splice(existingIdx, 1);
    syncItemClaimFields(item, claimers);
    showToast(`Liberaste: ${item.name}`);
  } else if (claimers.length === 0) {
    claimers.push({ name: currentUser.name, email: currentUser.email });
    syncItemClaimFields(item, claimers);
    didClaim = true;
    showToast(`${currentUser.name} se encarga de: ${item.name}`);
  } else {
    const allCovered = collab.items.every(i => getItemClaimers(i).length > 0);
    if (!allCovered) {
      showToast("Primero cubre los insumos disponibles de esta actividad antes de sumarte a uno ya tomado.");
      return;
    }
    claimers.push({ name: currentUser.name, email: currentUser.email });
    syncItemClaimFields(item, claimers);
    didClaim = true;
    showToast(`${currentUser.name} se sumó a: ${item.name}`);
  }

  saveState();
  renderAll();
  if (didClaim) {
    triggerReactiveButton(`[data-claim-key="collab:${collabId}:${itemId}"]`, "pop");
  }
}

function addCustomSubItem(e, collabId) {
  e.preventDefault();
  if (!requireAuth()) return;

  const input = e.target.querySelector("input");
  const val = input.value.trim();
  if (!val) return;

  const collab = collaborations.find(c => c.id === collabId);
  if (!collab) return;

  collab.items.push({
    id: "item_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
    name: val.charAt(0).toUpperCase() + val.slice(1),
    claimedBy: null,
    claimedByEmail: null,
    addedByEmail: currentUser.email || "",
    addedByName: currentUser.name || ""
  });

  input.value = "";
  saveState();
  renderAll();
  showToast(`Insumo sumado a ${collab.title}`);
}

let lastDeletedPlanCache = null;

function deleteCollab(collabId) {
  if (!requireAuth()) return;
  const targetIdx = collaborations.findIndex(c => String(c.id) === String(collabId));
  if (targetIdx === -1) return;
  const targetPlan = collaborations[targetIdx];

  if (!canDeleteEntity("collab", targetPlan)) {
    showToast("Solo Tito (organizador) puede eliminar actividades de todos. Tú solo puedes eliminar las que propusiste.");
    return;
  }

  const removedPlan = collaborations[targetIdx];
  collaborations.splice(targetIdx, 1);
  saveState(true);
  renderAll();

  lastDeletedPlanCache = {
    plan: removedPlan,
    index: targetIdx
  };

  showToast("Actividad eliminada", "Deshacer", () => {
    if (!lastDeletedPlanCache) return;
    const { plan, index } = lastDeletedPlanCache;
    const insertAt = Math.min(index, collaborations.length);
    collaborations.splice(insertAt, 0, plan);
    lastDeletedPlanCache = null;
    saveState(true);
    renderAll();
    showToast("Actividad restaurada");
  }, 7000);
}

function voteDeleteCollab(collabId) {
  if (!requireAuth()) return;
  if (DELETE_PERMISSIONS_CONFIG.organizerOnlyGlobalDelete && !isAdminUser()) {
    showToast("Solo Tito (organizador) puede eliminar actividades generales. Tú puedes eliminar únicamente lo que propusiste.");
    return;
  }
  const targetIdx = collaborations.findIndex(c => String(c.id) === String(collabId));
  if (targetIdx === -1) return;
  const collab = collaborations[targetIdx];

  if (!Array.isArray(collab.deleteVotes)) {
    collab.deleteVotes = [];
  }

  const myEmail = (currentUser.email || "").toLowerCase();
  const existingIdx = collab.deleteVotes.findIndex(e => e.toLowerCase() === myEmail);

  if (existingIdx !== -1) {
    collab.deleteVotes.splice(existingIdx, 1);
    saveState(true);
    renderAll();
    showToast("Retiraste tu voto para eliminar esta actividad.");
    return;
  }

  collab.deleteVotes.push(myEmail);
  const activeCount = Math.max(1, (attendeesList || []).filter(u => u.attendance !== "declined").length);
  const majorityNeeded = Math.floor(activeCount / 2) + 1;

  if (collab.deleteVotes.length >= majorityNeeded) {
    collaborations.splice(targetIdx, 1);
    saveState(true);
    renderAll();
    showToast(`"${collab.title}" eliminada por mayoría de votos (${majorityNeeded}/${activeCount}).`);
  } else {
    saveState(true);
    renderAll();
    showToast(`Solicitud registrada (${collab.deleteVotes.length}/${majorityNeeded} votos para eliminar).`);
  }
}

function handlePusioMessage(rawText) {
  if (!requireAuth()) return;
  const text = rawText.trim();
  if (!text) return;

  // Detectar enlaces de Instagram / TikTok y agregarlos directo a "Dinámicas de Instagram"
  const urlMatches = text.match(/https?:\/\/(?:www\.)?(?:instagram\.com|instagr\.am|tiktok\.com|vm\.tiktok\.com)\/[^\s]+/gi);
  if (urlMatches && urlMatches.length > 0 && typeof ingestInstagramLinksViaPusio === "function") {
    ingestInstagramLinksViaPusio(urlMatches, text);
    return;
  }

  const plan = decomposeProposalIntoTasks(text);
  if (!plan.isActionable) {
    showToast(plan.reply);
    return;
  }

  const inferred = typeof inferActivitySchedule === "function"
    ? inferActivitySchedule(plan.title, plan.category)
    : { stage: plan.stage || "stage2", approxTime: "20:00" };

  // En lugar de guardar directo al tablero general, lo dejamos como propuesta en preview
  pendingPlanProposal = {
    title: plan.title,
    category: plan.category,
    stage: inferred.stage || plan.stage || "stage2",
    approxTime: inferred.approxTime || "20:00",
    items: [...plan.items]
  };

  renderInlineRecentPlan();

  // Scroll suave al preview justo bajo el input en cualquier pantalla si es necesario
  const inlineSlot = document.getElementById("pusioInlineRecentPlan");
  if (inlineSlot) {
    inlineSlot.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  showToast(`Propuesta generada para: ${plan.title}`);
}

function decomposeProposalIntoTasks(text) {
  const lower = text.toLowerCase();

  if ((lower.startsWith("cuándo") || lower.startsWith("cuando") || lower.startsWith("dónde") || lower.startsWith("donde")) && text.includes("?")) {
    return {
      isActionable: false,
      reply: "La posada es el sábado 19 de diciembre de 2026 en la casa de Reyvell en Chelem. Escribe qué te gustaría comer o hacer para armar la lista."
    };
  }

  if (lower.includes("nacho") && lower.includes("pastor")) {
    return {
      isActionable: true,
      title: "Nachos de pastor",
      category: "Comida",
      stage: "stage2",
      items: [
        "Carne al pastor (1.5 kg)",
        "Totopos / Tostadas (3 bolsas)",
        "Queso para fundir y jalapeños",
        "Guacamole, cilantro y cebolla",
        "Charolas de aluminio y servilletas"
      ]
    };
  }

  if (lower.includes("nacho")) {
    return {
      isActionable: true,
      title: "Nachos preparados",
      category: "Comida",
      stage: "stage1",
      items: [
        "Totopos / Tostadas grandes",
        "Carne o arrachera picada",
        "Queso para fundir",
        "Guacamole y pico de gallo",
        "Chiles jalapeños y charolas"
      ]
    };
  }

  if (lower.includes("pastor") || lower.includes("taco") || lower.includes("taquiza")) {
    return {
      isActionable: true,
      title: "Tacos al pastor / Taquiza",
      category: "Comida",
      stage: "stage2",
      items: [
        "Carne al pastor / bistec (2 kg)",
        "Tortillas taqueras y piña",
        "Cilantro, cebolla picada y limones",
        "Salsas (verde, roja y habanero)",
        "Platos y servilletas"
      ]
    };
  }

  if (lower.includes("hamburguesa") || lower.includes("burger")) {
    return {
      isActionable: true,
      title: "Hamburguesas al carbón",
      category: "Comida",
      stage: "stage2",
      items: [
        "Carne para hamburguesa y tocino",
        "Pan para hamburguesa y queso americano",
        "Lechuga, tomate, cebolla y pepinillos",
        "Aderezos y papas",
        "Carbón e iniciador de fuego"
      ]
    };
  }

  if (lower.includes("asado") || lower.includes("carne asada") || lower.includes("parrillada")) {
    return {
      isActionable: true,
      title: "Carne asada en la terraza",
      category: "Comida",
      stage: "stage2",
      items: [
        "Cortes de carne para asar",
        "Chorizo, queso y cebollitas",
        "Tortillas, guacamole y limones",
        "Carbón (2 bolsas) e iniciador",
        "Desechables y salsas"
      ]
    };
  }

  if (lower.includes("ceviche") || lower.includes("aguachile") || lower.includes("marisco")) {
    return {
      isActionable: true,
      title: lower.includes("aguachile") ? "Aguachile playero" : "Ceviche frente al mar",
      category: "Comida",
      stage: "stage1",
      items: [
        "Camarón / pescado fresco limpio",
        "Limones (1 kg)",
        "Pepino, cebolla morada, cilantro y chile",
        "Tostadas y galletas saladas",
        "Aguacates y salsa marisquera"
      ]
    };
  }

  if (lower.includes("smash") || lower.includes("mario kart") || lower.includes("switch") || lower.includes("torneo")) {
    const gameName = lower.includes("mario") ? "Torneo de Mario Kart" : "Torneo de Super Smash Bros";
    return {
      isActionable: true,
      title: gameName,
      category: "Actividad",
      stage: "stage3",
      items: [
        "Consola Nintendo Switch con el juego",
        "Dock, cable HDMI y proyector / TV",
        "Controles extra (mínimo 4 mandos)",
        "Extensión eléctrica y multicontacto",
        "Botanas para las retas"
      ]
    };
  }

  if (lower.includes("hielera") || lower.includes("bebida") || lower.includes("cerveza") || lower.includes("hielo") || lower.includes("refresco")) {
    return {
      isActionable: true,
      title: "Hieleras y bebidas",
      category: "Comida",
      stage: "stage1",
      items: [
        "Hielera grande",
        "Bolsas de hielo (4 bolsas)",
        "Refrescos, agua mineral y jugos",
        "Cervezas / bebidas del grupo",
        "Vasos grandes y limones"
      ]
    };
  }

  let cleanTitle = text
    .replace(/^(quiero comer|quiero hacer|quiero|propongo|sugiero|hay que|vamos a|hacer|armar|llevar|organizar)\s+/i, "")
    .trim();

  cleanTitle = cleanTitle.charAt(0).toUpperCase() + cleanTitle.slice(1);
  if (cleanTitle.endsWith(".")) cleanTitle = cleanTitle.slice(0, -1);

  const deducedCat = typeof classifyCollabCategory === "function"
    ? classifyCollabCategory(cleanTitle, [])
    : (lower.includes("comer") || lower.includes("cena") || lower.includes("pizza") || lower.includes("carne") ? "Comida y Bebida" : "Dinámica y Juegos");
  const isFood = deducedCat.toLowerCase().includes("comida");
  const isMorning = /desayun|chilaquil|hot\s*cake|waffle|caf[eé]|domingo|ma[ñn]ana|piscina|alberca/.test(lower);
  const isLateNight = /terror|fogata|trasnoche|madrugada|pel[ií]cula/.test(lower);
  const isAfternoon = /llegada|bienvenida|playa|ceviche|almuerz|tarde|atardecer/.test(lower);

  let deducedStage = "stage2";
  if (isMorning) deducedStage = "stage3";
  else if (isLateNight) deducedStage = "stage2b";
  else if (isAfternoon) deducedStage = "stage1";

  return {
    isActionable: true,
    title: cleanTitle,
    category: deducedCat,
    stage: deducedStage,
    items: isFood
      ? [
          `Ingrediente principal para ${cleanTitle.toLowerCase()}`,
          "Complementos, guarnición y salsas",
          "Tostadas, pan o tortillas",
          "Bebidas para acompañar",
          "Platos y servilletas"
        ]
      : [
          `Equipo o material principal para ${cleanTitle.toLowerCase()}`,
          "Accesorios o insumos secundarios",
          "Coordinación y montaje en la casa",
          "Snacks durante la actividad"
        ]
  };
}

function renderWhosGoing() {
  const grid = document.getElementById("whosGoingGrid");
  if (!grid) return;
  grid.innerHTML = "";

  attendeesList.forEach((person, idx) => {
    const isMe = currentUser && currentUser.email.toLowerCase() === person.email.toLowerCase();
    const isVIP = person.puedo_dar_coche === 1;

    let statusLabel = "Confirmado";
    if (isVIP) statusLabel = "Conductor VIP";
    else if (person.travelMode === "passenger") statusLabel = "Pasajero";

    const tile = document.createElement("div");
    tile.className = `friend-tile ${isMe ? 'is-me' : ''}`;

    // Animación orgánica desincronizada para cada robot (movimiento aleatorio)
    const animTypes = ["anim-a", "anim-b", "anim-c"];
    const animClass = animTypes[idx % 3];
    const dur = (3.2 + ((idx * 1.37) % 1.6)).toFixed(2);
    const del = (-((idx * 1.83) % 2.5)).toFixed(2);

    tile.innerHTML = `
      <div class="friend-tile-avatar">
        <div class="bot-anim ${animClass}" style="--dur:${dur}s; --del:${del}s;">
          ${renderRobotSVG(person.robot)}
        </div>
      </div>
      <div>
        <div class="friend-tile-name">${person.name}</div>
        <span class="friend-tile-tag">${isMe ? 'Tu perfil activo' : statusLabel}</span>
      </div>
    `;

    grid.appendChild(tile);
  });
}

function normalizeStr(str) {
  return (str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

function findPotentialMatch(inputEmail, inputName) {
  const normEmail = (inputEmail || "").toLowerCase().trim();
  const emailPrefix = normEmail.split("@")[0].replace(/[^a-z0-9]/g, "");
  const normName = normalizeStr(inputName);

  if (!emailPrefix && !normName) return null;

  // Buscar entre los participantes que aún NO tienen PIN configurado (personajes pendientes de reclamar)
  const unconfirmed = attendeesList.filter(u => !u.pinHash);

  for (const candidate of unconfirmed) {
    const candEmailNorm = candidate.email.toLowerCase();
    const candPrefix = candEmailNorm.split("@")[0].replace(/[^a-z0-9]/g, "");
    const candNameNorm = normalizeStr(candidate.name);

    // Coincidencia exacta de correo
    if (normEmail && candEmailNorm === normEmail) {
      return candidate;
    }

    // Coincidencia por prefijo del correo (ej: 'cesar.amigo' con 'cesar123@gmail.com')
    if (candPrefix.length >= 3 && emailPrefix.length >= 3) {
      if (candPrefix.includes(emailPrefix) || emailPrefix.includes(candPrefix)) {
        return candidate;
      }
    }

    // Coincidencia por nombre (ej: ingresa 'Cesar' o 'Noe' o 'Beto')
    if (normName.length >= 3 && candNameNorm.length >= 3) {
      if (candNameNorm.includes(normName) || normName.includes(candNameNorm)) {
        return candidate;
      }
    }
  }

  return null;
}

let pendingClaimedMatch = null;

function checkAuthDeduplication() {
  const emailInput = document.getElementById("authInputEmail");
  const nameInput = document.getElementById("authInputName");
  const banner = document.getElementById("claimMatchBanner");
  const bannerAvatar = document.getElementById("claimMatchAvatar");
  const bannerName = document.getElementById("claimMatchName");

  if (!emailInput || !banner) return;

  const emailVal = emailInput.value.trim().toLowerCase();
  const nameVal = nameInput ? nameInput.value.trim() : "";

  // Si el correo ya pertenece exactamente a un usuario existente, no mostramos banner de "reclamar"
  const exact = attendeesList.find(u => u.email.toLowerCase() === emailVal);
  if (exact && exact.pinHash) {
    banner.style.display = "none";
    pendingClaimedMatch = null;
    return;
  }

  const match = findPotentialMatch(emailVal, nameVal);

  if (match && (!exact || !exact.pinHash)) {
    pendingClaimedMatch = match;
    bannerAvatar.innerHTML = renderRobotSVG(match.robot, null, null, true);
    bannerName.textContent = `¿Eres ${match.name}?`;
    banner.style.display = "flex";
  } else {
    pendingClaimedMatch = null;
    banner.style.display = "none";
  }
}

function openCarDetailModal(carId) {
  const car = carsList.find(c => String(c.id) === String(carId));
  if (!car) return;

  const totalSeats = Number(car.seats) || 3;
  const passengers = Array.isArray(car.passengers) ? car.passengers : [];
  const takenPassengerSeats = passengers.length;
  const freePassengerSeats = Math.max(0, totalSeats - takenPassengerSeats);
  const isMine = currentUser && car.driverEmail.toLowerCase() === currentUser.email.toLowerCase();
  const amIPassenger = currentUser && passengers.some(p => p.email && p.email.toLowerCase() === currentUser.email.toLowerCase());

  // Nivel de llenado y semáforo de vibra correspondiente
  let vibeTier = "vibe-tier-low";
  let vibeStatusColor = "#0284C7";
  let vibeStatusText = `${freePassengerSeats} lugares libres`;

  if (freePassengerSeats === 0) {
    vibeTier = "vibe-tier-max";
    vibeStatusColor = "#7C3AED";
    vibeStatusText = "Auto completo • Fiesta total";
  } else if (takenPassengerSeats >= 2 || (takenPassengerSeats / totalSeats) >= 0.5) {
    vibeTier = "vibe-tier-high";
    vibeStatusColor = "#D97706";
    vibeStatusText = `${freePassengerSeats} libre${freePassengerSeats > 1 ? 's' : ''} • Casi lleno`;
  } else if (takenPassengerSeats >= 1) {
    vibeTier = "vibe-tier-mid";
    vibeStatusColor = "#059669";
    vibeStatusText = `${freePassengerSeats} libre${freePassengerSeats > 1 ? 's' : ''} • Buena vibra`;
  }

  // Título y subtítulo limpios (usando carácter de punto real · en lugar de entidad literal)
  document.getElementById("carDetailTitle").innerHTML = `${car.model} &bull; ${car.driver}`;
  document.getElementById("carDetailSubtitle").innerHTML = `Salida desde ${car.zone} &bull; ${car.time || 'Horario por acordar'}`;

  // Puntitos con el color del semáforo de la casilla
  let dotsHtml = `<span class="seat-dot driver-dot" title="Conductor: ${car.driver}"></span>`;
  for (let s = 0; s < totalSeats; s++) {
    if (s < takenPassengerSeats) {
      dotsHtml += `<span class="seat-dot dot-taken" style="background:${vibeStatusColor}; box-shadow:0 0 0 2px ${vibeStatusColor}33;"></span>`;
    } else {
      dotsHtml += `<span class="seat-dot dot-free" style="border-color:${vibeStatusColor};"></span>`;
    }
  }

  let passengersListHtml = `
    <div class="subm-flat-row">
      <div class="subm-flat-left">
        <span class="subm-flat-title">${car.driver}</span>
        <span class="subm-flat-sub">Piloto</span>
      </div>
      <span class="specialty-badge is-sp-driver">Piloto</span>
    </div>
  `;

  if (passengers.length === 0) {
    passengersListHtml += `
      <div class="subm-flat-row">
        <span class="subm-flat-sub">Aún no hay pasajeros registrados.</span>
      </div>
    `;
  } else {
    passengers.forEach(p => {
      const isThisMe = currentUser && p.email && p.email.toLowerCase() === currentUser.email.toLowerCase();
      passengersListHtml += `
        <div class="subm-flat-row">
          <div class="subm-flat-left">
            <span class="subm-flat-title">${p.name}${isThisMe ? " (Tú)" : ""}</span>
            <span class="subm-flat-sub">Pasajero</span>
          </div>
          ${isThisMe ? `<button type="button" class="subm-inline-link" onclick="leaveCar(${car.id})">Bajarme</button>` : `<span class="subm-flat-right is-free">Confirmado</span>`}
        </div>
      `;
    });
  }

  let joinDropdownHtml = "";
  if (freePassengerSeats > 0 && !isMine) {
    const existingEmails = new Set(passengers.map(p => (p.email || "").toLowerCase()));
    existingEmails.add(car.driverEmail.toLowerCase());
    const availableAttendees = attendeesList.filter(u => !existingEmails.has(u.email.toLowerCase()));
    const optionsHtml = availableAttendees.map(u => {
      const isSelected = currentUser && currentUser.email.toLowerCase() === u.email.toLowerCase();
      return `<option value="${u.id}" ${isSelected ? "selected" : ""}>${u.name}</option>`;
    }).join("");

    joinDropdownHtml = `
      <div class="subm-section">
        <div class="subm-section-head"><span>Sumarse al viaje (${freePassengerSeats} libre${freePassengerSeats === 1 ? "" : "s"})</span></div>
        <div class="car-join-row">
          <select id="selectJoinCarAttendee" class="car-join-select">${optionsHtml}</select>
          <button type="button" class="subm-foot-btn is-primary" style="flex:0 0 auto;" onclick="joinCarSelectedPerson(${car.id})">Unirse</button>
        </div>
      </div>
    `;
  }

  const detailBody = document.getElementById("carDetailBody");
  detailBody.innerHTML = `
    <div class="subm-clean-shell">
      <div class="subm-facts-grid">
        <div class="subm-fact-cell">
          <span class="subm-fact-label">Salida</span>
          <strong class="subm-fact-val">${car.zone} &middot; ${car.time || "Por definir"}</strong>
        </div>
        <div class="subm-fact-cell">
          <span class="subm-fact-label">Lugares</span>
          <strong class="subm-fact-val">${freePassengerSeats > 0 ? `${freePassengerSeats} libre${freePassengerSeats === 1 ? "" : "s"}` : "Completo"}</strong>
        </div>
      </div>

      <div class="subm-section">
        <div class="subm-section-head">
          <span>Ocupantes (${takenPassengerSeats + 1}/${totalSeats + 1})</span>
          <div class="car-seats-dots" style="margin:0;">${dotsHtml}</div>
        </div>
        <div class="subm-flat-list">${passengersListHtml}</div>
      </div>

      ${!isMine && !amIPassenger && freePassengerSeats > 0 ? joinDropdownHtml : ""}

      <div class="subm-footer-actions">
        ${(isMine || isAdminUser()) ? `<button type="button" class="subm-foot-btn is-primary" onclick="openEditCarModal(${car.id})">Editar auto</button>` : ""}
        ${canDeleteEntity("car", car) ? `<button type="button" class="subm-foot-btn is-danger" onclick="retireCar(${car.id})">Quitar auto</button>` : ""}
        ${!isMine && amIPassenger ? `<button type="button" class="subm-foot-btn" onclick="leaveCar(${car.id})">Bajarme</button>` : ""}
      </div>
    </div>
  `;

  openModal("modalCarDetail");
}

function joinCarSelectedPerson(carId) {
  const selEl = document.getElementById("selectJoinCarAttendee");
  if (!selEl) return;
  const personId = Number(selEl.value);
  const person = attendeesList.find(u => u.id === personId);
  if (!person) return;

  const car = carsList.find(c => c.id === carId);
  if (!car) return;

  if (!Array.isArray(car.passengers)) car.passengers = [];
  const totalSeats = Number(car.seats) || 3;
  if (car.passengers.length >= totalSeats) {
    showToast("Este auto ya no tiene lugares disponibles");
    return;
  }

  // Quitar de cualquier otro auto
  carsList.forEach(c => {
    if (Array.isArray(c.passengers)) {
      c.passengers = c.passengers.filter(p => p.email && p.email.toLowerCase() !== person.email.toLowerCase());
    }
  });

  car.passengers.push({
    name: person.name,
    email: person.email
  });

  person.travelMode = "passenger";
  if (currentUser && currentUser.email.toLowerCase() === person.email.toLowerCase()) {
    currentUser.travelMode = "passenger";
  }

  saveState();
  renderAll();
  openCarDetailModal(car.id);
  showToast(`${person.name} se unió al viaje con ${car.driver}`);
}

function joinCarAsPassenger(carId) {
  if (!requireAuth()) return;
  const car = carsList.find(c => String(c.id) === String(carId));
  if (!car) return;

  if (!Array.isArray(car.passengers)) car.passengers = [];
  const totalSeats = Number(car.seats) || 3;
  if (car.passengers.length >= totalSeats) {
    showToast("Este auto ya no tiene lugares disponibles");
    return;
  }

  // Quitar de cualquier otro auto
  carsList.forEach(c => {
    if (Array.isArray(c.passengers)) {
      c.passengers = c.passengers.filter(p => p.email && p.email.toLowerCase() !== currentUser.email.toLowerCase());
    }
  });

  car.passengers.push({
    name: currentUser.name,
    email: currentUser.email
  });

  currentUser.travelMode = "passenger";
  expandedCarIds.add(String(car.id));
  saveState();
  renderAll();
  const modalEl = document.getElementById("modalCarDetail");
  if (modalEl && !modalEl.classList.contains("hidden")) {
    openCarDetailModal(car.id);
  }
  showToast(`Te sumaste al auto de ${car.driver}`);
}

function leaveCar(carId) {
  if (!currentUser) return;
  const car = carsList.find(c => String(c.id) === String(carId));
  if (car && Array.isArray(car.passengers)) {
    car.passengers = car.passengers.filter(p => p.email && p.email.toLowerCase() !== currentUser.email.toLowerCase());
  }
  currentUser.travelMode = null;
  saveState();
  renderAll();
  const modalEl = document.getElementById("modalCarDetail");
  if (modalEl && !modalEl.classList.contains("hidden")) {
    openCarDetailModal(carId);
  }
  showToast("Te has bajado del auto");
}

function retireCar(id) {
  if (!requireAuth()) return;
  const car = carsList.find(c => c.id === id);
  if (!car) return;

  if (!canDeleteEntity("car", car)) {
    showToast("Solo quien registró este auto o Tito (organizador) puede retirarlo.");
    return;
  }

  const driverEmail = car.driverEmail || currentUser.email;
  carsList = carsList.filter(c => c.id !== id);

  // Actualizar conductor tanto en currentUser como en attendeesList
  const driver = attendeesList.find(u => u.email.toLowerCase() === driverEmail.toLowerCase());
  if (driver) {
    driver.puedo_dar_coche = 0;
    driver.travelMode = null;
  }
  if (currentUser && currentUser.email.toLowerCase() === driverEmail.toLowerCase()) {
    currentUser.puedo_dar_coche = 0;
    currentUser.travelMode = null;
  }

  saveState();
  closeModal("modalCarDetail");
  renderAll();
  showToast("Vehículo retirado y rango VIP cancelado");
}

function setupEventListeners() {
  document.querySelectorAll(".tab-trigger").forEach(btn => {
    btn.onclick = () => switchTab(btn.dataset.tab);
  });

  const btnOpenAuth = document.getElementById("btnOpenAuthModal");
  if (btnOpenAuth) {
    btnOpenAuth.onclick = () => {
      if (currentUser) {
        renderMySummary();
        localStorage.setItem("posada_summary_seen_v1", "1");
        renderHeaderMiniProfile();
        openModal("modalUserSummary");
        return;
      }
      const errEl = document.getElementById("authErrorMsg");
      const okEl = document.getElementById("authSuccessMsg");
      if (errEl) errEl.style.display = "none";
      if (okEl) okEl.style.display = "none";
      checkAuthDeduplication();
      openModal("modalAuth");
    };
  }

  const expCategoryEl = document.getElementById("expenseCategorySelect");
  const syncExpenseCategoryAuto = () => {
    if (!expCategoryEl || expCategoryEl.dataset.manual === "1") return;
    const linkedEl = document.getElementById("expenseLinkedItemSelect");
    const titleEl = document.getElementById("expenseTitleInput");
    const opt = linkedEl && linkedEl.selectedIndex >= 0 ? linkedEl.options[linkedEl.selectedIndex] : null;
    const optCat = opt && opt.value ? (opt.getAttribute("data-category") || "") : "";
    if (optCat) {
      expCategoryEl.value = optCat;
      return;
    }
    const rawTitle = titleEl ? titleEl.value.trim() : "";
    if (rawTitle) {
      expCategoryEl.value = classifyUnifiedCategorySafe(rawTitle);
    } else {
      expCategoryEl.value = "auto";
    }
  };

  if (expCategoryEl && !expCategoryEl.dataset.wired) {
    expCategoryEl.dataset.wired = "1";
    expCategoryEl.addEventListener("change", () => {
      if (expCategoryEl.value === "auto") {
        expCategoryEl.dataset.manual = "";
        syncExpenseCategoryAuto();
      } else {
        expCategoryEl.dataset.manual = "1";
      }
    });
  }

  const linkedSelectEl = document.getElementById("expenseLinkedItemSelect");
  if (linkedSelectEl && !linkedSelectEl.dataset.wired) {
    linkedSelectEl.dataset.wired = "1";
    linkedSelectEl.addEventListener("change", () => {
      const opt = linkedSelectEl.options[linkedSelectEl.selectedIndex];
      const titleEl = document.getElementById("expenseTitleInput");
      const amountEl = document.getElementById("expenseAmountInput");
      if (!opt || !opt.value) {
        if (titleEl && titleEl.dataset.autofilled === "1") {
          titleEl.value = "";
          titleEl.dataset.autofilled = "";
        }
        if (amountEl && amountEl.dataset.autofilled === "1") {
          amountEl.value = "";
          amountEl.dataset.autofilled = "";
        }
        syncExpenseCategoryAuto();
        return;
      }
      const optTitle = opt.getAttribute("data-title") || "";
      const optAmount = Number(opt.getAttribute("data-amount") || 0);
      if (titleEl && optTitle && (!titleEl.value.trim() || titleEl.dataset.autofilled === "1")) {
        titleEl.value = optTitle;
        titleEl.dataset.autofilled = "1";
      }
      if (amountEl && optAmount > 0 && (!amountEl.value.trim() || amountEl.dataset.autofilled === "1")) {
        amountEl.value = String(Math.round(optAmount));
        amountEl.dataset.autofilled = "1";
      }
      syncExpenseCategoryAuto();
    });
  }
  const expTitleInp = document.getElementById("expenseTitleInput");
  if (expTitleInp && !expTitleInp.dataset.wired) {
    expTitleInp.dataset.wired = "1";
    expTitleInp.addEventListener("input", () => {
      expTitleInp.dataset.autofilled = "";
      syncExpenseCategoryAuto();
    });
  }
  const expAmtInp = document.getElementById("expenseAmountInput");
  if (expAmtInp && !expAmtInp.dataset.wired) {
    expAmtInp.dataset.wired = "1";
    expAmtInp.addEventListener("input", () => { expAmtInp.dataset.autofilled = ""; });
  }

  // Escuchar tipeo en email para detectar coincidencias con personajes existentes
  const emailInput = document.getElementById("authInputEmail");
  if (emailInput) emailInput.addEventListener("input", checkAuthDeduplication);

  // Botón para confirmar personaje coincidente
  const btnClaim = document.getElementById("btnClaimMatch");
  if (btnClaim) {
    btnClaim.onclick = () => {
      if (pendingClaimedMatch) {
        showToast(`Personaje seleccionado: ${pendingClaimedMatch.name}. Ingresa tu contraseña para entrar.`);
        const pinInput = document.getElementById("authInputPin");
        if (pinInput) pinInput.focus();
      }
    };
  }

  const btnOpenCar = document.getElementById("btnOpenCarModal");
  if (btnOpenCar) {
    btnOpenCar.onclick = () => {
      if (!requireAuth()) return;
      openModal("modalCar");
    };
  }

  document.getElementById("secureAuthForm").onsubmit = async (e) => {
    e.preventDefault();
    const emailVal = document.getElementById("authInputEmail").value.trim().toLowerCase();
    const passwordVal = document.getElementById("authInputPin").value;
    const errEl = document.getElementById("authErrorMsg");
    const okEl = document.getElementById("authSuccessMsg");
    const submitBtn = document.getElementById("btnAuthSubmit");

    errEl.style.display = "none";
    if (okEl) okEl.style.display = "none";

    if (!emailVal || passwordVal.length < 6) {
      errEl.textContent = "Ingresa un correo válido y una contraseña de al menos 6 caracteres.";
      errEl.style.display = "block";
      return;
    }
    if (!supabaseClient) {
      errEl.textContent = "No se pudo inicializar Supabase Auth. Recarga la página e intenta de nuevo.";
      errEl.style.display = "block";
      return;
    }

    const originalBtnText = submitBtn ? submitBtn.textContent : "Iniciar sesión";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Iniciando sesión...";
    }

    try {
      // Sincronizar primero con la nube para tener siempre la lista real de cuentas existentes
      await syncFetchFromCloud();

      // 1. Intentar iniciar sesión con Supabase Auth
      const { data: signInData, error: signInError } = await supabaseClient.auth.signInWithPassword({
        email: emailVal,
        password: passwordVal
      });

      if (!signInError && signInData && signInData.user) {
        supabaseAuthUser = signInData.user;
        linkSupabaseUserToAttendee(supabaseAuthUser, "", true);
      } else {
        const msg = ((signInError && signInError.message) || "").toLowerCase();

        if (msg.includes("email not confirmed")) {
          errEl.textContent = "Tu correo aún no está confirmado. Revisa tu bandeja de entrada o spam.";
          errEl.style.display = "block";
          return;
        }

        // 2. Si es la primera vez que entra con Supabase Auth, activar su acceso y vincular su cuenta existente
        if (msg.includes("invalid login credentials")) {
          const { data: signUpData, error: signUpError } = await supabaseClient.auth.signUp({
            email: emailVal,
            password: passwordVal
          });

          if (signUpError) {
            const upMsg = (signUpError.message || "").toLowerCase();
            if (upMsg.includes("already registered") || upMsg.includes("already exists")) {
              errEl.textContent = "Contraseña incorrecta para este correo.";
            } else {
              errEl.textContent = signUpError.message || "Correo o contraseña incorrectos.";
            }
            errEl.style.display = "block";
            return;
          }

          if (!signUpData.session) {
            if (okEl) {
              okEl.textContent = "¡Acceso activado! Revisa tu correo para confirmar tu cuenta y luego vuelve a iniciar sesión aquí.";
              okEl.style.display = "block";
            }
            document.getElementById("authInputPin").value = "";
            return;
          }

          supabaseAuthUser = signUpData.user;
          linkSupabaseUserToAttendee(supabaseAuthUser, "", true);
        } else {
          errEl.textContent = (signInError && signInError.message) || "Error al iniciar sesión.";
          errEl.style.display = "block";
          return;
        }
      }

      document.getElementById("authInputPin").value = "";
      document.getElementById("claimMatchBanner").style.display = "none";
      renderAll();
      closeModal("modalAuth");
      showToast(`Sesión iniciada: ${currentUser ? currentUser.name : emailVal}`);
    } catch (err) {
      errEl.textContent = "Error de conexión con Supabase Auth. Intenta de nuevo.";
      errEl.style.display = "block";
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    }
  };

  // Pestañas de anatomía del robot
  document.querySelectorAll("#anatomyTabs .anatomy-pill").forEach(btn => {
    btn.onclick = () => selectStudioPart(btn.dataset.part);
  });

  document.getElementById("studioNameInput").addEventListener("input", (e) => {
    if (!currentUser) return;
    const v = e.target.value.trim();
    if (v) {
      currentUser.name = v;
      studioIsDirty = true;
    }
  });

  // Mezclar al azar con todo el catálogo Bottts expandido
  document.getElementById("btnRandomRobot").onclick = () => {
    if (editingTarget !== "pusio" && !requireAuth()) return;
    const hue = Math.floor(Math.random() * 360);
    const pick = (arr, allowNone = true) => {
      const list = Array.isArray(arr) ? (allowNone ? arr : arr.filter(x => x !== "none")) : [];
      if (list.length === 0) return "none";
      return list[Math.floor(Math.random() * list.length)];
    };
    const newCfg = createBotConfig(hue, 0, 0, 0, 0, 0, 0);
    newCfg.face.shape = pick(CATALOG_KEYS.face, false);
    newCfg.eyes.shape = pick(CATALOG_KEYS.eyes, false);
    newCfg.mouth.shape = pick(CATALOG_KEYS.mouth, true);
    newCfg.top.shape = pick(CATALOG_KEYS.top, true);
    newCfg.sides.shape = pick(CATALOG_KEYS.sides, true);
    newCfg.texture.shape = pick(CATALOG_KEYS.texture, true);
    newCfg.bg.shape = pick(CATALOG_KEYS.bg, false);
    if (Math.random() < 0.45) {
      newCfg.accessory.shape = pick(CATALOG_KEYS.accessory, true);
    }
    if (editingTarget === "pusio") {
      pusioRobot = newCfg;
    } else {
      currentUser.robot = newCfg;
    }
    triggerCanvasPop();
    studioIsDirty = true;
    renderRobotStudio();
    showToast("Avatar mezclado con nuevas piezas");
  };

  document.getElementById("btnSaveRobotStudio").onclick = saveRobotStudioAction;

  const btnConfPassenger = document.getElementById("btnConfirmPassenger");
  if (btnConfPassenger) {
    btnConfPassenger.onclick = () => {
      if (!requireAuth()) return;
      currentUser.travelMode = "passenger";
      currentUser.puedo_dar_coche = 0;
      saveState();
      renderAll();
      showToast(`${currentUser.name} confirmado como pasajero`);
    };
  }

  const carFormEl = document.getElementById("carForm");
  if (carFormEl) {
    carFormEl.onsubmit = (e) => {
      e.preventDefault();
      if (!requireAuth()) return;

      const emailLow = currentUser.email.toLowerCase();
      const existingCar = carsList.find(c => (c.driverEmail || "").toLowerCase() === emailLow);
      const modelVal = document.getElementById("carInputModel").value.trim() || "Vehículo";
      const seatsVal = Math.max(1, Math.min(8, Number(document.getElementById("carInputSeats").value) || 4));
      const zoneVal = document.getElementById("carInputZone").value.trim() || "Por confirmar";
      const timeVal = document.getElementById("carInputTime").value.trim() || "Por confirmar";

      if (existingCar) {
        existingCar.driver = currentUser.name;
        existingCar.model = modelVal;
        existingCar.seats = seatsVal;
        existingCar.zone = zoneVal;
        existingCar.time = timeVal;
        existingCar.needsConfig = false;
        if (!Array.isArray(existingCar.passengers)) existingCar.passengers = [];
      } else {
        carsList.push({
          id: Date.now(),
          driverEmail: currentUser.email,
          driver: currentUser.name,
          model: modelVal,
          seats: seatsVal,
          zone: zoneVal,
          time: timeVal,
          passengers: [],
          needsConfig: false
        });
      }

      currentUser.puedo_dar_coche = 1;
      currentUser.travelMode = "driver";

      const inList = attendeesList.find(u => (u.email || "").toLowerCase() === emailLow);
      if (inList) {
        inList.puedo_dar_coche = 1;
        inList.travelMode = "driver";
      }

      saveState();
      closeModal("modalCar");
      carFormEl.reset();
      renderAll();
      showToast(existingCar
        ? `Coche de ${currentUser.name} actualizado.`
        : `Coche registrado. ¡Rango VIP activado para ${currentUser.name}!`);
    };
  }

  document.querySelectorAll(".example-pill").forEach(btn => {
    btn.onclick = () => {
      const prompt = btn.dataset.prompt;
      if (prompt) handlePusioMessage(prompt);
    };
  });

  const pForm = document.getElementById("pusioForm");
  if (pForm) {
    pForm.onsubmit = (e) => {
      e.preventDefault();
      const input = document.getElementById("pusioInput");
      const val = input ? input.value.trim() : "";
      if (val) {
        handlePusioMessage(val);
        input.value = "";
      }
    };
  }

  // Compositor principal con pus.io en la sección de planes y dinámicas
  const agendaForm = document.getElementById("agendaProposalForm");
  if (agendaForm) {
    agendaForm.onsubmit = (e) => {
      e.preventDefault();
      const input = document.getElementById("agendaProposalInput");
      const val = input.value.trim();
      if (val) {
        handlePusioMessage(val);
        input.value = "";
      }
    };
  }

  // Chispas de ideas interactivas
  document.querySelectorAll(".spark-chip").forEach(chip => {
    chip.onclick = () => {
      const prompt = chip.dataset.prompt;
      if (prompt) {
        handlePusioMessage(prompt);
      }
    };
  });

  document.querySelectorAll("[data-close]").forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      closeModal(btn.getAttribute("data-close"));
    };
  });
}

// Delegación global de eventos para asegurar que cualquier botón con data-close o tachita funcione siempre
document.addEventListener("click", (e) => {
  const closeBtn = e.target.closest("[data-close]");
  if (closeBtn) {
    e.preventDefault();
    e.stopPropagation();
    const modalId = closeBtn.getAttribute("data-close");
    if (modalId === "modalRobotStudio") {
      requestCloseStudio();
    } else if (modalId) {
      closeModal(modalId);
    }
    return;
  }

  // Cierre al hacer clic en el backdrop / overlay del modal
  if (e.target.classList && e.target.classList.contains("modal-overlay")) {
    if (e.target.id === "modalRobotStudio") {
      requestCloseStudio();
    } else {
      closeModal(e.target.id);
    }
  }
});

// Cerrar modal activo al presionar la tecla Escape
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" || e.key === "Esc") {
    const activeModals = Array.from(document.querySelectorAll(".modal-overlay:not(.hidden)"));
    const confirmModal = activeModals.find(m => m.id === "modalConfirmUnsavedStudio");
    if (confirmModal) {
      closeModal("modalConfirmUnsavedStudio");
      return;
    }
    const studioModal = activeModals.find(m => m.id === "modalRobotStudio");
    if (studioModal) {
      requestCloseStudio();
      return;
    }
    activeModals.forEach(m => {
      closeModal(m.id);
    });
  }
});

// ==========================================================================
// CONTROL DE PESTAÑAS MÓVILES (VISTA EJECUTIVA SIN SCROLL EN MÓVILES)
// ==========================================================================
let activeMobileTab = "tab-pusio";

function setupMobileTabs() {
  // No-op: la navegación principal unificada de 6 pestañas cubre escritorio y móvil
}

function showToast(msg, actionLabel = null, actionCallback = null, duration = 2600) {
  const toast = document.getElementById("toastNotice");
  if (!toast) return;

  clearTimeout(window._toastTimer);
  toast.innerHTML = "";

  const textSpan = document.createElement("span");
  textSpan.textContent = msg;
  toast.appendChild(textSpan);

  if (actionLabel && typeof actionCallback === "function") {
    const actionBtn = document.createElement("button");
    actionBtn.type = "button";
    actionBtn.className = "toast-action-btn";
    actionBtn.textContent = actionLabel;
    actionBtn.onclick = (e) => {
      e.stopPropagation();
      clearTimeout(window._toastTimer);
      toast.classList.remove("show");
      actionCallback();
    };
    toast.appendChild(actionBtn);
  }

  toast.classList.add("show");
  window._toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, duration);
}

function syncModalBodyScrollLock() {
  const hasOpenModal = document.querySelector(".modal-overlay:not(.hidden)") !== null;
  document.body.style.overflow = hasOpenModal ? "hidden" : "";
}

function openModal(id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.remove("hidden");
    const box = el.querySelector(".modal-box");
    if (box) box.scrollTop = 0;
    if (id === "modalRobotStudio") {
      setTimeout(() => {
        const r = getEditingRobot();
        if (r && r[activePart]) syncWheelAndSliders(r[activePart][activeColorChannel]);
      }, 0);
    }
  }
  syncModalBodyScrollLock();
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add("hidden");
  if (id === "modalRobotStudio") {
    editingTarget = "user";
    studioIsDirty = false;
    studioOriginalState = null;
  }
  syncModalBodyScrollLock();
}

function requestCloseStudio() {
  if (studioIsDirty) {
    openModal("modalConfirmUnsavedStudio");
    return;
  }
  closeModal("modalRobotStudio");
}

function saveRobotStudioAction() {
  if (editingTarget !== "pusio" && !requireAuth()) return;
  saveState();
  studioIsDirty = false;
  studioOriginalState = null;
  renderAll();
  if (editingTarget === "pusio") {
    showToast("Avatar de Pus.io guardado con éxito.");
  } else {
    showToast(`Diseño guardado en el perfil de ${currentUser.name}`);
  }
  closeModal("modalRobotStudio");
  closeModal("modalConfirmUnsavedStudio");
}

function confirmSaveAndCloseStudio() {
  saveRobotStudioAction();
}

function confirmDiscardAndCloseStudio() {
  if (studioOriginalState) {
    if (studioOriginalState.target === "pusio") {
      pusioRobot = studioOriginalState.robot;
    } else if (currentUser && studioOriginalState.target === "user") {
      currentUser.robot = studioOriginalState.robot;
      currentUser.name = studioOriginalState.name;
      if (studioOriginalState.attendance) {
        currentUser.attendance = studioOriginalState.attendance;
      }
    }
  }
  studioIsDirty = false;
  studioOriginalState = null;
  renderAll();
  closeModal("modalConfirmUnsavedStudio");
  closeModal("modalRobotStudio");
  showToast("Cambios descartados");
}

// ==========================================================================
// CONCURSO DE PERSONALIZACIÓN DE PUS.IO (VOTACIONES & RECOMPENSAS APRENDIDAS)
// ==========================================================================
function openPusioContestModal() {
  setActiveMainTab("tab-group");
  renderContestRewards();
  renderContestSubmissions();
  const contestSec = document.getElementById("pusioContestSection");
  if (contestSec) {
    setTimeout(() => contestSec.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  }
}

function normalizeRewardIdeas() {
  if (!pusioContest || !Array.isArray(pusioContest.rewardIdeas)) {
    pusioContest.rewardIdeas = JSON.parse(JSON.stringify(DEFAULT_REWARD_IDEAS));
    return;
  }
  const irrelevantRegex = /smash|mario\s*kart|pel[ií]cula|switch|combate estelar/i;
  const cleaned = [];
  const seenTexts = new Set();

  pusioContest.rewardIdeas.forEach((raw, idx) => {
    const obj = typeof raw === "string"
      ? { id: `rew_legacy_${idx}_${raw.length}`, text: raw.trim(), authorEmail: "", authorName: "Posada", votes: [] }
      : {
          id: raw.id || `rew_${idx}_${Date.now()}`,
          text: (raw.text || "").trim(),
          authorEmail: raw.authorEmail || "",
          authorName: raw.authorName || "Posada",
          votes: Array.isArray(raw.votes) ? raw.votes : []
        };
    if (!obj.text || irrelevantRegex.test(obj.text)) return;
    const key = obj.text.toLowerCase();
    if (seenTexts.has(key)) return;
    seenTexts.add(key);
    cleaned.push(obj);
  });

  if (cleaned.length < 3) {
    DEFAULT_REWARD_IDEAS.forEach(def => {
      if (!seenTexts.has(def.text.toLowerCase())) {
        seenTexts.add(def.text.toLowerCase());
        cleaned.push({ ...def, votes: [] });
      }
    });
  }

  pusioContest.rewardIdeas = cleaned;
}

function renderContestRewards() {
  const container = document.getElementById("contestRewardChips");
  if (!container) return;
  normalizeRewardIdeas();
  container.innerHTML = "";

  const myEmail = currentUser ? (currentUser.email || "").toLowerCase() : "";
  const admin = isAdminUser();
  const sorted = [...pusioContest.rewardIdeas].sort((a, b) => (b.votes || []).length - (a.votes || []).length);

  sorted.forEach(idea => {
    const votes = Array.isArray(idea.votes) ? idea.votes : [];
    const hasVoted = Boolean(myEmail && votes.some(v => v.toLowerCase() === myEmail));
    const isOwner = Boolean(myEmail && idea.authorEmail && idea.authorEmail.toLowerCase() === myEmail);
    const canDelete = Boolean(admin || isOwner);

    const safeIdeaId = escapeHtmlSafe(String(idea.id || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'"));
    const chip = document.createElement("div");
    chip.className = `contest-reward-chip ${hasVoted ? 'is-voted' : ''}`;
    chip.innerHTML = `
      <span class="reward-chip-dot"></span>
      <span class="reward-chip-text">${escapeHtmlSafe(idea.text)}</span>
      <div class="reward-chip-actions">
        <button type="button" class="reward-vote-btn ${hasVoted ? 'active' : ''}" onclick="voteRewardIdea('${safeIdeaId}')" title="Votar por este premio">
          &#128077; ${votes.length}
        </button>
        ${canDelete ? `<button type="button" class="reward-del-btn" onclick="deleteRewardIdea('${safeIdeaId}')" title="Eliminar premio">&times;</button>` : ''}
      </div>
    `;
    container.appendChild(chip);
  });
}

function voteRewardIdea(rewardId) {
  if (!requireAuth()) return;
  normalizeRewardIdeas();
  const target = pusioContest.rewardIdeas.find(r => String(r.id) === String(rewardId));
  if (!target) return;

  const myEmail = (currentUser.email || "").toLowerCase();
  const idx = target.votes.findIndex(v => v.toLowerCase() === myEmail);
  if (idx !== -1) {
    target.votes.splice(idx, 1);
    showToast("Voto retirado del premio");
  } else {
    target.votes.push(myEmail);
    showToast("Voto registrado para este premio");
  }

  saveState(true);
  renderContestRewards();
}

function deleteRewardIdea(rewardId) {
  if (!requireAuth()) return;
  normalizeRewardIdeas();
  const idx = pusioContest.rewardIdeas.findIndex(r => String(r.id) === String(rewardId));
  if (idx === -1) return;

  const target = pusioContest.rewardIdeas[idx];
  if (!canDeleteEntity("rewardIdea", target)) {
    showToast("Solo quien sugirió este premio o Tito (organizador) puede eliminarlo.");
    return;
  }

  pusioContest.rewardIdeas.splice(idx, 1);
  saveState(true);
  renderContestRewards();
  showToast("Premio eliminado");
}

function submitRewardIdea(e) {
  e.preventDefault();
  if (!requireAuth()) return;
  normalizeRewardIdeas();
  const input = document.getElementById("contestRewardInput");
  if (!input) return;
  const rawText = input.value.trim();
  if (!rawText) return;

  const alreadyExists = pusioContest.rewardIdeas.some(
    item => item.text.toLowerCase() === rawText.toLowerCase()
  );

  if (alreadyExists) {
    showToast("Esa idea ya está entre las propuestas del premio.");
    input.value = "";
    return;
  }

  pusioContest.rewardIdeas.unshift({
    id: "rew_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
    text: rawText.charAt(0).toUpperCase() + rawText.slice(1),
    authorEmail: currentUser.email || "",
    authorName: currentUser.name || "Invitado",
    votes: [(currentUser.email || "").toLowerCase()]
  });

  input.value = "";
  saveState(true);
  renderContestRewards();
  showToast("Premio sugerido y votado");
}

function submitCurrentPusioToContest() {
  if (!requireAuth()) return;

  const currentCfg = pusioRobot || DEFAULT_PUSIO_ROBOT;
  const userEmail = currentUser.email.toLowerCase();
  const userName = currentUser.name;

  // Verificar si ya postuló
  let existing = pusioContest.submissions.find(
    s => s.authorEmail.toLowerCase() === userEmail
  );

  if (existing) {
    existing.robot = JSON.parse(JSON.stringify(currentCfg));
    existing.authorName = userName;
    existing.updatedAt = new Date().toISOString();
    showToast("Tu propuesta de Pus.io ha sido actualizada en el concurso.");
  } else {
    const newSubmission = {
      id: Date.now(),
      authorEmail: userEmail,
      authorName: userName,
      robot: JSON.parse(JSON.stringify(currentCfg)),
      votesCount: 0,
      createdAt: new Date().toISOString()
    };
    pusioContest.submissions.push(newSubmission);
    showToast("¡Pus.io postulado al concurso con éxito!");
  }

  saveState();
  renderContestSubmissions();
}

const PUSIO_VOTES_RESET_EPOCH = "posada_pusio_votes_reset_v20261203";

function sanitizePusioContestVotes(persistIfChanged = false) {
  if (!pusioContest || typeof pusioContest !== "object") return false;
  if (!Array.isArray(pusioContest.submissions)) pusioContest.submissions = [];
  if (!pusioContest.votes || typeof pusioContest.votes !== "object") pusioContest.votes = {};

  let changed = false;

  // Reinicio único global: eliminar todos los votos previos a robotcitos
  if (pusioContest.votesResetEpoch !== PUSIO_VOTES_RESET_EPOCH) {
    pusioContest.votes = {};
    pusioContest.submissions.forEach(s => { s.votesCount = 0; });
    pusioContest.votesResetEpoch = PUSIO_VOTES_RESET_EPOCH;
    changed = true;
  }

  // Purgar cualquier auto-voto y recalcular conteos reales
  const subById = new Map();
  pusioContest.submissions.forEach(s => {
    subById.set(String(s.id), s);
  });

  const cleanVotes = {};
  const counts = new Map();
  Object.keys(pusioContest.votes).forEach(rawVoter => {
    const voter = String(rawVoter || "").trim().toLowerCase();
    const targetId = pusioContest.votes[rawVoter];
    const sub = subById.get(String(targetId));
    if (!voter || !sub) {
      changed = true;
      return;
    }
    const author = String(sub.authorEmail || "").trim().toLowerCase();
    if (author && voter === author) {
      changed = true;
      return;
    }
    cleanVotes[voter] = sub.id;
    counts.set(String(sub.id), (counts.get(String(sub.id)) || 0) + 1);
  });

  if (Object.keys(cleanVotes).length !== Object.keys(pusioContest.votes).length) {
    changed = true;
  }
  pusioContest.votes = cleanVotes;

  pusioContest.submissions.forEach(s => {
    const nextCount = counts.get(String(s.id)) || 0;
    if ((Number(s.votesCount) || 0) !== nextCount) {
      s.votesCount = nextCount;
      changed = true;
    }
  });

  if (changed && persistIfChanged) {
    try {
      localStorage.setItem("posada_pusio_contest_v10", JSON.stringify(pusioContest));
    } catch (_) {}
  }
  return changed;
}

function votePusioDesign(submissionId) {
  if (!requireAuth()) return;
  sanitizePusioContestVotes(false);

  const userEmail = String(currentUser.email || "").trim().toLowerCase();
  const targetSub = pusioContest.submissions.find(s => String(s.id) === String(submissionId));
  if (!targetSub) return;

  if ((targetSub.authorEmail || "").trim().toLowerCase() === userEmail) {
    showToast("No puedes votar por tu propio robot.");
    return;
  }

  const previousVoteSubId = pusioContest.votes[userEmail];

  if (String(previousVoteSubId) === String(targetSub.id)) {
    showToast("Ya votaste por esta propuesta.");
    return;
  }

  // Registrar voto único y recalcular conteos
  pusioContest.votes[userEmail] = targetSub.id;
  sanitizePusioContestVotes(false);

  // La propuesta con más votos actualiza el Pus.io oficial activo de la posada
  checkContestLeader();

  saveState();
  renderContestSubmissions();
  renderPusioMascot();
  showToast(`Tu voto para el diseño de ${targetSub.authorName} fue guardado.`);
}

function checkContestLeader() {
  if (!pusioContest.submissions || pusioContest.submissions.length === 0) return;

  const sorted = [...pusioContest.submissions].sort((a, b) => (b.votesCount || 0) - (a.votesCount || 0));
  const leader = sorted[0];

  if (leader && leader.votesCount > 0) {
    pusioRobot = JSON.parse(JSON.stringify(leader.robot));
  }
}

function deleteContestSubmission(subId) {
  if (!requireAuth()) return;
  const list = pusioContest.submissions || [];
  const idx = list.findIndex(s => String(s.id) === String(subId));
  if (idx === -1) return;

  const target = list[idx];
  if (!canDeleteEntity("contestSubmission", target)) {
    showToast("Solo el autor o Tito (organizador) pueden eliminar este diseño.");
    return;
  }

  list.splice(idx, 1);
  if (pusioContest.votes) {
    Object.keys(pusioContest.votes).forEach(voterEmail => {
      if (String(pusioContest.votes[voterEmail]) === String(subId)) {
        delete pusioContest.votes[voterEmail];
      }
    });
  }

  checkContestLeader();
  saveState(true);
  renderContestSubmissions();
  showToast("Diseño eliminado del concurso");
}

function renderContestSubmissions() {
  const podiumEl = document.getElementById("contestPodium");
  const grid = document.getElementById("contestSubmissionsGrid");
  const countBadge = document.getElementById("contestSubmissionsCount");

  const list = (pusioContest && Array.isArray(pusioContest.submissions)) ? pusioContest.submissions : [];
  if (countBadge) {
    countBadge.textContent = `${list.length} propuesta${list.length === 1 ? '' : 's'}`;
  }

  // Ordenar por votos descendente
  const sorted = [...list].sort((a, b) => (b.votesCount || 0) - (a.votesCount || 0));

  if (podiumEl) {
    if (sorted.length === 0) {
      podiumEl.innerHTML = `<div class="contest-empty-box">Personaliza a Pus.io y postula el primer dise&ntilde;o para inaugurar el podio Top 3.</div>`;
    } else {
      const top3 = sorted.slice(0, 3);
      podiumEl.innerHTML = top3.map((sub, rank) => {
        const votes = Number(sub.votesCount) || 0;
        const badgeLabel = rank === 0 && votes > 0 ? "#1 · Líder" : `#${rank + 1}`;
        const svgIcon = renderRobotSVG(sub.robot, null, null, true);
        return `
          <article class="podium-card podium-rank-${rank + 1}">
            <span class="podium-rank-badge">${badgeLabel}</span>
            <div class="podium-avatar">${svgIcon}</div>
            <strong class="contest-card-author">${escapeHtmlSafe(sub.authorName || "Invitado")}</strong>
            <span class="contest-votes-count">${votes} voto${votes === 1 ? "" : "s"}</span>
          </article>
        `;
      }).join("");
    }
  }

  if (!grid) return;

  grid.innerHTML = "";

  if (sorted.length === 0) {
    grid.innerHTML = `
      <div class="contest-empty-box">
        <p>Aún no hay propuestas registradas. Personaliza tu versión de Pus.io y sé el primero en postularla.</p>
      </div>
    `;
    return;
  }

  const votesMap = (pusioContest && pusioContest.votes) || {};
  const userVoteId = currentUser ? votesMap[(currentUser.email || "").toLowerCase()] : null;

  sorted.forEach((sub, rank) => {
    const isVotedByMe = userVoteId === sub.id;
    const isLeader = rank === 0 && (sub.votesCount || 0) > 0;
    const isMySubmission = currentUser && (currentUser.email || "").toLowerCase() === (sub.authorEmail || "").toLowerCase();
    const isAdmin = currentUser && ((currentUser.email || "").toLowerCase() === "titorvc08@gmail.com" || (currentUser.name || "").toLowerCase() === "tito");
    const canDeleteSub = Boolean(isMySubmission || isAdmin);

    const card = document.createElement("div");
    card.className = `contest-card ${isLeader ? 'is-leader' : ''} ${isVotedByMe ? 'is-my-vote' : ''}`;

    const svgIcon = renderRobotSVG(sub.robot, null, null, true);

    card.innerHTML = `
      ${isLeader ? '<div class="contest-leader-ribbon">Líder Oficial</div>' : ''}
      ${canDeleteSub ? `<button type="button" class="contest-delete-btn" onclick="deleteContestSubmission(${sub.id})" title="Eliminar mi diseño">&times;</button>` : ''}
      <div class="contest-card-avatar">
        ${svgIcon}
      </div>
      <div class="contest-card-body">
        <span class="contest-card-author">Por ${escapeHtmlSafe(sub.authorName)}${isMySubmission ? ' (Tú)' : ''}</span>
        <span class="contest-votes-count">${sub.votesCount || 0} voto${(sub.votesCount || 0) === 1 ? '' : 's'}</span>
      </div>
      ${isMySubmission
        ? `<span class="contest-votes-count" style="font-weight:700;">Tu propuesta</span>`
        : `<button type="button" class="btn btn-sm ${isVotedByMe ? 'btn-pusio' : 'btn-secondary'}" onclick="votePusioDesign(${sub.id})">${isVotedByMe ? 'Votado' : 'Votar'}</button>`}
    `;

    grid.appendChild(card);
  });
}

// Exponer explícitamente en el objeto window global para que onclick="" en el HTML siempre responda
window.showToast = showToast;
window.openModal = openModal;
window.closeModal = closeModal;
window.deleteCollab = deleteCollab;
window.voteDeleteCollab = voteDeleteCollab;
window.DELETE_PERMISSIONS_CONFIG = DELETE_PERMISSIONS_CONFIG;
window.canDeleteEntity = canDeleteEntity;
window.voteRewardIdea = voteRewardIdea;
window.deleteRewardIdea = deleteRewardIdea;
window.removePendingProposalItem = removePendingProposalItem;
window.discardPendingProposal = discardPendingProposal;
window.confirmPendingProposal = confirmPendingProposal;
window.togglePlanCollapse = togglePlanCollapse;
window.startEditSubItem = startEditSubItem;
window.cancelEditSubItem = cancelEditSubItem;
window.saveEditSubItem = saveEditSubItem;
window.deleteSubItem = deleteSubItem;
window.retireCar = retireCar;
window.leaveCar = leaveCar;
window.joinCarAsPassenger = joinCarAsPassenger;
window.joinCarSelectedPerson = joinCarSelectedPerson;
window.openCarDetailModal = openCarDetailModal;
window.selectUserForCustomization = selectUserForCustomization;
window.openPusioActionMenu = openPusioActionMenu;
window.selectPusioForCustomization = selectPusioForCustomization;
window.openPusioContestModal = openPusioContestModal;
window.deleteContestSubmission = deleteContestSubmission;
window.handleTimelineDragStart = handleTimelineDragStart;
window.handleTimelineDragEnd = handleTimelineDragEnd;
window.handleTimelineDragOver = handleTimelineDragOver;
window.handleTimelineDragLeave = handleTimelineDragLeave;
window.handleTimelineDrop = handleTimelineDrop;
window.changeCollabStageQuick = changeCollabStageQuick;
window.requestCloseStudio = requestCloseStudio;
window.saveRobotStudioAction = saveRobotStudioAction;
window.confirmSaveAndCloseStudio = confirmSaveAndCloseStudio;
window.confirmDiscardAndCloseStudio = confirmDiscardAndCloseStudio;
window.setAttendanceStatus = setAttendanceStatus;
window.setStudioAttendance = setStudioAttendance;
window.submitRewardIdea = submitRewardIdea;
window.submitCurrentPusioToContest = submitCurrentPusioToContest;
window.votePusioDesign = votePusioDesign;
window.setAttendeeFilter = setAttendeeFilter;
window.setAgendaBoardView = setAgendaBoardView;
window.toggleActivitiesGuideDrawer = toggleActivitiesGuideDrawer;
window.focusPusioWithPrompt = focusPusioWithPrompt;
window.jumpToSection = jumpToSection;
window.jumpToPlanFromTimeline = jumpToPlanFromTimeline;
window.setAdditionalsFilter = setAdditionalsFilter;
window.openMemberSummaryModal = openMemberSummaryModal;
window.stepMemberSummaryModal = stepMemberSummaryModal;
window.toggleEquityMemberSpotlight = toggleEquityMemberSpotlight;
window.stepEquityMemberSpotlight = stepEquityMemberSpotlight;

// ==========================================================================
// REDISEÑO 3.0 — DATOS BASE: COCHE REYVELL, VOTOS, GASTOS & ESCALA ÉPICA
// ==========================================================================
const REYVELL_EMAIL = "reyvelljk87@gmail.com";

function ensureReyvellCar() {
  if (!Array.isArray(carsList)) carsList = [];
  const exists = carsList.some(c => (c.driverEmail || "").toLowerCase() === REYVELL_EMAIL);
  if (exists) return false;
  if (localStorage.getItem("posada_reyvell_car_retired_v1") === "1") return false;

  const reyvell = (attendeesList || []).find(u => (u.email || "").toLowerCase() === REYVELL_EMAIL);
  const driverName = reyvell ? reyvell.name : "Reyvell";

  carsList.unshift({
    id: 1795000000001,
    driverEmail: REYVELL_EMAIL,
    driver: driverName,
    model: "Vehículo de Reyvell (por configurar)",
    seats: 4,
    zone: "Por confirmar",
    time: "Por confirmar",
    passengers: [],
    needsConfig: true
  });

  if (reyvell) {
    reyvell.puedo_dar_coche = 1;
    reyvell.travelMode = "driver";
  }
  localStorage.setItem("posada_cars_v10", JSON.stringify(carsList));
  return true;
}

function openEditCarModal(carId) {
  if (!requireAuth()) return;
  const car = (carsList || []).find(c => String(c.id) === String(carId));
  if (!car) return;
  const isOwner = (car.driverEmail || "").toLowerCase() === (currentUser.email || "").toLowerCase();
  if (!isOwner && !isAdminUser()) {
    showToast("Solo el conductor puede editar los datos de su coche.");
    return;
  }
  const modelEl = document.getElementById("carInputModel");
  const seatsEl = document.getElementById("carInputSeats");
  const zoneEl = document.getElementById("carInputZone");
  const timeEl = document.getElementById("carInputTime");
  if (modelEl) modelEl.value = car.needsConfig ? "" : (car.model || "");
  if (seatsEl) seatsEl.value = String(car.seats || 4);
  if (zoneEl) zoneEl.value = (car.zone && car.zone !== "Por confirmar") ? car.zone : "";
  if (timeEl) timeEl.value = (car.time && car.time !== "Por confirmar") ? car.time : "";
  closeModal("modalCarDetail");
  openModal("modalCar");
}

function getDecisionVoteThresholds() {
  const activeCount = Math.max(1, (attendeesList || []).filter(u => u.attendance !== "declined").length);
  const quorum = Math.max(4, Math.ceil(activeCount * 0.4));
  return { approve: quorum, reject: quorum };
}

function toggleVoteCollab(collabId) {
  if (!requireAuth()) return;
  const collab = (collaborations || []).find(c => String(c.id) === String(collabId));
  if (!collab) return;
  if (!Array.isArray(collab.votes)) collab.votes = [];
  if (!Array.isArray(collab.downvotes)) collab.downvotes = [];
  const emailLow = String(currentUser.email || "").trim().toLowerCase();
  if (!emailLow) return;

  // Quitar voto en contra si existía (1 voto por actividad por persona, cambiable libremente)
  const downIdx = collab.downvotes.findIndex(v => String(v).trim().toLowerCase() === emailLow);
  if (downIdx >= 0) collab.downvotes.splice(downIdx, 1);

  const idx = collab.votes.findIndex(v => String(v).trim().toLowerCase() === emailLow);
  const isPositiveVote = idx < 0;
  if (idx >= 0) {
    collab.votes.splice(idx, 1);
    showToast(`Quitaste tu voto a favor de "${collab.title}"`);
  } else {
    collab.votes.push(emailLow);
    const { approve } = getDecisionVoteThresholds();
    if (collab.decisionStatus !== "confirmed" && collab.votes.length >= approve) {
      collab.decisionStatus = "confirmed";
      showToast(`¡Aprobada por mayoría (${collab.votes.length} votos)! Pasó al itinerario.`);
    } else {
      showToast(`Voto a favor (${collab.votes.length}/${approve}) en "${collab.title}"`);
    }
    // Desplegar inline los insumos requeridos sin bloquear el resto de tarjetas para seguir votando
    expandedPlanIds.add(String(collab.id));
  }
  sanitizeActivityVotes(collab);
  saveState();
  renderAll();
  if (isPositiveVote) {
    triggerReactiveButton(`[data-vote-collab-id="${String(collab.id)}"]`, "pop");
  }
}

function toggleDownvoteCollab(collabId) {
  if (!requireAuth()) return;
  const collab = (collaborations || []).find(c => String(c.id) === String(collabId));
  if (!collab) return;
  if (!Array.isArray(collab.votes)) collab.votes = [];
  if (!Array.isArray(collab.downvotes)) collab.downvotes = [];
  const emailLow = String(currentUser.email || "").trim().toLowerCase();
  if (!emailLow) return;

  // Quitar voto a favor si existía
  const upIdx = collab.votes.findIndex(v => String(v).trim().toLowerCase() === emailLow);
  if (upIdx >= 0) collab.votes.splice(upIdx, 1);

  const idx = collab.downvotes.findIndex(v => String(v).trim().toLowerCase() === emailLow);
  if (idx >= 0) {
    collab.downvotes.splice(idx, 1);
    showToast(`Quitaste tu voto en contra de "${collab.title}"`);
  } else {
    collab.downvotes.push(emailLow);
    const { reject } = getDecisionVoteThresholds();
    if (collab.decisionStatus !== "cancelled" && collab.downvotes.length >= reject) {
      collab.decisionStatus = "cancelled";
      showToast(`Descartada por mayoría (${collab.downvotes.length} votos en contra).`);
    } else {
      showToast(`Voto en contra (${collab.downvotes.length}/${reject}) en "${collab.title}"`);
    }
  }
  sanitizeActivityVotes(collab);
  saveState();
  renderAll();
}

window.toggleDownvoteCollab = toggleDownvoteCollab;

function toggleItemNonEdible(collabId, itemId) {
  if (!requireAuth()) return;
  const collab = (collaborations || []).find(c => String(c.id) === String(collabId));
  if (!collab || !Array.isArray(collab.items)) return;
  const item = collab.items.find(i => String(i.id) === String(itemId));
  if (!item) return;
  const nextVal = !isNonEdibleItem(item);
  item.isNonEdible = nextVal;
  saveState();
  renderAll();
  showToast(nextVal
    ? `"${item.name}" marcado como equipo/préstamo ($0)`
    : `"${item.name}" marcado como insumo con gasto`);
}

function addExpenseRecord(e) {
  if (e && typeof e.preventDefault === "function") e.preventDefault();
  if (!requireAuth()) return;

  const titleEl = document.getElementById("expenseTitleInput");
  const amountEl = document.getElementById("expenseAmountInput");
  const typeEl = document.getElementById("expenseTypeSelect");
  const catEl = document.getElementById("expenseCategorySelect");
  const linkedEl = document.getElementById("expenseLinkedItemSelect");
  const notesEl = document.getElementById("expenseNotesInput");

  const title = titleEl ? titleEl.value.trim() : "";
  const amount = amountEl ? Number(amountEl.value) : 0;
  const type = (typeEl && typeEl.value === "personal") ? "personal" : "community";
  const linkedItemId = linkedEl && linkedEl.value ? linkedEl.value.trim() : "";
  const notes = notesEl ? notesEl.value.trim() : "";

  if (!title || !Number.isFinite(amount) || amount <= 0) {
    showToast("Ingresa un concepto y un monto válido mayor a $0.");
    return;
  }

  let categoryKey = catEl && catEl.value && catEl.value !== "auto" ? catEl.value.trim() : "";
  if (!categoryKey) {
    const opt = linkedEl && linkedEl.selectedIndex >= 0 ? linkedEl.options[linkedEl.selectedIndex] : null;
    const optCat = opt && opt.value ? (opt.getAttribute("data-category") || "") : "";
    categoryKey = optCat || classifyUnifiedCategorySafe(title);
  }

  if (!Array.isArray(expensesList)) expensesList = [];
  expensesList.unshift({
    id: `exp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    title,
    amount: Math.round(amount),
    type,
    categoryKey,
    paidByEmail: currentUser.email,
    paidByName: currentUser.name,
    notes,
    linkedItemId: linkedItemId || null,
    createdAt: Date.now()
  });

  if (titleEl) {
    titleEl.value = "";
    titleEl.dataset.autofilled = "";
  }
  if (amountEl) {
    amountEl.value = "";
    amountEl.dataset.autofilled = "";
  }
  if (catEl) {
    catEl.value = "auto";
    catEl.dataset.manual = "";
  }
  if (linkedEl) linkedEl.value = "";
  if (notesEl) notesEl.value = "";

  saveState();
  renderAll();
  showToast(`Gasto ${type === "community" ? "comunitario" : "personal"} registrado ($${Math.round(amount)} MXN)`);
}

function deleteExpenseRecord(expId) {
  if (!requireAuth()) return;
  if (!Array.isArray(expensesList)) return;
  const idx = expensesList.findIndex(x => String(x.id) === String(expId));
  if (idx < 0) return;
  const exp = expensesList[idx];
  if (!canDeleteEntity("expense", exp)) {
    showToast("Solo quien registró el gasto o Tito (organizador) puede eliminarlo.");
    return;
  }
  expensesList.splice(idx, 1);
  saveState();
  renderAll();
  showToast("Gasto eliminado");
}

const ORGANIZER_DEFAULT_AURA_HEX = "#0EA5E9"; // Reservado exclusivamente para el organizador (--org-azure)
const AURA_COLOR_MIN_DISTANCE = 48;

const USER_AURA_PALETTE = [
  { hex: "#D4A017", rgb: "212, 160, 23",  name: "Dorado Brillante" },
  { hex: "#10B981", rgb: "16, 185, 129",  name: "Esmeralda" },
  { hex: "#EA580C", rgb: "234, 88, 12",   name: "Terracota" },
  { hex: "#6366F1", rgb: "99, 102, 241",  name: "Índigo" },
  { hex: "#F43F5E", rgb: "244, 63, 94",   name: "Coral" },
  { hex: "#9333EA", rgb: "147, 51, 234",  name: "Púrpura" },
  { hex: "#166534", rgb: "22, 101, 52",   name: "Bosque" },
  { hex: "#D946EF", rgb: "217, 70, 239",  name: "Orquídea" },
  { hex: "#1D4ED8", rgb: "29, 78, 216",   name: "Zafiro" },
  { hex: "#991B1B", rgb: "153, 27, 27",   name: "Granate" },
  { hex: "#0F766E", rgb: "15, 118, 110",  name: "Jade" },
  { hex: "#84CC16", rgb: "132, 204, 22",  name: "Lima" },
  { hex: "#EC4899", rgb: "236, 72, 153",  name: "Fucsia" },
  { hex: "#B45309", rgb: "180, 83, 9",    name: "Ámbar" },
  { hex: "#475569", rgb: "71, 85, 105",   name: "Pizarra" },
  { hex: "#0369A1", rgb: "3, 105, 161",   name: "Océano" }
];

function hexToRgbTuple(rawHex) {
  const m = String(rawHex || "").trim().match(/^#?([0-9a-fA-F]{6})$/);
  if (!m) return null;
  return [
    parseInt(m[1].slice(0, 2), 16),
    parseInt(m[1].slice(2, 4), 16),
    parseInt(m[1].slice(4, 6), 16)
  ];
}

function colorRgbDistance(hexA, hexB) {
  const a = hexToRgbTuple(hexA);
  const b = hexToRgbTuple(hexB);
  if (!a || !b) return Infinity;
  return Math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2);
}

function isColorTooCloseToUsed(candidateHex, usedHexList) {
  const cand = String(candidateHex || "").toUpperCase();
  for (let i = 0; i < usedHexList.length; i++) {
    const used = String(usedHexList[i] || "").toUpperCase();
    if (!used) continue;
    if (cand === used || colorRgbDistance(cand, used) < AURA_COLOR_MIN_DISTANCE) {
      return true;
    }
  }
  return false;
}

function resolveUniqueMemberAuraColors(attendees = []) {
  const list = Array.isArray(attendees) ? attendees : [];
  const resolved = {};
  const usedHexes = [ORGANIZER_DEFAULT_AURA_HEX];

  const keyOf = (u, idx) => (u && u.email ? String(u.email).trim().toLowerCase() : `__idx_${(u && u.id) ?? idx}`);

  // 1. Organizador primero: NUNCA cambiar su color existente; default #0EA5E9 si no tiene
  list.forEach((u, idx) => {
    if (!u || !isOrganizerEmail(u.email)) return;
    const raw = u.auraColor ? String(u.auraColor).trim() : "";
    const valid = /^#?[0-9a-fA-F]{6}$/.test(raw)
      ? (`#${raw.replace(/^#/, "").toUpperCase()}`)
      : ORGANIZER_DEFAULT_AURA_HEX;
    resolved[keyOf(u, idx)] = valid;
    if (!usedHexes.includes(valid)) usedHexes.push(valid);
  });

  // 2. No-organizadores con color válido y sin colisión conservan su elección
  const unassigned = [];
  list.forEach((u, idx) => {
    if (!u || isOrganizerEmail(u.email)) return;
    const k = keyOf(u, idx);
    const raw = u.auraColor ? String(u.auraColor).trim() : "";
    const cand = /^#?[0-9a-fA-F]{6}$/.test(raw) ? `#${raw.replace(/^#/, "").toUpperCase()}` : "";
    if (cand && !isColorTooCloseToUsed(cand, usedHexes)) {
      resolved[k] = cand;
      usedHexes.push(cand);
    } else {
      unassigned.push({ u, idx, k });
    }
  });

  // 3. Asignar colores únicos de la paleta de 16 (con fallback HSL determinista si > 16)
  let hslStep = 0;
  unassigned.forEach(({ k }) => {
    const poolMatch = USER_AURA_PALETTE.find(c => !isColorTooCloseToUsed(c.hex, usedHexes));
    let chosen = poolMatch ? poolMatch.hex.toUpperCase() : "";
    if (!chosen) {
      for (let guard = 0; guard < 120; guard++) {
        const hue = Math.round(((hslStep++) * 137.508) % 360);
        const candHex = hslToHex({ h: hue, s: 74, l: 46 });
        if (!isColorTooCloseToUsed(candHex, usedHexes)) {
          chosen = candHex;
          break;
        }
      }
      if (!chosen) chosen = hslToHex({ h: (hslStep * 29) % 360, s: 72, l: 46 });
    }
    resolved[k] = chosen;
    usedHexes.push(chosen);
  });

  return resolved;
}

function parseHexColorToAura(rawHex, fallbackName = "Personalizado") {
  const m = String(rawHex || "").trim().match(/^#?([0-9a-fA-F]{6})$/);
  if (!m) return null;
  const hex = `#${m[1].toUpperCase()}`;
  const r = parseInt(m[1].slice(0, 2), 16);
  const g = parseInt(m[1].slice(2, 4), 16);
  const b = parseInt(m[1].slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  const textHex = luminance > 0.78 ? "#52525B" : hex;
  const preset = hex === ORGANIZER_DEFAULT_AURA_HEX
    ? { name: "Celeste Organizador" }
    : USER_AURA_PALETTE.find(c => c.hex.toUpperCase() === hex);
  return { hex, rgb: `${r}, ${g}, ${b}`, textHex, name: preset ? preset.name : fallbackName };
}

function getUserAuraColor(user, resolvedMap = null) {
  if (!user) return parseHexColorToAura(ORGANIZER_DEFAULT_AURA_HEX, "Celeste Organizador");
  if (isOrganizerEmail(user.email)) {
    const orgHex = (user.auraColor && /^#?[0-9a-fA-F]{6}$/.test(String(user.auraColor).trim()))
      ? `#${String(user.auraColor).trim().replace(/^#/, "").toUpperCase()}`
      : ORGANIZER_DEFAULT_AURA_HEX;
    return parseHexColorToAura(orgHex, "Celeste Organizador");
  }
  const map = resolvedMap || resolveUniqueMemberAuraColors(attendeesList);
  const key = user.email ? String(user.email).trim().toLowerCase() : `__idx_${user.id ?? 0}`;
  const uniqueHex = map[key];
  if (uniqueHex) {
    const parsed = parseHexColorToAura(uniqueHex);
    if (parsed) return parsed;
  }
  if (user.auraColor) {
    const parsed = parseHexColorToAura(user.auraColor);
    if (parsed) return parsed;
  }
  const fallback = USER_AURA_PALETTE[0];
  return parseHexColorToAura(fallback.hex, fallback.name);
}

function setUserAuraColor(hex) {
  if (!requireAuth()) return;
  const parsed = parseHexColorToAura(hex);
  if (!parsed) {
    showToast("Ingresa un código HEX válido (ej. #10B981).");
    return;
  }

  const myEmailLow = (currentUser.email || "").trim().toLowerCase();
  const isMeOrg = isOrganizerEmail(myEmailLow);
  const resolvedMap = resolveUniqueMemberAuraColors(attendeesList);

  if (!isMeOrg) {
    if (parsed.hex === ORGANIZER_DEFAULT_AURA_HEX || colorRgbDistance(parsed.hex, ORGANIZER_DEFAULT_AURA_HEX) < AURA_COLOR_MIN_DISTANCE) {
      const orgUser = (attendeesList || []).find(u => isOrganizerEmail(u.email));
      const orgName = orgUser ? orgUser.name : "el organizador";
      showToast(`Ese color está reservado o es muy parecido al de ${orgName}. Elige otro.`);
      return;
    }
  }

  const others = attendeesList || [];
  for (let i = 0; i < others.length; i++) {
    const other = others[i];
    if (!other) continue;
    const otherEmail = (other.email || "").trim().toLowerCase();
    if (otherEmail === myEmailLow || String(other.id) === String(currentUser.id)) continue;
    const otherKey = otherEmail || `__idx_${other.id ?? i}`;
    const otherHex = resolvedMap[otherKey] || (other.auraColor ? `#${String(other.auraColor).trim().replace(/^#/, "").toUpperCase()}` : "");
    if (!otherHex) continue;
    if (parsed.hex === otherHex || colorRgbDistance(parsed.hex, otherHex) < AURA_COLOR_MIN_DISTANCE) {
      showToast(`Ese color ya lo usa o es muy parecido al de ${other.name}. Elige otro.`);
      return;
    }
  }

  currentUser.auraColor = parsed.hex;
  const target = (attendeesList || []).find(u => (u.email || "").toLowerCase() === myEmailLow);
  if (target) target.auraColor = parsed.hex;
  saveState();
  renderAll();
  if (modalMemberSummaryEmail && modalMemberSummaryEmail === myEmailLow) {
    renderMemberQuickModal();
  }
  triggerReactiveButton(".aura-ring-avatar, .hex-wheel-swatch", "pulse");
  showToast(`Color único guardado: ${parsed.name === "Personalizado" ? parsed.hex : parsed.name}`);
}

function buildAuraRingAvatarHtml(user, pct, auraHex, onClickAttr = "") {
  const safePct = Math.max(0, Math.min(100, Number(pct) || 0));
  const r = 28;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - safePct / 100);
  return `
    <div class="aura-ring-avatar" ${onClickAttr} style="--aura-color:${auraHex};">
      <svg class="aura-ring-svg" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="${r}" fill="none" stroke="rgba(9,9,11,0.08)" stroke-width="3.5" />
        <circle cx="32" cy="32" r="${r}" fill="none" stroke="${auraHex}" stroke-width="3.5"
          stroke-linecap="round"
          stroke-dasharray="${circ.toFixed(1)}"
          stroke-dashoffset="${offset.toFixed(1)}"
          transform="rotate(-90 32 32)" />
      </svg>
      <div class="aura-ring-inner">${renderRobotSVG(user.robot, null, null, true)}</div>
    </div>
  `;
}

function buildAuraColorPickerHtml(activeHex, ownerEmail = "") {
  const safeHex = /^#[0-9a-fA-F]{6}$/.test(activeHex || "") ? activeHex.toUpperCase() : ORGANIZER_DEFAULT_AURA_HEX;
  const myEmailLow = String(ownerEmail || (currentUser && currentUser.email) || "").trim().toLowerCase();
  const resolvedMap = resolveUniqueMemberAuraColors(attendeesList);

  const takenEntries = (attendeesList || [])
    .map((u, idx) => {
      if (!u) return null;
      const em = (u.email || "").trim().toLowerCase();
      if (em && myEmailLow && em === myEmailLow) return null;
      const key = em || `__idx_${u.id ?? idx}`;
      const hex = resolvedMap[key];
      return hex ? { name: u.name, hex } : null;
    })
    .filter(Boolean);
  if (!isOrganizerEmail(myEmailLow) && !takenEntries.some(e => e.hex === ORGANIZER_DEFAULT_AURA_HEX)) {
    takenEntries.push({ name: "Organizador", hex: ORGANIZER_DEFAULT_AURA_HEX });
  }

  const availableSwatches = USER_AURA_PALETTE.filter(c => {
    const hexUp = c.hex.toUpperCase();
    return !takenEntries.some(e => e.hex === hexUp || colorRgbDistance(hexUp, e.hex) < AURA_COLOR_MIN_DISTANCE);
  });
  return `
    <div class="aura-picker-shell">
      <div class="aura-color-picker-row">
        <span class="aura-picker-label">Tu color único (${availableSwatches.length} disponibles + HEX libre)</span>
        <div class="hex-picker-row">
          <label class="hex-native-circle hex-wheel-swatch" style="--picked-hex:${safeHex};" title="Selector circular HEX libre (colores únicos)">
            <input type="color" class="aura-hex-native" value="${safeHex}" onchange="setUserAuraColor(this.value)" aria-label="Selector circular de color HEX" />
          </label>
          <input type="text" class="hex-code-input" maxlength="7" value="${safeHex}" placeholder="#RRGGBB" spellcheck="false" aria-label="Código HEX" onchange="setUserAuraColor(this.value)" onkeydown="if(event.key==='Enter'){event.preventDefault(); setUserAuraColor(this.value);}" />
        </div>
      </div>
      <div class="aura-picker-dots" role="radiogroup" aria-label="Paleta de colores disponibles">
        ${availableSwatches.map(c => {
          const hexUp = c.hex.toUpperCase();
          const isSel = hexUp === safeHex;
          return `<button type="button" class="aura-color-chip ${isSel ? "is-selected" : ""}" style="--dot-hex:${hexUp};" onclick="setUserAuraColor('${hexUp}')" title="${escapeHtmlSafe(c.name)}" aria-label="${escapeHtmlSafe(c.name)}" aria-checked="${isSel ? "true" : "false"}"></button>`;
        }).join("")}
      </div>
    </div>
  `;
}

function buildScoreBreakdownHtml(m) {
  if (!m || !m.scoreBreakdown) return "";
  const sb = m.scoreBreakdown;
  const rows = [];
  if (m.isHost || sb.hostPts > 0) rows.push({ label: "Casa (Anfitrión)", pts: sb.hostPts, max: 45 });
  if (m.isOrganizer || sb.organizerPts > 0) rows.push({ label: "Organizador", pts: sb.organizerPts, max: 45 });
  if (m.isDriver || sb.driverPts > 0) rows.push({ label: "Dar Coche (VIP)", pts: sb.driverPts, max: 30 });
  rows.push({ label: "Aporte económico vs. cuota", pts: sb.economicPts, max: 50 });
  rows.push({ label: "Equipo / Logística ($0)", pts: sb.logisticsPts, max: 20 });
  rows.push({ label: "Decisiones (votos y propuestas)", pts: sb.participationPts, max: 20 });
  rows.push({ label: "Asistencia confirmada", pts: sb.attendancePts, max: 10 });

  const totalLabel = sb.rawSum > 100
    ? `${sb.totalScore} / 100 pts (acumulado ${sb.rawSum})`
    : `${sb.totalScore} / 100 pts`;

  return `
    <div class="subm-section">
      <div class="subm-section-head">
        <span>Desglose de puntaje</span>
        <span>${sb.totalScore} / 100 pts</span>
      </div>
      <div class="score-breakdown-box">
        ${rows.map(r => {
          const fillPct = r.max > 0 ? Math.min(100, Math.round((r.pts / r.max) * 100)) : 0;
          return `
            <div class="score-breakdown-row">
              <span class="score-breakdown-label">${escapeHtmlSafe(r.label)}</span>
              <div class="score-breakdown-bar"><div class="score-breakdown-bar-fill" style="width:${fillPct}%;"></div></div>
              <span class="score-breakdown-pts">+${r.pts}/${r.max}</span>
            </div>
          `;
        }).join("")}
        <div class="score-breakdown-total">
          <span>Puntaje final</span>
          <span>${escapeHtmlSafe(totalLabel)}</span>
        </div>
      </div>
    </div>
  `;
}

// Filtro robusto anti-obscenidades (español/MX + inglés, con normalización de acentos y leetspeak)
const OBSCENE_WORDS_REGEX = /\b(put[oa]\w*|putit[oa]\w*|putaz\w*|pendej\w*|verg[au]\w*|ching\w*|culer\w*|mamon\w*|mamad[ao]\w*|cabron\w*|jot[oa]s?|maric[ao]\w*|mierd\w*|cag[ao]\w*|coger|cojer|pene[s]?|vagina[s]?|panoch\w*|teta[s]?|chichi[s]?|culo[s]?|zorra[s]?|perra[s]?|bastard\w*|nazi[s]?|hitler|f\s*u?\s*c\s*k\w*|shit\w*|bitch\w*|dick\w*|cock\w*|pussy|asshole\w*|slut\w*|whore\w*|cunt\w*|nigg\w*|fagg?\w*|porn\w*|xxx|sexo|sexual|violad\w*|teton\w*|nalgon\w*|pinche[s]?|huevon\w*|wevon\w*|ojt|alv|ctm|ptm|hdp|vrg)\b/i;

function normalizeTextForProfanity(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[0@]/g, "o")
    .replace(/[1!|]/g, "i")
    .replace(/3/g, "e")
    .replace(/4/g, "a")
    .replace(/[5$]/g, "s")
    .replace(/7/g, "t")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/(.)\1{2,}/g, "$1$1")
    .replace(/\s+/g, " ")
    .trim();
}

function containsObsceneLanguage(text) {
  const norm = normalizeTextForProfanity(text);
  if (!norm) return false;
  const dedup = norm.replace(/(.)\1+/g, "$1");
  const collapsed = dedup.replace(/\s+/g, "");
  return OBSCENE_WORDS_REGEX.test(norm) || OBSCENE_WORDS_REGEX.test(dedup) || OBSCENE_WORDS_REGEX.test(collapsed);
}

function getSuggestedTitlesForMember(m) {
  const candidates = getMemberTitleCandidates(m);
  const extras = [
    "Capitán de Playa",
    "Alma de la Posada",
    "Vibe Oficial",
    "Maestro del Asado",
    "Rey del Hielo",
    "Curador de Música",
    "Estratega Nocturno",
    "Socio Chelem"
  ];
  const out = [];
  const seen = new Set();
  candidates.forEach(c => {
    if (!seen.has(c.label) && out.length < 5) {
      seen.add(c.label);
      out.push(c.label);
    }
  });
  extras.forEach(lbl => {
    if (!seen.has(lbl) && out.length < 5) {
      seen.add(lbl);
      out.push(lbl);
    }
  });
  return out;
}

function getTitlesEngineContext(extra = {}) {
  return {
    attendees: attendeesList,
    cars: carsList,
    collaborations,
    additionals: additionalsList,
    expenses: expensesList,
    pusioContest,
    organizerEmail: "titorvc08@gmail.com",
    hostEmail: "reyvelljk87@gmail.com",
    ...extra
  };
}

function setUserCustomTitle(rawTitle) {
  if (!requireAuth()) return;
  const rawClean = String(rawTitle || "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
  if (!rawClean) {
    currentUser.customTitle = "";
    const target = (attendeesList || []).find(u => (u.email || "").toLowerCase() === currentUser.email.toLowerCase());
    if (target) target.customTitle = "";
    saveState();
    renderAll();
    if (modalMemberSummaryEmail && modalMemberSummaryEmail === currentUser.email.toLowerCase()) renderMemberQuickModal();
    showToast("Título restaurado a automático");
    return;
  }

  const te = window.PosadaModules && window.PosadaModules.TitlesEngine;
  if (te && typeof te.getTitleCatalog === "function") {
    const rawLower = rawClean.toLowerCase();
    const catalog = te.getTitleCatalog();
    const catalogMatch = catalog.find(
      t => t.id === rawClean || t.id.toLowerCase() === rawLower || t.label.toLowerCase() === rawLower
    );

    if (catalogMatch) {
      const fin = computePosadaFinanceAndTiers();
      const ctx = getTitlesEngineContext({ members: fin.members, fairShare: fin.referenceShare });
      const evalRes = te.evaluateUnlockedTitles(currentUser, ctx);
      const isUnlocked = (evalRes.unlocked || []).some(t => t.id === catalogMatch.id);
      if (!isUnlocked) {
        showToast(`Aún no desbloqueas "${catalogMatch.label}": ${catalogMatch.hint}`);
        return;
      }

      const resolved = te.resolveUniqueEquippedTitles(attendeesList, ctx);
      const myEmailLow = (currentUser.email || "").toLowerCase();
      const holder = resolved.takenByEmail[catalogMatch.id] || resolved.takenByEmail[catalogMatch.label];
      if (holder && holder.email && holder.email.toLowerCase() !== myEmailLow) {
        showToast(`Ese título ya lo usa ${holder.name}. Elige otro disponible.`);
        return;
      }

      currentUser.customTitle = catalogMatch.id;
      const target = (attendeesList || []).find(u => (u.email || "").toLowerCase() === myEmailLow);
      if (target) target.customTitle = catalogMatch.id;
      saveState();
      renderAll();
      if (modalMemberSummaryEmail && modalMemberSummaryEmail === myEmailLow) renderMemberQuickModal();
      triggerReactiveButton(".header-title-badge, .title-picker-current", "pulse");
      showToast(`Título equipado: ${catalogMatch.label}`);
      return;
    }
  }

  // Fallback para texto libre (máx 24 caracteres)
  const cleaned = rawClean.slice(0, 24);
  if (containsObsceneLanguage(cleaned)) {
    showToast("Ese título contiene palabras no permitidas. Elige otro.");
    return;
  }

  const lowerNorm = normalizeTextForProfanity(cleaned);
  if (lowerNorm === "organizador" && !isOrganizerEmail(currentUser.email)) {
    showToast("El título Organizador está reservado.");
    return;
  }
  if (lowerNorm === "anfitrion" && (currentUser.email || "").toLowerCase() !== "reyvelljk87@gmail.com") {
    showToast("El título Anfitrión está reservado para la casa.");
    return;
  }

  currentUser.customTitle = cleaned;
  const target = (attendeesList || []).find(u => (u.email || "").toLowerCase() === currentUser.email.toLowerCase());
  if (target) target.customTitle = cleaned;
  saveState();
  renderAll();
  if (modalMemberSummaryEmail && modalMemberSummaryEmail === currentUser.email.toLowerCase()) renderMemberQuickModal();
  showToast(`Título actualizado: ${cleaned}`);
}

function handleCustomTitleSubmit(event, inputId) {
  if (event) event.preventDefault();
  const inp = document.getElementById(inputId);
  if (!inp) return;
  setUserCustomTitle(inp.value);
}

function buildCustomTitlePickerHtml(user, m, prefix = "my", finArg = null) {
  const te = window.PosadaModules && window.PosadaModules.TitlesEngine;

  if (te && typeof te.evaluateUnlockedTitles === "function" && typeof te.renderTitleSelectorHtml === "function") {
    const fin = finArg || (typeof computePosadaFinanceAndTiers === "function" ? computePosadaFinanceAndTiers() : null);
    const fairShare = fin ? (fin.referenceShare || 0) : 0;
    const members = fin && Array.isArray(fin.members) ? fin.members : [];
    const userEmailLow = ((user && user.email) || "").toLowerCase();
    const targetMember = m || members.find(x => x && x.user && (x.user.email || "").toLowerCase() === userEmailLow) || null;
    const activeTitle = (targetMember && targetMember.uniqueTitle && targetMember.uniqueTitle.label) || (user && user.customTitle) || "Automático";
    const equippedId = (targetMember && targetMember.uniqueTitle && (targetMember.uniqueTitle.id || targetMember.uniqueTitle.label)) || "";
    const ctx = getTitlesEngineContext({ financeMember: targetMember, members, fairShare });
    const evalRes = te.evaluateUnlockedTitles(user, ctx);
    const resolved = (fin && fin.titleResolution && fin.titleResolution.takenByEmail)
      ? fin.titleResolution
      : te.resolveUniqueEquippedTitles(attendeesList, ctx);
    const unlockedList = evalRes.unlocked || [];
    const selectorHtml = te.renderTitleSelectorHtml(user, unlockedList, resolved.takenByEmail || {}, equippedId);
    const lockedPreview = Array.isArray(evalRes.lockedPreview) ? evalRes.lockedPreview : [];
    const hasCustom = Boolean(user && user.customTitle && user.customTitle.trim());
    const mm = evalRes.menteMaestraProgress;
    const mmHtml = (mm && !mm.unlocked)
      ? `<div class="mente-maestra-progress-box">
           <div class="mente-maestra-progress-head">
             <span>Progreso Mente Maestra (Épico)</span>
             <span>${mm.current}/${mm.required} (${mm.pct}%)</span>
           </div>
           <div class="mente-maestra-progress-track">
             <div class="mente-maestra-progress-fill" style="width:${mm.pct}%;"></div>
           </div>
           <span>${mm.organizerBonus > 0 ? `Incluye +${mm.organizerBonus} de ventaja por organizador &middot; ` : ""}Completa asistencia, 2–3 insumos, 3+ votos, 1 propuesta y 3+ ramas para desbloquearlo.</span>
         </div>`
      : "";

    const lockedHtml = lockedPreview.length > 0
      ? `<div class="title-branch-group">
           <span class="title-branch-label">Por desbloquear (${lockedPreview.length})</span>
           <div class="title-chips-grid">
             ${lockedPreview.map(t => {
               const rSlug = typeof te.getRaritySlug === "function" ? te.getRaritySlug(t.rarity || "base") : "base";
               return `<span class="title-chip-btn rarity-${rSlug} is-taken-by-other" title="${escapeHtmlSafe(t.hint || t.label)}"><span class="title-chip-main">${escapeHtmlSafe(t.label)}</span><span class="title-chip-sub">${escapeHtmlSafe(t.hint || "")}</span></span>`;
             }).join("")}
           </div>
         </div>`
      : "";

    return `
      <details class="title-picker-details">
        <summary class="title-picker-summary">
          <span class="aura-picker-label">Títulos (${unlockedList.length})</span>
          <span class="title-picker-current">${escapeHtmlSafe(activeTitle)} &middot; <em>Cambiar</em></span>
        </summary>
        <div class="title-picker-body">
          ${mmHtml}
          ${selectorHtml}
          ${lockedHtml}
          ${hasCustom ? `<button type="button" class="title-custom-reset" onclick="setUserCustomTitle('')" title="Volver al título automático">Restaurar automático</button>` : ""}
        </div>
      </details>
    `;
  }

  const activeTitle = (m && m.uniqueTitle && m.uniqueTitle.label) || (user && user.customTitle) || "Automático";
  const hasCustom = Boolean(user && user.customTitle && user.customTitle.trim());
  const suggestions = m ? getSuggestedTitlesForMember(m) : [];
  const inputId = `customTitleInput_${prefix}`;

  return `
    <details class="title-picker-details">
      <summary class="title-picker-summary">
        <span class="aura-picker-label">Tu título</span>
        <span class="title-picker-current">${escapeHtmlSafe(activeTitle)} &middot; <em>Cambiar</em></span>
      </summary>
      <div class="title-picker-body">
        <div class="title-suggestions-row">
          ${suggestions.map(s => `<button type="button" class="title-sugg-chip ${s === activeTitle ? "is-active" : ""}" onclick="setUserCustomTitle('${escapeHtmlSafe(s.replace(/\\/g, "\\\\").replace(/'/g, "\\'"))}')">${escapeHtmlSafe(s)}</button>`).join("")}
        </div>
        <form class="title-custom-form" onsubmit="handleCustomTitleSubmit(event, '${inputId}')">
          <input type="text" id="${inputId}" class="title-custom-input" maxlength="24" value="${hasCustom ? escapeHtmlSafe(user.customTitle) : ""}" placeholder="O escribe tu propio título..." />
          <button type="submit" class="title-custom-save">Guardar</button>
          ${hasCustom ? `<button type="button" class="title-custom-reset" onclick="setUserCustomTitle('')" title="Volver al título automático">Auto</button>` : ""}
        </form>
      </div>
    </details>
  `;
}

window.setUserAuraColor = setUserAuraColor;
window.setUserCustomTitle = setUserCustomTitle;
window.handleCustomTitleSubmit = handleCustomTitleSubmit;

const UNIQUE_TITLE_POOLS = {
  organizer: ["Organizador"],
  host:      ["Anfitrión"],
  driver:    ["Capitán de Ruta", "Piloto Oficial", "Guía de Caravana", "Navegante"],
  chef:      ["Maestro Parrillero", "Chef de Playa", "Curador del Menú", "Sazón Oficial", "Guardia del Carbón"],
  drinks:    ["Bartender Oficial", "Señor del Hielo", "Alquimista de Barra", "Guardián de Hieleras"],
  sound:     ["Arquitecto Sonoro", "Curador Musical", "Ingeniero de Audio"],
  games:     ["Estratega de Mesa", "Maestro de Retos", "Director de Torneo", "Árbitro del Caos"],
  basics:    ["Pilar Logístico", "Guardián de Básicos", "Salvavidas del Grupo", "Soporte Esencial"],
  voice:     ["Voz Decisiva", "Impulsor de Ideas", "Votante Estrella", "Brújula del Plan"],
  confirmed: ["Primera Fila", "Listo pa' la Playa", "Espíritu Playero", "Energía Chelem", "Modo Vacaciones", "Presencia Confirmada"],
  pending:   ["En Suspenso", "Invitado Misterioso", "Por Desbloquear", "Señal en Camino", "Próximo a Sumarse", "Reserva Abierta", "Confirmación Pendiente", "En Espera"]
};

function getMemberTitleCandidates(m) {
  const candidates = [];
  const addPool = (key) => {
    const pool = UNIQUE_TITLE_POOLS[key] || [];
    pool.forEach(label => candidates.push({ key, label }));
  };

  if (m.isOrganizer) { addPool("organizer"); return candidates; }
  if (m.isHost) { addPool("host"); return candidates; }

  const att = m.user.attendance || "pending";
  if (att === "declined") {
    return [{ key: "voice", label: "Ausente en Esta" }];
  }

  if (m.isDriver) addPool("driver");

  const joined = (m.claimedNames || []).join(" ").toLowerCase();
  const hasSound = /\bdj\b|controlador|bocina|sonido|audio|cable|playlist|m[uú]sica|micr[oó]fono|proyector|luces/.test(joined);
  const hasChef = /carne|arrachera|asador|parrilla|carb[oó]n|taco|hamburguesa|pizza|ceviche|pollo|salchicha|comida|salsa|queso|tortilla|pan|postre|verdura/.test(joined);
  const hasDrinks = /hielo|refresco|coca|soda|cerveza|chela|alcohol|ron|tequila|mezcal|vodka|agua|bebida|hielera|lim[oó]n/.test(joined);
  const hasGames = (m.boardGamesCount || 0) > 0 || /juego|nintendo|switch|consola|control|cartas|baraja|torneo|reto|din[aá]mica|smash|mario/.test(joined);
  const hasBasics = (m.basicsCount || 0) > 0 || /plato|cubierto|servilleta|basura|botana|papa|totopo/.test(joined);

  if (hasSound) addPool("sound");
  if (hasChef) addPool("chef");
  if (hasDrinks) addPool("drinks");
  if (hasGames) addPool("games");
  if (hasBasics) addPool("basics");
  if (m.proposalsCount > 0 || m.votesCastCount > 0) addPool("voice");

  if (att === "confirmed" || att === "seen") {
    addPool("confirmed");
    addPool("voice");
  } else {
    addPool("pending");
    addPool("confirmed");
  }
  return candidates;
}

function assignUniqueMemberTitles(membersList, fairShare = 0) {
  const te = window.PosadaModules && window.PosadaModules.TitlesEngine;
  if (te && typeof te.resolveUniqueEquippedTitles === "function") {
    const ctx = getTitlesEngineContext({ members: membersList, fairShare });
    const resolved = te.resolveUniqueEquippedTitles(attendeesList, ctx);
    const usedLabels = new Set();
    let fallbackN = 1;

    membersList.forEach(m => {
      const em = ((m.user && m.user.email) || "").toLowerCase();
      const eq = resolved.equippedByEmail[em];
      const unlocked = resolved.unlockedByEmail[em] || [];
      m.unlockedTitles = unlocked;

      if (eq && !usedLabels.has(eq.label)) {
        usedLabels.add(eq.label);
        const styleKey = m.isOrganizer ? "organizer" : (m.isHost ? "host" : (eq.branch || "voice"));
        const titleObj = { ...eq, key: styleKey };
        m.uniqueTitle = titleObj;
        m.specialtyBadges = [titleObj];
        return;
      }

      let label = eq && eq.label ? eq.label : `Miembro #${fallbackN++}`;
      while (usedLabels.has(label)) {
        label = `Miembro #${fallbackN++}`;
      }
      usedLabels.add(label);
      const styleKey = m.isOrganizer ? "organizer" : (m.isHost ? "host" : "voice");
      const fbObj = { id: `fb_${fallbackN}`, label, branch: "democracy", key: styleKey, rarity: "base" };
      m.uniqueTitle = fbObj;
      m.specialtyBadges = [fbObj];
    });
    return resolved;
  }

  const used = new Set();

  // Ordenar por especificidad de aporte para asignar primero los títulos más exactos
  const priorityOrder = [...membersList].sort((a, b) => {
    const scoreOf = (x) =>
      (x.isOrganizer ? 1000 : 0) +
      (x.isHost ? 900 : 0) +
      (x.isDriver ? 500 : 0) +
      ((x.itemsCount || 0) * 40) +
      ((x.proposalsCount || 0) * 20) +
      ((x.votesCastCount || 0) * 5) +
      (x.user.attendance === "confirmed" ? 10 : 0);
    const diff = scoreOf(b) - scoreOf(a);
    return diff !== 0 ? diff : (a.user.name || "").localeCompare(b.user.name || "");
  });

  priorityOrder.forEach((m, idx) => {
    const candidates = getMemberTitleCandidates(m);
    const customRaw = (m.user && m.user.customTitle || "").trim();
    if (customRaw && !containsObsceneLanguage(customRaw) && !used.has(customRaw)) {
      const styleKey = m.isOrganizer ? "organizer" : (m.isHost ? "host" : ((candidates[0] && candidates[0].key) || "voice"));
      const customObj = { key: styleKey, label: customRaw };
      used.add(customRaw);
      m.uniqueTitle = customObj;
      m.specialtyBadges = [customObj];
      return;
    }

    let chosen = candidates.find(c => !used.has(c.label));
    if (!chosen) {
      chosen = { key: "voice", label: `Miembro #${idx + 1}` };
    }
    used.add(chosen.label);
    m.uniqueTitle = chosen;
    m.specialtyBadges = [chosen];
  });
  return null;
}

function computePosadaFinanceAndTiers() {
  const activeAttendees = (attendeesList || []).filter(u => u.attendance !== "declined");
  const activeCount = Math.max(1, activeAttendees.length);

  let totalCommunityReal = 0;
  let totalPersonalReal = 0;
  const realByEmail = {};

  (expensesList || []).forEach(exp => {
    const amt = Number(exp.amount) || 0;
    const em = (exp.paidByEmail || "").toLowerCase();
    if (!realByEmail[em]) realByEmail[em] = { community: 0, personal: 0 };
    if (exp.type === "personal") {
      totalPersonalReal += amt;
      realByEmail[em].personal += amt;
    } else {
      totalCommunityReal += amt;
      realByEmail[em].community += amt;
    }
  });

  // Insumos totales (actividades activas + juegos de mesa + básicos de la casa)
  let totalSlots = 0;
  let filledSlots = 0;
  let totalEstimatedConsumables = 0;
  const memberMetrics = {};

  const HOST_EMAIL = "reyvelljk87@gmail.com";
  const ORGANIZER_EMAIL = "titorvc08@gmail.com";

  (attendeesList || []).forEach(u => {
    const em = (u.email || "").toLowerCase();
    const isDriver = (carsList || []).some(c => (c.driverEmail || "").toLowerCase() === em);
    const isHost = em === HOST_EMAIL;
    const isOrganizer = em === ORGANIZER_EMAIL;
    const roleBadges = [];
    if (isHost) roleBadges.push("Casa");
    if (isOrganizer) roleBadges.push("Organizador");
    if (isDriver) roleBadges.push("VIP");

    memberMetrics[em] = {
      user: u,
      itemsCount: 0,
      allClaimedItemsCount: 0,
      edibleItemsCount: 0,
      equipmentCount: 0,
      basicsCount: 0,
      boardGamesCount: 0,
      claimedNames: [],
      proposalsCount: 0,
      votesCastCount: 0,
      estimatedCost: 0,
      communityPaid: (realByEmail[em] && realByEmail[em].community) || 0,
      personalPaid: (realByEmail[em] && realByEmail[em].personal) || 0,
      isDriver,
      isHost,
      isOrganizer,
      roleBadges
    };
  });

  (collaborations || []).forEach(c => {
    const isCancelled = c.decisionStatus === "cancelled";

    const authorEm = (c.authorEmail || "").toLowerCase();
    if (authorEm && memberMetrics[authorEm]) {
      memberMetrics[authorEm].proposalsCount += 1;
    }
    (Array.isArray(c.votes) ? c.votes : []).forEach(vEm => {
      const k = (vEm || "").toLowerCase();
      if (memberMetrics[k]) memberMetrics[k].votesCastCount += 1;
    });
    (Array.isArray(c.downvotes) ? c.downvotes : []).forEach(vEm => {
      const k = (vEm || "").toLowerCase();
      if (memberMetrics[k]) memberMetrics[k].votesCastCount += 1;
    });

    if (isCancelled) return;

    // Solo lo confirmado (5 votos / elegida) + básicos de casa cuentan en el progreso real
    const isConfirmedPlan = c.decisionStatus === "confirmed";
    (c.items || []).forEach(it => {
      const claimers = getItemClaimers(it);
      const nonEdible = isNonEdibleItem(it);
      const est = nonEdible ? 0 : getEffectiveItemCostMXN("collab", c.id, it);
      if (isConfirmedPlan) {
        totalSlots += 1;
        totalEstimatedConsumables += est;
        if (claimers.length > 0) filledSlots += 1;
      }
      if (claimers.length > 0) {
        const share = (isConfirmedPlan && est > 0) ? Math.round(est / claimers.length) : 0;
        claimers.forEach(cl => {
          const em = (cl.email || "").toLowerCase();
          if (memberMetrics[em]) {
            memberMetrics[em].allClaimedItemsCount += 1;
            if (isConfirmedPlan) {
              memberMetrics[em].itemsCount += 1;
              memberMetrics[em].claimedNames.push(`${it.name || ""} ${c.title || ""}`);
              if (nonEdible) memberMetrics[em].equipmentCount += 1;
              else memberMetrics[em].edibleItemsCount += 1;
              memberMetrics[em].estimatedCost += share;
            }
          }
        });
      }
    });

    // Juegos de mesa (cuentan cuando la actividad está aprobada)
    (Array.isArray(c.boardGames) ? c.boardGames : []).forEach(bg => {
      if (isConfirmedPlan) totalSlots += 1;
      (Array.isArray(bg.votes) ? bg.votes : []).forEach(vEm => {
        const k = (vEm || "").toLowerCase();
        if (memberMetrics[k]) memberMetrics[k].votesCastCount += 1;
      });
      if (bg.ownerEmail) {
        const em = bg.ownerEmail.toLowerCase();
        if (memberMetrics[em]) {
          memberMetrics[em].allClaimedItemsCount += 1;
          if (isConfirmedPlan) {
            filledSlots += 1;
            memberMetrics[em].itemsCount += 1;
            memberMetrics[em].equipmentCount += 1;
            memberMetrics[em].boardGamesCount += 1;
            memberMetrics[em].claimedNames.push(bg.name || "juego de mesa");
          }
        }
      }
    });

    (Array.isArray(c.reels) ? c.reels : []).forEach(rl => {
      (Array.isArray(rl.votes) ? rl.votes : []).forEach(vEm => {
        const k = (vEm || "").toLowerCase();
        if (memberMetrics[k]) memberMetrics[k].votesCastCount += 1;
      });
    });
  });

  (additionalsList || []).forEach(add => {
    const qty = Math.max(1, Number(add.targetQty) || 1);
    totalSlots += qty;
    const claimers = getItemClaimers(add);
    const nonEdible = isNonEdibleItem(add);
    const est = nonEdible ? 0 : getEffectiveItemCostMXN("add", null, add);
    totalEstimatedConsumables += est;
    filledSlots += Math.min(claimers.length, qty);
    if (claimers.length > 0) {
      const divisor = Math.max(claimers.length, qty);
      const share = est > 0 ? Math.round(est / divisor) : 0;
      claimers.forEach(cl => {
        const em = (cl.email || "").toLowerCase();
        if (memberMetrics[em]) {
          memberMetrics[em].allClaimedItemsCount += 1;
          memberMetrics[em].itemsCount += 1;
          memberMetrics[em].basicsCount += 1;
          memberMetrics[em].claimedNames.push(add.name || "");
          if (nonEdible) memberMetrics[em].equipmentCount += 1;
          else memberMetrics[em].edibleItemsCount += 1;
          memberMetrics[em].estimatedCost += share;
        }
      });
    }
  });

  const hasRealExpenses = totalCommunityReal > 0;
  const rawReferenceShare = activeCount > 0
    ? (hasRealExpenses ? totalCommunityReal : totalEstimatedConsumables) / activeCount
    : 0;
  const fairCommunityShare = Math.round(totalCommunityReal / activeCount);
  const fairEstimatedShare = Math.round(totalEstimatedConsumables / activeCount);
  const referenceShare = hasRealExpenses ? fairCommunityShare : fairEstimatedShare;

  // ZONA DE EQUILIBRIO: meta dinámica para completar el 100% de lo que debemos llevar de forma pareja
  const fairItemsTarget = Math.max(1, Math.ceil(totalSlots / activeCount));
  const resolvedAuraMap = resolveUniqueMemberAuraColors(attendeesList);

  const list = Object.values(memberMetrics).map(m => {
    const isDeclined = m.user.attendance === "declined";
    const effectiveSpend = hasRealExpenses ? m.communityPaid : m.estimatedCost;
    const balance = isDeclined ? 0 : (effectiveSpend - referenceShare);
    const structuralFull = m.isHost || m.isDriver || m.isOrganizer;
    const rawUnits = m.itemsCount + (m.communityPaid > 0 ? 1 : 0);
    const effectiveUnits = structuralFull ? fairItemsTarget : Math.min(fairItemsTarget, rawUnits);
    const aportesCount =
      (m.allClaimedItemsCount || 0) +
      (m.votesCastCount || 0) +
      (m.isDriver ? 1 : 0) +
      (m.communityPaid > 0 ? 1 : 0);
    m.aportesCount = aportesCount;

    let hostPts = 0;
    let organizerPts = 0;
    let driverPts = 0;
    let economicPts = 0;
    let logisticsPts = 0;
    let participationPts = 0;
    let attendancePts = 0;
    let rawSum = 0;
    let totalScore = 0;

    if (!isDeclined) {
      hostPts = m.isHost ? 45 : 0;
      organizerPts = m.isOrganizer ? 45 : 0;
      driverPts = m.isDriver ? 30 : 0;
      economicPts = rawReferenceShare > 0
        ? Math.min(50, Math.round((effectiveSpend / rawReferenceShare) * 50))
        : (effectiveSpend > 0 ? 50 : 0);
      logisticsPts = Math.min(20, (m.equipmentCount || 0) * 8);
      participationPts = Math.min(20, ((m.proposalsCount || 0) * 6) + ((m.votesCastCount || 0) * 3));
      attendancePts = m.user.attendance === "confirmed" ? 10 : 0;
      rawSum = hostPts + organizerPts + driverPts + economicPts + logisticsPts + participationPts + attendancePts;
      totalScore = Math.min(100, rawSum);
    }

    const scoreBreakdown = {
      hostPts,
      organizerPts,
      driverPts,
      economicPts,
      logisticsPts,
      participationPts,
      attendancePts,
      rawSum,
      totalScore
    };

    const balancePct = totalScore;
    const aura = getUserAuraColor(m.user, resolvedAuraMap);
    const auraIntensity = Number((balancePct / 100).toFixed(2));

    return {
      ...m,
      effectiveSpend,
      balance,
      specialtyBadges: [],
      effectiveUnits,
      balancePct,
      scoreBreakdown,
      aura,
      auraIntensity,
      score: totalScore
    };
  });

  // Asignar un título ÚNICO a cada integrante según sus decisiones y aportes (TitlesEngine)
  const titleResolution = assignUniqueMemberTitles(list, referenceShare);

  // Estados horizontales de equilibrio basados en puntaje proporcional (100 pts)
  list.forEach(m => {
    const att = m.user.attendance || "pending";
    const totalScore = Number(m.balancePct) || 0;
    const hasContributions = Boolean(
      m.isHost ||
      m.isOrganizer ||
      m.isDriver ||
      m.itemsCount > 0 ||
      m.communityPaid > 0 ||
      m.proposalsCount > 0 ||
      m.votesCastCount > 0
    );

    if (att === "declined") {
      m.tierKey = "declined";
      m.tierLabel = "No va";
      m.isBalanced = false;
      return;
    }

    if (totalScore >= 80) {
      m.tierKey = "balanced";
      m.tierLabel = "En equilibrio";
      m.isBalanced = true;
      return;
    }

    if (totalScore > 0 && (hasContributions || totalScore >= 20)) {
      m.tierKey = "progress";
      m.tierLabel = `En camino (${totalScore} pts)`;
      m.isBalanced = false;
      return;
    }

    if (att === "confirmed" || att === "seen") {
      m.tierKey = "confirmed_open";
      m.tierLabel = "Confirmado";
      m.isBalanced = false;
      return;
    }

    m.tierKey = "pending";
    m.tierLabel = "Por confirmar";
    m.isBalanced = false;
  });

  const tierRank = { balanced: 0, progress: 1, confirmed_open: 2, pending: 3, declined: 4 };
  list.sort((a, b) => {
    if (Boolean(a.isOrganizer) !== Boolean(b.isOrganizer)) return a.isOrganizer ? -1 : 1;
    if (tierRank[a.tierKey] !== tierRank[b.tierKey]) return tierRank[a.tierKey] - tierRank[b.tierKey];
    if ((b.balancePct || 0) !== (a.balancePct || 0)) return (b.balancePct || 0) - (a.balancePct || 0);
    return (a.user.name || "").localeCompare(b.user.name || "");
  });

  const totalSeatsWithDrivers = (carsList || []).reduce((acc, c) => acc + Math.max(0, Number(c.seats) || 0) + 1, 0);
  const occupiedSeatsWithDrivers = (carsList || []).reduce((acc, c) => acc + ((c.passengers || []).length) + 1, 0);

  return {
    members: list,
    activeCount,
    confirmedCount: (attendeesList || []).filter(u => u.attendance === "confirmed").length,
    declinedCount: (attendeesList || []).filter(u => u.attendance === "declined").length,
    totalSlots,
    filledSlots,
    fairItemsTarget,
    progressPct: totalSlots > 0 ? Math.min(100, Math.round((filledSlots / totalSlots) * 100)) : 0,
    totalCommunityReal,
    totalPersonalReal,
    fairCommunityShare,
    totalEstimatedConsumables,
    fairEstimatedShare,
    referenceShare,
    hasRealExpenses,
    totalSeatsWithDrivers,
    occupiedSeatsWithDrivers,
    titleResolution
  };
}

window.isNonEdibleItem = isNonEdibleItem;
window.openEditCarModal = openEditCarModal;
window.toggleVoteCollab = toggleVoteCollab;
window.toggleItemNonEdible = toggleItemNonEdible;
window.addExpenseRecord = addExpenseRecord;
window.deleteExpenseRecord = deleteExpenseRecord;
window.computePosadaFinanceAndTiers = computePosadaFinanceAndTiers;


// ============================================================================
// PASO 4: RENDERIZADO DE ESTIMADOR EN VIVO, GASTOS Y CALCULADORA SPLITWISE
// ============================================================================
function setBudgetOverride(overrideKey, rawValue) {
  if (!overrideKey) return;
  if (!budgetOverrides || typeof budgetOverrides !== "object") budgetOverrides = {};
  if (rawValue === "" || rawValue === null || rawValue === undefined) {
    delete budgetOverrides[overrideKey];
  } else {
    const parsed = Math.round(Number(rawValue));
    if (!Number.isFinite(parsed) || parsed < 0) {
      showToast("Ingresa un monto válido ($0 o mayor).");
      renderExpensesSection();
      return;
    }
    budgetOverrides[overrideKey] = parsed;
  }
  saveState();
  renderAll();
  showToast("Estimado actualizado");
}

function getBudgetCalcContext(fin) {
  const calc = window.PosadaModules && window.PosadaModules.ExpensesCalculator;
  if (!calc || typeof calc.computeBudgetEstimate !== "function") {
    return { calc: null, est: null, transfers: [] };
  }
  const est = calc.computeBudgetEstimate({
    collabs: collaborations,
    additionals: additionalsList,
    activeCount: fin.activeCount,
    budgetOverrides,
    expenses: expensesList,
    isNonEdibleFn: isNonEdibleItem,
    estimateCostFn: estimateTotalCostMXNFor13
  });
  const transfers = typeof calc.computeMinimumTransfers === "function"
    ? calc.computeMinimumTransfers(fin.members || [])
    : [];
  return { calc, est, transfers };
}

function getUnifiedCategoriesList() {
  const calc = window.PosadaModules && window.PosadaModules.ExpensesCalculator;
  if (calc && Array.isArray(calc.UNIFIED_CATEGORIES) && calc.UNIFIED_CATEGORIES.length > 0) {
    return calc.UNIFIED_CATEGORIES;
  }
  return [
    { key: "drinks",    label: "Bebidas" },
    { key: "basics",    label: "Esenciales / Básicos" },
    { key: "food",      label: "Comida / Parrilla" },
    { key: "fun",       label: "Juegos / Ambiente / Música" },
    { key: "equipment", label: "Equipo / Logística ($0)" }
  ];
}

function classifyUnifiedCategorySafe(itemOrName, opts = {}) {
  const calc = window.PosadaModules && window.PosadaModules.ExpensesCalculator;
  if (calc && typeof calc.classifyUnifiedCategory === "function") {
    return calc.classifyUnifiedCategory(itemOrName, opts);
  }
  return "fun";
}

function getCategoryMetaSafe(catKey) {
  const calc = window.PosadaModules && window.PosadaModules.ExpensesCalculator;
  if (calc && typeof calc.getCategoryMeta === "function") {
    return calc.getCategoryMeta(catKey);
  }
  const found = getUnifiedCategoriesList().find(c => c.key === catKey);
  return found || { key: catKey || "fun", label: "Juegos / Ambiente / Música" };
}

function renderCategoryLegendHtml() {
  const cats = getUnifiedCategoriesList();
  return `<div class="unified-cat-legend" aria-label="Leyenda de categorías">${cats.map(c =>
    `<span class="unified-cat-legend-item cat-${escapeHtmlSafe(c.key)}"><span class="unified-cat-dot"></span><span>${escapeHtmlSafe(c.label)}</span></span>`
  ).join("")}</div>`;
}

function copyPlainTextToClipboard(text) {
  const str = String(text || "");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(str).catch(() => {});
    return;
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = str;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  } catch (e) {}
}

function copyMySummaryText() {
  if (!currentUser) {
    openModal("modalAuth");
    return;
  }
  const text = buildUserSummaryPlainText(currentUser);
  copyPlainTextToClipboard(text);
  showToast("Tu resumen fue copiado al portapapeles");
}

function copySettlementText() {
  const fin = computePosadaFinanceAndTiers();
  const { calc, est, transfers } = getBudgetCalcContext(fin);
  let text = "";
  if (calc && typeof calc.formatSettlementText === "function") {
    text = calc.formatSettlementText(est, transfers, fin.referenceShare);
  } else {
    text = `POSADA CHELEM 2026 — CUENTAS Y LIQUIDACIÓN\nCuota justa: $${fin.referenceShare} MXN`;
  }
  copyPlainTextToClipboard(text);
  showToast("Resumen de liquidación copiado");
}

function resolveExpenseCategoryKey(exp) {
  if (!exp) return "fun";
  const validKeys = new Set(getUnifiedCategoriesList().map(c => c.key));
  if (exp.categoryKey && validKeys.has(String(exp.categoryKey).trim().toLowerCase())) {
    return String(exp.categoryKey).trim().toLowerCase();
  }
  const linked = exp.linkedItemId ? String(exp.linkedItemId).trim() : "";
  if (linked.startsWith("collab:")) {
    const parts = linked.split(":");
    const cid = parts[1];
    const iid = parts.slice(2).join(":");
    const col = (collaborations || []).find(c => String(c.id) === String(cid));
    const it = col && Array.isArray(col.items) ? col.items.find(i => String(i.id) === String(iid)) : null;
    if (it) {
      return classifyUnifiedCategorySafe(it, {
        sourceType: "collab_item",
        collabCategory: col.category,
        isNonEdible: isNonEdibleItem(it)
      });
    }
  } else if (linked.startsWith("add:")) {
    const aid = linked.slice(4);
    const add = (additionalsList || []).find(a => String(a.id) === String(aid));
    if (add) {
      return classifyUnifiedCategorySafe(add, {
        sourceType: "additional",
        isNonEdible: isNonEdibleItem(add),
        isBasic: true
      });
    }
  }
  return classifyUnifiedCategorySafe(exp.title || "");
}

function populateExpenseLinkedItemSelect(calc) {
  const sel = document.getElementById("expenseLinkedItemSelect");
  if (!sel) return;
  const prevVal = sel.value;
  const getKey = (sourceType, collabId, itemId) =>
    calc && typeof calc.getItemOverrideKey === "function"
      ? calc.getItemOverrideKey(sourceType, collabId, itemId)
      : (sourceType === "collab" ? `collab:${collabId}:${itemId}` : `add:${itemId}`);

  const confirmedCollabs = (collaborations || []).filter(c => c && c.decisionStatus === "confirmed");
  const collabOptions = [];
  confirmedCollabs.forEach(c => {
    (c.items || []).forEach(it => {
      if (!it || isNonEdibleItem(it)) return;
      const key = getKey("collab", c.id, it.id);
      const estAmt = getEffectiveItemCostMXN("collab", c.id, it);
      const catKey = classifyUnifiedCategorySafe(it, {
        sourceType: "collab_item",
        collabCategory: c.category,
        isNonEdible: false
      });
      collabOptions.push(
        `<option value="${escapeHtmlSafe(key)}" data-title="${escapeHtmlSafe(it.name)}" data-amount="${estAmt}" data-category="${escapeHtmlSafe(catKey)}">${escapeHtmlSafe(it.name)} (${escapeHtmlSafe(c.title)} · ~$${estAmt})</option>`
      );
    });
  });

  const addOptions = [];
  (additionalsList || []).forEach(add => {
    if (!add || isNonEdibleItem(add)) return;
    const key = getKey("add", null, add.id);
    const estAmt = getEffectiveItemCostMXN("add", null, add);
    const catKey = classifyUnifiedCategorySafe(add, {
      sourceType: "additional",
      isNonEdible: false,
      isBasic: true
    });
    addOptions.push(
      `<option value="${escapeHtmlSafe(key)}" data-title="${escapeHtmlSafe(add.name)}" data-amount="${estAmt}" data-category="${escapeHtmlSafe(catKey)}">${escapeHtmlSafe(add.name)} (Básico · ~$${estAmt})</option>`
    );
  });

  let html = `<option value="">Sin vincular (gasto general)</option>`;
  if (collabOptions.length > 0) {
    html += `<optgroup label="Actividades confirmadas">${collabOptions.join("")}</optgroup>`;
  }
  if (addOptions.length > 0) {
    html += `<optgroup label="Básicos de casa">${addOptions.join("")}</optgroup>`;
  }
  sel.innerHTML = html;
  if (prevVal && Array.from(sel.options).some(o => o.value === prevVal)) {
    sel.value = prevVal;
  }
}

function resolveLinkedItemLabel(linkedItemId) {
  if (!linkedItemId) return "";
  const idStr = String(linkedItemId);
  if (idStr.startsWith("collab:")) {
    const parts = idStr.split(":");
    const cid = parts[1];
    const iid = parts.slice(2).join(":");
    const col = (collaborations || []).find(c => String(c.id) === String(cid));
    const it = col && Array.isArray(col.items) ? col.items.find(i => String(i.id) === String(iid)) : null;
    if (it) return `${it.name} (${col.title})`;
  } else if (idStr.startsWith("add:")) {
    const aid = idStr.slice(4);
    const add = (additionalsList || []).find(a => String(a.id) === String(aid));
    if (add) return `${add.name} (Básico)`;
  }
  return "";
}

function renderExpensesSection() {
  const estTotalEl = document.getElementById("budgetEstTotal");
  const estPerPersonEl = document.getElementById("budgetEstPerPerson");
  const realVsEstEl = document.getElementById("budgetRealVsEst");
  const breakdownEl = document.getElementById("budgetBreakdownList");
  const stripEl = document.getElementById("expensesSummaryStrip");
  const rankEl = document.getElementById("expensesRankingContainer");
  const listEl = document.getElementById("expensesListContainer");
  const transfersEl = document.getElementById("settlementTransfersContainer");
  if (!stripEl && !rankEl && !listEl && !breakdownEl && !transfersEl) return;

  const legendEl = document.getElementById("expensesCategoryLegend");
  if (legendEl) legendEl.innerHTML = renderCategoryLegendHtml();

  const fin = computePosadaFinanceAndTiers();
  const { calc, est, transfers } = getBudgetCalcContext(fin);

  populateExpenseLinkedItemSelect(calc);

  if (est) {
    if (estTotalEl) estTotalEl.textContent = `$${est.estimatedTotal} MXN`;
    if (estPerPersonEl) estPerPersonEl.textContent = `$${est.estimatedPerPerson} MXN`;
    if (realVsEstEl) {
      realVsEstEl.classList.remove("is-over", "is-under");
      if (est.realCommunityTotal > 0) {
        const diff = est.varianceMxn;
        if (diff > 0) {
          realVsEstEl.textContent = `Real: $${est.realCommunityTotal} (+$${diff} vs est.)`;
          realVsEstEl.classList.add("is-over");
        } else if (diff < 0) {
          realVsEstEl.textContent = `Real: $${est.realCommunityTotal} (-$${Math.abs(diff)} vs est.)`;
          realVsEstEl.classList.add("is-under");
        } else {
          realVsEstEl.textContent = `Real: $${est.realCommunityTotal} (exacto al est.)`;
          realVsEstEl.classList.add("is-under");
        }
      } else {
        realVsEstEl.textContent = `Estimado · ${est.activeCount} activos`;
      }
    }

    if (breakdownEl) {
      const nonEmptyCats = (est.breakdownByCategory || []).filter(cat => cat.items.length > 0 || cat.real > 0);
      if (nonEmptyCats.length === 0) {
        breakdownEl.innerHTML = `<div style="font-size:0.8rem; color:var(--ink-muted); padding:10px; border:1px dashed var(--border); border-radius:var(--radius-sm);">Confirma actividades en Decidir para ver el desglose estimado por rubro.</div>`;
      } else {
        breakdownEl.innerHTML = nonEmptyCats.map(cat => {
          const rowsHtml = cat.items.map(it => {
            const safeKey = escapeHtmlSafe(it.overrideKey).replace(/'/g, "&#39;");
            const rightHtml = it.isNonEdible
              ? `<span class="badge-non-edible">$0 MXN</span>`
              : `<input type="number" class="budget-override-input" min="0" step="10" value="${it.effectiveEstimate}" aria-label="Costo estimado de ${escapeHtmlSafe(it.name)}" onchange="setBudgetOverride('${safeKey}', this.value)" />`;
            return `
              <div class="budget-breakdown-row">
                <div style="min-width:0;">
                  <strong style="color:var(--ink);">${escapeHtmlSafe(it.name)}</strong>
                  <span class="expense-rank-sub" style="display:block;">${escapeHtmlSafe(it.sourceTitle)} &bull; ${it.isCovered ? "Cubierto" : "Sin asignar"}</span>
                </div>
                ${rightHtml}
              </div>
            `;
          }).join("");

          const realTag = cat.real > 0 ? ` · Real: $${cat.real} MXN` : "";
          return `
            <div class="budget-category-box cat-${escapeHtmlSafe(cat.key)}" data-cat="${escapeHtmlSafe(cat.key)}">
              <div class="budget-category-head">
                <span class="cat-badge cat-${escapeHtmlSafe(cat.key)}">${escapeHtmlSafe(cat.label)}</span>
                <span style="font-family:var(--font-mono);">Est: $${cat.estimated} MXN${realTag}</span>
              </div>
              ${rowsHtml}
            </div>
          `;
        }).join("") + (est.unlinkedRealTotal > 0
          ? `<div class="expense-rank-sub" style="padding:4px 2px;">Gastos comunitarios sin vincular a un insumo: <strong>$${est.unlinkedRealTotal} MXN</strong></div>`
          : "");
      }
    }
  }

  if (stripEl) {
    const equipCount = (fin.members || []).reduce((acc, m) => acc + (m.equipmentCount || 0), 0);
    stripEl.innerHTML = `
      <div class="expense-kpi-card is-highlight">
        <span class="expense-kpi-label">${fin.hasRealExpenses ? "Cuota justa comunitaria" : "Cuota estimada"}</span>
        <strong class="expense-kpi-value">$${fin.referenceShare} MXN</strong>
        <span class="expense-kpi-sub">Entre ${fin.activeCount} asistentes activos</span>
      </div>
      <div class="expense-kpi-card">
        <span class="expense-kpi-label">Gasto comunitario real</span>
        <strong class="expense-kpi-value">$${fin.totalCommunityReal} MXN</strong>
        <span class="expense-kpi-sub">Entra a división equitativa</span>
      </div>
      <div class="expense-kpi-card">
        <span class="expense-kpi-label">Gastos personales</span>
        <strong class="expense-kpi-value">$${fin.totalPersonalReal} MXN</strong>
        <span class="expense-kpi-sub">Visibles sin inflar la cuota</span>
      </div>
      <div class="expense-kpi-card">
        <span class="expense-kpi-label">Equipo / Préstamo</span>
        <strong class="expense-kpi-value">$0 MXN</strong>
        <span class="expense-kpi-sub">${equipCount} insumo${equipCount === 1 ? "" : "s"} no comestible${equipCount === 1 ? "" : "s"}</span>
      </div>
    `;
  }

  if (rankEl) {
    const activeMembers = (fin.members || [])
      .filter(m => m.tierKey !== "declined")
      .sort((a, b) => (b.effectiveSpend - a.effectiveSpend) || (b.score - a.score));

    rankEl.innerHTML = activeMembers.map((m, idx) => {
      const bal = Math.round(m.balance || 0);
      let balClass = "is-even";
      let balText = "Al día";
      if (bal > 20) {
        balClass = "is-positive";
        balText = `+$${bal} a favor`;
      } else if (bal < -20) {
        balClass = "is-negative";
        balText = `-$${Math.abs(bal)} por cubrir`;
      }
      const personalNote = m.personalPaid > 0 ? ` • Personal: $${m.personalPaid}` : "";
      const spendLabel = fin.hasRealExpenses
        ? `Comunitario: $${m.communityPaid}${personalNote}`
        : `Estimado insumos: $${m.estimatedCost}${personalNote}`;

      return `
        <div class="expense-rank-row ${m.isOrganizer ? "is-organizer-row" : ""}">
          <div class="expense-rank-left">
            <span class="expense-rank-pos">#${idx + 1}</span>
            <div>
              <div class="expense-rank-name">${escapeHtmlSafe(m.user.name)}${m.isOrganizer ? ' <span class="organizer-micro-tag">Organizador</span>' : ""}${m.isDriver ? " (VIP)" : ""}</div>
              <div class="expense-rank-sub">${spendLabel}</div>
            </div>
          </div>
          <span class="expense-balance-pill ${balClass}">${balText}</span>
        </div>
      `;
    }).join("");
  }

  if (transfersEl) {
    if (transfers.length === 0) {
      transfersEl.innerHTML = `<div style="font-size:0.8rem; color:var(--ink-muted); padding:10px; text-align:center; border:1px dashed var(--border); border-radius:var(--radius-sm);">Todo al día: sin transferencias pendientes.</div>`;
    } else {
      const prefixNote = !fin.hasRealExpenses
        ? `<div class="expense-rank-sub" style="margin-bottom:4px;">Proyección preliminar según insumos apartados (se ajusta al registrar gastos reales):</div>`
        : "";
      transfersEl.innerHTML = prefixNote + transfers.map(t => `
        <div class="settlement-transfer-row">
          <span style="font-size:0.84rem; color:var(--ink);"><strong>${escapeHtmlSafe(t.fromName)}</strong> &rarr; <strong>${escapeHtmlSafe(t.toName)}</strong></span>
          <span class="settlement-amount-pill">$${t.amount} MXN</span>
        </div>
      `).join("");
    }
  }

  if (listEl) {
    const records = Array.isArray(expensesList) ? expensesList : [];
    if (records.length === 0) {
      listEl.innerHTML = `<div style="font-size:0.8rem; color:var(--ink-muted); padding:12px; text-align:center; border:1px dashed var(--border); border-radius:var(--radius-sm);">Aún no hay gastos reales registrados. Usa el formulario de arriba para anotar compras comunitarias o personales.</div>`;
    } else {
      listEl.innerHTML = records.map(exp => {
        const isPersonal = exp.type === "personal";
        const canDel = currentUser && (
          (exp.paidByEmail || "").toLowerCase() === (currentUser.email || "").toLowerCase() ||
          isAdminUser()
        );
        const linkedLabel = resolveLinkedItemLabel(exp.linkedItemId);
        const catKey = resolveExpenseCategoryKey(exp);
        const catMeta = getCategoryMetaSafe(catKey);
        return `
          <div class="expense-ledger-item cat-${escapeHtmlSafe(catKey)}" data-cat="${escapeHtmlSafe(catKey)}">
            <div style="min-width:0;">
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <span class="expense-scope-tag ${isPersonal ? "is-personal" : "is-community"}">${isPersonal ? "Personal" : "Comunitario"}</span>
                <span class="cat-badge cat-${escapeHtmlSafe(catKey)}">${escapeHtmlSafe(catMeta.label)}</span>
                <strong style="font-size:0.86rem; color:var(--ink);">${escapeHtmlSafe(exp.title)}</strong>
              </div>
              <div class="expense-rank-sub">${escapeHtmlSafe(exp.paidByName || exp.paidByEmail)}${linkedLabel ? ` &bull; Vinculado: ${escapeHtmlSafe(linkedLabel)}` : ""}${exp.notes ? ` &bull; ${escapeHtmlSafe(exp.notes)}` : ""}</div>
            </div>
            <div style="display:flex; align-items:center; gap:8px; flex-shrink:0;">
              <strong style="font-family:var(--font-mono); font-size:0.86rem;">$${exp.amount}</strong>
              ${canDel ? `<button type="button" class="subitem-btn-icon delete" onclick="deleteExpenseRecord('${exp.id}')" title="Eliminar gasto">&times;</button>` : ""}
            </div>
          </div>
        `;
      }).join("");
    }
  }
}


// ============================================================================
// PASO 5: RESUMEN VISUAL COMPARTIBLE (GRÁFICAS SVG + EXPORT PNG HD + COPIAR TEXTO)
// ============================================================================
let visualSummaryMode = "member"; // "member" | "general"

const EPIC_TIER_COLORS = {
  balanced: "#059669",
  progress: "#0284C7",
  confirmed_open: "#52525B",
  pending: "#A1A1AA",
  declined: "#A1A1AA"
};

function setVisualSummaryMode(mode = "member") {
  visualSummaryMode = mode === "general" ? "general" : "member";
  const bar = document.getElementById("visualSummaryModeBar");
  if (bar) {
    bar.querySelectorAll("[data-summary-mode]").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-summary-mode") === visualSummaryMode);
    });
  }
  const sel = document.getElementById("visualSummaryMemberSelect");
  if (sel) sel.style.display = visualSummaryMode === "member" ? "" : "none";
  renderVisualSummarySection();
}

function buildSvgDonutChart(pct, centerText, title, subtitle, strokeColor = "#008F7A") {
  const safePct = Math.max(0, Math.min(100, Number(pct) || 0));
  const r = 46;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * (1 - safePct / 100);
  return `
    <div class="visual-chart-card">
      <span class="visual-chart-title">${title}</span>
      <svg width="128" height="128" viewBox="0 0 128 128" role="img" aria-label="${title}: ${centerText}">
        <circle cx="64" cy="64" r="${r}" fill="none" stroke="rgba(17,18,20,0.08)" stroke-width="11" />
        <circle cx="64" cy="64" r="${r}" fill="none" stroke="${strokeColor}" stroke-width="11"
          stroke-linecap="round"
          stroke-dasharray="${circ.toFixed(1)}"
          stroke-dashoffset="${dashOffset.toFixed(1)}"
          transform="rotate(-90 64 64)" />
        <text x="64" y="62" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="22" font-weight="700" fill="#111214">${centerText}</text>
        <text x="64" y="80" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="600" fill="#575B66">${subtitle}</text>
      </svg>
    </div>
  `;
}

function buildSvgBarChart(title, rows) {
  const maxVal = Math.max(1, ...rows.map(r => Number(r.value) || 0));
  const rowH = 30;
  const height = Math.max(70, rows.length * rowH + 14);
  const barsHtml = rows.map((row, i) => {
    const y = i * rowH + 6;
    const barW = Math.max(4, Math.round(((Number(row.value) || 0) / maxVal) * 145));
    return `
      <text x="0" y="${y + 13}" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600" fill="#111214">${row.label}</text>
      <rect x="86" y="${y + 3}" width="145" height="12" rx="6" fill="rgba(17,18,20,0.07)" />
      <rect x="86" y="${y + 3}" width="${barW}" height="12" rx="6" fill="${row.color || "#008F7A"}" />
      <text x="238" y="${y + 13}" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="#111214">${row.displayValue}</text>
    `;
  }).join("");

  return `
    <div class="visual-chart-card" style="align-items:stretch;">
      <span class="visual-chart-title" style="text-align:center;">${title}</span>
      <svg width="100%" viewBox="0 0 295 ${height}" role="img" aria-label="${title}">
        ${barsHtml}
      </svg>
    </div>
  `;
}

function getSelectedSummaryMember(fin) {
  const sel = document.getElementById("visualSummaryMemberSelect");
  const members = fin.members || [];
  if (sel) {
    const prevVal = sel.value;
    if (sel.options.length !== members.length) {
      sel.innerHTML = members.map(m => `<option value="${m.user.email}">${m.user.name}</option>`).join("");
    }
    if (prevVal && members.some(m => m.user.email === prevVal)) {
      sel.value = prevVal;
    } else if (currentUser && members.some(m => m.user.email.toLowerCase() === currentUser.email.toLowerCase())) {
      const match = members.find(m => m.user.email.toLowerCase() === currentUser.email.toLowerCase());
      if (match) sel.value = match.user.email;
    }
    sel.style.display = visualSummaryMode === "member" ? "" : "none";
  }
  const targetEmail = (sel && sel.value) || (currentUser && currentUser.email) || (members[0] && members[0].user.email) || "";
  return members.find(m => m.user.email.toLowerCase() === targetEmail.toLowerCase()) || members[0] || null;
}

function getMemberItemsSnapshot(email) {
  const em = (email || "").toLowerCase();
  const items = [];
  (collaborations || []).forEach(c => {
    (c.items || []).forEach(it => {
      const claimers = getItemClaimers(it);
      if (claimers.some(cl => (cl.email || "").toLowerCase() === em)) {
        items.push({ name: it.name, source: c.title, nonEdible: isNonEdibleItem(it) });
      }
    });
  });
  (additionalsList || []).forEach(a => {
    const claimers = getItemClaimers(a);
    if (claimers.some(cl => (cl.email || "").toLowerCase() === em)) {
      items.push({ name: a.name, source: "Básico", nonEdible: isNonEdibleItem(a) });
    }
  });
  return items;
}

function getMemberTransportLabel(email) {
  const em = (email || "").toLowerCase();
  const ownCar = (carsList || []).find(c => (c.driverEmail || "").toLowerCase() === em);
  if (ownCar) {
    return `Conductor VIP (${ownCar.model || "Auto"} • ${(ownCar.passengers || []).length}/${ownCar.seats || 4} pas.)`;
  }
  const rideCar = (carsList || []).find(c =>
    Array.isArray(c.passengers) && c.passengers.some(p => (p.email || "").toLowerCase() === em)
  );
  if (rideCar) return `Pasajero con ${rideCar.driver}`;
  return "Sin asiento asignado aún";
}

function getMemberDetailedTransportInfo(email) {
  const em = (email || "").toLowerCase();
  const ownCar = (carsList || []).find(c => (c.driverEmail || "").toLowerCase() === em);
  if (ownCar) {
    const cap = Math.max(1, Number(ownCar.seats) || 3);
    const pass = Array.isArray(ownCar.passengers) ? ownCar.passengers : [];
    const free = Math.max(0, cap - pass.length);
    const names = pass.map(p => p.name).filter(Boolean);
    return {
      role: "driver",
      headline: `Manejas tu ${ownCar.model || "coche"}`,
      detail: `Sale de ${ownCar.zone || "Mérida"} (${ownCar.time || "hora por definir"}) · ${free} lugares libres, ${pass.length} ocupados`,
      passengersText: names.length > 0 ? `Van contigo: ${names.join(", ")}` : "Aún sin pasajeros anotados"
    };
  }
  const rideCar = (carsList || []).find(c =>
    Array.isArray(c.passengers) && c.passengers.some(p => (p.email || "").toLowerCase() === em)
  );
  if (rideCar) {
    return {
      role: "passenger",
      headline: `Vas con ${rideCar.driver}`,
      detail: `${rideCar.model || "Coche"} · Sale de ${rideCar.zone || "Mérida"} (${rideCar.time || "hora por definir"})`,
      passengersText: ""
    };
  }
  return {
    role: "none",
    headline: "Sin lugar en coche todavía",
    detail: "Elige un coche disponible o registra el tuyo en la pestaña Coches.",
    passengersText: ""
  };
}

function getNaturalAttendanceLabel(att) {
  if (att === "confirmed") return "Confirmado — Sí voy a Chelem";
  if (att === "declined") return "No podré asistir";
  if (att === "seen") return "Invitación vista — falta confirmar";
  return "Por confirmar asistencia";
}

function renderVisualSummarySection() {
  const stageWrap = document.getElementById("visualSummaryStage");
  const chartsWrap = document.getElementById("visualSummaryChartsWrap");
  const detailsWrap = document.getElementById("visualSummaryDetailsWrap");
  if (!chartsWrap || !detailsWrap) return;

  if (stageWrap) stageWrap.classList.add("event-pass-stage");
  detailsWrap.className = "event-pass-card";

  const fin = computePosadaFinanceAndTiers();

  if (visualSummaryMode === "member") {
    const m = getSelectedSummaryMember(fin);
    if (!m) return;
    const isOrg = Boolean(m.isOrganizer);
    const tierColor = isOrg ? "#0EA5E9" : (EPIC_TIER_COLORS[m.tierKey] || "#008F7A");
    const shareTarget = Math.max(1, fin.referenceShare || 1);
    const coveragePct = m.tierKey === "declined" ? 0 : Math.min(100, Math.round((m.effectiveSpend / shareTarget) * 100));
    const items = getMemberItemsSnapshot(m.user.email);
    const carInfo = getMemberDetailedTransportInfo(m.user.email);
    const attText = getNaturalAttendanceLabel(m.user.attendance);
    const bal = Math.round(m.balance || 0);
    const balText = bal > 20 ? `+$${bal} MXN a tu favor` : (bal < -20 ? `Te faltan $${Math.abs(bal)} MXN por cubrir` : "Estás al día");

    chartsWrap.innerHTML =
      buildSvgDonutChart(coveragePct, `${coveragePct}%`, "Aporte frente a la cuota", isOrg ? "Organizador" : m.tierLabel, tierColor) +
      buildSvgBarChart("Resumen de gasto (MXN)", [
        { label: "Tu aporte", value: m.effectiveSpend, displayValue: `$${m.effectiveSpend}`, color: tierColor },
        { label: "Cuota ideal", value: fin.referenceShare, displayValue: `$${fin.referenceShare}`, color: "#008F7A" },
        { label: "Gasto propio", value: m.personalPaid, displayValue: `$${m.personalPaid}`, color: "#D97706" }
      ]);

    const itemsListHtml = items.length === 0
      ? `<li>Todavía no apartas cosas extra para compartir.</li>`
      : items.slice(0, 7).map(it => `<li>&bull; <strong>${escapeHtmlSafe(it.name)}</strong> <span style="color:var(--ink-muted);">(${escapeHtmlSafe(it.source)}${it.nonEdible ? " · $0" : ""})</span></li>`).join("") +
        (items.length > 7 ? `<li style="color:var(--ink-muted);">+ ${items.length - 7} más</li>` : "");

    detailsWrap.innerHTML = `
      <div class="event-pass-header">
        <div>
          <span class="event-pass-badge">Pase de Evento &middot; Posada Chelem 2026</span>
          <h3 class="event-pass-title">${escapeHtmlSafe(m.user.name)}</h3>
          <div class="event-pass-meta">S&aacute;b 19 &ndash; Dom 20 Dic 2026 &middot; Casa de Reyvell, Chelem</div>
        </div>
        ${isOrg
          ? `<span class="tier-pill tier-organizer"><i class="tier-dot"></i>Organizador</span>`
          : `<span class="tier-pill tier-${escapeHtmlSafe(m.tierKey)}"><i class="tier-dot"></i>${escapeHtmlSafe(m.tierLabel)}</span>`}
      </div>

      <div class="event-pass-grid">
        <div class="event-pass-block">
          <span class="event-pass-block-title">&iquest;Qu&eacute; llevo yo?</span>
          <span class="event-pass-yeti-pill">Mi Termo / YETI (obligatorio &middot; $0 MXN)</span>
          <ul class="event-pass-list">
            ${itemsListHtml}
          </ul>
        </div>

        <div class="event-pass-block">
          <span class="event-pass-block-title">&iquest;C&oacute;mo voy?</span>
          <ul class="event-pass-list">
            <li><strong>${escapeHtmlSafe(attText)}</strong></li>
            <li>Tu aporte: <strong>$${m.effectiveSpend} MXN</strong></li>
            <li>Cuota del grupo: $${fin.referenceShare} MXN (${escapeHtmlSafe(balText)})</li>
          </ul>
        </div>

        <div class="event-pass-block">
          <span class="event-pass-block-title">&iquest;En qu&eacute; coche voy?</span>
          <ul class="event-pass-list">
            <li><strong>${escapeHtmlSafe(carInfo.headline)}</strong></li>
            <li>${escapeHtmlSafe(carInfo.detail)}</li>
            ${carInfo.passengersText ? `<li style="color:var(--ink-secondary);">${escapeHtmlSafe(carInfo.passengersText)}</li>` : ""}
          </ul>
        </div>
      </div>
    `;
  } else {
    const confirmedCount = (attendeesList || []).filter(u => u.attendance === "confirmed").length;
    const totalGuests = (attendeesList || []).length || 12;
    const confirmPct = Math.round((confirmedCount / totalGuests) * 100);
    let totalCarCapacity = 0;
    let takenSeats = 0;
    (carsList || []).forEach(c => {
      const s = Number(c.seats) || 3;
      const p = Array.isArray(c.passengers) ? c.passengers.length : 0;
      totalCarCapacity += (s + 1);
      takenSeats += (p + 1);
    });
    const freeSeats = Math.max(0, totalCarCapacity - takenSeats);

    const tierCounts = { balanced: 0, progress: 0, confirmed_open: 0, pending: 0 };
    (fin.members || []).forEach(m => {
      if (tierCounts[m.tierKey] !== undefined) tierCounts[m.tierKey] += 1;
    });

    const topPlans = [...(collaborations || [])]
      .filter(c => c.decisionStatus !== "cancelled")
      .sort((a, b) => ((b.votes || []).length - (a.votes || []).length) || (calculateCollabTraction(b) - calculateCollabTraction(a)))
      .slice(0, 4);

    chartsWrap.innerHTML =
      buildSvgDonutChart(fin.progressPct, `${fin.progressPct}%`, "Cosas ya cubiertas", `${fin.filledSlots} de ${fin.totalSlots} listas`, "#008F7A") +
      buildSvgBarChart("Estado del grupo", [
        { label: "Al día", value: tierCounts.balanced, displayValue: `${tierCounts.balanced}`, color: "#059669" },
        { label: "Avanzando", value: tierCounts.progress, displayValue: `${tierCounts.progress}`, color: "#0284C7" },
        { label: "Confirmado", value: tierCounts.confirmed_open, displayValue: `${tierCounts.confirmed_open}`, color: "#52525B" },
        { label: "Por conf.", value: tierCounts.pending, displayValue: `${tierCounts.pending}`, color: "#A1A1AA" }
      ]);

    detailsWrap.innerHTML = `
      <div class="event-pass-header">
        <div>
          <span class="event-pass-badge">Pase General &middot; Posada Chelem 2026</span>
          <h3 class="event-pass-title">Resumen del Grupo</h3>
          <div class="event-pass-meta">S&aacute;b 19 &ndash; Dom 20 Dic 2026 &middot; Casa de Reyvell, Chelem</div>
        </div>
        <span class="tier-pill tier-balanced"><i class="tier-dot"></i>${fin.progressPct}% listo</span>
      </div>

      <div class="event-pass-grid">
        <div class="event-pass-block">
          <span class="event-pass-block-title">&iquest;Qu&eacute; llevamos?</span>
          <span class="event-pass-yeti-pill">Mi Termo / YETI (obligatorio &middot; $0 MXN)</span>
          <ul class="event-pass-list">
            <li><strong>${fin.filledSlots} de ${fin.totalSlots}</strong> cosas ya tienen qui&eacute;n las lleve.</li>
            ${topPlans.slice(0, 3).map(p => `<li>&bull; ${escapeHtmlSafe(p.title)} (${(p.votes || []).length} votos)</li>`).join("")}
          </ul>
        </div>

        <div class="event-pass-block">
          <span class="event-pass-block-title">&iquest;C&oacute;mo vamos?</span>
          <ul class="event-pass-list">
            <li><strong>${confirmedCount} de ${totalGuests}</strong> confirmados (${confirmPct}%)</li>
            <li>Cuota estimada: <strong>$${fin.referenceShare} MXN</strong> por persona</li>
            <li>Gastos registrados: $${fin.totalCommunityReal} MXN</li>
          </ul>
        </div>

        <div class="event-pass-block">
          <span class="event-pass-block-title">&iquest;En qu&eacute; coches vamos?</span>
          <ul class="event-pass-list">
            <li><strong>${freeSeats} disponibles &middot; ${takenSeats} ocupados</strong></li>
            ${(carsList || []).slice(0, 3).map(c => {
              const s = Number(c.seats) || 3;
              const p = Array.isArray(c.passengers) ? c.passengers.length : 0;
              return `<li>&bull; ${escapeHtmlSafe(c.driver)} (${escapeHtmlSafe(c.model || "Auto")}: ${Math.max(0, s - p)} libres)</li>`;
            }).join("")}
          </ul>
        </div>
      </div>
    `;
  }
}

function buildVisualSummaryText() {
  const fin = computePosadaFinanceAndTiers();
  if (visualSummaryMode === "member") {
    const m = getSelectedSummaryMember(fin);
    if (!m) return "Posada Chelem 2026";
    const items = getMemberItemsSnapshot(m.user.email);
    const carInfo = getMemberDetailedTransportInfo(m.user.email);
    const bal = Math.round(m.balance || 0);
    const balText = bal > 20 ? `+$${bal} MXN a tu favor` : (bal < -20 ? `Te faltan $${Math.abs(bal)} MXN` : "Al día");
    const itemsListText = [
      "• Mi Termo / YETI (obligatorio · $0 MXN)",
      ...items.map(it => `• ${it.name}${it.nonEdible ? " ($0)" : ""}`)
    ].join("\n");
    return [
      `*PASE POSADA CHELEM 2026 — ${m.user.name.toUpperCase()}*`,
      `Sáb 19 – Dom 20 Dic 2026 · Casa de Reyvell, Chelem`,
      `¿Cómo voy?: ${getNaturalAttendanceLabel(m.user.attendance)} (${balText})`,
      `¿En qué coche voy?: ${carInfo.headline} — ${carInfo.detail}`,
      `¿Qué llevo yo?:\n${itemsListText}`
    ].join("\n");
  }

  const confirmedCount = (attendeesList || []).filter(u => u.attendance === "confirmed").length;
  const totalGuests = (attendeesList || []).length || 12;
  let totalCarCapacity = 0;
  let takenSeats = 0;
  (carsList || []).forEach(c => {
    totalCarCapacity += (Number(c.seats) || 3) + 1;
    takenSeats += (Array.isArray(c.passengers) ? c.passengers.length : 0) + 1;
  });
  const freeSeats = Math.max(0, totalCarCapacity - takenSeats);
  const topPlans = [...(collaborations || [])]
    .filter(c => c.decisionStatus !== "cancelled")
    .sort((a, b) => ((b.votes || []).length - (a.votes || []).length))
    .slice(0, 4);
  const plansText = topPlans.length > 0
    ? topPlans.map(p => `• ${p.title} (${(p.votes || []).length} votos)`).join("\n")
    : "• Sin actividades registradas";

  return [
    `*PASE POSADA CHELEM 2026 — RESUMEN DEL GRUPO*`,
    `Sáb 19 – Dom 20 Dic 2026 · Casa de Reyvell, Chelem`,
    `Avance: ${fin.progressPct}% (${fin.filledSlots}/${fin.totalSlots} insumos cubiertos)`,
    `Confirmados: ${confirmedCount}/${totalGuests} | Coches: ${freeSeats} disponibles · ${takenSeats} ocupados`,
    `Cuota estimada: $${fin.referenceShare} MXN | Gasto real: $${fin.totalCommunityReal} MXN`,
    `Actividades principales:\n${plansText}`
  ].join("\n");
}

function copyVisualSummaryText() {
  const text = buildVisualSummaryText();
  copyPlainTextToClipboard(text);
  showToast("Resumen copiado al portapapeles");
}

async function shareOrDownloadVisualSummary() {
  const fin = computePosadaFinanceAndTiers();
  const scale = 2; // PNG HD 2x
  const W = 720;
  const H = 520;
  const canvas = document.createElement("canvas");
  canvas.width = W * scale;
  canvas.height = H * scale;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.scale(scale, scale);

  // Fondo editorial cálido
  ctx.fillStyle = "#F7F7F5";
  ctx.fillRect(0, 0, W, H);

  // Tarjeta principal Pase de Evento
  ctx.fillStyle = "#FFFFFF";
  ctx.strokeStyle = "rgba(9,9,11,0.12)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(22, 22, W - 44, H - 44, 18);
  ctx.fill();
  ctx.stroke();

  // Franja superior teal del Pase
  ctx.fillStyle = "#008F7A";
  ctx.beginPath();
  ctx.roundRect(22, 22, W - 44, 7, [18, 18, 0, 0]);
  ctx.fill();

  const drawDonut = (cx, cy, r, pct, color, valueTxt, subTxt) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(9,9,11,0.08)";
    ctx.lineWidth = 11;
    ctx.stroke();

    const start = -Math.PI / 2;
    const end = start + (Math.max(0, Math.min(100, pct)) / 100) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, start, end);
    ctx.strokeStyle = color;
    ctx.lineWidth = 11;
    ctx.lineCap = "round";
    ctx.stroke();

    ctx.fillStyle = "#09090B";
    ctx.font = "700 22px monospace";
    ctx.textAlign = "center";
    ctx.fillText(valueTxt, cx, cy + 5);

    ctx.fillStyle = "#52525B";
    ctx.font = "600 10.5px sans-serif";
    ctx.fillText(subTxt, cx, cy + 22);
    ctx.textAlign = "left";
  };

  const drawBars = (x, y, rows) => {
    const maxV = Math.max(1, ...rows.map(r => r.value || 0));
    rows.forEach((row, i) => {
      const ry = y + i * 30;
      ctx.fillStyle = "#09090B";
      ctx.font = "600 12px sans-serif";
      ctx.fillText(row.label, x, ry + 11);

      ctx.fillStyle = "rgba(9,9,11,0.07)";
      ctx.beginPath();
      ctx.roundRect(x + 96, ry, 210, 12, 6);
      ctx.fill();

      const bw = Math.max(6, Math.round(((row.value || 0) / maxV) * 210));
      ctx.fillStyle = row.color;
      ctx.beginPath();
      ctx.roundRect(x + 96, ry, bw, 12, 6);
      ctx.fill();

      ctx.fillStyle = "#09090B";
      ctx.font = "700 12px monospace";
      ctx.fillText(row.displayValue, x + 318, ry + 11);
    });
  };

  const drawPassBlock = (bx, by, bw, bh, title, lines, yetiText = "") => {
    ctx.fillStyle = "#FAFAFA";
    ctx.strokeStyle = "rgba(9,9,11,0.09)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#52525B";
    ctx.font = "700 10px monospace";
    ctx.fillText(title.toUpperCase(), bx + 12, by + 20);

    let cy = by + 38;
    if (yetiText) {
      ctx.fillStyle = "#ECFEFF";
      ctx.strokeStyle = "#67E8F9";
      ctx.beginPath();
      ctx.roundRect(bx + 10, cy - 12, bw - 20, 22, 11);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#0E7490";
      ctx.font = "700 10px sans-serif";
      ctx.fillText(yetiText, bx + 18, cy + 3);
      cy += 24;
    }

    ctx.fillStyle = "#18181B";
    ctx.font = "500 11px sans-serif";
    lines.slice(0, 5).forEach(ln => {
      const clipped = ln.length > 30 ? `${ln.slice(0, 29)}…` : ln;
      ctx.fillText(clipped, bx + 12, cy);
      cy += 18;
    });
  };

  let filename = "pase-posada-chelem-2026.png";
  let shareTitle = "Pase Posada Chelem 2026";
  let shareText = "Resumen de la Posada Chelem 2026 en Casa de Reyvell.";

  if (visualSummaryMode === "member") {
    const m = getSelectedSummaryMember(fin);
    if (!m) return;
    const isOrg = Boolean(m.isOrganizer);
    filename = `pase-posada-${m.user.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
    shareTitle = `Pase de ${m.user.name} · Posada Chelem 2026`;
    const color = isOrg ? "#0EA5E9" : (EPIC_TIER_COLORS[m.tierKey] || "#008F7A");
    const pct = m.tierKey === "declined" ? 0 : Math.min(100, Math.round((m.effectiveSpend / Math.max(1, fin.referenceShare)) * 100));
    const items = getMemberItemsSnapshot(m.user.email);
    const carInfo = getMemberDetailedTransportInfo(m.user.email);
    const bal = Math.round(m.balance || 0);
    const balText = bal > 20 ? `+$${bal} a tu favor` : (bal < -20 ? `Faltan $${Math.abs(bal)}` : "Al día");

    ctx.fillStyle = "#008F7A";
    ctx.font = "700 10.5px monospace";
    ctx.fillText("PASE DE EVENTO • SÁB 19 – DOM 20 DIC 2026 • CASA DE REYVELL", 46, 56);

    ctx.fillStyle = "#09090B";
    ctx.font = "700 28px Georgia, serif";
    ctx.fillText(m.user.name, 46, 92);

    ctx.fillStyle = isOrg ? "#F0F9FF" : color;
    ctx.beginPath();
    ctx.roundRect(W - 186, 58, 140, 28, 14);
    ctx.fill();
    if (isOrg) {
      ctx.strokeStyle = "#38BDF8";
      ctx.stroke();
    }
    ctx.fillStyle = isOrg ? "#0284C7" : "#FFFFFF";
    ctx.font = "700 11px monospace";
    ctx.textAlign = "center";
    ctx.fillText((isOrg ? "ORGANIZADOR" : m.tierLabel).toUpperCase(), W - 116, 76);
    ctx.textAlign = "left";

    drawDonut(118, 185, 50, pct, color, `${pct}%`, "Tu aporte");
    drawBars(224, 148, [
      { label: "Tu aporte", value: m.effectiveSpend, displayValue: `$${m.effectiveSpend}`, color },
      { label: "Cuota ideal", value: fin.referenceShare, displayValue: `$${fin.referenceShare}`, color: "#008F7A" },
      { label: "Gasto propio", value: m.personalPaid, displayValue: `$${m.personalPaid}`, color: "#D97706" }
    ]);

    const itemLines = items.length > 0
      ? items.slice(0, 4).map(it => `• ${it.name}${it.nonEdible ? " ($0)" : ""}`)
      : ["• Sin insumos extra todavía"];
    drawPassBlock(44, 278, 204, 182, "¿Qué llevo yo?", itemLines, "Mi Termo / YETI · $0");
    drawPassBlock(258, 278, 204, 182, "¿Cómo voy?", [
      getNaturalAttendanceLabel(m.user.attendance),
      `Aporte: $${m.effectiveSpend} MXN`,
      `Cuota: $${fin.referenceShare} MXN`,
      `Balance: ${balText}`
    ]);
    drawPassBlock(472, 278, 204, 182, "¿En qué coche voy?", [
      carInfo.headline,
      carInfo.detail,
      carInfo.passengersText
    ].filter(Boolean));
  } else {
    filename = "pase-posada-chelem-grupo.png";
    const confirmedCount = (attendeesList || []).filter(u => u.attendance === "confirmed").length;
    const totalGuests = (attendeesList || []).length || 12;
    let totalCarCapacity = 0;
    let takenSeats = 0;
    (carsList || []).forEach(c => {
      totalCarCapacity += (Number(c.seats) || 3) + 1;
      takenSeats += (Array.isArray(c.passengers) ? c.passengers.length : 0) + 1;
    });
    const freeSeats = Math.max(0, totalCarCapacity - takenSeats);
    const tierCounts = { balanced: 0, progress: 0, confirmed_open: 0, pending: 0 };
    (fin.members || []).forEach(m => { if (tierCounts[m.tierKey] !== undefined) tierCounts[m.tierKey] += 1; });

    ctx.fillStyle = "#008F7A";
    ctx.font = "700 10.5px monospace";
    ctx.fillText("PASE GENERAL • SÁB 19 – DOM 20 DIC 2026 • CASA DE REYVELL", 46, 56);

    ctx.fillStyle = "#09090B";
    ctx.font = "700 28px sans-serif";
    ctx.fillText("Resumen del Grupo", 46, 92);

    drawDonut(118, 185, 50, fin.progressPct, "#008F7A", `${fin.progressPct}%`, `${fin.filledSlots}/${fin.totalSlots} listas`);
    drawBars(224, 134, [
      { label: "Al día", value: tierCounts.balanced, displayValue: `${tierCounts.balanced}`, color: "#059669" },
      { label: "Avanzando", value: tierCounts.progress, displayValue: `${tierCounts.progress}`, color: "#0284C7" },
      { label: "Confirmado", value: tierCounts.confirmed_open, displayValue: `${tierCounts.confirmed_open}`, color: "#52525B" },
      { label: "Por conf.", value: tierCounts.pending, displayValue: `${tierCounts.pending}`, color: "#A1A1AA" }
    ]);

    const topPlans = [...(collaborations || [])]
      .filter(c => c.decisionStatus !== "cancelled")
      .sort((a, b) => ((b.votes || []).length - (a.votes || []).length))
      .slice(0, 3);
    drawPassBlock(44, 278, 204, 182, "¿Qué llevamos?", [
      `${fin.filledSlots} de ${fin.totalSlots} cosas listas`,
      ...topPlans.map(p => `• ${p.title}`)
    ], "Mi Termo / YETI · $0");
    drawPassBlock(258, 278, 204, 182, "¿Cómo vamos?", [
      `${confirmedCount} de ${totalGuests} confirmados`,
      `Cuota ideal: $${fin.referenceShare} MXN`,
      `Gasto real: $${fin.totalCommunityReal} MXN`
    ]);
    drawPassBlock(472, 278, 204, 182, "¿En qué coches vamos?", [
      `${freeSeats} disp. · ${takenSeats} ocup.`,
      ...(carsList || []).slice(0, 3).map(c => `• ${c.driver}: ${Math.max(0, (Number(c.seats) || 3) - (Array.isArray(c.passengers) ? c.passengers.length : 0))} libres`)
    ]);
  }

  ctx.fillStyle = "#71717A";
  ctx.font = "600 10px monospace";
  ctx.fillText("Posada Chelem 2026 • Casa de Reyvell", 46, H - 36);

  const downloadFallback = () => {
    const link = document.createElement("a");
    link.download = filename;
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast("Imagen PNG HD descargada");
  };

  if (typeof canvas.toBlob === "function" && typeof File !== "undefined" && typeof navigator !== "undefined" && typeof navigator.share === "function") {
    canvas.toBlob(async (blob) => {
      if (!blob) {
        downloadFallback();
        return;
      }
      try {
        const pngFile = new File([blob], filename, { type: "image/png" });
        if (typeof navigator.canShare === "function" && navigator.canShare({ files: [pngFile] })) {
          await navigator.share({ files: [pngFile], title: shareTitle, text: shareText });
          showToast("Resumen compartido");
          return;
        }
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.download = filename;
      link.href = url;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      showToast("Imagen PNG HD descargada");
    }, "image/png");
  } else {
    downloadFallback();
  }
}

const exportVisualSummaryPng = shareOrDownloadVisualSummary;


// ============================================================================
// REDISEÑO ZEN 4.0: HORARIOS INTELIGENTES, DECISIONES, DRAG/DROP, DJ SETS,
// DINÁMICAS DE INSTAGRAM (10 REELS) Y JUEGOS DE MESA CON SUB-VOTACIÓN
// ============================================================================

const SCHEDULE_DAYS = [
  { key: "sab", label: "Sábado 19 Dic", subtitle: "Llegada, tarde de playa, cena y noche" },
  { key: "dom", label: "Domingo 20 Dic", subtitle: "Desayuno, piscina y regreso" }
];

const SCHEDULE_BLOCK_ICONS = {
  stage1: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
  stage2: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 10V2"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="M16 18a4 4 0 0 0-8 0"/></svg>`,
  stage2b: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  stage3: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v4"/><path d="m4.93 7.93 1.41 1.41"/><path d="m19.07 7.93-1.41 1.41"/><path d="M2 16h20"/><path d="M16 16a4 4 0 0 0-8 0"/><path d="M5 20h14"/></svg>`
};

const SCHEDULE_BLOCKS = [
  { key: "stage1",  day: "sab", dayShort: "Sáb", moment: "Tarde",     subtitle: "Llegada, almuerzo & playa",   label: "Sáb. Tarde · Almuerzo & Playa",   range: "14:00 – 18:30", defaultTime: "15:30", accent: "#D97706", theme: "block-amber" },
  { key: "stage2",  day: "sab", dayShort: "Sáb", moment: "Noche",     subtitle: "Cena & dinámicas",            label: "Sáb. Noche · Cena & Dinámicas",   range: "19:00 – 22:30", defaultTime: "20:00", accent: "#008F7A", theme: "block-teal" },
  { key: "stage2b", day: "sab", dayShort: "Sáb", moment: "Trasnoche", subtitle: "Terror, fogata & sobremesa",  label: "Trasnoche · Terror & Fogata",     range: "22:30+",        defaultTime: "23:00", accent: "#4338CA", theme: "block-indigo" },
  { key: "stage3",  day: "dom", dayShort: "Dom", moment: "Mañana",    subtitle: "Desayuno & piscina",          label: "Dom. Mañana · Desayuno & Piscina",range: "09:00 – 14:00", defaultTime: "10:30", accent: "#2563EB", theme: "block-blue" }
];

function parseTimeToMinutes(timeStr, fallback = 1200) {
  const m = String(timeStr || "").match(/(\d{1,2}):(\d{2})/);
  if (!m) return fallback;
  let hh = parseInt(m[1], 10);
  const mm = parseInt(m[2], 10);
  if (hh < 6) hh += 24; // Trasnoche (00:30 -> 24:30) ordena después de 23:30
  return hh * 60 + mm;
}

const CURATED_INSTAGRAM_REELS = [
  {
    id: "ig_1",
    title: "Dinámica #1 · Flip & Choque en Parejas",
    url: "https://www.instagram.com/reel/Dfpn_5Ax56m/?dmpr=MTJ0bXFleDk5bm43dQ==",
    description: "Dos equipos compiten cara a cara volteando vasos al borde de la mesa. Cuando ambos aciertan al mismo tiempo, avanzan un puesto hasta encontrarse y ganar la ronda con piedra, papel o tijera.",
    materials: "Vasos plásticos y superficie plana",
    votes: []
  },
  {
    id: "ig_2",
    title: "Dinámica #2 · Cadena de Palabras al Ritmo",
    url: "https://www.instagram.com/reel/DfxQ_nuzhuJ/?bqrl=emZ0Y3JwcDBsdHA2",
    description: "En círculo y siguiendo el ritmo de aplausos, cada persona dice una palabra de la categoría elegida sin repetir ni dudar más de 2 segundos. Quien se trabe o repita toma reto del grupo.",
    materials: "Sin materiales",
    votes: []
  },
  {
    id: "ig_3",
    title: "Dinámica #3 · Sopla la Carta del Vaso",
    url: "https://www.instagram.com/reel/DfzxesIROhr/?gwpx=ODEycDJuZ2txbDly",
    description: "Se coloca un mazo de cartas sobre la boca de un vaso o botella. Por turnos cada jugador sopla para tirar al menos una carta; quien bote la última o tire todo el mazo cumple el castigo.",
    materials: "1 baraja y 1 vaso o botella",
    votes: []
  },
  {
    id: "ig_4",
    title: "Dinámica #4 · Piedra, Papel y Vaso Express",
    url: "https://www.instagram.com/reel/Df22vK6yZKt/?avpt=cGRucDdkMWZ2NXBq",
    description: "Duelos rápidos 1 vs 1 de piedra, papel o tijera: quien gana toma el vaso del centro antes que el rival lo cubra con su mano. Gana el primero en sumar 3 victorias seguidas.",
    materials: "1 vaso por pareja",
    votes: []
  },
  {
    id: "ig_5",
    title: "Dinámica #5 · Telepatía en 3 Segundos",
    url: "https://www.instagram.com/reel/DfiUBpwPYrU/?bqrl=MjFtN25jZTltdGYy",
    description: "Un moderador lanza una categoría o pregunta rápida y dos jugadores responden al unísono a la cuenta de tres. Si coinciden suman punto; si fallan, todo el grupo vota un reto rápido.",
    materials: "Sin materiales",
    votes: []
  },
  {
    id: "ig_6",
    title: "Dinámica #6 · Tiro de Tapita al Blanco",
    url: "https://www.instagram.com/reel/De9NTioMhWE/?evlk=d2dsYnJlMWJibzVn",
    description: "Cada jugador lanza por turnos una tapita o moneda buscando dejarla dentro de un círculo marcado o hacerla caer en el vaso objetivo. Quien quede más lejos elige siguiente turno o reto.",
    materials: "Tapitas o monedas y 1 vaso",
    votes: []
  },
  {
    id: "ig_7",
    title: "Dinámica #7 · Torre de Vasos con Una Mano",
    url: "https://www.instagram.com/reel/DdnMACRhvVg/?gwpx=ZTFqcWJrbjVjOWtz",
    description: "Carrera contra reloj para armar una pirámide de vasos y volverla a apilar usando solo una mano y sin que se caiga la mesa. El tiempo más lento recibe penitencia creativa.",
    materials: "6 a 10 vasos por jugador",
    votes: []
  },
  {
    id: "ig_8",
    title: "Dinámica #8 · Adivina la Rolita en 2 Segundos",
    url: "https://www.instagram.com/reel/DexaB5IRpJJ/?gwpx=MXJ3bm52N2Q4a3g3aw==",
    description: "Suenan solo los primeros 2 segundos de una canción elegida al azar y los equipos compiten por adivinar artista y título exacto. Se vale tararear para robar el punto si el otro equipo falla.",
    materials: "Bocina y celular con playlist",
    votes: []
  },
  {
    id: "ig_9",
    title: "Dinámica #9 · Mímica Relámpago sin Voz",
    url: "https://www.instagram.com/reel/Dd-XImQBLN7/?lqvp=bDZ6N20wMTdoM2Ry",
    description: "Una persona tiene 30 segundos para actuar películas, memes o situaciones playeras mientras su equipo intenta adivinar la mayor cantidad posible sin usar sonidos ni letras.",
    materials: "Celular con cronómetro",
    votes: []
  },
  {
    id: "ig_10",
    title: "Dinámica #10 · El Vaso Que No Se Hunde",
    url: "https://www.instagram.com/reel/DfVNd--vqjJ/?bqrl=YXRqeHRja25qeTVi",
    description: "Un vaso flota dentro de una hielera o bowl con agua y cada jugador vierte un chorrito por turno buscando no hundirlo. A quien se le hunda el vaso le toca reto o ronda de premios.",
    materials: "1 bowl con agua y 1 vaso ligero",
    votes: []
  }
];

const CURATED_BOARD_GAMES = [
  { id: "bg_skullking", name: "Skull King", votes: [], ownerName: "", ownerEmail: "" },
  { id: "bg_themind",   name: "The Mind", votes: [], ownerName: "", ownerEmail: "" },
  { id: "bg_isaac",     name: "Isaac (Four Souls)", votes: [], ownerName: "", ownerEmail: "" },
  { id: "bg_codenames", name: "Codenames", votes: [], ownerName: "", ownerEmail: "" },
  { id: "bg_dnup",      name: "Dnup", votes: [], ownerName: "", ownerEmail: "" },
  { id: "bg_splendor",  name: "Splendor", votes: [], ownerName: "", ownerEmail: "" }
];

function inferActivitySchedule(title = "", category = "") {
  const t = `${title} ${category}`.toLowerCase();
  if (/dj|set|mezcla|tornamesa/.test(t)) {
    if (/ma[ñn]ana|piscina|alberca|domingo|desayuno/.test(t)) {
      return { stage: "stage3", approxTime: "11:00" };
    }
    return { stage: "stage1", approxTime: "17:00" };
  }
  if (/terror|pel[ií]cula|cine|fogata|malvavisco|trasnoche|madrugada|after/.test(t)) {
    return { stage: "stage2b", approxTime: "23:00" };
  }
  if (/desayuno|caf[eé]|chilaquil|huevo|cochinita|domingo|piscina|alberca|salida|regreso/.test(t)) {
    return { stage: "stage3", approxTime: "10:00" };
  }
  if (/almuerzo|ceviche|aguachile|playa|llegada|tarde|botana|nacho/.test(t)) {
    return { stage: "stage1", approxTime: "15:30" };
  }
  return { stage: "stage2", approxTime: "20:00" };
}

function ensureCuratedActivities() {
  if (!Array.isArray(collaborations)) collaborations = [];
  let changed = false;

  // 1. Normalizar campos de horario/estado/orden en actividades existentes
  collaborations.forEach((c, idx) => {
    if (!c.stage || !["stage1", "stage2", "stage2b", "stage3"].includes(c.stage)) {
      const inf = inferActivitySchedule(c.title, c.category);
      c.stage = inf.stage;
      if (!c.approxTime) c.approxTime = inf.approxTime;
      changed = true;
    } else if (!c.approxTime) {
      const inf = inferActivitySchedule(c.title, c.category);
      c.approxTime = inf.approxTime;
      // Si es terror/fogata y estaba en stage2, migrar a trasnoche stage2b
      if (inf.stage === "stage2b" && c.stage === "stage2") c.stage = "stage2b";
      changed = true;
    }
    if (!c.decisionStatus) {
      c.decisionStatus = "proposed";
      changed = true;
    }
  });

  const hasMatch = (regex) => collaborations.some(c => regex.test((c.title || "").toLowerCase()));

  // 2. DJ Set Atardecer (17:00 - Sáb. Tarde)
  if (!hasMatch(/dj\s*set.*(tarde|atardecer)/)) {
    collaborations.push({
      id: 90101,
      title: "DJ Set Atardecer",
      category: "Dinámica y Juegos",
      author: "Titor",
      authorEmail: "titorvc08@gmail.com",
      stage: "stage1",
      approxTime: "17:00",
      decisionStatus: "confirmed",
      sortOrder: 5,
      votes: ["titorvc08@gmail.com"],
      items: [
        { id: "dj1_ctrl", name: "Controlador DJ y Laptop", isNonEdible: true, claimers: [{ name: "Titor", email: "titorvc08@gmail.com" }] },
        { id: "dj1_spk",  name: "Bocina / Equipo de sonido", isNonEdible: true, claimers: [] },
        { id: "dj1_cab",  name: "Cables RCA / Extensión eléctrica", isNonEdible: true, claimers: [] }
      ]
    });
    changed = true;
  }

  // 3. DJ Set Piscina (11:00 - Dom. Mañana)
  if (!hasMatch(/dj\s*set.*(piscina|ma[ñn]ana|alberca)/)) {
    collaborations.push({
      id: 90102,
      title: "DJ Set Piscina (Mañana)",
      category: "Dinámica y Juegos",
      author: "Titor",
      authorEmail: "titorvc08@gmail.com",
      stage: "stage3",
      approxTime: "11:00",
      decisionStatus: "proposed",
      sortOrder: 8,
      votes: ["titorvc08@gmail.com"],
      items: [
        { id: "dj2_ctrl", name: "Controlador DJ y Laptop", isNonEdible: true, claimers: [{ name: "Titor", email: "titorvc08@gmail.com" }] },
        { id: "dj2_spk",  name: "Bocina junto a la piscina", isNonEdible: true, claimers: [] }
      ]
    });
    changed = true;
  }

  // 4. Dinámicas de Instagram (enriquecer si ya existe "jueguitos de insta", o crear nueva)
  let igCard = collaborations.find(c => /insta|instagram|reels/.test((c.title || "").toLowerCase()));
  if (!igCard) {
    igCard = {
      id: 90103,
      title: "Dinámicas de Instagram",
      category: "Dinámica y Juegos",
      author: "Dinámicas IG",
      authorEmail: "titorvc08@gmail.com",
      stage: "stage2",
      approxTime: "20:30",
      decisionStatus: "proposed",
      sortOrder: 15,
      votes: [],
      specialType: "instagram_hub",
      reels: JSON.parse(JSON.stringify(CURATED_INSTAGRAM_REELS)),
      items: [
        { id: "ig_mat_1", name: "Vasos / Cartas / Material de retos", isNonEdible: false, claimers: [] },
        { id: "ig_mat_2", name: "Premios o castigos rápidos", isNonEdible: false, claimers: [] }
      ]
    };
    collaborations.push(igCard);
    changed = true;
  } else {
    if (igCard.specialType !== "instagram_hub") {
      igCard.specialType = "instagram_hub";
      changed = true;
    }
    if (!Array.isArray(igCard.reels)) {
      igCard.reels = [];
      changed = true;
    }
    const existingUrls = new Set(igCard.reels.map(r => (r.url || "").split("?")[0]));
    CURATED_INSTAGRAM_REELS.forEach(cur => {
      const base = cur.url.split("?")[0];
      const existingReel = igCard.reels.find(r => (r.id && r.id === cur.id) || (r.url || "").split("?")[0] === base);
      if (!existingReel) {
        igCard.reels.push(JSON.parse(JSON.stringify(cur)));
        existingUrls.add(base);
        changed = true;
      } else {
        if (!existingReel.description || !String(existingReel.description).trim()) {
          existingReel.description = cur.description;
          changed = true;
        }
        if ((!existingReel.materials || !String(existingReel.materials).trim()) && cur.materials) {
          existingReel.materials = cur.materials;
          changed = true;
        }
        if ((!existingReel.title || /^Dinámica #\d+ \(Ver video\)$/i.test(existingReel.title.trim())) && cur.title) {
          existingReel.title = cur.title;
          changed = true;
        }
      }
    });
  }

  // 5. Juegos de Mesa con sub-votación y solicitudes
  let bgCard = collaborations.find(c => /juegos?\s*de\s*mesa/.test((c.title || "").toLowerCase()));
  if (!bgCard) {
    bgCard = {
      id: 90104,
      title: "Juegos de Mesa",
      category: "Dinámica y Juegos",
      author: "Titor",
      authorEmail: "titorvc08@gmail.com",
      stage: "stage2",
      approxTime: "19:30",
      decisionStatus: "proposed",
      sortOrder: 12,
      votes: ["titorvc08@gmail.com"],
      specialType: "boardgames_hub",
      boardGames: JSON.parse(JSON.stringify(CURATED_BOARD_GAMES)),
      items: []
    };
    collaborations.push(bgCard);
    changed = true;
  } else {
    if (bgCard.specialType !== "boardgames_hub") {
      bgCard.specialType = "boardgames_hub";
      changed = true;
    }
    if (!Array.isArray(bgCard.boardGames)) {
      bgCard.boardGames = [];
      changed = true;
    }
    const existingNames = new Set(bgCard.boardGames.map(g => (g.name || "").toLowerCase()));
    CURATED_BOARD_GAMES.forEach(cur => {
      if (!existingNames.has(cur.name.toLowerCase())) {
        bgCard.boardGames.push(JSON.parse(JSON.stringify(cur)));
        existingNames.add(cur.name.toLowerCase());
        changed = true;
      }
    });
  }

  // Sembrar sortOrder cronológico determinístico para actividades sin sortOrder previo
  const stageBuckets = {};
  collaborations.forEach((c) => {
    const st = c.stage || "stage2";
    if (!stageBuckets[st]) stageBuckets[st] = [];
    stageBuckets[st].push(c);
  });
  Object.keys(stageBuckets).forEach((st) => {
    const blk = SCHEDULE_BLOCKS.find(b => b.key === st) || SCHEDULE_BLOCKS[1];
    const sorted = [...stageBuckets[st]].sort((a, b) => {
      const ta = parseTimeToMinutes(a.approxTime || blk.defaultTime);
      const tb = parseTimeToMinutes(b.approxTime || blk.defaultTime);
      if (ta !== tb) return ta - tb;
      return Number(a.id || 0) - Number(b.id || 0);
    });
    sorted.forEach((c, pos) => {
      if (typeof c.sortOrder !== "number") {
        c.sortOrder = (pos + 1) * 10;
        changed = true;
      }
    });
  });

  if (typeof sanitizeAllCollaborationsVotes === "function" && sanitizeAllCollaborationsVotes()) {
    changed = true;
  }

  return changed;
}

function ingestInstagramLinksViaPusio(urls, rawText) {
  ensureCuratedActivities();
  const igCard = collaborations.find(c => c.specialType === "instagram_hub" || /insta/.test((c.title || "").toLowerCase()));
  if (!igCard) return;
  if (!Array.isArray(igCard.reels)) igCard.reels = [];

  const cleanNote = rawText.replace(/https?:\/\/[^\s]+/gi, "").trim();
  let added = 0;
  urls.forEach(url => {
    const base = url.split("?")[0];
    if (!igCard.reels.some(r => (r.url || "").split("?")[0] === base)) {
      igCard.reels.push({
        id: `ig_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        title: cleanNote || `Dinámica #${igCard.reels.length + 1} (Ver video)`,
        url: url.trim(),
        votes: currentUser ? [currentUser.email] : []
      });
      added += 1;
    }
  });
  expandedPlanIds.add(igCard.id);
  saveState();
  renderAll();
  showToast(added > 0 ? `${added} link(s) agregados a Dinámicas de Instagram` : "Esos links ya estaban en Dinámicas de Instagram");
}

// --- Estados de decisión, horario y orden libre ---
function setCollabDecisionStatus(collabId, status) {
  if (!requireAuth()) return;
  const c = (collaborations || []).find(x => String(x.id) === String(collabId));
  if (!c) return;
  c.decisionStatus = ["proposed", "confirmed", "cancelled"].includes(status) ? status : "proposed";
  saveState();
  renderAll();
  const labels = { confirmed: "Confirmada en el plan", proposed: "Devuelta a propuestas", cancelled: "Movida a descartadas" };
  showToast(`${c.title}: ${labels[c.decisionStatus]}`);
}

function getOrganizeScheduleModule() {
  return window.PosadaModules && window.PosadaModules.OrganizeSchedule
    ? window.PosadaModules.OrganizeSchedule
    : null;
}

function setCollabSchedule(collabId, newStage, newTime) {
  if (!requireAuth()) return;
  const orgMod = getOrganizeScheduleModule();
  if (orgMod && typeof orgMod.moveCollabToStage === "function" && newStage) {
    const res = orgMod.moveCollabToStage(collaborations, collabId, newStage, SCHEDULE_BLOCKS);
    if (!res.collab) return;
    if (typeof newTime === "string" && newTime.trim()) {
      res.collab.approxTime = newTime.trim();
    }
  } else {
    const c = (collaborations || []).find(x => String(x.id) === String(collabId));
    if (!c) return;
    if (newStage && ["stage1", "stage2", "stage2b", "stage3"].includes(newStage)) {
      c.stage = newStage;
      if (!newTime) {
        const blk = SCHEDULE_BLOCKS.find(b => b.key === newStage);
        if (blk) c.approxTime = blk.defaultTime;
      }
    }
    if (typeof newTime === "string" && newTime.trim()) {
      c.approxTime = newTime.trim();
    }
  }
  saveState();
  renderAll();
}

function moveCollabOrder(collabId, direction) {
  if (!requireAuth()) return;
  const orgMod = getOrganizeScheduleModule();
  if (orgMod && typeof orgMod.reorderCollabInStage === "function") {
    const res = orgMod.reorderCollabInStage(collaborations, collabId, direction);
    if (!res.changed) return;
  } else {
    const target = (collaborations || []).find(x => String(x.id) === String(collabId));
    if (!target) return;
    const siblings = collaborations
      .filter(c => c.stage === target.stage && c.decisionStatus !== "cancelled")
      .sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999));
    const idx = siblings.findIndex(c => String(c.id) === String(collabId));
    const swapIdx = idx + (direction < 0 ? -1 : 1);
    if (idx < 0 || swapIdx < 0 || swapIdx >= siblings.length) return;

    siblings.forEach((s, i) => { s.sortOrder = i * 10; });
    const tmp = siblings[idx].sortOrder;
    siblings[idx].sortOrder = siblings[swapIdx].sortOrder;
    siblings[swapIdx].sortOrder = tmp;
  }

  saveState();
  renderAll();
}

let draggedPlanCardId = null;
let suppressNextCardClickUntil = 0;
let pointerDragState = null;

function clearTimelineDropIndicators() {
  document.querySelectorAll(".timeline-activity-row.is-drop-before, .timeline-activity-row.is-drop-after").forEach(el => {
    el.classList.remove("is-drop-before", "is-drop-after");
  });
  document.querySelectorAll(".schedule-block-drop.is-drop-over, #cancelledPlansDrawer.is-drop-over").forEach(el => {
    el.classList.remove("is-drop-over");
  });
}

function handlePlanCardDragStart(e, collabId) {
  const orgMod = getOrganizeScheduleModule();
  if (orgMod && !orgMod.isOrganizeScheduleMode()) {
    if (e && e.preventDefault) e.preventDefault();
    return;
  }
  draggedPlanCardId = collabId;
  if (e.dataTransfer) {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", String(collabId));
  }
  if (e.currentTarget) e.currentTarget.classList.add("is-dragging");
  const boardRoot = document.getElementById("chronologicalBoardRoot");
  if (boardRoot) boardRoot.classList.add("is-dragging-any");
}

function handlePlanCardDragEnd(e) {
  if (e.currentTarget) e.currentTarget.classList.remove("is-dragging");
  clearTimelineDropIndicators();
  const boardRoot = document.getElementById("chronologicalBoardRoot");
  if (boardRoot) boardRoot.classList.remove("is-dragging-any");
  draggedPlanCardId = null;
}

function handlePlanRowDragOver(e, targetCollabId) {
  const orgMod = getOrganizeScheduleModule();
  if (!orgMod || !orgMod.isOrganizeScheduleMode()) return;
  if (draggedPlanCardId !== null && String(draggedPlanCardId) === String(targetCollabId)) return;
  e.preventDefault();
  e.stopPropagation();
  if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
  const rowEl = e.currentTarget;
  if (!rowEl) return;
  const rect = rowEl.getBoundingClientRect();
  const isBefore = (e.clientY - rect.top) < (rect.height / 2);
  clearTimelineDropIndicators();
  rowEl.classList.add(isBefore ? "is-drop-before" : "is-drop-after");
}

function handlePlanRowDragLeave(e) {
  if (e.currentTarget && !e.currentTarget.contains(e.relatedTarget)) {
    e.currentTarget.classList.remove("is-drop-before", "is-drop-after");
  }
}

function handlePlanRowDrop(e, targetCollabId, targetStage) {
  e.preventDefault();
  e.stopPropagation();
  const rowEl = e.currentTarget;
  let position = "after";
  if (rowEl) {
    if (rowEl.classList.contains("is-drop-before")) position = "before";
    else {
      const rect = rowEl.getBoundingClientRect();
      position = (e.clientY - rect.top) < (rect.height / 2) ? "before" : "after";
    }
  }
  clearTimelineDropIndicators();
  const rawId = draggedPlanCardId || (e.dataTransfer ? e.dataTransfer.getData("text/plain") : null);
  draggedPlanCardId = null;
  const boardRoot = document.getElementById("chronologicalBoardRoot");
  if (boardRoot) boardRoot.classList.remove("is-dragging-any");
  if (!rawId || String(rawId) === String(targetCollabId)) return;
  if (!requireAuth()) return;

  const orgMod = getOrganizeScheduleModule();
  if (orgMod && typeof orgMod.reorderCollabRelative === "function") {
    const prevCollab = (collaborations || []).find(x => String(x.id) === String(rawId));
    const wasConfirmed = prevCollab && prevCollab.decisionStatus === "confirmed";
    const res = orgMod.reorderCollabRelative(collaborations, rawId, targetCollabId, targetStage, position, SCHEDULE_BLOCKS);
    if (!res || !res.changed || !res.collab) return;
    if (wasConfirmed && targetStage !== "cancelled") {
      res.collab.decisionStatus = "confirmed";
    }
    saveState();
    renderAll();
    showToast(`"${res.collab.title}" reacomodada`);
  } else {
    handleScheduleBlockDrop(e, targetStage);
  }
}

function handleScheduleBlockDragOver(e) {
  e.preventDefault();
  if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
  if (e.currentTarget) e.currentTarget.classList.add("is-drop-over");
}

function handleScheduleBlockDragLeave(e) {
  if (e.currentTarget && !e.currentTarget.contains(e.relatedTarget)) {
    e.currentTarget.classList.remove("is-drop-over");
  }
}

function handleScheduleBlockDrop(e, targetStage) {
  e.preventDefault();
  clearTimelineDropIndicators();
  const rawId = draggedPlanCardId || (e.dataTransfer ? e.dataTransfer.getData("text/plain") : null);
  draggedPlanCardId = null;
  const boardRoot = document.getElementById("chronologicalBoardRoot");
  if (boardRoot) boardRoot.classList.remove("is-dragging-any");
  if (!rawId) return;
  if (!requireAuth()) return;

  const orgMod = getOrganizeScheduleModule();
  let movedTitle = "";
  if (orgMod && typeof orgMod.moveCollabToStage === "function") {
    const prevCollab = (collaborations || []).find(x => String(x.id) === String(rawId));
    const wasConfirmed = prevCollab && prevCollab.decisionStatus === "confirmed";
    const res = orgMod.moveCollabToStage(collaborations, rawId, targetStage, SCHEDULE_BLOCKS);
    if (!res.collab) return;
    if (wasConfirmed && targetStage !== "cancelled") {
      res.collab.decisionStatus = "confirmed";
    }
    movedTitle = res.collab.title;
  } else {
    const c = (collaborations || []).find(x => String(x.id) === String(rawId));
    if (!c) return;
    if (targetStage === "cancelled") {
      c.decisionStatus = "cancelled";
    } else {
      c.decisionStatus = c.decisionStatus === "cancelled" ? "proposed" : c.decisionStatus;
      c.stage = targetStage;
      const blk = SCHEDULE_BLOCKS.find(b => b.key === targetStage);
      if (blk && !c.approxTime) c.approxTime = blk.defaultTime;
      const maxOrder = Math.max(0, ...collaborations.filter(x => x.stage === targetStage).map(x => Number(x.sortOrder) || 0));
      c.sortOrder = maxOrder + 10;
    }
    movedTitle = c.title;
  }
  saveState();
  renderAll();
  showToast(`"${movedTitle}" reacomodada`);
}

function startTimelinePointerDrag(state) {
  if (!state || state.cancelled) return;
  state.active = true;
  if (state.rowEl) state.rowEl.classList.add("is-pointer-dragging");
  const boardRoot = document.getElementById("chronologicalBoardRoot");
  if (boardRoot) boardRoot.classList.add("is-dragging-any");
}

function handleTimelineRowPointerDown(e, collabId) {
  const orgMod = getOrganizeScheduleModule();
  if (!orgMod || !orgMod.isOrganizeScheduleMode()) return;
  if (typeof e.button === "number" && e.button !== 0 && e.pointerType === "mouse") return;
  const isHandle = Boolean(e.target && e.target.closest(".org-drag-handle"));
  if (!isHandle && e.target && e.target.closest("button, a, select, input")) return;
  if (pointerDragState) return;

  const rowEl = e.currentTarget;
  const state = {
    collabId,
    rowEl,
    pointerId: e.pointerId,
    startX: e.clientX,
    startY: e.clientY,
    lastX: e.clientX,
    lastY: e.clientY,
    active: false,
    cancelled: false,
    timerId: null
  };
  pointerDragState = state;

  const cleanup = () => {
    if (state.timerId) {
      clearTimeout(state.timerId);
      state.timerId = null;
    }
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", onPointerUp);
    window.removeEventListener("pointercancel", onPointerCancel);
    if (state.rowEl) state.rowEl.classList.remove("is-pointer-dragging");
    const boardRoot = document.getElementById("chronologicalBoardRoot");
    if (boardRoot) boardRoot.classList.remove("is-dragging-any");
    clearTimelineDropIndicators();
    if (pointerDragState === state) pointerDragState = null;
  };

  const onPointerMove = (ev) => {
    if (ev.pointerId !== state.pointerId) return;
    state.lastX = ev.clientX;
    state.lastY = ev.clientY;
    if (!state.active) {
      const dist = Math.hypot(ev.clientX - state.startX, ev.clientY - state.startY);
      if (dist > 8) {
        state.cancelled = true;
        cleanup();
      }
      return;
    }
    if (ev.cancelable) ev.preventDefault();
    clearTimelineDropIndicators();
    const hit = document.elementFromPoint(ev.clientX, ev.clientY);
    if (!hit) return;
    const targetRow = hit.closest(".timeline-activity-row[data-collab-id]");
    if (targetRow && String(targetRow.getAttribute("data-collab-id")) !== String(state.collabId)) {
      const rect = targetRow.getBoundingClientRect();
      const isBefore = (ev.clientY - rect.top) < (rect.height / 2);
      targetRow.classList.add(isBefore ? "is-drop-before" : "is-drop-after");
      return;
    }
    const targetBlock = hit.closest(".schedule-block-drop[data-schedule-block]");
    if (targetBlock) {
      targetBlock.classList.add("is-drop-over");
      return;
    }
    const cancelledEl = hit.closest("#cancelledPlansDrawer");
    if (cancelledEl) {
      cancelledEl.classList.add("is-drop-over");
    }
  };

  const onPointerUp = (ev) => {
    if (ev.pointerId !== state.pointerId) return;
    const wasActive = state.active;
    const dropX = typeof ev.clientX === "number" ? ev.clientX : state.lastX;
    const dropY = typeof ev.clientY === "number" ? ev.clientY : state.lastY;
    cleanup();
    if (!wasActive) return;

    suppressNextCardClickUntil = Date.now() + 350;
    const hit = document.elementFromPoint(dropX, dropY);
    if (!hit) return;

    const targetRow = hit.closest(".timeline-activity-row[data-collab-id]");
    const targetBlock = hit.closest(".schedule-block-drop[data-schedule-block]");
    const cancelledEl = hit.closest("#cancelledPlansDrawer");

    if (targetRow && String(targetRow.getAttribute("data-collab-id")) !== String(state.collabId)) {
      if (!requireAuth()) return;
      const targetId = targetRow.getAttribute("data-collab-id");
      const targetStage = targetRow.getAttribute("data-stage") || "stage2";
      const rect = targetRow.getBoundingClientRect();
      const position = (dropY - rect.top) < (rect.height / 2) ? "before" : "after";
      const prevCollab = (collaborations || []).find(x => String(x.id) === String(state.collabId));
      const wasConfirmed = prevCollab && prevCollab.decisionStatus === "confirmed";
      if (typeof orgMod.reorderCollabRelative === "function") {
        const res = orgMod.reorderCollabRelative(collaborations, state.collabId, targetId, targetStage, position, SCHEDULE_BLOCKS);
        if (res && res.changed && res.collab) {
          if (wasConfirmed && targetStage !== "cancelled") {
            res.collab.decisionStatus = "confirmed";
          }
          saveState();
          renderAll();
          showToast(`"${res.collab.title}" reacomodada`);
        }
      }
      return;
    }

    if (targetBlock) {
      if (!requireAuth()) return;
      const targetStage = targetBlock.getAttribute("data-schedule-block");
      const prevCollab = (collaborations || []).find(x => String(x.id) === String(state.collabId));
      const wasConfirmed = prevCollab && prevCollab.decisionStatus === "confirmed";
      if (targetStage && typeof orgMod.moveCollabToStage === "function") {
        const res = orgMod.moveCollabToStage(collaborations, state.collabId, targetStage, SCHEDULE_BLOCKS);
        if (res && res.collab) {
          if (wasConfirmed && targetStage !== "cancelled") {
            res.collab.decisionStatus = "confirmed";
          }
          saveState();
          renderAll();
          showToast(`"${res.collab.title}" reacomodada`);
        }
      }
      return;
    }

    if (cancelledEl && typeof orgMod.moveCollabToStage === "function") {
      if (!requireAuth()) return;
      const res = orgMod.moveCollabToStage(collaborations, state.collabId, "cancelled", SCHEDULE_BLOCKS);
      if (res && res.collab) {
        saveState();
        renderAll();
        showToast(`"${res.collab.title}" movida a descartadas`);
      }
    }
  };

  const onPointerCancel = (ev) => {
    if (ev.pointerId !== state.pointerId) return;
    state.cancelled = true;
    cleanup();
  };

  window.addEventListener("pointermove", onPointerMove, { passive: false });
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("pointercancel", onPointerCancel);

  if (isHandle) {
    if (e.cancelable) e.preventDefault();
    startTimelinePointerDrag(state);
  } else {
    state.timerId = setTimeout(() => {
      startTimelinePointerDrag(state);
    }, 220);
  }
}

// --- Sub-votaciones y solicitudes: Juegos de Mesa & Reels de Instagram ---
function toggleVoteBoardGame(collabId, gameId) {
  if (!requireAuth()) return;
  const c = (collaborations || []).find(x => String(x.id) === String(collabId));
  if (!c || !Array.isArray(c.boardGames)) return;
  const g = c.boardGames.find(x => String(x.id) === String(gameId));
  if (!g) return;
  if (!Array.isArray(g.votes)) g.votes = [];
  const em = currentUser.email.toLowerCase();
  const idx = g.votes.findIndex(v => (v || "").toLowerCase() === em);
  if (idx >= 0) g.votes.splice(idx, 1);
  else g.votes.push(currentUser.email);
  saveState();
  renderAll();
}

function toggleClaimBoardGame(collabId, gameId) {
  if (!requireAuth()) return;
  const c = (collaborations || []).find(x => String(x.id) === String(collabId));
  if (!c || !Array.isArray(c.boardGames)) return;
  const g = c.boardGames.find(x => String(x.id) === String(gameId));
  if (!g) return;
  const em = currentUser.email.toLowerCase();
  let didClaim = false;
  if ((g.ownerEmail || "").toLowerCase() === em) {
    g.ownerEmail = "";
    g.ownerName = "";
  } else {
    g.ownerEmail = currentUser.email;
    g.ownerName = currentUser.name;
    didClaim = true;
  }
  saveState();
  renderAll();
  if (didClaim) {
    triggerReactiveButton(`[data-claim-key="bg:${collabId}:${gameId}"]`, "pop");
  }
}

function addBoardGameOption(e, collabId) {
  if (e && e.preventDefault) e.preventDefault();
  if (!requireAuth()) return;
  const input = document.getElementById(`newBoardGameInput_${collabId}`);
  const name = input ? input.value.trim() : "";
  if (!name) return;
  const c = (collaborations || []).find(x => String(x.id) === String(collabId));
  if (!c) return;
  if (!Array.isArray(c.boardGames)) c.boardGames = [];
  if (c.boardGames.some(g => g.name.toLowerCase() === name.toLowerCase())) {
    showToast("Ese juego de mesa ya está en la lista");
    return;
  }
  c.boardGames.push({
    id: `bg_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    name,
    votes: [currentUser.email],
    ownerName: "",
    ownerEmail: "",
    addedByEmail: currentUser.email || "",
    addedByName: currentUser.name || ""
  });
  if (input) input.value = "";
  saveState();
  renderAll();
  showToast(`"${name}" agregado a Juegos de Mesa`);
}

function deleteBoardGameOption(collabId, gameId) {
  if (!requireAuth()) return;
  const c = (collaborations || []).find(x => String(x.id) === String(collabId));
  if (!c || !Array.isArray(c.boardGames)) return;
  const idx = c.boardGames.findIndex(g => String(g.id) === String(gameId));
  if (idx === -1) return;
  if (!canDeleteEntity("boardGame", c.boardGames[idx], c)) {
    showToast("Solo Tito (organizador) o quien propuso este juego puede eliminarlo.");
    return;
  }
  const removed = c.boardGames.splice(idx, 1)[0];
  saveState();
  renderAll();
  showToast(`Juego eliminado: ${removed.name}`);
}

let editingInstagramReel = null; // { collabId, reelId }

function toggleVoteInstagramReel(collabId, reelId) {
  if (!requireAuth()) return;
  const c = (collaborations || []).find(x => String(x.id) === String(collabId));
  if (!c || !Array.isArray(c.reels)) return;
  const r = c.reels.find(x => String(x.id) === String(reelId));
  if (!r) return;
  if (!Array.isArray(r.votes)) r.votes = [];
  const em = currentUser.email.toLowerCase();
  const idx = r.votes.findIndex(v => (v || "").toLowerCase() === em);
  const didVote = idx < 0;
  if (idx >= 0) r.votes.splice(idx, 1);
  else r.votes.push(em);
  sanitizeActivityVotes(c);
  saveState();
  renderAll();
  if (didVote) {
    triggerReactiveButton(`[data-vote-reel="${collabId}:${reelId}"]`, "pop");
  }
}

function renameInstagramReel(collabId, reelId) {
  editInstagramReelDesc(collabId, reelId);
}

function editInstagramReelDesc(collabId, reelId) {
  if (!requireAuth()) return;
  const isSame = editingInstagramReel &&
    String(editingInstagramReel.collabId) === String(collabId) &&
    String(editingInstagramReel.reelId) === String(reelId);
  editingInstagramReel = isSame ? null : { collabId, reelId };
  renderAll();
  if (!isSame && typeof document !== "undefined") {
    setTimeout(() => {
      const ta = document.getElementById(`editReelDesc_${collabId}_${reelId}`);
      if (ta) ta.focus();
    }, 30);
  }
}

function cancelEditInstagramReelDesc() {
  editingInstagramReel = null;
  renderAll();
}

function saveInstagramReelDesc(e, collabId, reelId) {
  if (e && e.preventDefault) e.preventDefault();
  if (!requireAuth()) return;
  const c = (collaborations || []).find(x => String(x.id) === String(collabId));
  if (!c || !Array.isArray(c.reels)) return;
  const r = c.reels.find(x => String(x.id) === String(reelId));
  if (!r) return;

  const titleEl = document.getElementById(`editReelTitle_${collabId}_${reelId}`);
  const descEl = document.getElementById(`editReelDesc_${collabId}_${reelId}`);
  const matEl = document.getElementById(`editReelMaterials_${collabId}_${reelId}`);

  if (titleEl && titleEl.value.trim()) r.title = titleEl.value.trim();
  if (descEl) r.description = descEl.value.trim();
  if (matEl) r.materials = matEl.value.trim();

  editingInstagramReel = null;
  saveState();
  renderAll();
  showToast("Descripción del jueguito guardada");
}

function addInstagramReelOption(e, collabId) {
  if (e && e.preventDefault) e.preventDefault();
  if (!requireAuth()) return;
  const titleEl = document.getElementById(`newReelTitle_${collabId}`);
  const urlEl = document.getElementById(`newReelUrl_${collabId}`);
  const descEl = document.getElementById(`newReelDesc_${collabId}`);
  const matEl = document.getElementById(`newReelMaterials_${collabId}`);
  const url = urlEl ? urlEl.value.trim() : "";
  const title = (titleEl && titleEl.value.trim()) || "";
  const description = (descEl && descEl.value.trim()) || "";
  const materials = (matEl && matEl.value.trim()) || "";
  if (!url) return;
  const c = (collaborations || []).find(x => String(x.id) === String(collabId));
  if (!c) return;
  if (!Array.isArray(c.reels)) c.reels = [];
  c.reels.push({
    id: `ig_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    title: title || `Dinámica #${c.reels.length + 1}`,
    description,
    materials,
    url,
    votes: [currentUser.email.toLowerCase()],
    addedByEmail: currentUser.email || "",
    addedByName: currentUser.name || ""
  });
  if (titleEl) titleEl.value = "";
  if (urlEl) urlEl.value = "";
  if (descEl) descEl.value = "";
  if (matEl) matEl.value = "";
  saveState();
  renderAll();
  showToast("Dinámica agregada para votación");
}

function deleteInstagramReelOption(collabId, reelId) {
  if (!requireAuth()) return;
  const c = (collaborations || []).find(x => String(x.id) === String(collabId));
  if (!c || !Array.isArray(c.reels)) return;
  const idx = c.reels.findIndex(r => String(r.id) === String(reelId));
  if (idx === -1) return;
  if (!canDeleteEntity("instagramReel", c.reels[idx], c)) {
    showToast("Solo Tito (organizador) o quien propuso esta dinámica puede eliminarla.");
    return;
  }
  const removed = c.reels.splice(idx, 1)[0];
  saveState();
  renderAll();
  showToast(`Dinámica eliminada: ${removed.title || "Reel"}`);
}

function renderInstagramHub(collab, opts = {}) {
  const reels = [...(collab.reels || [])].sort((a, b) => (b.votes || []).length - (a.votes || []).length);
  const isDrawer = opts.context === "drawer";
  const cardsHtml = reels.map(r => {
    const vCount = (r.votes || []).length;
    const voted = Boolean(currentUser && (r.votes || []).some(v => (v || "").toLowerCase() === currentUser.email.toLowerCase()));
    const safeReelId = escapeHtmlSafe(String(r.id || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'"));
    const safeReelIdHtml = escapeHtmlSafe(String(r.id || ""));
    const safeReelUrl = escapeHtmlSafe(/^https?:\/\//i.test(r.url || "") ? r.url : "#");
    const isEditing = Boolean(
      editingInstagramReel &&
      String(editingInstagramReel.collabId) === String(collab.id) &&
      String(editingInstagramReel.reelId) === String(r.id)
    );
    const descText = r.description && String(r.description).trim()
      ? String(r.description).trim()
      : "Toca Editar para escribir en 2–3 líneas cómo se juega esta dinámica.";
    const matText = r.materials && String(r.materials).trim() ? String(r.materials).trim() : "";

    return `
      <div class="ig-reel-card ${voted ? "is-voted is-selected" : ""}">
        <div class="ig-reel-card-head">
          <button type="button" class="btn-vote-collab ${voted ? "is-voted" : ""}" data-vote-reel="${collab.id}:${safeReelIdHtml}" onclick="event.stopPropagation(); toggleVoteInstagramReel(${collab.id}, '${safeReelId}')" title="${voted ? "Quitar voto" : "Votar por esta dinámica"}">&#9650; ${vCount}</button>
          <span class="ig-reel-check-pill">${voted ? "&#10003; Elegido" : "Votar"}</span>
        </div>
        <div class="ig-reel-card-title">${escapeHtmlSafe(r.title)}</div>
        <p class="ig-reel-desc">${escapeHtmlSafe(descText)}</p>
        ${matText ? `<span class="ig-reel-materials">Material: ${escapeHtmlSafe(matText)}</span>` : ""}
        ${isEditing ? `
          <form class="ig-reel-edit-form" onclick="event.stopPropagation()" onsubmit="saveInstagramReelDesc(event, ${collab.id}, '${safeReelId}')">
            <input type="text" id="editReelTitle_${collab.id}_${safeReelIdHtml}" class="add-subitem-input" value="${escapeHtmlSafe(r.title || "")}" placeholder="Nombre corto..." />
            <textarea id="editReelDesc_${collab.id}_${safeReelIdHtml}" class="ig-reel-edit-textarea" placeholder="Describe en 2–3 líneas cómo se juega...">${escapeHtmlSafe(r.description || "")}</textarea>
            <input type="text" id="editReelMaterials_${collab.id}_${safeReelIdHtml}" class="add-subitem-input" value="${escapeHtmlSafe(r.materials || "")}" placeholder="Materiales (opcional)" />
            <div style="display:flex; gap:6px; justify-content:flex-end;">
              <button type="button" class="btn btn-secondary btn-sm" onclick="cancelEditInstagramReelDesc()">Cancelar</button>
              <button type="submit" class="btn btn-pusio btn-sm">Guardar</button>
            </div>
          </form>
        ` : ""}
        <div class="ig-reel-footer">
          <a href="${safeReelUrl}" target="_blank" rel="noopener noreferrer" class="ig-reel-link-btn" onclick="event.stopPropagation()">Ver Reel &#8599;</a>
          <button type="button" class="ig-reel-edit-btn" onclick="event.stopPropagation(); editInstagramReelDesc(${collab.id}, '${safeReelId}')" title="Editar nombre o descripción">${isEditing ? "Cerrar" : "Editar"}</button>
        </div>
      </div>
    `;
  }).join("");

  return `
    <div class="${isDrawer ? "drawer-section-block" : "special-subhub-box"}">
      <div class="${isDrawer ? "drawer-section-head" : "special-subhub-head"}">
        <span>Jueguitos de Insta (${reels.length})</span>
        <span class="drawer-quiet-note">Lee las reglas y vota</span>
      </div>
      <div class="ig-reels-cards-grid">${cardsHtml}</div>
      <form class="add-subitem-row" style="margin-top:12px; flex-direction:column; align-items:stretch; gap:8px;" onsubmit="addInstagramReelOption(event, ${collab.id})">
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <input type="url" id="newReelUrl_${collab.id}" class="add-subitem-input" placeholder="Pegar link de Instagram Reel..." required style="flex:1 1 200px;">
          <input type="text" id="newReelTitle_${collab.id}" class="add-subitem-input" placeholder="Nombre corto (opcional)" style="flex:1 1 150px;">
          <input type="text" id="newReelMaterials_${collab.id}" class="add-subitem-input" placeholder="Materiales (opcional)" style="flex:1 1 150px;">
        </div>
        <textarea id="newReelDesc_${collab.id}" class="ig-reel-add-desc" placeholder="Describe en 2–3 líneas cómo se juega este reto..." rows="2"></textarea>
        <div style="display:flex; justify-content:flex-end;">
          <button type="submit" class="btn btn-secondary btn-sm">+ Agregar jueguito</button>
        </div>
      </form>
    </div>
  `;
}

const FOOD_CATEGORY_REGEX = /comida|comer|cena|cenar|almuerz|desayun|brunch|botana|snack|postre|pastel|brownie|helado|galleta|fruta|pizza|carne|asado|asada|parrilla|arrachera|rib|sirloin|bistec|costilla|taco|taquiza|pastor|cochinita|birria|tamal|panucho|salbut|marquesita|esquite|elote|hamburguesa|burger|hot\s*dog|dogos?|salchicha|chorizo|chistorra|ceviche|aguachile|camar[oó]n|pescado|marisco|pulpo|pollo|alita|boneless|nugget|pasta|lasa[ñn]a|espagueti|chilaquil|mollete|huevo|hot\s*cake|waffle|sandwich|s[aá]ndwich|torta|quesadilla|empanada|guacamole|totopo|salsa|queso|bebida|refresco|cerveza|chela|alcohol|coctel|michelada|barra|hielera|hielo|caf[eé]|chocolate|horchata|jamaica|agua/i;
const ACTIVITY_CATEGORY_REGEX = /\bdj\b|m[uú]sica|playlist|set\s|karaoke|cine|pel[ií]cula|marat[oó]n|terror|fogata|juego|mesa|smash|mario|kart|nintendo|switch|consola|torneo|reta|beer\s*pong|pong|intercambio|regalo|elefante\s*blanco|reel|insta|instagram|reto|din[aá]mica|trivi|concurso|pi[ñn]ata|posada|piscina|alberca|playa|caminata|foto|sesi[oó]n/i;

function classifyCollabCategory(title = "", items = []) {
  const t = String(title || "").toLowerCase();
  const itemsText = (Array.isArray(items) ? items : []).map(i => (typeof i === "string" ? i : (i.name || ""))).join(" ").toLowerCase();
  const titleFood = FOOD_CATEGORY_REGEX.test(t);
  const titleAct = ACTIVITY_CATEGORY_REGEX.test(t);

  if (titleFood && !titleAct) return "Comida y Bebida";
  if (titleAct && !titleFood) return "Dinámica y Juegos";
  if (titleFood && titleAct) {
    // Ej. "Beer pong" es actividad aunque mencione beer; "Cena con música" depende del foco principal
    if (/beer\s*pong|torneo|juego|dj|cine|pel[ií]cula|fogata|intercambio/.test(t)) return "Dinámica y Juegos";
    return "Comida y Bebida";
  }
  if (FOOD_CATEGORY_REGEX.test(itemsText) && !ACTIVITY_CATEGORY_REGEX.test(itemsText)) {
    return "Comida y Bebida";
  }
  return "Dinámica y Juegos";
}

function setCollabCategory(collabId, newCategory) {
  if (!requireAuth()) return;
  const c = (collaborations || []).find(x => String(x.id) === String(collabId));
  if (!c) return;
  const normalized = (newCategory || "").toLowerCase().includes("comida") ? "Comida y Bebida" : "Dinámica y Juegos";
  c.category = normalized;
  saveState();
  renderAll();
  showToast(`${c.title} → ${normalized}`);
}

window.setCollabCategory = setCollabCategory;

// --- Conmutador de 6 Pestañas (Resumen primero) ---
const MAIN_TAB_ALIAS_MAP = {
  "tab-plan": "tab-decide",
  "tab-people": "tab-group"
};
const VALID_MAIN_TABS = new Set(["tab-summary", "tab-decide", "tab-bring", "tab-expenses", "tab-cars", "tab-group"]);
let activeMainTab = "tab-summary";

function setActiveMainTab(tabId) {
  const mapped = MAIN_TAB_ALIAS_MAP[tabId] || tabId || "tab-summary";
  activeMainTab = VALID_MAIN_TABS.has(mapped) ? mapped : "tab-summary";

  document.querySelectorAll("[data-main-tab-btn]").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-main-tab-btn") === activeMainTab);
  });
  document.querySelectorAll("[data-main-tab-pane]").forEach(pane => {
    pane.classList.toggle("hidden", pane.getAttribute("data-main-tab-pane") !== activeMainTab);
  });

  if (activeMainTab === "tab-summary") {
    if (typeof renderVisualSummarySection === "function") {
      renderVisualSummarySection();
    }
  } else if (activeMainTab === "tab-decide") {
    renderDecideBoard();
  } else if (activeMainTab === "tab-bring") {
    renderBringTab();
  } else if (activeMainTab === "tab-expenses") {
    renderExpensesSection();
  } else if (activeMainTab === "tab-cars") {
    renderCarsSection();
  } else if (activeMainTab === "tab-group") {
    renderCrewAvatarBoard();
    renderContestSubmissions();
    renderContestRewards();
  }
  if (typeof window.scrollTo === "function") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function syncOrganizeScheduleUI() {
  const orgMod = getOrganizeScheduleModule();
  const isOrgMode = orgMod ? orgMod.isOrganizeScheduleMode() : false;
  const toggleBtn = document.getElementById("btnToggleOrganizeSchedule");
  if (toggleBtn) {
    toggleBtn.setAttribute("aria-pressed", isOrgMode ? "true" : "false");
    toggleBtn.classList.toggle("is-active", isOrgMode);
    toggleBtn.textContent = isOrgMode ? "Listo de organizar" : "Organizar horario";
  }
  const boardRoot = document.getElementById("chronologicalBoardRoot");
  if (boardRoot) {
    boardRoot.classList.toggle("is-organize-mode", isOrgMode);
  }
}

function toggleOrganizeScheduleModeAction() {
  const orgMod = getOrganizeScheduleModule();
  if (!orgMod) return;
  const next = orgMod.toggleOrganizeScheduleMode();
  if (next && agendaBoardView === "proposed") {
    setAgendaBoardView("all");
  } else {
    syncOrganizeScheduleUI();
    renderDecideBoard();
  }
  showToast(next ? "Modo organizar horario activo: mantén o arrastra desde ⋮⋮ para reordenar" : "Horario guardado");
}

function renderDecideBoard() {
  syncOrganizeScheduleUI();
  return renderChronologicalBoard();
}

// Fecha límite para cerrar decisiones del plan (4 días antes de la posada)
const PLAN_DECISION_DEADLINE_ISO = "2026-12-15T23:59:59-06:00";

function getDecisionDeadlineInfo() {
  const now = new Date();
  const limit = new Date(PLAN_DECISION_DEADLINE_ISO);
  const diffDays = Math.ceil((limit.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) {
    return { label: "Cierre de planes: Hoy", urgent: true };
  }
  return {
    label: `Cierre de planes: Mar 15 Dic · Faltan ${diffDays} día${diffDays === 1 ? "" : "s"}`,
    urgent: diffDays <= 4
  };
}

// --- Renderizado Unificado del Tablero Cronológico (1. Por definir con fecha límite -> 2. Ya listo en el itinerario) ---
function renderChronologicalBoard() {
  const boardRoot = document.getElementById("chronologicalBoardRoot");
  const cancelledContainer = document.getElementById("cancelledPlansContainer");
  const cancelledCountEl = document.getElementById("cancelledPlansCount");
  if (!boardRoot) return false;

  const activePlans = (collaborations || []).filter(c => c.decisionStatus !== "cancelled");
  const cancelledPlans = (collaborations || []).filter(c => c.decisionStatus === "cancelled");

  const isFoodPlan = (c) => (c.category || "").toLowerCase().includes("comida") || (c.category || "").toLowerCase().includes("bebida");
  const matchesTypeFilter = (c) => {
    if (agendaBoardView === "food") return isFoodPlan(c);
    if (agendaBoardView === "activity") return !isFoodPlan(c);
    return true;
  };

  const pendingPlans = activePlans
    .filter(c => c.decisionStatus !== "confirmed" && matchesTypeFilter(c))
    .sort((a, b) => ((b.votes || []).length - (a.votes || []).length) || (a.title || "").localeCompare(b.title || ""));

  const confirmedPlans = activePlans.filter(c => c.decisionStatus === "confirmed" && matchesTypeFilter(c));

  const buildMealProgress = (label, stageKey) => {
    const confirmedMeals = activePlans.filter(c => c.decisionStatus === "confirmed" && (c.stage || "stage2") === stageKey && isFoodPlan(c));
    if (confirmedMeals.length > 0) {
      let total = 0;
      let claimed = 0;
      confirmedMeals.forEach(m => {
        (m.items || []).forEach(it => {
          total += 1;
          if (getItemClaimers(it).length > 0) claimed += 1;
        });
      });
      const pct = total > 0 ? Math.round((claimed / total) * 100) : 100;
      const isComplete = total === 0 || claimed === total;
      const statusText = isComplete ? "Completa ✓" : `${claimed}/${total} insumos listos · ${pct}%`;
      return { label, decided: true, total, claimed, pct, isComplete, statusText };
    }
    const proposedCount = activePlans.filter(c => c.decisionStatus !== "confirmed" && (c.stage || "stage2") === stageKey && isFoodPlan(c)).length;
    return {
      label,
      decided: false,
      total: 0,
      claimed: 0,
      pct: 0,
      isComplete: false,
      statusText: proposedCount > 0 ? "En votación" : "Por definir"
    };
  };

  const mealSlots = [
    buildMealProgress("Almuerzo Sáb", "stage1"),
    buildMealProgress("Cena Sáb", "stage2"),
    buildMealProgress("Desayuno Dom", "stage3")
  ];
  const pendingMealsCount = mealSlots.filter(ms => !ms.decided).length;
  const deadline = getDecisionDeadlineInfo();

  boardRoot.innerHTML = "";

  // BLOQUE 1: POR DEFINIR (siempre primero, salvo cuando el usuario filtra exclusivamente "Elegidas")
  if (agendaBoardView !== "confirmed") {
    const decideBox = document.createElement("section");
    decideBox.className = "itinerary-decide-section";

    if (pendingPlans.length === 0 && pendingMealsCount === 0) {
      decideBox.innerHTML = `
        <div class="itinerary-decide-done">
          <span>&#10003; Todo el plan está definido</span>
          <span class="itinerary-deadline-pill">${deadline.label}</span>
        </div>
      `;
    } else {
      const mealPillsHtml = mealSlots.map(ms => `
        <div class="meal-progress-pill ${ms.isComplete ? "is-complete" : ""}">
          <div class="meal-progress-meta">
            <span>${ms.label}</span>
            <small>${escapeHtmlSafe(ms.statusText)}</small>
          </div>
          <div class="meal-progress-track">
            <div class="meal-progress-fill" style="width:${ms.pct}%;"></div>
          </div>
        </div>
      `).join("");

      const { approve, reject } = getDecisionVoteThresholds();
      const renderPendingRow = (p) => {
        const blk = SCHEDULE_BLOCKS.find(b => b.key === (p.stage || "stage2")) || SCHEDULE_BLOCKS[1];
        const votes = Array.isArray(p.votes) ? p.votes : [];
        const downvotes = Array.isArray(p.downvotes) ? p.downvotes : [];
        const myEm = (currentUser && currentUser.email || "").toLowerCase();
        const hasVoted = Boolean(myEm && votes.some(v => (v || "").toLowerCase() === myEm));
        const hasDownvoted = Boolean(myEm && downvotes.some(v => (v || "").toLowerCase() === myEm));
        const isExpanded = expandedPlanIds.has(String(p.id)) || expandedPlanIds.has(p.id);
        const safePid = String(p.id).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
        const itemsCount = (p.items || []).length;
        const reqBadge = p.specialType === "instagram_hub"
          ? `${(p.reels || []).length} dinámicas`
          : p.specialType === "boardgames_hub"
            ? `${(p.boardGames || []).length} juegos`
            : `${itemsCount} req.`;
        return `
          <div class="itinerary-pending-card-wrap ${isExpanded ? "is-expanded" : ""}">
            <div class="itinerary-pending-row">
              <button type="button" class="itinerary-pending-main" onclick="toggleActivityCardExpand('${safePid}')" aria-expanded="${isExpanded}">
                <span class="itinerary-pending-time">${escapeHtmlSafe(p.approxTime || blk.defaultTime)}</span>
                <span class="itinerary-pending-title">${escapeHtmlSafe(p.title)}</span>
                <span class="activity-expand-pill">${reqBadge} <span class="activity-expand-caret" aria-hidden="true">${isExpanded ? "&#9652;" : "&#9662;"}</span></span>
              </button>
              <div class="itinerary-pending-actions">
                <button type="button" class="btn-vote-collab ${hasVoted ? "is-voted" : ""}" data-vote-collab-id="${escapeHtmlSafe(String(p.id))}" onclick="event.stopPropagation(); toggleVoteCollab('${safePid}')" title="Votar a favor (${approve} aprueban)">&#9650; ${votes.length}/${approve}</button>
                <button type="button" class="btn-vote-collab is-downvote ${hasDownvoted ? "is-downvoted" : ""}" onclick="event.stopPropagation(); toggleDownvoteCollab('${safePid}')" title="Votar en contra (${reject} descartan)">&#9660; ${downvotes.length}/${reject}</button>
                <button type="button" class="timeline-edit-pencil-btn" onclick="event.stopPropagation(); openPlanDetailDrawer('${safePid}', true)" title="Editar propuesta">&#9998;</button>
              </div>
            </div>
            ${isExpanded ? renderInlineActivityRequirementsHtml(p) : ""}
          </div>
        `;
      };

      const pendingRowsHtml = pendingPlans.length > 0
        ? SCHEDULE_BLOCKS.map(blk => {
            const inBlock = pendingPlans.filter(p => (p.stage || "stage2") === blk.key);
            if (inBlock.length === 0) return "";
            return `
              <div class="itinerary-pending-group decide-block-${blk.key} is-stage-${blk.key}">
                <div class="itinerary-pending-group-head">
                  <span>${blk.dayShort} · ${blk.moment}</span>
                  <span>${inBlock.length}</span>
                </div>
                ${inBlock.map(renderPendingRow).join("")}
              </div>
            `;
          }).join("")
        : `<div class="itinerary-pending-empty">No hay propuestas abiertas aquí. <button type="button" class="subm-inline-link" data-pusio-trigger="1" onclick="focusPusioWithPrompt('', event)">+ Proponer una opción</button></div>`;

      decideBox.innerHTML = `
        <div class="itinerary-section-kicker">
          <div class="itinerary-kicker-left">
            <span class="bring-step-num">1</span>
            <strong>Por definir</strong>
            <span class="itinerary-kicker-count">${approve} votos aprueban &middot; ${reject} descartan</span>
          </div>
          <span class="itinerary-deadline-pill ${deadline.urgent ? "is-urgent" : ""}">${deadline.label}</span>
        </div>

        <div class="itinerary-decide-card">
          <div class="bring-meals-row" style="padding:10px 14px; border-bottom:1px solid var(--border); background:var(--bg-page);">
            <span class="bring-meals-label">Comidas esenciales:</span>
            ${mealPillsHtml}
          </div>
          <div class="itinerary-pending-list">${pendingRowsHtml}</div>
        </div>
      `;
    }
    boardRoot.appendChild(decideBox);
  }

  // BLOQUE 2: YA LISTO EN EL ITINERARIO (SOLO LO CONFIRMADO, EN LÍNEA DE TIEMPO POR DÍA Y MOMENTO)
  const orgMod = getOrganizeScheduleModule();
  const isOrganizeActive = Boolean(orgMod && orgMod.isOrganizeScheduleMode());
  const isStrictFilter = agendaBoardView !== "all";
  let totalVisibleCards = 0;

  if (agendaBoardView !== "proposed") {
    const confirmedHeader = document.createElement("div");
    confirmedHeader.className = "itinerary-section-kicker is-confirmed-kicker";
    confirmedHeader.innerHTML = `
      <div class="itinerary-kicker-left">
        <span class="bring-step-num is-solid">2</span>
        <strong>Ya listo en el itinerario</strong>
        <span class="itinerary-kicker-count">${confirmedPlans.length} confirmada${confirmedPlans.length === 1 ? "" : "s"}</span>
      </div>
    `;
    boardRoot.appendChild(confirmedHeader);

    SCHEDULE_DAYS.forEach(dayInfo => {
      const dayBlocks = SCHEDULE_BLOCKS.filter(b => b.day === dayInfo.key);
      const daySection = document.createElement("div");
      daySection.className = `timeline-day-group is-day-${dayInfo.key}`;

      let dayVisibleCount = 0;
      const blocksFrag = document.createDocumentFragment();

      dayBlocks.forEach(block => {
        const blockPlans = confirmedPlans
          .filter(c => (c.stage || "stage2") === block.key)
          .sort((a, b) => {
            const oa = typeof a.sortOrder === "number" ? a.sortOrder : 9999;
            const ob = typeof b.sortOrder === "number" ? b.sortOrder : 9999;
            if (oa !== ob) return oa - ob;
            const ta = parseTimeToMinutes(a.approxTime || block.defaultTime);
            const tb = parseTimeToMinutes(b.approxTime || block.defaultTime);
            if (ta !== tb) return ta - tb;
            return ((b.votes || []).length - (a.votes || []).length);
          });

        dayVisibleCount += blockPlans.length;
        totalVisibleCards += blockPlans.length;

        const section = document.createElement("div");
        const hideWhenEmpty = !isOrganizeActive && blockPlans.length === 0;
        section.className = `schedule-block-drop timeline-moment-block ${block.theme} decide-block-${block.key} is-stage-${block.key} ${hideWhenEmpty ? "is-empty-filtered" : ""}`;
        section.setAttribute("data-schedule-block", block.key);
        section.ondragover = handleScheduleBlockDragOver;
        section.ondragleave = handleScheduleBlockDragLeave;
        section.ondrop = (e) => handleScheduleBlockDrop(e, block.key);

        section.innerHTML = `
          <div class="timeline-moment-head">
            <div class="timeline-moment-identity">
              <span class="timeline-moment-icon" style="color:${block.accent};">${SCHEDULE_BLOCK_ICONS[block.key] || ""}</span>
              <span class="timeline-moment-badge">${block.moment}</span>
              <span class="timeline-moment-range">${block.range}</span>
              <span class="timeline-moment-sub">${block.subtitle}</span>
            </div>
            <span class="schedule-block-count">${blockPlans.length}</span>
          </div>
          <div class="timeline-rail-list" id="scheduleCards_${block.key}"></div>
        `;

        const railWrap = section.querySelector(`#scheduleCards_${block.key}`);
        if (blockPlans.length === 0) {
          railWrap.innerHTML = `<div class="schedule-empty-drop">Arrastra aquí una actividad</div>`;
        } else {
          blockPlans.forEach(plan => {
            railWrap.appendChild(createTimelineActivityRow(plan, block));
          });
        }

        blocksFrag.appendChild(section);
      });

      if (!isOrganizeActive && dayVisibleCount === 0) {
        daySection.classList.add("is-empty-filtered");
      }

      daySection.innerHTML = `
        <div class="timeline-day-banner">
          <span class="timeline-day-name">${dayInfo.label}</span>
          <span class="timeline-day-line" aria-hidden="true"></span>
          <span class="timeline-day-sub">${dayInfo.subtitle}</span>
        </div>
      `;
      daySection.appendChild(blocksFrag);
      boardRoot.appendChild(daySection);
    });

    if (totalVisibleCards === 0 && !isOrganizeActive) {
      const emptyBox = document.createElement("div");
      emptyBox.className = "schedule-empty-drop";
      emptyBox.style.padding = "22px 16px";
      emptyBox.innerHTML = isStrictFilter
        ? `Aún no hay actividades confirmadas en este filtro. <button type="button" class="btn btn-secondary btn-sm" style="margin-left:8px;" onclick="setAgendaBoardView('all')">Ver todo</button>`
        : `Aún no hay actividades confirmadas. Vota arriba para fijar las primeras en el itinerario.`;
      boardRoot.appendChild(emptyBox);
    }
  }

  if (typeof syncPlanSubViewUI === "function") {
    syncPlanSubViewUI();
  }
  if (activeDrawerCollabId) {
    renderPlanDetailDrawer();
  }

  if (cancelledCountEl) cancelledCountEl.textContent = String(cancelledPlans.length);
  const cancelledDrawer = document.getElementById("cancelledPlansDrawer");
  if (cancelledDrawer) {
    cancelledDrawer.ondragover = handleScheduleBlockDragOver;
    cancelledDrawer.ondragleave = handleScheduleBlockDragLeave;
    cancelledDrawer.ondrop = (e) => handleScheduleBlockDrop(e, "cancelled");
  }
  if (cancelledContainer) {
    if (cancelledPlans.length === 0) {
      cancelledContainer.innerHTML = `<div style="font-size:0.78rem; color:var(--ink-muted); padding:8px 0;">Ninguna actividad descartada todavía.</div>`;
    } else {
      cancelledContainer.innerHTML = cancelledPlans.map(c => `
        <div class="cancelled-plan-row">
          <div>
            <strong>${escapeHtmlSafe(c.title)}</strong>
            <span class="expense-rank-sub" style="margin-left:8px;">${escapeHtmlSafe(c.category)}</span>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" onclick="setCollabDecisionStatus(${c.id}, 'proposed')">Reactivar</button>
        </div>
      `).join("");
    }
  }
  return true;
}

function createChronologicalPlanCard(collab, block) {
  const card = createPlanCardElement(collab, block.theme);
  card.classList.add("plan-card-ultra-clean");
  card.setAttribute("draggable", "true");
  card.ondragstart = (e) => handlePlanCardDragStart(e, collab.id);
  card.ondragend = handlePlanCardDragEnd;
  if (collab.decisionStatus === "confirmed") card.classList.add("is-decision-confirmed");

  // Reemplazar encabezado recargado por una sola fila minimalista (4 elementos: drag, título+hora, voto, progreso)
  const oldHead = card.querySelector(".plan-card-head");
  const isConfirmed = collab.decisionStatus === "confirmed";
  const isExpanded = card.classList.contains("is-expanded");
  const votes = Array.isArray(collab.votes) ? collab.votes : [];
  const hasVoted = Boolean(currentUser && votes.some(v => (v || "").toLowerCase() === currentUser.email.toLowerCase()));
  const totalItems = (collab.items || []).length;
  const claimedItems = (collab.items || []).filter(i => getItemClaimers(i).length > 0).length;

  let compactCount = `${claimedItems}/${totalItems}`;
  if (collab.specialType === "boardgames_hub") {
    compactCount = `${(collab.boardGames || []).length} juegos`;
  } else if (collab.specialType === "instagram_hub") {
    compactCount = `${(collab.reels || []).length} reels`;
  }

  if (oldHead) {
    oldHead.className = "plan-card-head plan-head-ultra";
    oldHead.innerHTML = `
      <div class="plan-ultra-left">
        <span class="plan-drag-handle" onclick="event.stopPropagation()" title="Arrastra para mover de horario">&#8942;&#8942;</span>
        <div class="plan-ultra-title-wrap">
          <div class="plan-ultra-title-row">
            ${isConfirmed ? `<span class="plan-chosen-dot" title="Actividad elegida"></span>` : ""}
            <h4 class="plan-card-title">${escapeHtmlSafe(collab.title)}</h4>
          </div>
          <span class="plan-ultra-meta" style="color:${block.accent};">${escapeHtmlSafe(collab.approxTime || block.defaultTime)}${isConfirmed ? " · Elegida" : ""}</span>
        </div>
      </div>
      <div class="plan-ultra-right">
        <button type="button" class="btn-vote-collab ${hasVoted ? "is-voted" : ""}" onclick="event.stopPropagation(); toggleVoteCollab(${collab.id})" title="${hasVoted ? "Quitar voto" : "Votar"}">&#9650; ${votes.length}</button>
        <span class="plan-ultra-count">${compactCount}</span>
        <svg class="chevron-expand-icon ${isExpanded ? "rotated" : ""}" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
      </div>
    `;
  }

  // Ocultar botón X flotante de esquina (los controles viven ordenados dentro del cuerpo al abrir)
  const cornerDel = card.querySelector(".plan-delete-corner-btn");
  if (cornerDel) cornerDel.remove();

  // Controles de decisión, horario y orden DENTRO del cuerpo desplegable (cero ruido cuando está cerrada)
  const bodyEl = card.querySelector(".plan-body-collapsible");
  if (bodyEl) {
    const ctrlBar = document.createElement("div");
    ctrlBar.className = "plan-zen-controls plan-zen-controls-inside";
    ctrlBar.onclick = (e) => e.stopPropagation();
    ctrlBar.innerHTML = `
      <select class="plan-stage-mini-select" aria-label="Cambiar bloque horario" onchange="setCollabSchedule(${collab.id}, this.value)">
        ${SCHEDULE_BLOCKS.map(b => `<option value="${b.key}" ${b.key === collab.stage ? "selected" : ""}>${b.label.split("·")[0].trim()}</option>`).join("")}
      </select>
      <div class="plan-zen-right-btns">
        <button type="button" class="plan-mini-btn ${isConfirmed ? "is-confirmed-btn" : ""}" onclick="setCollabDecisionStatus(${collab.id}, '${isConfirmed ? "proposed" : "confirmed"}')">
          ${isConfirmed ? "✓ Elegida" : "Elegir"}
        </button>
        <button type="button" class="plan-mini-btn is-cancel-btn" onclick="setCollabDecisionStatus(${collab.id}, 'cancelled')">Descartar</button>
      </div>
    `;
    bodyEl.insertBefore(ctrlBar, bodyEl.firstChild);
  }
  if (bodyEl && collab.specialType === "boardgames_hub") {
    const games = [...(collab.boardGames || [])].sort((a, b) => (b.votes || []).length - (a.votes || []).length);
    const hub = document.createElement("div");
    hub.className = "special-subhub-box";
    hub.innerHTML = `
      <div class="special-subhub-head">
        <strong>Vota o pide qué juegos llevar</strong>
        <span class="badge-non-edible">Equipo &bull; $0</span>
      </div>
      <div class="special-subhub-list">
        ${games.map(g => {
          const vCount = (g.votes || []).length;
          const voted = Boolean(currentUser && (g.votes || []).some(v => (v || "").toLowerCase() === currentUser.email.toLowerCase()));
          const isMineOwner = Boolean(currentUser && (g.ownerEmail || "").toLowerCase() === currentUser.email.toLowerCase());
          return `
            <div class="subhub-row">
              <div class="subhub-row-left">
                <button type="button" class="btn-vote-collab ${voted ? "is-voted" : ""}" onclick="toggleVoteBoardGame(${collab.id}, '${escapeHtmlSafe(String(g.id || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'"))}')">&#9650; ${vCount}</button>
                <span class="subhub-row-title">${escapeHtmlSafe(g.name)}</span>
              </div>
              <button type="button" class="plan-mini-btn ${g.ownerName ? "is-confirmed-btn" : ""}" onclick="toggleClaimBoardGame(${collab.id}, '${escapeHtmlSafe(String(g.id || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'"))}')">
                ${g.ownerName ? (isMineOwner ? `${escapeHtmlSafe(g.ownerName)} (Tú)` : escapeHtmlSafe(g.ownerName)) : "Yo lo llevo"}
              </button>
            </div>
          `;
        }).join("")}
      </div>
      <form class="add-subitem-row" onsubmit="addBoardGameOption(event, ${collab.id})">
        <input type="text" id="newBoardGameInput_${collab.id}" class="add-subitem-input" placeholder="+ Proponer o pedir otro juego de mesa (ej. Catan, Dixit)..." required>
        <button type="submit" class="btn btn-sm">Agregar</button>
      </form>
    `;
    bodyEl.insertBefore(hub, bodyEl.firstChild);
  }

  // Si es Hub de Dinámicas de Instagram: inyectar tarjetas legibles + edición inline
  if (bodyEl && collab.specialType === "instagram_hub") {
    const hubWrap = document.createElement("div");
    hubWrap.innerHTML = renderInstagramHub(collab, { context: "card" });
    if (hubWrap.firstElementChild) {
      bodyEl.insertBefore(hubWrap.firstElementChild, bodyEl.firstChild);
    }
  }

  return card;
}

// Exponer helpers globales
window.setCollabDecisionStatus = setCollabDecisionStatus;
window.setCollabSchedule = setCollabSchedule;
window.moveCollabOrder = moveCollabOrder;
window.toggleVoteBoardGame = toggleVoteBoardGame;
window.toggleClaimBoardGame = toggleClaimBoardGame;
window.addBoardGameOption = addBoardGameOption;
window.toggleVoteInstagramReel = toggleVoteInstagramReel;
window.renameInstagramReel = renameInstagramReel;
window.addInstagramReelOption = addInstagramReelOption;
window.setActiveMainTab = setActiveMainTab;


// ============================================================================
// CLARIDAD 5.0: ITINERARIO LÍNEA DE TIEMPO + LISTA UNIFICADA "QUÉ LLEVAR"
// + PANEL LATERAL CON MODO INVITADO LIMPIO / MODO EDICIÓN OCULTO
// ============================================================================
let planSubView = (typeof localStorage !== "undefined" && localStorage.getItem("posada_plan_subview_v5")) || "itinerary";
let bringFilter = "missing"; // "missing" | "mine" | "all"
let activeDrawerCollabId = null;
let drawerEditMode = false;

function syncPlanSubViewUI() {
  const sw = document.getElementById("planSubViewSwitcher");
  if (sw) {
    sw.querySelectorAll("[data-plan-subview]").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-plan-subview") === planSubView);
    });
  }
  const itPane = document.getElementById("planViewItinerary");
  const brPane = document.getElementById("planViewBring");
  if (itPane) itPane.classList.toggle("hidden", planSubView !== "itinerary");
  if (brPane) brPane.classList.toggle("hidden", planSubView !== "bring");
}

function setPlanSubView(mode = "itinerary") {
  setActiveMainTab(mode === "bring" ? "tab-bring" : "tab-decide");
}

function setBringFilter(mode = "missing") {
  bringFilter = ["missing", "mine", "all"].includes(mode) ? mode : "missing";
  renderBringTab();
}

function toggleActivityCardExpand(collabId) {
  const key = String(collabId);
  if (expandedPlanIds.has(key) || expandedPlanIds.has(Number(collabId))) {
    expandedPlanIds.delete(key);
    expandedPlanIds.delete(Number(collabId));
  } else {
    expandedPlanIds.add(key);
  }
  renderDecideBoard();
}
window.toggleActivityCardExpand = toggleActivityCardExpand;

function renderInlineActivityRequirementsHtml(collab) {
  try {
    const items = Array.isArray(collab.items) ? collab.items : [];
    const myEmail = (currentUser && currentUser.email || "").toLowerCase();
    const expCalc = (typeof window !== "undefined" && window.PosadaModules && window.PosadaModules.ExpensesCalculator) || null;

  let bodyHtml = "";

  if (collab.specialType === "boardgames_hub") {
    const games = Array.isArray(collab.boardGames) ? collab.boardGames : [];
    if (games.length === 0) {
      bodyHtml = `<div class="activity-inline-empty">Aún no hay juegos de mesa registrados.</div>`;
    } else {
      bodyHtml = `<div class="activity-inline-req-list">` + games.map(g => {
        const safeGameId = escapeHtmlSafe(String(g.id || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'"));
        const isMine = Boolean(myEmail && (g.ownerEmail || "").toLowerCase() === myEmail);
        const ownerTag = g.ownerName
          ? `<span class="activity-inline-owner is-covered">&#10003; ${escapeHtmlSafe(g.ownerName)}</span>`
          : `<span class="activity-inline-owner is-missing">Sin dueño</span>`;
        return `
          <div class="activity-inline-req-item">
            <div class="activity-inline-req-info">
              <span class="activity-inline-req-name cat-text-fun">${escapeHtmlSafe(g.name)}</span>
              ${ownerTag}
            </div>
            <button type="button" class="clarity-claim-btn ${g.ownerName ? (isMine ? "is-mine" : "is-claimed") : ""}" onclick="event.stopPropagation(); toggleClaimBoardGame(${collab.id}, '${safeGameId}')">${isMine ? "&#10003; Lo llevo" : (g.ownerName ? "Cubierto" : "Yo lo llevo")}</button>
          </div>
        `;
      }).join("") + `</div>`;
    }
  } else {
    const parts = [];
    if (collab.specialType === "instagram_hub") {
      const reels = Array.isArray(collab.reels) ? collab.reels : [];
      if (reels.length > 0) {
        parts.push(`<div class="activity-inline-subhead">Dinámicas propuestas (${reels.length})</div>`);
        parts.push(`<div class="activity-inline-reels">` + reels.slice(0, 6).map(r => `
          <div class="activity-inline-reel-line">
            <strong>${escapeHtmlSafe(r.title || "Dinámica IG")}</strong>
            ${r.description ? `<span> — ${escapeHtmlSafe(r.description)}</span>` : ""}
          </div>
        `).join("") + `</div>`);
      }
    }

    if (items.length === 0) {
      parts.push(`<div class="activity-inline-empty">No requiere insumos adicionales.</div>`);
    } else {
      parts.push(`<div class="activity-inline-subhead">Lo que se requiere (${items.length})</div>`);
      parts.push(`<div class="activity-inline-req-list">` + items.map(item => {
        const claimers = getItemClaimers(item);
        const isMine = Boolean(myEmail && claimers.some(c => (c.email || "").toLowerCase() === myEmail));
        const nonEdible = isNonEdibleItem(item);
        const catKey = (expCalc && typeof expCalc.classifyUnifiedCategory === "function")
          ? expCalc.classifyUnifiedCategory(item, { collabCategory: collab.category || "", isNonEdible: nonEdible })
          : (nonEdible ? "equipment" : "food");
        const safeItemIdAttr = String(item.id || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
        const claimersText = claimers.length > 0
          ? `<span class="activity-inline-owner is-covered">&#10003; ${escapeHtmlSafe(claimers.map(c => c.name || c.email).join(", "))}</span>`
          : `<span class="activity-inline-owner is-missing">Falta responsable</span>`;
        const costTag = nonEdible
          ? `<span class="activity-inline-cost is-zero">$0</span>`
          : "";
        return `
          <div class="activity-inline-req-item">
            <div class="activity-inline-req-info">
              <span class="activity-inline-req-name cat-text-${catKey}">${escapeHtmlSafe(item.name)}</span>
              ${costTag}
              ${claimersText}
            </div>
            <button type="button" class="clarity-claim-btn ${isMine ? "is-mine" : (claimers.length > 0 ? "is-subtle" : "")}" data-claim-key="collab:${collab.id}:${escapeHtmlSafe(String(item.id || ""))}" onclick="event.stopPropagation(); toggleClaimItem(${collab.id}, '${safeItemIdAttr}')">${isMine ? "&#10003; Lo llevo" : (claimers.length > 0 ? "+ Sumarme" : "Yo lo llevo")}</button>
          </div>
        `;
      }).join("") + `</div>`);
    }
    bodyHtml = parts.join("");
  }

  return `
    <div class="activity-inline-req-wrap" onclick="event.stopPropagation()">
      ${bodyHtml}
      <div class="activity-inline-req-foot">
        <button type="button" class="subm-inline-link" onclick="event.stopPropagation(); openPlanDetailDrawer('${String(collab.id).replace(/\\/g, "\\\\").replace(/'/g, "\\'")}')">Abrir panel completo &rarr;</button>
      </div>
    </div>
  `;
  } catch (err) {
    console.error("[Posada] Error renderizando requisitos inline:", err);
    return `<div class="activity-inline-req-wrap"><div class="activity-inline-empty">No se pudieron cargar los requisitos. <button type="button" class="subm-inline-link" onclick="event.stopPropagation(); openPlanDetailDrawer('${String(collab.id).replace(/\\/g, "\\\\").replace(/'/g, "\\'")}')">Abrir panel completo &rarr;</button></div></div>`;
  }
}

function createTimelineActivityRow(collab, block) {
  const row = document.createElement("div");
  const isConfirmed = collab.decisionStatus === "confirmed";
  const isExpanded = expandedPlanIds.has(String(collab.id)) || expandedPlanIds.has(collab.id);
  const safeCid = String(collab.id).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
  const votes = Array.isArray(collab.votes) ? collab.votes : [];
  const downvotes = Array.isArray(collab.downvotes) ? collab.downvotes : [];
  const myEmail = (currentUser && currentUser.email || "").toLowerCase();
  const hasVoted = Boolean(myEmail && votes.some(v => (v || "").toLowerCase() === myEmail));
  const hasDownvoted = Boolean(myEmail && downvotes.some(v => (v || "").toLowerCase() === myEmail));
  const items = Array.isArray(collab.items) ? collab.items : [];
  const totalItems = items.length;
  const claimedItems = items.filter(i => getItemClaimers(i).length > 0).length;
  const missingItems = Math.max(0, totalItems - claimedItems);

  let statusSubtext = "";
  let statusTone = "is-neutral";
  if (collab.specialType === "instagram_hub") {
    const nReels = (collab.reels || []).length;
    statusSubtext = `${nReels} dinámicas para votar${missingItems > 0 ? ` · faltan ${missingItems} cosas` : ""}`;
  } else if (collab.specialType === "boardgames_hub") {
    const games = collab.boardGames || [];
    const claimedGames = games.filter(g => g.ownerName).length;
    statusSubtext = `${games.length} juegos · ${claimedGames} con dueño`;
  } else if (totalItems === 0) {
    statusSubtext = "Sin insumos necesarios";
  } else if (missingItems === 0) {
    statusSubtext = "Todo cubierto ✓";
    statusTone = "is-done";
  } else {
    statusSubtext = `Falta${missingItems === 1 ? "" : "n"} ${missingItems} de ${totalItems} por llevar`;
    statusTone = "is-needed";
  }

  const timeLabel = collab.approxTime || block.defaultTime;
  const orgMod = getOrganizeScheduleModule();
  const cardProps = orgMod ? orgMod.getCardProps(collab.id, collab.stage) : { isOrganizeMode: false, draggable: false };
  const dragHandleHtml = (cardProps.isOrganizeMode && orgMod && typeof orgMod.renderDragHandleHtml === "function")
    ? orgMod.renderDragHandleHtml(collab.id)
    : "";
  const quickControlsHtml = orgMod ? orgMod.renderQuickControlsHtml(collab.id, collab.stage, SCHEDULE_BLOCKS) : "";

  row.className = `timeline-activity-row ${block.theme} ${isConfirmed ? "is-decision-confirmed" : ""} ${cardProps.isOrganizeMode ? "is-organize-mode" : ""} ${isExpanded ? "is-expanded" : ""}`;
  row.setAttribute("data-collab-id", String(collab.id));
  row.setAttribute("data-stage", block.key);
  if (cardProps.draggable) {
    row.setAttribute("draggable", "true");
    row.ondragstart = (e) => handlePlanCardDragStart(e, collab.id);
    row.ondragend = handlePlanCardDragEnd;
    row.ondragover = (e) => handlePlanRowDragOver(e, collab.id);
    row.ondragleave = handlePlanRowDragLeave;
    row.ondrop = (e) => handlePlanRowDrop(e, collab.id, block.key);
  }
  if (cardProps.isOrganizeMode) {
    row.onpointerdown = (e) => handleTimelineRowPointerDown(e, collab.id);
  }
  row.onclick = () => {
    if (Date.now() < suppressNextCardClickUntil) return;
    toggleActivityCardExpand(collab.id);
  };

  row.innerHTML = `
    <div class="timeline-row-top">
      <div class="timeline-time-col">
        <span class="timeline-clock-pill" style="color:${block.accent};">${escapeHtmlSafe(timeLabel)}</span>
        <span class="timeline-node-dot" style="background:${block.accent};"></span>
      </div>
      <div class="timeline-main-col">
        <div class="timeline-title-line">
          ${isConfirmed ? `<span class="plan-chosen-dot" title="Actividad elegida"></span>` : ""}
          <span class="timeline-activity-title">${escapeHtmlSafe(collab.title)}</span>
        </div>
        <span class="timeline-activity-sub ${statusTone}">${statusSubtext}</span>
      </div>
      <div class="timeline-right-col">
        ${dragHandleHtml}
        ${quickControlsHtml}
        <button type="button" class="btn-vote-collab ${hasVoted ? "is-voted" : ""}" data-vote-collab-id="${escapeHtmlSafe(String(collab.id))}" onclick="event.stopPropagation(); toggleVoteCollab('${safeCid}')" title="${hasVoted ? "Quitar voto a favor" : "Votar a favor"}">&#9650; ${votes.length}</button>
        <button type="button" class="btn-vote-collab is-downvote ${hasDownvoted ? "is-downvoted" : ""}" onclick="event.stopPropagation(); toggleDownvoteCollab('${safeCid}')" title="${hasDownvoted ? "Quitar voto en contra" : "Votar en contra"}">&#9660; ${downvotes.length}</button>
        <button type="button" class="timeline-edit-pencil-btn" onclick="event.stopPropagation(); openPlanDetailDrawer('${safeCid}', true)" title="Editar actividad">&#9998;</button>
        <button type="button" class="activity-expand-icon-btn ${isExpanded ? "is-open" : ""}" onclick="event.stopPropagation(); toggleActivityCardExpand('${safeCid}')" aria-expanded="${isExpanded}" title="${isExpanded ? "Ocultar requisitos" : "Ver lo que se requiere"}">&#9662;</button>
      </div>
    </div>
    ${isExpanded ? renderInlineActivityRequirementsHtml(collab) : ""}
  `;
  return row;
}

function toggleDrawerEditMode() {
  drawerEditMode = !drawerEditMode;
  renderPlanDetailDrawer();
}

function renderPlanDetailDrawer() {
  const drawer = document.getElementById("planDetailDrawer");
  const body = document.getElementById("planDetailDrawerBody");
  const lbl = document.getElementById("planDrawerBlockLabel");
  const editBtn = document.getElementById("btnToggleDrawerEdit");
  if (!drawer || !body) return;

  const collab = (collaborations || []).find(c => String(c.id) === String(activeDrawerCollabId));
  if (!collab || collab.decisionStatus === "cancelled") {
    closePlanDetailDrawer();
    return;
  }

  const block = SCHEDULE_BLOCKS.find(b => b.key === (collab.stage || "stage2")) || SCHEDULE_BLOCKS[1];
  const timeVal = collab.approxTime || block.defaultTime;
  if (lbl) {
    lbl.innerHTML = `<span class="drawer-time-dot" style="background:${block.accent};"></span>${block.dayShort.toUpperCase()} &middot; ${escapeHtmlSafe(timeVal)} &middot; ${block.moment.toUpperCase()}`;
  }
  if (editBtn) {
    editBtn.classList.toggle("is-active", drawerEditMode);
    editBtn.setAttribute("aria-pressed", drawerEditMode ? "true" : "false");
    editBtn.textContent = drawerEditMode ? "Listo" : "Editar";
  }

  const isConfirmed = collab.decisionStatus === "confirmed";
  const isFood = (collab.category || "").toLowerCase().includes("comida") || (collab.category || "").toLowerCase().includes("bebida");
  const votes = Array.isArray(collab.votes) ? collab.votes : [];
  const downvotes = Array.isArray(collab.downvotes) ? collab.downvotes : [];
  const myEm = (currentUser && currentUser.email || "").toLowerCase();
  const hasVoted = Boolean(myEm && votes.some(v => (v || "").toLowerCase() === myEm));
  const hasDownvoted = Boolean(myEm && downvotes.some(v => (v || "").toLowerCase() === myEm));
  const canManage = canManagePlan(collab);
  const items = Array.isArray(collab.items) ? collab.items : [];
  const claimedCount = items.filter(i => getItemClaimers(i).length > 0).length;
  const isAllComplete = items.length > 0 && claimedCount === items.length;

  const collabCatKey = classifyUnifiedCategorySafe(collab.title || "", { planCategory: collab.category || "" });
  const collabCatMeta = getCategoryMetaSafe(collabCatKey);

  // Cabecera limpia del detalle
  let html = `
    <div class="drawer-clean-head">
      <div class="drawer-clean-title-wrap">
        <h3 class="drawer-clean-title">${escapeHtmlSafe(collab.title)}</h3>
        <div class="drawer-clean-meta">
          ${isConfirmed ? `<span class="drawer-status-chip is-chosen">Elegida</span>` : `<span class="drawer-status-chip">Propuesta</span>`}
          <span class="cat-text-${escapeHtmlSafe(collabCatKey)}">${escapeHtmlSafe(collab.category || collabCatMeta.label)}</span>
        </div>
      </div>
      <div class="drawer-vote-row">
        <button type="button" class="btn-vote-collab ${hasVoted ? "is-voted" : ""}" data-vote-collab-id="${collab.id}" onclick="toggleVoteCollab(${collab.id})" title="${hasVoted ? "Quitar voto a favor" : "Votar a favor"}">&#9650; ${votes.length}</button>
        <button type="button" class="btn-vote-collab is-downvote ${hasDownvoted ? "is-downvoted" : ""}" onclick="toggleDownvoteCollab(${collab.id})" title="${hasDownvoted ? "Quitar voto en contra" : "Votar en contra"}">&#9660; ${downvotes.length}</button>
      </div>
    </div>
  `;

  // Panel de administración (SOLO visible al pulsar "Editar")
  if (drawerEditMode) {
    html += `
      <div class="drawer-edit-box">
        <div class="drawer-edit-row">
          <label class="drawer-edit-field">
            <span>Categoría</span>
            <select class="plan-stage-mini-select" onchange="setCollabCategory(${collab.id}, this.value)">
              <option value="Comida y Bebida" ${isFood ? "selected" : ""}>Comida y Bebida</option>
              <option value="Dinámica y Juegos" ${!isFood ? "selected" : ""}>Dinámica y Juegos</option>
            </select>
          </label>
          <label class="drawer-edit-field">
            <span>Momento</span>
            <select class="plan-stage-mini-select" onchange="setCollabSchedule(${collab.id}, this.value)">
              ${SCHEDULE_BLOCKS.map(b => `<option value="${b.key}" ${b.key === (collab.stage || "stage2") ? "selected" : ""}>${b.dayShort} · ${b.moment} (${b.range})</option>`).join("")}
            </select>
          </label>
          <label class="drawer-edit-field is-time">
            <span>Hora aprox.</span>
            <input type="time" class="drawer-time-input" value="${/^\d{2}:\d{2}$/.test(timeVal) ? timeVal : block.defaultTime}" onchange="setCollabSchedule(${collab.id}, null, this.value)" />
          </label>
        </div>
        <div class="drawer-edit-actions">
          <button type="button" class="plan-mini-btn ${isConfirmed ? "is-confirmed-btn" : ""}" onclick="setCollabDecisionStatus(${collab.id}, '${isConfirmed ? "proposed" : "confirmed"}')">
            ${isConfirmed ? "✓ Elegida" : "Marcar elegida"}
          </button>
          <button type="button" class="plan-mini-btn is-cancel-btn" onclick="setCollabDecisionStatus(${collab.id}, 'cancelled')">Descartar</button>
          ${canManage ? `<button type="button" class="plan-mini-btn is-cancel-btn" onclick="deleteCollab(${collab.id}); closePlanDetailDrawer();">Eliminar</button>` : ""}
        </div>
      </div>
    `;
  }

  // Sub-hub de Juegos de Mesa
  if (collab.specialType === "boardgames_hub") {
    const games = [...(collab.boardGames || [])].sort((a, b) => (b.votes || []).length - (a.votes || []).length);
    html += `
      <div class="drawer-section-block">
        <div class="drawer-section-head">
          <span>Juegos propuestos</span>
          <span class="drawer-quiet-note">Sin costo &middot; $0</span>
        </div>
        <div class="drawer-flat-list">
          ${games.map(g => {
            const vCount = (g.votes || []).length;
            const voted = Boolean(currentUser && (g.votes || []).some(v => (v || "").toLowerCase() === currentUser.email.toLowerCase()));
            const isMineOwner = Boolean(currentUser && (g.ownerEmail || "").toLowerCase() === currentUser.email.toLowerCase());
            const safeGameId = escapeHtmlSafe(String(g.id || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'"));
            const safeGameIdHtml = escapeHtmlSafe(String(g.id || ""));
            return `
              <div class="drawer-flat-row">
                <div class="drawer-flat-left">
                  <button type="button" class="btn-vote-collab ${voted ? "is-voted" : ""}" onclick="toggleVoteBoardGame(${collab.id}, '${safeGameId}')">&#9650; ${vCount}</button>
                  <span class="drawer-item-name">${escapeHtmlSafe(g.name)}</span>
                </div>
                <button type="button" class="clarity-claim-btn ${g.ownerName ? (isMineOwner ? "is-mine" : "is-claimed") : ""}" data-claim-key="bg:${collab.id}:${safeGameIdHtml}" onclick="toggleClaimBoardGame(${collab.id}, '${safeGameId}')">
                  ${g.ownerName ? (isMineOwner ? "✓ Lo llevo" : escapeHtmlSafe(g.ownerName)) : "Yo lo llevo"}
                </button>
              </div>
            `;
          }).join("")}
        </div>
        <form class="add-subitem-row" style="margin-top:10px;" onsubmit="addBoardGameOption(event, ${collab.id})">
          <input type="text" id="newBoardGameInput_${collab.id}" class="add-subitem-input" placeholder="+ Proponer o pedir otro juego (ej. Catan, Dixit)..." required>
          <button type="submit" class="btn btn-secondary btn-sm">Agregar</button>
        </form>
      </div>
    `;
  }

  // Sub-hub de Dinámicas de Instagram (Reels legibles y editables)
  if (collab.specialType === "instagram_hub") {
    html += renderInstagramHub(collab, { context: "drawer" });
  }

  // Lista limpia de insumos de la actividad
  if (items.length > 0 || drawerEditMode) {
    const itemsHtml = items.map(item => {
      const claimers = getItemClaimers(item);
      const isClaimed = claimers.length > 0;
      const isMineClaim = Boolean(
        currentUser &&
        claimers.some(c =>
          (c.email && c.email.toLowerCase() === currentUser.email.toLowerCase()) ||
          (c.name && c.name.toLowerCase() === currentUser.name.toLowerCase())
        )
      );
      const canJoinShared = isAllComplete && isClaimed && !isMineClaim;
      const nonEdible = isNonEdibleItem(item);
      const itemCatKey = classifyUnifiedCategorySafe(item.name || "", {
        sourceTitle: collab.title || "",
        planCategory: collab.category || "",
        isNonEdible: nonEdible
      });
      const itemCatMeta = getCategoryMetaSafe(itemCatKey);
      const portionHint = isFood && !nonEdible ? estimateConsumableFor13(item.name) : "";
      const catSpan = `<span class="cat-text-${escapeHtmlSafe(itemCatKey)}">${escapeHtmlSafe(itemCatMeta.label)}</span>`;
      const quietBits = [catSpan, nonEdible ? "Sin costo" : "", portionHint ? escapeHtmlSafe(portionHint) : ""].filter(Boolean);
      const claimersLabel = claimers.map(c => c.name).join(" + ");
      const isEditingItem = editingSubItem && editingSubItem.collabId === collab.id && String(editingSubItem.itemId) === String(item.id);
      const safeItemIdAttr = escapeHtmlSafe(String(item.id || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'"));
      const safeItemIdHtml = escapeHtmlSafe(String(item.id || ""));

      if (isEditingItem) {
        return `
          <div class="drawer-flat-row">
            <form class="edit-subitem-form" style="width:100%;" onsubmit="event.preventDefault(); saveEditSubItem(${collab.id}, '${safeItemIdAttr}');">
              <input type="text" id="editSubItemInput_${collab.id}_${safeItemIdHtml}" class="edit-subitem-input" value="${escapeHtmlSafe(item.name)}" required />
              <div class="edit-subitem-actions">
                <button type="submit" class="btn-subitem-icon save" title="Guardar">&#10004;</button>
                <button type="button" class="btn-subitem-icon cancel" onclick="cancelEditSubItem()" title="Cancelar">&#10005;</button>
              </div>
            </form>
          </div>
        `;
      }

      const canDelThisItem = canDeleteEntity("subitem", item, collab);
      const editControlsHtml = drawerEditMode ? `
        <div class="drawer-item-edit-tools">
          <button type="button" class="btn-toggle-non-edible" onclick="toggleItemNonEdible(${collab.id}, '${safeItemIdAttr}')" title="${nonEdible ? 'Marcar con costo' : 'Marcar sin costo ($0)'}">${nonEdible ? '$+' : '$0'}</button>
          ${canManage ? `
            <button type="button" class="subitem-btn-icon move" onclick="openMoveSubItemModal(${collab.id}, '${safeItemIdAttr}')" title="Mover">&#8644;</button>
            <button type="button" class="subitem-btn-icon edit" onclick="startEditSubItem(${collab.id}, '${safeItemIdAttr}')" title="Editar">&#9998;</button>
            <button type="button" class="subitem-btn-icon delete" onclick="deleteSubItem(${collab.id}, '${safeItemIdAttr}')" title="Eliminar">&times;</button>
          ` : (canDelThisItem ? `
            <button type="button" class="subitem-btn-icon delete" onclick="deleteSubItem(${collab.id}, '${safeItemIdAttr}')" title="Eliminar el insumo que agregaste">&times;</button>
          ` : "")}
        </div>
      ` : (canDelThisItem ? `
        <div class="drawer-item-edit-tools">
          <button type="button" class="subitem-btn-icon delete" onclick="deleteSubItem(${collab.id}, '${safeItemIdAttr}')" title="Eliminar el insumo que agregaste">&times;</button>
        </div>
      ` : "");

      let ctaHtml = "";
      if (isMineClaim) {
        ctaHtml = `<button type="button" class="clarity-claim-btn is-mine" data-claim-key="collab:${collab.id}:${safeItemIdHtml}" onclick="toggleClaimItem(${collab.id}, '${safeItemIdAttr}')" title="Clic para soltar">&#10003; Lo llevo</button>`;
      } else if (isClaimed) {
        ctaHtml = `
          <div class="drawer-flat-right">
            <span class="clarity-claimed-name">${escapeHtmlSafe(claimersLabel)}</span>
            ${canJoinShared ? `<button type="button" class="clarity-claim-btn is-subtle" data-claim-key="collab:${collab.id}:${safeItemIdHtml}" onclick="toggleClaimItem(${collab.id}, '${safeItemIdAttr}')">+ Sumarme</button>` : ""}
          </div>
        `;
      } else {
        ctaHtml = `<button type="button" class="clarity-claim-btn" data-claim-key="collab:${collab.id}:${safeItemIdHtml}" onclick="toggleClaimItem(${collab.id}, '${safeItemIdAttr}')">Yo lo llevo</button>`;
      }

      return `
        <div class="drawer-flat-row ${isClaimed ? "is-covered" : ""}">
          <div class="drawer-item-info">
            <span class="drawer-item-name">${escapeHtmlSafe(item.name)}</span>
            ${quietBits.length ? `<span class="drawer-item-sub">${quietBits.join(" &middot; ")}</span>` : ""}
            ${editControlsHtml}
          </div>
          ${ctaHtml}
        </div>
      `;
    }).join("");

    html += `
      <div id="drawerItemsSection" class="drawer-section-block drawer-items-section">
        <div class="drawer-section-head">
          <span>Qué se necesita (${claimedCount}/${items.length})</span>
        </div>
        ${items.length === 0
          ? `<p class="drawer-empty-note">Sin insumos todavía. Agrega uno abajo.</p>`
          : `<div class="drawer-flat-list">${itemsHtml}</div>`}
        ${drawerEditMode ? `
          <form class="add-subitem-row" style="margin-top:12px;" onsubmit="addCustomSubItem(event, ${collab.id})">
            <input type="text" id="newSubItem_${collab.id}" class="add-subitem-input" placeholder="+ Agregar insumo o tarea..." required>
            <button type="submit" class="btn btn-secondary btn-sm">Agregar</button>
          </form>
        ` : ""}
      </div>
    `;
  }

  body.innerHTML = html;
}

function openActivityDetailDrawer(collabId, opts = {}) {
  const options = typeof opts === "boolean" ? { editMode: opts } : (opts || {});
  openPlanDetailDrawer(collabId, Boolean(options.editMode));
  if (options.focusItems && typeof document !== "undefined") {
    setTimeout(() => {
      const body = document.getElementById("planDetailDrawerBody");
      if (!body) return;
      const target = document.getElementById("drawerItemsSection") || body.querySelector(".drawer-section-block");
      if (target && typeof target.scrollIntoView === "function") {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 70);
  }
}

function openPlanDetailDrawer(collabId, startInEditMode = false) {
  activeDrawerCollabId = collabId;
  drawerEditMode = Boolean(startInEditMode);
  renderPlanDetailDrawer();
  const drawer = document.getElementById("planDetailDrawer");
  const backdrop = document.getElementById("planDetailDrawerBackdrop");
  if (drawer) {
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
  }
  if (backdrop) {
    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
  }
}

function closePlanDetailDrawer() {
  activeDrawerCollabId = null;
  drawerEditMode = false;
  const drawer = document.getElementById("planDetailDrawer");
  const backdrop = document.getElementById("planDetailDrawerBackdrop");
  if (drawer) {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
  }
  if (backdrop) {
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
  }
}

// --- QUÉ LLEVAR: CAPA 1 (LO QUE SÍ SE LLEVA: APROBADAS + BÁSICOS) + CAPA 2 (POTENCIALES SOLO VISTA PREVIA) ---
const BRING_GROUPS = [
  { key: "food",      label: "Comida",              hint: "Platillos y botanas" },
  { key: "drinks",    label: "Bebidas & hielo",     hint: "Para refrescar" },
  { key: "basics",    label: "Esenciales de casa",  hint: "Seguros para los 12" },
  { key: "fun",       label: "Juegos & ambiente",   hint: "Dinámicas y premios" },
  { key: "equipment", label: "Equipo & logística",  hint: "Audio, luces y transporte" }
];

function classifyBringEntry(e, plan) {
  return classifyUnifiedCategorySafe(e && e.name ? e.name : "", {
    kind: e && e.kind ? e.kind : "",
    sourceTitle: plan ? plan.title : (e && e.sourceTitle ? e.sourceTitle : ""),
    planCategory: plan ? plan.category : "",
    isNonEdible: Boolean(e && (e.nonEdible || e.isNonEdible))
  });
}

let bringSuggestionsVisible = false;

function buildConfirmedBringEntries() {
  const activePlans = (collaborations || []).filter(c => c.decisionStatus !== "cancelled");
  const confirmedPlans = activePlans.filter(c => c.decisionStatus === "confirmed");
  const pendingPlans = activePlans
    .filter(c => c.decisionStatus !== "confirmed")
    .sort((a, b) => (b.votes || []).length - (a.votes || []).length);

  const myEmail = (currentUser && currentUser.email || "").toLowerCase();
  const myName = (currentUser && currentUser.name || "").toLowerCase();
  const matchesMe = (cl) => Boolean(
    currentUser && (
      (cl.email && cl.email.toLowerCase() === myEmail) ||
      (!cl.email && cl.name && cl.name.toLowerCase() === myName)
    )
  );

  const confirmedEntries = [];
  let totalSlots = 0;
  let filledSlots = 0;

  confirmedPlans.forEach(c => {
    const block = SCHEDULE_BLOCKS.find(b => b.key === (c.stage || "stage2")) || SCHEDULE_BLOCKS[1];
    const timeTag = `${block.dayShort} ${c.approxTime || block.defaultTime}`;
    const isFood = (c.category || "").toLowerCase().includes("comida") || (c.category || "").toLowerCase().includes("bebida");

    (c.items || []).forEach(it => {
      const claimers = getItemClaimers(it);
      const isCovered = claimers.length > 0;
      const nonEdible = isNonEdibleItem(it);
      const estimatedCost = nonEdible ? 0 : getEffectiveItemCostMXN("collab", c.id, it);
      totalSlots += 1;
      if (isCovered) filledSlots += 1;
      const entry = {
        kind: "collab_item", name: it.name, sourceTitle: c.title, timeTag,
        collabId: c.id, itemId: it.id, claimers, targetQty: 1,
        remaining: isCovered ? 0 : 1, isCovered, isMine: claimers.some(matchesMe),
        nonEdible, isNonEdible: nonEdible, estimatedCost,
        decisionStatus: c.decisionStatus,
        qtyHint: isFood && !nonEdible ? estimateConsumableFor13(it.name) : ""
      };
      entry.group = classifyBringEntry(entry, c);
      entry.categoryGroup = entry.group;
      confirmedEntries.push(entry);
    });

    (c.boardGames || []).forEach(bg => {
      const isCovered = Boolean(bg.ownerName);
      totalSlots += 1;
      if (isCovered) filledSlots += 1;
      const entry = {
        kind: "board_game", name: bg.name, sourceTitle: c.title, timeTag,
        collabId: c.id, itemId: bg.id,
        claimers: isCovered ? [{ name: bg.ownerName, email: bg.ownerEmail || "" }] : [],
        targetQty: 1, remaining: isCovered ? 0 : 1, isCovered,
        isMine: Boolean(currentUser && (bg.ownerEmail || "").toLowerCase() === myEmail),
        nonEdible: true, isNonEdible: true, estimatedCost: 0,
        decisionStatus: c.decisionStatus,
        qtyHint: ""
      };
      entry.group = "fun";
      entry.categoryGroup = "fun";
      confirmedEntries.push(entry);
    });
  });

  const addList = Array.isArray(additionalsList) ? additionalsList : [];
  const allBasicsMet = addList.length > 0 && addList.every(a => getItemClaimers(a).length >= Math.max(1, Number(a.targetQty) || 1));
  addList.forEach(add => {
    const targetQty = Math.max(1, Number(add.targetQty) || 1);
    const claimers = getItemClaimers(add);
    const remaining = Math.max(0, targetQty - claimers.length);
    const isCovered = remaining === 0;
    const isMine = claimers.some(matchesMe);
    const nonEdible = isNonEdibleItem(add);
    const totalEst = nonEdible ? 0 : getEffectiveItemCostMXN("add", null, add);
    const perSlotCost = nonEdible ? 0 : Math.round(totalEst / targetQty);
    totalSlots += targetQty;
    filledSlots += Math.min(claimers.length, targetQty);
    const entry = {
      kind: "additional", name: add.name, sourceTitle: "Básico seguro", timeTag: "",
      collabId: null, itemId: add.id, claimers, targetQty, remaining, isCovered, isMine,
      canJoinExtra: allBasicsMet && isCovered && !isMine,
      nonEdible, isNonEdible: nonEdible, estimatedCost: perSlotCost,
      isBasic: true,
      qtyHint: add.qtyHint || ""
    };
    entry.group = classifyBringEntry(entry, null);
    entry.categoryGroup = entry.group;
    confirmedEntries.push(entry);
  });

  return { confirmedPlans, pendingPlans, confirmedEntries, totalSlots, filledSlots };
}

function updateBringPersonalMeter(fin) {
  const personalStatsEl = document.getElementById("bringPersonalStats");
  const personalFillEl = document.getElementById("bringPersonalFill");
  if (!personalStatsEl && !personalFillEl) return;

  const fairShare = Math.round(fin.referenceShare || 0);
  if (!currentUser) {
    if (personalStatsEl) personalStatsEl.textContent = `Cuota ref.: $${fairShare} MXN`;
    if (personalFillEl) personalFillEl.style.width = "0%";
    return;
  }

  const myEmail = (currentUser.email || "").toLowerCase();
  const myFin = (fin.members || []).find(m => m && m.user && (m.user.email || "").toLowerCase() === myEmail) || null;
  const mySpend = Math.round(myFin ? myFin.effectiveSpend : 0);
  const pct = fairShare > 0 ? Math.min(100, Math.round((mySpend / fairShare) * 100)) : (mySpend > 0 ? 100 : 0);
  if (personalStatsEl) personalStatsEl.textContent = `$${mySpend} / $${fairShare} MXN`;
  if (personalFillEl) personalFillEl.style.width = `${pct}%`;
}

function closeBringSuggestions() {
  bringSuggestionsVisible = false;
  const box = document.getElementById("bringSuggestionsBox");
  if (box) {
    box.classList.add("hidden");
    box.innerHTML = "";
  }
}

function claimSuggestedBringItem(kind, collabId, itemId) {
  if (!requireAuth()) return;
  if (kind === "additional") {
    toggleClaimAdditional(itemId);
  } else if (kind === "board_game") {
    toggleClaimBoardGame(collabId, itemId);
  } else {
    toggleClaimItem(collabId, itemId);
  }
}

function renderBringSuggestionsBox() {
  const box = document.getElementById("bringSuggestionsBox");
  if (!box) return;
  if (!bringSuggestionsVisible || !currentUser) {
    box.classList.add("hidden");
    box.innerHTML = "";
    return;
  }

  const recMod = window.PosadaModules && window.PosadaModules.BringRecommender;
  if (!recMod || typeof recMod.suggestItemsForMember !== "function") return;

  const fin = computePosadaFinanceAndTiers();
  const myEmail = (currentUser.email || "").toLowerCase();
  const myFin = (fin.members || []).find(m => m && m.user && (m.user.email || "").toLowerCase() === myEmail) || {
    effectiveSpend: 0,
    estimatedCost: 0,
    communityPaid: 0
  };
  const { confirmedEntries } = buildConfirmedBringEntries();

  const res = recMod.suggestItemsForMember({
    memberFinance: {
      fairShare: fin.referenceShare,
      referenceShare: fin.referenceShare,
      effectiveSpend: myFin.effectiveSpend,
      estimatedCost: myFin.estimatedCost,
      communityPaid: myFin.communityPaid
    },
    unclaimedItems: confirmedEntries.map(e => ({
      ...e,
      id: e.itemId
    })),
    maxSuggestions: 2
  });

  box.classList.remove("hidden");
  if (!res.suggestions || res.suggestions.length === 0) {
    box.innerHTML = `
      <div class="bring-suggestions-head">
        <strong>Todo cubierto por ahora</strong>
        <button type="button" class="modal-close-btn" onclick="closeBringSuggestions()" title="Cerrar sugerencias">&times;</button>
      </div>
      <p style="font-size:0.8rem; color:var(--ink-secondary); margin:0;">No quedan insumos sin asignar en actividades confirmadas ni básicos.</p>
    `;
    return;
  }

  const gapBadge = res.gapMxn > 0
    ? `Te faltan ~$${res.gapMxn} MXN para alcanzar la cuota ($${res.fairShare} MXN)`
    : `Cuota cubierta ($${res.currentTotal}/$${res.fairShare} MXN) · Apoyo voluntario`;

  box.innerHTML = `
    <div class="bring-suggestions-head">
      <div>
        <strong>Sugerencias para ${escapeHtmlSafe(currentUser.name)}</strong>
        <span style="display:block;">${gapBadge}</span>
      </div>
      <button type="button" class="modal-close-btn" onclick="closeBringSuggestions()" title="Cerrar sugerencias">&times;</button>
    </div>
    <div class="bring-suggestions-list">
      ${res.suggestions.map(s => {
        const safeId = escapeHtmlSafe(String(s.id)).replace(/'/g, "&#39;");
        const collabArg = s.collabId ? JSON.stringify(s.collabId).replace(/"/g, "&quot;") : "null";
        const costTag = s.isNonEdible ? "$0 MXN" : `~$${s.estimatedCost} MXN`;
        const catKey = s.categoryGroup || s.group || classifyUnifiedCategorySafe(s.name, { kind: s.kind, sourceTitle: s.sourceTitle, isNonEdible: s.isNonEdible });
        const catMeta = getCategoryMetaSafe(catKey);
        return `
          <div class="bring-suggestion-card cat-${escapeHtmlSafe(catKey)}">
            <div class="bring-suggestion-info">
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <strong>${escapeHtmlSafe(s.name)}</strong>
                <span class="cat-badge cat-${escapeHtmlSafe(catKey)}">${escapeHtmlSafe(catMeta.label)}</span>
              </div>
              <span>${escapeHtmlSafe(s.sourceTitle)}${s.timeTag ? ` · ${escapeHtmlSafe(s.timeTag)}` : ""} · ${costTag}</span>
              <span>${escapeHtmlSafe(s.reason)}</span>
            </div>
            <button type="button" class="clarity-claim-btn" onclick="claimSuggestedBringItem('${escapeHtmlSafe(s.kind)}', ${collabArg}, '${safeId}')">Yo lo llevo</button>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function requestBringSuggestions() {
  if (!requireAuth()) return;
  bringSuggestionsVisible = true;
  renderBringSuggestionsBox();
}

function renderBringTab() {
  renderUnifiedBringList();
}

function renderUnifiedBringList() {
  const listEl = document.getElementById("unifiedBringList");
  const legendEl = document.getElementById("bringCategoryLegend");
  const badgeEl = document.getElementById("bringMissingBadge");
  const statsEl = document.getElementById("bringProgressStats");
  const fillEl = document.getElementById("bringProgressFill");
  const filterBar = document.getElementById("bringFilterBar");

  if (legendEl) {
    legendEl.innerHTML = renderCategoryLegendHtml();
  }

  const fin = computePosadaFinanceAndTiers();
  updateBringPersonalMeter(fin);

  const {
    confirmedPlans,
    pendingPlans,
    confirmedEntries,
    totalSlots,
    filledSlots
  } = buildConfirmedBringEntries();

  const { approve } = getDecisionVoteThresholds();

  // CAPA 2: Potenciales (propuestas aún en votación — solo vista previa, NO inflan el contador)
  const potentialGroups = pendingPlans.map(c => {
    const blk = SCHEDULE_BLOCKS.find(b => b.key === (c.stage || "stage2")) || SCHEDULE_BLOCKS[1];
    const items = [
      ...(c.items || []).map(it => it.name),
      ...(c.boardGames || []).map(bg => bg.name)
    ].filter(Boolean);
    return {
      id: c.id,
      title: c.title,
      timeTag: `${blk.dayShort} ${c.approxTime || blk.defaultTime}`,
      votesCount: (c.votes || []).length,
      items
    };
  }).filter(g => g.items.length > 0);

  const totalPotentialItems = potentialGroups.reduce((acc, g) => acc + g.items.length, 0);

  const missing = confirmedEntries.filter(e => !e.isCovered);
  const mine = confirmedEntries.filter(e => e.isMine);
  const missingSlotsTotal = Math.max(0, totalSlots - filledSlots);
  const pct = totalSlots > 0 ? Math.min(100, Math.round((filledSlots / totalSlots) * 100)) : 0;

  if (badgeEl) {
    badgeEl.textContent = String(missingSlotsTotal);
    badgeEl.classList.toggle("is-done", missingSlotsTotal === 0);
  }
  if (statsEl) statsEl.textContent = `${filledSlots} / ${totalSlots} seguros listos (${pct}%)`;
  if (fillEl) fillEl.style.width = `${pct}%`;

  if (filterBar) {
    filterBar.querySelectorAll("[data-bring-filter]").forEach(btn => {
      const f = btn.getAttribute("data-bring-filter");
      btn.classList.toggle("active", f === bringFilter);
      if (f === "missing") btn.textContent = `Faltan (${missing.length})`;
      if (f === "mine") btn.textContent = `Mis cosas (${mine.length})`;
      if (f === "all") btn.textContent = `Todo (${confirmedEntries.length})`;
    });
  }

  if (bringSuggestionsVisible) {
    renderBringSuggestionsBox();
  }

  if (!listEl) return;

  const renderRow = (e) => {
    const safeId = escapeHtmlSafe(String(e.itemId).replace(/\\/g, "\\\\").replace(/'/g, "\\'"));
    const safeIdHtml = escapeHtmlSafe(String(e.itemId));
    const claimKey = e.kind === "additional"
      ? `add:${safeIdHtml}`
      : (e.kind === "board_game" ? `bg:${e.collabId}:${safeIdHtml}` : `collab:${e.collabId}:${safeIdHtml}`);
    const action = e.kind === "additional"
      ? `toggleClaimAdditional('${safeId}')`
      : (e.kind === "board_game" ? `toggleClaimBoardGame(${e.collabId}, '${safeId}')` : `toggleClaimItem(${e.collabId}, '${safeId}')`);

    const bits = [];
    if (e.collabId) bits.push(`${e.timeTag} · ${e.sourceTitle}`);
    if (e.nonEdible) bits.push("Sin costo");
    else if (e.qtyHint) bits.push(e.qtyHint);
    if (e.targetQty > 1) bits.push(e.remaining > 0 ? `Falta${e.remaining === 1 ? "" : "n"} ${e.remaining} de ${e.targetQty}` : `${e.claimers.length}/${e.targetQty}`);

    let btn;
    if (e.isMine) btn = `<button type="button" class="clarity-claim-btn is-mine" data-claim-key="${claimKey}" onclick="${action}" title="Clic para liberar">&#10003; Lo llevo</button>`;
    else if (!e.isCovered) btn = `<button type="button" class="clarity-claim-btn" data-claim-key="${claimKey}" onclick="${action}">Yo lo llevo</button>`;
    else if (e.canJoinExtra) btn = `<button type="button" class="clarity-claim-btn is-subtle" data-claim-key="${claimKey}" onclick="${action}">+ Sumarme</button>`;
    else btn = `<span class="bring-covered-check">&#10003; ${escapeHtmlSafe(e.claimers.map(c => c.name).join(", "))}</span>`;

    const catKey = e.group || classifyBringEntry(e, null);
    const catMeta = getCategoryMetaSafe(catKey);
    return `
      <div class="clarity-bring-row cat-${escapeHtmlSafe(catKey)} ${e.isCovered ? "is-covered" : "is-missing"}">
        <div class="clarity-bring-left">
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <span class="clarity-bring-name">${escapeHtmlSafe(e.name)}</span>
            <span class="cat-badge cat-${escapeHtmlSafe(catKey)}">${escapeHtmlSafe(catMeta.label)}</span>
          </div>
          ${bits.length ? `<div class="clarity-bring-sub"><span>${escapeHtmlSafe(bits.join(" · "))}</span></div>` : ""}
        </div>
        <div class="clarity-bring-right">${btn}</div>
      </div>
    `;
  };

  let pool = confirmedEntries;
  if (bringFilter === "missing") pool = missing;
  else if (bringFilter === "mine") pool = mine;

  if (bringFilter === "mine" && !currentUser) {
    listEl.innerHTML = `<div class="clarity-empty-state">Inicia sesión para ver tus insumos. <button type="button" class="btn btn-secondary btn-sm" style="margin-left:8px;" onclick="openModal('modalAuth')">Iniciar sesión</button></div>`;
    return;
  }

  const confirmedBanner = confirmedPlans.length === 0 && bringFilter !== "mine"
    ? `<div class="bring-awaiting-banner">
         <div>
           <strong>Lo que sí se lleva ahora: básicos de la casa</strong>
           <span>Cuando una propuesta llegue a ${approve} votos en Decidir, sus insumos aparecerán aquí automáticamente.</span>
         </div>
         <button type="button" class="bring-awaiting-btn" onclick="setActiveMainTab('tab-decide')">Ir a votar &rarr;</button>
       </div>`
    : `<div class="bring-layer-kicker">
         <strong>Lo que sí se lleva</strong>
         <span>${confirmedPlans.length} actividad${confirmedPlans.length === 1 ? "" : "es"} aprobada${confirmedPlans.length === 1 ? "" : "s"} + básicos seguros</span>
       </div>`;

  const groupsHtml = BRING_GROUPS.map(g => {
    const groupAll = confirmedEntries.filter(e => e.group === g.key);
    const groupShown = pool.filter(e => e.group === g.key);
    if (groupShown.length === 0) return "";
    const done = groupAll.filter(e => e.isCovered).length;
    const gpct = groupAll.length ? Math.round((done / groupAll.length) * 100) : 0;
    return `
      <section class="bring-subgroup cat-${escapeHtmlSafe(g.key)}">
        <header class="bring-subgroup-head">
          <div class="bring-subgroup-title">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <strong>${escapeHtmlSafe(g.label)}</strong>
              <span class="cat-badge cat-${escapeHtmlSafe(g.key)}">${escapeHtmlSafe(getCategoryMetaSafe(g.key).label)}</span>
            </div>
            <span>${escapeHtmlSafe(g.hint)}</span>
          </div>
          <div class="bring-subgroup-meter">
            <span class="bring-subgroup-count">${done}/${groupAll.length}</span>
            <div class="bring-subgroup-track"><div style="width:${gpct}%;"></div></div>
          </div>
        </header>
        <div class="bring-subgroup-body">${groupShown.map(renderRow).join("")}</div>
      </section>
    `;
  }).join("");

  const emptyMsg = bringFilter === "missing"
    ? `¡Todo lo confirmado está cubierto! <button type="button" class="btn btn-secondary btn-sm" style="margin-left:8px;" onclick="setBringFilter('all')">Ver todo</button>`
    : (bringFilter === "mine"
        ? `Aún no has apartado nada de lo confirmado. <button type="button" class="btn btn-secondary btn-sm" style="margin-left:8px;" onclick="setBringFilter('missing')">Ver qué falta</button>`
        : "Aún no hay insumos confirmados.");

  const potentialsHtml = (bringFilter !== "mine" && potentialGroups.length > 0)
    ? `
      <details class="bring-potentials-drawer">
        <summary class="bring-potentials-summary">
          <div class="bring-potentials-left">
            <strong>Lista de potenciales</strong>
            <span>${totalPotentialItems} cosas de ${potentialGroups.length} propuesta${potentialGroups.length === 1 ? "" : "s"} en votación</span>
          </div>
          <span class="bring-potentials-toggle">Ver vista previa &#9662;</span>
        </summary>
        <div class="bring-potentials-body">
          <p class="bring-potentials-hint">Solo vista previa: vota en Itinerario para aprobar (${approve} votos) y desbloquear “Yo lo llevo”.</p>
          ${potentialGroups.map(pg => `
            <div class="bring-potential-group">
              <div class="bring-potential-head">
                <div class="bring-potential-title">
                  <strong>${escapeHtmlSafe(pg.title)}</strong>
                  <span>${escapeHtmlSafe(pg.timeTag)} &middot; ${pg.votesCount}/${approve} votos</span>
                </div>
                <button type="button" class="bring-potential-vote-btn" onclick="openPlanDetailDrawer(${pg.id})">Ver / Votar &rarr;</button>
              </div>
              <div class="bring-potential-chips">
                ${pg.items.map(name => `<span class="bring-potential-chip">${escapeHtmlSafe(name)}</span>`).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      </details>
    `
    : "";

  const yetiPersonalHtml = (bringFilter === "mine" && currentUser)
    ? `
      <div class="bring-yeti-card" role="note" aria-label="Recordatorio personal obligatorio">
        <strong>Mi Termo / YETI</strong>
        <span>obligatorio &middot; $0 MXN</span>
      </div>
    `
    : "";

  listEl.innerHTML = `<div class="bring-guided-stack">${yetiPersonalHtml}${confirmedBanner}${groupsHtml || `<div class="clarity-empty-state">${emptyMsg}</div>`}${potentialsHtml}</div>`;
}

// Cerrar panel lateral con tecla Escape
if (typeof document !== "undefined") {
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeDrawerCollabId) {
      closePlanDetailDrawer();
    }
  });
}

window.setPlanSubView = setPlanSubView;
window.setBringFilter = setBringFilter;
window.toggleDrawerEditMode = toggleDrawerEditMode;
window.openPlanDetailDrawer = openPlanDetailDrawer;
window.openActivityDetailDrawer = openActivityDetailDrawer;
window.closePlanDetailDrawer = closePlanDetailDrawer;
window.shareOrDownloadVisualSummary = shareOrDownloadVisualSummary;
window.exportVisualSummaryPng = exportVisualSummaryPng;
window.renderInstagramHub = renderInstagramHub;
window.editInstagramReelDesc = editInstagramReelDesc;
window.saveInstagramReelDesc = saveInstagramReelDesc;
window.cancelEditInstagramReelDesc = cancelEditInstagramReelDesc;
window.triggerReactiveButton = triggerReactiveButton;
window.checkAndNotifyNewAchievements = checkAndNotifyNewAchievements;
window.sanitizeActivityVotes = sanitizeActivityVotes;
window.setPlanLayoutMode = (m) => setPlanSubView(m === "bring" ? "bring" : "itinerary");
window.setActiveMainTab = setActiveMainTab;
window.toggleOrganizeScheduleModeAction = toggleOrganizeScheduleModeAction;
window.requestBringSuggestions = requestBringSuggestions;
window.closeBringSuggestions = closeBringSuggestions;
window.claimSuggestedBringItem = claimSuggestedBringItem;
window.setBudgetOverride = setBudgetOverride;
window.copySettlementText = copySettlementText;
window.copyVisualSummaryText = copyVisualSummaryText;
window.copyMySummaryText = copyMySummaryText;
window.selectStudioPart = selectStudioPart;
window.renderCrewAvatarBoard = renderCrewAvatarBoard;
window.renderCarsSection = renderCarsSection;
window.renderContestSubmissions = renderContestSubmissions;
window.renderContestRewards = renderContestRewards;
window.renderHeaderMiniProfile = renderHeaderMiniProfile;
window.updateNavUserBadge = updateNavUserBadge;
window.renderDecideBoard = renderDecideBoard;
window.renderBringTab = renderBringTab;
window.deleteCollaboration = deleteCollab;
window.addSubItemToPlan = addCustomSubItem;
