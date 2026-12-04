#!/usr/bin/env node
"use strict";

/**
 * Black-box synthetic Node.js unit test suite for Posada Chelem 2026
 * pure-logic modules (`js/modules/*.js`).
 *
 * Zero external npm dependencies (uses Node built-in `assert` & `path`).
 * Run via: `node tests/test_modules_headless.js`
 */

const assert = require("assert").strict;
const path = require("path");

const MODULES_DIR = path.resolve(__dirname, "..", "js", "modules");

function loadModule(filename) {
  const fullPath = path.join(MODULES_DIR, filename);
  return require(fullPath);
}

const results = { passed: 0, failed: 0, errors: [] };

function test(name, fn) {
  try {
    fn();
    results.passed += 1;
    console.log(`[PASS] ${name}`);
  } catch (err) {
    results.failed += 1;
    results.errors.push({ name, err });
    console.error(`[FAIL] ${name}\n       ${err && err.stack ? err.stack : err}`);
  }
}

const SCHEDULE_BLOCKS_FIXTURE = [
  { key: "stage1",  dayShort: "Sáb", moment: "Tarde",     label: "Sáb. Tarde · Almuerzo & Playa",   range: "14:00 – 18:30", defaultTime: "15:30" },
  { key: "stage2",  dayShort: "Sáb", moment: "Noche",     label: "Sáb. Noche · Cena & Dinámicas",   range: "19:00 – 22:30", defaultTime: "20:00" },
  { key: "stage2b", dayShort: "Sáb", moment: "Trasnoche", label: "Trasnoche · Terror & Fogata",     range: "22:30+",        defaultTime: "23:00" },
  { key: "stage3",  dayShort: "Dom", moment: "Mañana",    label: "Dom. Mañana · Desayuno & Piscina",range: "09:00 – 14:00", defaultTime: "10:30" }
];

// ---------------------------------------------------------------------------
// 1. TitlesEngine
// ---------------------------------------------------------------------------
let TitlesEngine = null;
test("TitlesEngine: module loads cleanly in Node.js", () => {
  TitlesEngine = loadModule("titles_engine.js");
  assert.ok(TitlesEngine && typeof TitlesEngine === "object");
  assert.equal(typeof TitlesEngine.getTitleCatalog, "function");
  assert.equal(typeof TitlesEngine.getTitleBranches, "function");
  assert.equal(typeof TitlesEngine.getRaritySlug, "function");
  assert.equal(typeof TitlesEngine.evaluateMenteMaestraProgress, "function");
  assert.equal(typeof TitlesEngine.evaluateUnlockedTitles, "function");
  assert.equal(typeof TitlesEngine.resolveUniqueEquippedTitles, "function");
  assert.equal(typeof TitlesEngine.renderTitleSelectorHtml, "function");
  assert.ok(Array.isArray(TitlesEngine.EPICITY_TIERS) && TitlesEngine.EPICITY_TIERS.length === 5);
  assert.ok(TitlesEngine.RARITY_META && typeof TitlesEngine.RARITY_META === "object");
});

test("TitlesEngine: catalog has >= 90 unique titles across 8 branches with 5 epicity tiers and default-unlocked libre branch", () => {
  assert.ok(TitlesEngine, "TitlesEngine must load");
  const catalog = TitlesEngine.getTitleCatalog();
  const branches = TitlesEngine.getTitleBranches();

  assert.ok(Array.isArray(catalog), "getTitleCatalog() must return an array");
  assert.ok(catalog.length >= 90, `Expected >= 90 titles, got ${catalog.length}`);

  assert.ok(Array.isArray(branches), "getTitleBranches() must return an array");
  assert.equal(branches.length, 8, `Expected 8 branches, got ${branches.length}`);
  assert.ok(branches.some((b) => b.key === "libre"), "Expected 'libre' free-choice branch");

  const ids = new Set();
  const labels = new Set();
  const seenRarities = new Set();
  const expectedRarityRank = {
    "base": 1,
    "especial": 2,
    "mítico": 3,
    "legendario": 4,
    "épico": 5
  };

  for (const t of catalog) {
    assert.ok(t.id && typeof t.id === "string", "Title must have string id");
    assert.ok(t.label && typeof t.label === "string", "Title must have string label");
    assert.ok(t.branch && typeof t.branch === "string", "Title must have string branch");
    assert.ok(t.branchLabel && typeof t.branchLabel === "string", "Title must have branchLabel");
    assert.ok(t.hint && typeof t.hint === "string", "Title must have hint");
    assert.ok(!/muñequit/i.test(t.label), `Title label must not contain 'muñequito': ${t.label}`);
    assert.ok(!/muñequit/i.test(t.hint), `Title hint must not contain 'muñequito': ${t.hint}`);
    assert.ok(!/mesa plegable/i.test(`${t.label} ${t.hint}`), `Title must not mention 'Mesa plegable': ${t.id}`);
    assert.ok(Object.prototype.hasOwnProperty.call(expectedRarityRank, t.rarity), `Unexpected rarity: ${t.rarity}`);
    assert.equal(t.rarityRank, expectedRarityRank[t.rarity], `Rarity rank mismatch for ${t.id}`);
    assert.ok(!ids.has(t.id), `Duplicate title id: ${t.id}`);
    assert.ok(!labels.has(t.label), `Duplicate title label: ${t.label}`);
    ids.add(t.id);
    labels.add(t.label);
    seenRarities.add(t.rarity);
  }

  assert.equal(seenRarities.size, 5, "All 5 epicity tiers must appear in TITLE_CATALOG");
  assert.equal(TitlesEngine.getRaritySlug("épico"), "epico");
  assert.equal(TitlesEngine.getRaritySlug("legendario"), "legendario");
  assert.equal(TitlesEngine.getRaritySlug("mítico"), "mitico");
  assert.equal(TitlesEngine.getRaritySlug("especial"), "especial");
  assert.equal(TitlesEngine.getRaritySlug("base"), "base");

  const branchCountSum = branches.reduce((acc, b) => acc + Number(b.count || 0), 0);
  assert.equal(branchCountSum, catalog.length, "Branch counts must sum to catalog length");

  const libreTitles = catalog.filter((t) => t.branch === "libre");
  assert.ok(libreTitles.length >= 25, `Expected >= 25 free-choice titles, got ${libreTitles.length}`);
  const idleEval = TitlesEngine.evaluateUnlockedTitles({ id: 999, name: "Nuevo", email: "nuevo@example.com", attendance: "pending" }, {});
  const idleUnlockedIds = new Set(idleEval.unlocked.map((t) => t.id));
  for (const lt of libreTitles) {
    assert.ok(idleUnlockedIds.has(lt.id), `Free-choice title must be unlocked by default: ${lt.id}`);
  }

  // Expansión de Épicos (100% por mérito en las 7 ramas)
  const epicTitles = catalog.filter((t) => t.rarity === "épico");
  assert.ok(epicTitles.length >= 35, `Expected >= 35 epic titles, got ${epicTitles.length}`);
  const epicBranches = new Set(epicTitles.map((t) => t.branch));
  ["org", "caravan", "food", "vibe", "finance", "democracy", "pusio"].forEach((b) => {
    assert.ok(epicBranches.has(b), `Expected at least one epic title in branch '${b}'`);
  });
  for (const et of epicTitles) {
    assert.ok(!idleUnlockedIds.has(et.id), `Epic title '${et.id}' must NOT unlock for idle user`);
  }
});

test("TitlesEngine: verifies exact title renames and absence of banned legacy labels", () => {
  assert.ok(TitlesEngine, "TitlesEngine must load");
  const catalog = TitlesEngine.getTitleCatalog();
  const labels = new Set(catalog.map((t) => t.label));

  const requiredLabels = [
    "Rey de los Juegos",
    "Diseñador de Pus.io",
    "Estilista de Robots",
    "Proponente de Premios",
    "Mente Maestra"
  ];
  for (const label of requiredLabels) {
    assert.ok(labels.has(label), `Missing required renamed title: "${label}"`);
  }
  const stylistObj = catalog.find((t) => t.id === "estilista_de_munequitos");
  assert.ok(stylistObj && stylistObj.label === "Estilista de Robots", "ID estilista_de_munequitos must remain for Supabase compatibility with label 'Estilista de Robots'");

  const bannedLabels = [
    "Campeón de Smash",
    "Creador de Pus.io",
    "Estilista Bottts",
    "Estilista de Muñequitos",
    "Muso de Premios"
  ];
  for (const banned of bannedLabels) {
    assert.ok(!labels.has(banned), `Banned legacy title must not appear in catalog: "${banned}"`);
  }
});

test("TitlesEngine: organizer titorvc08@gmail.com receives +2 progress bonus for 'Mente Maestra' without auto-unlocking while idle", () => {
  assert.ok(TitlesEngine, "TitlesEngine must load");

  const organizer = {
    id: 1,
    name: "Titor",
    email: "titorvc08@gmail.com",
    attendance: "pending",
    travelMode: null,
    puedo_dar_coche: 0,
    robot: { accessory: "none" }
  };
  const regularGuest = {
    id: 2,
    name: "Invitado X",
    email: "guestx@example.com",
    attendance: "pending",
    travelMode: null,
    puedo_dar_coche: 0,
    robot: { accessory: "none" }
  };
  const driverChef = {
    id: 3,
    name: "Carlos",
    email: "carlos@example.com",
    attendance: "confirmed",
    travelMode: "driver",
    puedo_dar_coche: 1,
    robot: { accessory: "horns", face: "happy" },
    auraColor: "#FF5500"
  };

  const sharedContext = {
    attendees: [organizer, regularGuest, driverChef],
    organizerEmail: "titorvc08@gmail.com",
    cars: [
      { id: 1, driverEmail: "carlos@example.com", driver: "Carlos", seats: 4, zone: "Norte", time: "14:00", passengers: [{ name: "Titor", email: "titorvc08@gmail.com" }] }
    ],
    collaborations: [
      {
        id: 10,
        title: "Carnita Asada",
        category: "Comida y Bebida",
        author: "Carlos",
        authorEmail: "carlos@example.com",
        stage: "stage1",
        decisionStatus: "confirmed",
        votes: ["carlos@example.com"],
        items: [
          { id: "c1", name: "Arrachera", claimers: [{ name: "Carlos", email: "carlos@example.com" }] },
          { id: "c2", name: "Carbón", claimers: [{ name: "Carlos", email: "carlos@example.com" }] }
        ]
      }
    ],
    additionals: [
      { id: "add_hielo", name: "Hielo", claimers: [{ name: "Carlos", email: "carlos@example.com" }] }
    ],
    expenses: [
      { id: "e1", title: "Carbón", amount: 300, type: "community", paidByEmail: "carlos@example.com" }
    ],
    pusioContest: {
      submissions: [{ id: 1, authorEmail: "carlos@example.com", authorName: "Carlos", votesCount: 2 }],
      rewardIdeas: [],
      votes: {}
    }
  };

  const orgRes = TitlesEngine.evaluateUnlockedTitles(organizer, sharedContext);
  const guestRes = TitlesEngine.evaluateUnlockedTitles(regularGuest, sharedContext);
  const driverRes = TitlesEngine.evaluateUnlockedTitles(driverChef, sharedContext);

  assert.ok(orgRes.menteMaestraProgress && typeof orgRes.menteMaestraProgress === "object");
  assert.equal(orgRes.menteMaestraProgress.organizerBonus, 2, "Organizer must receive +2 progress bonus");
  assert.equal(orgRes.menteMaestraProgress.required, 6);
  assert.equal(orgRes.menteMaestraProgress.unlocked, false);
  assert.ok(!orgRes.unlocked.some((t) => t.label === "Mente Maestra"), "Idle organizer must NOT auto-unlock 'Mente Maestra'");
  assert.ok(orgRes.unlocked.some((t) => t.label === "Organizador Supremo"), "Organizer must unlock 'Organizador Supremo'");
  assert.equal(guestRes.menteMaestraProgress.organizerBonus, 0);
  assert.ok(!guestRes.unlocked.some((t) => t.label === "Mente Maestra"), "Idle non-organizer must NOT unlock 'Mente Maestra'");

  // Organizer completing 4 criteria (2 + 4 = 6) unlocks Mente Maestra
  const activeOrg = { ...organizer, attendance: "confirmed" };
  const activeOrgCtx = {
    ...sharedContext,
    attendees: [activeOrg, regularGuest, driverChef],
    collaborations: [
      ...sharedContext.collaborations,
      {
        id: 11,
        title: "Torneo",
        category: "Juegos",
        authorEmail: "titorvc08@gmail.com",
        stage: "stage2",
        decisionStatus: "confirmed",
        votes: ["titorvc08@gmail.com"],
        downvotes: [],
        items: [
          { id: "t1", name: "Papas", claimers: [{ name: "Titor", email: "titorvc08@gmail.com" }] },
          { id: "t2", name: "Salsa", claimers: [{ name: "Titor", email: "titorvc08@gmail.com" }] }
        ],
        reels: [
          { id: "r1", votes: ["titorvc08@gmail.com"] },
          { id: "r2", votes: ["titorvc08@gmail.com"] }
        ]
      }
    ],
    additionals: [
      ...sharedContext.additionals,
      { id: "add_vasos", name: "Vasos", claimers: [{ name: "Titor", email: "titorvc08@gmail.com" }] }
    ]
  };
  const activeOrgRes = TitlesEngine.evaluateUnlockedTitles(activeOrg, activeOrgCtx);
  assert.equal(activeOrgRes.menteMaestraProgress.organizerBonus, 2);
  assert.equal(activeOrgRes.menteMaestraProgress.current, 6);
  assert.equal(activeOrgRes.menteMaestraProgress.pct, 100);
  assert.equal(activeOrgRes.menteMaestraProgress.unlocked, true);
  assert.ok(activeOrgRes.unlocked.some((t) => t.label === "Mente Maestra"), "Organizer with 4+ criteria must unlock 'Mente Maestra'");

  assert.ok(driverRes.unlocked.length > guestRes.unlocked.length, "Active driver/chef must unlock more titles than idle guest");
  assert.ok(Array.isArray(guestRes.lockedPreview) && guestRes.lockedPreview.length <= 6);
  const guestUnlockedIds = new Set(guestRes.unlocked.map((t) => t.id));
  for (const preview of guestRes.lockedPreview) {
    assert.ok(!guestUnlockedIds.has(preview.id), "lockedPreview must not include already-unlocked titles");
    assert.ok(preview.hint && typeof preview.hint === "string");
  }
});

test("TitlesEngine: resolveUniqueEquippedTitles guarantees zero duplicate equipped titles across attendees even on customTitle collisions and ties", () => {
  assert.ok(TitlesEngine, "TitlesEngine must load");

  const attendees = [
    { id: 1, name: "Titor", email: "titorvc08@gmail.com", attendance: "confirmed", customTitle: "Mente Maestra", robot: { accessory: "antenna" } },
    { id: 2, name: "Ana", email: "ana@example.com", attendance: "confirmed", customTitle: "Pionero Confirmado", robot: { accessory: "none" } },
    { id: 3, name: "Beto", email: "beto@example.com", attendance: "confirmed", customTitle: "Pionero Confirmado", robot: { accessory: "none" } },
    { id: 4, name: "Carla", email: "carla@example.com", attendance: "confirmed", customTitle: "pionero_confirmado", robot: { accessory: "none" } }
  ];

  // Add 12 completely identical idle attendees to force heavy tie-breaking and fallback pool usage
  for (let i = 5; i <= 16; i++) {
    attendees.push({
      id: i,
      name: `Invitado ${i}`,
      email: `invitado${i}@example.com`,
      attendance: "pending",
      travelMode: null,
      puedo_dar_coche: 0,
      robot: { accessory: "none" }
    });
  }

  const context = {
    attendees,
    organizerEmail: "titorvc08@gmail.com",
    cars: [],
    collaborations: [],
    additionals: [],
    expenses: [],
    pusioContest: { submissions: [], rewardIdeas: [], votes: {} }
  };

  const resolved = TitlesEngine.resolveUniqueEquippedTitles(attendees, context);
  assert.ok(resolved && resolved.equippedByEmail && resolved.unlockedByEmail && resolved.takenByEmail);

  const equippedList = attendees.map((a) => resolved.equippedByEmail[a.email.toLowerCase()]);
  assert.equal(equippedList.length, attendees.length);
  for (const eq of equippedList) {
    assert.ok(eq && eq.label && eq.id, "Every attendee must receive an equipped title");
  }

  const uniqueLabels = new Set(equippedList.map((t) => t.label));
  assert.equal(uniqueLabels.size, attendees.length, "All equipped title labels across attendees must be strictly unique");

  // Ana has alphabetical priority over Beto & Carla on exact tie, so Ana should get "Pionero Confirmado"
  const anaEq = resolved.equippedByEmail["ana@example.com"];
  const betoEq = resolved.equippedByEmail["beto@example.com"];
  const carlaEq = resolved.equippedByEmail["carla@example.com"];
  assert.equal(anaEq.label, "Pionero Confirmado");
  assert.equal(anaEq.isCustom, true);
  assert.notEqual(betoEq.label, "Pionero Confirmado");
  assert.notEqual(carlaEq.label, "Pionero Confirmado");

  // Organizer without Mente Maestra criteria gets Organizador Supremo instead
  assert.equal(resolved.equippedByEmail["titorvc08@gmail.com"].label, "Organizador Supremo");

  // No banned legacy labels in equipped titles
  const banned = new Set(["Campeón de Smash", "Creador de Pus.io", "Estilista Bottts", "Muso de Premios"]);
  for (const t of equippedList) {
    assert.ok(!banned.has(t.label), `Equipped title must not use banned label: ${t.label}`);
  }
});

test("TitlesEngine: renderTitleSelectorHtml marks other-taken titles as locked and escapes HTML safely", () => {
  assert.ok(TitlesEngine, "TitlesEngine must load");

  const member = { id: 2, name: "Ana", email: "ana@example.com" };
  const unlocked = [
    { id: "pionero_confirmado", label: "Pionero Confirmado", branch: "democracy", branchLabel: "Democracia", rarity: "base", rarityRank: 1, hint: "Confirma" },
    { id: "estilista_de_munequitos", label: "Estilista de Robots", branch: "pusio", branchLabel: "Cultura Pus.io", rarity: "mítico", rarityRank: 3, hint: "Personaliza" }
  ];
  const takenByOthers = {
    estilista_de_munequitos: { email: "evil@example.com", name: `<script>alert("xss")</script>` },
    "Estilista de Robots": { email: "evil@example.com", name: `<script>alert("xss")</script>` },
    pionero_confirmado: { email: "ana@example.com", name: "Ana" }
  };

  const html = TitlesEngine.renderTitleSelectorHtml(member, unlocked, takenByOthers, "pionero_confirmado");
  assert.equal(typeof html, "string");
  assert.ok(html.includes("rarity-base"), "Base rarity slug class expected");
  assert.ok(html.includes("rarity-mitico"), "Mitico rarity slug class expected");
  assert.ok(html.includes("is-equipped"), "Equipped title button must have .is-equipped");
  assert.ok(html.includes("is-taken-by-other"), "Title taken by another user must have .is-taken-by-other");
  assert.ok(html.includes("disabled"), "Title taken by another user must be disabled");
  assert.ok(html.includes("En uso por"), "Taken title must display 'En uso por ...'");
  assert.ok(!html.includes("<script>"), "Raw <script> tags must be HTML-escaped");
  assert.ok(html.includes("&lt;script&gt;"), "Escaped script tag expected");
  assert.ok(html.includes("setUserCustomTitle("), "Available chip must wire setUserCustomTitle()");
});

// ---------------------------------------------------------------------------
// 2. ExpensesCalculator
// ---------------------------------------------------------------------------
let ExpensesCalculator = null;
test("ExpensesCalculator: module loads cleanly in Node.js", () => {
  ExpensesCalculator = loadModule("expenses_calculator.js");
  assert.ok(ExpensesCalculator && typeof ExpensesCalculator === "object");
  assert.equal(typeof ExpensesCalculator.getItemOverrideKey, "function");
  assert.equal(typeof ExpensesCalculator.computeBudgetEstimate, "function");
  assert.equal(typeof ExpensesCalculator.computeMinimumTransfers, "function");
  assert.equal(typeof ExpensesCalculator.formatSettlementText, "function");
  assert.equal(ExpensesCalculator.formatSettlementForWhatsApp, undefined);
  assert.equal(typeof ExpensesCalculator.classifyUnifiedCategory, "function");
  assert.equal(typeof ExpensesCalculator.getCategoryMeta, "function");
  assert.ok(Array.isArray(ExpensesCalculator.UNIFIED_CATEGORIES) && ExpensesCalculator.UNIFIED_CATEGORIES.length === 5);
});

test("ExpensesCalculator: getItemOverrideKey formats composite keys deterministically", () => {
  assert.ok(ExpensesCalculator, "ExpensesCalculator must load");
  assert.equal(ExpensesCalculator.getItemOverrideKey("collab", 90101, "dj1_spk"), "collab:90101:dj1_spk");
  assert.equal(ExpensesCalculator.getItemOverrideKey("add", null, "add_hielo"), "add:add_hielo");
});

test("ExpensesCalculator: computeBudgetEstimate includes only confirmed + additionals, respects $0 equipment, applies overrides, and strictly attributes linked real expenses", () => {
  assert.ok(ExpensesCalculator, "ExpensesCalculator must load");

  const collabs = [
    {
      id: 101,
      title: "Tacos & Música",
      category: "Comida y Bebida",
      decisionStatus: "confirmed",
      items: [
        { id: "tacos", name: "Tacos al pastor", isNonEdible: false, claimers: [] },
        { id: "bocina", name: "Bocina JBL", isNonEdible: true, claimers: [{ name: "Titor", email: "t@x.com" }] }
      ],
      boardGames: [
        { id: "bg_1", name: "Skull King", ownerName: "Ana", ownerEmail: "ana@x.com" }
      ]
    },
    {
      id: 102,
      title: "Actividad Propuesta",
      category: "Comida y Bebida",
      decisionStatus: "proposed",
      items: [{ id: "sushi", name: "Sushi caro", isNonEdible: false }]
    },
    {
      id: 103,
      title: "Actividad Cancelada",
      category: "Comida y Bebida",
      decisionStatus: "cancelled",
      items: [{ id: "langosta", name: "Langosta", isNonEdible: false }]
    }
  ];

  const additionals = [
    { id: "add_hielo", name: "Bolsas de hielo", isNonEdible: false },
    { id: "add_cooler", name: "Hielera térmica", isNonEdible: true }
  ];

  const budgetOverrides = {
    "add:add_hielo": 250,
    "collab:101:bocina": 999 // must be forced to $0 MXN because isNonEdible === true
  };

  const expenses = [
    { id: "e1", title: "Abono tacos", amount: 1000, type: "community", linkedItemId: "collab:101:tacos" },
    { id: "e2", title: "Hielos", amount: 260, type: "community", linkedItemId: "add:add_hielo" },
    { id: "e3", title: "Propina extra", amount: 300, type: "community", linkedItemId: null },
    { id: "e4", title: "Link inexistente", amount: 140, type: "community", linkedItemId: "collab:999:missing" },
    { id: "e5", title: "Gasto personal", amount: 900, type: "personal", linkedItemId: "collab:101:tacos" }
  ];

  const costMap = {
    tacos: 1200,
    bocina: 800,
    sushi: 5000,
    langosta: 4000,
    add_hielo: 180,
    add_cooler: 600
  };

  const result = ExpensesCalculator.computeBudgetEstimate({
    collabs,
    additionals,
    activeCount: 10,
    budgetOverrides,
    expenses,
    isNonEdibleFn: (item) => Boolean(item && item.isNonEdible),
    estimateCostFn: (item) => costMap[item.id] || 100
  });

  // Confirmed tacos (1200) + confirmed bocina ($0) + boardGame ($0) + add_hielo (override 250) + add_cooler ($0) = 1450
  assert.equal(result.estimatedTotal, 1450);
  assert.equal(result.estimatedPerPerson, 145);
  assert.equal(result.realCommunityTotal, 1700);
  assert.equal(result.realPersonalTotal, 900);
  assert.equal(result.unlinkedRealTotal, 440);
  assert.equal(result.realCommunityPerPerson, 170);
  assert.equal(result.varianceMxn, 250);
  assert.equal(result.activeCount, 10);

  assert.ok(Array.isArray(result.breakdownByCategory) && result.breakdownByCategory.length === 5);
  const keys = result.breakdownByCategory.map((c) => c.key);
  assert.deepEqual(keys, ["drinks", "basics", "food", "fun", "equipment"]);
  const sumCatEstimated = result.breakdownByCategory.reduce((s, c) => s + c.estimated, 0);
  const sumCatReal = result.breakdownByCategory.reduce((s, c) => s + c.real, 0);
  assert.equal(sumCatEstimated, result.estimatedTotal);
  assert.equal(sumCatReal + result.unlinkedRealTotal, result.realCommunityTotal);
  const eqCat = result.breakdownByCategory.find((c) => c.key === "equipment");
  assert.ok(eqCat && eqCat.estimated === 0 && eqCat.accent === "#64748B", "Equipment category must exist with $0 estimate and Slate accent");

  const allItems = result.breakdownByCategory.flatMap((c) => c.items || []);
  const bocinaItem = allItems.find((i) => i.id === "bocina");
  const coolerItem = allItems.find((i) => i.id === "add_cooler");
  assert.ok(bocinaItem && bocinaItem.effectiveEstimate === 0, "Non-edible collab item must remain $0 MXN");
  assert.ok(coolerItem && coolerItem.effectiveEstimate === 0, "Non-edible additional item must remain $0 MXN");
  assert.ok(!allItems.some((i) => i.id === "sushi" || i.id === "langosta"), "Proposed/cancelled items must be excluded");
});

test("ExpensesCalculator: computeMinimumTransfers satisfies zero-sum conservation, minimum count, ties, and near-zero tolerance", () => {
  assert.ok(ExpensesCalculator, "ExpensesCalculator must load");

  // Empty & near-zero cases
  assert.deepEqual(ExpensesCalculator.computeMinimumTransfers([]), []);
  assert.deepEqual(
    ExpensesCalculator.computeMinimumTransfers([
      { email: "a@x.com", name: "A", net: 0 },
      { email: "b@x.com", name: "B", net: 0.9 },
      { email: "c@x.com", name: "C", net: -0.9 },
      { email: "d@x.com", name: "D", net: 1 },
      { email: "e@x.com", name: "E", net: -1 }
    ]),
    []
  );

  // Ties + declined skipping + balance alias
  const tiedTransfers = ExpensesCalculator.computeMinimumTransfers([
    { email: "c1@x.com", name: "Carlos", net: 500 },
    { email: "c2@x.com", name: "Diana", balance: 500 },
    { email: "d1@x.com", name: "Ana", net: -500 },
    { email: "d2@x.com", name: "Beto", net: -500 },
    { email: "dec@x.com", name: "NoVa", net: -999, declined: true }
  ]);
  assert.equal(tiedTransfers.length, 2, "Tied 2-creditor / 2-debtor split should take exactly 2 transfers");
  assert.ok(!tiedTransfers.some((t) => t.fromEmail === "dec@x.com" || t.toEmail === "dec@x.com"), "Declined user must be skipped");

  // Multiple debtors & creditors
  const balances = [
    { email: "a@x.com", name: "Ana", net: 700 },
    { email: "b@x.com", name: "Beto", net: 300 },
    { email: "c@x.com", name: "Carla", net: -400 },
    { email: "d@x.com", name: "Diego", net: -350 },
    { email: "e@x.com", name: "Elena", net: -250 }
  ];
  const transfers = ExpensesCalculator.computeMinimumTransfers(balances);
  assert.ok(transfers.length >= 3 && transfers.length <= 4, `Expected <= 4 transfers, got ${transfers.length}`);

  const deltaByEmail = Object.fromEntries(balances.map((b) => [b.email, 0]));
  for (const t of transfers) {
    assert.ok(t.amount >= 1, "No $0 or negative transfers allowed");
    assert.notEqual(t.fromEmail, t.toEmail);
    deltaByEmail[t.fromEmail] += t.amount;
    deltaByEmail[t.toEmail] -= t.amount;
  }
  for (const b of balances) {
    assert.equal(b.net + deltaByEmail[b.email], 0, `Zero-sum settlement failed for ${b.email}`);
  }
});

test("ExpensesCalculator: formatSettlementText produces clean non-empty text without external chat links", () => {
  assert.ok(ExpensesCalculator, "ExpensesCalculator must load");
  const estimate = {
    estimatedTotal: 2000,
    realCommunityTotal: 2200,
    realPersonalTotal: 300,
    activeCount: 10
  };
  const withTransfers = ExpensesCalculator.formatSettlementText(
    estimate,
    [{ fromName: "Ana", toName: "Carlos", amount: 220 }],
    220
  );
  assert.equal(typeof withTransfers, "string");
  assert.ok(withTransfers.length > 30);
  assert.ok(withTransfers.includes("POSADA CHELEM 2026"));
  assert.ok(withTransfers.includes("Ana") && withTransfers.includes("Carlos") && withTransfers.includes("220"));
  assert.ok(!withTransfers.toLowerCase().includes("wa." + "me") && !withTransfers.toLowerCase().includes("whats" + "app"));

  const settled = ExpensesCalculator.formatSettlementText(estimate, [], 220);
  assert.equal(typeof settled, "string");
  assert.ok(settled.includes("sin transferencias pendientes"));
});

test("ExpensesCalculator: classifyUnifiedCategory and getCategoryMeta cover all 5 unified categories", () => {
  assert.ok(ExpensesCalculator, "ExpensesCalculator must load");
  assert.equal(ExpensesCalculator.classifyUnifiedCategory("Cerveza artesanal"), "drinks");
  assert.equal(ExpensesCalculator.classifyUnifiedCategory("Bolsas de hielo"), "drinks");
  assert.equal(ExpensesCalculator.classifyUnifiedCategory("Platos desechables"), "basics");
  assert.equal(ExpensesCalculator.classifyUnifiedCategory("Carbón"), "basics");
  assert.equal(ExpensesCalculator.classifyUnifiedCategory("Arrachera", { collabCategory: "Comida y Bebida" }), "food");
  assert.equal(ExpensesCalculator.classifyUnifiedCategory("Skull King", { sourceType: "board_game" }), "fun");
  assert.equal(ExpensesCalculator.classifyUnifiedCategory("Bocina JBL", { isNonEdible: true }), "fun");
  assert.equal(ExpensesCalculator.classifyUnifiedCategory("Hielera térmica", { isNonEdible: true }), "equipment");
  assert.equal(ExpensesCalculator.classifyUnifiedCategory("Mesa plegable", { isNonEdible: true }), "equipment");

  const metaEq = ExpensesCalculator.getCategoryMeta("equipment");
  assert.equal(metaEq.accent, "#64748B");
  assert.equal(metaEq.tint, "#F8FAFC");
  const metaDrinks = ExpensesCalculator.getCategoryMeta("drinks");
  assert.equal(metaDrinks.accent, "#2563EB");
});

// ---------------------------------------------------------------------------
// 3. BringRecommender
// ---------------------------------------------------------------------------
let BringRecommender = null;
test("BringRecommender: module loads cleanly in Node.js", () => {
  BringRecommender = loadModule("bring_recommender.js");
  assert.ok(BringRecommender && typeof BringRecommender === "object");
  assert.equal(typeof BringRecommender.inferCategoryGroup, "function");
  assert.equal(typeof BringRecommender.suggestItemsForMember, "function");
});

test("BringRecommender: inferCategoryGroup supports all 5 unified categories including equipment", () => {
  assert.ok(BringRecommender, "BringRecommender must load");
  assert.equal(BringRecommender.inferCategoryGroup({ name: "Refresco Coca", isNonEdible: false }), "drinks");
  assert.equal(BringRecommender.inferCategoryGroup({ name: "Servilletas", kind: "additional" }), "basics");
  assert.equal(BringRecommender.inferCategoryGroup({ name: "Tacos al pastor", isNonEdible: false }), "food");
  assert.equal(BringRecommender.inferCategoryGroup({ name: "Catan", kind: "board_game" }), "fun");
  assert.equal(BringRecommender.inferCategoryGroup({ name: "Bocina portátil", isNonEdible: true }), "fun");
  assert.equal(BringRecommender.inferCategoryGroup({ name: "Mesa plegable", isNonEdible: true }), "equipment");
  assert.equal(BringRecommender.inferCategoryGroup({ name: "Hielera térmica", isNonEdible: true }), "equipment");
});

test("BringRecommender: suggests 1-2 unclaimed confirmed/basic items matching gapMxn, ignores proposed/rejected/claimed & $0 equipment when monetary items exist", () => {
  assert.ok(BringRecommender, "BringRecommender must load");

  const unclaimedItems = [
    { id: "prop_1", kind: "collab", collabId: 10, decisionStatus: "proposed", name: "Paella propuesta", estimatedCost: 450, isNonEdible: false, isCovered: false, isMine: false, categoryGroup: "food" },
    { id: "rej_1", kind: "collab", collabId: 11, decisionStatus: "rejected", name: "Algo rechazado", estimatedCost: 450, isNonEdible: false, isCovered: false, isMine: false, categoryGroup: "food" },
    { id: "canc_1", kind: "collab", collabId: 12, decisionStatus: "cancelled", name: "Algo cancelado", estimatedCost: 450, isNonEdible: false, isCovered: false, isMine: false, categoryGroup: "food" },
    { id: "cov_1", kind: "collab", collabId: 1, decisionStatus: "confirmed", name: "Refrescos ya cubiertos", estimatedCost: 220, isNonEdible: false, isCovered: true, isMine: false, remaining: 0, categoryGroup: "drinks" },
    { id: "mine_1", kind: "additional", collabId: null, name: "Hielo mío", estimatedCost: 200, isNonEdible: false, isCovered: false, isMine: true, categoryGroup: "drinks" },
    { id: "eq_0", kind: "collab", collabId: 1, decisionStatus: "confirmed", name: "Mesa plegable ($0)", estimatedCost: 0, isNonEdible: true, isCovered: false, isMine: false, categoryGroup: "fun" },
    { id: "hielo_ok", kind: "additional", collabId: null, name: "Bolsas de Hielo", estimatedCost: 200, isNonEdible: false, isCovered: false, isMine: false, remaining: 1, categoryGroup: "drinks" },
    { id: "botana_ok", kind: "collab", collabId: 1, decisionStatus: "confirmed", name: "Botanas variadas", estimatedCost: 250, isNonEdible: false, isCovered: false, isMine: false, remaining: 1, categoryGroup: "food" },
    { id: "caro_ok", kind: "collab", collabId: 1, decisionStatus: "confirmed", name: "Trompo gigante", estimatedCost: 1500, isNonEdible: false, isCovered: false, isMine: false, remaining: 1, categoryGroup: "food" }
  ];

  const res = BringRecommender.suggestItemsForMember({
    memberFinance: { fairShare: 650, effectiveSpend: 200 },
    unclaimedItems,
    maxSuggestions: 2
  });

  assert.equal(res.gapMxn, 450);
  assert.ok(Array.isArray(res.suggestions));
  assert.ok(res.suggestions.length >= 1 && res.suggestions.length <= 2, "Must propose 1-2 items");

  const suggestedIds = res.suggestions.map((s) => s.id);
  for (const forbidden of ["prop_1", "rej_1", "canc_1", "cov_1", "mine_1", "eq_0"]) {
    assert.ok(!suggestedIds.includes(forbidden), `Forbidden/ineligible item suggested: ${forbidden}`);
  }
  assert.ok(suggestedIds.includes("hielo_ok") && suggestedIds.includes("botana_ok"), "Should pick optimal $200 + $250 pair matching $450 gap");
});

test("BringRecommender: handles gapMxn === 0 and $0-only equipment fallback cleanly", () => {
  assert.ok(BringRecommender, "BringRecommender must load");

  const eqOnly = [
    { id: "eq_bocina", kind: "collab", collabId: 2, decisionStatus: "confirmed", name: "Bocina portátil", estimatedCost: 0, isNonEdible: true, isCovered: false, isMine: false, categoryGroup: "fun" },
    { id: "add_limon", kind: "additional", collabId: null, name: "Limones", estimatedCost: 80, isNonEdible: false, isCovered: false, isMine: false, categoryGroup: "food" }
  ];

  const zeroGapRes = BringRecommender.suggestItemsForMember({
    memberFinance: { fairShare: 500, effectiveSpend: 600 },
    unclaimedItems: eqOnly,
    maxSuggestions: 2
  });
  assert.equal(zeroGapRes.gapMxn, 0);
  assert.ok(zeroGapRes.suggestions.length >= 1 && zeroGapRes.suggestions.length <= 2);
  assert.equal(zeroGapRes.suggestions[0].id, "eq_bocina", "When gap is 0, should prefer $0 equipment support item");

  const gapWithOnlyZeroRes = BringRecommender.suggestItemsForMember({
    memberFinance: { fairShare: 500, effectiveSpend: 100 },
    unclaimedItems: [eqOnly[0]],
    maxSuggestions: 2
  });
  assert.equal(gapWithOnlyZeroRes.gapMxn, 400);
  assert.equal(gapWithOnlyZeroRes.suggestions.length, 1);
  assert.equal(gapWithOnlyZeroRes.suggestions[0].id, "eq_bocina");
});

// ---------------------------------------------------------------------------
// 4. OrganizeSchedule
// ---------------------------------------------------------------------------
let OrganizeSchedule = null;
test("OrganizeSchedule: module loads cleanly and defaults to false", () => {
  OrganizeSchedule = loadModule("organize_schedule.js");
  assert.ok(OrganizeSchedule && typeof OrganizeSchedule === "object");
  assert.deepEqual(OrganizeSchedule.SCHEDULE_STAGE_KEYS, ["stage1", "stage2", "stage2b", "stage3"]);
  assert.equal(OrganizeSchedule.isOrganizeScheduleMode(), false, "Organize mode MUST default to false");
  assert.equal(OrganizeSchedule.renderQuickControlsHtml(101, "stage1", SCHEDULE_BLOCKS_FIXTURE), "", "Controls HTML must be empty when mode is false");

  const offProps = OrganizeSchedule.getCardProps(101, "stage1");
  assert.equal(offProps.isOrganizeMode, false);
  assert.equal(offProps.draggable, false);
  assert.equal(offProps.showMoveControls, false);
});

test("OrganizeSchedule: toggles properly and renders quick controls with event.stopPropagation()", () => {
  assert.ok(OrganizeSchedule, "OrganizeSchedule must load");

  assert.equal(OrganizeSchedule.toggleOrganizeScheduleMode(), true);
  assert.equal(OrganizeSchedule.isOrganizeScheduleMode(), true);

  const onProps = OrganizeSchedule.getCardProps(101, "stage2");
  assert.equal(onProps.isOrganizeMode, true);
  assert.equal(onProps.draggable, true);
  assert.equal(onProps.showMoveControls, true);

  const html = OrganizeSchedule.renderQuickControlsHtml(101, "stage2", SCHEDULE_BLOCKS_FIXTURE);
  assert.equal(typeof html, "string");
  assert.ok(html.includes("↑") || html.includes("&#8593;") || html.includes("&uarr;"), "Controls must include ↑ button");
  assert.ok(html.includes("↓") || html.includes("&#8595;") || html.includes("&darr;"), "Controls must include ↓ button");
  assert.ok(html.includes("<select"), "Controls must include <select> block switcher");
  assert.ok(html.includes("stage1") && html.includes("stage2") && html.includes("stage2b") && html.includes("stage3"), "Controls must list all 4 schedule stages");

  const stopPropMatches = html.match(/event\.stopPropagation\(\)/g) || [];
  assert.ok(stopPropMatches.length >= 3, `Expected event.stopPropagation() on ↑, ↓, and <select>, found ${stopPropMatches.length}`);

  assert.equal(OrganizeSchedule.setOrganizeScheduleMode(false), false);
  assert.equal(OrganizeSchedule.isOrganizeScheduleMode(), false);
});

test("OrganizeSchedule: moveCollabToStage and reorderCollabInStage validate stages and update sortOrder cleanly", () => {
  assert.ok(OrganizeSchedule, "OrganizeSchedule must load");

  const collabs = [
    { id: 1, title: "A", stage: "stage1", approxTime: "15:30", sortOrder: 1, decisionStatus: "confirmed" },
    { id: 2, title: "B", stage: "stage1", approxTime: "16:00", sortOrder: 2, decisionStatus: "proposed" },
    { id: 3, title: "C", stage: "stage2", approxTime: "20:00", sortOrder: 1, decisionStatus: "confirmed" }
  ];

  // Reorder within stage1
  const upNoop = OrganizeSchedule.reorderCollabInStage(collabs, 1, -1);
  assert.equal(upNoop.changed, false, "Top item moving up must be a no-op");

  const moveDown = OrganizeSchedule.reorderCollabInStage(collabs, 1, +1);
  assert.equal(moveDown.changed, true);
  assert.ok(collabs[0].sortOrder > collabs[1].sortOrder, "Item 1 sortOrder must now follow Item 2");

  // Move across all 4 stages
  for (const target of ["stage2", "stage2b", "stage3", "stage1"]) {
    const mv = OrganizeSchedule.moveCollabToStage(collabs, 2, target, SCHEDULE_BLOCKS_FIXTURE);
    assert.equal(mv.changed, true, `Moving collab 2 to ${target} should succeed`);
    assert.equal(mv.stage, target);
    assert.equal(collabs[1].stage, target);
    const blk = SCHEDULE_BLOCKS_FIXTURE.find((b) => b.key === target);
    assert.equal(collabs[1].approxTime, blk.defaultTime);
  }

  // Invalid stage rejected
  const invalidMove = OrganizeSchedule.moveCollabToStage(collabs, 2, "stage_invalid", SCHEDULE_BLOCKS_FIXTURE);
  assert.equal(invalidMove.changed, false);
});

test("OrganizeSchedule: reorderCollabRelative supports intra-stage and cross-stage before/after/end and drag handle HTML", () => {
  assert.ok(OrganizeSchedule, "OrganizeSchedule must load");
  assert.equal(typeof OrganizeSchedule.reorderCollabRelative, "function");
  assert.equal(typeof OrganizeSchedule.renderDragHandleHtml, "function");

  OrganizeSchedule.setOrganizeScheduleMode(false);
  assert.equal(OrganizeSchedule.renderDragHandleHtml(101), "");
  OrganizeSchedule.setOrganizeScheduleMode(true);
  const handle = OrganizeSchedule.renderDragHandleHtml(101);
  assert.ok(handle.includes("org-drag-handle") && handle.includes('data-drag-collab-id="101"'));
  const xssHandle = OrganizeSchedule.renderDragHandleHtml(`id'"<script>`);
  assert.ok(!xssHandle.includes("<script>"));
  OrganizeSchedule.setOrganizeScheduleMode(false);

  const collabs = [
    { id: 1, title: "A", stage: "stage1", approxTime: "15:00", sortOrder: 10, decisionStatus: "confirmed" },
    { id: 2, title: "B", stage: "stage1", approxTime: "16:00", sortOrder: 20, decisionStatus: "confirmed" },
    { id: 3, title: "C", stage: "stage1", approxTime: "17:00", sortOrder: 30, decisionStatus: "confirmed" },
    { id: 4, title: "D", stage: "stage2", approxTime: "20:00", sortOrder: 10, decisionStatus: "confirmed" }
  ];

  // Intra-stage: move C before A -> [C, A, B]
  const r1 = OrganizeSchedule.reorderCollabRelative(collabs, 3, 1, "stage1", "before", SCHEDULE_BLOCKS_FIXTURE);
  assert.equal(r1.changed, true);
  assert.equal(collabs[2].approxTime, "17:00", "Same-stage reorder must preserve existing approxTime");
  assert.ok(collabs[2].sortOrder < collabs[0].sortOrder && collabs[0].sortOrder < collabs[1].sortOrder);

  // Intra-stage: move C after B -> [A, B, C]
  const r2 = OrganizeSchedule.reorderCollabRelative(collabs, 3, 2, "stage1", "after", SCHEDULE_BLOCKS_FIXTURE);
  assert.equal(r2.changed, true);
  assert.ok(collabs[0].sortOrder < collabs[1].sortOrder && collabs[1].sortOrder < collabs[2].sortOrder);

  // Cross-stage: move A before D in stage2 -> [A, D]
  const r3 = OrganizeSchedule.reorderCollabRelative(collabs, 1, 4, "stage2", "before", SCHEDULE_BLOCKS_FIXTURE);
  assert.equal(r3.changed, true);
  assert.equal(collabs[0].stage, "stage2");
  assert.equal(collabs[0].decisionStatus, "confirmed", "Confirmed status must persist across active stages");
  assert.equal(collabs[0].approxTime, "20:00", "Cross-stage drop must update approxTime to stage defaultTime");
  assert.ok(collabs[0].sortOrder < collabs[3].sortOrder);

  // Cross-stage end: move B to end of stage2 -> [A, D, B]
  const r4 = OrganizeSchedule.reorderCollabRelative(collabs, 2, null, "stage2", "end", SCHEDULE_BLOCKS_FIXTURE);
  assert.equal(r4.changed, true);
  assert.equal(collabs[1].stage, "stage2");
  assert.ok(collabs[3].sortOrder < collabs[1].sortOrder);

  // Self-drop no-op
  const selfDrop = OrganizeSchedule.reorderCollabRelative(collabs, 4, 4, "stage2", "before", SCHEDULE_BLOCKS_FIXTURE);
  assert.equal(selfDrop.changed, false);

  // Invalid stage rejected
  const badStage = OrganizeSchedule.reorderCollabRelative(collabs, 4, null, "bad_stage", "end", SCHEDULE_BLOCKS_FIXTURE);
  assert.equal(badStage.changed, false);
});

// ---------------------------------------------------------------------------
// 5. Gate 2 Adversarial Boundary & Regression Tests
// ---------------------------------------------------------------------------
test("Regression [ExpensesCalculator]: budgetOverrides set to 0 must NOT fall back to default estimate", () => {
  assert.ok(ExpensesCalculator, "ExpensesCalculator must load");
  const res = ExpensesCalculator.computeBudgetEstimate({
    collabs: [
      {
        id: 1,
        title: "Parrillada",
        category: "Comida y Bebida",
        decisionStatus: "confirmed",
        items: [{ id: "carne", name: "Arrachera", isNonEdible: false }]
      }
    ],
    additionals: [{ id: "add_hielo", name: "Hielo", isNonEdible: false }],
    activeCount: 4,
    budgetOverrides: { "collab:1:carne": 0, "add:add_hielo": 0 },
    expenses: []
  });
  assert.equal(res.estimatedTotal, 0, "0 override must remain 0 and not fall back to default estimate");
  assert.equal(res.estimatedPerPerson, 0);
});

test("Regression [ExpensesCalculator]: computeMinimumTransfers handles fractional centimos, 1-to-N, N-to-1, NaN, and 500 members", () => {
  assert.ok(ExpensesCalculator, "ExpensesCalculator must load");

  // Fractional 3-way split
  const fracTx = ExpensesCalculator.computeMinimumTransfers([
    { email: "a@x.com", name: "A", net: 200 / 3 },
    { email: "b@x.com", name: "B", net: -100 / 3 },
    { email: "c@x.com", name: "C", net: -100 / 3 }
  ]);
  assert.equal(fracTx.length, 2);
  assert.ok(fracTx.every((t) => Number.isInteger(t.amount) && t.amount >= 1));

  // NaN / negative zero / null entries
  assert.deepEqual(
    ExpensesCalculator.computeMinimumTransfers([
      null,
      { email: "nan@x.com", name: "NaN", net: NaN },
      { email: "neg0@x.com", name: "NegZero", net: -0 }
    ]),
    []
  );

  // 500-member conservation check
  const large = [];
  for (let i = 0; i < 250; i++) {
    large.push({ email: `c${i}@x.com`, name: `C${i}`, net: 100 + (i % 50) });
    large.push({ email: `d${i}@x.com`, name: `D${i}`, net: -(100 + (i % 50)) });
  }
  const largeTx = ExpensesCalculator.computeMinimumTransfers(large);
  assert.ok(largeTx.length <= 499);
  const netMap = new Map(large.map((m) => [m.email, m.net]));
  for (const t of largeTx) {
    netMap.set(t.fromEmail, netMap.get(t.fromEmail) + t.amount);
    netMap.set(t.toEmail, netMap.get(t.toEmail) - t.amount);
  }
  for (const [, rem] of netMap.entries()) {
    assert.equal(rem, 0);
  }
});

test("Regression [ExpensesCalculator]: computeMinimumTransfers must ignore non-finite Infinity/-Infinity without hanging", () => {
  const fs = require("fs");
  const vm = require("vm");
  const modPath = path.join(MODULES_DIR, "expenses_calculator.js");
  const code = fs.readFileSync(modPath, "utf8");
  const sandbox = { module: { exports: {} }, exports: {}, window: {} };
  sandbox.window = sandbox;

  const out = vm.runInNewContext(
    `${code}\nmodule.exports.computeMinimumTransfers([{ email: "a@x.com", name: "A", net: Infinity }, { email: "b@x.com", name: "B", net: -Infinity }]);`,
    sandbox,
    { timeout: 250 }
  );
  assert.ok(Array.isArray(out));
  for (const t of out) {
    assert.ok(Number.isFinite(t.amount), `Transfer amount must be finite, got ${t.amount}`);
  }
});

test("Regression [TitlesEngine]: escapes quotes/XSS in title IDs/hints and preserves uniqueness across 45 attendees with whitespace/case duplicates", () => {
  assert.ok(TitlesEngine, "TitlesEngine must load");
  const attendees = [
    { id: 1, name: "Titor", email: "TITORVC08@GMAIL.COM", attendance: "confirmed", customTitle: "  mente_maestra  " },
    { id: 2, name: "Other", email: "other@x.com", attendance: "confirmed", customTitle: "MENTE MAESTRA" }
  ];
  for (let i = 3; i <= 45; i++) {
    attendees.push({ id: i, name: `User ${i}`, email: `u${i}@x.com`, attendance: "pending" });
  }
  const qualifyingCtx = {
    attendees,
    collaborations: [
      {
        id: 1,
        title: "Plan",
        authorEmail: "titorvc08@gmail.com",
        stage: "stage1",
        decisionStatus: "confirmed",
        votes: ["titorvc08@gmail.com", "other@x.com"],
        items: [
          { id: "i1", name: "Arrachera", claimers: [{ email: "titorvc08@gmail.com" }] },
          { id: "i2", name: "Hielo", claimers: [{ email: "titorvc08@gmail.com" }] },
          { id: "i3", name: "Carbón", claimers: [{ email: "titorvc08@gmail.com" }] }
        ],
        reels: [
          { id: "r1", votes: ["titorvc08@gmail.com"] },
          { id: "r2", votes: ["titorvc08@gmail.com"] }
        ]
      }
    ]
  };
  const resolved = TitlesEngine.resolveUniqueEquippedTitles(attendees, qualifyingCtx);
  const labels = Object.values(resolved.equippedByEmail).map((t) => t.label);
  assert.equal(labels.length, attendees.length);
  assert.equal(new Set(labels).size, attendees.length);
  assert.equal(resolved.equippedByEmail["titorvc08@gmail.com"].label, "Mente Maestra");

  const xssHtml = TitlesEngine.renderTitleSelectorHtml(
    { id: 99, name: `<img src=x onerror="alert(1)">`, email: "x@x.com" },
    [{ id: "id'\"<script>", label: "Safe <script>", branch: "org", branchLabel: "Org", rarity: "especial", rarityRank: 2, hint: `" onmouseover="alert(1)` }],
    {},
    ""
  );
  assert.ok(!xssHtml.includes("<script>"));
  assert.ok(!xssHtml.includes(`" onmouseover="alert(1)`));
});

test("Regression [BringRecommender]: gapMxn smaller than cheapest item and partial targetQty claimers", () => {
  assert.ok(BringRecommender, "BringRecommender must load");
  const res = BringRecommender.suggestItemsForMember({
    memberFinance: { fairShare: 120, effectiveSpend: 100 },
    unclaimedItems: [
      { id: "full", kind: "additional", name: "Full", estimatedCost: 100, targetQty: 2, claimers: [{ name: "A" }, { name: "B" }] },
      { id: "part", kind: "additional", name: "Limones", estimatedCost: 110, targetQty: 2, claimers: [{ name: "A" }] },
      { id: "noned_cost", kind: "collab_item", collabId: 1, decisionStatus: "confirmed", name: "Mesa", estimatedCost: 500, isNonEdible: true }
    ],
    maxSuggestions: 2
  });
  assert.equal(res.gapMxn, 20);
  assert.equal(res.suggestions.length, 1);
  assert.equal(res.suggestions[0].id, "part");
});

test("Regression [OrganizeSchedule]: ignores cancelled siblings on reorder bounds and escapes string collabId", () => {
  assert.ok(OrganizeSchedule, "OrganizeSchedule must load");
  OrganizeSchedule.setOrganizeScheduleMode(true);
  const collabs = [
    { id: "id'\"<script>", title: "First", stage: "stage1", sortOrder: 10, decisionStatus: "confirmed" },
    { id: 2, title: "LastActive", stage: "stage1", sortOrder: 20, decisionStatus: "confirmed" },
    { id: 3, title: "Cancelled", stage: "stage1", sortOrder: 30, decisionStatus: "cancelled" }
  ];
  assert.equal(OrganizeSchedule.reorderCollabInStage(collabs, 2, +1).changed, false);
  assert.equal(OrganizeSchedule.reorderCollabInStage(collabs, 3, -1).changed, false);
  const html = OrganizeSchedule.renderQuickControlsHtml("id'\"<script>", "stage1", SCHEDULE_BLOCKS_FIXTURE);
  assert.ok(!html.includes("<script>"));
  OrganizeSchedule.setOrganizeScheduleMode(false);
});

// ---------------------------------------------------------------------------
// 6. BotttsParts SVG Library
// ---------------------------------------------------------------------------
test("BotttsParts: window.BOTTTS_LIBRARY loads cleanly in Node vm and meets expanded v6.2 category minimums", () => {
  const fs = require("fs");
  const vm = require("vm");
  const botttsPath = path.resolve(__dirname, "..", "js", "bottts_parts.js");
  const code = fs.readFileSync(botttsPath, "utf8");
  const sandbox = { window: {} };
  sandbox.window = sandbox;
  vm.runInNewContext(code, sandbox, { timeout: 1000 });

  const lib = sandbox.window.BOTTTS_LIBRARY;
  const extra = sandbox.window.BOTTTS_EXTRA_KEYS;
  assert.ok(lib && typeof lib === "object", "BOTTTS_LIBRARY must be defined on window");
  assert.ok(extra && typeof extra === "object", "BOTTTS_EXTRA_KEYS must be defined on window");

  const minCounts = {
    face: 22,
    eyes: 36,
    mouth: 30,
    top: 27,
    sides: 23,
    texture: 24,
    accessory: 26,
    bg: 14
  };

  for (const [cat, minCount] of Object.entries(minCounts)) {
    assert.ok(lib[cat] && typeof lib[cat] === "object", `Missing category ${cat} in BOTTTS_LIBRARY`);
    const keys = Object.keys(lib[cat]);
    assert.ok(keys.length >= minCount, `Category ${cat} expected >= ${minCount} parts, got ${keys.length}`);
    assert.ok(Array.isArray(extra[cat]) && extra[cat].length >= 6, `BOTTTS_EXTRA_KEYS.${cat} must list added keys`);
    for (const ek of extra[cat]) {
      assert.ok(Object.prototype.hasOwnProperty.call(lib[cat], ek), `BOTTTS_EXTRA_KEYS.${cat} references missing key: ${ek}`);
    }
    for (const [k, svg] of Object.entries(lib[cat])) {
      assert.ok(typeof svg === "string" && svg.includes("<") && svg.includes(">"), `Invalid SVG markup for ${cat}.${k}`);
      assert.ok(!/mesa plegable/i.test(svg), `Forbidden string found in ${cat}.${k}`);
      if (cat === "face" || cat === "bg") {
        if (/\sid="/.test(svg)) {
          assert.ok(svg.includes("{{UID}}"), `SVG with id attribute in ${cat}.${k} must scope IDs with {{UID}}`);
        }
      }
      if (extra[cat].includes(k)) {
        assert.ok(svg.includes("{{PRI}}") || svg.includes("{{SEC}}"), `Expanded SVG ${cat}.${k} must use {{PRI}}/{{SEC}} placeholders`);
      }
    }
  }
});

// ---------------------------------------------------------------------------
// Summary
// ---------------------------------------------------------------------------
console.log(`\nSummary: ${results.passed} passed, ${results.failed} failed.`);
if (results.failed > 0) {
  process.exitCode = 1;
}
