(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.PosadaModules = root.PosadaModules || {};
    root.PosadaModules.ExpensesCalculator = api;
  }
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this), function () {
  "use strict";

  const NON_EDIBLE_REGEX = /laptop|computadora|pc|macbook|equipo\s*de\s*sonido|bocina|parlante|altavoz|audio|amplificador|mezcladora|controlador|\bdj\b|tornamesa|micr[oó]fono|proyector|pantalla|televisi[oó]n|\btv\b|monitor|nintendo|switch|playstation|\bps[45]\b|xbox|consola|control(es)?|mando(s)?|joystick|cable|hdmi|rca|extensi[oó]n|multicontacto|regulador|cargador|adaptador|hielera|silla|mesa|toldo|sombrilla|asador|parrilla|pinzas|juego\s*de\s*mesa|skull\s*king|the\s*mind|isaac|codenames|dnup|splendor|catan|dixit|monopoly|cartas|baraja|jenga|uno\b|pelota|bal[oó]n|c[aá]mara|tripi[eé]|l[aá]mpara|linterna|ventilador|cobija|sleeping|tienda\s*de\s*campa[ñn]a|toalla|yeti|termo|guitarra|instrumento|montaje|armado|armar|instalaci[oó]n|instalar|coordinaci[oó]n|coordinar|organizaci[oó]n|organizar|log[ií]stica|acomodo|acomodar|limpieza|limpiar|recoger|set\s*up|setup|participaci[oó]n|participar|inscripci[oó]n|inscribir|jugar|jugador|retas?|torneo|competir|moderador|\bhost\b|anfitri[oó]n|[aá]rbitro|juez|animaci[oó]n|animador|din[aá]mica|castigo|votaci[oó]n|asistencia|presencia|apoyo|ayuda|staff|playlist|m[uú]sica|iluminaci[oó]n|luces|bracket|llave|marcador|puntaje|registro/i;

  function defaultIsNonEdible(itemOrName) {
    if (!itemOrName) return false;
    if (typeof itemOrName === "object") {
      if (itemOrName.isNonEdible === true) return true;
      if (itemOrName.isNonEdible === false) return false;
      return NON_EDIBLE_REGEX.test(itemOrName.name || "");
    }
    return NON_EDIBLE_REGEX.test(String(itemOrName));
  }

  function defaultEstimateCost(itemOrName) {
    if (defaultIsNonEdible(itemOrName)) return 0;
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

  function getItemOverrideKey(sourceType, collabIdOrNull, itemId) {
    const cleanItemId = String(itemId == null ? "" : itemId);
    if (sourceType === "collab" && collabIdOrNull !== null && collabIdOrNull !== undefined && collabIdOrNull !== "") {
      return `collab:${String(collabIdOrNull)}:${cleanItemId}`;
    }
    return `add:${cleanItemId}`;
  }

  const UNIFIED_CATEGORIES = [
    { key: "drinks",    label: "Bebidas",                    accent: "#2563EB", tint: "#EFF6FF", border: "#BFDBFE" },
    { key: "basics",    label: "Esenciales / Básicos",       accent: "#16A34A", tint: "#F0FDF4", border: "#BBF7D0" },
    { key: "food",      label: "Comida / Parrilla",          accent: "#D97706", tint: "#FFFBEB", border: "#FDE68A" },
    { key: "fun",       label: "Juegos / Ambiente / Música", accent: "#7C3AED", tint: "#F5F3FF", border: "#DDD6FE" },
    { key: "equipment", label: "Equipo / Logística ($0)",    accent: "#64748B", tint: "#F8FAFC", border: "#CBD5E1" }
  ];

  const UNIFIED_CATEGORIES_MAP = UNIFIED_CATEGORIES.reduce((acc, cat) => {
    acc[cat.key] = cat;
    return acc;
  }, {});

  const FUN_CATEGORY_REGEX = /juego|skull|mind|isaac|codenames|dnup|splendor|catan|dixit|monopoly|cartas|baraja|jenga|uno\b|torneo|reta|beer\s*pong|smash|mario|nintendo|switch|consola|control|mando|karaoke|m[uú]sica|playlist|\bdj\b|bocina|sonido|pel[ií]cula|cine|fogata|reel|din[aá]mica|pi[ñn]ata|premio|castigo/i;
  const DRINKS_CATEGORY_REGEX = /hielo|refresco|coca|soda|cerveza|chela|alcohol|ron\b|tequila|mezcal|vodka|vino|michelada|agua|bebida|jugo|horchata|jamaica|coctel/i;
  const BASICS_CATEGORY_REGEX = /plato|cubierto|servilleta|basura|desechable|carb[oó]n|encendedor|salsa|lim[oó]n|\bsal\b/i;
  const FOOD_CATEGORY_REGEX = /carne|arrachera|rib|sirloin|bistec|costilla|pollo|pechuga|pizza|hamburguesa|taco|ceviche|camar[oó]n|pescado|pulpo|pasta|lasa[ñn]a|alita|cochinita|pastor|salchicha|chorizo|chistorra|tocino|botana|papa|totopo|dorito|sabrita|cacahuate|guacamole|queso|pan|bollo|tortilla|postre|pastel|brownie|galleta|helado|verdura|lechuga|tomate|jitomate|cebolla|aguacate|cilantro|comida|parrilla|asada/i;

  function getCategoryMeta(catKey) {
    const key = String(catKey || "").trim().toLowerCase();
    const meta = UNIFIED_CATEGORIES_MAP[key] || UNIFIED_CATEGORIES_MAP.fun;
    return { ...meta };
  }

  function classifyUnifiedCategory(itemOrName, opts) {
    const options = opts && typeof opts === "object" ? opts : {};
    const isObj = itemOrName && typeof itemOrName === "object";
    const rawName = isObj ? (itemOrName.name || itemOrName.title || "") : (itemOrName || "");
    const n = String(rawName).trim();

    const sourceType = String(
      options.sourceType || (isObj ? (itemOrName.sourceType || itemOrName.kind || "") : "")
    ).toLowerCase();
    const collabCategory = String(
      options.collabCategory || (isObj ? (itemOrName.collabCategory || itemOrName.category || "") : "")
    ).toLowerCase();
    const isBasic = Boolean(options.isBasic ?? (isObj ? itemOrName.isBasic : false));

    const hasExplicitNonEdible =
      options.isNonEdible !== undefined ||
      (isObj && (itemOrName.isNonEdible !== undefined || itemOrName.nonEdible !== undefined));
    const isNonEdible = hasExplicitNonEdible
      ? Boolean(options.isNonEdible ?? (isObj ? (itemOrName.isNonEdible ?? itemOrName.nonEdible) : false))
      : defaultIsNonEdible(rawName);

    const explicitKey = String(
      options.categoryKey ||
      options.categoryGroup ||
      (isObj ? (itemOrName.categoryKey || itemOrName.categoryGroup || itemOrName.group || "") : "")
    ).trim().toLowerCase();

    if (UNIFIED_CATEGORIES_MAP[explicitKey]) {
      if (!isNonEdible || explicitKey === "fun" || explicitKey === "equipment") {
        return explicitKey;
      }
    }

    if (sourceType === "board_game" || FUN_CATEGORY_REGEX.test(n)) {
      return "fun";
    }
    if (isNonEdible) {
      return "equipment";
    }
    if (DRINKS_CATEGORY_REGEX.test(n)) {
      return "drinks";
    }
    if (sourceType === "additional" || isBasic || BASICS_CATEGORY_REGEX.test(n)) {
      return "basics";
    }
    if (collabCategory.includes("comida") || collabCategory.includes("bebida") || FOOD_CATEGORY_REGEX.test(n)) {
      return "food";
    }
    return "fun";
  }

  function finiteNumber(value, fallback = 0) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  function computeBudgetEstimate(params = {}) {
    const {
      collabs = [],
      additionals = [],
      activeCount = 1,
      budgetOverrides = {},
      expenses = [],
      isNonEdibleFn = null,
      estimateCostFn = null
    } = params || {};

    const checkNonEdible = typeof isNonEdibleFn === "function" ? isNonEdibleFn : defaultIsNonEdible;
    const estimateCost = typeof estimateCostFn === "function" ? estimateCostFn : defaultEstimateCost;
    const overrides = budgetOverrides && typeof budgetOverrides === "object" ? budgetOverrides : {};

    const categories = UNIFIED_CATEGORIES.map((meta) => ({
      ...meta,
      estimated: 0,
      real: 0,
      items: []
    }));
    const catByKey = categories.reduce((acc, cat) => {
      acc[cat.key] = cat;
      return acc;
    }, {});

    const keyToCategory = {};
    const rawIdToCategory = {};

    const resolveEffective = (overrideKey, item, forceNonEdible = false) => {
      const isNonEdible = forceNonEdible || Boolean(checkNonEdible(item));
      const defaultEstimate = isNonEdible ? 0 : Math.max(0, Math.round(finiteNumber(estimateCost(item), 0)));
      let overrideAmount = null;
      if (Object.prototype.hasOwnProperty.call(overrides, overrideKey)) {
        const val = Number(overrides[overrideKey]);
        if (Number.isFinite(val) && val >= 0) overrideAmount = Math.round(val);
      } else if (item && item.id !== undefined && Object.prototype.hasOwnProperty.call(overrides, item.id)) {
        const val = Number(overrides[item.id]);
        if (Number.isFinite(val) && val >= 0) overrideAmount = Math.round(val);
      }
      const effectiveEstimate = isNonEdible ? 0 : (overrideAmount !== null ? overrideAmount : defaultEstimate);
      return { isNonEdible, defaultEstimate, overrideAmount, effectiveEstimate };
    };

    (Array.isArray(collabs) ? collabs : []).forEach((c) => {
      if (!c || c.decisionStatus !== "confirmed") return;

      (Array.isArray(c.items) ? c.items : []).forEach((it) => {
        if (!it) return;
        const overrideKey = getItemOverrideKey("collab", c.id, it.id);
        const { isNonEdible, defaultEstimate, overrideAmount, effectiveEstimate } = resolveEffective(overrideKey, it, false);
        const claimers = getItemClaimers(it);
        const isCovered = claimers.length > 0;
        const catKey = classifyUnifiedCategory(it, {
          sourceType: "collab_item",
          collabCategory: c.category,
          isNonEdible
        });
        const cat = catByKey[catKey] || catByKey.fun;

        cat.estimated += effectiveEstimate;
        cat.items.push({
          overrideKey,
          id: it.id,
          name: it.name || "",
          sourceTitle: c.title || "",
          isNonEdible,
          defaultEstimate,
          overrideAmount,
          effectiveEstimate,
          isCovered
        });
        keyToCategory[overrideKey] = cat;
        if (it.id !== undefined && it.id !== null && !rawIdToCategory[String(it.id)]) {
          rawIdToCategory[String(it.id)] = cat;
        }
      });

      (Array.isArray(c.boardGames) ? c.boardGames : []).forEach((bg) => {
        if (!bg) return;
        const overrideKey = getItemOverrideKey("collab", c.id, bg.id);
        const isCovered = Boolean(bg.ownerName || bg.ownerEmail);
        const cat = catByKey.fun;
        cat.items.push({
          overrideKey,
          id: bg.id,
          name: bg.name || "",
          sourceTitle: c.title || "",
          isNonEdible: true,
          defaultEstimate: 0,
          overrideAmount: null,
          effectiveEstimate: 0,
          isCovered
        });
        keyToCategory[overrideKey] = cat;
        if (bg.id !== undefined && bg.id !== null && !rawIdToCategory[String(bg.id)]) {
          rawIdToCategory[String(bg.id)] = cat;
        }
      });
    });

    (Array.isArray(additionals) ? additionals : []).forEach((add) => {
      if (!add) return;
      const overrideKey = getItemOverrideKey("add", null, add.id);
      const { isNonEdible, defaultEstimate, overrideAmount, effectiveEstimate } = resolveEffective(overrideKey, add, false);
      const claimers = getItemClaimers(add);
      const targetQty = Math.max(1, finiteNumber(add.targetQty, 1) || 1);
      const isCovered = claimers.length >= targetQty;
      const catKey = classifyUnifiedCategory(add, {
        sourceType: "additional",
        collabCategory: "",
        isNonEdible,
        isBasic: true
      });
      const cat = catByKey[catKey] || catByKey.basics;

      cat.estimated += effectiveEstimate;
      cat.items.push({
        overrideKey,
        id: add.id,
        name: add.name || "",
        sourceTitle: "Básicos de Casa",
        isNonEdible,
        defaultEstimate,
        overrideAmount,
        effectiveEstimate,
        isCovered
      });
      keyToCategory[overrideKey] = cat;
      if (add.id !== undefined && add.id !== null && !rawIdToCategory[String(add.id)]) {
        rawIdToCategory[String(add.id)] = cat;
      }
    });

    let realCommunityTotal = 0;
    let realPersonalTotal = 0;
    let unlinkedRealTotal = 0;

    (Array.isArray(expenses) ? expenses : []).forEach((exp) => {
      if (!exp) return;
      const amt = Math.round(finiteNumber(exp.amount, 0));
      if (exp.type === "personal") {
        realPersonalTotal += amt;
        return;
      }
      realCommunityTotal += amt;
      const linked = exp.linkedItemId ? String(exp.linkedItemId).trim() : "";
      const matchedCat = linked ? (keyToCategory[linked] || rawIdToCategory[linked] || null) : null;
      if (matchedCat) {
        matchedCat.real += amt;
      } else {
        unlinkedRealTotal += amt;
      }
    });

    const estimatedTotal = categories.reduce((acc, c) => acc + c.estimated, 0);
    const safeActive = Math.max(1, finiteNumber(activeCount, 1) || 1);
    const estimatedPerPerson = Math.round(estimatedTotal / safeActive);
    const realCommunityPerPerson = Math.round(realCommunityTotal / safeActive);
    const varianceMxn = realCommunityTotal - estimatedTotal;

    return {
      estimatedTotal,
      estimatedPerPerson,
      realCommunityTotal,
      realPersonalTotal,
      unlinkedRealTotal,
      realCommunityPerPerson,
      varianceMxn,
      activeCount: safeActive,
      breakdownByCategory: categories
    };
  }

  function computeMinimumTransfers(memberBalances = []) {
    if (!Array.isArray(memberBalances) || memberBalances.length === 0) return [];

    const creditors = [];
    const debtors = [];

    memberBalances.forEach((entry) => {
      if (!entry || entry.declined === true || entry.tierKey === "declined") return;
      const rawNet = entry.net !== undefined ? entry.net : (entry.balance !== undefined ? entry.balance : 0);
      const net = finiteNumber(rawNet, 0);
      const email = String(entry.email || (entry.user && entry.user.email) || "").trim();
      const name = String(entry.name || (entry.user && entry.user.name) || email || "Asistente").trim();

      if (net > 1) {
        creditors.push({ email, name, rem: net });
      } else if (net < -1) {
        debtors.push({ email, name, rem: -net });
      }
    });

    if (creditors.length === 0 || debtors.length === 0) return [];

    const sortByRemDesc = (a, b) => {
      if (Math.abs(b.rem - a.rem) > 1e-6) return b.rem - a.rem;
      const nCmp = a.name.localeCompare(b.name);
      return nCmp !== 0 ? nCmp : a.email.localeCompare(b.email);
    };

    creditors.sort(sortByRemDesc);
    debtors.sort(sortByRemDesc);

    const transfers = [];
    let ci = 0;
    let di = 0;

    while (ci < creditors.length && di < debtors.length) {
      const cred = creditors[ci];
      const debt = debtors[di];

      if (!Number.isFinite(cred.rem) || cred.rem < 1) {
        ci += 1;
        continue;
      }
      if (!Number.isFinite(debt.rem) || debt.rem < 1) {
        di += 1;
        continue;
      }

      const amount = Math.round(Math.min(cred.rem, debt.rem));
      if (!Number.isFinite(amount) || amount < 1) {
        if (cred.rem <= debt.rem) ci += 1;
        else di += 1;
        continue;
      }

      transfers.push({
        fromEmail: debt.email,
        fromName: debt.name,
        toEmail: cred.email,
        toName: cred.name,
        amount
      });

      cred.rem -= amount;
      debt.rem -= amount;

      if (cred.rem < 1) ci += 1;
      if (debt.rem < 1) di += 1;
    }

    return transfers;
  }

  function formatSettlementText(estimate = {}, transfers = [], fairShare = 0) {
    const estTotal = Math.round(finiteNumber(estimate && estimate.estimatedTotal, 0));
    const realComm = Math.round(finiteNumber(estimate && estimate.realCommunityTotal, 0));
    const realPers = Math.round(finiteNumber(estimate && estimate.realPersonalTotal, 0));
    const share = Math.round(finiteNumber(fairShare, 0));

    const lines = [
      "POSADA CHELEM 2026 — CUENTAS Y LIQUIDACIÓN",
      "",
      `• Estimado planeado: $${estTotal} MXN`,
      `• Gasto comunitario real: $${realComm} MXN`,
      `• Gastos personales (no entran a cuota): $${realPers} MXN`,
      `• Cuota justa por persona: $${share} MXN`,
      "",
      "Transferencias para liquidar:"
    ];

    if (Array.isArray(transfers) && transfers.length > 0) {
      transfers.forEach((t) => {
        const amt = Math.round(finiteNumber(t && t.amount, 0));
        if (amt >= 1) {
          lines.push(`• ${t.fromName} -> ${t.toName}: $${amt} MXN`);
        }
      });
    } else {
      lines.push("Todo al día: sin transferencias pendientes.");
    }

    return lines.join("\n");
  }

  return {
    UNIFIED_CATEGORIES,
    getCategoryMeta,
    classifyUnifiedCategory,
    getItemOverrideKey,
    computeBudgetEstimate,
    computeMinimumTransfers,
    formatSettlementText,
    defaultIsNonEdible,
    defaultEstimateCost
  };
});
