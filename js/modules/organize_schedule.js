(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.PosadaModules = root.PosadaModules || {};
    root.PosadaModules.OrganizeSchedule = api;
  }
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this), function () {
  "use strict";

  const SCHEDULE_STAGE_KEYS = ["stage1", "stage2", "stage2b", "stage3"];

  const DEFAULT_SCHEDULE_BLOCKS = [
    { key: "stage1",  dayShort: "Sáb", moment: "Tarde",     defaultTime: "15:30" },
    { key: "stage2",  dayShort: "Sáb", moment: "Noche",     defaultTime: "20:00" },
    { key: "stage2b", dayShort: "Sáb", moment: "Trasnoche", defaultTime: "23:00" },
    { key: "stage3",  dayShort: "Dom", moment: "Mañana",    defaultTime: "10:30" }
  ];

  let _organizeScheduleMode = false;

  function isOrganizeScheduleMode() {
    return Boolean(_organizeScheduleMode);
  }

  function setOrganizeScheduleMode(enabled) {
    _organizeScheduleMode = Boolean(enabled);
    return _organizeScheduleMode;
  }

  function toggleOrganizeScheduleMode() {
    _organizeScheduleMode = !_organizeScheduleMode;
    return _organizeScheduleMode;
  }

  function getCardProps(collabId, currentStage) {
    const active = isOrganizeScheduleMode();
    return {
      collabId,
      currentStage: currentStage || "stage2",
      isOrganizeMode: active,
      draggable: active,
      showMoveControls: active,
      availableStages: SCHEDULE_STAGE_KEYS.slice()
    };
  }

  function resolveBlocks(scheduleBlocks) {
    return Array.isArray(scheduleBlocks) && scheduleBlocks.length > 0
      ? scheduleBlocks
      : DEFAULT_SCHEDULE_BLOCKS;
  }

  function moveCollabToStage(collaborations, collabId, targetStage, scheduleBlocks) {
    const list = Array.isArray(collaborations) ? collaborations : [];
    const collab = list.find((x) => x && String(x.id) === String(collabId)) || null;
    if (!collab) {
      return { changed: false, collab: null, stage: null, approxTime: null, sortOrder: null };
    }

    const blocks = resolveBlocks(scheduleBlocks);

    if (targetStage === "cancelled") {
      const changed = collab.decisionStatus !== "cancelled";
      collab.decisionStatus = "cancelled";
      return {
        changed,
        collab,
        stage: collab.stage || "stage2",
        approxTime: collab.approxTime || "",
        sortOrder: Number(collab.sortOrder) || 0
      };
    }

    if (!SCHEDULE_STAGE_KEYS.includes(targetStage)) {
      return {
        changed: false,
        collab,
        stage: collab.stage || "stage2",
        approxTime: collab.approxTime || "",
        sortOrder: Number(collab.sortOrder) || 0
      };
    }

    const wasCancelled = collab.decisionStatus === "cancelled";
    const stageChanged = collab.stage !== targetStage;

    if (wasCancelled) {
      collab.decisionStatus = "proposed";
    }
    collab.stage = targetStage;

    const blk = blocks.find((b) => b && b.key === targetStage) || null;
    if (blk && blk.defaultTime && (stageChanged || !collab.approxTime)) {
      collab.approxTime = blk.defaultTime;
    }

    if (stageChanged || wasCancelled || typeof collab.sortOrder !== "number") {
      const maxOrder = list
        .filter((x) => x && x !== collab && x.stage === targetStage && x.decisionStatus !== "cancelled")
        .reduce((mx, x) => Math.max(mx, Number(x.sortOrder) || 0), 0);
      collab.sortOrder = maxOrder + 10;
    }

    return {
      changed: Boolean(stageChanged || wasCancelled),
      collab,
      stage: collab.stage,
      approxTime: collab.approxTime || "",
      sortOrder: collab.sortOrder
    };
  }

  function reorderCollabInStage(collaborations, collabId, direction) {
    const list = Array.isArray(collaborations) ? collaborations : [];
    const target = list.find((x) => x && String(x.id) === String(collabId)) || null;
    if (!target || target.decisionStatus === "cancelled") {
      return { changed: false };
    }

    const stageKey = target.stage || "stage2";
    const siblings = list
      .filter((c) => c && (c.stage || "stage2") === stageKey && c.decisionStatus !== "cancelled")
      .sort((a, b) => (Number(a.sortOrder ?? 999)) - (Number(b.sortOrder ?? 999)));

    const idx = siblings.findIndex((c) => String(c.id) === String(collabId));
    const step = Number(direction) < 0 ? -1 : 1;
    const swapIdx = idx + step;

    if (idx < 0 || swapIdx < 0 || swapIdx >= siblings.length) {
      return { changed: false };
    }

    siblings.forEach((s, i) => {
      s.sortOrder = i * 10;
    });

    const tmp = siblings[idx].sortOrder;
    siblings[idx].sortOrder = siblings[swapIdx].sortOrder;
    siblings[swapIdx].sortOrder = tmp;

    return { changed: true };
  }

  function reorderCollabRelative(collaborations, draggedId, targetId, targetStage, position, scheduleBlocks) {
    const list = Array.isArray(collaborations) ? collaborations : [];
    const dragged = list.find((x) => x && String(x.id) === String(draggedId)) || null;
    if (!dragged) {
      return { changed: false, collab: null, stage: null, approxTime: null, sortOrder: null };
    }

    const blocks = resolveBlocks(scheduleBlocks);

    if (targetStage === "cancelled") {
      const changed = dragged.decisionStatus !== "cancelled";
      dragged.decisionStatus = "cancelled";
      return {
        changed,
        collab: dragged,
        stage: dragged.stage || "stage2",
        approxTime: dragged.approxTime || "",
        sortOrder: Number(dragged.sortOrder) || 0
      };
    }

    const resolvedTargetStage = targetStage || dragged.stage || "stage2";
    if (!SCHEDULE_STAGE_KEYS.includes(resolvedTargetStage)) {
      return {
        changed: false,
        collab: dragged,
        stage: dragged.stage || "stage2",
        approxTime: dragged.approxTime || "",
        sortOrder: Number(dragged.sortOrder) || 0
      };
    }

    const wasCancelled = dragged.decisionStatus === "cancelled";
    const prevStage = dragged.stage || "stage2";
    const stageChanged = prevStage !== resolvedTargetStage;
    const pos = position === "before" || position === "after" ? position : "end";

    if (
      !stageChanged &&
      !wasCancelled &&
      pos !== "end" &&
      targetId !== null &&
      targetId !== undefined &&
      String(targetId) === String(draggedId)
    ) {
      return {
        changed: false,
        collab: dragged,
        stage: prevStage,
        approxTime: dragged.approxTime || "",
        sortOrder: Number(dragged.sortOrder) || 0
      };
    }

    const sortActiveByOrder = (a, b) => {
      const oa = typeof a.sortOrder === "number" && Number.isFinite(a.sortOrder) ? a.sortOrder : 9999;
      const ob = typeof b.sortOrder === "number" && Number.isFinite(b.sortOrder) ? b.sortOrder : 9999;
      return oa - ob;
    };

    const prevStageOrderIds = list
      .filter((c) => c && (c.stage || "stage2") === resolvedTargetStage && c.decisionStatus !== "cancelled")
      .sort(sortActiveByOrder)
      .map((c) => String(c.id))
      .join(",");

    if (wasCancelled) {
      dragged.decisionStatus = "proposed";
    }
    dragged.stage = resolvedTargetStage;

    const blk = blocks.find((b) => b && b.key === resolvedTargetStage) || null;
    if (blk && blk.defaultTime && (stageChanged || !dragged.approxTime)) {
      dragged.approxTime = blk.defaultTime;
    }

    const siblings = list
      .filter((c) => c && c !== dragged && (c.stage || "stage2") === resolvedTargetStage && c.decisionStatus !== "cancelled")
      .sort(sortActiveByOrder);

    let insertIdx = siblings.length;
    if ((pos === "before" || pos === "after") && targetId !== null && targetId !== undefined && String(targetId) !== String(draggedId)) {
      const targetIdx = siblings.findIndex((c) => String(c.id) === String(targetId));
      if (targetIdx >= 0) {
        insertIdx = pos === "before" ? targetIdx : targetIdx + 1;
      }
    }

    siblings.splice(insertIdx, 0, dragged);
    siblings.forEach((item, idx) => {
      item.sortOrder = (idx + 1) * 10;
    });

    const nextStageOrderIds = siblings.map((c) => String(c.id)).join(",");
    const orderChanged = prevStageOrderIds !== nextStageOrderIds;

    return {
      changed: Boolean(stageChanged || wasCancelled || orderChanged),
      collab: dragged,
      stage: dragged.stage,
      approxTime: dragged.approxTime || "",
      sortOrder: dragged.sortOrder
    };
  }

  function renderDragHandleHtml(collabId) {
    if (!isOrganizeScheduleMode()) return "";
    const attrVal = (typeof collabId === "number" && Number.isFinite(collabId))
      ? String(collabId)
      : escapeHtml(String(collabId == null ? "" : collabId));
    return `<span class="plan-drag-handle org-drag-handle" data-drag-collab-id="${attrVal}" title="Arrastra o mantén presionado para mover" aria-label="Arrastrar para reordenar">&#8942;&#8942;</span>`;
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatIdArg(collabId) {
    if (typeof collabId === "number" && Number.isFinite(collabId)) {
      return String(collabId);
    }
    const escaped = String(collabId == null ? "" : collabId)
      .replace(/\\/g, "\\\\")
      .replace(/'/g, "\\'");
    return `'${escapeHtml(escaped)}'`;
  }

  function renderQuickControlsHtml(collabId, currentStage, scheduleBlocks) {
    if (!isOrganizeScheduleMode()) return "";

    const blocks = resolveBlocks(scheduleBlocks).filter((b) => SCHEDULE_STAGE_KEYS.includes(b.key));
    const stageVal = SCHEDULE_STAGE_KEYS.includes(currentStage) ? currentStage : "stage2";
    const idArg = formatIdArg(collabId);

    const optionsHtml = blocks.map((b) => {
      const selected = b.key === stageVal ? " selected" : "";
      const labelText = b.dayShort && b.moment
        ? `${b.dayShort} · ${b.moment}`
        : (b.label || b.key);
      return `<option value="${escapeHtml(b.key)}"${selected}>${escapeHtml(labelText)}</option>`;
    }).join("");

    return (
      `<div class="org-quick-controls" onclick="event.stopPropagation()">` +
        `<button type="button" class="org-move-btn" onclick="event.stopPropagation(); moveCollabOrder(${idArg}, -1)" title="Subir orden" aria-label="Subir orden">&#8593;</button>` +
        `<button type="button" class="org-move-btn" onclick="event.stopPropagation(); moveCollabOrder(${idArg}, 1)" title="Bajar orden" aria-label="Bajar orden">&#8595;</button>` +
        `<select class="org-stage-select" aria-label="Mover a bloque horario" onclick="event.stopPropagation()" onchange="event.stopPropagation(); setCollabSchedule(${idArg}, this.value)">${optionsHtml}</select>` +
      `</div>`
    );
  }

  return {
    SCHEDULE_STAGE_KEYS,
    isOrganizeScheduleMode,
    setOrganizeScheduleMode,
    toggleOrganizeScheduleMode,
    getCardProps,
    moveCollabToStage,
    reorderCollabInStage,
    reorderCollabRelative,
    renderDragHandleHtml,
    renderQuickControlsHtml
  };
});
