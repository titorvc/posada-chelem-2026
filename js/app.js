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
  { id: 4,  name: "Luis",      email: "mendoza.lpinzon@gmail.com",      pinHash: null, attendance: "pending", travelMode: null, puedo_dar_coche: 0, robot: createBotConfig(350, 3, 2,  0, 2, 1, 0) },
  { id: 5,  name: "Alex",      email: "alejandroaltamiranopuc@gmail.com",pinHash: null, attendance: "pending", travelMode: null, puedo_dar_coche: 0, robot: createBotConfig(265, 0, 4,  4, 4, 4, 2) },
  { id: 6,  name: "Joserik",   email: "joserikb@gmail.com",             pinHash: null, attendance: "pending", travelMode: null, puedo_dar_coche: 0, robot: createBotConfig(22,  4, 5,  5, 5, 0, 0) },
  { id: 9,  name: "Papaddzul", email: "danielitoestabonito16@gmail.com",pinHash: null, attendance: "pending", travelMode: null, puedo_dar_coche: 0, robot: createBotConfig(162, 1, 3,  2, 3, 2, 0) },
  { id: 10, name: "César",     email: "cesar.amigo@posadachelem.com",   pinHash: null, attendance: "pending", travelMode: null, puedo_dar_coche: 0, robot: createBotConfig(140, 2, 8,  6, 3, 2, 1) },
  { id: 12, name: "Noé",       email: "noe.amigo@posadachelem.com",     pinHash: null, attendance: "pending", travelMode: null, puedo_dar_coche: 0, robot: createBotConfig(45,  1, 10, 2, 5, 0, 2) },
  { id: 1795018647356, name: "Otis",      email: "alberto34188@gmail.com",         pinHash: null, attendance: "seen", travelMode: "driver", puedo_dar_coche: 1, robot: createBotConfig(150, 0, 1, 0, 3, 2, 0) },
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

// Perfiles redundantes eliminados (conservando Otis, Alpaquiña y Shalom)
const REMOVED_ATTENDEE_IDS = new Set([8, 11, 13, 1795019785482]);
const REMOVED_ATTENDEE_EMAILS = new Set([
  "cplus.lat@gmail.com",
  "aldo.amigo@posadachelem.com",
  "andres.amigo@posadachelem.com",
  "ayorasuasteandresmiguel@gmai.com"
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
    // Si el usuario hizo un cambio local mientras esta descarga estaba en vuelo, NO sobrescribir
    if (lastLocalMutationAt > fetchStartedAt || pendingCloudPush) {
      return;
    }
    const rows = await res.json();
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
        localStorage.setItem("posada_pusio_contest_v10", JSON.stringify(pusioContest));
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

      renderAll();
      if (needsCloudCleanup) {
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
  const used = new Set();

  // Primero respetar el color del Organizador (Dorado Brillante por defecto o su HEX elegido)
  const sorted = [...attendeesList].sort((a, b) => (isOrganizerEmail(b.email) ? 1 : 0) - (isOrganizerEmail(a.email) ? 1 : 0));

  sorted.forEach(u => {
    const cur = u.auraColor ? String(u.auraColor).toUpperCase() : "";
    const isValid = /^#[0-9A-F]{6}$/.test(cur);
    if (isValid && !used.has(cur)) {
      used.add(cur);
      return;
    }
    const nextColor = USER_AURA_PALETTE.find(c => !used.has(c.hex.toUpperCase()));
    if (nextColor) {
      u.auraColor = nextColor.hex.toUpperCase();
      used.add(u.auraColor);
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

  stripAdditionalsFromCollabs();
  sanitizeAttendeeNames();
  ensureReyvellCar();
  if (typeof removeExcludedAttendees === "function") removeExcludedAttendees();
  if (typeof ensureUniqueAuraColors === "function") ensureUniqueAuraColors();
  if (typeof ensureCuratedActivities === "function") {
    ensureCuratedActivities();
  }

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
  renderSessionHeader();
  renderMySummary();
  renderSummaryPanel();
  renderPusioMascot();
  renderDynamicSparks();
  renderInlineRecentPlan();
  renderEquityBoard();
  renderAgendaBoards();
  renderAdditionalsSection();
  if (typeof renderUnifiedBringList === "function") {
    renderUnifiedBringList();
  }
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
  if (typeof IntersectionObserver === "undefined") return;
  const targets = [
    "peopleProgressSection",
    "caravanSection",
    "activitiesSection",
    "expensesSection",
    "visualSummarySection"
  ];
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.target && entry.target.id) {
        setActiveQuickNavTarget(entry.target.id);
      }
    });
  }, {
    rootMargin: "-130px 0px -58% 0px",
    threshold: 0.05
  });

  targets.forEach(id => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}

function jumpToSection(elementId) {
  if (elementId === "peopleProgressSection" || elementId === "caravanSection") {
    setActiveMainTab("tab-people");
  } else if (elementId === "expensesSection") {
    setActiveMainTab("tab-expenses");
  } else if (elementId === "visualSummarySection") {
    setActiveMainTab("tab-summary");
  } else if (elementId === "activitiesSection" || elementId === "additionalsSection" || elementId === "plansIntroAnchor") {
    setActiveMainTab("tab-plan");
  }
  const el = document.getElementById(elementId);
  if (!el) return;
  setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 40);
}

function togglePusioChat(forceState) {
  const panel = document.getElementById("pusioFloatingChat");
  const btn = document.getElementById("btnTogglePusioChat");
  if (!panel) return;
  const isCurrentlyOpen = panel.classList.contains("is-open");
  const shouldOpen = typeof forceState === "boolean" ? forceState : !isCurrentlyOpen;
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

function focusPusioWithPrompt(prefix = "") {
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
  if (agendaBoardView !== "all") {
    setAgendaBoardView("all");
  }
  expandedPlanIds.add(collabId);
  renderAgendaBoards();
  const el = document.getElementById(`planCard_${collabId}`);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
  el.classList.remove("plan-card-flash");
  void el.offsetWidth;
  el.classList.add("plan-card-flash");
  setTimeout(() => el.classList.remove("plan-card-flash"), 1400);
}

function renderQuickNavBar() {
  const attEl = document.getElementById("qnAttendCount");
  const carsEl = document.getElementById("qnCarsCount");
  const eqEl = document.getElementById("qnEquityPct");
  const plansEl = document.getElementById("qnPlansCount");
  const expEl = document.getElementById("qnExpensesTotal");

  const fin = computePosadaFinanceAndTiers();
  const totalAtt = (attendeesList || []).length || 13;
  const confirmedAtt = (attendeesList || []).filter(u => u.attendance === "confirmed").length;
  if (attEl) attEl.textContent = `${confirmedAtt}/${totalAtt}`;

  const totalCarSeats = (carsList || []).reduce((acc, c) => acc + (Number(c.seats) || 0) + 1, 0);
  if (carsEl) carsEl.textContent = `${totalCarSeats}/${totalAtt}`;

  if (plansEl) plansEl.textContent = String((collaborations || []).length);

  const totalSpend = fin.hasRealExpenses ? fin.totalCommunityReal : fin.totalEstimatedConsumables;
  if (expEl) expEl.textContent = `$${totalSpend}`;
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
              Todos los muñequitos empiezan apagados en gris. Inicia sesión con tu correo para encender tu robot en azul (visto), confirmar si irás a Chelem y desbloquear tus propuestas.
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
      if (c.decisionStatus === "cancelled") return;
      (c.items || []).forEach(it => {
        const claimers = getItemClaimers(it);
        const itemCost = estimateTotalCostMXNFor13(it);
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
      const itemCost = estimateTotalCostMXNFor13(addItem);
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
    const myBadges = (myMember && Array.isArray(myMember.specialtyBadges)) ? myMember.specialtyBadges : [];
    const myBadgesHtml = myBadges.length > 0
      ? `<div class="subm-badges-row">${myBadges.map(b => `<span class="specialty-badge is-sp-${b.key}">${b.label}</span>`).join("")}</div>`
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
                  <span class="subm-flat-title">${r.title}</span>
                  ${r.sub ? `<span class="subm-flat-sub">${r.sub}</span>` : ""}
                </div>
                <span class="subm-flat-right ${r.costText === "Sin costo" ? "is-free" : ""}">${r.costText}</span>
              </div>
            `).join("")}
          </div>
        </div>
      `
      : `
        <div class="subm-empty">
          <span>Aún no apartas nada.</span>
          <button type="button" class="subm-inline-link" onclick="closeModal('modalUserSummary'); setActiveMainTab('tab-plan'); setPlanSubView('bring'); setBringFilter('missing');">Ver qué falta &rarr;</button>
        </div>
      `;

    const aura = (myMember && myMember.aura) || getUserAuraColor(currentUser);
    const pct = myMember ? (myMember.balancePct || 0) : 0;
    const intensity = Number((pct / 100).toFixed(2));

    return `
      <div class="subm-clean-shell">
        <div class="subm-aura-hero ${isOrg ? "is-organizer-hero" : ""}" style="--aura-color:${aura.hex}; --aura-text:${aura.textHex || aura.hex}; --aura-rgb:${aura.rgb}; --aura-intensity:${intensity};">
          <div class="subm-header">
            ${buildAuraRingAvatarHtml(currentUser, pct, aura.hex, `onclick="closeModal('modalUserSummary'); selectUserForCustomization(${currentUser.id})" title="Editar personaje"`)}
            <div class="subm-identity">
              <div class="subm-name-row">
                <h3 class="subm-name">${currentUser.name}</h3>
                <span class="subm-pct-pill" style="color:${aura.hex};">${pct}%</span>
              </div>
              <div class="subm-badges-row">
                ${myBadges.map(b => `<span class="specialty-badge is-sp-${b.key}">${b.label}</span>`).join("")}
                <span class="subm-status-tag ${myMember && myMember.isBalanced ? "is-balanced" : ""}">${eqLabel}</span>
              </div>
            </div>
          </div>
          ${buildAuraColorPickerHtml(aura.hex)}
          ${buildCustomTitlePickerHtml(currentUser, myMember, "summary")}
        </div>

        <div class="subm-facts-grid">
          <div class="subm-fact-cell">
            <span class="subm-fact-label">Transporte</span>
            <strong class="subm-fact-val">${transportSummary}</strong>
          </div>
          <div class="subm-fact-cell">
            <span class="subm-fact-label">Estimado</span>
            <strong class="subm-fact-val">${myTotalEstCost > 0 ? `~$${myTotalEstCost} MXN` : "$0 MXN"}</strong>
          </div>
        </div>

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
          <button type="button" class="subm-foot-btn is-primary" onclick="shareMySummaryWhatsApp()">WhatsApp</button>
          <button type="button" class="subm-foot-btn" onclick="closeModal('modalUserSummary'); selectUserForCustomization(${currentUser.id})">Personaje</button>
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

function renderSessionHeader() {
  const avatarWrap = document.getElementById("navUserAvatar");
  const nameEl = document.getElementById("navUserName");
  const statusEl = document.getElementById("navUserStatus");
  const authPill = document.getElementById("btnOpenAuthModal");

  if (currentUser) {
    const isOrg = isOrganizerEmail(currentUser.email);
    const aura = getUserAuraColor(currentUser);
    avatarWrap.innerHTML = renderRobotSVG(currentUser.robot);
    nameEl.textContent = currentUser.name;
    if (authPill) {
      authPill.classList.toggle("is-organizer-session", isOrg);
      authPill.style.setProperty("--aura-color", aura.hex);
      authPill.style.setProperty("--aura-text", aura.textHex || aura.hex);
      authPill.style.setProperty("--aura-rgb", aura.rgb);
    }
    if (statusEl) {
      if (isOrg) {
        statusEl.innerHTML = `<span class="org-epic-title" style="color:${aura.textHex || aura.hex};">Organizador</span><span class="org-status-sep" aria-hidden="true">&middot;</span><span class="org-summary-link">Mi resumen</span>`;
      } else {
        statusEl.textContent = "Ver mi resumen";
      }
      statusEl.style.display = isOrg ? "inline-flex" : "block";
    }

    // Anillo del avatar sincronizado 100% con el color de aura elegido por el usuario
    avatarWrap.style.setProperty("--story-c1", aura.hex);
    avatarWrap.style.setProperty("--story-c2", aura.hex);
    avatarWrap.classList.add("has-story-ring");
    avatarWrap.classList.add("is-unseen-story");
    avatarWrap.classList.remove("is-seen-story");
  } else {
    avatarWrap.innerHTML = renderRobotSVG(createBotConfig(198, 0, 0, 0, 0, 0));
    avatarWrap.classList.remove("has-story-ring", "is-unseen-story", "is-seen-story");
    if (authPill) authPill.classList.remove("is-organizer-session");
    nameEl.textContent = "Iniciar sesión";
    if (statusEl) {
      statusEl.textContent = "";
      statusEl.style.display = "none";
    }
  }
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
    document.getElementById("authErrorMsg").style.display = "none";
    document.getElementById("authInputEmail").value = person.email;
    document.getElementById("authInputName").value = person.name;
    document.getElementById("authInputPin").value = "";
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
  renderSummaryPanel();
}

function renderSummaryPanel() {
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

  // 1. Gente & Progreso Unificado (Zona de Equilibrio + Distintivos por Naturaleza del Aporte)
  const fin = computePosadaFinanceAndTiers();
  const tierColorMap = {
    balanced: "#059669",
    progress: "#0284C7",
    confirmed_open: "#52525B",
    pending: "#A1A1AA",
    declined: "#A1A1AA"
  };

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
      <button type="button" class="eq-kpi-chip is-action ${missingSlots > 0 ? "is-alert" : "is-done"}" onclick="setActiveMainTab('tab-plan'); setPlanSubView('bring'); setBringFilter('missing');">
        <span>${missingSlots > 0 ? "Sin responsable" : "Todo cubierto"}</span>
        <strong>${missingSlots > 0 ? `${missingSlots} &rarr;` : "100%"}</strong>
      </button>
    `;
  }

  const avatarsGrid = document.getElementById("summaryAvatarsGrid");
  if (avatarsGrid) {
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
      return (a.name || "").localeCompare(b.name || "");
    });

    if (filteredAttendees.length === 0) {
      avatarsGrid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:18px 10px; font-size:0.78rem; color:var(--ink-secondary); border:1px dashed var(--border-hover); border-radius:12px;">Nadie en este filtro todavía. <button type="button" class="btn btn-secondary btn-sm" style="margin-left:6px; padding:3px 10px; font-size:0.72rem;" onclick="setAttendeeFilter('all')">Ver todos</button></div>`;
    }

    const fairTarget = Math.max(1, fin.fairItemsTarget || 1);

    filteredAttendees.forEach(person => {
      const em = (person.email || "").toLowerCase();
      const m = memberByEmail[em] || {
        tierKey: "pending",
        tierLabel: "Por confirmar",
        itemsCount: 0,
        balancePct: 0,
        effectiveUnits: 0,
        specialtyBadges: [],
        isDriver: false,
        isOrganizer: false,
        isBalanced: false
      };
      const isMe = currentUser && currentUser.email.toLowerCase() === em;
      const isOrg = Boolean(m.isOrganizer);
      const isBalanced = Boolean(m.isBalanced);
      const aura = m.aura || getUserAuraColor(person);
      const barPct = m.tierKey === "declined" ? 0 : Math.min(100, m.balancePct || 0);
      const intensity = m.tierKey === "declined" ? 0 : Number((barPct / 100).toFixed(2));
      const tierColor = barPct > 0 ? aura.hex : (tierColorMap[m.tierKey] || "#A1A1AA");
      const barBg = `linear-gradient(90deg, rgba(${aura.rgb}, 0.55) 0%, ${aura.hex} 100%)`;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `epic-member-card has-dynamic-aura is-${m.tierKey} ${isOrg ? "is-organizer" : ""} ${isMe ? "is-me" : ""}`;
      btn.style.setProperty("--aura-color", aura.hex);
      btn.style.setProperty("--aura-text", aura.textHex || aura.hex);
      btn.style.setProperty("--aura-rgb", aura.rgb);
      btn.style.setProperty("--aura-intensity", String(intensity));
      btn.title = `${person.name} • ${m.tierLabel} (${barPct}%). Clic para ver perfil o elegir tu color.`;
      btn.onclick = () => openMemberSummaryModal(person.email || person.id);

      const svgIcon = renderRobotSVG(person.robot, null, null, true);
      const badges = Array.isArray(m.specialtyBadges) ? m.specialtyBadges : [];
      const specialtyHtml = badges.length > 0
        ? `<div class="epic-role-badges-row">${badges.map(b => `<span class="specialty-badge is-sp-${b.key}">${b.label}</span>`).join("")}</div>`
        : "";

      const progressText = m.tierKey === "declined"
        ? "—"
        : (isBalanced
            ? (m.itemsCount > fairTarget ? "Parte cubierta" : "Equilibrio ✓")
            : `${m.effectiveUnits}/${fairTarget} meta`);

      // El estado solo se lee en texto neutro limpio, sin alterar el color del halo ni la tarjeta
      const tierTagHtml = `<span class="epic-card-tier-tag is-neutral-status">${m.tierLabel}</span>`;

      btn.innerHTML = `
        <div class="epic-card-top">
          <div class="epic-avatar-wrap">${svgIcon}</div>
          <div class="epic-card-id">
            <span class="epic-card-name">${person.name}${isMe ? " (Tú)" : ""}</span>
            ${tierTagHtml}
          </div>
        </div>
        ${specialtyHtml}
        <div class="epic-card-metrics">
          <span>${m.itemsCount} aporte${m.itemsCount === 1 ? "" : "s"}</span>
          <strong>${progressText}</strong>
        </div>
        <div class="epic-card-bar">
          <div class="epic-card-bar-fill" style="width:${barPct}%; background:${barBg};"></div>
        </div>
      `;
      avatarsGrid.appendChild(btn);
    });
  }

  // 2. Lado central: 5 siluetas de vehículos y medidor de capacidad para 13 participantes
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

  if (capacityStats) {
    capacityStats.textContent = `${totalCarTaken} / 13 asientos`;
  }
  if (capacityFill) {
    const pct = Math.min(100, Math.round((totalCarTaken / 13) * 100));
    capacityFill.style.width = `${pct}%`;
  }

  const carsGrid = document.getElementById("summaryCarsGrid");
  if (carsGrid) {
    carsGrid.innerHTML = "";
    const maxCars = 4;
    for (let i = 0; i < maxCars; i++) {
      const car = carsList[i] || null;
      const isMine = car && currentUser && car.driverEmail.toLowerCase() === currentUser.email.toLowerCase();

      if (car) {
        const totalSeats = Number(car.seats) || 3;
        const passengers = Array.isArray(car.passengers) ? car.passengers : [];
        const takenPassengerSeats = passengers.length;
        const freePassengerSeats = Math.max(0, totalSeats - takenPassengerSeats);

        const totalCapacity = totalSeats + 1; // contando al conductor
        const totalPeople = takenPassengerSeats + 1;
        const fillPercent = Math.round((totalPeople / totalCapacity) * 100);

        let vibeTier = "vibe-tier-low";
        let vibeLabel = "Solo piloto";

        if (freePassengerSeats === 0) {
          vibeTier = "vibe-tier-max";
          vibeLabel = "Auto completo • Fiesta";
        } else if (takenPassengerSeats >= 2 || (takenPassengerSeats / totalSeats) >= 0.5) {
          vibeTier = "vibe-tier-high";
          vibeLabel = `${freePassengerSeats} libre${freePassengerSeats > 1 ? 's' : ''} • Casi lleno`;
        } else if (takenPassengerSeats >= 1) {
          vibeTier = "vibe-tier-mid";
          vibeLabel = `${freePassengerSeats} libre${freePassengerSeats > 1 ? 's' : ''} • Buena vibra`;
        } else {
          vibeTier = "vibe-tier-low";
          vibeLabel = `${freePassengerSeats} lugares libres`;
        }

        const slot = document.createElement("div");
        slot.className = `car-slot filled ${vibeTier} ${isMine ? 'is-mine' : ''}`;

        // Generar puntitos de visualización:
        // 1er punto: Conductor (siempre lleno con ámbar/dorado)
        // Siguientes puntos: Pasajeros (lleno o vacío)
        let dotsHtml = `<span class="seat-dot driver-dot" title="Conductor: ${car.driver}"></span>`;
        for (let s = 0; s < totalSeats; s++) {
          if (s < takenPassengerSeats) {
            const pName = passengers[s] ? passengers[s].name : "Pasajero";
            dotsHtml += `<span class="seat-dot dot-taken" title="Ocupado por ${pName}"></span>`;
          } else {
            dotsHtml += `<span class="seat-dot dot-free" title="Asiento libre para pasajero"></span>`;
          }
        }

        slot.title = `Auto de ${car.driver}: ${vibeLabel} (${totalPeople}/${totalCapacity} a bordo). Clic para ver detalles.`;
        slot.onclick = (e) => {
          // Si hace clic en el botón de quitar, no abrir modal
          if (e.target.closest(".car-retire-quick-btn")) return;
          openCarDetailModal(car.id);
        };

        slot.innerHTML = `
          ${isMine ? `<button type="button" class="car-retire-quick-btn" title="Quitar mi auto" onclick="retireCar(${car.id})">&times;</button>` : ''}
          <div class="car-card-top-row">
            <svg class="car-silhouette-svg" viewBox="0 0 44 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 17h36v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5z"/>
              <path d="M8 17l4-9h20l4 9"/>
              <circle cx="12" cy="22" r="2.5" fill="currentColor"/>
              <circle cx="32" cy="22" r="2.5" fill="currentColor"/>
            </svg>
            <span class="car-zone-tag">${car.zone || 'Mérida'}</span>
          </div>
          <span class="car-slot-title">${car.driver}</span>
          <div class="car-vibe-bar">
            <div class="car-vibe-fill" style="width:${fillPercent}%;"></div>
          </div>
          <div class="car-seats-dots">
            ${dotsHtml}
          </div>
          <span class="car-slot-desc">${car.model}</span>
          <span class="car-status-pill">${vibeLabel}</span>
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

function initQuickSwatches() {
  const row = document.getElementById("quickSwatchesRow");
  if (!row) return;
  row.innerHTML = "";

  QUICK_HSL_SWATCHES.forEach(sw => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mini-swatch";
    btn.style.backgroundColor = hslStr(sw);
    btn.onclick = () => {
      if (editingTarget !== "pusio" && !requireAuth()) return;
      const r = getEditingRobot();
      r[activePart][activeColorChannel] = { h: sw.h, s: sw.s, l: sw.l };
      if (activePart === "texture") {
        r.face.sec = { h: sw.h, s: sw.s, l: sw.l };
      }
      studioIsDirty = true;
      renderRobotStudio();
    };
    row.appendChild(btn);
  });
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

  const meta = PART_LABELS[activePart];
  document.getElementById("activePartTitle").textContent = meta.title;
  document.getElementById("lblChannelPri").textContent = meta.pri;
  document.getElementById("lblChannelSec").textContent = meta.sec;

  // Puntos de color en el selector de canal Primario / Secundario
  document.getElementById("dotChannelPri").style.backgroundColor = hslStr(r[activePart].pri);
  document.getElementById("dotChannelSec").style.backgroundColor = hslStr(r[activePart].sec);

  document.getElementById("btnChannelPri").classList.toggle("active", activeColorChannel === "pri");
  document.getElementById("btnChannelSec").classList.toggle("active", activeColorChannel === "sec");

  // Cuadrícula de diseños Bottts de la pieza activa
  const shapesGrid = document.getElementById("shapesGrid");
  shapesGrid.innerHTML = "";
  const keys = CATALOG_KEYS[activePart] || [];

  keys.forEach(shapeKey => {
    const isSel = r[activePart].shape === shapeKey;
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = `shape-tile ${isSel ? 'selected' : ''}`;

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
    };
    shapesGrid.appendChild(tile);
  });

  // Sincronizar el Círculo de Hue y los Sliders con el canal activo (Primario o Secundario)
  const activeHsl = r[activePart][activeColorChannel];
  syncWheelAndSliders(activeHsl);
}

function syncWheelAndSliders(hslObj) {
  const centerSwatch = document.getElementById("activeColorCenterSwatch");
  const thumb = document.getElementById("hueThumb");
  const sSat = document.getElementById("sliderSat");
  const sLight = document.getElementById("sliderLight");

  if (centerSwatch) centerSwatch.style.backgroundColor = hslStr(hslObj);

  // Posicionar el indicador circular (#hueThumb) sobre el anillo de 136px (radio medio = 52px)
  if (thumb) {
    const rad = ((hslObj.h - 90) * Math.PI) / 180;
    const radius = 52;
    const x = 68 + radius * Math.cos(rad);
    const y = 68 + radius * Math.sin(rad);
    thumb.style.left = `${x}px`;
    thumb.style.top = `${y}px`;
    thumb.style.backgroundColor = `hsl(${hslObj.h}, 90%, 55%)`;
  }

  document.getElementById("valSat").textContent = `${Math.round(hslObj.s)}%`;
  document.getElementById("valLight").textContent = `${Math.round(hslObj.l)}%`;

  if (sSat) {
    sSat.value = hslObj.s;
    sSat.style.background = `linear-gradient(90deg, hsl(${hslObj.h}, 0%, ${hslObj.l}%), hsl(${hslObj.h}, 100%, ${hslObj.l}%))`;
  }
  if (sLight) {
    sLight.value = hslObj.l;
    sLight.style.background = `linear-gradient(90deg, hsl(${hslObj.h}, ${hslObj.s}%, 12%), hsl(${hslObj.h}, ${hslObj.s}%, 50%), hsl(${hslObj.h}, ${hslObj.s}%, 92%))`;
  }
}

function setupModernHueWheel() {
  const wheel = document.getElementById("interactiveHueWheel");
  if (!wheel) return;

  let dragging = false;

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
      <button type="button" class="spark-chip" onclick="togglePusioChat(false); setResponsibilityFilter('unclaimed'); jumpToSection('activitiesSection');">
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
  const badges = (m && Array.isArray(m.specialtyBadges)) ? m.specialtyBadges : [];
  const badgesHtml = badges.length > 0
    ? `<div class="subm-badges-row">${badges.map(b => `<span class="specialty-badge is-sp-${b.key}">${b.label}</span>`).join("")}</div>`
    : "";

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
                  <span class="subm-flat-title">${it.name}</span>
                  ${subBits ? `<span class="subm-flat-sub">${subBits}</span>` : ""}
                </div>
                <span class="subm-flat-right ${costTxt === "Sin costo" ? "is-free" : ""}">${costTxt}</span>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `
    : `<div class="subm-empty"><span>${user.name} aún no aparta insumos.</span></div>`;

  const aura = (m && m.aura) || getUserAuraColor(user);
  const pct = m ? (m.balancePct || 0) : 0;
  const intensity = Number((pct / 100).toFixed(2));

  body.innerHTML = `
    <div class="subm-clean-shell">
      <div class="subm-aura-hero ${isOrg ? "is-organizer-hero" : ""}" style="--aura-color:${aura.hex}; --aura-text:${aura.textHex || aura.hex}; --aura-rgb:${aura.rgb}; --aura-intensity:${intensity};">
        <div class="subm-header is-with-nav">
          ${buildAuraRingAvatarHtml(user, pct, aura.hex)}
          <div class="subm-identity">
            <div class="subm-name-row">
              <h3 class="subm-name">${user.name}${isMe ? " (Tú)" : ""}</h3>
              <span class="subm-pct-pill" style="color:${aura.hex};">${pct}%</span>
            </div>
            <div class="subm-badges-row">
              ${badges.map(b => `<span class="specialty-badge is-sp-${b.key}">${b.label}</span>`).join("")}
              <span class="subm-status-tag ${m && m.isBalanced ? "is-balanced" : ""}">${m ? m.tierLabel : "Por confirmar"}</span>
            </div>
          </div>
          <div class="spotlight-controls">
            <button type="button" class="spotlight-nav-btn" onclick="stepMemberSummaryModal(-1)" title="Anterior" aria-label="Anterior">&lsaquo;</button>
            <button type="button" class="spotlight-nav-btn" onclick="stepMemberSummaryModal(1)" title="Siguiente" aria-label="Siguiente">&rsaquo;</button>
            <button type="button" class="spotlight-close-btn" onclick="closeModal('modalMemberQuickSummary')" title="Cerrar" aria-label="Cerrar">&times;</button>
          </div>
        </div>
        ${isMe ? buildAuraColorPickerHtml(aura.hex) : ""}
        ${isMe ? buildCustomTitlePickerHtml(user, m, "profile") : ""}
      </div>

      <div class="subm-facts-grid">
        <div class="subm-fact-cell">
          <span class="subm-fact-label">Transporte</span>
          <strong class="subm-fact-val">${detail.transport}</strong>
        </div>
        <div class="subm-fact-cell">
          <span class="subm-fact-label">Estimado</span>
          <strong class="subm-fact-val">${detail.myTotalCost > 0 ? `~$${detail.myTotalCost} MXN` : "$0 MXN"}</strong>
        </div>
      </div>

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
    if (c.decisionStatus === "cancelled") return;
    const isFood = (c.category || "").toLowerCase().includes("comida") || (c.category || "").toLowerCase().includes("bebida");
    const kind = isFood ? "food" : "activity";
    (c.items || []).forEach(it => {
      const claimers = getItemClaimers(it);
      const itemCost = estimateTotalCostMXNFor13(it);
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
    const itemCost = estimateTotalCostMXNFor13(addItem);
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
                      ? `<span class="spotlight-mini-bot" title="Compartido con ${c.name}">${renderRobotSVG(c.robot, null, null, true)}</span>`
                      : `<span class="spotlight-mini-initial" title="Compartido con ${c.name}">${(c.name || "?").slice(0, 1).toUpperCase()}</span>`
                  ).join("")}
                </div>
                <span class="spotlight-shared-text">Con ${it.companions.map(c => c.name).join(", ")}</span>
              </div>`
            : `<span class="spotlight-solo-tag">Aporte individual</span>`;

          return `
            <div class="spotlight-item-card is-${it.kind}">
              <div class="spotlight-item-icon">${getItemVisualIconSvg(it.name, it.kind)}</div>
              <div class="spotlight-item-body">
                <div class="spotlight-item-top">
                  <span class="spotlight-item-cat">${it.kindLabel}</span>
                  <span class="spotlight-item-cost">~$${it.myShareCost} MXN</span>
                </div>
                <strong class="spotlight-item-name">${it.name}</strong>
                <span class="spotlight-item-context">${it.context}${it.qtyHint ? ` &bull; ${it.qtyHint}` : ""}</span>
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
          <strong>${user.name} aún no aparta ningún insumo</strong>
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
            <h3 class="spotlight-name">${user.name}${isMe ? " (Tú)" : ""}</h3>
            <span class="attendance-badge ${attInfo.cls}">${attInfo.label}</span>
            <span class="spotlight-tier-pill ${tierClass}">${badgeText}</span>
            ${detail.isVIP ? '<span class="avatar-vip-badge" style="position:static; display:inline-block;">VIP</span>' : ""}
          </div>
          <div class="spotlight-sub-pills">
            <span class="spotlight-meta-chip">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M5 17h14v-5l-2-5H7l-2 5v5z"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/></svg>
              ${detail.transport}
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
        ${isMe ? `<button type="button" class="btn btn-secondary btn-sm" onclick="openModal('modalUserSummary')">Mi resumen / WhatsApp</button>` : ""}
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
      <button type="button" class="eq-kpi-chip is-action ${missingSlots > 0 ? "is-alert" : "is-done"}" onclick="setAdditionalsFilter('missing'); jumpToSection('additionalsSection')">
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
  renderAgendaBoards();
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
    if (typeof setPlanSubView === "function") setPlanSubView("bring");
    if (typeof setBringFilter === "function") setBringFilter(mode === "mine" ? "mine" : "missing");
    return;
  }
  setAgendaBoardView("all");
}

function renderAgendaBoards() {
  if (typeof renderChronologicalBoard === "function" && renderChronologicalBoard()) {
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

  if (existingIdx !== -1) {
    claimers.splice(existingIdx, 1);
    syncItemClaimFields(item, claimers);
    showToast(`Liberaste: ${item.name}`);
  } else if (claimers.length < targetQty) {
    claimers.push({ name: currentUser.name, email: currentUser.email });
    syncItemClaimFields(item, claimers);
    showToast(`${currentUser.name} lleva: ${item.name}`);
  } else {
    const allMet = additionalsList.every(a => getItemClaimers(a).length >= Math.max(1, Number(a.targetQty) || 1));
    if (!allMet) {
      showToast("Primero cubre los adicionales faltantes antes de sumarte a uno ya completo.");
      return;
    }
    claimers.push({ name: currentUser.name, email: currentUser.email });
    syncItemClaimFields(item, claimers);
    showToast(`${currentUser.name} se sumó a: ${item.name}`);
  }

  saveState();
  renderAll();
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
  if (!currentUser || !collab) return false;
  if (isAdminUser()) return true;
  const isAuthor = (
    (collab.authorEmail && collab.authorEmail.toLowerCase() === (currentUser.email || "").toLowerCase()) ||
    (collab.author && collab.author.toLowerCase() === (currentUser.name || "").toLowerCase())
  );
  return Boolean(isAuthor);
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
  const collab = collaborations.find(c => c.id === collabId);
  if (!collab) return;
  if (!canManagePlan(collab)) {
    showToast("Solo el creador o Tito (Admin) pueden eliminar este elemento.");
    return;
  }

  const itemIndex = collab.items.findIndex(i => String(i.id) === String(itemId));
  if (itemIndex === -1) return;

  const itemName = collab.items[itemIndex].name;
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
      ` : "";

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
              : `<button type="button" class="vote-delete-plan-btn ${hasVotedDelete ? 'voted' : ''}" onclick="voteDeleteCollab('${collab.id}')" title="Si se alcanza mayoría (${majorityNeeded} votos), esta actividad se elimina automáticamente">
                   ${deleteVotes.length > 0 ? `Eliminar (${deleteVotes.length}/${majorityNeeded})` : 'Solicitar eliminar'}
                 </button>`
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

  if (existingIdx !== -1) {
    claimers.splice(existingIdx, 1);
    syncItemClaimFields(item, claimers);
    showToast(`Liberaste: ${item.name}`);
  } else if (claimers.length === 0) {
    claimers.push({ name: currentUser.name, email: currentUser.email });
    syncItemClaimFields(item, claimers);
    showToast(`${currentUser.name} se encarga de: ${item.name}`);
  } else {
    const allCovered = collab.items.every(i => getItemClaimers(i).length > 0);
    if (!allCovered) {
      showToast("Primero cubre los insumos disponibles de esta actividad antes de sumarte a uno ya tomado.");
      return;
    }
    claimers.push({ name: currentUser.name, email: currentUser.email });
    syncItemClaimFields(item, claimers);
    showToast(`${currentUser.name} se sumó a: ${item.name}`);
  }

  saveState();
  renderAll();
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
    claimedByEmail: null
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

  if (!isAdminUser() && !canManagePlan(targetPlan)) {
    showToast("Solo quien propuso esta idea o Tito (Admin) puede eliminarla directamente.");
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
  const car = carsList.find(c => c.id === carId);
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
        ${isMine ? `<button type="button" class="subm-foot-btn is-danger" onclick="retireCar(${car.id})">Quitar auto</button>` : ""}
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
      c.passengers = c.passengers.filter(p => p.email && p.email.toLowerCase() !== currentUser.email.toLowerCase());
    }
  });

  car.passengers.push({
    name: currentUser.name,
    email: currentUser.email
  });

  currentUser.travelMode = "passenger";
  saveState();
  renderAll();
  openCarDetailModal(car.id);
  showToast(`Te sumaste al auto de ${car.driver}`);
}

function leaveCar(carId) {
  if (!currentUser) return;
  const car = carsList.find(c => c.id === carId);
  if (car && Array.isArray(car.passengers)) {
    car.passengers = car.passengers.filter(p => p.email && p.email.toLowerCase() !== currentUser.email.toLowerCase());
  }
  currentUser.travelMode = null;
  saveState();
  renderAll();
  openCarDetailModal(carId);
  showToast("Te has bajado del auto");
}

function retireCar(id) {
  if (!requireAuth()) return;
  const car = carsList.find(c => c.id === id);
  if (!car) return;

  const isMine = currentUser && (
    (car.driverEmail && car.driverEmail.toLowerCase() === currentUser.email.toLowerCase()) ||
    (car.driver && car.driver.toLowerCase() === currentUser.name.toLowerCase())
  );
  if (!isMine) {
    showToast("Solo quien registró este auto puede retirarlo.");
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

  document.getElementById("btnOpenAuthModal").onclick = () => {
    if (currentUser) {
      renderMySummary();
      localStorage.setItem("posada_summary_seen_v1", "1");
      renderSessionHeader();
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
    btn.onclick = () => {
      document.querySelectorAll("#anatomyTabs .anatomy-pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activePart = btn.dataset.part;
      renderRobotStudio();
    };
  });

  document.getElementById("studioNameInput").addEventListener("input", (e) => {
    if (!currentUser) return;
    const v = e.target.value.trim();
    if (v) {
      currentUser.name = v;
      studioIsDirty = true;
    }
  });

  // Mezclar al azar con diseños Bottts reales
  document.getElementById("btnRandomRobot").onclick = () => {
    if (editingTarget !== "pusio" && !requireAuth()) return;
    const hue = Math.floor(Math.random() * 360);
    const newCfg = createBotConfig(
      hue,
      Math.floor(Math.random() * 6),
      Math.floor(Math.random() * 14),
      Math.floor(Math.random() * 9),
      Math.floor(Math.random() * 9),
      Math.floor(Math.random() * 7),
      Math.floor(Math.random() * 4)
    );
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
  const tabs = document.querySelectorAll(".mobile-tab-btn");
  if (!tabs.length) return;

  function switchMobileTab(tabKey) {
    activeMobileTab = tabKey;

    // Actualizar clase en el body para control de visibilidad CSS
    document.body.classList.toggle("mobile-tab-is-pusio", tabKey === "tab-pusio");

    // Actualizar botones de pestaña
    tabs.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.mobileTab === tabKey);
    });

    // Actualizar paneles correspondientes
    document.querySelectorAll("[data-mobile-pane]").forEach(pane => {
      const match = pane.getAttribute("data-mobile-pane") === tabKey;
      pane.classList.toggle("mobile-active", match);
    });

    // Si se selecciona la pestaña Planes, asegurar scroll hacia la sección de planes
    if (tabKey === "tab-agenda") {
      const agendaEl = document.getElementById("mainAgendaSection");
      if (agendaEl) agendaEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  tabs.forEach(btn => {
    btn.onclick = () => {
      switchMobileTab(btn.dataset.mobileTab);
    };
  });

  // Activar pestaña inicial si estamos en resolución móvil
  switchMobileTab("tab-pusio");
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
  renderContestRewards();
  renderContestSubmissions();
  openModal("modalPusioContest");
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

    const chip = document.createElement("div");
    chip.className = `contest-reward-chip ${hasVoted ? 'is-voted' : ''}`;
    chip.innerHTML = `
      <span class="reward-chip-dot"></span>
      <span class="reward-chip-text">${idea.text}</span>
      <div class="reward-chip-actions">
        <button type="button" class="reward-vote-btn ${hasVoted ? 'active' : ''}" onclick="voteRewardIdea('${idea.id}')" title="Votar por este premio">
          &#128077; ${votes.length}
        </button>
        ${canDelete ? `<button type="button" class="reward-del-btn" onclick="deleteRewardIdea('${idea.id}')" title="Eliminar premio">&times;</button>` : ''}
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
  const myEmail = (currentUser.email || "").toLowerCase();
  const isOwner = target.authorEmail && target.authorEmail.toLowerCase() === myEmail;
  if (!isAdminUser() && !isOwner) {
    showToast("Solo quien sugirió este premio o Tito (Admin) puede eliminarlo.");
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

function votePusioDesign(submissionId) {
  if (!requireAuth()) return;

  const userEmail = currentUser.email.toLowerCase();
  const previousVoteSubId = pusioContest.votes[userEmail];

  if (previousVoteSubId === submissionId) {
    showToast("Ya votaste por esta propuesta.");
    return;
  }

  // Quitar voto de la propuesta anterior si existía
  if (previousVoteSubId) {
    const prevSub = pusioContest.submissions.find(s => s.id === previousVoteSubId);
    if (prevSub && prevSub.votesCount > 0) {
      prevSub.votesCount--;
    }
  }

  // Sumar voto a la nueva propuesta
  const targetSub = pusioContest.submissions.find(s => s.id === submissionId);
  if (targetSub) {
    targetSub.votesCount = (targetSub.votesCount || 0) + 1;
    pusioContest.votes[userEmail] = submissionId;
  }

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
  const isOwner = (target.authorEmail || "").toLowerCase() === (currentUser.email || "").toLowerCase();
  const isAdmin = (currentUser.email || "").toLowerCase() === "titorvc08@gmail.com" || (currentUser.name || "").toLowerCase() === "tito";
  if (!isOwner && !isAdmin) {
    showToast("Solo el autor o Tito (Admin) pueden eliminar este diseño.");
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
  const grid = document.getElementById("contestSubmissionsGrid");
  const countBadge = document.getElementById("contestSubmissionsCount");
  if (!grid) return;

  const list = pusioContest.submissions || [];
  if (countBadge) {
    countBadge.textContent = `${list.length} propuesta${list.length === 1 ? '' : 's'}`;
  }

  grid.innerHTML = "";

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="contest-empty-box">
        <p>Aún no hay propuestas registradas. Personaliza tu versión de Pus.io y sé el primero en postularla.</p>
      </div>
    `;
    return;
  }

  // Ordenar por votos descendente
  const sorted = [...list].sort((a, b) => (b.votesCount || 0) - (a.votesCount || 0));
  const userVoteId = currentUser ? pusioContest.votes[(currentUser.email || "").toLowerCase()] : null;

  sorted.forEach((sub, rank) => {
    const isVotedByMe = userVoteId === sub.id;
    const isLeader = rank === 0 && sub.votesCount > 0;
    const isMySubmission = currentUser && currentUser.email.toLowerCase() === sub.authorEmail.toLowerCase();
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
        <span class="contest-card-author">Por ${sub.authorName}${isMySubmission ? ' (Tú)' : ''}</span>
        <span class="contest-votes-count">${sub.votesCount || 0} voto${(sub.votesCount || 0) === 1 ? '' : 's'}</span>
      </div>
      <button type="button" class="btn btn-sm ${isVotedByMe ? 'btn-pusio' : 'btn-secondary'}" onclick="votePusioDesign(${sub.id})">
        ${isVotedByMe ? 'Votado' : 'Votar'}
      </button>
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
  const emailLow = (currentUser.email || "").toLowerCase();

  // Quitar voto en contra si existía (1 voto por persona)
  const downIdx = collab.downvotes.findIndex(v => String(v).toLowerCase() === emailLow);
  if (downIdx >= 0) collab.downvotes.splice(downIdx, 1);

  const idx = collab.votes.findIndex(v => String(v).toLowerCase() === emailLow);
  if (idx >= 0) {
    collab.votes.splice(idx, 1);
    showToast(`Quitaste tu voto a favor de "${collab.title}"`);
  } else {
    collab.votes.push(currentUser.email);
    const { approve } = getDecisionVoteThresholds();
    if (collab.decisionStatus !== "confirmed" && collab.votes.length >= approve) {
      collab.decisionStatus = "confirmed";
      showToast(`¡Aprobada por mayoría (${collab.votes.length} votos)! Pasó al itinerario.`);
    } else {
      showToast(`Voto a favor (${collab.votes.length}/${approve}) en "${collab.title}"`);
    }
  }
  saveState();
  renderAll();
}

function toggleDownvoteCollab(collabId) {
  if (!requireAuth()) return;
  const collab = (collaborations || []).find(c => String(c.id) === String(collabId));
  if (!collab) return;
  if (!Array.isArray(collab.votes)) collab.votes = [];
  if (!Array.isArray(collab.downvotes)) collab.downvotes = [];
  const emailLow = (currentUser.email || "").toLowerCase();

  // Quitar voto a favor si existía
  const upIdx = collab.votes.findIndex(v => String(v).toLowerCase() === emailLow);
  if (upIdx >= 0) collab.votes.splice(upIdx, 1);

  const idx = collab.downvotes.findIndex(v => String(v).toLowerCase() === emailLow);
  if (idx >= 0) {
    collab.downvotes.splice(idx, 1);
    showToast(`Quitaste tu voto en contra de "${collab.title}"`);
  } else {
    collab.downvotes.push(currentUser.email);
    const { reject } = getDecisionVoteThresholds();
    if (collab.decisionStatus !== "cancelled" && collab.downvotes.length >= reject) {
      collab.decisionStatus = "cancelled";
      showToast(`Descartada por mayoría (${collab.downvotes.length} votos en contra).`);
    } else {
      showToast(`Voto en contra (${collab.downvotes.length}/${reject}) en "${collab.title}"`);
    }
  }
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
  const notesEl = document.getElementById("expenseNotesInput");

  const title = titleEl ? titleEl.value.trim() : "";
  const amount = amountEl ? Number(amountEl.value) : 0;
  const type = (typeEl && typeEl.value === "personal") ? "personal" : "community";
  const notes = notesEl ? notesEl.value.trim() : "";

  if (!title || !Number.isFinite(amount) || amount <= 0) {
    showToast("Ingresa un concepto y un monto válido mayor a $0.");
    return;
  }

  if (!Array.isArray(expensesList)) expensesList = [];
  expensesList.unshift({
    id: `exp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    title,
    amount: Math.round(amount),
    type,
    paidByEmail: currentUser.email,
    paidByName: currentUser.name,
    notes,
    createdAt: Date.now()
  });

  if (titleEl) titleEl.value = "";
  if (amountEl) amountEl.value = "";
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
  const isOwner = (exp.paidByEmail || "").toLowerCase() === (currentUser.email || "").toLowerCase();
  if (!isOwner && !isAdminUser()) {
    showToast("Solo quien registró el gasto puede eliminarlo.");
    return;
  }
  expensesList.splice(idx, 1);
  saveState();
  renderAll();
  showToast("Gasto eliminado");
}

const USER_AURA_PALETTE = [
  { hex: "#D4A017", rgb: "212, 160, 23",  name: "Dorado Brillante" },
  { hex: "#0EA5E9", rgb: "14, 165, 233",  name: "Celeste" },
  { hex: "#10B981", rgb: "16, 185, 129",  name: "Esmeralda" },
  { hex: "#F59E0B", rgb: "245, 158, 11",  name: "Ámbar" },
  { hex: "#6366F1", rgb: "99, 102, 241",  name: "Índigo" },
  { hex: "#F43F5E", rgb: "244, 63, 94",   name: "Coral" },
  { hex: "#8B5CF6", rgb: "139, 92, 246",  name: "Violeta" },
  { hex: "#06B6D4", rgb: "6, 182, 212",   name: "Cian" },
  { hex: "#EA580C", rgb: "234, 88, 12",   name: "Terracota" },
  { hex: "#16A34A", rgb: "22, 163, 74",   name: "Salvia" },
  { hex: "#D946EF", rgb: "217, 70, 239",  name: "Orquídea" },
  { hex: "#2563EB", rgb: "37, 99, 235",   name: "Zafiro" },
  { hex: "#E11D48", rgb: "225, 29, 72",   name: "Carmín" },
  { hex: "#0D9488", rgb: "13, 148, 136",  name: "Jade" }
];

function parseHexColorToAura(rawHex, fallbackName = "Personalizado") {
  const m = String(rawHex || "").trim().match(/^#?([0-9a-fA-F]{6})$/);
  if (!m) return null;
  const hex = `#${m[1].toUpperCase()}`;
  const r = parseInt(m[1].slice(0, 2), 16);
  const g = parseInt(m[1].slice(2, 4), 16);
  const b = parseInt(m[1].slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  // Si el usuario elige blanco brillante / tono muy claro, mantener texto legible en platino oscuro
  const textHex = luminance > 0.78 ? "#52525B" : hex;
  const preset = USER_AURA_PALETTE.find(c => c.hex.toUpperCase() === hex);
  return { hex, rgb: `${r}, ${g}, ${b}`, textHex, name: preset ? preset.name : fallbackName };
}

function getUserAuraColor(user) {
  if (!user) return parseHexColorToAura(USER_AURA_PALETTE[0].hex);
  if (user.auraColor) {
    const parsed = parseHexColorToAura(user.auraColor);
    if (parsed) return parsed;
  }
  if (isOrganizerEmail(user.email)) return parseHexColorToAura(USER_AURA_PALETTE[0].hex);
  const nonOrgUsers = (attendeesList || []).filter(u => !isOrganizerEmail(u.email));
  const idx = nonOrgUsers.findIndex(u =>
    (u.email && user.email && u.email.toLowerCase() === user.email.toLowerCase()) ||
    String(u.id) === String(user.id)
  );
  const nonOrgIdx = idx >= 0 ? (idx % (USER_AURA_PALETTE.length - 1)) + 1 : 1;
  const base = USER_AURA_PALETTE[nonOrgIdx] || USER_AURA_PALETTE[1];
  return parseHexColorToAura(base.hex, base.name);
}

function setUserAuraColor(hex) {
  if (!requireAuth()) return;
  const parsed = parseHexColorToAura(hex);
  if (!parsed) return;
  currentUser.auraColor = parsed.hex;
  const target = (attendeesList || []).find(u => (u.email || "").toLowerCase() === currentUser.email.toLowerCase());
  if (target) target.auraColor = parsed.hex;
  saveState();
  renderAll();
  if (modalMemberSummaryEmail && modalMemberSummaryEmail === currentUser.email.toLowerCase()) {
    renderMemberQuickModal();
  }
  showToast(`Color de aura: ${parsed.name === "Personalizado" ? parsed.hex : parsed.name}`);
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

function buildAuraColorPickerHtml(activeHex) {
  const safeHex = /^#[0-9a-fA-F]{6}$/.test(activeHex || "") ? activeHex.toUpperCase() : "#D4A017";
  const quickPresets = [
    { hex: "#D4A017", name: "Dorado Brillante" },
    { hex: "#F8FAFC", name: "Blanco Brillante" },
    { hex: "#0EA5E9", name: "Celeste" },
    { hex: "#10B981", name: "Esmeralda" },
    { hex: "#6366F1", name: "Índigo" },
    { hex: "#F43F5E", name: "Coral" },
    { hex: "#8B5CF6", name: "Violeta" }
  ];
  return `
    <div class="aura-color-picker-row">
      <span class="aura-picker-label">Tu color</span>
      <div class="aura-picker-controls">
        <label class="aura-hex-circle-wrap" title="Elegir cualquier color HEX">
          <input type="color" class="aura-hex-native" value="${safeHex}" onchange="setUserAuraColor(this.value)" aria-label="Selector de color HEX" />
          <span class="aura-hex-ring" style="--picked-hex:${safeHex};"></span>
          <span class="aura-hex-code">${safeHex}</span>
        </label>
        <div class="aura-picker-dots" role="radiogroup" aria-label="Colores rápidos">
          ${quickPresets.map(c => {
            const isSel = c.hex.toUpperCase() === safeHex;
            return `<button type="button" class="aura-color-dot ${isSel ? "is-selected" : ""}" style="--dot-hex:${c.hex};" onclick="setUserAuraColor('${c.hex}')" title="${c.name}" aria-label="${c.name}" aria-checked="${isSel ? "true" : "false"}"></button>`;
          }).join("")}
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

function setUserCustomTitle(rawTitle) {
  if (!requireAuth()) return;
  const cleaned = String(rawTitle || "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 24);
  if (!cleaned) {
    currentUser.customTitle = "";
    const target = (attendeesList || []).find(u => (u.email || "").toLowerCase() === currentUser.email.toLowerCase());
    if (target) target.customTitle = "";
    saveState();
    renderAll();
    if (modalMemberSummaryEmail && modalMemberSummaryEmail === currentUser.email.toLowerCase()) renderMemberQuickModal();
    showToast("Título restaurado a automático");
    return;
  }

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

function buildCustomTitlePickerHtml(user, m, prefix = "my") {
  const activeTitle = (m && m.uniqueTitle && m.uniqueTitle.label) || (user && user.customTitle) || "Automático";
  const hasCustom = Boolean(user && user.customTitle && user.customTitle.trim());
  const suggestions = m ? getSuggestedTitlesForMember(m) : [];
  const inputId = `customTitleInput_${prefix}`;

  return `
    <details class="title-picker-details">
      <summary class="title-picker-summary">
        <span class="aura-picker-label">Tu título</span>
        <span class="title-picker-current">${activeTitle} &middot; <em>Cambiar</em></span>
      </summary>
      <div class="title-picker-body">
        <div class="title-suggestions-row">
          ${suggestions.map(s => `<button type="button" class="title-sugg-chip ${s === activeTitle ? "is-active" : ""}" onclick="setUserCustomTitle('${s.replace(/'/g, "\\'")}')">${s}</button>`).join("")}
        </div>
        <form class="title-custom-form" onsubmit="handleCustomTitleSubmit(event, '${inputId}')">
          <input type="text" id="${inputId}" class="title-custom-input" maxlength="24" value="${hasCustom ? user.customTitle.replace(/"/g, '&quot;') : ""}" placeholder="O escribe tu propio título..." />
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

function assignUniqueMemberTitles(membersList) {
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

    if (isCancelled) return;

    // Solo lo confirmado (5 votos / elegida) + básicos de casa cuentan en el progreso real
    const isConfirmedPlan = c.decisionStatus === "confirmed";
    (c.items || []).forEach(it => {
      const claimers = getItemClaimers(it);
      const nonEdible = isNonEdibleItem(it);
      const est = nonEdible ? 0 : estimateTotalCostMXNFor13(it);
      if (isConfirmedPlan) {
        totalSlots += 1;
        totalEstimatedConsumables += est;
        if (claimers.length > 0) filledSlots += 1;
      }
      if (claimers.length > 0 && isConfirmedPlan) {
        const share = est > 0 ? Math.round(est / claimers.length) : 0;
        claimers.forEach(cl => {
          const em = (cl.email || "").toLowerCase();
          if (memberMetrics[em]) {
            memberMetrics[em].itemsCount += 1;
            memberMetrics[em].claimedNames.push(`${it.name || ""} ${c.title || ""}`);
            if (nonEdible) memberMetrics[em].equipmentCount += 1;
            else memberMetrics[em].edibleItemsCount += 1;
            memberMetrics[em].estimatedCost += share;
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
      if (bg.ownerEmail && isConfirmedPlan) {
        filledSlots += 1;
        const em = bg.ownerEmail.toLowerCase();
        if (memberMetrics[em]) {
          memberMetrics[em].itemsCount += 1;
          memberMetrics[em].equipmentCount += 1;
          memberMetrics[em].boardGamesCount += 1;
          memberMetrics[em].claimedNames.push(bg.name || "juego de mesa");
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
    const est = nonEdible ? 0 : estimateTotalCostMXNFor13(add);
    totalEstimatedConsumables += est;
    filledSlots += Math.min(claimers.length, qty);
    if (claimers.length > 0) {
      const divisor = Math.max(claimers.length, qty);
      const share = est > 0 ? Math.round(est / divisor) : 0;
      claimers.forEach(cl => {
        const em = (cl.email || "").toLowerCase();
        if (memberMetrics[em]) {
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

  const fairCommunityShare = Math.round(totalCommunityReal / activeCount);
  const fairEstimatedShare = Math.round(totalEstimatedConsumables / activeCount);
  const hasRealExpenses = totalCommunityReal > 0;
  const referenceShare = hasRealExpenses ? fairCommunityShare : fairEstimatedShare;

  // ZONA DE EQUILIBRIO: meta dinámica para completar el 100% de lo que debemos llevar de forma pareja
  const fairItemsTarget = Math.max(1, Math.ceil(totalSlots / activeCount));

  const list = Object.values(memberMetrics).map(m => {
    const effectiveSpend = hasRealExpenses ? m.communityPaid : m.estimatedCost;
    const balance = m.user.attendance === "declined" ? 0 : (effectiveSpend - referenceShare);
    const structuralFull = m.isHost || m.isDriver || m.isOrganizer;
    const rawUnits = m.itemsCount + (m.communityPaid > 0 ? 1 : 0);
    const effectiveUnits = structuralFull ? fairItemsTarget : Math.min(fairItemsTarget, rawUnits);
    const balancePct = m.user.attendance === "declined"
      ? 0
      : Math.min(100, Math.round((effectiveUnits / fairItemsTarget) * 100));
    const aura = getUserAuraColor(m.user);
    const auraIntensity = Number((balancePct / 100).toFixed(2));

    return {
      ...m,
      effectiveSpend,
      balance,
      specialtyBadges: [],
      effectiveUnits,
      balancePct,
      aura,
      auraIntensity,
      score: balancePct // compatibilidad con vistas existentes
    };
  });

  // Asignar un título ÚNICO a cada integrante según sus decisiones y aportes
  assignUniqueMemberTitles(list);

  // Estados horizontales de equilibrio (sin jerarquía vertical ni etiquetas que hagan sentir menos)
  list.forEach(m => {
    const att = m.user.attendance || "pending";
    if (att === "declined") {
      m.tierKey = "declined";
      m.tierLabel = "No va";
      m.isBalanced = false;
      return;
    }

    if (m.effectiveUnits >= fairItemsTarget) {
      m.tierKey = "balanced";
      m.tierLabel = "En equilibrio";
      m.isBalanced = true;
      return;
    }

    if (m.effectiveUnits > 0) {
      m.tierKey = "progress";
      m.tierLabel = `En camino (${m.effectiveUnits}/${fairItemsTarget})`;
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
    occupiedSeatsWithDrivers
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
// PASO 4: RENDERIZADO DE GASTOS PERSONALES Y COMUNITARIOS + RANKING NETO
// ============================================================================
function renderExpensesSection() {
  const stripEl = document.getElementById("expensesSummaryStrip");
  const rankEl = document.getElementById("expensesRankingContainer");
  const listEl = document.getElementById("expensesListContainer");
  if (!stripEl && !rankEl && !listEl) return;

  const fin = computePosadaFinanceAndTiers();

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
              <div class="expense-rank-name">${m.user.name}${m.isOrganizer ? ' <span class="organizer-micro-tag">Organizador</span>' : ""}${m.isDriver ? " (VIP)" : ""}</div>
              <div class="expense-rank-sub">${spendLabel}</div>
            </div>
          </div>
          <span class="expense-balance-pill ${balClass}">${balText}</span>
        </div>
      `;
    }).join("");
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
        return `
          <div class="expense-ledger-item">
            <div style="min-width:0;">
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <span class="expense-scope-tag ${isPersonal ? "is-personal" : "is-community"}">${isPersonal ? "Personal" : "Comunitario"}</span>
                <strong style="font-size:0.86rem; color:var(--ink);">${exp.title}</strong>
              </div>
              <div class="expense-rank-sub">${exp.paidByName || exp.paidByEmail}${exp.notes ? ` &bull; ${exp.notes}` : ""}</div>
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
// PASO 5: RESUMEN VISUAL COMPARTIBLE (GRÁFICAS SVG + EXPORT PNG HD + WHATSAPP)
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

function renderVisualSummarySection() {
  const chartsWrap = document.getElementById("visualSummaryChartsWrap");
  const detailsWrap = document.getElementById("visualSummaryDetailsWrap");
  if (!chartsWrap || !detailsWrap) return;

  const fin = computePosadaFinanceAndTiers();

  if (visualSummaryMode === "member") {
    const m = getSelectedSummaryMember(fin);
    if (!m) return;
    const isOrg = Boolean(m.isOrganizer);
    const tierColor = isOrg ? "#0EA5E9" : (EPIC_TIER_COLORS[m.tierKey] || "#94A3B8");
    const shareTarget = Math.max(1, fin.referenceShare || 1);
    const coveragePct = m.tierKey === "declined" ? 0 : Math.min(100, Math.round((m.effectiveSpend / shareTarget) * 100));
    const items = getMemberItemsSnapshot(m.user.email);
    const transportText = getMemberTransportLabel(m.user.email);
    const bal = Math.round(m.balance || 0);
    const balText = bal > 20 ? `+$${bal} a favor` : (bal < -20 ? `-$${Math.abs(bal)} por cubrir` : "Al día");

    chartsWrap.innerHTML =
      buildSvgDonutChart(coveragePct, `${coveragePct}%`, "Cobertura de Cuota", isOrg ? "Organizador" : m.tierLabel, tierColor) +
      buildSvgBarChart("Comparativa MXN", [
        { label: m.user.name.slice(0, 11), value: m.effectiveSpend, displayValue: `$${m.effectiveSpend}`, color: tierColor },
        { label: "Cuota justa", value: fin.referenceShare, displayValue: `$${fin.referenceShare}`, color: "#008F7A" },
        { label: "Personal", value: m.personalPaid, displayValue: `$${m.personalPaid}`, color: "#D97706" }
      ]);

    detailsWrap.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
        <div>
          <span class="section-eyebrow">Tarjeta Personal &bull; Posada Chelem</span>
          <h3 style="font-family:var(--font-serif); font-size:1.45rem; font-weight:400;">${m.user.name}</h3>
        </div>
        ${isOrg
          ? `<span class="tier-pill tier-organizer"><i class="tier-dot"></i>Organizador</span>`
          : `<span class="tier-pill tier-${m.tierKey}"><i class="tier-dot"></i>${m.tierLabel}</span>`}
      </div>
      <div class="expense-rank-sub" style="font-size:0.78rem; color:var(--ink-secondary);">
        <strong>Transporte:</strong> ${transportText}
      </div>
      <div class="expense-rank-sub" style="font-size:0.78rem; color:var(--ink-secondary);">
        <strong>Balance neto:</strong> ${balText} &bull; <strong>Cuota ref.:</strong> $${fin.referenceShare} MXN
      </div>
      <div style="border-top:1px solid var(--border); padding-top:10px;">
        <span class="section-eyebrow">Qué lleva (${items.length})</span>
        ${
          items.length === 0
            ? `<p style="font-size:0.8rem; color:var(--ink-muted);">Sin insumos asignados todavía.</p>`
            : `<ul style="list-style:none; display:flex; flex-direction:column; gap:5px; font-size:0.82rem;">
                ${items.slice(0, 8).map(it => `<li>&bull; <strong>${it.name}</strong> <span style="color:var(--ink-muted);">(${it.source}${it.nonEdible ? " • Equipo $0" : ""})</span></li>`).join("")}
                ${items.length > 8 ? `<li style="color:var(--ink-muted);">+ ${items.length - 8} insumos más</li>` : ""}
              </ul>`
        }
      </div>
    `;
  } else {
    const confirmedCount = (attendeesList || []).filter(u => u.attendance === "confirmed").length;
    const totalGuests = (attendeesList || []).length || 13;
    const confirmPct = Math.round((confirmedCount / totalGuests) * 100);
    const totalSeats = (carsList || []).reduce((acc, c) => acc + (Number(c.seats) || 0) + 1, 0);

    const tierCounts = { balanced: 0, progress: 0, confirmed_open: 0, pending: 0 };
    (fin.members || []).forEach(m => {
      if (tierCounts[m.tierKey] !== undefined) tierCounts[m.tierKey] += 1;
    });

    const topPlans = [...(collaborations || [])]
      .sort((a, b) => ((b.votes || []).length - (a.votes || []).length) || (calculateCollabTraction(b) - calculateCollabTraction(a)))
      .slice(0, 4);

    chartsWrap.innerHTML =
      buildSvgDonutChart(fin.progressPct, `${fin.progressPct}%`, "Avance Global", `${fin.filledSlots}/${fin.totalSlots} listos`, "#09090B") +
      buildSvgBarChart("Equilibrio del Grupo", [
        { label: "Equilibrio", value: tierCounts.balanced, displayValue: `${tierCounts.balanced}`, color: "#059669" },
        { label: "En camino", value: tierCounts.progress, displayValue: `${tierCounts.progress}`, color: "#0284C7" },
        { label: "Confirmado", value: tierCounts.confirmed_open, displayValue: `${tierCounts.confirmed_open}`, color: "#52525B" },
        { label: "Por conf.", value: tierCounts.pending, displayValue: `${tierCounts.pending}`, color: "#A1A1AA" }
      ]);

    detailsWrap.innerHTML = `
      <div>
        <span class="section-eyebrow">Estado General &bull; Sábado 19 Dic 2026</span>
        <h3 style="font-family:var(--font-serif); font-size:1.45rem; font-weight:400;">Posada Chelem</h3>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; font-family:var(--font-mono); font-size:0.78rem;">
        <div><strong>Confirmados:</strong> ${confirmedCount}/${totalGuests} (${confirmPct}%)</div>
        <div><strong>Asientos:</strong> ${totalSeats}/${totalGuests}</div>
        <div><strong>Cuota justa:</strong> $${fin.referenceShare} MXN</div>
        <div><strong>Comunitario:</strong> $${fin.totalCommunityReal} MXN</div>
      </div>
      <div style="border-top:1px solid var(--border); padding-top:10px;">
        <span class="section-eyebrow">Actividades más votadas</span>
        ${
          topPlans.length === 0
            ? `<p style="font-size:0.8rem; color:var(--ink-muted);">Sin actividades registradas aún.</p>`
            : `<ul style="list-style:none; display:flex; flex-direction:column; gap:5px; font-size:0.82rem;">
                ${topPlans.map(p => `<li>&#9650; ${(p.votes || []).length} &bull; <strong>${p.title}</strong></li>`).join("")}
              </ul>`
        }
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
    const transportText = getMemberTransportLabel(m.user.email);
    const bal = Math.round(m.balance || 0);
    const balText = bal > 20 ? `+$${bal} MXN a favor` : (bal < -20 ? `-$${Math.abs(bal)} MXN por cubrir` : "Al día");
    const itemsListText = items.length > 0
      ? items.map(it => `• ${it.name}${it.nonEdible ? " (Equipo $0)" : ""}`).join("\n")
      : "• Sin insumos asignados aún";
    return [
      `*POSADA CHELEM 2026 — RESUMEN DE ${m.user.name.toUpperCase()}*`,
      `Rango: ${m.tierLabel}`,
      `Transporte: ${transportText}`,
      `Aporte: $${m.effectiveSpend} MXN | Cuota justa: $${fin.referenceShare} MXN (${balText})`,
      `Qué lleva:\n${itemsListText}`
    ].join("\n");
  }

  const confirmedCount = (attendeesList || []).filter(u => u.attendance === "confirmed").length;
  const totalGuests = (attendeesList || []).length || 13;
  const totalSeats = (carsList || []).reduce((acc, c) => acc + (Number(c.seats) || 0) + 1, 0);
  const topPlans = [...(collaborations || [])]
    .sort((a, b) => ((b.votes || []).length - (a.votes || []).length))
    .slice(0, 4);
  const plansText = topPlans.length > 0
    ? topPlans.map(p => `• ${p.title} (${(p.votes || []).length} votos)`).join("\n")
    : "• Sin actividades registradas";

  return [
    `*POSADA CHELEM 2026 — ESTADO GENERAL*`,
    `Avance global: ${fin.progressPct}% (${fin.filledSlots}/${fin.totalSlots} insumos)`,
    `Confirmados: ${confirmedCount}/${totalGuests} | Asientos caravana: ${totalSeats}/${totalGuests}`,
    `Cuota justa ref.: $${fin.referenceShare} MXN | Comunitario real: $${fin.totalCommunityReal} MXN`,
    `Top actividades:\n${plansText}`
  ].join("\n");
}

function shareVisualSummaryWhatsApp() {
  const text = buildVisualSummaryText();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
  }
  const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
  showToast("Resumen copiado y listo para WhatsApp");
}

function exportVisualSummaryPng() {
  const fin = computePosadaFinanceAndTiers();
  const scale = 2; // PNG HD 2x
  const W = 640;
  const H = 460;
  const canvas = document.createElement("canvas");
  canvas.width = W * scale;
  canvas.height = H * scale;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.scale(scale, scale);

  // Fondo editorial cálido
  ctx.fillStyle = "#FBFBF9";
  ctx.fillRect(0, 0, W, H);

  // Tarjeta blanca limpia con borde sutil
  ctx.fillStyle = "#FFFFFF";
  ctx.strokeStyle = "rgba(17,18,20,0.10)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(22, 22, W - 44, H - 44, 20);
  ctx.fill();
  ctx.stroke();

  const drawDonut = (cx, cy, r, pct, color, valueTxt, subTxt) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(17,18,20,0.08)";
    ctx.lineWidth = 12;
    ctx.stroke();

    const start = -Math.PI / 2;
    const end = start + (Math.max(0, Math.min(100, pct)) / 100) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, start, end);
    ctx.strokeStyle = color;
    ctx.lineWidth = 12;
    ctx.lineCap = "round";
    ctx.stroke();

    ctx.fillStyle = "#111214";
    ctx.font = "700 24px monospace";
    ctx.textAlign = "center";
    ctx.fillText(valueTxt, cx, cy + 5);

    ctx.fillStyle = "#575B66";
    ctx.font = "600 11px sans-serif";
    ctx.fillText(subTxt, cx, cy + 23);
    ctx.textAlign = "left";
  };

  const drawBars = (x, y, rows) => {
    const maxV = Math.max(1, ...rows.map(r => r.value || 0));
    rows.forEach((row, i) => {
      const ry = y + i * 32;
      ctx.fillStyle = "#111214";
      ctx.font = "600 12px sans-serif";
      ctx.fillText(row.label, x, ry + 11);

      ctx.fillStyle = "rgba(17,18,20,0.08)";
      ctx.beginPath();
      ctx.roundRect(x + 92, ry, 160, 13, 6);
      ctx.fill();

      const bw = Math.max(6, Math.round(((row.value || 0) / maxV) * 160));
      ctx.fillStyle = row.color;
      ctx.beginPath();
      ctx.roundRect(x + 92, ry, bw, 13, 6);
      ctx.fill();

      ctx.fillStyle = "#111214";
      ctx.font = "700 12px monospace";
      ctx.fillText(row.displayValue, x + 260, ry + 11);
    });
  };

  let filename = "posada-chelem-resumen.png";

  if (visualSummaryMode === "member") {
    const m = getSelectedSummaryMember(fin);
    if (!m) return;
    const isOrg = Boolean(m.isOrganizer);
    filename = `posada-chelem-${m.user.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
    const color = isOrg ? "#0EA5E9" : (EPIC_TIER_COLORS[m.tierKey] || "#008F7A");
    const pct = m.tierKey === "declined" ? 0 : Math.min(100, Math.round((m.effectiveSpend / Math.max(1, fin.referenceShare)) * 100));
    const items = getMemberItemsSnapshot(m.user.email);
    const transportText = getMemberTransportLabel(m.user.email);

    ctx.fillStyle = isOrg ? "#0284C7" : "#8E939E";
    ctx.font = "600 11px monospace";
    ctx.fillText(isOrg ? "POSADA CHELEM 2026 • ORGANIZADOR" : "POSADA CHELEM 2026 • TARJETA PERSONAL", 46, 56);

    ctx.fillStyle = "#111214";
    ctx.font = "700 28px Georgia, serif";
    ctx.fillText(m.user.name, 46, 90);

    // Badge de rango (blanco con borde azul celeste si es Organizador)
    if (isOrg) {
      ctx.fillStyle = "#F0F9FF";
      ctx.strokeStyle = "#38BDF8";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(W - 186, 58, 140, 28, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#0284C7";
      ctx.font = "700 11.5px monospace";
      ctx.textAlign = "center";
      ctx.fillText("ORGANIZADOR", W - 116, 76);
      ctx.textAlign = "left";
    } else {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(W - 156, 58, 110, 28, 14);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "700 12px monospace";
      ctx.textAlign = "center";
      ctx.fillText(m.tierLabel.toUpperCase(), W - 101, 76);
      ctx.textAlign = "left";
    }

    drawDonut(120, 190, 56, pct, color, `${pct}%`, "Cuota justa");
    drawBars(232, 148, [
      { label: m.user.name.slice(0, 11), value: m.effectiveSpend, displayValue: `$${m.effectiveSpend}`, color },
      { label: "Cuota justa", value: fin.referenceShare, displayValue: `$${fin.referenceShare}`, color: "#008F7A" },
      { label: "Personal", value: m.personalPaid, displayValue: `$${m.personalPaid}`, color: "#D97706" }
    ]);

    ctx.fillStyle = "#575B66";
    ctx.font = "600 12px sans-serif";
    ctx.fillText(`Transporte: ${transportText}`, 46, 285);

    ctx.fillStyle = "#111214";
    ctx.font = "700 12px monospace";
    ctx.fillText(`INSUMOS (${items.length}):`, 46, 316);
    ctx.font = "500 12px sans-serif";
    ctx.fillStyle = "#374151";
    const lines = items.length > 0
      ? items.slice(0, 4).map(it => `• ${it.name}${it.nonEdible ? " (Equipo $0)" : ""}`)
      : ["• Sin insumos asignados todavía"];
    lines.forEach((ln, idx) => ctx.fillText(ln, 46, 338 + idx * 20));
  } else {
    filename = "posada-chelem-estado-general.png";
    const confirmedCount = (attendeesList || []).filter(u => u.attendance === "confirmed").length;
    const totalGuests = (attendeesList || []).length || 13;
    const totalSeats = (carsList || []).reduce((acc, c) => acc + (Number(c.seats) || 0) + 1, 0);
    const tierCounts = { balanced: 0, progress: 0, confirmed_open: 0, pending: 0 };
    (fin.members || []).forEach(m => { if (tierCounts[m.tierKey] !== undefined) tierCounts[m.tierKey] += 1; });

    ctx.fillStyle = "#71717A";
    ctx.font = "600 11px monospace";
    ctx.fillText("POSADA CHELEM 2026 • SÁBADO 19 DIC", 46, 56);

    ctx.fillStyle = "#09090B";
    ctx.font = "700 28px sans-serif";
    ctx.fillText("Estado General", 46, 90);

    drawDonut(120, 195, 56, fin.progressPct, "#09090B", `${fin.progressPct}%`, `${fin.filledSlots}/${fin.totalSlots} listos`);
    drawBars(232, 134, [
      { label: "Equilibrio", value: tierCounts.balanced, displayValue: `${tierCounts.balanced}`, color: "#059669" },
      { label: "En camino", value: tierCounts.progress, displayValue: `${tierCounts.progress}`, color: "#0284C7" },
      { label: "Confirmado", value: tierCounts.confirmed_open, displayValue: `${tierCounts.confirmed_open}`, color: "#52525B" },
      { label: "Por conf.", value: tierCounts.pending, displayValue: `${tierCounts.pending}`, color: "#A1A1AA" }
    ]);

    ctx.fillStyle = "#111214";
    ctx.font = "700 13px monospace";
    ctx.fillText(`Confirmados: ${confirmedCount}/${totalGuests}   |   Asientos: ${totalSeats}/${totalGuests}`, 46, 330);
    ctx.fillText(`Cuota justa: $${fin.referenceShare} MXN   |   Comunitario: $${fin.totalCommunityReal} MXN`, 46, 356);
  }

  ctx.fillStyle = "#8E939E";
  ctx.font = "600 10px monospace";
  ctx.fillText("el pusio 2026 • organización colaborativa", 46, H - 36);

  const link = document.createElement("a");
  link.download = filename;
  link.href = canvas.toDataURL("image/png");
  link.click();
  showToast("Imagen PNG HD descargada");
}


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
  { id: "ig_1",  title: "Dinámica #1 (Ver video)",  url: "https://www.instagram.com/reel/Dfpn_5Ax56m/?dmpr=MTJ0bXFleDk5bm43dQ==", votes: [] },
  { id: "ig_2",  title: "Dinámica #2 (Ver video)",  url: "https://www.instagram.com/reel/DfxQ_nuzhuJ/?bqrl=emZ0Y3JwcDBsdHA2", votes: [] },
  { id: "ig_3",  title: "Dinámica #3 (Ver video)",  url: "https://www.instagram.com/reel/DfzxesIROhr/?gwpx=ODEycDJuZ2txbDly", votes: [] },
  { id: "ig_4",  title: "Dinámica #4 (Ver video)",  url: "https://www.instagram.com/reel/Df22vK6yZKt/?avpt=cGRucDdkMWZ2NXBq", votes: [] },
  { id: "ig_5",  title: "Dinámica #5 (Ver video)",  url: "https://www.instagram.com/reel/DfiUBpwPYrU/?bqrl=MjFtN25jZTltdGYy", votes: [] },
  { id: "ig_6",  title: "Dinámica #6 (Ver video)",  url: "https://www.instagram.com/reel/De9NTioMhWE/?evlk=d2dsYnJlMWJibzVn", votes: [] },
  { id: "ig_7",  title: "Dinámica #7 (Ver video)",  url: "https://www.instagram.com/reel/DdnMACRhvVg/?gwpx=ZTFqcWJrbjVjOWtz", votes: [] },
  { id: "ig_8",  title: "Dinámica #8 (Ver video)",  url: "https://www.instagram.com/reel/DexaB5IRpJJ/?gwpx=MXJ3bm52N2Q4a3g3aw==", votes: [] },
  { id: "ig_9",  title: "Dinámica #9 (Ver video)",  url: "https://www.instagram.com/reel/Dd-XImQBLN7/?lqvp=bDZ6N20wMTdoM2Ry", votes: [] },
  { id: "ig_10", title: "Dinámica #10 (Ver video)", url: "https://www.instagram.com/reel/DfVNd--vqjJ/?bqrl=YXRqeHRja25qeTVi", votes: [] }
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
    if (typeof c.sortOrder !== "number") {
      c.sortOrder = idx * 10;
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
      if (!existingUrls.has(base)) {
        igCard.reels.push(JSON.parse(JSON.stringify(cur)));
        existingUrls.add(base);
        changed = true;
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

function setCollabSchedule(collabId, newStage, newTime) {
  if (!requireAuth()) return;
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
  saveState();
  renderAll();
}

function moveCollabOrder(collabId, direction) {
  if (!requireAuth()) return;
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

  saveState();
  renderAll();
}

let draggedPlanCardId = null;

function handlePlanCardDragStart(e, collabId) {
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
  document.querySelectorAll(".schedule-block-drop.is-drop-over").forEach(el => el.classList.remove("is-drop-over"));
  const boardRoot = document.getElementById("chronologicalBoardRoot");
  if (boardRoot) boardRoot.classList.remove("is-dragging-any");
  draggedPlanCardId = null;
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
  if (e.currentTarget) e.currentTarget.classList.remove("is-drop-over");
  const rawId = draggedPlanCardId || (e.dataTransfer ? e.dataTransfer.getData("text/plain") : null);
  if (!rawId) return;
  if (!requireAuth()) return;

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
  saveState();
  renderAll();
  showToast(`"${c.title}" reacomodada`);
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
  if ((g.ownerEmail || "").toLowerCase() === em) {
    g.ownerEmail = "";
    g.ownerName = "";
  } else {
    g.ownerEmail = currentUser.email;
    g.ownerName = currentUser.name;
  }
  saveState();
  renderAll();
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
    ownerEmail: ""
  });
  if (input) input.value = "";
  saveState();
  renderAll();
  showToast(`"${name}" agregado a Juegos de Mesa`);
}

function toggleVoteInstagramReel(collabId, reelId) {
  if (!requireAuth()) return;
  const c = (collaborations || []).find(x => String(x.id) === String(collabId));
  if (!c || !Array.isArray(c.reels)) return;
  const r = c.reels.find(x => String(x.id) === String(reelId));
  if (!r) return;
  if (!Array.isArray(r.votes)) r.votes = [];
  const em = currentUser.email.toLowerCase();
  const idx = r.votes.findIndex(v => (v || "").toLowerCase() === em);
  if (idx >= 0) r.votes.splice(idx, 1);
  else r.votes.push(currentUser.email);
  saveState();
  renderAll();
}

function renameInstagramReel(collabId, reelId) {
  if (!requireAuth()) return;
  const c = (collaborations || []).find(x => String(x.id) === String(collabId));
  if (!c || !Array.isArray(c.reels)) return;
  const r = c.reels.find(x => String(x.id) === String(reelId));
  if (!r) return;
  const next = window.prompt("Nombre corto de esta dinámica (ej. Reto de vasos, Telepatía):", r.title || "");
  if (next && next.trim()) {
    r.title = next.trim();
    saveState();
    renderAll();
  }
}

function addInstagramReelOption(e, collabId) {
  if (e && e.preventDefault) e.preventDefault();
  if (!requireAuth()) return;
  const titleEl = document.getElementById(`newReelTitle_${collabId}`);
  const urlEl = document.getElementById(`newReelUrl_${collabId}`);
  const url = urlEl ? urlEl.value.trim() : "";
  const title = (titleEl && titleEl.value.trim()) || "";
  if (!url) return;
  const c = (collaborations || []).find(x => String(x.id) === String(collabId));
  if (!c) return;
  if (!Array.isArray(c.reels)) c.reels = [];
  c.reels.push({
    id: `ig_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    title: title || `Dinámica #${c.reels.length + 1} (Ver video)`,
    url,
    votes: [currentUser.email]
  });
  if (titleEl) titleEl.value = "";
  if (urlEl) urlEl.value = "";
  saveState();
  renderAll();
  showToast("Reel agregado para votación");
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

// --- Conmutador de 4 Pestañas Ultra-Minimalistas ---
let activeMainTab = "tab-plan";

function setActiveMainTab(tabId) {
  activeMainTab = tabId || "tab-plan";
  document.querySelectorAll("[data-main-tab-btn]").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-main-tab-btn") === activeMainTab);
  });
  document.querySelectorAll("[data-main-tab-pane]").forEach(pane => {
    pane.classList.toggle("hidden", pane.getAttribute("data-main-tab-pane") !== activeMainTab);
  });
  if (activeMainTab === "tab-summary" && typeof renderVisualSummarySection === "function") {
    renderVisualSummarySection();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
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

  const mealSlots = [
    { label: "Almuerzo Sáb", decided: activePlans.some(c => c.decisionStatus === "confirmed" && (c.stage || "stage2") === "stage1" && isFoodPlan(c)) },
    { label: "Cena Sáb",     decided: activePlans.some(c => c.decisionStatus === "confirmed" && (c.stage || "stage2") === "stage2" && isFoodPlan(c)) },
    { label: "Desayuno Dom", decided: activePlans.some(c => c.decisionStatus === "confirmed" && (c.stage || "stage2") === "stage3" && isFoodPlan(c)) }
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
        <span class="bring-meal-chip ${ms.decided ? "is-decided" : "is-pending"}" style="cursor:default;">
          <span>${ms.decided ? "&#10003;" : "&#9675;"}</span>
          <span>${ms.label}</span>
        </span>
      `).join("");

      const { approve, reject } = getDecisionVoteThresholds();
      const renderPendingRow = (p) => {
        const blk = SCHEDULE_BLOCKS.find(b => b.key === (p.stage || "stage2")) || SCHEDULE_BLOCKS[1];
        const votes = Array.isArray(p.votes) ? p.votes : [];
        const downvotes = Array.isArray(p.downvotes) ? p.downvotes : [];
        const myEm = (currentUser && currentUser.email || "").toLowerCase();
        const hasVoted = Boolean(myEm && votes.some(v => (v || "").toLowerCase() === myEm));
        const hasDownvoted = Boolean(myEm && downvotes.some(v => (v || "").toLowerCase() === myEm));
        return `
          <div class="itinerary-pending-row">
            <button type="button" class="itinerary-pending-main" onclick="openPlanDetailDrawer(${p.id})">
              <span class="itinerary-pending-time">${p.approxTime || blk.defaultTime}</span>
              <span class="itinerary-pending-title">${p.title}</span>
            </button>
            <div class="itinerary-pending-actions">
              <button type="button" class="btn-vote-collab ${hasVoted ? "is-voted" : ""}" onclick="toggleVoteCollab(${p.id})" title="Votar a favor (${approve} aprueban)">&#9650; ${votes.length}/${approve}</button>
              <button type="button" class="btn-vote-collab is-downvote ${hasDownvoted ? "is-downvoted" : ""}" onclick="toggleDownvoteCollab(${p.id})" title="Votar en contra (${reject} descartan)">&#9660; ${downvotes.length}/${reject}</button>
            </div>
          </div>
        `;
      };

      const pendingRowsHtml = pendingPlans.length > 0
        ? SCHEDULE_BLOCKS.map(blk => {
            const inBlock = pendingPlans.filter(p => (p.stage || "stage2") === blk.key);
            if (inBlock.length === 0) return "";
            return `
              <div class="itinerary-pending-group">
                <div class="itinerary-pending-group-head">
                  <span>${blk.dayShort} · ${blk.moment}</span>
                  <span>${inBlock.length}</span>
                </div>
                ${inBlock.map(renderPendingRow).join("")}
              </div>
            `;
          }).join("")
        : `<div class="itinerary-pending-empty">No hay propuestas abiertas aquí. <button type="button" class="subm-inline-link" onclick="focusPusioWithPrompt('')">+ Proponer una opción</button></div>`;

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

  const isStrictFilter = agendaBoardView !== "all";
  let totalVisibleCards = 0;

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
          const ta = parseTimeToMinutes(a.approxTime || block.defaultTime);
          const tb = parseTimeToMinutes(b.approxTime || block.defaultTime);
          if (ta !== tb) return ta - tb;
          const oa = typeof a.sortOrder === "number" ? a.sortOrder : 999;
          const ob = typeof b.sortOrder === "number" ? b.sortOrder : 999;
          if (oa !== ob) return oa - ob;
          return ((b.votes || []).length - (a.votes || []).length);
        });

      dayVisibleCount += blockPlans.length;
      totalVisibleCards += blockPlans.length;

      const section = document.createElement("div");
      const hideWhenEmpty = blockPlans.length === 0;
      section.className = `schedule-block-drop timeline-moment-block ${block.theme} ${hideWhenEmpty ? "is-empty-filtered" : ""}`;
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

    if (dayVisibleCount === 0) {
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

  if (totalVisibleCards === 0) {
    const emptyBox = document.createElement("div");
    emptyBox.className = "schedule-empty-drop";
    emptyBox.style.padding = "22px 16px";
    emptyBox.innerHTML = isStrictFilter
      ? `Aún no hay actividades confirmadas en este filtro. <button type="button" class="btn btn-secondary btn-sm" style="margin-left:8px;" onclick="setAgendaBoardView('all')">Ver todo</button>`
      : `Aún no hay actividades confirmadas. Pulsa <strong>✓ Sí va</strong> arriba para fijar las primeras en el itinerario.`;
    boardRoot.appendChild(emptyBox);
  }

  if (typeof syncPlanSubViewUI === "function") {
    syncPlanSubViewUI();
  }
  if (activeDrawerCollabId) {
    renderPlanDetailDrawer();
  }

  if (cancelledCountEl) cancelledCountEl.textContent = String(cancelledPlans.length);
  if (cancelledContainer) {
    if (cancelledPlans.length === 0) {
      cancelledContainer.innerHTML = `<div style="font-size:0.78rem; color:var(--ink-muted); padding:8px 0;">Ninguna actividad descartada todavía.</div>`;
    } else {
      cancelledContainer.innerHTML = cancelledPlans.map(c => `
        <div class="cancelled-plan-row">
          <div>
            <strong>${c.title}</strong>
            <span class="expense-rank-sub" style="margin-left:8px;">${c.category}</span>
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
            <h4 class="plan-card-title">${collab.title}</h4>
          </div>
          <span class="plan-ultra-meta" style="color:${block.accent};">${collab.approxTime || block.defaultTime}${isConfirmed ? " · Elegida" : ""}</span>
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
        <button type="button" class="plan-mini-btn" onclick="moveCollabOrder(${collab.id}, -1)" title="Subir">&#8593;</button>
        <button type="button" class="plan-mini-btn" onclick="moveCollabOrder(${collab.id}, 1)" title="Bajar">&#8595;</button>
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
                <button type="button" class="btn-vote-collab ${voted ? "is-voted" : ""}" onclick="toggleVoteBoardGame(${collab.id}, '${g.id}')">&#9650; ${vCount}</button>
                <span class="subhub-row-title">${g.name}</span>
              </div>
              <button type="button" class="plan-mini-btn ${g.ownerName ? "is-confirmed-btn" : ""}" onclick="toggleClaimBoardGame(${collab.id}, '${g.id}')">
                ${g.ownerName ? (isMineOwner ? `${g.ownerName} (Tú)` : g.ownerName) : "Yo lo llevo"}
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

  // Si es Hub de Dinámicas de Instagram: inyectar los 10 reels votables + agregar más links
  if (bodyEl && collab.specialType === "instagram_hub") {
    const reels = [...(collab.reels || [])].sort((a, b) => (b.votes || []).length - (a.votes || []).length);
    const hub = document.createElement("div");
    hub.className = "special-subhub-box";
    hub.innerHTML = `
      <div class="special-subhub-head">
        <strong>Reels propuestos (${reels.length}) &bull; Mira y vota</strong>
      </div>
      <div class="special-subhub-list">
        ${reels.map(r => {
          const vCount = (r.votes || []).length;
          const voted = Boolean(currentUser && (r.votes || []).some(v => (v || "").toLowerCase() === currentUser.email.toLowerCase()));
          return `
            <div class="subhub-row">
              <div class="subhub-row-left">
                <button type="button" class="btn-vote-collab ${voted ? "is-voted" : ""}" onclick="toggleVoteInstagramReel(${collab.id}, '${r.id}')">&#9650; ${vCount}</button>
                <span class="subhub-row-title">${r.title}</span>
              </div>
              <div style="display:flex; gap:6px; align-items:center;">
                <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="plan-mini-btn" style="text-decoration:none;">Ver Reel &#8599;</a>
                <button type="button" class="plan-mini-btn" onclick="renameInstagramReel(${collab.id}, '${r.id}')" title="Poner nombre corto a este reto">Nombrar</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
      <form class="add-subitem-row" style="flex-wrap:wrap;" onsubmit="addInstagramReelOption(event, ${collab.id})">
        <input type="url" id="newReelUrl_${collab.id}" class="add-subitem-input" placeholder="Pegar link de Instagram Reel..." required>
        <input type="text" id="newReelTitle_${collab.id}" class="add-subitem-input" placeholder="Nombre corto (opcional)" style="max-width:170px;">
        <button type="submit" class="btn btn-sm">+ Link</button>
      </form>
    `;
    bodyEl.insertBefore(hub, bodyEl.firstChild);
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
  planSubView = mode === "bring" ? "bring" : "itinerary";
  try { localStorage.setItem("posada_plan_subview_v5", planSubView); } catch (e) {}
  syncPlanSubViewUI();
  if (planSubView === "bring") {
    renderUnifiedBringList();
  } else {
    renderAgendaBoards();
  }
}

function setBringFilter(mode = "missing") {
  bringFilter = ["missing", "mine", "all"].includes(mode) ? mode : "missing";
  renderUnifiedBringList();
}

function createTimelineActivityRow(collab, block) {
  const row = document.createElement("div");
  const isConfirmed = collab.decisionStatus === "confirmed";
  const votes = Array.isArray(collab.votes) ? collab.votes : [];
  const hasVoted = Boolean(currentUser && votes.some(v => (v || "").toLowerCase() === currentUser.email.toLowerCase()));
  const items = Array.isArray(collab.items) ? collab.items : [];
  const totalItems = items.length;
  const claimedItems = items.filter(i => getItemClaimers(i).length > 0).length;
  const missingItems = Math.max(0, totalItems - claimedItems);

  let statusSubtext = "";
  let statusTone = "is-neutral";
  if (collab.specialType === "instagram_hub") {
    const nReels = (collab.reels || []).length;
    statusSubtext = `${nReels} reels para votar${missingItems > 0 ? ` · faltan ${missingItems} cosas` : ""}`;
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

  row.className = `timeline-activity-row ${block.theme} ${isConfirmed ? "is-decision-confirmed" : ""}`;
  row.setAttribute("draggable", "true");
  row.ondragstart = (e) => handlePlanCardDragStart(e, collab.id);
  row.ondragend = handlePlanCardDragEnd;
  row.onclick = () => openPlanDetailDrawer(collab.id);

  row.innerHTML = `
    <div class="timeline-time-col">
      <span class="timeline-clock-pill" style="color:${block.accent};">${timeLabel}</span>
      <span class="timeline-node-dot" style="background:${block.accent};"></span>
    </div>
    <div class="timeline-main-col">
      <div class="timeline-title-line">
        ${isConfirmed ? `<span class="plan-chosen-dot" title="Actividad elegida"></span>` : ""}
        <span class="timeline-activity-title">${collab.title}</span>
      </div>
      <span class="timeline-activity-sub ${statusTone}">${statusSubtext}</span>
    </div>
    <div class="timeline-right-col">
      <button type="button" class="btn-vote-collab ${hasVoted ? "is-voted" : ""}" onclick="event.stopPropagation(); toggleVoteCollab(${collab.id})" title="${hasVoted ? "Quitar voto" : "Votar"}">&#9650; ${votes.length}</button>
      <span class="timeline-open-chevron" aria-hidden="true">&#8250;</span>
    </div>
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
    lbl.innerHTML = `<span class="drawer-time-dot" style="background:${block.accent};"></span>${block.dayShort.toUpperCase()} &middot; ${timeVal} &middot; ${block.moment.toUpperCase()}`;
  }
  if (editBtn) {
    editBtn.classList.toggle("is-active", drawerEditMode);
    editBtn.setAttribute("aria-pressed", drawerEditMode ? "true" : "false");
    editBtn.textContent = drawerEditMode ? "Listo" : "Editar";
  }

  const isConfirmed = collab.decisionStatus === "confirmed";
  const isFood = (collab.category || "").toLowerCase().includes("comida") || (collab.category || "").toLowerCase().includes("bebida");
  const votes = Array.isArray(collab.votes) ? collab.votes : [];
  const hasVoted = Boolean(currentUser && votes.some(v => (v || "").toLowerCase() === currentUser.email.toLowerCase()));
  const canManage = canManagePlan(collab);
  const items = Array.isArray(collab.items) ? collab.items : [];
  const claimedCount = items.filter(i => getItemClaimers(i).length > 0).length;
  const isAllComplete = items.length > 0 && claimedCount === items.length;

  // Cabecera limpia del detalle
  let html = `
    <div class="drawer-clean-head">
      <div class="drawer-clean-title-wrap">
        <h3 class="drawer-clean-title">${collab.title}</h3>
        <div class="drawer-clean-meta">
          ${isConfirmed ? `<span class="drawer-status-chip is-chosen">Elegida</span>` : `<span class="drawer-status-chip">Propuesta</span>`}
          <span>${collab.category || "Actividad"}</span>
        </div>
      </div>
      <button type="button" class="btn-vote-collab ${hasVoted ? "is-voted" : ""}" onclick="toggleVoteCollab(${collab.id})" title="${hasVoted ? "Quitar voto" : "Votar"}">&#9650; ${votes.length}</button>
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
          <button type="button" class="plan-mini-btn" onclick="moveCollabOrder(${collab.id}, -1)" title="Subir orden">&#8593;</button>
          <button type="button" class="plan-mini-btn" onclick="moveCollabOrder(${collab.id}, 1)" title="Bajar orden">&#8595;</button>
          <button type="button" class="plan-mini-btn is-cancel-btn" onclick="setCollabDecisionStatus(${collab.id}, 'cancelled')">Descartar</button>
          ${canManage ? `<button type="button" class="plan-mini-btn is-cancel-btn" onclick="deleteCollaboration(${collab.id}); closePlanDetailDrawer();">Eliminar</button>` : ""}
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
            return `
              <div class="drawer-flat-row">
                <div class="drawer-flat-left">
                  <button type="button" class="btn-vote-collab ${voted ? "is-voted" : ""}" onclick="toggleVoteBoardGame(${collab.id}, '${g.id}')">&#9650; ${vCount}</button>
                  <span class="drawer-item-name">${g.name}</span>
                </div>
                <button type="button" class="clarity-claim-btn ${g.ownerName ? (isMineOwner ? "is-mine" : "is-claimed") : ""}" onclick="toggleClaimBoardGame(${collab.id}, '${g.id}')">
                  ${g.ownerName ? (isMineOwner ? "✓ Lo llevo" : g.ownerName) : "Yo lo llevo"}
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

  // Sub-hub de Dinámicas de Instagram (Reels)
  if (collab.specialType === "instagram_hub") {
    const reels = [...(collab.reels || [])].sort((a, b) => (b.votes || []).length - (a.votes || []).length);
    html += `
      <div class="drawer-section-block">
        <div class="drawer-section-head">
          <span>Reels propuestos (${reels.length})</span>
          <span class="drawer-quiet-note">Mira y vota tus favoritos</span>
        </div>
        <div class="drawer-flat-list">
          ${reels.map(r => {
            const vCount = (r.votes || []).length;
            const voted = Boolean(currentUser && (r.votes || []).some(v => (v || "").toLowerCase() === currentUser.email.toLowerCase()));
            return `
              <div class="drawer-flat-row">
                <div class="drawer-flat-left">
                  <button type="button" class="btn-vote-collab ${voted ? "is-voted" : ""}" onclick="toggleVoteInstagramReel(${collab.id}, '${r.id}')">&#9650; ${vCount}</button>
                  <span class="drawer-item-name">${r.title}</span>
                </div>
                <div class="drawer-flat-right">
                  <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="clarity-link-btn">Ver &#8599;</a>
                  ${drawerEditMode ? `<button type="button" class="plan-mini-btn" onclick="renameInstagramReel(${collab.id}, '${r.id}')">Nombrar</button>` : ""}
                </div>
              </div>
            `;
          }).join("")}
        </div>
        <form class="add-subitem-row" style="margin-top:10px; flex-wrap:wrap;" onsubmit="addInstagramReelOption(event, ${collab.id})">
          <input type="url" id="newReelUrl_${collab.id}" class="add-subitem-input" placeholder="Pegar link de Instagram Reel..." required>
          <input type="text" id="newReelTitle_${collab.id}" class="add-subitem-input" placeholder="Nombre corto (opcional)" style="max-width:160px;">
          <button type="submit" class="btn btn-secondary btn-sm">+ Link</button>
        </form>
      </div>
    `;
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
      const portionHint = isFood && !nonEdible ? estimateConsumableFor13(item.name) : "";
      const quietSub = [nonEdible ? "Sin costo" : "", portionHint].filter(Boolean).join(" · ");
      const claimersLabel = claimers.map(c => c.name).join(" + ");
      const isEditingItem = editingSubItem && editingSubItem.collabId === collab.id && String(editingSubItem.itemId) === String(item.id);

      if (isEditingItem) {
        return `
          <div class="drawer-flat-row">
            <form class="edit-subitem-form" style="width:100%;" onsubmit="event.preventDefault(); saveEditSubItem(${collab.id}, '${item.id}');">
              <input type="text" id="editSubItemInput_${collab.id}_${item.id}" class="edit-subitem-input" value="${item.name.replace(/"/g, '&quot;')}" required />
              <div class="edit-subitem-actions">
                <button type="submit" class="btn-subitem-icon save" title="Guardar">&#10004;</button>
                <button type="button" class="btn-subitem-icon cancel" onclick="cancelEditSubItem()" title="Cancelar">&#10005;</button>
              </div>
            </form>
          </div>
        `;
      }

      const editControlsHtml = drawerEditMode ? `
        <div class="drawer-item-edit-tools">
          <button type="button" class="btn-toggle-non-edible" onclick="toggleItemNonEdible(${collab.id}, '${item.id}')" title="${nonEdible ? 'Marcar con costo' : 'Marcar sin costo ($0)'}">${nonEdible ? '$+' : '$0'}</button>
          ${canManage ? `
            <button type="button" class="subitem-btn-icon move" onclick="openMoveSubItemModal(${collab.id}, '${item.id}')" title="Mover">&#8644;</button>
            <button type="button" class="subitem-btn-icon edit" onclick="startEditSubItem(${collab.id}, '${item.id}')" title="Editar">&#9998;</button>
            <button type="button" class="subitem-btn-icon delete" onclick="deleteSubItem(${collab.id}, '${item.id}')" title="Eliminar">&times;</button>
          ` : ""}
        </div>
      ` : "";

      let ctaHtml = "";
      if (isMineClaim) {
        ctaHtml = `<button type="button" class="clarity-claim-btn is-mine" onclick="toggleClaimItem(${collab.id}, '${item.id}')" title="Clic para soltar">&#10003; Lo llevo</button>`;
      } else if (isClaimed) {
        ctaHtml = `
          <div class="drawer-flat-right">
            <span class="clarity-claimed-name">${claimersLabel}</span>
            ${canJoinShared ? `<button type="button" class="clarity-claim-btn is-subtle" onclick="toggleClaimItem(${collab.id}, '${item.id}')">+ Sumarme</button>` : ""}
          </div>
        `;
      } else {
        ctaHtml = `<button type="button" class="clarity-claim-btn" onclick="toggleClaimItem(${collab.id}, '${item.id}')">Yo lo llevo</button>`;
      }

      return `
        <div class="drawer-flat-row ${isClaimed ? "is-covered" : ""}">
          <div class="drawer-item-info">
            <span class="drawer-item-name">${item.name}</span>
            ${quietSub ? `<span class="drawer-item-sub">${quietSub}</span>` : ""}
            ${editControlsHtml}
          </div>
          ${ctaHtml}
        </div>
      `;
    }).join("");

    html += `
      <div class="drawer-section-block">
        <div class="drawer-section-head">
          <span>Qué se necesita (${claimedCount}/${items.length})</span>
        </div>
        ${items.length === 0
          ? `<p class="drawer-empty-note">Sin insumos todavía. Agrega uno abajo.</p>`
          : `<div class="drawer-flat-list">${itemsHtml}</div>`}
        ${drawerEditMode ? `
          <form class="add-subitem-row" style="margin-top:12px;" onsubmit="addSubItemToPlan(event, ${collab.id})">
            <input type="text" id="newSubItem_${collab.id}" class="add-subitem-input" placeholder="+ Agregar insumo o tarea..." required>
            <button type="submit" class="btn btn-secondary btn-sm">Agregar</button>
          </form>
        ` : ""}
      </div>
    `;
  }

  body.innerHTML = html;
}

function openPlanDetailDrawer(collabId) {
  activeDrawerCollabId = collabId;
  drawerEditMode = false;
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
  { key: "food",   label: "Comida",             hint: "Platillos y botanas" },
  { key: "drinks", label: "Bebidas & hielo",    hint: "Para refrescar" },
  { key: "fun",    label: "Juegos & sonido",    hint: "Equipo y dinámicas" },
  { key: "basics", label: "Esenciales de casa", hint: "Seguros para los 12" }
];

function classifyBringEntry(e, plan) {
  const n = (e.name || "").toLowerCase();
  const drinksRe = /hielo|refresco|coca|soda|cerveza|chela|alcohol|ron\b|tequila|mezcal|vodka|agua|bebida|hielera|jugo|lim[oó]n/;
  if (e.kind === "board_game") return "fun";
  if (drinksRe.test(n)) return "drinks";
  if (e.kind === "additional") return "basics";
  const isFood = plan && ((plan.category || "").toLowerCase().includes("comida") || (plan.category || "").toLowerCase().includes("bebida"));
  if (isFood) return "food";
  return "fun";
}

function renderUnifiedBringList() {
  const listEl = document.getElementById("unifiedBringList");
  const badgeEl = document.getElementById("bringMissingBadge");
  const statsEl = document.getElementById("bringProgressStats");
  const fillEl = document.getElementById("bringProgressFill");
  const filterBar = document.getElementById("bringFilterBar");

  const activePlans = (collaborations || []).filter(c => c.decisionStatus !== "cancelled");
  const confirmedPlans = activePlans.filter(c => c.decisionStatus === "confirmed");
  const pendingPlans = activePlans
    .filter(c => c.decisionStatus !== "confirmed")
    .sort((a, b) => (b.votes || []).length - (a.votes || []).length);

  const { approve } = getDecisionVoteThresholds();
  const myEmail = (currentUser && currentUser.email || "").toLowerCase();
  const myName = (currentUser && currentUser.name || "").toLowerCase();
  const matchesMe = (cl) => Boolean(
    currentUser && (
      (cl.email && cl.email.toLowerCase() === myEmail) ||
      (!cl.email && cl.name && cl.name.toLowerCase() === myName)
    )
  );

  // CAPA 1: Solo lo que SÍ se lleva (actividades aprobadas + básicos seguros de la casa)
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
      totalSlots += 1;
      if (isCovered) filledSlots += 1;
      const entry = {
        kind: "collab_item", name: it.name, sourceTitle: c.title, timeTag,
        collabId: c.id, itemId: it.id, claimers, targetQty: 1,
        remaining: isCovered ? 0 : 1, isCovered, isMine: claimers.some(matchesMe),
        nonEdible, qtyHint: isFood && !nonEdible ? estimateConsumableFor13(it.name) : ""
      };
      entry.group = classifyBringEntry(entry, c);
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
        nonEdible: true, qtyHint: ""
      };
      entry.group = "fun";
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
    totalSlots += targetQty;
    filledSlots += Math.min(claimers.length, targetQty);
    const entry = {
      kind: "additional", name: add.name, sourceTitle: "Básico seguro", timeTag: "",
      itemId: add.id, claimers, targetQty, remaining, isCovered, isMine,
      canJoinExtra: allBasicsMet && isCovered && !isMine,
      nonEdible: isNonEdibleItem(add), qtyHint: add.qtyHint || ""
    };
    entry.group = classifyBringEntry(entry, null);
    confirmedEntries.push(entry);
  });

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

  if (!listEl) return;

  const renderRow = (e) => {
    const safeId = String(e.itemId).replace(/'/g, "\\'");
    const action = e.kind === "additional"
      ? `toggleClaimAdditional('${safeId}')`
      : (e.kind === "board_game" ? `toggleClaimBoardGame(${e.collabId}, '${safeId}')` : `toggleClaimItem(${e.collabId}, '${safeId}')`);

    const bits = [];
    if (e.collabId) bits.push(`${e.timeTag} · ${e.sourceTitle}`);
    if (e.nonEdible) bits.push("Sin costo");
    else if (e.qtyHint) bits.push(e.qtyHint);
    if (e.targetQty > 1) bits.push(e.remaining > 0 ? `Falta${e.remaining === 1 ? "" : "n"} ${e.remaining} de ${e.targetQty}` : `${e.claimers.length}/${e.targetQty}`);

    let btn;
    if (e.isMine) btn = `<button type="button" class="clarity-claim-btn is-mine" onclick="${action}" title="Clic para liberar">&#10003; Lo llevo</button>`;
    else if (!e.isCovered) btn = `<button type="button" class="clarity-claim-btn" onclick="${action}">Yo lo llevo</button>`;
    else if (e.canJoinExtra) btn = `<button type="button" class="clarity-claim-btn is-subtle" onclick="${action}">+ Sumarme</button>`;
    else btn = `<span class="bring-covered-check">&#10003; ${e.claimers.map(c => c.name).join(", ")}</span>`;

    return `
      <div class="clarity-bring-row ${e.isCovered ? "is-covered" : "is-missing"}">
        <div class="clarity-bring-left">
          <span class="clarity-bring-name">${e.name}</span>
          ${bits.length ? `<div class="clarity-bring-sub"><span>${bits.join(" · ")}</span></div>` : ""}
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
           <span>Cuando una propuesta llegue a ${approve} votos en Itinerario, sus insumos aparecerán aquí automáticamente.</span>
         </div>
         <button type="button" class="bring-awaiting-btn" onclick="setPlanSubView('itinerary')">Ir a votar &rarr;</button>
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
      <section class="bring-subgroup">
        <header class="bring-subgroup-head">
          <div class="bring-subgroup-title">
            <strong>${g.label}</strong>
            <span>${g.hint}</span>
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
                  <strong>${pg.title}</strong>
                  <span>${pg.timeTag} &middot; ${pg.votesCount}/${approve} votos</span>
                </div>
                <button type="button" class="bring-potential-vote-btn" onclick="openPlanDetailDrawer(${pg.id})">Ver / Votar &rarr;</button>
              </div>
              <div class="bring-potential-chips">
                ${pg.items.map(name => `<span class="bring-potential-chip">${name}</span>`).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      </details>
    `
    : "";

  listEl.innerHTML = `<div class="bring-guided-stack">${confirmedBanner}${groupsHtml || `<div class="clarity-empty-state">${emptyMsg}</div>`}${potentialsHtml}</div>`;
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
window.closePlanDetailDrawer = closePlanDetailDrawer;
window.setPlanLayoutMode = (m) => setPlanSubView(m === "bring" ? "bring" : "itinerary");
