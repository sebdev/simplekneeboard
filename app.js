(() => {
  "use strict";

  const STORAGE_KEYS = {
    KNEEBOARDS: "simplekb_kneeboards_v1",
    SELECTED_ID: "simplekb_selected_id_v1",
    THEME: "simplekb_theme_v1",
    KEYWORDS: "simplekb_keywords_v1",
    KEYWORDS_BLUE: "simplekb_keywords_blue_v1",
    KEYWORDS_GREEN: "simplekb_keywords_green_v1",
    INITIALIZED: "simplekb_initialized_v1"
  };

  const DEFAULT_KEYWORDS = "REQ, SELECT, GO, ENGAGE, SHOW, ABORT, HOLD, RTB";
  const CANVAS_WIDTH = 1024;
  const CANVAS_HEIGHT = 1365;
  const DCS_BACKUP_FILENAME = "simplekb-data.json";

  // ==========================================
  // Fiches d'exemple pour démarrer tout de suite
  // ==========================================
  function createSampleKneeboards() {
    const now = Date.now();
    return [
      {
        id: "sample-viacom",
        name: "Viacom Commands",
        targetFolder: "",
        enabled: true,
        mode: "text",
        sheetTheme: "gray",
        imageBg: "black",
        colLeft: `# ATC / TOUR & TERRAIN
REQ Takeoff — Demander décollage
REQ Landing — Demander atterrissage
REQ Taxi to Runway — Roulage piste
REQ Startup — Mise en route
SELECT Tune ATC — Régler fréquence ATC
ABORT Takeoff — Annuler décollage

# AWACS / OVERLORD
REQ Bogey Dope — Cap / distance menace
REQ Picture — Situation tactique globale
REQ Declare — Identifier contact verrouillé
REQ Vector to Homeplate — Cap retour base
REQ Vector to Tanker — Cap ravitailleur

# TANKER (TEXACO / SHELL / ARCO)
REQ Rejoin — Annoncer approche ravitailleur
REQ Refuel — Prêt à ravitailler (Precontact)
GO — Autorisation / Prêt (Clear)
ABORT — Interrompre ravitaillement`,
        colRight: `# FLIGHT / AILIERS
GO Trail / Spread / Echelon — Formation
ENGAGE Bandits — Engager chasseurs
ENGAGE Ground Targets — Attaquer sol
ENGAGE My Target — Engager ma cible
HOLD Position — Maintenir orbite
RTB — Retour base (Rejoin & Land)
GO Weapons Free / Weapons Hold

# JESTER / RIO (F-14)
SELECT Radar Mode TWS / RWS
SELECT Range 50 / 100 / 200
REQ Target — Verrouiller cible
SHOW Map / Marker — Afficher repère

# SUPERCARRIER / MARSHALL
REQ Inbound — Annoncer arrivée (Case I/III)
REQ Ball / Clara — Visuel miroir appontage
SELECT Tower / Marshall — Changer canal
SHOW Kneeboard — Ouvrir/masquer planchette`,
        imageDataUrl: null,
        writtenLocation: null,
        updatedAt: now - 3000
      },
      {
        id: "sample-hornet",
        name: "Hornet Quick Start",
        targetFolder: "FA-18C_hornet",
        enabled: true,
        mode: "text",
        sheetTheme: "gray",
        imageBg: "black",
        colLeft: `# 1. ALIMENTATION & APU
**BATT SW** → ON
**FIRE TEST** → A & B (vérifier voyants)
**APU SW** → ON (attendre voyant vert READY)
**ENG CRANK** → R (dès 20% N2 : **THROTTLE R** → IDLE)

# 2. MOTEUR GAUCHE & INS
**ENG CRANK** → L (dès 20% N2 : **THROTTLE L** → IDLE)
**BLEED AIR** → NORM (cycle si besoin)
SELECT **INS KNOB** → GND (ou CV sur porte-avions)
SELECT **STD HDG** sur AMPCD (alignement rapide ~1m30)
**APU SW** → OFF après stabilisation

# 3. AVIONIQUE & COMMANDES
**DDI L / R & AMPCD** → DAY
**HUD SYM** → ON / **HMD** → ON
**FCS RESET** + **T/O TRIM** (vérifier 12° stab)
**FLAPS** → HALF / **OBOGS** → ON`,
        colRight: `# 4. AVANT ROULAGE
**RADAR** → OPR
**INS** → NAV (ou IFA) dès OK
**EJECTION SEAT** → ARM
**CANOPY** → CLOSE
REQ Taxi — Demander roulage

# 5. FENCE IN (ENTRÉE ZONE)
**MASTER ARM** → ARM
SELECT **A/A** ou **A/G** Master Mode
SELECT **RWR / DISPENSER** → ON / BYPASS
**EXT LIGHTS** → OFF (ou NVG)
**TGP / FLIR** → ON / STBY → A/G
SHOW **SA PAGE** sur AMPCD
SHOW **EW PAGE** ou **STORES** sur DDI G

# 6. URGENCES / RAPPEL
GO **HOOK** → DN (Case I/III uniquement)
HOLD **BINGO** → Régler carburant mini
ABORT **Jettison** → SELECT Stores + PUSH`,
        imageDataUrl: null,
        writtenLocation: null,
        updatedAt: now - 2000
      },
      {
        id: "sample-viper",
        name: "Viper BVR & Weapons",
        targetFolder: "F-16C_50",
        enabled: false,
        mode: "text",
        sheetTheme: "dark",
        imageBg: "black",
        colLeft: `# A-A RADAR & BVR (F-16C)
SELECT **DOGFIGHT / MRM** (HOTAS)
**FCR** → RWS / TWS (TMS Right court = bascule)
**TMS Up** → Verrouiller cible (STT / BUG)
**TMS Down** → Déverrouiller / Reset
REQ **IFF Scan** → TMS Left (Interrogateur)
ENGAGE **AIM-120C** → Maintenir Pitbull (T-timer)

# DATALINK / HSD
**MIDS LVT** → ON (console droite)
SHOW **HSD** sur MFD Droit
SELECT **FCR** sur MFD Gauche`,
        colRight: `# A-G / TGP LITENING
SELECT **A-G** Master Mode
**TGP** → A-G / **LASER ARM** → ARM
**TMS Up** → Point Track / Area Track
**TMS Right** → Area Track
**DMS Down** → SOI vers MFD actif
ENGAGE **GBU-12** → Maintenir Pickle jusqu'au largage

# CONTRE-MESURES & RWR
**RWR POWER** → ON / **CMDS** → SEMI ou AUTO
**CMS Up** → Lancer programme chaff/flare
**CMS Down** → Consentement AUTO
RTB **TACAN / ILS** → DED T-ILS (1)`,
        imageDataUrl: null,
        writtenLocation: null,
        updatedAt: now - 1000
      }
    ];
  }

  // ==========================================
  // État applicatif
  // ==========================================
  const state = {
    kneeboards: [],
    selectedId: null,
    searchQuery: "",
    textViewMode: "split",
    keywordsRaw: DEFAULT_KEYWORDS,
    keywordsBlueRaw: "",
    keywordsGreenRaw: "",
    activeColInput: null,
    historyByKb: new Map(),
    dcsDirHandle: null,
    dcsDisplayLabel: ""
  };

  // ==========================================
  // Références DOM
  // ==========================================
  const el = {
    btnPasteImage: document.getElementById("btnPasteImage"),
    btnImport: document.getElementById("btnImport"),
    fileInput: document.getElementById("fileInput"),
    btnChooseDcsDir: document.getElementById("btnChooseDcsDir"),
    dcsStatus: document.getElementById("dcsStatus"),
    dcsFolderName: document.getElementById("dcsFolderName"),
    btnNew: document.getElementById("btnNew"),
    btnSave: document.getElementById("btnSave"),
    btnDelete: document.getElementById("btnDelete"),
    btnExportPng: document.getElementById("btnExportPng"),
    btnHelp: document.getElementById("btnHelp"),
    helpModal: document.getElementById("helpModal"),
    btnCloseHelp: document.getElementById("btnCloseHelp"),
    btnThemeToggle: document.getElementById("btnThemeToggle"),
    themeIcon: document.getElementById("themeIcon"),

    editorNameInput: document.getElementById("editorNameInput"),
    btnModeText: document.getElementById("btnModeText"),
    btnModeImage: document.getElementById("btnModeImage"),
    textToolbar: document.getElementById("textToolbar"),
    btnViewSplit: document.getElementById("btnViewSplit"),
    btnViewEdit: document.getElementById("btnViewEdit"),
    btnViewPreview: document.getElementById("btnViewPreview"),
    columnsCountSelect: document.getElementById("columnsCountSelect"),
    sheetThemeSelect: document.getElementById("sheetThemeSelect"),
    keywordsInput: document.getElementById("keywordsInput"),
    keywordsBlueInput: document.getElementById("keywordsBlueInput"),
    keywordsGreenInput: document.getElementById("keywordsGreenInput"),

    textWorkspace: document.getElementById("textWorkspace"),
    columnsEditor: document.getElementById("columnsEditor"),
    colLeftLabel: document.getElementById("colLeftLabel"),
    colLeftInput: document.getElementById("colLeftInput"),
    colRightInput: document.getElementById("colRightInput"),
    btnInsertInlineImage: document.getElementById("btnInsertInlineImage"),
    inlineImageInput: document.getElementById("inlineImageInput"),
    btnUndo: document.getElementById("btnUndo"),
    btnRedo: document.getElementById("btnRedo"),
    kneeboardSheet: document.getElementById("kneeboardSheet"),
    sheetColumns: document.getElementById("sheetColumns"),
    sheetPreviewTitle: document.getElementById("sheetPreviewTitle"),
    sheetTargetBadge: document.getElementById("sheetTargetBadge"),
    previewColLeft: document.getElementById("previewColLeft"),
    previewColRight: document.getElementById("previewColRight"),

    imageWorkspace: document.getElementById("imageWorkspace"),
    imageDropzone: document.getElementById("imageDropzone"),
    imagePlaceholder: document.getElementById("imagePlaceholder"),
    imagePreviewWrap: document.getElementById("imagePreviewWrap"),
    imageBgSelect: document.getElementById("imageBgSelect"),
    imageSheetFrame: document.getElementById("imageSheetFrame"),
    imagePreview: document.getElementById("imagePreview"),
    imageMeta: document.getElementById("imageMeta"),

    kbCounter: document.getElementById("kbCounter"),
    searchInput: document.getElementById("searchInput"),
    kbTableBody: document.getElementById("kbTableBody"),
    btnExportJson: document.getElementById("btnExportJson"),
    btnImportJson: document.getElementById("btnImportJson"),
    jsonFileInput: document.getElementById("jsonFileInput"),
    btnResetSamples: document.getElementById("btnResetSamples"),
    toastContainer: document.getElementById("toastContainer")
  };

  // ==========================================
  // Utilitaires
  // ==========================================
  function createId() {
    return "kb-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
  }

  function showToast(message, type = "info") {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    el.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(6px)";
      toast.style.transition = "opacity 0.2s ease, transform 0.2s ease";
      setTimeout(() => toast.remove(), 220);
    }, 3200);
  }

  function sanitizeFileName(name) {
    const cleaned = (name || "kneeboard")
      .trim()
      .replace(/[<>:"/\\|?*\x00-\x1f]/g, "_")
      .replace(/\s+/g, " ")
      .replace(/\.+$/, "");
    return (cleaned || "kneeboard") + ".png";
  }

  function sanitizeFolderPath(folder) {
    return (folder || "")
      .trim()
      .replace(/^[\\/]+|[\\/]+$/g, "")
      .replace(/[<>:"|?*\x00-\x1f]/g, "_");
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function buildKeywordMatcher() {
    const colorMap = new Map();
    const sources = [
      { raw: state.keywordsRaw, color: "red" },
      { raw: state.keywordsBlueRaw, color: "blue" },
      { raw: state.keywordsGreenRaw, color: "green" }
    ];

    for (const src of sources) {
      const words = (src.raw || "").split(",").map((w) => w.trim()).filter(Boolean);
      for (const word of words) {
        if (!colorMap.has(word)) {
          colorMap.set(word, src.color);
        }
      }
    }

    if (colorMap.size === 0) return null;
    const sorted = Array.from(colorMap.keys()).sort((a, b) => b.length - a.length);
    const pattern = sorted.map(escapeRegExp).join("|");
    return {
      regex: new RegExp(`\\b(${pattern})\\b`, "g"),
      colorMap
    };
  }

  function getSelectedKneeboard() {
    return state.kneeboards.find((kb) => kb.id === state.selectedId) || null;
  }

  // ==========================================
  // Historique Annuler / Rétablir (Ctrl+Z / Ctrl+Y)
  // ==========================================
  const MAX_HISTORY = 80;
  const TYPING_COALESCE_MS = 450;

  function captureSnapshot(kb) {
    const activeEl = document.activeElement;
    let activeField = null;
    let selStart = 0;
    let selEnd = 0;
    if (activeEl === el.colLeftInput) activeField = "colLeft";
    else if (activeEl === el.colRightInput) activeField = "colRight";
    else if (activeEl === el.editorNameInput) activeField = "name";
    if (activeField && typeof activeEl.selectionStart === "number") {
      selStart = activeEl.selectionStart;
      selEnd = activeEl.selectionEnd;
    }

    return {
      name: kb.name || "",
      colLeft: kb.colLeft || "",
      colRight: kb.colRight || "",
      columns: kb.columns === 1 ? 1 : 2,
      sheetTheme: kb.sheetTheme || "gray",
      imageBg: kb.imageBg || "black",
      mode: kb.mode === "image" ? "image" : "text",
      imageDataUrl: kb.imageDataUrl || null,
      inlineImages: kb.inlineImages ? { ...kb.inlineImages } : {},
      activeField,
      selStart,
      selEnd
    };
  }

  function ensureKbHistory(kb) {
    if (!kb) return null;
    let entry = state.historyByKb.get(kb.id);
    if (!entry) {
      entry = {
        undo: [],
        redo: [],
        head: captureSnapshot(kb),
        lastTypeAt: 0,
        lastTypeField: null
      };
      state.historyByKb.set(kb.id, entry);
    }
    return entry;
  }

  function syncHistoryHead(kb) {
    const entry = ensureKbHistory(kb);
    if (entry) {
      entry.head = captureSnapshot(kb);
    }
  }

  function recordDiscreteChange(kb) {
    if (!kb) return;
    const entry = ensureKbHistory(kb);
    entry.undo.push(captureSnapshot(kb));
    if (entry.undo.length > MAX_HISTORY) {
      entry.undo.shift();
    }
    entry.redo = [];
    entry.lastTypeAt = 0;
    entry.lastTypeField = null;
    updateUndoRedoButtons();
  }

  function recordTypingChange(kb, fieldName) {
    if (!kb) return;
    const entry = ensureKbHistory(kb);
    const now = Date.now();
    if (!entry.lastTypeAt || entry.lastTypeField !== fieldName || now - entry.lastTypeAt > TYPING_COALESCE_MS) {
      entry.undo.push(entry.head);
      if (entry.undo.length > MAX_HISTORY) {
        entry.undo.shift();
      }
      entry.redo = [];
    }
    entry.lastTypeAt = now;
    entry.lastTypeField = fieldName;
    entry.head = captureSnapshot(kb);
    updateUndoRedoButtons();
  }

  function applySnapshot(kb, snap) {
    kb.name = snap.name;
    kb.colLeft = snap.colLeft;
    kb.colRight = snap.colRight;
    kb.columns = snap.columns === 1 ? 1 : 2;
    kb.sheetTheme = snap.sheetTheme;
    kb.imageBg = snap.imageBg;
    kb.mode = snap.mode;
    kb.imageDataUrl = snap.imageDataUrl;
    kb.inlineImages = snap.inlineImages ? { ...snap.inlineImages } : {};
    kb.updatedAt = Date.now();

    saveState();
    renderTable();
    renderEditor();

    let targetInput = null;
    if (snap.activeField === "colLeft" && kb.mode === "text") targetInput = el.colLeftInput;
    else if (snap.activeField === "colRight" && kb.mode === "text" && kb.columns !== 1) targetInput = el.colRightInput;
    else if (snap.activeField === "name") targetInput = el.editorNameInput;

    if (targetInput) {
      targetInput.focus();
      const maxLen = targetInput.value.length;
      const start = Math.min(snap.selStart ?? maxLen, maxLen);
      const end = Math.min(snap.selEnd ?? start, maxLen);
      targetInput.setSelectionRange(start, end);
    }
  }

  function updateUndoRedoButtons() {
    const kb = getSelectedKneeboard();
    const entry = kb ? state.historyByKb.get(kb.id) : null;
    el.btnUndo.disabled = !entry || entry.undo.length === 0;
    el.btnRedo.disabled = !entry || entry.redo.length === 0;
  }

  function undoCurrentKneeboard() {
    const kb = getSelectedKneeboard();
    if (!kb) return;
    const entry = ensureKbHistory(kb);
    if (entry.undo.length === 0) return;

    const snap = entry.undo.pop();
    entry.redo.push(captureSnapshot(kb));
    applySnapshot(kb, snap);
    entry.head = captureSnapshot(kb);
    entry.lastTypeAt = 0;
    entry.lastTypeField = null;
    updateUndoRedoButtons();
  }

  function redoCurrentKneeboard() {
    const kb = getSelectedKneeboard();
    if (!kb) return;
    const entry = ensureKbHistory(kb);
    if (entry.redo.length === 0) return;

    const snap = entry.redo.pop();
    entry.undo.push(captureSnapshot(kb));
    applySnapshot(kb, snap);
    entry.head = captureSnapshot(kb);
    entry.lastTypeAt = 0;
    entry.lastTypeField = null;
    updateUndoRedoButtons();
  }

  // ==========================================
  // Persistance localStorage
  // ==========================================
  function loadState() {
    try {
      const initialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED);
      const savedKbs = localStorage.getItem(STORAGE_KEYS.KNEEBOARDS);
      const savedSelected = localStorage.getItem(STORAGE_KEYS.SELECTED_ID);
      const savedKeywords = localStorage.getItem(STORAGE_KEYS.KEYWORDS);
      const savedKeywordsBlue = localStorage.getItem(STORAGE_KEYS.KEYWORDS_BLUE);
      const savedKeywordsGreen = localStorage.getItem(STORAGE_KEYS.KEYWORDS_GREEN);

      if (savedKeywords !== null) state.keywordsRaw = savedKeywords;
      if (savedKeywordsBlue !== null) state.keywordsBlueRaw = savedKeywordsBlue;
      if (savedKeywordsGreen !== null) state.keywordsGreenRaw = savedKeywordsGreen;

      el.keywordsInput.value = state.keywordsRaw;
      el.keywordsBlueInput.value = state.keywordsBlueRaw;
      el.keywordsGreenInput.value = state.keywordsGreenRaw;

      if (!initialized) {
        state.kneeboards = createSampleKneeboards();
        state.selectedId = state.kneeboards[0].id;
        localStorage.setItem(STORAGE_KEYS.INITIALIZED, "1");
        saveState();
      } else {
        state.kneeboards = savedKbs ? JSON.parse(savedKbs) : [];
        if (savedSelected && state.kneeboards.some((k) => k.id === savedSelected)) {
          state.selectedId = savedSelected;
        } else {
          state.selectedId = state.kneeboards[0]?.id || null;
        }
      }
    } catch {
      state.kneeboards = createSampleKneeboards();
      state.selectedId = state.kneeboards[0].id;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEYS.KNEEBOARDS, JSON.stringify(state.kneeboards));
      if (state.selectedId) {
        localStorage.setItem(STORAGE_KEYS.SELECTED_ID, state.selectedId);
      } else {
        localStorage.removeItem(STORAGE_KEYS.SELECTED_ID);
      }
      localStorage.setItem(STORAGE_KEYS.KEYWORDS, state.keywordsRaw);
      localStorage.setItem(STORAGE_KEYS.KEYWORDS_BLUE, state.keywordsBlueRaw);
      localStorage.setItem(STORAGE_KEYS.KEYWORDS_GREEN, state.keywordsGreenRaw);
    } catch {
      showToast("Espace localStorage saturé : impossible de sauvegarder toutes les images.", "warning");
    }
  }

  // ==========================================
  // Thème de l'application (Mode sombre / clair)
  // ==========================================
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME) || "dark";
    applyAppTheme(saved);
  }

  function applyAppTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    if (theme === "dark") {
      el.themeIcon.innerHTML = `
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>`;
    } else {
      el.themeIcon.innerHTML = `
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>`;
    }
  }

  // ==========================================
  // Parseur texte 2 colonnes (Titres gras + Mots-clés & balises couleur)
  // ==========================================
  const INLINE_COLOR_MAP = {
    r: "red",
    rouge: "red",
    red: "red",
    b: "blue",
    bleu: "blue",
    blue: "blue",
    v: "green",
    vert: "green",
    g: "green",
    green: "green"
  };

  function tokenizeInline(text, kwMatcher) {
    const segments = [];
    const inlineParts = text.split(/(\*\*[^*]+\*\*|\[(?:r|rouge|red|b|bleu|blue|v|vert|g|green):[^\]]+\])/gi);

    for (const part of inlineParts) {
      if (!part) continue;

      if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
        pushKeywordSegments(part.slice(2, -2), true, null, kwMatcher, segments);
        continue;
      }

      const tagMatch = part.match(/^\[(r|rouge|red|b|bleu|blue|v|vert|g|green):([^\]]+)\]$/i);
      if (tagMatch) {
        const tagColor = INLINE_COLOR_MAP[tagMatch[1].toLowerCase()] || null;
        segments.push({ text: tagMatch[2], bold: true, color: tagColor });
        continue;
      }

      pushKeywordSegments(part, false, null, kwMatcher, segments);
    }
    return segments;
  }

  function pushKeywordSegments(content, baseBold, baseColor, kwMatcher, out) {
    if (!kwMatcher) {
      out.push({ text: content, bold: baseBold, color: baseColor });
      return;
    }

    kwMatcher.regex.lastIndex = 0;
    let lastIdx = 0;
    let match;
    while ((match = kwMatcher.regex.exec(content)) !== null) {
      if (match.index > lastIdx) {
        out.push({ text: content.slice(lastIdx, match.index), bold: baseBold, color: baseColor });
      }
      const matchedColor = kwMatcher.colorMap.get(match[0]) || "red";
      out.push({ text: match[0], bold: true, color: matchedColor });
      lastIdx = match.index + match[0].length;
    }
    if (lastIdx < content.length) {
      out.push({ text: content.slice(lastIdx), bold: baseBold, color: baseColor });
    }
  }

  function parseColumnLines(rawText) {
    const kwMatcher = buildKeywordMatcher();
    const lines = (rawText || "").split(/\r?\n/);
    return lines.map((line) => {
      const trimmed = line.trim();
      if (!trimmed) {
        return { type: "spacer" };
      }
      const imgMatch = trimmed.match(/^\[img:([a-zA-Z0-9_-]+)\]$/);
      if (imgMatch) {
        return {
          type: "image",
          id: imgMatch[1]
        };
      }
      const headingMatch = trimmed.match(/^#{1,3}\s+(.+)$/);
      if (headingMatch) {
        return {
          type: "heading",
          text: headingMatch[1].replace(/\*\*/g, "")
        };
      }
      return {
        type: "line",
        segments: tokenizeInline(line, kwMatcher)
      };
    });
  }

  function renderColumnToDom(container, rawText, inlineImages = {}) {
    container.innerHTML = "";
    const parsed = parseColumnLines(rawText);
    for (const item of parsed) {
      if (item.type === "spacer") {
        const spacer = document.createElement("div");
        spacer.className = "kb-spacer";
        container.appendChild(spacer);
      } else if (item.type === "image") {
        const src = inlineImages && inlineImages[item.id];
        if (src) {
          const wrap = document.createElement("div");
          wrap.className = "kb-inline-img-wrap";
          const img = document.createElement("img");
          img.className = "kb-inline-img";
          img.src = src;
          img.alt = `Image ${item.id}`;
          wrap.appendChild(img);
          container.appendChild(wrap);
        } else {
          const missing = document.createElement("div");
          missing.className = "kb-inline-img-missing";
          missing.textContent = `[Image introuvable : ${item.id}]`;
          container.appendChild(missing);
        }
      } else if (item.type === "heading") {
        const h = document.createElement("div");
        h.className = "kb-section-title";
        h.textContent = item.text;
        container.appendChild(h);
      } else {
        const p = document.createElement("div");
        p.className = "kb-line";
        for (const seg of item.segments) {
          if (seg.color) {
            const span = document.createElement("span");
            span.className = `kw-${seg.color}`;
            span.textContent = seg.text;
            p.appendChild(span);
          } else if (seg.bold) {
            const strong = document.createElement("strong");
            strong.textContent = seg.text;
            p.appendChild(strong);
          } else {
            p.appendChild(document.createTextNode(seg.text));
          }
        }
        container.appendChild(p);
      }
    }
  }

  // ==========================================
  // Rendu PNG haute qualité (Canvas)
  // ==========================================
  function loadImageElement(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Impossible de charger l'image."));
      img.src = src;
    });
  }

  function wrapStyledSegments(ctx, segments, maxWidth, fontRegular, fontBold) {
    // Découpe chaque segment en mots tout en préservant les espaces
    const tokens = [];
    for (const seg of segments) {
      const pieces = seg.text.split(/(\s+)/);
      for (const piece of pieces) {
        if (piece.length > 0) {
          tokens.push({ text: piece, bold: seg.bold, color: seg.color || null });
        }
      }
    }

    const lines = [];
    let currentLine = [];
    let currentWidth = 0;

    for (const token of tokens) {
      ctx.font = token.bold ? fontBold : fontRegular;
      const w = ctx.measureText(token.text).width;

      if (currentLine.length > 0 && currentWidth + w > maxWidth && !/^\s+$/.test(token.text)) {
        lines.push(currentLine);
        currentLine = [];
        currentWidth = 0;
        if (/^\s+$/.test(token.text)) continue;
      }

      currentLine.push({ ...token, width: w });
      currentWidth += w;
    }

    if (currentLine.length > 0) {
      lines.push(currentLine);
    }
    return lines;
  }

  function drawCanvasColumn(ctx, rawText, x, y, width, maxY, palette, loadedInlineImages) {
    const parsed = parseColumnLines(rawText);
    const fontRegular = '500 18px "Segoe UI", Inter, Arial, sans-serif';
    const fontBold = '700 18px "Segoe UI", Inter, Arial, sans-serif';
    const fontHeading = '800 19px "Segoe UI", Inter, Arial, sans-serif';
    const lineHeight = 25;

    let cursorY = y;
    let isFirst = true;

    for (const item of parsed) {
      if (cursorY > maxY) break;

      if (item.type === "spacer") {
        cursorY += 12;
        continue;
      }

      if (item.type === "image") {
        const img = loadedInlineImages?.get(item.id);
        if (!img) continue;

        const marginX = 6;
        const availW = Math.max(20, width - marginX * 2);
        const availH = maxY - cursorY;
        if (availH < 24) break;

        const srcW = img.naturalWidth || availW;
        const srcH = img.naturalHeight || availW;
        let drawW = availW;
        let drawH = Math.round((srcH * availW) / srcW);

        if (drawH > availH) {
          const scaleH = availH / drawH;
          drawH = Math.floor(availH);
          drawW = Math.max(1, Math.round(drawW * scaleH));
        }

        const offsetX = Math.round((availW - drawW) / 2);
        if (!isFirst) cursorY += 4;
        isFirst = false;

        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, x + marginX + offsetX, cursorY, drawW, drawH);
        ctx.restore();

        cursorY += drawH + 10;
        continue;
      }

      if (item.type === "heading") {
        if (!isFirst) cursorY += 12;
        isFirst = false;

        const headingLines = wrapStyledSegments(
          ctx,
          [{ text: item.text.toUpperCase(), bold: true, color: null }],
          width,
          fontHeading,
          fontHeading
        );

        ctx.font = fontHeading;
        ctx.fillStyle = palette.heading;
        for (const hLine of headingLines) {
          if (cursorY > maxY) break;
          let hx = x;
          for (const tok of hLine) {
            ctx.fillText(tok.text, hx, cursorY);
            hx += tok.width;
          }
          cursorY += 23;
        }

        cursorY -= 16;
        ctx.strokeStyle = palette.headingLine;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x, cursorY);
        ctx.lineTo(x + width, cursorY);
        ctx.stroke();

        cursorY += 22;
        continue;
      }

      isFirst = false;
      const wrappedLines = wrapStyledSegments(ctx, item.segments, width, fontRegular, fontBold);
      for (const lineTokens of wrappedLines) {
        if (cursorY > maxY) break;
        let cursorX = x;
        for (const tok of lineTokens) {
          ctx.font = tok.bold ? fontBold : fontRegular;
          ctx.fillStyle = tok.color ? (palette[tok.color] || palette.text) : palette.text;
          ctx.fillText(tok.text, cursorX, cursorY);
          cursorX += tok.width;
        }
        cursorY += lineHeight;
      }
    }
  }

  const SHEET_PALETTES = {
    light: {
      bg: "#ffffff",
      headerBorder: "#1e293b",
      title: "#0f172a",
      badgeBg: "#e2e8f0",
      badgeText: "#334155",
      divider: "rgba(100, 116, 139, 0.32)",
      heading: "#0f172a",
      headingLine: "rgba(100, 116, 139, 0.4)",
      text: "#111827",
      red: "#dc2626",
      blue: "#1d4ed8",
      green: "#15803d"
    },
    gray: {
      bg: "#c0c0c0",
      headerBorder: "#1e293b",
      title: "#0f172a",
      badgeBg: "#a8a8a8",
      badgeText: "#0f172a",
      divider: "rgba(15, 23, 42, 0.25)",
      heading: "#0f172a",
      headingLine: "rgba(15, 23, 42, 0.32)",
      text: "#111827",
      red: "#dc2626",
      blue: "#1d4ed8",
      green: "#15803d"
    },
    dark: {
      bg: "#0f172a",
      headerBorder: "#38bdf8",
      title: "#f8fafc",
      badgeBg: "#1e293b",
      badgeText: "#7dd3fc",
      divider: "rgba(148, 163, 184, 0.3)",
      heading: "#38bdf8",
      headingLine: "rgba(56, 189, 248, 0.35)",
      text: "#e2e8f0",
      red: "#f87171",
      blue: "#60a5fa",
      green: "#4ade80"
    }
  };

  function getImageFitRect(srcW, srcH) {
    const safeW = srcW || CANVAS_WIDTH;
    const safeH = srcH || CANVAS_HEIGHT;
    const scale = Math.min(CANVAS_WIDTH / safeW, CANVAS_HEIGHT / safeH);
    const width = Math.round(safeW * scale);
    const height = Math.round(safeH * scale);
    const x = Math.round((CANVAS_WIDTH - width) / 2);
    const y = Math.round((CANVAS_HEIGHT - height) / 2);
    return { x, y, width, height };
  }

  function getImageTheme(kb) {
    if (kb.imageBg === "black" || SHEET_PALETTES[kb.imageBg]) {
      return kb.imageBg;
    }
    return "black";
  }

  function getImageBackgroundColor(imgTheme) {
    if (imgTheme === "black") return "#000000";
    return (SHEET_PALETTES[imgTheme] || SHEET_PALETTES.gray).bg;
  }

  async function renderKneeboardToBlob(kb) {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;

    if (kb.mode === "image") {
      if (!kb.imageDataUrl) {
        throw new Error("Cette planchette ne contient aucune image.");
      }
      const img = await loadImageElement(kb.imageDataUrl);
      ctx.fillStyle = getImageBackgroundColor(getImageTheme(kb));
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      const rect = getImageFitRect(img.naturalWidth, img.naturalHeight);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, rect.x, rect.y, rect.width, rect.height);
    } else {
      const palette = SHEET_PALETTES[kb.sheetTheme] || SHEET_PALETTES.gray;

      // Fond
      ctx.fillStyle = palette.bg;
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      const padX = 44;
      const padTop = 48;

      // Badge dossier cible
      const badgeLabel = (kb.targetFolder || "GLOBAL").toUpperCase();
      ctx.font = '700 16px "Segoe UI", Inter, Arial, sans-serif';
      const badgeTextWidth = ctx.measureText(badgeLabel).width;
      const badgeW = badgeTextWidth + 24;
      const badgeH = 30;
      const badgeX = CANVAS_WIDTH - padX - badgeW;
      const badgeY = padTop - 22;

      ctx.fillStyle = palette.badgeBg;
      ctx.beginPath();
      ctx.roundRect(badgeX, badgeY, badgeW, badgeH, 6);
      ctx.fill();

      ctx.fillStyle = palette.badgeText;
      ctx.fillText(badgeLabel, badgeX + 12, badgeY + 21);

      // Titre principal
      ctx.font = '800 30px "Segoe UI", Inter, Arial, sans-serif';
      ctx.fillStyle = palette.title;
      const maxTitleWidth = badgeX - padX - 16;
      let title = (kb.name || "KNEEBOARD").toUpperCase();
      while (ctx.measureText(title).width > maxTitleWidth && title.length > 3) {
        title = title.slice(0, -2) + "…";
      }
      ctx.fillText(title, padX, padTop + 4);

      // Ligne sous en-tête
      const headerLineY = padTop + 22;
      ctx.strokeStyle = palette.headerBorder;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(padX, headerLineY);
      ctx.lineTo(CANVAS_WIDTH - padX, headerLineY);
      ctx.stroke();

      // Colonnes
      const colTop = headerLineY + 34;
      const maxY = CANVAS_HEIGHT - 34;
      const colCount = kb.columns === 1 ? 1 : 2;

      // Préchargement des éventuelles images intégrées dans les colonnes texte
      const loadedInlineImages = new Map();
      const inlineMap = kb.inlineImages && typeof kb.inlineImages === "object" ? kb.inlineImages : {};
      const referencedIds = new Set();
      for (const line of [...parseColumnLines(kb.colLeft), ...(colCount === 2 ? parseColumnLines(kb.colRight) : [])]) {
        if (line.type === "image" && inlineMap[line.id]) {
          referencedIds.add(line.id);
        }
      }
      for (const imgId of referencedIds) {
        try {
          const loadedImg = await loadImageElement(inlineMap[imgId]);
          loadedInlineImages.set(imgId, loadedImg);
        } catch {
          // Ignore les images invalides
        }
      }

      if (colCount === 1) {
        drawCanvasColumn(ctx, kb.colLeft, padX, colTop, CANVAS_WIDTH - padX * 2, maxY, palette, loadedInlineImages);
      } else {
        const colGap = 40;
        const colWidth = (CANVAS_WIDTH - padX * 2 - colGap) / 2;
        const centerX = padX + colWidth + colGap / 2;

        ctx.strokeStyle = palette.divider;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(centerX, colTop - 14);
        ctx.lineTo(centerX, maxY);
        ctx.stroke();

        drawCanvasColumn(ctx, kb.colLeft, padX, colTop, colWidth, maxY, palette, loadedInlineImages);
        drawCanvasColumn(ctx, kb.colRight, padX + colWidth + colGap, colTop, colWidth, maxY, palette, loadedInlineImages);
      }
    }

    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Erreur lors de la génération du PNG."));
      }, "image/png");
    });
  }

  // ==========================================
  // File System Access API (Dossier DCS local)
  // ==========================================
  function updateDcsStatusUi() {
    if (state.dcsDirHandle) {
      el.dcsStatus.classList.add("connected");
      el.dcsFolderName.textContent = state.dcsDisplayLabel || state.dcsDirHandle.name;
    } else {
      el.dcsStatus.classList.remove("connected");
      el.dcsFolderName.textContent = "Aucun dossier lié";
    }
  }

  async function ensureDcsPermission() {
    if (!state.dcsDirHandle) return false;
    const opts = { mode: "readwrite" };
    if ((await state.dcsDirHandle.queryPermission(opts)) === "granted") {
      return true;
    }
    return (await state.dcsDirHandle.requestPermission(opts)) === "granted";
  }

  async function resolveSubDirectory(rootHandle, folderPath, create) {
    const clean = sanitizeFolderPath(folderPath);
    if (!clean) return rootHandle;
    const parts = clean.split(/[\\/]+/).filter(Boolean);
    let current = rootHandle;
    for (const part of parts) {
      current = await current.getDirectoryHandle(part, { create });
    }
    return current;
  }

  async function removeWrittenFileIfExists(location) {
    if (!state.dcsDirHandle || !location || !location.fileName) return;
    try {
      const dir = await resolveSubDirectory(state.dcsDirHandle, location.folder, false);
      await dir.removeEntry(location.fileName);
    } catch {
      // Le fichier ou sous-dossier n'existe peut-être déjà plus
    }
  }

  async function syncKneeboardToDcs(kb, silent = false) {
    if (!state.dcsDirHandle) return false;

    const granted = await ensureDcsPermission();
    if (!granted) {
      showToast("Permission d'écriture refusée sur le dossier DCS.", "error");
      return false;
    }

    const targetFolder = sanitizeFolderPath(kb.targetFolder);
    const fileName = sanitizeFileName(kb.name);

    // Nettoie l'ancien fichier si renommé, déplacé ou désactivé
    if (
      kb.writtenLocation &&
      (!kb.enabled ||
        kb.writtenLocation.folder !== targetFolder ||
        kb.writtenLocation.fileName !== fileName)
    ) {
      await removeWrittenFileIfExists(kb.writtenLocation);
      kb.writtenLocation = null;
    }

    if (!kb.enabled) {
      saveState();
      await writeDcsBackupJson();
      if (!silent) {
        const pathLabel = targetFolder ? `${targetFolder}/${fileName}` : fileName;
        showToast(`Planchette retirée de DCS : ${pathLabel}`, "info");
      }
      return true;
    }

    try {
      const blob = await renderKneeboardToBlob(kb);
      const targetDir = await resolveSubDirectory(state.dcsDirHandle, targetFolder, true);
      const fileHandle = await targetDir.getFileHandle(fileName, { create: true });
      const writable = await fileHandle.createWritable();
      await writable.write(blob);
      await writable.close();

      kb.writtenLocation = { folder: targetFolder, fileName };
      saveState();
      await writeDcsBackupJson();

      if (!silent) {
        const dest = targetFolder ? `${targetFolder}/${fileName}` : fileName;
        showToast(`PNG écrit dans DCS : ${dest}`, "success");
      }
      return true;
    } catch (err) {
      showToast(`Erreur écriture DCS (${kb.name}) : ${err.message}`, "error");
      return false;
    }
  }

  // ==========================================
  // Sauvegarde / Restauration JSON (fichier & dossier DCS)
  // ==========================================
  function buildBackupPayload() {
    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      keywordsRaw: state.keywordsRaw,
      keywordsBlueRaw: state.keywordsBlueRaw,
      keywordsGreenRaw: state.keywordsGreenRaw,
      kneeboards: state.kneeboards.map((kb) => ({
        ...kb,
        writtenLocation: null
      }))
    };
  }

  function validateAndNormalizeBackup(rawData) {
    const items = Array.isArray(rawData) ? rawData : rawData?.kneeboards;
    if (!Array.isArray(items)) {
      throw new Error("Format de sauvegarde JSON invalide.");
    }

    const normalized = items.map((item, idx) => {
      if (!item || typeof item !== "object") {
        throw new Error(`Entrée #${idx + 1} invalide dans le fichier JSON.`);
      }
      return {
        id: typeof item.id === "string" && item.id ? item.id : createId(),
        name: typeof item.name === "string" && item.name.trim() ? item.name : `Planchette ${idx + 1}`,
        targetFolder: typeof item.targetFolder === "string" ? item.targetFolder : "",
        enabled: Boolean(item.enabled),
        mode: item.mode === "image" ? "image" : "text",
        columns: item.columns === 1 ? 1 : 2,
        sheetTheme: SHEET_PALETTES[item.sheetTheme] ? item.sheetTheme : "gray",
        imageBg:
          item.imageBg === "black" || SHEET_PALETTES[item.imageBg] ? item.imageBg : "black",
        colLeft: typeof item.colLeft === "string" ? item.colLeft : "",
        colRight: typeof item.colRight === "string" ? item.colRight : "",
        imageDataUrl: typeof item.imageDataUrl === "string" ? item.imageDataUrl : null,
        inlineImages:
          item.inlineImages && typeof item.inlineImages === "object" && !Array.isArray(item.inlineImages)
            ? Object.fromEntries(
              Object.entries(item.inlineImages).filter(([, v]) => typeof v === "string")
            )
            : {},
        writtenLocation: null,
        updatedAt: typeof item.updatedAt === "number" ? item.updatedAt : Date.now()
      };
    });

    const keywordsRaw =
      !Array.isArray(rawData) && typeof rawData?.keywordsRaw === "string"
        ? rawData.keywordsRaw
        : null;
    const keywordsBlueRaw =
      !Array.isArray(rawData) && typeof rawData?.keywordsBlueRaw === "string"
        ? rawData.keywordsBlueRaw
        : null;
    const keywordsGreenRaw =
      !Array.isArray(rawData) && typeof rawData?.keywordsGreenRaw === "string"
        ? rawData.keywordsGreenRaw
        : null;

    return { kneeboards: normalized, keywordsRaw, keywordsBlueRaw, keywordsGreenRaw };
  }

  function applyBackupPayload(payload) {
    state.kneeboards = payload.kneeboards;
    state.selectedId = payload.kneeboards[0]?.id || null;
    if (payload.keywordsRaw !== null) {
      state.keywordsRaw = payload.keywordsRaw;
      el.keywordsInput.value = state.keywordsRaw;
    }
    if (payload.keywordsBlueRaw !== null) {
      state.keywordsBlueRaw = payload.keywordsBlueRaw;
      el.keywordsBlueInput.value = state.keywordsBlueRaw;
    }
    if (payload.keywordsGreenRaw !== null) {
      state.keywordsGreenRaw = payload.keywordsGreenRaw;
      el.keywordsGreenInput.value = state.keywordsGreenRaw;
    }
    saveState();
    renderTable();
    renderEditor();
  }

  async function writeDcsBackupJson() {
    if (!state.dcsDirHandle) return false;
    try {
      const granted = await ensureDcsPermission();
      if (!granted) return false;
      const fileHandle = await state.dcsDirHandle.getFileHandle(DCS_BACKUP_FILENAME, { create: true });
      const writable = await fileHandle.createWritable();
      await writable.write(JSON.stringify(buildBackupPayload(), null, 2));
      await writable.close();
      return true;
    } catch {
      return false;
    }
  }

  async function tryLoadDcsBackupJson(dirHandle) {
    try {
      const fileHandle = await dirHandle.getFileHandle(DCS_BACKUP_FILENAME, { create: false });
      const file = await fileHandle.getFile();
      const text = await file.text();
      const parsed = validateAndNormalizeBackup(JSON.parse(text));
      if (parsed.kneeboards.length === 0) return false;

      const shouldRestore = window.confirm(
        `Une sauvegarde « ${DCS_BACKUP_FILENAME} » (${parsed.kneeboards.length} planchette(s)) a été trouvée dans ce dossier DCS.\n\nVoulez-vous restaurer ces planchettes dans l'éditeur ?`
      );
      if (!shouldRestore) return false;

      applyBackupPayload(parsed);
      return true;
    } catch {
      return false;
    }
  }

  function exportBackupJson() {
    const payload = buildBackupPayload();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const dateStamp = new Date().toISOString().slice(0, 10);
    const a = document.createElement("a");
    a.href = url;
    a.download = `simplekb-backup-${dateStamp}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Sauvegarde exportée (${payload.kneeboards.length} planchette(s)).`, "success");
  }

  async function importBackupJsonFile(file) {
    try {
      const text = await file.text();
      const parsed = validateAndNormalizeBackup(JSON.parse(text));

      if (
        state.kneeboards.length > 0 &&
        !window.confirm(
          `Charger ${parsed.kneeboards.length} planchette(s) depuis « ${file.name} » ?\n\nCela remplacera la liste actuelle dans l'éditeur.`
        )
      ) {
        return;
      }

      applyBackupPayload(parsed);
      if (state.dcsDirHandle) {
        await writeDcsBackupJson();
      }
      showToast(`${parsed.kneeboards.length} planchette(s) restaurée(s) depuis le JSON.`, "success");
    } catch (err) {
      showToast(`Impossible de charger le fichier JSON : ${err.message}`, "error");
    }
  }

  async function chooseDcsDirectory() {
    if (typeof window.showDirectoryPicker !== "function") {
      showToast(
        "Votre navigateur ne supporte pas showDirectoryPicker. Utilisez Chrome ou Edge (HTTPS / localhost).",
        "error"
      );
      return;
    }

    try {
      const selectedHandle = await window.showDirectoryPicker({ mode: "readwrite" });
      const isAlreadyKneeboard = selectedHandle.name.toLowerCase() === "kneeboard";
      const kneeboardHandle = isAlreadyKneeboard
        ? selectedHandle
        : await selectedHandle.getDirectoryHandle("Kneeboard", { create: true });

      state.dcsDirHandle = kneeboardHandle;
      state.dcsDisplayLabel = isAlreadyKneeboard
        ? kneeboardHandle.name
        : `${selectedHandle.name}/Kneeboard`;
      updateDcsStatusUi();

      const restoredFromDcs = await tryLoadDcsBackupJson(kneeboardHandle);

      const activeKbs = state.kneeboards.filter((k) => k.enabled);
      let syncedCount = 0;
      for (const kb of activeKbs) {
        const ok = await syncKneeboardToDcs(kb, true);
        if (ok) syncedCount++;
      }

      await writeDcsBackupJson();

      const label = state.dcsDisplayLabel;
      if (restoredFromDcs) {
        showToast(
          `Dossier « ${label} » lié — sauvegarde restaurée et ${syncedCount} PNG synchronisé(s).`,
          "success"
        );
      } else if (syncedCount > 0) {
        showToast(
          `Dossier « ${label} » lié — ${syncedCount} planchette(s) active(s) et ${DCS_BACKUP_FILENAME} synchronisés.`,
          "success"
        );
      } else {
        showToast(`Dossier « ${label} » lié (${DCS_BACKUP_FILENAME} sauvegardé).`, "success");
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        showToast(`Impossible d'ouvrir le dossier : ${err.message}`, "error");
      }
    }
  }

  // ==========================================
  // Rendu de l'interface
  // ==========================================
  function renderEditor() {
    const kb = getSelectedKneeboard();
    const disabled = !kb;

    el.editorNameInput.disabled = disabled;
    el.btnModeText.disabled = disabled;
    el.btnModeImage.disabled = disabled;
    el.btnDelete.disabled = disabled;
    el.btnExportPng.disabled = disabled;
    el.btnSave.disabled = disabled;

    if (!kb) {
      el.editorNameInput.value = "";
      el.colLeftInput.value = "";
      el.colRightInput.value = "";
      el.previewColLeft.innerHTML = "";
      el.previewColRight.innerHTML = "";
      el.sheetPreviewTitle.textContent = "Aucune planchette";
      el.sheetTargetBadge.textContent = "-";
      el.textWorkspace.classList.remove("hidden");
      el.imageWorkspace.classList.add("hidden");
      updateUndoRedoButtons();
      return;
    }

    ensureKbHistory(kb);
    updateUndoRedoButtons();

    el.editorNameInput.value = kb.name;
    const isImageMode = kb.mode === "image";

    el.btnModeText.classList.toggle("active", !isImageMode);
    el.btnModeImage.classList.toggle("active", isImageMode);
    el.textToolbar.classList.toggle("hidden", isImageMode);
    el.textWorkspace.classList.toggle("hidden", isImageMode);
    el.imageWorkspace.classList.toggle("hidden", !isImageMode);

    if (!isImageMode) {
      const colCount = kb.columns === 1 ? 1 : 2;
      const isSingleCol = colCount === 1;
      el.columnsCountSelect.value = String(colCount);
      el.columnsEditor.classList.toggle("single-col", isSingleCol);
      el.sheetColumns.classList.toggle("single-col", isSingleCol);
      el.colLeftLabel.textContent = isSingleCol ? "Contenu" : "Colonne gauche";

      el.colLeftInput.value = kb.colLeft || "";
      el.colRightInput.value = kb.colRight || "";
      const sheetTheme = SHEET_PALETTES[kb.sheetTheme] ? kb.sheetTheme : "gray";
      el.sheetThemeSelect.value = sheetTheme;

      el.kneeboardSheet.classList.remove("sheet-light", "sheet-gray", "sheet-dark");
      el.kneeboardSheet.classList.add(`sheet-${sheetTheme}`);

      renderTextPreview(kb);
    } else {
      renderImagePreview(kb);
    }
  }

  function renderTextPreview(kb) {
    el.sheetPreviewTitle.textContent = kb.name || "Sans titre";
    el.sheetTargetBadge.textContent = (kb.targetFolder || "GLOBAL").toUpperCase();
    renderColumnToDom(el.previewColLeft, kb.colLeft, kb.inlineImages);
    renderColumnToDom(el.previewColRight, kb.colRight, kb.inlineImages);
  }

  function renderImagePreview(kb) {
    const imgTheme = getImageTheme(kb);
    el.imageBgSelect.value = imgTheme;
    el.imageSheetFrame.classList.remove("sheet-light", "sheet-gray", "sheet-dark", "sheet-black");
    el.imageSheetFrame.classList.add(`sheet-${imgTheme}`);

    if (kb.imageDataUrl) {
      el.imagePlaceholder.classList.add("hidden");
      el.imagePreviewWrap.classList.remove("hidden");
      el.imagePreview.onload = () => {
        const srcW = el.imagePreview.naturalWidth;
        const srcH = el.imagePreview.naturalHeight;
        const fit = getImageFitRect(srcW, srcH);
        el.imageMeta.textContent = `Source : ${srcW} × ${srcH} px → Rendu : ${fit.width} × ${fit.height} px (page ${CANVAS_WIDTH} × ${CANVAS_HEIGHT})`;
      };
      el.imagePreview.src = kb.imageDataUrl;
    } else {
      el.imagePlaceholder.classList.remove("hidden");
      el.imagePreviewWrap.classList.add("hidden");
      el.imagePreview.removeAttribute("src");
      el.imageMeta.textContent = "";
    }
  }

  function setTextViewMode(view) {
    state.textViewMode = view;
    el.textWorkspace.classList.remove("view-split", "view-edit", "view-preview");
    el.textWorkspace.classList.add(`view-${view}`);
    el.btnViewSplit.classList.toggle("active", view === "split");
    el.btnViewEdit.classList.toggle("active", view === "edit");
    el.btnViewPreview.classList.toggle("active", view === "preview");
  }

  function renderTable() {
    const query = state.searchQuery.trim().toLowerCase();
    const activeCount = state.kneeboards.filter((k) => k.enabled).length;
    el.kbCounter.textContent = `${activeCount}/${state.kneeboards.length} actives`;

    const visible = state.kneeboards.filter((kb) => {
      if (!query) return true;
      return (
        kb.name.toLowerCase().includes(query) ||
        (kb.targetFolder || "global").toLowerCase().includes(query)
      );
    });

    el.kbTableBody.innerHTML = "";

    if (visible.length === 0) {
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      td.colSpan = 3;
      td.style.textAlign = "center";
      td.style.padding = "24px 12px";
      td.style.color = "var(--text-muted)";
      td.textContent = "Aucune planchette trouvée.";
      tr.appendChild(td);
      el.kbTableBody.appendChild(tr);
      return;
    }

    for (const kb of visible) {
      const tr = document.createElement("tr");
      if (kb.id === state.selectedId) {
        tr.classList.add("selected");
      }

      tr.addEventListener("click", (e) => {
        if (e.target.closest("input")) return;
        state.selectedId = kb.id;
        saveState();
        renderTable();
        renderEditor();
      });

      // Colonne 1 : Kneeboard Name
      const tdName = document.createElement("td");
      const nameWrap = document.createElement("div");
      nameWrap.className = "kb-name-cell";

      const badge = document.createElement("span");
      badge.className = "kb-type-badge";
      badge.textContent = kb.mode === "image" ? "IMG" : "TXT";

      const nameSpan = document.createElement("span");
      nameSpan.className = "kb-name-text";
      nameSpan.textContent = kb.name || "Sans titre";
      nameSpan.title = kb.name || "Sans titre";

      nameWrap.append(badge, nameSpan);
      tdName.appendChild(nameWrap);

      // Colonne 2 : Target Folder (menu déroulant + texte libre)
      const tdFolder = document.createElement("td");
      const folderInput = document.createElement("input");
      folderInput.type = "text";
      folderInput.className = "target-folder-input";
      folderInput.setAttribute("list", "dcsFoldersList");
      folderInput.value = kb.targetFolder || "";
      folderInput.placeholder = "Global (vide)";
      folderInput.title = "Vide pour global, ou sous-dossier DCS (ex: FA-18C_hornet)";

      folderInput.addEventListener("focus", () => {
        if (state.selectedId !== kb.id) {
          state.selectedId = kb.id;
          renderTable();
          renderEditor();
        }
      });

      folderInput.addEventListener("input", (e) => {
        kb.targetFolder = e.target.value;
        kb.updatedAt = Date.now();
        saveState();
        if (state.selectedId === kb.id && kb.mode === "text") {
          el.sheetTargetBadge.textContent = (kb.targetFolder || "GLOBAL").toUpperCase();
        }
      });

      folderInput.addEventListener("change", async () => {
        if (kb.enabled && state.dcsDirHandle) {
          await syncKneeboardToDcs(kb);
        }
      });

      tdFolder.appendChild(folderInput);

      // Colonne 3 : KB (case à cocher)
      const tdKb = document.createElement("td");
      tdKb.className = "col-kb";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "kb-checkbox";
      checkbox.checked = Boolean(kb.enabled);
      checkbox.setAttribute("aria-label", `Activer ${kb.name}`);

      checkbox.addEventListener("change", async () => {
        kb.enabled = checkbox.checked;
        kb.updatedAt = Date.now();
        saveState();
        renderTable();

        if (state.dcsDirHandle) {
          await syncKneeboardToDcs(kb);
        } else if (kb.enabled) {
          showToast(
            `« ${kb.name} » activée. Liez un dossier DCS pour générer le PNG automatiquement.`,
            "info"
          );
        }
      });

      tdKb.appendChild(checkbox);
      tr.append(tdName, tdFolder, tdKb);
      el.kbTableBody.appendChild(tr);
    }
  }

  // ==========================================
  // Actions (Nouveau, Enregistrer, Supprimer, Export, Import, Coller)
  // ==========================================
  function createNewKneeboard() {
    const newKb = {
      id: createId(),
      name: `Planchette ${state.kneeboards.length + 1}`,
      targetFolder: "",
      enabled: false,
      mode: "text",
      columns: 2,
      sheetTheme: "gray",
      imageBg: "black",
      colLeft: "# SECTION 1\nREQ Action\nSELECT Option",
      colRight: "# SECTION 2\nGO Vérification\nSHOW Statut",
      imageDataUrl: null,
      writtenLocation: null,
      updatedAt: Date.now()
    };

    state.kneeboards.unshift(newKb);
    state.selectedId = newKb.id;
    saveState();
    renderTable();
    renderEditor();
    el.editorNameInput.focus();
    el.editorNameInput.select();
    showToast("Nouvelle planchette créée.", "success");
  }

  async function saveCurrentKneeboard() {
    const kb = getSelectedKneeboard();
    if (!kb) return;

    kb.updatedAt = Date.now();
    saveState();
    renderTable();

    if (state.dcsDirHandle && kb.enabled) {
      await syncKneeboardToDcs(kb);
    } else if (state.dcsDirHandle && !kb.enabled && kb.writtenLocation) {
      await syncKneeboardToDcs(kb);
    } else if (state.dcsDirHandle) {
      await writeDcsBackupJson();
      showToast(`« ${kb.name} » enregistrée (local + ${DCS_BACKUP_FILENAME}).`, "success");
    } else {
      showToast(`« ${kb.name} » enregistrée en local.`, "success");
    }
  }

  async function deleteCurrentKneeboard() {
    const kb = getSelectedKneeboard();
    if (!kb) return;

    if (!window.confirm(`Supprimer la planchette « ${kb.name} » ?`)) {
      return;
    }

    if (state.dcsDirHandle && kb.writtenLocation) {
      const granted = await ensureDcsPermission();
      if (granted) {
        await removeWrittenFileIfExists(kb.writtenLocation);
      }
    }

    const idx = state.kneeboards.findIndex((k) => k.id === kb.id);
    state.kneeboards.splice(idx, 1);
    state.selectedId = state.kneeboards[Math.min(idx, state.kneeboards.length - 1)]?.id || null;

    saveState();
    if (state.dcsDirHandle) {
      await writeDcsBackupJson();
    }
    renderTable();
    renderEditor();
    showToast(`Planchette « ${kb.name} » supprimée.`, "info");
  }

  async function exportCurrentPng() {
    const kb = getSelectedKneeboard();
    if (!kb) return;

    try {
      const blob = await renderKneeboardToBlob(kb);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = sanitizeFileName(kb.name);
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast(`PNG exporté : ${sanitizeFileName(kb.name)}`, "success");
    } catch (err) {
      showToast(err.message, "error");
    }
  }

  function readBlobAsDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("Lecture du fichier impossible."));
      reader.readAsDataURL(blob);
    });
  }

  async function applyImageToKneeboard(dataUrl, suggestedName) {
    let kb = getSelectedKneeboard();

    // Si aucune planchette ou si la planchette active contient déjà du texte non vide, on crée une nouvelle fiche image pour ne rien écraser
    const hasTextContent =
      kb &&
      kb.mode === "text" &&
      ((kb.colLeft && kb.colLeft.trim()) || (kb.colRight && kb.colRight.trim()));

    if (!kb || (hasTextContent && !kb.imageDataUrl)) {
      kb = {
        id: createId(),
        name: suggestedName || `Image ${state.kneeboards.length + 1}`,
        targetFolder: kb?.targetFolder || "",
        enabled: false,
        mode: "image",
        sheetTheme: "gray",
        imageBg: "black",
        colLeft: "",
        colRight: "",
        imageDataUrl: dataUrl,
        writtenLocation: null,
        updatedAt: Date.now()
      };
      state.kneeboards.unshift(kb);
      state.selectedId = kb.id;
    } else {
      recordDiscreteChange(kb);
      kb.mode = "image";
      kb.imageDataUrl = dataUrl;
      if (suggestedName && /^Planchette \d+$/.test(kb.name)) {
        kb.name = suggestedName;
      }
      kb.updatedAt = Date.now();
    }

    saveState();
    syncHistoryHead(kb);
    renderTable();
    renderEditor();
    showToast(`Image chargée dans « ${kb.name} ».`, "success");
  }

  async function handleImportedFiles(files, alwaysCreateNew = false) {
    const imageFiles = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (imageFiles.length === 0) {
      showToast("Veuillez sélectionner un fichier image valide (PNG, JPG, WebP...).", "warning");
      return;
    }

    if (!alwaysCreateNew && imageFiles.length === 1) {
      const file = imageFiles[0];
      const baseName = file.name.replace(/\.[^.]+$/, "");
      const dataUrl = await readBlobAsDataUrl(file);
      await applyImageToKneeboard(dataUrl, baseName);
      return;
    }

    // Crée une planchette dédiée par image sélectionnée
    for (const file of imageFiles) {
      const baseName = file.name.replace(/\.[^.]+$/, "");
      const dataUrl = await readBlobAsDataUrl(file);
      const kb = {
        id: createId(),
        name: baseName,
        targetFolder: "",
        enabled: false,
        mode: "image",
        sheetTheme: "gray",
        imageBg: "black",
        colLeft: "",
        colRight: "",
        imageDataUrl: dataUrl,
        inlineImages: {},
        writtenLocation: null,
        updatedAt: Date.now()
      };
      state.kneeboards.unshift(kb);
      state.selectedId = kb.id;
    }
    saveState();
    renderTable();
    renderEditor();
    const label = imageFiles.length === 1 ? "1 planchette image créée." : `${imageFiles.length} planchettes image créées.`;
    showToast(label, "success");
  }

  async function pasteImageFromClipboardButton() {
    if (!navigator.clipboard || typeof navigator.clipboard.read !== "function") {
      showToast("Utilisez directement Ctrl+V pour coller votre image.", "info");
      return;
    }
    try {
      const items = await navigator.clipboard.read();
      for (const item of items) {
        const imgType = item.types.find((t) => t.startsWith("image/"));
        if (imgType) {
          const blob = await item.getType(imgType);
          const dataUrl = await readBlobAsDataUrl(blob);
          await applyImageToKneeboard(dataUrl, "Capture collée");
          return;
        }
      }
      showToast("Aucune image trouvée dans le presse-papier.", "warning");
    } catch {
      showToast("Accès presse-papier bloqué : appuyez directement sur Ctrl+V.", "info");
    }
  }

  // ==========================================
  // Écouteurs d'événements
  // ==========================================
  el.btnChooseDcsDir.addEventListener("click", chooseDcsDirectory);
  el.btnNew.addEventListener("click", createNewKneeboard);
  el.btnSave.addEventListener("click", saveCurrentKneeboard);
  el.btnDelete.addEventListener("click", deleteCurrentKneeboard);
  el.btnExportPng.addEventListener("click", exportCurrentPng);
  el.btnPasteImage.addEventListener("click", pasteImageFromClipboardButton);

  el.btnImport.addEventListener("click", () => {
    el.fileInput.value = "";
    el.fileInput.click();
  });

  el.fileInput.addEventListener("change", (e) => {
    if (e.target.files?.length) {
      handleImportedFiles(e.target.files, true);
    }
  });

  el.btnThemeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyAppTheme(next);
  });

  el.editorNameInput.addEventListener("input", (e) => {
    const kb = getSelectedKneeboard();
    if (!kb) return;
    kb.name = e.target.value;
    kb.updatedAt = Date.now();
    recordTypingChange(kb, "name");
    saveState();
    renderTable();
    if (kb.mode === "text") {
      el.sheetPreviewTitle.textContent = kb.name || "Sans titre";
    }
  });

  el.btnModeText.addEventListener("click", () => {
    const kb = getSelectedKneeboard();
    if (!kb || kb.mode === "text") return;
    recordDiscreteChange(kb);
    kb.mode = "text";
    syncHistoryHead(kb);
    saveState();
    renderTable();
    renderEditor();
  });

  el.btnModeImage.addEventListener("click", () => {
    const kb = getSelectedKneeboard();
    if (!kb || kb.mode === "image") return;
    recordDiscreteChange(kb);
    kb.mode = "image";
    syncHistoryHead(kb);
    saveState();
    renderTable();
    renderEditor();
  });

  el.btnViewSplit.addEventListener("click", () => setTextViewMode("split"));
  el.btnViewEdit.addEventListener("click", () => setTextViewMode("edit"));
  el.btnViewPreview.addEventListener("click", () => setTextViewMode("preview"));

  el.columnsCountSelect.addEventListener("change", (e) => {
    const kb = getSelectedKneeboard();
    if (!kb) return;
    recordDiscreteChange(kb);
    kb.columns = e.target.value === "1" ? 1 : 2;
    if (kb.columns === 1 && state.activeColInput === el.colRightInput) {
      state.activeColInput = el.colLeftInput;
    }
    kb.updatedAt = Date.now();
    syncHistoryHead(kb);
    saveState();
    renderEditor();
  });

  el.sheetThemeSelect.addEventListener("change", (e) => {
    const kb = getSelectedKneeboard();
    if (!kb) return;
    recordDiscreteChange(kb);
    kb.sheetTheme = e.target.value;
    syncHistoryHead(kb);
    saveState();
    renderEditor();
  });

  el.imageBgSelect.addEventListener("change", (e) => {
    const kb = getSelectedKneeboard();
    if (!kb) return;
    recordDiscreteChange(kb);
    kb.imageBg = e.target.value;
    syncHistoryHead(kb);
    saveState();
    renderImagePreview(kb);
  });

  function bindKeywordInput(inputEl, stateKey) {
    inputEl.addEventListener("input", (e) => {
      state[stateKey] = e.target.value;
      saveState();
      const kb = getSelectedKneeboard();
      if (kb && kb.mode === "text") {
        renderTextPreview(kb);
      }
    });
  }

  bindKeywordInput(el.keywordsInput, "keywordsRaw");
  bindKeywordInput(el.keywordsBlueInput, "keywordsBlueRaw");
  bindKeywordInput(el.keywordsGreenInput, "keywordsGreenRaw");

  function wrapSelectionInEditor(wrapStart, wrapEnd) {
    const kb = getSelectedKneeboard();
    if (!kb || kb.mode !== "text") return;
    recordDiscreteChange(kb);
    const isSingleCol = kb.columns === 1;
    const textarea = !isSingleCol && state.activeColInput === el.colRightInput
      ? el.colRightInput
      : el.colLeftInput;
    const start = textarea.selectionStart ?? 0;
    const end = textarea.selectionEnd ?? 0;
    const selected = textarea.value.slice(start, end) || "texte";
    const before = textarea.value.slice(0, start);
    const after = textarea.value.slice(end);
    textarea.value = before + wrapStart + selected + wrapEnd + after;

    if (textarea === el.colRightInput) {
      kb.colRight = textarea.value;
      renderColumnToDom(el.previewColRight, kb.colRight, kb.inlineImages);
    } else {
      kb.colLeft = textarea.value;
      renderColumnToDom(el.previewColLeft, kb.colLeft, kb.inlineImages);
    }
    kb.updatedAt = Date.now();
    saveState();

    textarea.focus();
    const selStart = start + wrapStart.length;
    textarea.setSelectionRange(selStart, selStart + selected.length);
    syncHistoryHead(kb);
    updateUndoRedoButtons();
  }

  function getActiveTextTextarea(kb) {
    const isSingleCol = kb?.columns === 1;
    return !isSingleCol && state.activeColInput === el.colRightInput
      ? el.colRightInput
      : el.colLeftInput;
  }

  async function insertInlineImageIntoColumn(blobOrFile, targetTextarea) {
    const kb = getSelectedKneeboard();
    if (!kb || kb.mode !== "text") return;

    const textarea = targetTextarea || getActiveTextTextarea(kb);
    const dataUrl = await readBlobAsDataUrl(blobOrFile);

    recordDiscreteChange(kb);
    if (!kb.inlineImages || typeof kb.inlineImages !== "object") {
      kb.inlineImages = {};
    }

    let idx = 1;
    while (kb.inlineImages[`img-${idx}`]) {
      idx++;
    }
    const imgId = `img-${idx}`;
    kb.inlineImages[imgId] = dataUrl;

    const tag = `[img:${imgId}]`;
    const start = textarea.selectionStart ?? textarea.value.length;
    const end = textarea.selectionEnd ?? textarea.value.length;
    const before = textarea.value.slice(0, start);
    const after = textarea.value.slice(end);
    const prefix = before && !before.endsWith("\n") ? "\n" : "";
    const suffix = after && !after.startsWith("\n") ? "\n" : "";
    const inserted = prefix + tag + suffix;

    textarea.value = before + inserted + after;
    if (textarea === el.colRightInput) {
      kb.colRight = textarea.value;
      renderColumnToDom(el.previewColRight, kb.colRight, kb.inlineImages);
    } else {
      kb.colLeft = textarea.value;
      renderColumnToDom(el.previewColLeft, kb.colLeft, kb.inlineImages);
    }

    kb.updatedAt = Date.now();
    saveState();
    textarea.focus();
    const caret = before.length + inserted.length;
    textarea.setSelectionRange(caret, caret);
    syncHistoryHead(kb);
    updateUndoRedoButtons();
    showToast(`Image ${tag} insérée dans la colonne.`, "success");
  }

  el.btnUndo.addEventListener("click", undoCurrentKneeboard);
  el.btnRedo.addEventListener("click", redoCurrentKneeboard);

  document.querySelectorAll(".fmt-btn[data-wrap-start]").forEach((btn) => {
    btn.addEventListener("click", () => {
      wrapSelectionInEditor(btn.dataset.wrapStart, btn.dataset.wrapEnd);
    });
  });

  el.btnInsertInlineImage.addEventListener("click", () => {
    const kb = getSelectedKneeboard();
    if (!kb || kb.mode !== "text") return;
    el.inlineImageInput.value = "";
    el.inlineImageInput.click();
  });

  el.inlineImageInput.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      await insertInlineImageIntoColumn(file, getActiveTextTextarea(getSelectedKneeboard()));
    }
  });

  el.colLeftInput.addEventListener("focus", () => {
    state.activeColInput = el.colLeftInput;
  });

  el.colRightInput.addEventListener("focus", () => {
    state.activeColInput = el.colRightInput;
  });

  el.colLeftInput.addEventListener("input", (e) => {
    const kb = getSelectedKneeboard();
    if (!kb) return;
    kb.colLeft = e.target.value;
    kb.updatedAt = Date.now();
    recordTypingChange(kb, "colLeft");
    saveState();
    renderColumnToDom(el.previewColLeft, kb.colLeft, kb.inlineImages);
  });

  el.colRightInput.addEventListener("input", (e) => {
    const kb = getSelectedKneeboard();
    if (!kb) return;
    kb.colRight = e.target.value;
    kb.updatedAt = Date.now();
    recordTypingChange(kb, "colRight");
    saveState();
    renderColumnToDom(el.previewColRight, kb.colRight, kb.inlineImages);
  });

  [el.colLeftInput, el.colRightInput].forEach((textarea) => {
    ["dragenter", "dragover"].forEach((evtName) => {
      textarea.addEventListener(evtName, (e) => {
        if (e.dataTransfer?.types?.includes("Files")) {
          e.preventDefault();
          textarea.classList.add("dragover");
        }
      });
    });

    ["dragleave", "drop"].forEach((evtName) => {
      textarea.addEventListener(evtName, () => {
        textarea.classList.remove("dragover");
      });
    });

    textarea.addEventListener("drop", async (e) => {
      const file = Array.from(e.dataTransfer?.files || []).find((f) => f.type.startsWith("image/"));
      if (file) {
        e.preventDefault();
        state.activeColInput = textarea;
        await insertInlineImageIntoColumn(file, textarea);
      }
    });
  });

  el.searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderTable();
  });

  el.btnExportJson.addEventListener("click", exportBackupJson);

  el.btnImportJson.addEventListener("click", () => {
    el.jsonFileInput.value = "";
    el.jsonFileInput.click();
  });

  el.jsonFileInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) {
      importBackupJsonFile(file);
    }
  });

  el.btnResetSamples.addEventListener("click", () => {
    if (!window.confirm("Réajouter les fiches d'exemple (Viacom Commands, Hornet Quick Start, Viper BVR) ?")) {
      return;
    }
    const samples = createSampleKneeboards().map((s) => ({ ...s, id: createId() }));
    state.kneeboards = [...samples, ...state.kneeboards];
    state.selectedId = samples[0].id;
    saveState();
    renderTable();
    renderEditor();
    showToast("Fiches d'exemple ajoutées.", "success");
  });

  // Raccourci global Ctrl+V pour coller une image (dans la colonne active si focus texte, sinon fiche Image)
  document.addEventListener("paste", async (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of items) {
      if (item.type.startsWith("image/")) {
        e.preventDefault();
        const blob = item.getAsFile();
        if (blob) {
          const kb = getSelectedKneeboard();
          const activeEl = document.activeElement;
          const isEditingColumn =
            kb &&
            kb.mode === "text" &&
            (activeEl === el.colLeftInput || activeEl === el.colRightInput);

          if (isEditingColumn) {
            await insertInlineImageIntoColumn(blob, activeEl);
          } else {
            const dataUrl = await readBlobAsDataUrl(blob);
            await applyImageToKneeboard(dataUrl, "Capture collée");
          }
        }
        return;
      }
    }
  });

  function openHelpModal() {
    el.helpModal.classList.remove("hidden");
    el.btnCloseHelp.focus();
  }

  function closeHelpModal() {
    el.helpModal.classList.add("hidden");
  }

  el.btnHelp.addEventListener("click", openHelpModal);
  el.btnCloseHelp.addEventListener("click", closeHelpModal);
  el.helpModal.addEventListener("click", (e) => {
    if (e.target === el.helpModal) {
      closeHelpModal();
    }
  });

  // Raccourcis clavier (F1 aide, Échap fermer aide, Ctrl+S enregistrer, Ctrl+Z annuler, Ctrl+Y / Ctrl+Maj+Z rétablir)
  document.addEventListener("keydown", (e) => {
    if (e.key === "F1") {
      e.preventDefault();
      if (el.helpModal.classList.contains("hidden")) {
        openHelpModal();
      } else {
        closeHelpModal();
      }
      return;
    }

    if (e.key === "Escape" && !el.helpModal.classList.contains("hidden")) {
      e.preventDefault();
      closeHelpModal();
      return;
    }

    if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
    const key = e.key.toLowerCase();

    if (key === "s") {
      e.preventDefault();
      saveCurrentKneeboard();
      return;
    }

    const activeEl = document.activeElement;
    const isUtilityInput =
      activeEl === el.searchInput ||
      activeEl === el.keywordsInput ||
      activeEl === el.keywordsBlueInput ||
      activeEl === el.keywordsGreenInput ||
      activeEl?.classList?.contains("target-folder-input");
    if (isUtilityInput) return;

    if (key === "z" && !e.shiftKey) {
      e.preventDefault();
      undoCurrentKneeboard();
    } else if (key === "y" || (key === "z" && e.shiftKey)) {
      e.preventDefault();
      redoCurrentKneeboard();
    }
  });

  // Glisser-déposer sur la zone image
  ["dragenter", "dragover"].forEach((evtName) => {
    el.imageDropzone.addEventListener(evtName, (e) => {
      e.preventDefault();
      el.imageDropzone.classList.add("dragover");
    });
  });

  ["dragleave", "drop"].forEach((evtName) => {
    el.imageDropzone.addEventListener(evtName, (e) => {
      e.preventDefault();
      el.imageDropzone.classList.remove("dragover");
    });
  });

  el.imageDropzone.addEventListener("drop", (e) => {
    if (e.dataTransfer?.files?.length) {
      handleImportedFiles(e.dataTransfer.files);
    }
  });

  // ==========================================
  // Initialisation
  // ==========================================
  initTheme();
  loadState();
  updateDcsStatusUi();
  renderTable();
  renderEditor();
})();
