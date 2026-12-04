(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.PosadaModules = root.PosadaModules || {};
    root.PosadaModules.BringRecommender = api;
  }
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this), function (root) {
  "use strict";

  const VALID_UNIFIED_GROUPS = ["drinks", "basics", "food", "fun", "equipment"];
  const FUN_GROUP_REGEX = /juego|skull|mind|isaac|codenames|dnup|splendor|catan|dixit|monopoly|cartas|baraja|jenga|uno\b|torneo|reta|beer\s*pong|smash|mario|nintendo|switch|consola|control|mando|karaoke|m[uú]sica|playlist|\bdj\b|bocina|sonido|pel[ií]cula|cine|fogata|reel|din[aá]mica|pi[ñn]ata|premio|castigo/i;
  const DRINKS_GROUP_REGEX = /hielo|refresco|coca|soda|cerveza|chela|alcohol|ron\b|tequila|mezcal|vodka|vino|michelada|agua|bebida|jugo|horchata|jamaica|coctel/i;
  const BASICS_GROUP_REGEX = /plato|cubierto|servilleta|basura|desechable|carb[oó]n|encendedor|salsa|lim[oó]n|\bsal\b/i;

  function inferCategoryGroup(item) {
    if (!item || typeof item !== "object") return "food";
    const expCalc = root && root.PosadaModules && root.PosadaModules.ExpensesCalculator;
    if (expCalc && typeof expCalc.classifyUnifiedCategory === "function") {
      const hasKnownMeta = Boolean(
        item.categoryKey ||
        item.categoryGroup ||
        item.group ||
        item.kind ||
        item.sourceType ||
        item.isNonEdible !== undefined ||
        item.nonEdible !== undefined ||
        item.isBasic !== undefined ||
        item.collabCategory ||
        item.category
      );
      if (hasKnownMeta || item.name) {
        const res = expCalc.classifyUnifiedCategory(item, {
          sourceType: item.sourceType || item.kind || "",
          collabCategory: item.collabCategory || item.category || "",
          isNonEdible: item.isNonEdible !== undefined ? Boolean(item.isNonEdible) : (item.nonEdible !== undefined ? Boolean(item.nonEdible) : undefined),
          isBasic: Boolean(item.isBasic)
        });
        if (VALID_UNIFIED_GROUPS.includes(res)) return res;
      }
    }

    const isNonEdible = Boolean(item.isNonEdible ?? item.nonEdible ?? false);
    const explicit = String(item.categoryKey || item.categoryGroup || item.group || "").trim().toLowerCase();
    if (VALID_UNIFIED_GROUPS.includes(explicit)) {
      if (!isNonEdible || explicit === "fun" || explicit === "equipment") {
        return explicit;
      }
    }

    const kind = String(item.sourceType || item.kind || "").toLowerCase();
    const name = String(item.name || "");
    if (kind === "board_game" || FUN_GROUP_REGEX.test(name)) return "fun";
    if (isNonEdible) return "equipment";
    if (DRINKS_GROUP_REGEX.test(name)) return "drinks";
    if (kind === "additional" || item.isBasic || BASICS_GROUP_REGEX.test(name)) return "basics";
    return "food";
  }

  function isEssentialGroup(group) {
    return group === "drinks" || group === "food" || group === "basics";
  }

  function essentialWeight(group) {
    if (group === "drinks") return 3;
    if (group === "food") return 2;
    if (group === "basics") return 2;
    return 0;
  }

  function normalizeCandidate(item) {
    const isNonEdible = Boolean(item.isNonEdible ?? item.nonEdible ?? false);
    const rawCost = Number(item.estimatedCost ?? item.effectiveEstimate ?? 0);
    const estimatedCost = isNonEdible ? 0 : Math.max(0, Math.round(Number.isFinite(rawCost) ? rawCost : 0));
    const categoryGroup = inferCategoryGroup(item);

    return {
      id: item.id !== undefined ? item.id : item.itemId,
      kind: item.kind || (item.collabId ? "collab_item" : "additional"),
      collabId: item.collabId !== undefined ? item.collabId : null,
      name: String(item.name || ""),
      sourceTitle: String(item.sourceTitle || (item.kind === "additional" ? "Básico seguro" : "")),
      timeTag: String(item.timeTag || ""),
      estimatedCost,
      isNonEdible,
      categoryGroup
    };
  }

  function isEligibleUnclaimedItem(item) {
    if (!item || typeof item !== "object") return false;
    if (item.isCovered === true) return false;
    if (item.isMine === true) return false;
    if (item.remaining !== undefined && Number(item.remaining) <= 0) return false;

    if (Array.isArray(item.claimers) && item.claimers.length > 0) {
      if (item.remaining === 0) return false;
      if (item.remaining === undefined) {
        if (item.targetQty !== undefined) {
          const tq = Math.max(1, Number(item.targetQty) || 1);
          if (item.claimers.length >= tq) return false;
        } else {
          return false;
        }
      }
    }

    if (item.decisionStatus !== undefined && item.decisionStatus !== null && item.decisionStatus !== "") {
      if (item.decisionStatus !== "confirmed") return false;
    }

    return true;
  }

  function buildMonetaryReason(item, gapMxn) {
    const cat = item.categoryGroup;
    const catLabel =
      cat === "drinks"
        ? "bebida/hielo esencial"
        : (cat === "basics"
          ? "básico necesario"
          : (cat === "food"
            ? "comida confirmada"
            : (cat === "equipment" ? "equipo/logística" : "insumo")));
    if (item.estimatedCost >= gapMxn * 0.7 && item.estimatedCost <= gapMxn * 1.2) {
      return `Cubre casi exacto tu diferencia (~$${item.estimatedCost} MXN · ${catLabel})`;
    }
    return `Acerca tu aporte a la cuota justa (~$${item.estimatedCost} MXN · ${catLabel})`;
  }

  function suggestItemsForMember(params = {}) {
    const {
      memberFinance = {},
      unclaimedItems = [],
      maxSuggestions = 2
    } = params || {};

    const fairShare = Math.max(0, Math.round(Number(memberFinance?.fairShare ?? memberFinance?.referenceShare ?? 0) || 0));
    const currentTotal = Math.max(0, Math.round(Number(memberFinance?.effectiveSpend ?? memberFinance?.estimatedCost ?? 0) || 0));
    const gapMxn = Math.max(0, Math.round(fairShare - currentTotal));
    const limit = Math.max(1, Number(maxSuggestions) || 2);

    const eligible = (Array.isArray(unclaimedItems) ? unclaimedItems : [])
      .filter(isEligibleUnclaimedItem)
      .map(normalizeCandidate);

    if (eligible.length === 0) {
      return {
        gapMxn,
        fairShare,
        currentTotal,
        suggestions: []
      };
    }

    const monetaryPool = eligible.filter((it) => !it.isNonEdible && it.estimatedCost > 0);
    const supportPool = eligible.filter((it) => it.isNonEdible || it.estimatedCost === 0);

    let chosen = [];

    if (gapMxn > 0) {
      if (monetaryPool.length > 0) {
        // Evaluar ítems individuales y pares (si limit >= 2)
        const subsets = [];

        monetaryPool.forEach((it) => {
          subsets.push([it]);
        });

        if (limit >= 2 && monetaryPool.length >= 2) {
          for (let i = 0; i < monetaryPool.length; i++) {
            for (let j = i + 1; j < monetaryPool.length; j++) {
              subsets.push([monetaryPool[i], monetaryPool[j]]);
            }
          }
        }

        const scoreSubset = (items) => {
          const sumCost = items.reduce((acc, x) => acc + x.estimatedCost, 0);
          const diff = Math.abs(gapMxn - sumCost);
          const maxOk = gapMxn * 1.35;
          const overshootPenalty = sumCost > maxOk ? (sumCost - maxOk) * 2.5 + 120 : 0;
          const essBoost = items.reduce((acc, x) => acc + (isEssentialGroup(x.categoryGroup) ? 25 : 0) + essentialWeight(x.categoryGroup) * 4, 0);
          // Ligera preferencia por menos ítems en empate exacto
          const countTie = items.length * 1;
          return diff + overshootPenalty - essBoost + countTie;
        };

        subsets.sort((a, b) => {
          const sa = scoreSubset(a);
          const sb = scoreSubset(b);
          if (Math.abs(sa - sb) > 1e-6) return sa - sb;
          const essA = a.reduce((acc, x) => acc + essentialWeight(x.categoryGroup), 0);
          const essB = b.reduce((acc, x) => acc + essentialWeight(x.categoryGroup), 0);
          if (essB !== essA) return essB - essA;
          return a.length - b.length;
        });

        chosen = subsets[0].slice(0, limit).map((it) => ({
          ...it,
          reason: buildMonetaryReason(it, gapMxn)
        }));
      } else {
        // Fallback a apoyo $0 MXN si no hay consumibles con costo sin asignar
        const sortedSupport = [...supportPool].sort((a, b) => essentialWeight(b.categoryGroup) - essentialWeight(a.categoryGroup));
        chosen = sortedSupport.slice(0, limit).map((it) => ({
          ...it,
          reason: "Apoyo de equipo/logística ($0 MXN)"
        }));
      }
    } else {
      // gapMxn === 0: preferir apoyo $0 / equipo primero, o el consumible esencial de menor costo
      const sortedSupport = [...supportPool].sort((a, b) => essentialWeight(b.categoryGroup) - essentialWeight(a.categoryGroup));
      const sortedMonetaryLow = [...monetaryPool].sort((a, b) => {
        const ew = essentialWeight(b.categoryGroup) - essentialWeight(a.categoryGroup);
        if (ew !== 0 && Math.abs(a.estimatedCost - b.estimatedCost) <= 60) return ew;
        return a.estimatedCost - b.estimatedCost;
      });
      const combined = [...sortedSupport, ...sortedMonetaryLow];
      chosen = combined.slice(0, limit).map((it) => ({
        ...it,
        reason: "Ya cubriste tu cuota · Apoyo voluntario"
      }));
    }

    return {
      gapMxn,
      fairShare,
      currentTotal,
      suggestions: chosen
    };
  }

  return {
    inferCategoryGroup,
    suggestItemsForMember
  };
});
