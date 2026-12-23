/* 高压电工作业 · 理论一夜记（3小时90+离线冲刺台）核心逻辑 */
(function () {
  "use strict";

  const STORAGE_KEY = "hv_overnight_v1";
  const DEFAULT_SPRINT_SECONDS = 3 * 60 * 60; // 03:00:00
  const MOCK_EXAM_SECONDS = 90 * 60; // 90:00
  const OPTION_LETTERS = ["A", "B", "C", "D"];
  const ZONE_ORDER = ["water", "numbers", "equipment", "traps"];
  const ZONE_META_FALLBACK = {
    water: { id: "water", name: "水题速过区", badge: "🌊 25分钟极速全清" },
    numbers: { id: "numbers", name: "数字死记专区", badge: "🔢 40分钟啃透参数" },
    equipment: { id: "equipment", name: "设备原理与易混专区", badge: "⚡ 55分钟各个击破" },
    traps: { id: "traps", name: "规程实操与陷阱专区", badge: "🚨 35分钟专杀坑题" }
  };

  // 安全读取全局数据
  const RAW_BANK = window.CLASSIFIED_BANK || { meta: { zones: [] }, questions: [] };
  const CHEATSHEET = window.CHEATSHEET_DATA || {
    overview_stages: [],
    zones: {},
    subgroups: {},
    top_traps: []
  };

  // 内存降级存储（若浏览器禁用 localStorage）
  let memoryStorageFallback = null;
  let autoNextTimer = null;

  function cancelAutoNext() {
    if (autoNextTimer !== null) {
      window.clearTimeout(autoNextTimer);
      autoNextTimer = null;
    }
  }

  function createDefaultState() {
    return {
      theme: "light",
      sprintSeconds: DEFAULT_SPRINT_SECONDS,
      passedIds: [],
      waterBookmarks: [],
      hardBookmarks: [],
      wrongFurnace: {},
      furnaceAutoRemove: true,
      settings: {
        autoNextOnCorrect: true
      },
      stats: {
        totalAttempts: 0,
        totalCorrect: 0
      },
      customQuestions: [],
      examHistory: []
    };
  }

  function loadState() {
    const base = createDefaultState();
    let raw = null;
    try {
      raw = window.localStorage.getItem(STORAGE_KEY);
    } catch (_err) {
      raw = null;
    }
    if (!raw) {
      raw = memoryStorageFallback;
    }
    if (!raw) return base;
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return base;
      return {
        theme: parsed.theme === "dark" ? "dark" : "light",
        sprintSeconds:
          typeof parsed.sprintSeconds === "number" && parsed.sprintSeconds >= 0
            ? Math.min(parsed.sprintSeconds, DEFAULT_SPRINT_SECONDS)
            : DEFAULT_SPRINT_SECONDS,
        passedIds: Array.isArray(parsed.passedIds) ? parsed.passedIds.map(String) : [],
        waterBookmarks: Array.isArray(parsed.waterBookmarks) ? parsed.waterBookmarks.map(String) : [],
        hardBookmarks: Array.isArray(parsed.hardBookmarks) ? parsed.hardBookmarks.map(String) : [],
        wrongFurnace:
          parsed.wrongFurnace && typeof parsed.wrongFurnace === "object" ? parsed.wrongFurnace : {},
        furnaceAutoRemove:
          typeof parsed.furnaceAutoRemove === "boolean" ? parsed.furnaceAutoRemove : true,
        settings: {
          autoNextOnCorrect:
            parsed.settings && typeof parsed.settings.autoNextOnCorrect === "boolean"
              ? parsed.settings.autoNextOnCorrect
              : true
        },
        stats: {
          totalAttempts:
            parsed.stats && typeof parsed.stats.totalAttempts === "number" ? parsed.stats.totalAttempts : 0,
          totalCorrect:
            parsed.stats && typeof parsed.stats.totalCorrect === "number" ? parsed.stats.totalCorrect : 0
        },
        customQuestions: Array.isArray(parsed.customQuestions) ? parsed.customQuestions : [],
        examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : []
      };
    } catch (_err) {
      return base;
    }
  }

  let state = loadState();
  let passedSet = new Set(state.passedIds.map(String));
  let waterBookmarkSet = new Set(state.waterBookmarks.map(String));
  let hardBookmarkSet = new Set(state.hardBookmarks.map(String));

  function syncSetsToState() {
    state.passedIds = Array.from(passedSet);
    state.waterBookmarks = Array.from(waterBookmarkSet);
    state.hardBookmarks = Array.from(hardBookmarkSet);
  }

  function saveState() {
    syncSetsToState();
    const serialized = JSON.stringify(state);
    memoryStorageFallback = serialized;
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    } catch (_err) {
      // 忽略隐私模式或配额限制，保留内存态
    }
  }

  // 会话瞬态 UI 状态
  const ui = {
    view: "overview",
    sprintRunning: false,
    sprintTimerId: null,
    resetConfirmPending: false,
    zoneState: {
      water: {
        subgroup: "ALL",
        filter: "unpassed",
        mode: "batch",
        batchSize: 10,
        page: 0,
        index: 0,
        recite: false,
        search: "",
        cheatsheetOpen: false,
        deferredIds: new Set()
      },
      numbers: {
        subgroup: "ALL",
        filter: "unpassed",
        mode: "single",
        batchSize: 10,
        page: 0,
        index: 0,
        recite: false,
        search: "",
        cheatsheetOpen: true,
        deferredIds: new Set()
      },
      equipment: {
        subgroup: "ALL",
        filter: "unpassed",
        mode: "single",
        batchSize: 10,
        page: 0,
        index: 0,
        recite: false,
        search: "",
        cheatsheetOpen: true,
        deferredIds: new Set()
      },
      traps: {
        subgroup: "ALL",
        filter: "unpassed",
        mode: "single",
        batchSize: 10,
        page: 0,
        index: 0,
        recite: false,
        search: "",
        cheatsheetOpen: true,
        deferredIds: new Set()
      },
      water_bookmarks: {
        scope: "water",
        subgroup: "ALL",
        filter: "all",
        mode: "batch",
        batchSize: 10,
        page: 0,
        index: 0,
        recite: false,
        search: "",
        cheatsheetOpen: false,
        deferredIds: new Set()
      },
      wrong_furnace: {
        subgroup: "ALL",
        filter: "all",
        mode: "single",
        batchSize: 10,
        page: 0,
        index: 0,
        recite: false,
        search: "",
        cheatsheetOpen: false,
        deferredIds: new Set()
      }
    },
    // 单题稳定队列缓存（避免只看未过时作答瞬间卡片跳走）
    singleQueues: {},
    // 当前会话作答反馈 { ["view:qid"]: { selected, isCorrect, showExp, clearedFurnace } }
    answers: {},
    // 错题熔炉本屏/本轮已自动出炉的暂存记录，防止卡片原地消失看不到绿反馈
    pendingFurnaceCleared: {},
    // 模拟考状态
    exam: {
      phase: "setup", // setup | running | result
      mode: "random",
      questions: [],
      userAnswers: {},
      flagged: {},
      currentIndex: 0,
      remainingSec: MOCK_EXAM_SECONDS,
      timerId: null,
      startedAt: 0,
      confirmSubmit: false,
      result: null,
      wrongsAddedToFurnace: false
    }
  };

  // 数据索引构建
  let allQuestions = [];
  let questionMap = new Map();

  function normalizeQuestion(rawQ) {
    const qType = rawQ && rawQ.type === "single" ? "single" : "judge";
    let options = Array.isArray(rawQ && rawQ.options) ? rawQ.options.slice() : [];
    if (options.length === 0) {
      options = qType === "judge" ? ["正确", "错误"] : ["A", "B", "C"];
    }
    const zone = ZONE_ORDER.includes(rawQ && rawQ.zone) ? rawQ.zone : "traps";
    const ansNum = typeof (rawQ && rawQ.answer) === "number" ? rawQ.answer : 0;
    return {
      id: String(rawQ.id),
      sourceId: rawQ.sourceId ? String(rawQ.sourceId) : "",
      type: qType,
      stem: typeof rawQ.stem === "string" ? rawQ.stem : "",
      images: Array.isArray(rawQ.images) ? rawQ.images : [],
      options,
      answer: ansNum >= 0 && ansNum < options.length ? ansNum : 0,
      explanation: typeof rawQ.explanation === "string" ? rawQ.explanation : "",
      orig_cat: typeof rawQ.orig_cat === "string" ? rawQ.orig_cat : "",
      b1_chapter: typeof rawQ.b1_chapter === "string" ? rawQ.b1_chapter : "",
      zone,
      subgroup: typeof rawQ.subgroup === "string" && rawQ.subgroup ? rawQ.subgroup : "未分组",
      cluster_key: typeof rawQ.cluster_key === "string" && rawQ.cluster_key ? rawQ.cluster_key : "常规考点",
      trap_tags: Array.isArray(rawQ.trap_tags) ? rawQ.trap_tags : [],
      highlight_terms: Array.isArray(rawQ.highlight_terms) ? rawQ.highlight_terms : [],
      isCustom: Boolean(rawQ.isCustom)
    };
  }

  function rebuildQuestionIndex() {
    const bankQuestions = Array.isArray(RAW_BANK.questions) ? RAW_BANK.questions : [];
    const customQuestions = Array.isArray(state.customQuestions) ? state.customQuestions : [];
    allQuestions = bankQuestions.concat(customQuestions).map(normalizeQuestion);
    questionMap = new Map();
    for (let i = 0; i < allQuestions.length; i++) {
      questionMap.set(allQuestions[i].id, allQuestions[i]);
    }
  }

  // 安全工具函数
  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeRegex(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function renderHighlightedText(text, terms, extraSearch) {
    const raw = String(text == null ? "" : text);
    const termList = [];
    if (Array.isArray(terms)) {
      for (let i = 0; i < terms.length; i++) {
        const t = String(terms[i] || "").trim();
        if (t.length >= 1) termList.push(t);
      }
    }
    if (extraSearch && extraSearch.trim().length >= 1) {
      termList.push(extraSearch.trim());
    }
    if (termList.length === 0) {
      return escapeHtml(raw);
    }
    // 去重并按长度降序，避免短词截断长词
    const uniqueTerms = Array.from(new Set(termList)).sort(function (a, b) {
      return b.length - a.length;
    });
    const pattern = new RegExp("(" + uniqueTerms.map(escapeRegex).join("|") + ")", "gi");
    const parts = raw.split(pattern);
    const lowerSet = new Set(uniqueTerms.map(function (t) { return t.toLowerCase(); }));
    let html = "";
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (!part) continue;
      if (lowerSet.has(part.toLowerCase())) {
        html += '<mark class="hl-term">' + escapeHtml(part) + "</mark>";
      } else {
        html += escapeHtml(part);
      }
    }
    return html;
  }

  function formatDurationHMS(totalSeconds) {
    const sec = Math.max(0, Math.floor(totalSeconds));
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return (
      String(h).padStart(2, "0") +
      ":" +
      String(m).padStart(2, "0") +
      ":" +
      String(s).padStart(2, "0")
    );
  }

  function formatDurationMS(totalSeconds) {
    const sec = Math.max(0, Math.floor(totalSeconds));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function showToast(msg) {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = msg;
    container.appendChild(toast);
    window.setTimeout(function () {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 2400);
  }

  function getZoneMeta(zoneId) {
    const zones = (RAW_BANK.meta && RAW_BANK.meta.zones) || [];
    for (let i = 0; i < zones.length; i++) {
      if (zones[i].id === zoneId) return zones[i];
    }
    return ZONE_META_FALLBACK[zoneId] || { id: zoneId, name: zoneId, badge: "", desc: "", subgroups: [] };
  }

  // 主题切换
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("toggleThemeBtn");
    if (btn) {
      btn.innerHTML =
        state.theme === "dark"
          ? '<span class="label-desktop">☀️ 浅色模式</span><span class="label-mobile">☀️ 浅色</span>'
          : '<span class="label-desktop">🌙 夜间模式</span><span class="label-mobile">🌙 夜间</span>';
    }
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
    saveState();
  }

  // 3小时冲刺倒计时与阶段计算
  function getStageLabelByRemaining(remSec) {
    const elapsedMin = Math.floor((DEFAULT_SPRINT_SECONDS - remSec) / 60);
    if (elapsedMin < 25) return "阶段一 · 水题极速扫过（建议25分钟）";
    if (elapsedMin < 65) return "阶段二 · 数字死记攻坚（建议40分钟）";
    if (elapsedMin < 120) return "阶段三 · 设备原理防混（建议55分钟）";
    if (elapsedMin < 155) return "阶段四 · 规程与文字陷阱（建议35分钟）";
    return "阶段五 · 收藏错题清零 + 模考（建议25分钟）";
  }

  function updateSprintTimerUI() {
    const display = document.getElementById("sprintTimerDisplay");
    const toggleBtn = document.getElementById("sprintToggleBtn");
    const stageEl = document.getElementById("sprintStageLabel");
    if (display) {
      display.textContent = formatDurationHMS(state.sprintSeconds);
      display.classList.toggle("timer-warn", state.sprintSeconds <= 1200);
    }
    if (toggleBtn) {
      toggleBtn.textContent = ui.sprintRunning ? "暂停" : "开始";
    }
    if (stageEl) {
      stageEl.textContent = getStageLabelByRemaining(state.sprintSeconds);
    }
  }

  function toggleSprintTimer() {
    if (ui.sprintRunning) {
      ui.sprintRunning = false;
      if (ui.sprintTimerId) {
        window.clearInterval(ui.sprintTimerId);
        ui.sprintTimerId = null;
      }
      saveState();
      updateSprintTimerUI();
      return;
    }
    ui.sprintRunning = true;
    updateSprintTimerUI();
    ui.sprintTimerId = window.setInterval(function () {
      if (state.sprintSeconds > 0) {
        state.sprintSeconds -= 1;
        if (state.sprintSeconds % 10 === 0) {
          saveState();
        }
        updateSprintTimerUI();
      } else {
        ui.sprintRunning = false;
        window.clearInterval(ui.sprintTimerId);
        ui.sprintTimerId = null;
        saveState();
        updateSprintTimerUI();
        showToast("⏰ 3小时冲刺计时结束，注意最后检查错题熔炉！");
      }
    }, 1000);
  }

  function resetSprintTimer() {
    ui.sprintRunning = false;
    if (ui.sprintTimerId) {
      window.clearInterval(ui.sprintTimerId);
      ui.sprintTimerId = null;
    }
    state.sprintSeconds = DEFAULT_SPRINT_SECONDS;
    saveState();
    updateSprintTimerUI();
    showToast("⏱️ 3小时冲刺倒计时已重置");
  }

  // 全局进度与侧边栏角标刷新
  function updateHeaderAndBadges() {
    const total = allQuestions.length;
    let passedCount = 0;
    const zoneTotal = { water: 0, numbers: 0, equipment: 0, traps: 0 };
    const zoneUnpassed = { water: 0, numbers: 0, equipment: 0, traps: 0 };

    for (let i = 0; i < allQuestions.length; i++) {
      const q = allQuestions[i];
      if (zoneTotal[q.zone] !== undefined) zoneTotal[q.zone] += 1;
      if (passedSet.has(q.id)) {
        passedCount += 1;
      } else if (zoneUnpassed[q.zone] !== undefined) {
        zoneUnpassed[q.zone] += 1;
      }
    }

    const pct = total > 0 ? Math.round((passedCount / total) * 100) : 0;
    const acc =
      state.stats.totalAttempts > 0
        ? Math.round((state.stats.totalCorrect / state.stats.totalAttempts) * 100) + "%"
        : "--";

    const gpText = document.getElementById("globalProgressText");
    const gaText = document.getElementById("globalAccuracyText");
    const gpBar = document.getElementById("globalProgressBar");
    const gpTrack = document.getElementById("globalProgressTrack");
    if (gpText) gpText.textContent = "已通关 " + passedCount + " / " + total + " (" + pct + "%)";
    if (gaText) gaText.textContent = "正确率 " + acc;
    if (gpBar) gpBar.style.width = pct + "%";
    if (gpTrack) gpTrack.setAttribute("aria-valuenow", String(pct));

    const badgeMap = {
      water: zoneUnpassed.water === 0 ? "已清" : String(zoneUnpassed.water),
      numbers: zoneUnpassed.numbers === 0 ? "已清" : String(zoneUnpassed.numbers),
      equipment: zoneUnpassed.equipment === 0 ? "已清" : String(zoneUnpassed.equipment),
      traps: zoneUnpassed.traps === 0 ? "已清" : String(zoneUnpassed.traps),
      water_bookmarks: String(waterBookmarkSet.size),
      wrong_furnace: String(Object.keys(state.wrongFurnace).length)
    };

    Object.keys(badgeMap).forEach(function (k) {
      const el = document.getElementById("badge-" + k);
      if (el) el.textContent = badgeMap[k];
    });

    const navItems = document.querySelectorAll(".nav-item[data-view]");
    navItems.forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-view") === ui.view);
    });
  }

  // 收藏与熔炉操作
  function isQuestionStarred(q) {
    if (q.zone === "water") return waterBookmarkSet.has(q.id);
    return hardBookmarkSet.has(q.id) || waterBookmarkSet.has(q.id);
  }

  function toggleStarQuestion(qid) {
    const q = questionMap.get(String(qid));
    if (!q) return false;
    let added = false;
    if (q.zone === "water") {
      if (waterBookmarkSet.has(q.id)) {
        waterBookmarkSet.delete(q.id);
      } else {
        waterBookmarkSet.add(q.id);
        added = true;
      }
    } else {
      if (hardBookmarkSet.has(q.id)) {
        hardBookmarkSet.delete(q.id);
      } else {
        hardBookmarkSet.add(q.id);
        added = true;
      }
    }
    saveState();
    updateHeaderAndBadges();
    showToast(added ? (q.zone === "water" ? "⭐ 已加入水题收藏" : "⭐ 已加入收藏") : "已取消收藏");
    return added;
  }

  function removeWaterBookmark(qid) {
    const id = String(qid);
    waterBookmarkSet.delete(id);
    hardBookmarkSet.delete(id);
    saveState();
    updateHeaderAndBadges();
    showToast("✅ 已记牢，移出收藏");
  }

  function addToWrongFurnace(qid) {
    const id = String(qid);
    const prev = state.wrongFurnace[id];
    state.wrongFurnace[id] = {
      count: prev ? (prev.count || 1) + 1 : 1,
      lastWrongAt: Date.now()
    };
  }

  function removeFromWrongFurnace(qid) {
    const id = String(qid);
    if (state.wrongFurnace[id]) {
      delete state.wrongFurnace[id];
      saveState();
      updateHeaderAndBadges();
    }
  }

  function getAnswerKey(viewKey, qid) {
    return String(viewKey || ui.view) + ":" + String(qid);
  }

  function clearViewAnswers(viewKey) {
    const prefix = String(viewKey) + ":";
    Object.keys(ui.answers).forEach(function (k) {
      if (k.indexOf(prefix) === 0) {
        delete ui.answers[k];
      }
    });
  }

  // 答题核心评分逻辑
  function gradeQuestion(qid, selectedIndex, contextView) {
    const q = questionMap.get(String(qid));
    if (!q) return null;

    const aKey = getAnswerKey(contextView, q.id);
    const isCorrect = selectedIndex === q.answer;
    const prevAns = ui.answers[aKey];
    // 防止同题重复连点刷统计，首次作答或切换选项才计入全局正确率
    if (!prevAns || prevAns.selected !== selectedIndex) {
      state.stats.totalAttempts += 1;
      if (isCorrect) state.stats.totalCorrect += 1;
    }

    let clearedFurnace = false;
    if (isCorrect) {
      if (contextView !== "water" || ui.zoneState.water.mode === "single") {
        // 单题硬核区答对即标记通关（水题批量模式由批处理栏一键Pass，但也支持单题模式自动Pass）
        if (contextView !== "water") {
          passedSet.add(q.id);
        } else if (ui.zoneState.water.mode === "single") {
          passedSet.add(q.id);
        }
      }
      // 错题熔炉自动出炉（暂存至 pendingFurnaceCleared，保持本屏/当前卡片可见绿反馈）
      if (contextView === "wrong_furnace" && state.furnaceAutoRemove && state.wrongFurnace[q.id]) {
        ui.pendingFurnaceCleared[q.id] = state.wrongFurnace[q.id];
        delete state.wrongFurnace[q.id];
        clearedFurnace = true;
        showToast("🔥 答对自动出炉！");
      }
    } else {
      // 答错自动加入错题熔炉
      if (ui.pendingFurnaceCleared[q.id]) {
        delete ui.pendingFurnaceCleared[q.id];
      }
      addToWrongFurnace(q.id);
      // 水题区答错同时自动收入水题收藏
      if (q.zone === "water") {
        waterBookmarkSet.add(q.id);
      }
    }

    ui.answers[aKey] = {
      selected: selectedIndex,
      isCorrect,
      showExp: !isCorrect || Boolean(prevAns && prevAns.showExp),
      clearedFurnace
    };

    saveState();
    updateHeaderAndBadges();
    return ui.answers[aKey];
  }

  // 获取各视图过滤后题目列表
  function getZoneQuestions(zoneId, zs, ignoreQueueCache) {
    let list = allQuestions.filter(function (q) {
      return q.zone === zoneId;
    });
    if (zs.subgroup && zs.subgroup !== "ALL") {
      list = list.filter(function (q) {
        return q.subgroup === zs.subgroup;
      });
    }
    if (zs.filter === "unpassed") {
      list = list.filter(function (q) {
        return !passedSet.has(q.id);
      });
    }
    const kw = (zs.search || "").trim().toLowerCase();
    if (kw) {
      list = list.filter(function (q) {
        return (
          q.stem.toLowerCase().includes(kw) ||
          q.cluster_key.toLowerCase().includes(kw) ||
          q.subgroup.toLowerCase().includes(kw) ||
          q.explanation.toLowerCase().includes(kw) ||
          q.options.some(function (opt) { return String(opt).toLowerCase().includes(kw); })
        );
      });
    }
    if (zs.mode === "batch" && zs.deferredIds && zs.deferredIds.size > 0 && !ignoreQueueCache) {
      const fresh = [];
      const deferred = [];
      for (let i = 0; i < list.length; i++) {
        if (zs.deferredIds.has(list[i].id)) deferred.push(list[i]);
        else fresh.push(list[i]);
      }
      return fresh.concat(deferred);
    }
    return list;
  }

  function getWaterBookmarkQuestions(zs) {
    const scope = zs.scope || "water";
    const idSet = new Set();
    if (scope === "water" || scope === "all") {
      waterBookmarkSet.forEach(function (id) { idSet.add(id); });
    }
    if (scope === "hard" || scope === "all") {
      hardBookmarkSet.forEach(function (id) { idSet.add(id); });
    }
    let list = [];
    idSet.forEach(function (id) {
      const q = questionMap.get(id);
      if (q) list.push(q);
    });
    const kw = (zs.search || "").trim().toLowerCase();
    if (kw) {
      list = list.filter(function (q) {
        return (
          q.stem.toLowerCase().includes(kw) ||
          q.cluster_key.toLowerCase().includes(kw) ||
          q.subgroup.toLowerCase().includes(kw)
        );
      });
    }
    return list;
  }

  function getWrongFurnaceQuestions(zs) {
    const mergedMap = {};
    Object.keys(state.wrongFurnace).forEach(function (id) {
      mergedMap[String(id)] = state.wrongFurnace[id] || { count: 1, lastWrongAt: 0 };
    });
    if (ui.view === "wrong_furnace") {
      Object.keys(ui.pendingFurnaceCleared).forEach(function (id) {
        if (!mergedMap[String(id)]) {
          mergedMap[String(id)] = ui.pendingFurnaceCleared[id] || { count: 1, lastWrongAt: 0 };
        }
      });
    }

    const entries = Object.keys(mergedMap)
      .map(function (id) {
        const q = questionMap.get(String(id));
        if (!q) return null;
        const info = mergedMap[id] || { count: 1, lastWrongAt: 0 };
        return { q, count: info.count || 1, lastWrongAt: info.lastWrongAt || 0 };
      })
      .filter(Boolean);

    entries.sort(function (a, b) {
      if (b.count !== a.count) return b.count - a.count;
      return b.lastWrongAt - a.lastWrongAt;
    });

    let list = entries.map(function (item) { return item.q; });
    const kw = (zs.search || "").trim().toLowerCase();
    if (kw) {
      list = list.filter(function (q) {
        return (
          q.stem.toLowerCase().includes(kw) ||
          q.cluster_key.toLowerCase().includes(kw) ||
          q.subgroup.toLowerCase().includes(kw)
        );
      });
    }
    return list;
  }

  function rebuildSingleQueue(viewKey) {
    const zs = ui.zoneState[viewKey];
    let list = [];
    if (ZONE_ORDER.includes(viewKey)) {
      list = getZoneQuestions(viewKey, zs, true);
    } else if (viewKey === "water_bookmarks") {
      list = getWaterBookmarkQuestions(zs);
    } else if (viewKey === "wrong_furnace") {
      list = getWrongFurnaceQuestions(zs);
    }
    ui.singleQueues[viewKey] = list.map(function (q) { return q.id; });
    if (zs.index >= ui.singleQueues[viewKey].length) {
      zs.index = Math.max(0, ui.singleQueues[viewKey].length - 1);
    }
  }

  // 视图切换
  function switchView(viewName) {
    cancelAutoNext();
    ui.view = viewName;
    ui.pendingFurnaceCleared = {};
    if (viewName === "water_bookmarks" || viewName === "wrong_furnace") {
      clearViewAnswers(viewName);
    }
    if (ZONE_ORDER.includes(viewName) || viewName === "water_bookmarks" || viewName === "wrong_furnace") {
      const zs = ui.zoneState[viewName];
      if (zs.mode === "single") {
        rebuildSingleQueue(viewName);
      }
    }
    updateHeaderAndBadges();
    renderMain();
  }

  // ==================== 渲染：作战总览 ====================
  function renderOverview() {
    const total = allQuestions.length;
    const passedTotal = passedSet.size;
    const acc =
      state.stats.totalAttempts > 0
        ? Math.round((state.stats.totalCorrect / state.stats.totalAttempts) * 100) + "%"
        : "待作答";
    const bestScore =
      state.examHistory.length > 0
        ? Math.max.apply(
            null,
            state.examHistory.map(function (h) { return h.score; })
          ) + " 分"
        : "未开考";

    const zoneStats = {};
    ZONE_ORDER.forEach(function (z) {
      zoneStats[z] = { total: 0, passed: 0 };
    });
    allQuestions.forEach(function (q) {
      if (zoneStats[q.zone]) {
        zoneStats[q.zone].total += 1;
        if (passedSet.has(q.id)) zoneStats[q.zone].passed += 1;
      }
    });

    const stages = Array.isArray(CHEATSHEET.overview_stages) ? CHEATSHEET.overview_stages : [];
    const furnaceCount = Object.keys(state.wrongFurnace).length;

    let stagesHtml = "";
    for (let i = 0; i < stages.length; i++) {
      const st = stages[i];
      let progText = "";
      let progPct = 0;
      let targetView = st.id;
      let btnLabel = "立刻开始 →";
      if (zoneStats[st.id]) {
        const zs = zoneStats[st.id];
        progPct = zs.total > 0 ? Math.round((zs.passed / zs.total) * 100) : 0;
        progText = "已通关 " + zs.passed + " / " + zs.total + " (" + progPct + "%)";
      } else {
        targetView = furnaceCount > 0 ? "wrong_furnace" : "mock_exam";
        const clearTarget = waterBookmarkSet.size + furnaceCount;
        progText = "待清零 " + clearTarget + " 题 · 已模考 " + state.examHistory.length + " 次";
        progPct = clearTarget === 0 && state.examHistory.length > 0 ? 100 : 0;
        btnLabel = furnaceCount > 0 ? "先清错题熔炉 →" : "去全真模拟考 →";
      }
      stagesHtml +=
        '<div class="stage-card">' +
          '<div>' +
            '<div class="stage-card-head">' +
              '<h3 class="stage-title">' + escapeHtml(st.title) + "</h3>" +
              '<span class="stage-time">' + escapeHtml(st.minutes) + " 分钟</span>" +
            "</div>" +
            '<div class="stage-goal">' + escapeHtml(st.goal) + "</div>" +
            '<div class="stage-tip">💡 ' + escapeHtml(st.tip) + "</div>" +
          "</div>" +
          "<div>" +
            '<div class="stage-progress-row"><span>' + escapeHtml(progText) + "</span><span>" + progPct + "%</span></div>" +
            '<div class="progress-track" style="margin-bottom:10px;"><div class="progress-fill" style="width:' + progPct + '%"></div></div>' +
            '<button type="button" class="btn btn-primary btn-sm" data-jump-view="' + escapeHtml(targetView) + '">' + escapeHtml(btnLabel) + "</button>" +
          "</div>" +
        "</div>";
    }

    let historyHtml = "";
    if (state.examHistory.length > 0) {
      const rows = state.examHistory
        .slice(0, 5)
        .map(function (h) {
          const verdict = h.score >= 90 ? "🏆 90+稳过" : h.score >= 80 ? "✅ 及格" : "⚠️ 未及格";
          return (
            "<tr>" +
            "<td>" + escapeHtml(h.date) + "</td>" +
            "<td>" + escapeHtml(h.mode === "targeted" ? "薄弱靶向押题卷" : "全库随机真考卷") + "</td>" +
            "<td><strong>" + escapeHtml(h.score) + " / 100</strong></td>" +
            "<td>" + verdict + "</td>" +
            "</tr>"
          );
        })
        .join("");
      historyHtml =
        '<div class="card">' +
          '<div class="section-header" style="margin-bottom:10px;">' +
            '<div><h2 class="section-title" style="font-size:16px;">📊 最近模拟考战绩</h2></div>' +
            '<button type="button" class="btn btn-sm btn-soft" data-jump-view="mock_exam">进入全真模拟考</button>' +
          "</div>" +
          '<table class="history-table"><thead><tr><th>时间</th><th>组卷模式</th><th>得分</th><th>状态</th></tr></thead><tbody>' +
          rows +
          "</tbody></table>" +
        "</div>";
    }

    return (
      '<div class="card section-header">' +
        '<div>' +
          '<h2 class="section-title">🏠 高压电工 · 3小时90+冲刺作战总览</h2>' +
          '<p class="section-desc">先用25分钟10题一屏扫光水题，再啃死数字、设备、规程三大硬区，最后清零收藏与错题熔炉并跑通100题模考。</p>' +
        "</div>" +
        '<div class="controls-group">' +
          '<button type="button" class="btn btn-primary" data-jump-view="water">🌊 立即从水题区开冲</button>' +
          '<button type="button" class="btn btn-soft" data-jump-view="mock_exam">📝 直接来一套模考</button>' +
        "</div>" +
      "</div>" +

      '<div class="kpi-grid">' +
        '<div class="kpi-card kpi-primary"><div class="kpi-label">总题库（含补录）</div><div class="kpi-value">' + total + '</div><div class="kpi-sub">已含 ' + state.customQuestions.length + ' 道补录题</div></div>' +
        '<div class="kpi-card kpi-correct"><div class="kpi-label">已通关题数</div><div class="kpi-value">' + passedTotal + '</div><div class="kpi-sub">累计正确率 ' + acc + '</div></div>' +
        '<div class="kpi-card kpi-star"><div class="kpi-label">⭐ 水题收藏</div><div class="kpi-value">' + waterBookmarkSet.size + '</div><div class="kpi-sub">假水题/拿不准题</div></div>' +
        '<div class="kpi-card kpi-wrong"><div class="kpi-label">🔥 错题熔炉</div><div class="kpi-value">' + furnaceCount + '</div><div class="kpi-sub">答对1次自动出炉</div></div>' +
        '<div class="kpi-card"><div class="kpi-label">📝 最高模考分</div><div class="kpi-value">' + escapeHtml(bestScore) + '</div><div class="kpi-sub">80及格 · 90稳过</div></div>' +
      "</div>" +

      '<div class="card">' +
        '<div class="section-header" style="margin-bottom:14px;">' +
          '<div><h2 class="section-title" style="font-size:17px;">🗺️ 5阶段 · 3小时冲刺时间路线图</h2></div>' +
        "</div>" +
        '<div class="roadmap-grid">' + stagesHtml + "</div>" +
      "</div>" +

      historyHtml +

      '<div class="card wechat-reminder-card">' +
        "<h3>📱 考前最后 20 分钟行动提醒：回微信清 125 错题 + 新题速递</h3>" +
        "<p>在本地把「⭐ 水题收藏」和「🔥 错题熔炉」清零并模考达 90+ 后，考前最后 20 分钟切回微信小程序/刷题群，重点过一遍你的 <strong>125 道高频错题本</strong> 与 <strong>最新补充新题</strong>；遇到微信新题可随时点顶部 <strong>➕ 补录微信错题</strong> 存入本冲刺台！</p>" +
      "</div>"
    );
  }

  // ==================== 渲染：30秒必背口诀折叠卡 ====================
  function renderCheatsheetCardHtml(zoneId, zs) {
    if (!ZONE_ORDER.includes(zoneId)) return "";
    let title = "";
    let slogan = "";
    let items = [];

    if (zs.subgroup && zs.subgroup !== "ALL" && CHEATSHEET.subgroups && CHEATSHEET.subgroups[zs.subgroup]) {
      const sg = CHEATSHEET.subgroups[zs.subgroup];
      title = "【30秒必背口诀卡】" + (sg.title || zs.subgroup);
      items = Array.isArray(sg.tips) ? sg.tips : [];
    } else if (CHEATSHEET.zones && CHEATSHEET.zones[zoneId]) {
      const zc = CHEATSHEET.zones[zoneId];
      title = "【30秒必背口诀卡】" + (zc.title || getZoneMeta(zoneId).name);
      slogan = zc.slogan || "";
      items = Array.isArray(zc.bullets) ? zc.bullets : [];
    }

    if (!title && items.length === 0) return "";
    const isOpen = zs.cheatsheetOpen !== false;
    return (
      '<div class="cheatsheet-card">' +
        '<div class="cheatsheet-card-head">' +
          '<div class="cheatsheet-card-title">' + escapeHtml(title) + "</div>" +
          '<div class="controls-group">' +
            '<button type="button" class="btn btn-xs btn-soft" data-action="open-full-cheatsheet">总表</button>' +
            '<button type="button" class="btn btn-xs btn-soft" data-action="toggle-cheatsheet">' + (isOpen ? "收起 ▲" : "展开口诀 ▼") + "</button>" +
          "</div>" +
        "</div>" +
        (isOpen
          ? (slogan ? '<div class="cheatsheet-slogan">🔥 ' + escapeHtml(slogan) + "</div>" : "") +
            '<ul class="cheatsheet-bullets">' +
            items.map(function (b) { return "<li>" + escapeHtml(b) + "</li>"; }).join("") +
            "</ul>"
          : "") +
      "</div>"
    );
  }

  // ==================== 渲染：单张题目卡片（支持批量紧凑 & 单题聚焦） ====================
  function renderImagesHtml(images, isSingle) {
    if (!Array.isArray(images) || images.length === 0) return "";
    return (
      '<div class="q-images">' +
      images
        .map(function (src) {
          const safeSrc = escapeHtml(src);
          return (
            '<img class="q-img' +
            (isSingle ? " q-img-single" : "") +
            '" src="' +
            safeSrc +
            '" alt="题目现场配图（点击放大）" data-lightbox-src="' +
            safeSrc +
            '">'
          );
        })
        .join("") +
      "</div>"
    );
  }

  function renderQuestionCardHtml(q, opts) {
    const viewKey = opts.viewKey;
    const isSingle = Boolean(opts.isSingle);
    const recite = Boolean(opts.recite);
    const searchKw = opts.search || "";
    const ansState = ui.answers[getAnswerKey(viewKey, q.id)];
    const hasAnswered = Boolean(ansState);
    const showSolution = recite || hasAnswered;
    const starred = isQuestionStarred(q);
    const isPassed = passedSet.has(q.id);
    const furnaceInfo = state.wrongFurnace[q.id];
    const isClearedInSession = viewKey === "wrong_furnace" && Boolean(ui.pendingFurnaceCleared[q.id]);

    let cardClass = "q-card" + (isSingle ? " single-card" : "");
    if (hasAnswered) {
      cardClass += ansState.isCorrect ? " state-correct" : " state-wrong";
    }

    const typeLabel = q.type === "judge" ? "判断" : "单选";
    const starLabel =
      q.zone === "water"
        ? (starred ? "★ 已入水题收藏" : "⭐ 进水题收藏")
        : (starred ? "★ 已收藏" : "⭐ 收藏");

    // 标签行
    let tagsHtml =
      '<span class="tag tag-type">' + typeLabel + "</span>" +
      '<span class="tag">#' + escapeHtml(q.id) + "</span>" +
      '<span class="tag">' + escapeHtml(q.subgroup) + "</span>";

    if (isSingle || viewKey !== "water") {
      tagsHtml += '<span class="tag tag-cluster">🔗 同考点连刷：' + escapeHtml(q.cluster_key) + "</span>";
    }
    if (showSolution && q.trap_tags && q.trap_tags.length > 0 && (isSingle || viewKey !== "water")) {
      tagsHtml += q.trap_tags
        .map(function (t) { return '<span class="tag tag-trap">' + escapeHtml(t) + "</span>"; })
        .join("");
    }
    if (furnaceInfo) {
      tagsHtml += '<span class="tag tag-mistake">🔥 错 ' + escapeHtml(furnaceInfo.count || 1) + " 次</span>";
    } else if (isClearedInSession) {
      tagsHtml += '<span class="tag tag-passed">✅ 已出炉</span>';
    }
    if (isPassed) {
      tagsHtml += '<span class="tag tag-passed">✓ 已Pass</span>';
    }

    // 右上角动作按钮
    let headActionsHtml =
      '<button type="button" class="btn btn-xs btn-star' +
      (starred ? " starred" : "") +
      '" data-action="toggle-star" data-qid="' +
      escapeHtml(q.id) +
      '">' +
      starLabel +
      "</button>";

    if (viewKey === "water_bookmarks") {
      headActionsHtml +=
        '<button type="button" class="btn btn-xs btn-success" data-action="remove-bookmark" data-qid="' +
        escapeHtml(q.id) +
        '">✅ 已记牢，移出水题收藏</button>';
    } else if (viewKey === "wrong_furnace" && !isClearedInSession) {
      headActionsHtml +=
        '<button type="button" class="btn btn-xs btn-soft" data-action="remove-furnace" data-qid="' +
        escapeHtml(q.id) +
        '">移出熔炉</button>';
    }

    // 选项按钮
    let optionsWrapClass = isSingle
      ? "single-options"
      : q.type === "judge"
      ? "batch-options-judge"
      : "batch-options-single";

    let optionsHtml = "";
    for (let i = 0; i < q.options.length; i++) {
      const optText = q.options[i];
      let optCls = "opt-btn";
      if (showSolution) {
        if (i === q.answer) {
          optCls += " opt-correct";
        } else if (hasAnswered && ansState.selected === i && !ansState.isCorrect) {
          optCls += " opt-wrong";
        }
      }
      const keyLabel =
        q.type === "judge"
          ? i === 0
            ? "✓"
            : "✗"
          : OPTION_LETTERS[i] || String(i + 1);
      const displayOpt =
        q.type === "judge"
          ? i === 0
            ? "正确"
            : "错误"
          : escapeHtml(optText);

      optionsHtml +=
        '<button type="button" class="' +
        optCls +
        '" data-action="answer-q" data-qid="' +
        escapeHtml(q.id) +
        '" data-opt="' +
        i +
        '">' +
        '<span class="opt-key">' +
        escapeHtml(keyLabel) +
        "</span>" +
        "<span>" +
        (q.type === "judge" ? displayOpt : escapeHtml(optText)) +
        "</span>" +
        "</button>";
    }

    // 解析与反馈区
    let feedbackHtml = "";
    const expVisible =
      (hasAnswered && (ansState.showExp || !ansState.isCorrect)) ||
      (recite && q.explanation);
    if (hasAnswered || expVisible) {
      const fbCls = hasAnswered
        ? ansState.isCorrect
          ? "q-feedback fb-correct"
          : "q-feedback fb-wrong"
        : "q-feedback";
      const rightAnswerText =
        q.type === "judge"
          ? q.answer === 0
            ? "正确"
            : "错误"
          : (OPTION_LETTERS[q.answer] || "") + ". " + (q.options[q.answer] || "");
      const statusHtml = hasAnswered
        ? '<div class="fb-status">' +
          (ansState.isCorrect
            ? "✅ 回答正确！" + (ansState.clearedFurnace ? " 🔥 已自动移出【错题熔炉】！" : "")
            : "❌ 回答错误！正确答案：【" + escapeHtml(rightAnswerText) + "】" +
              (q.zone === "water" ? "（已自动收入⭐水题收藏与🔥错题熔炉）" : "（已自动加入🔥错题熔炉）")) +
          "</div>"
        : '<div class="fb-status">👁️ 标准答案：【' + escapeHtml(rightAnswerText) + "】</div>";

      const expBtn = hasAnswered
        ? '<button type="button" class="btn btn-xs btn-ghost" data-action="toggle-exp" data-qid="' +
          escapeHtml(q.id) +
          '">' +
          (ansState.showExp ? "收起解析" : "展开解析 (E)") +
          "</button>"
        : "";

      const expBody =
        (hasAnswered ? ansState.showExp : recite)
          ? '<div class="fb-exp"><strong>解析：</strong>' +
            (q.explanation
              ? escapeHtml(q.explanation)
              : "原题暂未附带文字解析，请对照上方【30秒必背口诀卡】记忆核心考点。") +
            "</div>"
          : "";

      feedbackHtml =
        '<div class="' +
        fbCls +
        '">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
        statusHtml +
        expBtn +
        "</div>" +
        expBody +
        "</div>";
    }

    return (
      '<article class="' +
      cardClass +
      '" data-qid="' +
      escapeHtml(q.id) +
      '">' +
        '<div class="q-head">' +
          '<div class="q-tags">' +
          tagsHtml +
          "</div>" +
          '<div class="q-head-actions">' +
          headActionsHtml +
          "</div>" +
        "</div>" +
        '<div class="q-stem">' +
          (opts.seqNum ? '<span style="color:var(--text-muted);margin-right:6px;">' + opts.seqNum + ".</span>" : "") +
          renderHighlightedText(q.stem, showSolution ? q.highlight_terms : [], searchKw) +
        "</div>" +
        renderImagesHtml(q.images, isSingle) +
        '<div class="' +
        optionsWrapClass +
        '">' +
        optionsHtml +
        "</div>" +
        feedbackHtml +
      "</article>"
    );
  }

  // ==================== 渲染：刷题工具栏 + 列表/单题体 ====================
  function renderDrillToolbarHtml(viewKey, zs) {
    const isZone = ZONE_ORDER.includes(viewKey);
    const meta = isZone ? getZoneMeta(viewKey) : null;

    let title = "";
    let desc = "";
    if (isZone) {
      const icon = viewKey === "water" ? "🌊 " : viewKey === "numbers" ? "🔢 " : viewKey === "equipment" ? "⚡ " : "🚨 ";
      title = icon + meta.name;
      desc = meta.desc || "";
    } else if (viewKey === "water_bookmarks") {
      title = "⭐ 水题收藏（假水题/拿不准题专清）";
      desc = "集中你在水题速过区手动标星或答错的题，练会一道立即点「✅ 已记牢，移出水题收藏」。";
    } else if (viewKey === "wrong_furnace") {
      title = "🔥 错题熔炉（按错次降序攻坚）";
      desc = "汇集全库及模考答错题，默认开启「答对自动出炉」，考前目标：彻底清零！";
    }

    // 子专题胶囊
    let pillsHtml = "";
    if (isZone) {
      const zoneAll = allQuestions.filter(function (q) { return q.zone === viewKey; });
      const totalUnpassed = zoneAll.filter(function (q) { return !passedSet.has(q.id); }).length;
      const sgList = [];
      const seenSg = new Set();
      if (meta && Array.isArray(meta.subgroups)) {
        meta.subgroups.forEach(function (s) {
          if (!seenSg.has(s.name)) {
            seenSg.add(s.name);
            sgList.push(s.name);
          }
        });
      }
      zoneAll.forEach(function (q) {
        if (!seenSg.has(q.subgroup)) {
          seenSg.add(q.subgroup);
          sgList.push(q.subgroup);
        }
      });

      pillsHtml +=
        '<button type="button" class="pill' +
        (zs.subgroup === "ALL" ? " active" : "") +
        '" data-action="set-subgroup" data-subgroup="ALL">全部 <span class="pill-count">(' +
        totalUnpassed +
        "未过)</span></button>";

      sgList.forEach(function (sgName) {
        const sgItems = zoneAll.filter(function (q) { return q.subgroup === sgName; });
        const sgUnpassed = sgItems.filter(function (q) { return !passedSet.has(q.id); }).length;
        pillsHtml +=
          '<button type="button" class="pill' +
          (zs.subgroup === sgName ? " active" : "") +
          '" data-action="set-subgroup" data-subgroup="' +
          escapeHtml(sgName) +
          '">' +
          escapeHtml(sgName) +
          ' <span class="pill-count">(' +
          sgUnpassed +
          "/" +
          sgItems.length +
          ")</span></button>";
      });
    } else if (viewKey === "water_bookmarks") {
      pillsHtml =
        '<button type="button" class="pill' +
        (zs.scope === "water" ? " active" : "") +
        '" data-action="set-bm-scope" data-scope="water">水题收藏 <span class="pill-count">(' +
        waterBookmarkSet.size +
        ")</span></button>" +
        '<button type="button" class="pill' +
        (zs.scope === "hard" ? " active" : "") +
        '" data-action="set-bm-scope" data-scope="hard">硬核三区收藏 <span class="pill-count">(' +
        hardBookmarkSet.size +
        ")</span></button>" +
        '<button type="button" class="pill' +
        (zs.scope === "all" ? " active" : "") +
        '" data-action="set-bm-scope" data-scope="all">全部收藏</button>';
    }

    // 控制行
    const filterSegHtml = isZone
      ? '<div class="segmented" role="group" aria-label="通关过滤">' +
          '<button type="button" class="' + (zs.filter === "unpassed" ? "active" : "") + '" data-action="set-filter" data-filter="unpassed">只看未Pass</button>' +
          '<button type="button" class="' + (zs.filter === "all" ? "active" : "") + '" data-action="set-filter" data-filter="all">全部题目</button>' +
        "</div>"
      : "";

    const modeSegHtml =
      '<div class="segmented" role="group" aria-label="刷题模式">' +
        '<button type="button" class="' + (zs.mode === "single" ? "active" : "") + '" data-action="set-mode" data-mode="single">单题模式</button>' +
        '<button type="button" class="' + (zs.mode === "batch" && zs.batchSize === 10 ? "active" : "") + '" data-action="set-mode" data-mode="batch" data-size="10">10题/屏</button>' +
        '<button type="button" class="' + (zs.mode === "batch" && zs.batchSize === 15 ? "active" : "") + '" data-action="set-mode" data-mode="batch" data-size="15">15题/屏</button>' +
        '<button type="button" class="' + (zs.mode === "batch" && zs.batchSize === 20 ? "active" : "") + '" data-action="set-mode" data-mode="batch" data-size="20">20题/屏</button>' +
      "</div>";

    const reciteLabel = viewKey === "water" ? "👁️ 极速背题模式" : "👁️ 背题看答案";
    const autoNextOn = !state.settings || state.settings.autoNextOnCorrect !== false;
    const autoNextBtnHtml =
      '<button type="button" class="btn btn-sm auto-next-btn' +
      (autoNextOn ? " active" : "") +
      '" data-action="toggle-auto-next">' +
      (autoNextOn ? "⚡ 答对0.5s自动下题：开" : "⚡ 自动下题：关") +
      "</button>";
    const extraBtnsHtml =
      autoNextBtnHtml +
      (viewKey === "water_bookmarks"
        ? '<button type="button" class="btn btn-sm btn-soft" data-action="redrill-all">🔄 一键全部重刷</button>'
        : "") +
      (viewKey === "wrong_furnace"
        ? '<button type="button" class="btn btn-sm ' +
          (state.furnaceAutoRemove ? "btn-success" : "btn-soft") +
          '" data-action="toggle-furnace-auto">' +
          (state.furnaceAutoRemove ? "🔥 答对自动出炉：开" : "答对自动出炉：关") +
          "</button>" +
          '<button type="button" class="btn btn-sm btn-soft" data-action="redrill-furnace">🔄 重新刷本区</button>'
        : "");

    return (
      '<div class="card toolbar-card">' +
        '<div class="section-header">' +
          '<div>' +
            '<h2 class="section-title">' + escapeHtml(title) + "</h2>" +
            '<p class="section-desc">' + escapeHtml(desc) + "</p>" +
          "</div>" +
        "</div>" +
        (pillsHtml ? '<div class="pill-row">' + pillsHtml + "</div>" : "") +
        '<div class="controls-row">' +
          '<div class="controls-group">' +
            filterSegHtml +
            modeSegHtml +
            '<button type="button" class="btn btn-sm recite-toggle-btn' +
            (zs.recite ? " active" : "") +
            '" data-action="toggle-recite">' +
            reciteLabel +
            "</button>" +
            extraBtnsHtml +
          "</div>" +
          '<div class="controls-group">' +
            '<input type="search" class="search-input" id="drillSearchInput" placeholder="🔍 搜题干关键词 / 考点..." value="' +
            escapeHtml(zs.search || "") +
            '">' +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  function renderBatchBarHtml(viewKey, zs, batchQuestions, totalListCount, totalPages) {
    let answeredRightCount = 0;
    let answeredWrongCount = 0;
    let starredCount = 0;

    for (let i = 0; i < batchQuestions.length; i++) {
      const q = batchQuestions[i];
      const a = ui.answers[getAnswerKey(viewKey, q.id)];
      if (a) {
        if (a.isCorrect) answeredRightCount += 1;
        else answeredWrongCount += 1;
      }
      if (isQuestionStarred(q)) starredCount += 1;
    }

    const allRight =
      batchQuestions.length > 0 && answeredRightCount === batchQuestions.length;

    let passBtnHtml = "";
    if (viewKey === "water") {
      if (zs.recite) {
        const passable = batchQuestions.filter(function (q) {
          const a = ui.answers[getAnswerKey(viewKey, q.id)];
          return !isQuestionStarred(q) && (!a || a.isCorrect);
        }).length;
        passBtnHtml =
          '<button type="button" class="btn btn-sm btn-success" data-action="batch-pass-next">' +
          (starredCount === 0 && answeredWrongCount === 0
            ? "✅ 本批全对，一键 Pass 进入下一批"
            : "✅ 标星已留存，其余 " + passable + " 题一键 Pass → 下一批") +
          "</button>";
      } else if (allRight) {
        passBtnHtml =
          '<button type="button" class="btn btn-sm btn-success" data-action="batch-pass-next">✅ 本批全对，一键 Pass 进入下一批</button>';
      } else {
        passBtnHtml =
          '<button type="button" class="btn btn-sm btn-primary" data-action="batch-pass-next">⚡ 标记已答对项 Pass 并进入下一批 (' +
          answeredRightCount +
          "/" +
          batchQuestions.length +
          ")</button>";
      }
    } else if (ZONE_ORDER.includes(viewKey)) {
      passBtnHtml =
        '<button type="button" class="btn btn-sm btn-success" data-action="batch-pass-next">✅ 标记本批已过并进入下一批</button>';
    } else if (viewKey === "water_bookmarks") {
      passBtnHtml =
        '<button type="button" class="btn btn-sm btn-success" data-action="batch-remove-bookmarks">✅ 批量移出已答对收藏</button>';
    }

    return (
      '<div class="batch-action-bar">' +
        '<div class="batch-info">第 ' +
          (zs.page + 1) +
          " / " +
          Math.max(1, totalPages) +
          " 批（共 " +
          totalListCount +
          " 题）· 本屏答对 " +
          answeredRightCount +
          " · 答错 " +
          answeredWrongCount +
          " · 标星 " +
          starredCount +
        "</div>" +
        '<div class="batch-btns">' +
          '<button type="button" class="btn btn-sm btn-soft" data-action="batch-prev"' +
          (zs.page <= 0 ? " disabled" : "") +
          ">← 上一批</button>" +
          passBtnHtml +
          '<button type="button" class="btn btn-sm btn-soft" data-action="batch-next"' +
          (zs.page >= totalPages - 1 ? " disabled" : "") +
          ">下一批 →</button>" +
        "</div>" +
      "</div>"
    );
  }

  function renderDrillBodyHtml(viewKey) {
    const zs = ui.zoneState[viewKey];
    let list = [];
    if (ZONE_ORDER.includes(viewKey)) {
      list = getZoneQuestions(viewKey, zs, false);
    } else if (viewKey === "water_bookmarks") {
      list = getWaterBookmarkQuestions(zs);
    } else if (viewKey === "wrong_furnace") {
      list = getWrongFurnaceQuestions(zs);
    }

    // 空状态处理
    if (zs.mode === "batch" && list.length === 0) {
      return renderEmptyStateHtml(viewKey, zs);
    }

    if (zs.mode === "single") {
      let queueIds = ui.singleQueues[viewKey];
      if (!Array.isArray(queueIds)) {
        rebuildSingleQueue(viewKey);
        queueIds = ui.singleQueues[viewKey] || [];
      }
      if (queueIds.length === 0) {
        return renderEmptyStateHtml(viewKey, zs);
      }
      if (zs.index >= queueIds.length) zs.index = queueIds.length - 1;
      if (zs.index < 0) zs.index = 0;

      const curQ = questionMap.get(queueIds[zs.index]);
      if (!curQ) {
        return renderEmptyStateHtml(viewKey, zs);
      }

      const cardHtml = renderQuestionCardHtml(curQ, {
        viewKey,
        isSingle: true,
        recite: zs.recite,
        search: zs.search,
        seqNum: zs.index + 1
      });

      const navBar =
        '<div class="card single-nav-bar" style="margin-top:0;">' +
          '<div class="batch-info">当前第 <strong>' +
            (zs.index + 1) +
            "</strong> / " +
            queueIds.length +
            " 题（队列内支持 ← / → / Enter 极速切题）" +
          "</div>" +
          '<div class="controls-group">' +
            '<button type="button" class="btn btn-sm btn-soft" data-action="single-prev"' +
            (zs.index <= 0 ? " disabled" : "") +
            ">← 上一题</button>" +
            '<button type="button" class="btn btn-sm btn-soft" data-action="refresh-queue">🔄 刷新未过队列</button>' +
            '<button type="button" class="btn btn-sm btn-primary" data-action="single-next"' +
            (zs.index >= queueIds.length - 1 ? " disabled" : "") +
            ">下一题 →</button>" +
          "</div>" +
        "</div>";

      return cardHtml + navBar;
    }

    // 批量模式
    const size = zs.batchSize || 10;
    const totalPages = Math.max(1, Math.ceil(list.length / size));
    if (zs.page >= totalPages) zs.page = totalPages - 1;
    if (zs.page < 0) zs.page = 0;

    const start = zs.page * size;
    const batch = list.slice(start, start + size);

    const topBar = renderBatchBarHtml(viewKey, zs, batch, list.length, totalPages);
    const cardsHtml = batch
      .map(function (q, idx) {
        return renderQuestionCardHtml(q, {
          viewKey,
          isSingle: false,
          recite: zs.recite,
          search: zs.search,
          seqNum: start + idx + 1
        });
      })
      .join("");
    const bottomBar = renderBatchBarHtml(viewKey, zs, batch, list.length, totalPages);

    return topBar + '<div class="batch-list">' + cardsHtml + "</div>" + bottomBar;
  }

  function renderEmptyStateHtml(viewKey, zs) {
    if (viewKey === "wrong_furnace" && !zs.search) {
      return (
        '<div class="empty-state">' +
          '<div class="empty-icon">🎉</div>' +
          '<h3 class="empty-title">错题熔炉已彻底清零！</h3>' +
          '<p class="empty-desc">所有历史错题都已被你亲手熔炼过关。现在去跑一套 100 题全真模拟考检验 90+ 实力吧！</p>' +
          '<button type="button" class="btn btn-primary" data-jump-view="mock_exam">📝 前往全真模拟考</button>' +
        "</div>"
      );
    }
    if (viewKey === "water_bookmarks" && !zs.search) {
      return (
        '<div class="empty-state">' +
          '<div class="empty-icon">⭐</div>' +
          '<h3 class="empty-title">当前收藏夹为空</h3>' +
          '<p class="empty-desc">在水题速过区遇到拿不准或答错的题会自动进入这里，方便考前集中清零。</p>' +
          '<button type="button" class="btn btn-primary" data-jump-view="water">🌊 去水题速过区</button>' +
        "</div>"
      );
    }
    if (ZONE_ORDER.includes(viewKey) && zs.filter === "unpassed" && !zs.search) {
      return (
        '<div class="empty-state">' +
          '<div class="empty-icon">🏆</div>' +
          '<h3 class="empty-title">本筛选范围已全部通关！</h3>' +
          '<p class="empty-desc">恭喜！当前专题的未过题目已全部 Pass，可以切换为「全部题目」回顾或进入下一冲刺阶段。</p>' +
          '<div class="controls-group" style="justify-content:center;">' +
            '<button type="button" class="btn btn-soft" data-action="set-filter" data-filter="all">查看全部题目</button>' +
            '<button type="button" class="btn btn-primary" data-jump-view="overview">🏠 返回作战总览</button>' +
          "</div>" +
        "</div>"
      );
    }
    return (
      '<div class="empty-state">' +
        '<div class="empty-icon">🔍</div>' +
        '<h3 class="empty-title">没有匹配到相关题目</h3>' +
        '<p class="empty-desc">试试清空搜索关键词，或切换为「全部题目」。</p>' +
      "</div>"
    );
  }

  function renderDrillView(viewKey) {
    const zs = ui.zoneState[viewKey];
    const cheatsheetHtml = ZONE_ORDER.includes(viewKey) ? renderCheatsheetCardHtml(viewKey, zs) : "";
    return (
      renderDrillToolbarHtml(viewKey, zs) +
      '<div id="cheatsheetSlot">' + cheatsheetHtml + "</div>" +
      '<div id="drillBody">' + renderDrillBodyHtml(viewKey) + "</div>"
    );
  }

  // 仅局部刷新口诀与题目区（保留搜索框输入焦点）
  function refreshDrillContentOnly() {
    const viewKey = ui.view;
    const zs = ui.zoneState[viewKey];
    if (!zs) return;
    const csSlot = document.getElementById("cheatsheetSlot");
    const bodyEl = document.getElementById("drillBody");
    if (csSlot) csSlot.innerHTML = ZONE_ORDER.includes(viewKey) ? renderCheatsheetCardHtml(viewKey, zs) : "";
    if (bodyEl) bodyEl.innerHTML = renderDrillBodyHtml(viewKey);
  }

  // ==================== 全真模拟考 ====================
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function pickExamQuestions(mode) {
    const needJudge = 70;
    const needSingle = 30;
    const allJudge = allQuestions.filter(function (q) { return q.type === "judge"; });
    const allSingle = allQuestions.filter(function (q) { return q.type === "single"; });

    if (mode === "random") {
      return shuffleArray(allJudge)
        .slice(0, needJudge)
        .concat(shuffleArray(allSingle).slice(0, needSingle));
    }

    // 薄弱靶向押题卷：优先从错题熔炉/收藏/硬核未过题中抽取约 70%
    function isWeak(q) {
      if (state.wrongFurnace[q.id]) return 3;
      if (waterBookmarkSet.has(q.id) || hardBookmarkSet.has(q.id)) return 2;
      if (q.zone !== "water" && !passedSet.has(q.id)) return 1;
      return 0;
    }

    function pickByWeak(pool, totalNeed) {
      const weakHigh = shuffleArray(pool.filter(function (q) { return isWeak(q) >= 2; }));
      const weakMid = shuffleArray(pool.filter(function (q) { return isWeak(q) === 1; }));
      const rest = shuffleArray(pool.filter(function (q) { return isWeak(q) === 0; }));
      const weakTarget = Math.round(totalNeed * 0.7);
      const weakCombined = weakHigh.concat(weakMid);
      const pickedWeak = weakCombined.slice(0, weakTarget);
      const usedIds = new Set(pickedWeak.map(function (q) { return q.id; }));
      const remainingPool = rest.concat(weakCombined.slice(weakTarget)).filter(function (q) {
        return !usedIds.has(q.id);
      });
      return pickedWeak.concat(remainingPool.slice(0, Math.max(0, totalNeed - pickedWeak.length)));
    }

    return pickByWeak(allJudge, needJudge).concat(pickByWeak(allSingle, needSingle));
  }

  function startMockExam(mode) {
    cancelAutoNext();
    stopExamTimer();
    const questions = pickExamQuestions(mode);
    if (!questions || questions.length === 0) {
      showToast("⚠️ 题库为空，无法生成模拟考试卷");
      return;
    }
    ui.exam = {
      phase: "running",
      mode,
      questions,
      userAnswers: {},
      flagged: {},
      currentIndex: 0,
      remainingSec: MOCK_EXAM_SECONDS,
      timerId: null,
      startedAt: Date.now(),
      confirmSubmit: false,
      result: null,
      wrongsAddedToFurnace: false
    };
    ui.exam.timerId = window.setInterval(function () {
      if (ui.exam.phase !== "running") return;
      if (ui.exam.remainingSec > 0) {
        ui.exam.remainingSec -= 1;
        const tEl = document.getElementById("examTimerText");
        if (tEl) tEl.textContent = formatDurationMS(ui.exam.remainingSec);
      } else {
        showToast("⏰ 90分钟考试时间到，系统自动交卷！");
        submitMockExam(true);
      }
    }, 1000);
    renderMain();
  }

  function stopExamTimer() {
    if (ui.exam.timerId) {
      window.clearInterval(ui.exam.timerId);
      ui.exam.timerId = null;
    }
  }

  function submitMockExam(force) {
    const qs = ui.exam.questions;
    const answeredCount = Object.keys(ui.exam.userAnswers).length;
    if (!force && answeredCount < qs.length && !ui.exam.confirmSubmit) {
      ui.exam.confirmSubmit = true;
      renderMain();
      return;
    }

    stopExamTimer();
    let score = 0;
    const zoneBreakdown = {};
    ZONE_ORDER.forEach(function (z) {
      zoneBreakdown[z] = { total: 0, correct: 0 };
    });
    const wrongList = [];

    for (let i = 0; i < qs.length; i++) {
      const q = qs[i];
      const userAns = ui.exam.userAnswers[i];
      const isRight = userAns === q.answer;
      if (zoneBreakdown[q.zone]) {
        zoneBreakdown[q.zone].total += 1;
        if (isRight) zoneBreakdown[q.zone].correct += 1;
      }
      if (isRight) {
        score += 1;
      } else {
        wrongList.push({
          seq: i + 1,
          q,
          userAns: typeof userAns === "number" ? userAns : -1
        });
      }
    }

    const durationSec = Math.max(1, MOCK_EXAM_SECONDS - ui.exam.remainingSec);
    const nowStr = new Date().toLocaleString("zh-CN", { hour12: false });
    const record = {
      id: "exam_" + Date.now(),
      date: nowStr,
      mode: ui.exam.mode,
      score,
      total: qs.length,
      passed90: score >= 90,
      passed80: score >= 80,
      durationSec,
      zoneBreakdown
    };
    state.examHistory.unshift(record);
    if (state.examHistory.length > 20) state.examHistory.length = 20;
    saveState();

    ui.exam.phase = "result";
    ui.exam.confirmSubmit = false;
    ui.exam.result = {
      score,
      total: qs.length,
      durationSec,
      zoneBreakdown,
      wrongList
    };
    renderMain();
  }

  function renderMockExamView() {
    if (ui.exam.phase === "running") {
      const qs = ui.exam.questions;
      const idx = ui.exam.currentIndex;
      const q = qs[idx];
      const answeredCount = Object.keys(ui.exam.userAnswers).length;
      const userSelected = ui.exam.userAnswers[idx];
      const isFlagged = Boolean(ui.exam.flagged[idx]);

      let gridHtml = "";
      for (let i = 0; i < qs.length; i++) {
        let cls = "exam-num-btn";
        if (typeof ui.exam.userAnswers[i] === "number") cls += " answered";
        if (i === idx) cls += " current";
        if (ui.exam.flagged[i]) cls += " flagged";
        gridHtml +=
          '<button type="button" class="' +
          cls +
          '" data-action="exam-jump" data-idx="' +
          i +
          '">' +
          (i + 1) +
          "</button>";
      }

      let optionsHtml = "";
      for (let i = 0; i < q.options.length; i++) {
        const isSel = userSelected === i;
        const keyLabel =
          q.type === "judge" ? (i === 0 ? "✓" : "✗") : OPTION_LETTERS[i] || String(i + 1);
        const optLabel = q.type === "judge" ? (i === 0 ? "正确" : "错误") : escapeHtml(q.options[i]);
        optionsHtml +=
          '<button type="button" class="opt-btn' +
          (isSel ? " opt-selected" : "") +
          '" data-action="exam-answer" data-opt="' +
          i +
          '">' +
          '<span class="opt-key">' +
          escapeHtml(keyLabel) +
          "</span><span>" +
          optLabel +
          "</span></button>";
      }

      return (
        '<div class="card batch-action-bar">' +
          '<div class="batch-info">' +
            '<span class="tag tag-type" style="margin-right:8px;">' +
            (ui.exam.mode === "targeted" ? "🎯 薄弱靶向押题卷" : "🎲 全库随机真考卷") +
            "</span>" +
            '剩余时间：<strong id="examTimerText" style="color:var(--primary);font-size:16px;">' +
            formatDurationMS(ui.exam.remainingSec) +
            "</strong> · 已答 " +
            answeredCount +
            " / " +
            qs.length +
            " 题" +
          "</div>" +
          '<div class="controls-group">' +
            (ui.exam.confirmSubmit
              ? '<span style="color:var(--wrong);font-size:13px;font-weight:700;">尚有 ' +
                (qs.length - answeredCount) +
                ' 题未答，确认交卷？</span>' +
                '<button type="button" class="btn btn-sm btn-danger" data-action="exam-submit-force">确认交卷</button>' +
                '<button type="button" class="btn btn-sm btn-ghost" data-action="exam-cancel-submit">继续答题</button>'
              : '<button type="button" class="btn btn-sm btn-primary" data-action="exam-submit">📤 交卷评分</button>') +
            '<button type="button" class="btn btn-sm btn-ghost" data-action="exam-abort">退出考试</button>' +
          "</div>" +
        "</div>" +

        '<div class="exam-layout">' +
          '<div class="q-card single-card">' +
            '<div class="q-head">' +
              '<div class="q-tags">' +
                '<span class="tag tag-type">第 ' + (idx + 1) + " / " + qs.length + " 题</span>" +
                '<span class="tag">' + (q.type === "judge" ? "判断题 (1分)" : "单选题 (1分)") + "</span>" +
              "</div>" +
              '<button type="button" class="btn btn-xs btn-star' +
              (isFlagged ? " starred" : "") +
              '" data-action="exam-flag">' +
              (isFlagged ? "🚩 已标记待查" : "🏳️ 标记待查") +
              "</button>" +
            "</div>" +
            '<div class="q-stem">' + escapeHtml(q.stem) + "</div>" +
            renderImagesHtml(q.images, true) +
            '<div class="single-options">' + optionsHtml + "</div>" +
            '<div class="single-nav-bar">' +
              '<button type="button" class="btn btn-sm btn-soft" data-action="exam-prev"' +
              (idx <= 0 ? " disabled" : "") +
              ">← 上一题</button>" +
              '<span class="batch-info">支持快捷键 1/2 判断，A-D 单选，←/→ 切题</span>' +
              '<button type="button" class="btn btn-sm btn-primary" data-action="exam-next"' +
              (idx >= qs.length - 1 ? " disabled" : "") +
              ">下一题 →</button>" +
            "</div>" +
          "</div>" +

          '<aside class="exam-sheet-card">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;">' +
              "<strong>答题卡 (1~" + qs.length + ")</strong>" +
              '<span style="font-size:12px;color:var(--text-muted);">' + answeredCount + "/" + qs.length + "</span>" +
            "</div>" +
            '<div class="exam-grid">' + gridHtml + "</div>" +
          "</aside>" +
        "</div>"
      );
    }

    if (ui.exam.phase === "result" && ui.exam.result) {
      const res = ui.exam.result;
      const verdictHtml =
        res.score >= 90
          ? '<span style="color:var(--correct);font-weight:800;font-size:18px;">🏆 突破 90 分稳过标杆！</span>'
          : res.score >= 80
          ? '<span style="color:var(--primary);font-weight:800;font-size:18px;">✅ 达到 80 分及格线（建议清错题冲 90+）</span>'
          : '<span style="color:var(--wrong);font-weight:800;font-size:18px;">⚠️ 暂未及格，立即将错题送入错题熔炉回炉！</span>';

      const barsHtml = ZONE_ORDER.map(function (z) {
        const stat = res.zoneBreakdown[z] || { total: 0, correct: 0 };
        const pct = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
        const zm = getZoneMeta(z);
        return (
          '<div class="zone-bar-item">' +
            '<div class="stage-progress-row"><span>' + escapeHtml(zm.name) + "</span><span>" + stat.correct + "/" + stat.total + " (" + pct + "%)</span></div>" +
            '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
          "</div>"
        );
      }).join("");

      const wrongHtml =
        res.wrongList.length === 0
          ? '<div class="empty-state"><div class="empty-icon">💯</div><h3 class="empty-title">满分通关，零错题！</h3></div>'
          : res.wrongList
              .map(function (item) {
                const q = item.q;
                const userText =
                  item.userAns < 0
                    ? "未作答"
                    : q.type === "judge"
                    ? item.userAns === 0
                      ? "正确"
                      : "错误"
                    : (OPTION_LETTERS[item.userAns] || "") + ". " + (q.options[item.userAns] || "");
                const rightText =
                  q.type === "judge"
                    ? q.answer === 0
                      ? "正确"
                      : "错误"
                    : (OPTION_LETTERS[q.answer] || "") + ". " + (q.options[q.answer] || "");
                return (
                  '<div class="q-card state-wrong">' +
                    '<div class="q-head">' +
                      '<div class="q-tags">' +
                        '<span class="tag tag-type">第 ' + item.seq + " 题</span>" +
                        '<span class="tag">' + escapeHtml(getZoneMeta(q.zone).name) + "</span>" +
                        '<span class="tag">' + escapeHtml(q.subgroup) + "</span>" +
                      "</div>" +
                    "</div>" +
                    '<div class="q-stem">' + escapeHtml(q.stem) + "</div>" +
                    renderImagesHtml(q.images, false) +
                    '<div class="q-feedback fb-wrong">' +
                      '<div class="fb-status">你的答案：' + escapeHtml(userText) + " ｜ 正确答案：【" + escapeHtml(rightText) + "】</div>" +
                      (q.explanation ? '<div class="fb-exp"><strong>解析：</strong>' + escapeHtml(q.explanation) + "</div>" : "") +
                    "</div>" +
                  "</div>"
                );
              })
              .join("");

      return (
        '<div class="card exam-result-banner">' +
          "<div>" +
            '<div style="color:var(--text-muted);font-size:13px;font-weight:600;">本次全真模拟考成绩（用时 ' + formatDurationMS(res.durationSec) + "）</div>" +
            '<div class="exam-score-big" style="color:' + (res.score >= 80 ? "var(--correct)" : "var(--wrong)") + ';">' + res.score + ' <span style="font-size:18px;font-weight:600;">/ 100 分</span></div>' +
            '<div style="margin-top:6px;">' + verdictHtml + "</div>" +
          "</div>" +
          '<div class="controls-group">' +
            (res.wrongList.length > 0
              ? '<button type="button" class="btn btn-danger" id="examPushFurnaceBtn" data-action="exam-push-furnace"' +
                (ui.exam.wrongsAddedToFurnace ? " disabled" : "") +
                ">" +
                (ui.exam.wrongsAddedToFurnace
                  ? "✅ 已将 " + res.wrongList.length + " 道错题加入熔炉"
                  : "🔥 错题全部加入错题熔炉 (" + res.wrongList.length + "题)") +
                "</button>"
              : "") +
            '<button type="button" class="btn btn-soft" data-action="exam-back-setup">返回组卷</button>' +
            '<button type="button" class="btn btn-primary" data-action="exam-start" data-mode="' + escapeHtml(ui.exam.mode) + '">再考一套</button>' +
          "</div>" +
        "</div>" +

        '<div class="card">' +
          '<h3 class="section-title" style="font-size:16px;margin-bottom:12px;">📊 四大分区正确率诊断</h3>' +
          '<div class="zone-bars-grid">' + barsHtml + "</div>" +
        "</div>" +

        '<div class="card">' +
          '<h3 class="section-title" style="font-size:16px;margin-bottom:12px;">❌ 错题复盘与解析 (' + res.wrongList.length + " 题)</h3>" +
          '<div class="batch-list">' + wrongHtml + "</div>" +
        "</div>"
      );
    }

    // 组卷界面 (setup)
    const historyRows = state.examHistory
      .map(function (h) {
        return (
          "<tr>" +
          "<td>" + escapeHtml(h.date) + "</td>" +
          "<td>" + escapeHtml(h.mode === "targeted" ? "薄弱靶向押题卷" : "全库随机真考卷") + "</td>" +
          "<td><strong>" + escapeHtml(h.score) + " / 100</strong></td>" +
          "<td>" + formatDurationMS(h.durationSec || 0) + "</td>" +
          "<td>" + (h.score >= 90 ? "🏆 90+稳过" : h.score >= 80 ? "✅ 及格" : "⚠️ 未及格") + "</td>" +
          "</tr>"
        );
      })
      .join("");

    return (
      '<div class="card">' +
        '<h2 class="section-title">📝 高压电工作业 · 全真模拟考</h2>' +
        '<p class="section-desc">严格对齐国家机考标准：<strong>70 道判断 + 30 道单选 = 100 题</strong>，每题 1 分，满分 100 分，80 分及格，90 分稳过标杆，限时 90 分钟。</p>' +
        '<div class="exam-setup-grid" style="margin-top:16px;">' +
          '<div class="exam-mode-card recommended">' +
            "<div>" +
              '<span class="tag tag-type" style="margin-bottom:8px;">强烈推荐</span>' +
              '<h3 style="margin:0 0 6px;font-size:17px;">🎯 薄弱靶向押题卷</h3>' +
              '<p style="margin:0;color:var(--text-secondary);font-size:13.5px;">优先从你的「🔥错题熔炉」「⭐水题收藏」及数字/设备/陷阱未熟题中抽取 70%，其余 30% 全库补齐，专攻薄弱点提分最快。</p>' +
            "</div>" +
            '<button type="button" class="btn btn-primary btn-lg" data-action="exam-start" data-mode="targeted">开始薄弱靶向押题考 (100题)</button>' +
          "</div>" +
          '<div class="exam-mode-card">' +
            "<div>" +
              '<span class="tag" style="margin-bottom:8px;">真实考场仿真</span>' +
              '<h3 style="margin:0 0 6px;font-size:17px;">🎲 全库随机真考卷</h3>' +
              '<p style="margin:0;color:var(--text-secondary);font-size:13.5px;">从全库 ' + allQuestions.length + ' 题中完全随机抽取 70 道判断 + 30 道单选，全面检验裸考真实水平。</p>' +
            "</div>" +
            '<button type="button" class="btn btn-soft btn-lg" data-action="exam-start" data-mode="random">开始全库随机真考 (100题)</button>' +
          "</div>" +
        "</div>" +
      "</div>" +

      '<div class="card">' +
        '<h3 class="section-title" style="font-size:16px;margin-bottom:10px;">📜 历史模拟考成绩单</h3>' +
        (state.examHistory.length === 0
          ? '<p style="color:var(--text-muted);margin:0;">暂无模拟考记录，完成一套 100 题测试后会永久保存在本地。</p>'
          : '<table class="history-table"><thead><tr><th>交卷时间</th><th>组卷模式</th><th>分数</th><th>用时</th><th>结果</th></tr></thead><tbody>' +
            historyRows +
            "</tbody></table>") +
      "</div>"
    );
  }

  // 主渲染入口
  function renderMain() {
    const main = document.getElementById("mainContent");
    if (!main) return;
    if (ui.view === "overview") {
      main.innerHTML = renderOverview();
    } else if (ui.view === "mock_exam") {
      main.innerHTML = renderMockExamView();
    } else {
      main.innerHTML = renderDrillView(ui.view);
    }
  }

  // ==================== 弹窗逻辑 ====================
  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove("hidden");
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add("hidden");
    if (id === "backupModal") {
      ui.resetConfirmPending = false;
      const hint = document.getElementById("resetConfirmHint");
      if (hint) hint.classList.add("hidden");
    }
  }

  function isAnyModalOpen() {
    return Boolean(document.querySelector(".modal-backdrop:not(.hidden)"));
  }

  function renderCheatsheetModalContent() {
    const body = document.getElementById("cheatsheetModalBody");
    if (!body) return;
    let html = "";
    ZONE_ORDER.forEach(function (z) {
      const zc = CHEATSHEET.zones && CHEATSHEET.zones[z];
      if (!zc) return;
      html +=
        '<div class="cheatsheet-card" style="margin-bottom:14px;">' +
          '<div class="cheatsheet-card-title">' + escapeHtml(zc.title) + "</div>" +
          (zc.slogan ? '<div class="cheatsheet-slogan">🔥 ' + escapeHtml(zc.slogan) + "</div>" : "") +
          '<ul class="cheatsheet-bullets">' +
          (zc.bullets || []).map(function (b) { return "<li>" + escapeHtml(b) + "</li>"; }).join("") +
          "</ul>" +
        "</div>";
    });

    const traps = Array.isArray(CHEATSHEET.top_traps) ? CHEATSHEET.top_traps : [];
    if (traps.length > 0) {
      html += '<h3 style="margin:18px 0 8px;">🚨 20 大反直觉高频陷阱对照</h3><div class="trap-list">';
      traps.forEach(function (item, idx) {
        html +=
          '<div class="trap-item">' +
            '<div class="trap-bad">' + (idx + 1) + ". 误区：" + escapeHtml(item.trap) + "</div>" +
            '<div class="trap-good">✅ 正解：' + escapeHtml(item.truth) + "</div>" +
          "</div>";
      });
      html += "</div>";
    }
    body.innerHTML = html;
  }

  function openLightbox(src) {
    const img = document.getElementById("lightboxImg");
    if (img) img.src = src;
    openModal("lightboxModal");
  }

  function syncCustomFormAnswerOptions() {
    const typeEl = document.getElementById("cqType");
    const wrapEl = document.getElementById("cqOptionsWrap");
    const ansEl = document.getElementById("cqAnswer");
    if (!typeEl || !wrapEl || !ansEl) return;
    if (typeEl.value === "single") {
      wrapEl.classList.remove("hidden");
      ansEl.innerHTML =
        '<option value="0">A</option>' +
        '<option value="1">B</option>' +
        '<option value="2">C</option>' +
        '<option value="3">D</option>';
    } else {
      wrapEl.classList.add("hidden");
      ansEl.innerHTML = '<option value="0">正确</option><option value="1">错误</option>';
    }
  }

  function handleCustomQuestionSubmit(e) {
    e.preventDefault();
    const zone = document.getElementById("cqZone").value;
    const type = document.getElementById("cqType").value;
    const stem = document.getElementById("cqStem").value.trim();
    const exp = document.getElementById("cqExp").value.trim();
    let answer = parseInt(document.getElementById("cqAnswer").value, 10) || 0;

    if (!stem) {
      showToast("请输入题干内容");
      return;
    }

    let options = ["正确", "错误"];
    if (type === "single") {
      const a = document.getElementById("cqOptA").value.trim();
      const b = document.getElementById("cqOptB").value.trim();
      const c = document.getElementById("cqOptC").value.trim();
      const d = document.getElementById("cqOptD").value.trim();
      if (!a || !b || !c) {
        showToast("单选题请至少填写 A、B、C 三个选项");
        return;
      }
      options = d ? [a, b, c, d] : [a, b, c];
      if (answer >= options.length) answer = options.length - 1;
    }

    const newQ = {
      id: "custom_" + Date.now(),
      sourceId: "wechat_custom",
      type,
      stem,
      images: [],
      options,
      answer,
      explanation: exp,
      orig_cat: "微信补录",
      b1_chapter: "微信错题",
      zone,
      subgroup: "微信补录错题",
      cluster_key: "个人微信错题",
      trap_tags: ["微信补录"],
      highlight_terms: [],
      isCustom: true
    };

    state.customQuestions.push(newQ);
    addToWrongFurnace(newQ.id);
    rebuildQuestionIndex();
    saveState();
    updateHeaderAndBadges();

    e.target.reset();
    syncCustomFormAnswerOptions();
    closeModal("customModal");
    showToast("✅ 已保存补录错题并加入🔥错题熔炉！");

    if (ui.view === "wrong_furnace" || ui.view === zone || ui.view === "overview") {
      if (ui.view === "wrong_furnace" || ui.view === zone) {
        rebuildSingleQueue(ui.view);
      }
      renderMain();
    }
  }

  function handleExportBackup() {
    saveState();
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-");
    a.href = url;
    a.download = "hv_sprint_backup_" + stamp + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("📤 进度备份已导出");
  }

  function handleImportBackup(file) {
    const statusEl = document.getElementById("importBackupStatus");
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function () {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.passedIds)) {
          throw new Error("格式无效");
        }
        const serialized = JSON.stringify(parsed);
        memoryStorageFallback = serialized;
        try {
          window.localStorage.setItem(STORAGE_KEY, serialized);
        } catch (_storageErr) {
          // 忽略隐私模式或配额限制，保留内存态
        }
        state = loadState();
        passedSet = new Set(state.passedIds.map(String));
        waterBookmarkSet = new Set(state.waterBookmarks.map(String));
        hardBookmarkSet = new Set(state.hardBookmarks.map(String));
        rebuildQuestionIndex();
        applyTheme();
        updateSprintTimerUI();
        updateHeaderAndBadges();
        ui.answers = {};
        ui.pendingFurnaceCleared = {};
        ui.singleQueues = {};
        cancelAutoNext();
        renderMain();
        if (statusEl) {
          statusEl.textContent = "✅ 恢复成功！已加载 " + passedSet.size + " 道通关题与 " + Object.keys(state.wrongFurnace).length + " 道熔炉错题。";
          statusEl.style.color = "var(--correct)";
        }
        showToast("📥 进度导入恢复成功");
      } catch (_err) {
        if (statusEl) {
          statusEl.textContent = "❌ 导入失败：请选择有效的冲刺台 JSON 备份文件。";
          statusEl.style.color = "var(--wrong)";
        }
      }
    };
    reader.readAsText(file, "utf-8");
  }

  function handleResetProgress() {
    const hint = document.getElementById("resetConfirmHint");
    if (!ui.resetConfirmPending) {
      ui.resetConfirmPending = true;
      if (hint) hint.classList.remove("hidden");
      return;
    }
    cancelAutoNext();
    const keepTheme = state.theme;
    state = createDefaultState();
    state.theme = keepTheme;
    passedSet = new Set();
    waterBookmarkSet = new Set();
    hardBookmarkSet = new Set();
    ui.answers = {};
    ui.pendingFurnaceCleared = {};
    ui.singleQueues = {};
    ZONE_ORDER.concat(["water_bookmarks", "wrong_furnace"]).forEach(function (k) {
      ui.zoneState[k].page = 0;
      ui.zoneState[k].index = 0;
      ui.zoneState[k].deferredIds = new Set();
    });
    rebuildQuestionIndex();
    saveState();
    updateSprintTimerUI();
    updateHeaderAndBadges();
    closeModal("backupModal");
    renderMain();
    showToast("🗑️ 已清空全部刷题进度");
  }

  function handleAnswerAndAutoNext(qid, optIdx) {
    const viewKey = ui.view;
    const zs = ui.zoneState[viewKey];
    cancelAutoNext();
    const res = gradeQuestion(qid, optIdx, viewKey);
    refreshDrillContentOnly();

    const autoNextOn = !state.settings || state.settings.autoNextOnCorrect !== false;
    if (!res || !res.isCorrect || !autoNextOn || !zs || zs.recite) {
      return;
    }

    if (zs.mode === "single") {
      const expectedView = viewKey;
      const expectedIndex = zs.index;
      autoNextTimer = window.setTimeout(function () {
        autoNextTimer = null;
        if (ui.view !== expectedView) return;
        const curZs = ui.zoneState[expectedView];
        if (!curZs || curZs.mode !== "single" || curZs.index !== expectedIndex) return;
        const qArr = ui.singleQueues[expectedView] || [];
        if (curZs.index + 1 < qArr.length) {
          curZs.index += 1;
          refreshDrillContentOnly();
        } else {
          showToast("🎉 本组已刷到最后一题！");
        }
      }, 500);
      return;
    }

    if (zs.mode === "batch") {
      const expectedView = viewKey;
      const expectedPage = zs.page;
      autoNextTimer = window.setTimeout(function () {
        autoNextTimer = null;
        if (ui.view !== expectedView) return;
        const curZs = ui.zoneState[expectedView];
        if (!curZs || curZs.mode !== "batch" || curZs.page !== expectedPage) return;
        const bodyEl = document.getElementById("drillBody");
        if (!bodyEl) return;
        const cards = Array.prototype.slice.call(bodyEl.querySelectorAll(".q-card"));
        if (cards.length === 0) return;

        let curPos = -1;
        for (let i = 0; i < cards.length; i++) {
          if (cards[i].getAttribute("data-qid") === String(qid)) {
            curPos = i;
            break;
          }
        }
        let nextUnanswered = null;
        for (let i = curPos + 1; i < cards.length; i++) {
          if (!cards[i].classList.contains("state-correct") && !cards[i].classList.contains("state-wrong")) {
            nextUnanswered = cards[i];
            break;
          }
        }
        if (nextUnanswered) {
          const rect = nextUnanswered.getBoundingClientRect();
          if (rect.top > window.innerHeight * 0.72 || rect.bottom > window.innerHeight) {
            nextUnanswered.scrollIntoView({ behavior: "smooth", block: "center" });
          }
          return;
        }
        const allCorrect = cards.every(function (c) { return c.classList.contains("state-correct"); });
        if (allCorrect) {
          const bars = bodyEl.querySelectorAll(".batch-action-bar");
          const bottomBar = bars.length > 0 ? bars[bars.length - 1] : null;
          if (bottomBar) {
            const bRect = bottomBar.getBoundingClientRect();
            if (bRect.bottom > window.innerHeight || bRect.top < 0) {
              bottomBar.scrollIntoView({ behavior: "smooth", block: "center" });
            }
          }
        }
      }, 420);
    }
  }

  // ==================== 事件委派 ====================
  function handleMainClick(e) {
    // 图片点击放大
    const imgEl = e.target.closest("img[data-lightbox-src]");
    if (imgEl) {
      openLightbox(imgEl.getAttribute("data-lightbox-src"));
      return;
    }

    // 总览/空状态跳转视图
    const jumpEl = e.target.closest("[data-jump-view]");
    if (jumpEl) {
      switchView(jumpEl.getAttribute("data-jump-view"));
      return;
    }

    const actionEl = e.target.closest("[data-action]");
    if (!actionEl) return;
    const action = actionEl.getAttribute("data-action");
    const viewKey = ui.view;
    const zs = ui.zoneState[viewKey];

    if (action === "open-full-cheatsheet") {
      renderCheatsheetModalContent();
      openModal("cheatsheetModal");
      return;
    }
    if (action === "toggle-cheatsheet" && zs) {
      zs.cheatsheetOpen = !zs.cheatsheetOpen;
      refreshDrillContentOnly();
      return;
    }
    if (action === "set-subgroup" && zs) {
      cancelAutoNext();
      zs.subgroup = actionEl.getAttribute("data-subgroup") || "ALL";
      zs.page = 0;
      zs.index = 0;
      zs.deferredIds.clear();
      if (zs.mode === "single") rebuildSingleQueue(viewKey);
      renderMain();
      return;
    }
    if (action === "set-bm-scope" && zs) {
      cancelAutoNext();
      zs.scope = actionEl.getAttribute("data-scope") || "water";
      zs.page = 0;
      zs.index = 0;
      if (zs.mode === "single") rebuildSingleQueue(viewKey);
      renderMain();
      return;
    }
    if (action === "set-filter" && zs) {
      cancelAutoNext();
      zs.filter = actionEl.getAttribute("data-filter") || "unpassed";
      zs.page = 0;
      zs.index = 0;
      zs.deferredIds.clear();
      if (zs.mode === "single") rebuildSingleQueue(viewKey);
      renderMain();
      return;
    }
    if (action === "set-mode" && zs) {
      cancelAutoNext();
      const mode = actionEl.getAttribute("data-mode") || "single";
      const size = parseInt(actionEl.getAttribute("data-size") || "10", 10);
      zs.mode = mode;
      if (mode === "batch") zs.batchSize = size;
      zs.page = 0;
      zs.index = 0;
      if (viewKey === "wrong_furnace") ui.pendingFurnaceCleared = {};
      if (mode === "single") rebuildSingleQueue(viewKey);
      renderMain();
      return;
    }
    if (action === "toggle-recite" && zs) {
      cancelAutoNext();
      zs.recite = !zs.recite;
      renderMain();
      return;
    }
    if (action === "toggle-auto-next") {
      cancelAutoNext();
      if (!state.settings) state.settings = { autoNextOnCorrect: true };
      state.settings.autoNextOnCorrect = !state.settings.autoNextOnCorrect;
      saveState();
      renderMain();
      showToast(state.settings.autoNextOnCorrect ? "⚡ 已开启：答对 0.5 秒自动下一题" : "⏸️ 已关闭自动下一题");
      return;
    }
    if (action === "redrill-all" && viewKey === "water_bookmarks") {
      cancelAutoNext();
      clearViewAnswers("water_bookmarks");
      zs.page = 0;
      zs.index = 0;
      if (zs.mode === "single") rebuildSingleQueue(viewKey);
      renderMain();
      showToast("🔄 已重置收藏区作答状态，可以开始全部重刷！");
      return;
    }
    if (action === "redrill-furnace" && viewKey === "wrong_furnace") {
      cancelAutoNext();
      ui.pendingFurnaceCleared = {};
      clearViewAnswers("wrong_furnace");
      zs.page = 0;
      zs.index = 0;
      if (zs.mode === "single") rebuildSingleQueue(viewKey);
      renderMain();
      showToast("🔄 已刷新错题熔炉队列");
      return;
    }
    if (action === "toggle-furnace-auto") {
      state.furnaceAutoRemove = !state.furnaceAutoRemove;
      saveState();
      renderMain();
      return;
    }
    if (action === "answer-q") {
      const qid = actionEl.getAttribute("data-qid");
      const optIdx = parseInt(actionEl.getAttribute("data-opt"), 10);
      handleAnswerAndAutoNext(qid, optIdx);
      return;
    }
    if (action === "toggle-star") {
      const qid = actionEl.getAttribute("data-qid");
      toggleStarQuestion(qid);
      refreshDrillContentOnly();
      return;
    }
    if (action === "toggle-exp") {
      const qid = actionEl.getAttribute("data-qid");
      const aKey = getAnswerKey(viewKey, qid);
      if (ui.answers[aKey]) {
        ui.answers[aKey].showExp = !ui.answers[aKey].showExp;
        refreshDrillContentOnly();
      }
      return;
    }
    if (action === "remove-bookmark") {
      const qid = actionEl.getAttribute("data-qid");
      removeWaterBookmark(qid);
      if (zs && zs.mode === "single") rebuildSingleQueue(viewKey);
      refreshDrillContentOnly();
      return;
    }
    if (action === "remove-furnace") {
      const qid = actionEl.getAttribute("data-qid");
      removeFromWrongFurnace(qid);
      if (zs && zs.mode === "single") rebuildSingleQueue(viewKey);
      refreshDrillContentOnly();
      showToast("已从错题熔炉移出");
      return;
    }
    if (action === "batch-prev" && zs) {
      cancelAutoNext();
      if (viewKey === "wrong_furnace") ui.pendingFurnaceCleared = {};
      zs.page = Math.max(0, zs.page - 1);
      refreshDrillContentOnly();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (action === "batch-next" && zs) {
      cancelAutoNext();
      if (viewKey === "wrong_furnace") ui.pendingFurnaceCleared = {};
      zs.page += 1;
      refreshDrillContentOnly();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (action === "batch-pass-next" && zs) {
      cancelAutoNext();
      const list = getZoneQuestions(viewKey, zs, false);
      const size = zs.batchSize || 10;
      const start = zs.page * size;
      const batch = list.slice(start, start + size);
      let passCount = 0;

      batch.forEach(function (q) {
        const a = ui.answers[getAnswerKey(viewKey, q.id)];
        let shouldPass = false;
        if (viewKey === "water" && zs.recite) {
          // 极速背题模式：未标星且未答错的一键 Pass
          shouldPass = !isQuestionStarred(q) && (!a || a.isCorrect);
        } else if (viewKey === "water") {
          shouldPass = Boolean(a && a.isCorrect);
        } else {
          shouldPass = !a || a.isCorrect;
        }
        if (shouldPass) {
          passedSet.add(q.id);
          zs.deferredIds.delete(q.id);
          passCount += 1;
        } else if (zs.filter === "unpassed") {
          zs.deferredIds.add(q.id);
        }
      });

      saveState();
      updateHeaderAndBadges();
      if (zs.filter !== "unpassed") {
        zs.page += 1;
      }
      refreshDrillContentOnly();
      window.scrollTo({ top: 0, behavior: "smooth" });
      showToast("✅ 本批已 Pass " + passCount + " 题，进入下一批！");
      return;
    }
    if (action === "batch-remove-bookmarks" && zs) {
      const list = getWaterBookmarkQuestions(zs);
      const size = zs.batchSize || 10;
      const start = zs.page * size;
      const batch = list.slice(start, start + size);
      let removed = 0;
      batch.forEach(function (q) {
        const a = ui.answers[getAnswerKey(viewKey, q.id)];
        if (a && a.isCorrect) {
          waterBookmarkSet.delete(q.id);
          hardBookmarkSet.delete(q.id);
          removed += 1;
        }
      });
      saveState();
      updateHeaderAndBadges();
      refreshDrillContentOnly();
      showToast(removed > 0 ? "✅ 已移出 " + removed + " 道已答对收藏题" : "请先答对本批题目再批量移出");
      return;
    }
    if (action === "single-prev" && zs) {
      cancelAutoNext();
      zs.index = Math.max(0, zs.index - 1);
      refreshDrillContentOnly();
      return;
    }
    if (action === "single-next" && zs) {
      cancelAutoNext();
      const qArr = ui.singleQueues[viewKey] || [];
      zs.index = Math.min(Math.max(0, qArr.length - 1), zs.index + 1);
      refreshDrillContentOnly();
      return;
    }
    if (action === "refresh-queue" && zs) {
      cancelAutoNext();
      if (viewKey === "wrong_furnace") ui.pendingFurnaceCleared = {};
      zs.index = 0;
      rebuildSingleQueue(viewKey);
      refreshDrillContentOnly();
      showToast("🔄 已刷新当前队列");
      return;
    }

    // 模拟考动作
    if (action === "exam-start") {
      startMockExam(actionEl.getAttribute("data-mode") || "random");
      return;
    }
    if (action === "exam-answer") {
      const optIdx = parseInt(actionEl.getAttribute("data-opt"), 10);
      ui.exam.userAnswers[ui.exam.currentIndex] = optIdx;
      ui.exam.confirmSubmit = false;
      renderMain();
      return;
    }
    if (action === "exam-jump") {
      ui.exam.currentIndex = parseInt(actionEl.getAttribute("data-idx"), 10) || 0;
      renderMain();
      return;
    }
    if (action === "exam-prev") {
      ui.exam.currentIndex = Math.max(0, ui.exam.currentIndex - 1);
      renderMain();
      return;
    }
    if (action === "exam-next") {
      ui.exam.currentIndex = Math.min(ui.exam.questions.length - 1, ui.exam.currentIndex + 1);
      renderMain();
      return;
    }
    if (action === "exam-flag") {
      const ci = ui.exam.currentIndex;
      ui.exam.flagged[ci] = !ui.exam.flagged[ci];
      renderMain();
      return;
    }
    if (action === "exam-submit") {
      submitMockExam(false);
      return;
    }
    if (action === "exam-submit-force") {
      submitMockExam(true);
      return;
    }
    if (action === "exam-cancel-submit") {
      ui.exam.confirmSubmit = false;
      renderMain();
      return;
    }
    if (action === "exam-abort") {
      stopExamTimer();
      ui.exam.phase = "setup";
      renderMain();
      return;
    }
    if (action === "exam-back-setup") {
      ui.exam.phase = "setup";
      renderMain();
      return;
    }
    if (action === "exam-push-furnace" && ui.exam.result && !ui.exam.wrongsAddedToFurnace) {
      ui.exam.result.wrongList.forEach(function (item) {
        addToWrongFurnace(item.q.id);
      });
      ui.exam.wrongsAddedToFurnace = true;
      saveState();
      updateHeaderAndBadges();
      renderMain();
      showToast("🔥 已将全部 " + ui.exam.result.wrongList.length + " 道模考错题加入错题熔炉！");
    }
  }

  // 搜索框输入防跳焦点
  function handleMainInput(e) {
    if (e.target && e.target.id === "drillSearchInput") {
      cancelAutoNext();
      const viewKey = ui.view;
      const zs = ui.zoneState[viewKey];
      if (!zs) return;
      zs.search = e.target.value;
      zs.page = 0;
      zs.index = 0;
      if (viewKey === "wrong_furnace") ui.pendingFurnaceCleared = {};
      if (zs.mode === "single") rebuildSingleQueue(viewKey);
      refreshDrillContentOnly();
    }
  }

  // 键盘快捷键（1/2、A-D、Enter/左右、S、E）
  function handleKeyDown(e) {
    if (e.key === "Escape") {
      ["cheatsheetModal", "customModal", "backupModal", "lightboxModal"].forEach(closeModal);
      return;
    }
    if (isAnyModalOpen()) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target && e.target.isContentEditable)) {
      return;
    }

    const key = e.key;
    const upper = key.toUpperCase();

    // 模拟考中快捷键
    if (ui.view === "mock_exam" && ui.exam.phase === "running") {
      const eq = ui.exam.questions[ui.exam.currentIndex];
      if (!eq) return;
      if (eq.type === "judge" && (key === "1" || key === "2")) {
        e.preventDefault();
        ui.exam.userAnswers[ui.exam.currentIndex] = key === "1" ? 0 : 1;
        renderMain();
        return;
      }
      if (eq.type === "single" && ["A", "B", "C", "D"].includes(upper)) {
        const optIdx = OPTION_LETTERS.indexOf(upper);
        if (optIdx < eq.options.length) {
          e.preventDefault();
          ui.exam.userAnswers[ui.exam.currentIndex] = optIdx;
          renderMain();
        }
        return;
      }
      if (key === "ArrowLeft") {
        e.preventDefault();
        ui.exam.currentIndex = Math.max(0, ui.exam.currentIndex - 1);
        renderMain();
        return;
      }
      if (key === "ArrowRight" || key === "Enter") {
        e.preventDefault();
        ui.exam.currentIndex = Math.min(ui.exam.questions.length - 1, ui.exam.currentIndex + 1);
        renderMain();
      }
      return;
    }

    // 刷题单题模式快捷键
    const zs = ui.zoneState[ui.view];
    if (!zs || zs.mode !== "single") return;
    const qArr = ui.singleQueues[ui.view] || [];
    if (qArr.length === 0) return;
    const curQ = questionMap.get(qArr[zs.index]);
    if (!curQ) return;

    if (curQ.type === "judge" && (key === "1" || key === "2")) {
      e.preventDefault();
      handleAnswerAndAutoNext(curQ.id, key === "1" ? 0 : 1);
      return;
    }
    if (curQ.type === "single" && ["A", "B", "C", "D"].includes(upper)) {
      const optIdx = OPTION_LETTERS.indexOf(upper);
      if (optIdx < curQ.options.length) {
        e.preventDefault();
        handleAnswerAndAutoNext(curQ.id, optIdx);
      }
      return;
    }
    if (key === "ArrowLeft") {
      e.preventDefault();
      cancelAutoNext();
      if (zs.index > 0) {
        zs.index -= 1;
        refreshDrillContentOnly();
      }
      return;
    }
    if (key === "ArrowRight" || key === "Enter") {
      e.preventDefault();
      cancelAutoNext();
      if (zs.index < qArr.length - 1) {
        zs.index += 1;
        refreshDrillContentOnly();
      }
      return;
    }
    if (upper === "S") {
      e.preventDefault();
      toggleStarQuestion(curQ.id);
      refreshDrillContentOnly();
      return;
    }
    if (upper === "E") {
      e.preventDefault();
      const aKey = getAnswerKey(ui.view, curQ.id);
      if (ui.answers[aKey]) {
        ui.answers[aKey].showExp = !ui.answers[aKey].showExp;
        refreshDrillContentOnly();
      }
    }
  }

  // 初始化绑定
  function init() {
    rebuildQuestionIndex();
    applyTheme();
    updateSprintTimerUI();
    updateHeaderAndBadges();
    renderMain();

    // 导航栏点击
    const navList = document.getElementById("navList");
    if (navList) {
      navList.addEventListener("click", function (e) {
        const btn = e.target.closest(".nav-item[data-view]");
        if (btn) switchView(btn.getAttribute("data-view"));
      });
    }

    // 顶部按钮
    document.getElementById("sprintToggleBtn").addEventListener("click", toggleSprintTimer);
    document.getElementById("sprintResetBtn").addEventListener("click", resetSprintTimer);
    document.getElementById("toggleThemeBtn").addEventListener("click", toggleTheme);
    document.getElementById("openCheatsheetBtn").addEventListener("click", function () {
      renderCheatsheetModalContent();
      openModal("cheatsheetModal");
    });
    document.getElementById("openCustomBtn").addEventListener("click", function () {
      syncCustomFormAnswerOptions();
      openModal("customModal");
    });
    document.getElementById("openBackupBtn").addEventListener("click", function () {
      const statusEl = document.getElementById("importBackupStatus");
      if (statusEl) statusEl.textContent = "";
      openModal("backupModal");
    });

    // 弹窗关闭（按钮 & 背景遮罩）
    document.addEventListener("click", function (e) {
      const closeTarget = e.target.closest("[data-close-modal]");
      if (closeTarget) {
        closeModal(closeTarget.getAttribute("data-close-modal"));
        return;
      }
      if (e.target.classList && e.target.classList.contains("modal-backdrop")) {
        closeModal(e.target.id);
      }
    });

    // 补录微信错题表单
    document.getElementById("cqType").addEventListener("change", syncCustomFormAnswerOptions);
    document.getElementById("customQuestionForm").addEventListener("submit", handleCustomQuestionSubmit);

    // 备份导入与重置
    document.getElementById("exportBackupBtn").addEventListener("click", handleExportBackup);
    document.getElementById("importBackupFile").addEventListener("change", function (e) {
      if (e.target.files && e.target.files[0]) {
        handleImportBackup(e.target.files[0]);
      }
    });
    document.getElementById("resetProgressBtn").addEventListener("click", handleResetProgress);

    // 主内容区事件
    const main = document.getElementById("mainContent");
    main.addEventListener("click", handleMainClick);
    main.addEventListener("input", handleMainInput);

    // 键盘快捷键
    document.addEventListener("keydown", handleKeyDown);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
