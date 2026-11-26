// Logica principala a aplicatiei Ghid Analiza Matematica Assistant
async function initApp() {
  // Colectam toate exercitiile din fisierele de date
  let allExercises = [
    ...(window.EXERCISES_SERII_NUMERICE || []),
    ...(window.EXERCISES_SIRURI_FUNCTII || []),
    ...(window.EXERCISES_SERII_FUNCTII || []),
    ...(window.EXERCISES_SERII_PUTERI_TAYLOR || []),
    ...(window.EXERCISES_CALCUL_DIFERENTIAL || []),
    ...(window.EXERCISES_EXTREME || []),
    ...(window.EXERCISES_FUNCTII_IMPLICITE || []),
    ...(window.EXERCISES_INTEGRALE_IMPROPRII || []),
    ...(window.EXERCISES_INTEGRALE_CURBILINII || []),
    ...(window.EXERCISES_INTEGRALE_TRIPLE_SUPRAFATA || []),
    ...(window.EXERCISES_FORMULE_INTEGRALE || [])
  ];

  // Actualizare dinamica a etichetelor de numar total de exercitii
  const headerBadge = document.getElementById("header-exercise-badge");
  if (headerBadge) {
    headerBadge.textContent = `${allExercises.length} Exerciții • Pag. 1–26`;
  }
  const statsHeading = document.getElementById("stats-title-heading");
  if (statsHeading) {
    statsHeading.textContent = `Progres detaliat pe capitole (${allExercises.length} Exerciții)`;
  }

  // Mapare solutii utilizator (incarcare sincrona initiala + actualizare asincrona din IndexedDB)
  let userSolutions = (window.exerciseDB && window.exerciseDB.getAllSolutionsSync)
    ? window.exerciseDB.getAllSolutionsSync()
    : {};

  // Stare aplicatie
  const state = {
    currentTab: "table", // table | course | theory | exam | stats
    currentCourseModule: "serii_numerice",
    courseLabMode: "classic", // classic | custom
    customMathMode: "function", // function | deriv | integral | implicit | surface | series
    customMathSubMode: "function", // function | deriv | integral | implicit | surface | series
    customMathExpr: "sin(x)/x",
    customMathXRange: 5,
    customDerivRange: 5,
    customDerivX0: 1.0,
    customDerivShowTangent: true,
    customDerivShowCurve: true,
    customIntegralRange: 5,
    customIntegralA: -2.0,
    customIntegralB: 2.0,
    customIntegralMode: "continuous", // continuous | riemann | trap
    customIntegralN: 16,
    customIntegralShowPrimitive: true,
    customImplicitRange: 2.5,
    customMathN: 2,
    customMathNTerms: 25,
    customSeriesX: 0.0,
    customSeriesStartN: 1,
    customMathShowDeriv: false,
    customMathShowIntegral: false,
    customSurfaceRange: 3,
    customSurfaceRot: 35,
    customSurfaceTilt: 32,
    customSurfaceZoom: 1.0,
    customSurfacePanX: 0,
    customSurfacePanY: 0,
    customSurfaceShaded: true,
    customSurfaceAutoRotate: false,
    selectedChapter: "all",
    selectedStatus: "all",
    selectedDifficulty: "all",
    searchQuery: "",
    currentPage: 1,
    pageSize: 25,
    activeExercise: null,
    modalTab: "editor", // editor | photos | canvas | hint
    modalData: {
      text: "",
      images: [],
      drawings: [],
      status: "unsolved",
      isFavorite: false,
      notes: ""
    },
    canvas: {
      isDrawing: false,
      color: "#2563eb",
      penSize: 3,
      eraserSize: 26,
      lineWidth: 3,
      mode: "pen", // pen | eraser
      isFullscreen: false,
      history: [],
      redoHistory: []
    }
  };
  window.__appState = state;

  // Referinte DOM
  const elements = {
    // Navigare
    navTable: document.getElementById("nav-table"),
    navCourse: document.getElementById("nav-course"),
    navTheory: document.getElementById("nav-theory"),
    navExam: document.getElementById("nav-exam"),
    navStats: document.getElementById("nav-stats"),
    viewTable: document.getElementById("view-table"),
    viewCourse: document.getElementById("view-course"),
    viewTheory: document.getElementById("view-theory"),
    viewExam: document.getElementById("view-exam"),
    viewStats: document.getElementById("view-stats"),

    // Cautare Rapida In Pagina - Google Chrome Style (Ctrl + F)
    globalSearchBtn: document.getElementById("global-search-btn"),
    pageFindBar: document.getElementById("page-find-bar"),
    pageFindInput: document.getElementById("page-find-input"),
    pageFindCount: document.getElementById("page-find-count"),
    pageFindClear: document.getElementById("page-find-clear"),
    pageFindPrev: document.getElementById("page-find-prev"),
    pageFindNext: document.getElementById("page-find-next"),
    pageFindClose: document.getElementById("page-find-close"),

    // Curs & Laborator Grafic
    courseModulePills: document.getElementById("course-module-pills"),
    courseModuleBadge: document.getElementById("course-module-badge"),
    courseModuleTitle: document.getElementById("course-module-title"),
    courseModuleSummary: document.getElementById("course-module-summary"),
    courseTheoryContent: document.getElementById("course-theory-content"),
    courseExamplesContainer: document.getElementById("course-examples-container"),
    courseGraphicTitle: document.getElementById("course-graphic-title"),
    courseGraphicDesc: document.getElementById("course-graphic-desc"),
    courseCanvas: document.getElementById("course-canvas"),
    courseControlsContainer: document.getElementById("course-controls-container"),
    courseTabClassic: document.getElementById("course-tab-classic"),
    courseTabCustom: document.getElementById("course-tab-custom"),
    courseCustomControls: document.getElementById("course-custom-controls"),
    customModeFn: document.getElementById("custom-mode-fn"),
    customModeDeriv: document.getElementById("custom-mode-deriv"),
    customModeIntegral: document.getElementById("custom-mode-integral"),
    customModeImplicit: document.getElementById("custom-mode-implicit"),
    customModeSurface: document.getElementById("custom-mode-surface"),
    customModeSeries: document.getElementById("custom-mode-series"),
    customMathExpr: document.getElementById("custom-math-expr"),
    customChipsContainer: document.getElementById("custom-chips-container"),
    customFnSliders: document.getElementById("custom-fn-sliders"),
    customDerivSliders: document.getElementById("custom-deriv-sliders"),
    customDerivRangeSlider: document.getElementById("custom-deriv-range-slider"),
    customDerivRangeDisplay: document.getElementById("custom-deriv-range-display"),
    customDerivX0Slider: document.getElementById("custom-deriv-x0-slider"),
    customDerivX0Display: document.getElementById("custom-deriv-x0-display"),
    customDerivTangentChk: document.getElementById("custom-deriv-tangent-chk"),
    customDerivCurveChk: document.getElementById("custom-deriv-curve-chk"),
    customIntegralSliders: document.getElementById("custom-integral-sliders"),
    customIntegralRangeSlider: document.getElementById("custom-integral-range-slider"),
    customIntegralRangeDisplay: document.getElementById("custom-integral-range-display"),
    customIntegralASlider: document.getElementById("custom-integral-a-slider"),
    customIntegralADisplay: document.getElementById("custom-integral-a-display"),
    customIntegralBSlider: document.getElementById("custom-integral-b-slider"),
    customIntegralBDisplay: document.getElementById("custom-integral-b-display"),
    btnIntegralModeSmooth: document.getElementById("btn-integral-mode-smooth"),
    btnIntegralModeRiemann: document.getElementById("btn-integral-mode-riemann"),
    btnIntegralModeTrap: document.getElementById("btn-integral-mode-trap"),
    customIntegralPrimitiveChk: document.getElementById("custom-integral-primitive-chk"),
    customIntegralNWrap: document.getElementById("custom-integral-n-wrap"),
    customIntegralNSlider: document.getElementById("custom-integral-n-slider"),
    customIntegralNDisplay: document.getElementById("custom-integral-n-display"),
    customImplicitSliders: document.getElementById("custom-implicit-sliders"),
    customSurfaceSliders: document.getElementById("custom-surface-sliders"),
    customSeriesSliders: document.getElementById("custom-series-sliders"),
    customXrangeSlider: document.getElementById("custom-xrange-slider"),
    customXrangeDisplay: document.getElementById("custom-xrange-display"),
    customImplicitRangeSlider: document.getElementById("custom-implicit-range-slider"),
    customImplicitRangeDisplay: document.getElementById("custom-implicit-range-display"),
    customNSlider: document.getElementById("custom-n-slider"),
    customNDisplay: document.getElementById("custom-n-display"),
    customToggleDeriv: document.getElementById("custom-toggle-deriv"),
    customToggleIntegral: document.getElementById("custom-toggle-integral"),
    customSurfaceRangeSlider: document.getElementById("custom-surface-range-slider"),
    customSurfaceRangeDisplay: document.getElementById("custom-surface-range-display"),
    customSurfaceRotSlider: document.getElementById("custom-surface-rot-slider"),
    customSurfaceRotDisplay: document.getElementById("custom-surface-rot-display"),
    customSurfaceTiltSlider: document.getElementById("custom-surface-tilt-slider"),
    customSurfaceTiltDisplay: document.getElementById("custom-surface-tilt-display"),
    customSurfaceZoomSlider: document.getElementById("custom-surface-zoom-slider"),
    customSurfaceZoomDisplay: document.getElementById("custom-surface-zoom-display"),
    customSurfaceShadedCheckbox: document.getElementById("custom-surface-shaded"),
    btnPovIso: document.getElementById("btn-pov-iso"),
    btnPovTop: document.getElementById("btn-pov-top"),
    btnPovFront: document.getElementById("btn-pov-front"),
    btnPovSide: document.getElementById("btn-pov-side"),
    btnPovAutoRot: document.getElementById("btn-pov-autorot"),
    btnPovReset: document.getElementById("btn-pov-reset"),
    courseCanvasPovHint: document.getElementById("course-canvas-pov-hint"),
    courseSeriesLegend: document.getElementById("course-series-legend"),
    customNtermsSlider: document.getElementById("custom-nterms-slider"),
    customNtermsDisplay: document.getElementById("custom-nterms-display"),
    customSeriesXBox: document.getElementById("custom-series-x-box"),
    customSeriesXSlider: document.getElementById("custom-series-x-slider"),
    customSeriesXNum: document.getElementById("custom-series-x-num"),
    customSeriesXDisplay: document.getElementById("custom-series-x-display"),
    customSeriesStart1: document.getElementById("custom-series-start-1"),
    customSeriesStart0: document.getElementById("custom-series-start-0"),

    // Filtre tabel
    chapterFilter: document.getElementById("chapter-filter"),
    statusFilter: document.getElementById("status-filter"),
    difficultyFilter: document.getElementById("difficulty-filter"),
    searchInput: document.getElementById("search-input"),
    exercisesTbody: document.getElementById("exercises-tbody"),
    resultsCount: document.getElementById("results-count"),
    paginationContainer: document.getElementById("pagination-container"),

    // Statistici sumar sus
    statTotal: document.getElementById("stat-total"),
    statSolved: document.getElementById("stat-solved"),
    statPhotos: document.getElementById("stat-photos"),
    statProgressPercent: document.getElementById("stat-progress-percent"),
    statProgressBar: document.getElementById("stat-progress-bar"),

    // Modal Rezolvare
    solutionModal: document.getElementById("solution-modal"),
    modalCloseBtn: document.getElementById("modal-close-btn"),
    modalExId: document.getElementById("modal-ex-id"),
    modalChapterBadge: document.getElementById("modal-chapter-badge"),
    modalPageBadge: document.getElementById("modal-page-badge"),
    modalDifficultyBadge: document.getElementById("modal-difficulty-badge"),
    modalStatement: document.getElementById("modal-statement"),
    modalFavBtn: document.getElementById("modal-fav-btn"),
    modalStatusSelect: document.getElementById("modal-status-select"),

    // Tab-uri modal
    modalTabEditorBtn: document.getElementById("modal-tab-editor-btn"),
    modalTabPhotosBtn: document.getElementById("modal-tab-photos-btn"),
    modalTabCanvasBtn: document.getElementById("modal-tab-canvas-btn"),
    modalTabHintBtn: document.getElementById("modal-tab-hint-btn"),
    modalTabTheoryBtn: document.getElementById("modal-tab-theory-btn"),

    modalTabEditor: document.getElementById("modal-tab-editor"),
    modalTabPhotos: document.getElementById("modal-tab-photos"),
    modalTabCanvas: document.getElementById("modal-tab-canvas"),
    modalTabHint: document.getElementById("modal-tab-hint"),
    modalTabTheory: document.getElementById("modal-tab-theory"),

    modalExerciseTheoryContent: document.getElementById("modal-exercise-theory-content"),
    modalQuickTheoryBtn: document.getElementById("modal-quick-theory-btn"),
    editorGotoTheoryBtn: document.getElementById("editor-goto-theory-btn"),

    // Editor vizual tab
    visualEditor: document.getElementById("visual-solution-editor"),
    solutionTextarea: document.getElementById("solution-textarea"),
    btnVerifySolution: document.getElementById("btn-verify-solution"),
    btnVerifySolutionBottom: document.getElementById("btn-verify-solution-bottom"),
    solutionVerifyPanel: document.getElementById("solution-verify-panel"),

    // Photos tab
    photoInput: document.getElementById("photo-input"),
    photoDropzone: document.getElementById("photo-dropzone"),
    photosGrid: document.getElementById("photos-grid"),

    // Canvas tab
    sketchCanvas: document.getElementById("sketch-canvas"),
    canvasScrollContainer: document.getElementById("canvas-scroll-container"),
    canvasCursorIndicator: document.getElementById("canvas-cursor-indicator"),
    canvasColorPicker: document.getElementById("canvas-color-picker"),
    canvasBrushSize: document.getElementById("canvas-brush-size"),
    canvasSizeLabel: document.getElementById("canvas-size-label"),
    canvasPenBtn: document.getElementById("canvas-pen-btn"),
    canvasEraserBtn: document.getElementById("canvas-eraser-btn"),
    canvasUndoBtn: document.getElementById("canvas-undo-btn"),
    canvasRedoBtn: document.getElementById("canvas-redo-btn"),
    canvasExpandBtn: document.getElementById("canvas-expand-btn"),
    canvasFullscreenBtn: document.getElementById("canvas-fullscreen-btn"),
    canvasClearBtn: document.getElementById("canvas-clear-btn"),
    canvasSaveBtn: document.getElementById("canvas-save-btn"),
    canvasDimensionsInfo: document.getElementById("canvas-dimensions-info"),

    // Hint tab
    officialHint: document.getElementById("official-hint"),
    officialSolution: document.getElementById("official-solution"),

    // Actiuni modal
    saveSolutionBtn: document.getElementById("save-solution-btn"),
    prevExBtn: document.getElementById("prev-ex-btn"),
    nextExBtn: document.getElementById("next-ex-btn"),

    // Image Zoom modal
    imageZoomModal: document.getElementById("image-zoom-modal"),
    zoomedImage: document.getElementById("zoomed-image"),
    imageZoomClose: document.getElementById("image-zoom-close"),

    // Export / Import
    exportBtn: document.getElementById("export-btn"),
    importInput: document.getElementById("import-input"),
    importBtn: document.getElementById("import-btn"),

    // Teorie
    theoryChapterSelect: document.getElementById("theory-chapter-select"),
    theoryPillsNav: document.getElementById("theory-pills-nav"),
    theoryContent: document.getElementById("theory-content"),

    // Exam Generator
    examChaptersContainer: document.getElementById("exam-chapters-container"),
    examCountInput: document.getElementById("exam-count-input"),
    generateExamBtn: document.getElementById("generate-exam-btn"),
    examResultsContainer: document.getElementById("exam-results-container"),
    printExamBtn: document.getElementById("print-exam-btn"),

    // Stats View
    statsContainer: document.getElementById("stats-container"),

    // Toast
    toast: document.getElementById("toast")
  };

  // Helper Toast
  function showToast(msg, duration = 2500) {
    if (!elements.toast) return;
    elements.toast.textContent = msg;
    elements.toast.classList.remove("opacity-0", "pointer-events-none", "translate-y-4");
    elements.toast.classList.add("opacity-100", "translate-y-0");
    setTimeout(() => {
      elements.toast.classList.remove("opacity-100", "translate-y-0");
      elements.toast.classList.add("opacity-0", "pointer-events-none", "translate-y-4");
    }, duration);
  }

  // Helper randare KaTeX sigur
  function renderLatex(element) {
    if (!element) return;
    if (window.renderMathInElement) {
      window.renderMathInElement(element, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false }
        ],
        ignoredClasses: ["vmath-frac", "vmath-sqrt", "vmath-nthroot", "vmath-op-group", "vmath-num", "vmath-den", "vmath-sqrt-body"],
        throwOnError: false
      });
    }
  }

  // Helper verificare daca rezolvarea vizuala are continut
  function hasSolutionText(sol) {
    if (!sol || !sol.userSolutionText) return false;
    const stripped = sol.userSolutionText.replace(/<[^>]*>/g, "").replace(/\u200B/g, "").trim();
    return stripped.length > 0;
  }

  // Actualizare statistici globale
  function updateGlobalStats() {
    const total = allExercises.length;
    let solvedCount = 0;
    let photoCount = 0;

    allExercises.forEach(ex => {
      const sol = userSolutions[ex.id];
      if (sol) {
        if (sol.status === "solved" || sol.status === "verified") {
          solvedCount++;
        }
        if ((sol.images && sol.images.length > 0) || (sol.drawings && sol.drawings.length > 0)) {
          photoCount++;
        }
      }
    });

    const percent = total > 0 ? Math.round((solvedCount / total) * 100) : 0;

    if (elements.statTotal) elements.statTotal.textContent = total;
    if (elements.statSolved) elements.statSolved.textContent = solvedCount;
    if (elements.statPhotos) elements.statPhotos.textContent = photoCount;
    if (elements.statProgressPercent) elements.statProgressPercent.textContent = `${percent}%`;
    if (elements.statProgressBar) elements.statProgressBar.style.width = `${percent}%`;
  }

  // Actualizare dinamica a textului optiunilor din dropdown-uri (filtre si modal)
  function updateDropdownsLanguage() {
    const isEn = window.I18N && window.I18N.getCurrentLanguage() === "en";
    if (elements.statusFilter) {
      const opts = elements.statusFilter.options;
      for (let i = 0; i < opts.length; i++) {
        const val = opts[i].value;
        if (val === "all") opts[i].textContent = isEn ? "All statuses" : "Toate stările";
        else if (val === "has_solution") opts[i].textContent = isEn ? "With solution attached ✍️📷" : "Doar cu rezolvare atașată ✍️📷";
        else if (val === "favorites") opts[i].textContent = isEn ? "Favorites only ★" : "Doar favorite ★";
        else if (val === "solved") opts[i].textContent = isEn ? "Solved ✓" : "Rezolvate ✓";
        else if (val === "verified") opts[i].textContent = isEn ? "Verified ★" : "Verificate ★";
        else if (val === "in_progress") opts[i].textContent = isEn ? "In progress ⏳" : "În lucru ⏳";
        else if (val === "unsolved") opts[i].textContent = isEn ? "Unsolved ○" : "Nerezolvate ○";
      }
    }

    if (elements.difficultyFilter) {
      const opts = elements.difficultyFilter.options;
      for (let i = 0; i < opts.length; i++) {
        const val = opts[i].value;
        if (val === "all") opts[i].textContent = isEn ? "All difficulties" : "Toate dificultățile";
        else if (val === "Ușor") opts[i].textContent = isEn ? "Easy" : "Ușor";
        else if (val === "Mediu") opts[i].textContent = isEn ? "Medium" : "Mediu";
        else if (val === "Avansat") opts[i].textContent = isEn ? "Advanced" : "Avansat";
      }
    }

    if (elements.modalStatusSelect) {
      const opts = elements.modalStatusSelect.options;
      for (let i = 0; i < opts.length; i++) {
        const val = opts[i].value;
        if (val === "unsolved") opts[i].textContent = isEn ? "○ Unsolved" : "○ Nerezolvat";
        else if (val === "in_progress") opts[i].textContent = isEn ? "⏳ In Progress" : "⏳ În lucru";
        else if (val === "solved") opts[i].textContent = isEn ? "✓ Solved" : "✓ Rezolvat";
        else if (val === "verified") opts[i].textContent = isEn ? "★ Verified" : "★ Verificat";
      }
    }
  }

  // Populare Dropdown Capitole
  function initChapterFilters() {
    if (!elements.chapterFilter || !window.MATH_CHAPTERS) return;
    const isEn = window.I18N && window.I18N.getCurrentLanguage() === "en";
    const currentVal = elements.chapterFilter.value || "all";
    const allLabel = isEn ? `All chapters (${allExercises.length} exercises)` : `Toate capitolele (${allExercises.length} exerciții)`;
    elements.chapterFilter.innerHTML = `<option value="all">${allLabel}</option>`;
    window.MATH_CHAPTERS.forEach(ch => {
      const count = allExercises.filter(e => e.chapterId === ch.id).length;
      const opt = document.createElement("option");
      opt.value = ch.id;
      const chName = window.I18N ? window.I18N.getChapterName(ch.id, ch.name) : ch.name;
      opt.textContent = `${ch.icon} ${chName} (${isEn ? 'p.' : 'pag.'} ${ch.pdfPages}) [${count}]`;
      elements.chapterFilter.appendChild(opt);
    });
    elements.chapterFilter.value = currentVal;

    // Dropdown Teorie + Pills
    if (elements.theoryChapterSelect) {
      const currentTheoryVal = elements.theoryChapterSelect.value;
      elements.theoryChapterSelect.innerHTML = "";
      window.MATH_CHAPTERS.forEach(ch => {
        const opt = document.createElement("option");
        opt.value = ch.id;
        const chName = window.I18N ? window.I18N.getChapterName(ch.id, ch.name) : ch.name;
        opt.textContent = `${ch.icon} ${chName} (${isEn ? 'p.' : 'pag.'} ${ch.pdfPages})`;
        elements.theoryChapterSelect.appendChild(opt);
      });
      if (currentTheoryVal) elements.theoryChapterSelect.value = currentTheoryVal;
    }

    if (elements.theoryPillsNav) {
      elements.theoryPillsNav.innerHTML = "";
      window.MATH_CHAPTERS.forEach(ch => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.dataset.ch = ch.id;
        btn.className = "theory-pill-btn px-2.5 py-1 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 hover:bg-indigo-50 dark:hover:bg-slate-800 transition-colors";
        const chName = window.I18N ? window.I18N.getChapterName(ch.id, ch.name) : ch.name;
        btn.textContent = `${ch.icon} ${chName}`;
        btn.addEventListener("click", () => {
          if (elements.theoryChapterSelect) {
            elements.theoryChapterSelect.value = ch.id;
            renderTheoryView();
          }
        });
        elements.theoryPillsNav.appendChild(btn);
      });
    }

    // Actualizam si textul din dropdown-urile de filtrare si modal
    updateDropdownsLanguage();

    // Checkbox-uri Generator Examen
    if (elements.examChaptersContainer) {
      elements.examChaptersContainer.innerHTML = "";
      window.MATH_CHAPTERS.forEach(ch => {
        const div = document.createElement("label");
        div.className = "flex items-center gap-2 p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-sm";
        const chName = window.I18N ? window.I18N.getChapterName(ch.id, ch.name) : ch.name;
        div.innerHTML = `
          <input type="checkbox" name="examChapter" value="${ch.id}" checked class="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4">
          <span class="font-medium">${chName}</span>
          <span class="text-xs text-slate-500 dark:text-slate-400">(${allExercises.filter(e => e.chapterId === ch.id).length})</span>
        `;
        elements.examChaptersContainer.appendChild(div);
      });
    }
  }

  // Functie de normalizare text pentru cautare inteligenta si rapida:
  // Fara sensibilitate la litere mari/mici si complet insensibila la toate diacriticele romanesti (bidirectional: t <-> ț, s <-> ș, a <-> ă/â, i <-> î).
  function normalizeSearchText(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/[țȚţŢ]/g, "t")
      .replace(/[șȘşŞ]/g, "s")
      .replace(/[ăĂâÂ]/g, "a")
      .replace(/[îÎ]/g, "i")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }
  window.normalizeSearchText = normalizeSearchText;

  // Filtrare exercitii
  function getFilteredExercises() {
    return allExercises.filter(ex => {
      const sol = userSolutions[ex.id] || { status: "unsolved", isFavorite: false, images: [], drawings: [], userSolutionText: "" };

      if (state.selectedChapter !== "all" && ex.chapterId !== state.selectedChapter) {
        return false;
      }

      if (state.selectedDifficulty !== "all" && ex.difficulty !== state.selectedDifficulty) {
        return false;
      }

      if (state.selectedStatus !== "all") {
        if (state.selectedStatus === "favorites" && !sol.isFavorite) return false;
        if (state.selectedStatus === "has_solution") {
          const hasText = hasSolutionText(sol);
          const hasImg = (sol.images && sol.images.length > 0) || (sol.drawings && sol.drawings.length > 0);
          if (!hasText && !hasImg) return false;
        }
        if (["unsolved", "in_progress", "solved", "verified"].includes(state.selectedStatus)) {
          if (sol.status !== state.selectedStatus) return false;
        }
      }

      if (state.searchQuery && state.searchQuery.trim() !== "") {
        const queryTokens = normalizeSearchText(state.searchQuery)
          .split(/\s+/)
          .filter(Boolean);

        if (queryTokens.length > 0) {
          const pageTokens = ex.page != null 
            ? `pag ${ex.page} pagina ${ex.page} p. ${ex.page} p ${ex.page} ${ex.page}` 
            : "";
          const numTokens = ex.number != null
            ? `ex ${ex.number} ex. ${ex.number} nr ${ex.number} nr. ${ex.number} #${ex.number} ${ex.number}`
            : "";

          const searchable = normalizeSearchText([
            ex.id || "",
            numTokens,
            pageTokens,
            ex.category || "",
            ex.difficulty || "",
            ex.statement || "",
            ex.hints || "",
            ex.sampleSolution || "",
            sol.userSolutionText || ""
          ].join(" "));

          const allMatched = queryTokens.every(token => searchable.includes(token));
          if (!allMatched) return false;
        }
      }

      return true;
    });
  }

  // Randare tabel de exercitii
  function renderExercisesTable() {
    if (!elements.exercisesTbody) return;
    const filtered = getFilteredExercises();
    const isEn = window.I18N && window.I18N.getCurrentLanguage() === "en";

    if (elements.resultsCount) {
      elements.resultsCount.textContent = isEn
        ? `Showing: ${filtered.length} of ${allExercises.length} exercises (all pages 1–26 of PDF)`
        : `Afișate: ${filtered.length} din ${allExercises.length} exerciții (toate paginile 1–26 din PDF)`;
    }

    if (filtered.length === 0) {
      elements.exercisesTbody.innerHTML = `
        <tr>
          <td colspan="7" class="text-center py-12 text-slate-500 dark:text-slate-400">
            <div class="text-4xl mb-2">🔍</div>
            <div class="font-medium">${isEn ? "No exercises match the selected filters." : "Niciun exercițiu nu corespunde filtrelor selectate."}</div>
            <div class="text-xs mt-1">${isEn ? "Try changing the chapter or clearing the search." : "Încearcă să schimbi capitolul sau să resetezi căutarea."}</div>
          </td>
        </tr>
      `;
      if (elements.paginationContainer) elements.paginationContainer.innerHTML = "";
      return;
    }

    const totalPages = Math.ceil(filtered.length / state.pageSize);
    if (state.currentPage > totalPages) state.currentPage = totalPages;
    const startIndex = (state.currentPage - 1) * state.pageSize;
    const pageItems = filtered.slice(startIndex, startIndex + state.pageSize);

    let html = "";
    pageItems.forEach(ex => {
      const sol = userSolutions[ex.id] || { status: "unsolved", isFavorite: false, images: [], drawings: [], userSolutionText: "" };
      const ch = (window.MATH_CHAPTERS || []).find(c => c.id === ex.chapterId) || { name: ex.chapterId, badgeColor: "slate" };
      const chName = window.I18N ? window.I18N.getChapterName(ex.chapterId, ch.name) : ch.name;
      const isEn = window.I18N && window.I18N.getCurrentLanguage() === "en";

      let statusBadge = "";
      switch (sol.status) {
        case "solved":
          statusBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">✓ ${isEn ? "Solved" : "Rezolvat"}</span>`;
          break;
        case "verified":
          statusBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300">★ ${isEn ? "Verified" : "Verificat"}</span>`;
          break;
        case "in_progress":
          statusBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">⏳ ${isEn ? "In progress" : "În lucru"}</span>`;
          break;
        default:
          statusBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">○ ${isEn ? "Unsolved" : "Nerezolvat"}</span>`;
      }

      let diffBadge = "";
      if (ex.difficulty === "Ușor") {
        diffBadge = `<span class="text-xs px-2 py-0.5 rounded bg-green-50 text-green-700 dark:bg-green-950/40 dark:text-green-300 font-medium">${isEn ? "Easy" : "Ușor"}</span>`;
      } else if (ex.difficulty === "Avansat") {
        diffBadge = `<span class="text-xs px-2 py-0.5 rounded bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300 font-medium">${isEn ? "Advanced" : "Avansat"}</span>`;
      } else {
        diffBadge = `<span class="text-xs px-2 py-0.5 rounded bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 font-medium">${isEn ? "Medium" : "Mediu"}</span>`;
      }

      const hasText = hasSolutionText(sol);
      const imgCount = (sol.images ? sol.images.length : 0) + (sol.drawings ? sol.drawings.length : 0);
      let solutionIndicator = "";

      if (hasText || imgCount > 0) {
        solutionIndicator = `
          <div class="flex items-center gap-1.5 flex-wrap">
            ${hasText ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300 font-medium" title="Notițe / Rezolvare">${isEn ? "✍️ Text" : "✍️ Text"}</span>` : ""}
            ${imgCount > 0 ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs bg-purple-50 text-purple-700 dark:bg-purple-950/50 dark:text-purple-300 font-medium" title="${imgCount} images">📷 ${imgCount} ${isEn ? (imgCount === 1 ? 'photo' : 'photos') : (imgCount === 1 ? 'poză' : 'poze')}</span>` : ""}
          </div>
        `;
      } else {
        solutionIndicator = `<span class="text-xs text-slate-400 italic">${isEn ? "No solution attached" : "Fără rezolvare atașată"}</span>`;
      }

      const favStar = sol.isFavorite
        ? `<button class="fav-toggle text-amber-400 hover:text-amber-500 text-lg transition-transform active:scale-125" data-id="${ex.id}" title="${isEn ? "Remove from favorites" : "Elimină de la favorite"}">★</button>`
        : `<button class="fav-toggle text-slate-300 hover:text-amber-400 text-lg transition-transform active:scale-125" data-id="${ex.id}" title="${isEn ? "Add to favorites" : "Adaugă la favorite"}">☆</button>`;

      html += `
        <tr class="group hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors border-b border-slate-200 dark:border-slate-800 cursor-pointer" data-ex-id="${ex.id}" title="${isEn ? `Click to open solution for ${ex.id}` : `Click oriunde pe rând pentru a deschide rezolvarea exercițiului ${ex.id}`}">
          <td class="px-3 py-3.5 whitespace-nowrap text-xs font-mono text-slate-500 dark:text-slate-400">
            <div class="flex items-center gap-1.5">
              ${favStar}
              <span class="font-bold text-slate-800 dark:text-slate-200">${ex.id}</span>
            </div>
            <div class="text-[10px] text-slate-400 mt-0.5">${isEn ? "p." : "pag."} ${ex.page} • ${isEn ? "ex." : "ex."} ${ex.number}</div>
          </td>
          <td class="px-3 py-3.5 max-w-[190px]">
            <div class="text-xs font-semibold text-indigo-600 dark:text-indigo-400 truncate" title="${chName}">${chName}</div>
            <div class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5" title="${(window.I18N ? window.I18N.translateCategory(ex.category) : ex.category) || ''}">${(window.I18N ? window.I18N.translateCategory(ex.category) : ex.category) || (isEn ? 'General' : 'General')}</div>
          </td>
          <td class="px-4 py-3.5 text-sm text-slate-900 dark:text-slate-100 font-serif leading-relaxed math-statement">
            <div class="select-text overflow-x-auto scrollbar-thin">${window.I18N ? window.I18N.translateStatement(ex.statement, ex.id) : ex.statement}</div>
          </td>
          <td class="px-3 py-3.5 whitespace-nowrap text-center">
            ${diffBadge}
          </td>
          <td class="px-3 py-3.5 whitespace-nowrap text-center">
            <button class="status-quick-toggle hover:opacity-80 transition-opacity" data-id="${ex.id}" title="${isEn ? "Click to change status" : "Click pentru a schimba starea"}">
              ${statusBadge}
            </button>
          </td>
          <td class="px-3 py-3.5 max-w-[160px]">
            ${solutionIndicator}
          </td>
          <td class="px-3 py-3.5 whitespace-nowrap text-right sticky right-0 bg-white/95 dark:bg-slate-900/95 group-hover:bg-slate-100/95 dark:group-hover:bg-slate-800/95 shadow-[-4px_0_6px_-2px_rgba(0,0,0,0.1)] z-10">
            <div class="flex items-center justify-end gap-1.5">
              <button class="open-theory-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/80 dark:text-emerald-300 border border-emerald-300/60 dark:border-emerald-700/60 shadow-sm transition-all flex items-center gap-1" data-id="${ex.id}" title="${isEn ? "View required theory and formulas" : "Vezi teoria și formulele necesare pentru acest exercițiu"}">
                <span>📚 ${isEn ? "Theory" : "Teorie"}</span>
              </button>
              <button class="open-modal-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white shadow-sm hover:shadow transition-all flex items-center gap-1.5" data-id="${ex.id}">
                <span>${hasText || imgCount > 0 ? (isEn ? "View / Edit" : "Vezi / Editează") : (isEn ? "Attach" : "Atașează")}</span>
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
              </button>
            </div>
          </td>
        </tr>
      `;
    });

    elements.exercisesTbody.innerHTML = html;
    renderLatex(elements.exercisesTbody);
    renderPagination(totalPages);
    attachTableEvents();
  }

  // Paginare
  function renderPagination(totalPages) {
    if (!elements.paginationContainer) return;
    if (totalPages <= 1) {
      elements.paginationContainer.innerHTML = "";
      return;
    }

    const isEn = window.I18N && window.I18N.getCurrentLanguage() === "en";
    let phtml = `<div class="flex items-center gap-1.5 flex-wrap justify-center">`;
    phtml += `
      <button class="page-btn px-2.5 py-1 text-xs rounded border border-slate-300 dark:border-slate-700 disabled:opacity-40" data-page="${state.currentPage - 1}" ${state.currentPage === 1 ? 'disabled' : ''}>
        &laquo; ${isEn ? "Previous" : "Înapoi"}
      </button>
    `;

    for (let p = 1; p <= totalPages; p++) {
      if (p === 1 || p === totalPages || (p >= state.currentPage - 2 && p <= state.currentPage + 2)) {
        phtml += `
          <button class="page-btn px-2.5 py-1 text-xs rounded border ${p === state.currentPage ? 'bg-indigo-600 text-white border-indigo-600 font-bold' : 'border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'}" data-page="${p}">
            ${p}
          </button>
        `;
      } else if (p === state.currentPage - 3 || p === state.currentPage + 3) {
        phtml += `<span class="px-1 text-xs text-slate-400">...</span>`;
      }
    }

    phtml += `
      <button class="page-btn px-2.5 py-1 text-xs rounded border border-slate-300 dark:border-slate-700 disabled:opacity-40" data-page="${state.currentPage + 1}" ${state.currentPage === totalPages ? 'disabled' : ''}>
        ${isEn ? "Next" : "Înainte"} &raquo;
      </button>
    </div>`;

    elements.paginationContainer.innerHTML = phtml;

    elements.paginationContainer.querySelectorAll(".page-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const p = parseInt(btn.dataset.page);
        if (p >= 1 && p <= totalPages) {
          state.currentPage = p;
          renderExercisesTable();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    });
  }

  function attachTableEvents() {
    // Click oriunde pe rândul exercițiului pentru a deschide direct fereastra de rezolvare
    elements.exercisesTbody.querySelectorAll("tr[data-ex-id]").forEach(tr => {
      tr.addEventListener("click", (e) => {
        if (e.target.closest(".fav-toggle") || e.target.closest(".status-quick-toggle") || e.target.closest(".open-theory-btn") || e.target.closest(".open-modal-btn")) {
          return;
        }
        openSolutionModal(tr.dataset.exId);
      });
    });

    elements.exercisesTbody.querySelectorAll(".open-modal-btn").forEach(btn => {
      btn.addEventListener("click", () => openSolutionModal(btn.dataset.id));
    });

    elements.exercisesTbody.querySelectorAll(".open-theory-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        openSolutionModal(btn.dataset.id);
        switchModalTab("theory");
      });
    });

    elements.exercisesTbody.querySelectorAll(".status-quick-toggle").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.id;
        const current = userSolutions[id] || { exerciseId: id, status: "unsolved" };
        const order = ["unsolved", "in_progress", "solved", "verified"];
        const nextIdx = (order.indexOf(current.status || "unsolved") + 1) % order.length;
        current.status = order[nextIdx];
        userSolutions[id] = current;
        await window.exerciseDB.saveSolution(current);
        renderExercisesTable();
        updateGlobalStats();
        showToast(`Stare actualizată: ${current.status}`);
      });
    });

    elements.exercisesTbody.querySelectorAll(".fav-toggle").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.id;
        const current = userSolutions[id] || { exerciseId: id };
        current.isFavorite = !current.isFavorite;
        userSolutions[id] = current;
        await window.exerciseDB.saveSolution(current);
        renderExercisesTable();
        showToast(current.isFavorite ? "Adăugat la favorite ★" : "Eliminat din favorite");
      });
    });
  }

  // ==========================================================
  // EDITOR VIZUAL DE FORMULE MATEMATICE (WYSIWYG INTUITIV)
  // Permite imbricare (radical in radical, fractii supraetajate)
  // si stergere directa cu Backspace/Delete fara selectare.
  // ==========================================================

  let lastSavedRange = null;

  function saveEditorSelection() {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      const range = sel.getRangeAt(0);
      if (elements.visualEditor && (elements.visualEditor === range.commonAncestorContainer || elements.visualEditor.contains(range.commonAncestorContainer))) {
        lastSavedRange = range.cloneRange();
      }
    }
  }

  function isVisualMathElement(el) {
    if (!el || el.nodeType !== Node.ELEMENT_NODE) return false;
    return el.classList.contains("vmath-sqrt") ||
           el.classList.contains("vmath-nthroot") ||
           el.classList.contains("vmath-frac") ||
           el.classList.contains("vmath-op-group") ||
           el.classList.contains("vmath-op-lim") ||
           el.classList.contains("vmath-paren-group") ||
           el.classList.contains("vmath-bracket-group") ||
           el.classList.contains("vmath-brace-group") ||
           el.classList.contains("vmath-cases-group") ||
           el.classList.contains("vmath-abs-group") ||
           el.classList.contains("vmath-fact") ||
           el.classList.contains("vmath-sup") ||
           el.classList.contains("vmath-sub") ||
           el.getAttribute("contenteditable") === "false";
  }

  function isParenGroupElement(el) {
    if (!el || el.nodeType !== Node.ELEMENT_NODE) return false;
    return el.classList.contains("vmath-paren-group") ||
           el.classList.contains("vmath-bracket-group") ||
           el.classList.contains("vmath-brace-group") ||
           el.classList.contains("vmath-abs-group");
  }

  function isIgnorable(node) {
    if (!node) return true;
    if (node.nodeType === Node.TEXT_NODE) {
      return node.textContent.replace(/[\u200B\uFEFF]/g, "").length === 0;
    }
    return false;
  }

  function getPrecedingNode(container, offset) {
    if (container.nodeType === Node.TEXT_NODE) {
      const textBefore = container.textContent.substring(0, offset).replace(/[\u200B\uFEFF]/g, "");
      if (textBefore.length > 0) return null; // Caractere text normale inainte de cursor
      let prev = container.previousSibling;
      while (prev && isIgnorable(prev)) {
        prev = prev.previousSibling;
      }
      return prev;
    } else if (container.nodeType === Node.ELEMENT_NODE) {
      if (offset <= 0) return null;
      let idx = offset - 1;
      while (idx >= 0 && isIgnorable(container.childNodes[idx])) {
        idx--;
      }
      if (idx >= 0) {
        const candidate = container.childNodes[idx];
        if (candidate.nodeType === Node.TEXT_NODE) {
          const t = candidate.textContent.replace(/[\u200B\uFEFF]/g, "");
          if (t.length > 0) return null;
        }
        return candidate;
      }
    }
    return null;
  }

  function getFollowingNode(container, offset) {
    if (container.nodeType === Node.TEXT_NODE) {
      const textAfter = container.textContent.substring(offset).replace(/[\u200B\uFEFF]/g, "");
      if (textAfter.length > 0) return null;
      let next = container.nextSibling;
      while (next && isIgnorable(next)) {
        next = next.nextSibling;
      }
      return next;
    } else if (container.nodeType === Node.ELEMENT_NODE) {
      let idx = offset;
      while (idx < container.childNodes.length && isIgnorable(container.childNodes[idx])) {
        idx++;
      }
      if (idx < container.childNodes.length) {
        const candidate = container.childNodes[idx];
        if (candidate.nodeType === Node.TEXT_NODE) {
          const t = candidate.textContent.replace(/[\u200B\uFEFF]/g, "");
          if (t.length > 0) return null;
        }
        return candidate;
      }
    }
    return null;
  }

  function removeFormulaWidget(widget) {
    if (!widget || !widget.parentNode) return;
    const parent = widget.parentNode;

    // Curatam noduri zero-width adiacente
    const prev = widget.previousSibling;
    const next = widget.nextSibling;
    if (prev && isIgnorable(prev)) prev.remove();
    if (next && isIgnorable(next)) next.remove();

    // Inseram un nod text curat pentru pozitionarea cursorului
    const caretNode = document.createTextNode("");
    parent.insertBefore(caretNode, widget);
    widget.remove();

    const sel = window.getSelection();
    const newRange = document.createRange();
    newRange.setStart(caretNode, 0);
    newRange.collapse(true);
    sel.removeAllRanges();
    sel.addRange(newRange);

    saveEditorSelection();
    syncVisualEditorToTextarea();
  }

  // Despacheteaza o paranteza/acolada/modul pastrand 100% continutul intact
  function unwrapParenGroup(groupNode, preserveOpeningChar = true) {
    if (!groupNode || !groupNode.parentNode) return;
    const parent = groupNode.parentNode;

    let openChar = "(";
    let bodySelector = ".vmath-paren-body";
    if (groupNode.classList.contains("vmath-bracket-group")) {
      openChar = "[";
      bodySelector = ".vmath-bracket-body";
    } else if (groupNode.classList.contains("vmath-brace-group")) {
      openChar = "{";
      bodySelector = ".vmath-brace-body";
    } else if (groupNode.classList.contains("vmath-abs-group")) {
      openChar = "|";
      bodySelector = ".vmath-abs-body";
    }

    const body = groupNode.querySelector(bodySelector);
    if (!body || (body.textContent.trim() === "" && body.children.length === 0)) {
      removeFormulaWidget(groupNode);
      return;
    }

    const docFrag = document.createDocumentFragment();
    let openTextNode = null;
    if (preserveOpeningChar) {
      openTextNode = document.createTextNode(openChar);
      docFrag.appendChild(openTextNode);
    }

    // Mutam toti copiii din body in fragment (pastrand text, fractii, radicali etc.)
    while (body.firstChild) {
      docFrag.appendChild(body.firstChild);
    }

    const firstChild = docFrag.firstChild;
    const lastChild = docFrag.lastChild;

    parent.insertBefore(docFrag, groupNode);
    groupNode.remove();

    const sel = window.getSelection();
    if (sel) {
      const newRange = document.createRange();
      if (preserveOpeningChar) {
        // La Backspace pe inchidere: cursorul ramane la finalul continutului salvat
        if (lastChild) {
          if (lastChild.nodeType === Node.TEXT_NODE) {
            newRange.setStart(lastChild, lastChild.textContent.length);
          } else {
            newRange.setStartAfter(lastChild);
          }
        }
      } else {
        // La Delete pe deschidere: cursorul ramane la inceputul continutului salvat
        if (firstChild) {
          if (firstChild.nodeType === Node.TEXT_NODE) {
            newRange.setStart(firstChild, 0);
          } else {
            newRange.setStartBefore(firstChild);
          }
        }
      }
      newRange.collapse(true);
      sel.removeAllRanges();
      sel.addRange(newRange);
    }

    updateParenthesesScaling(elements.visualEditor);
    syncVisualEditorToTextarea();
    saveEditorSelection();
  }

  // Creare widget sistem de ecuatii cu acolada deschisa {
  function createCasesWidget(initialRows = ["", ""]) {
    const wrapper = document.createElement("span");
    wrapper.className = "vmath-cases-group";
    wrapper.contentEditable = "false";
    wrapper.innerHTML = `
      <svg class="vmath-cases-svg" viewBox="0 0 20 100" preserveAspectRatio="none">
        <path d="M 18,2 C 10,2 8,8 8,16 L 8,42 C 8,47 2,49 2,50 C 2,51 8,53 8,58 L 8,84 C 8,92 10,98 18,98" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
      </svg>
      <span class="vmath-cases-stack"></span>
    `;
    const stack = wrapper.querySelector(".vmath-cases-stack");
    initialRows.forEach(content => {
      const row = document.createElement("span");
      row.className = "vmath-cases-row";
      row.contentEditable = "true";
      if (content) {
        if (typeof content === "string") {
          row.textContent = content;
        } else if (content.nodeType) {
          row.appendChild(content);
        }
      }
      stack.appendChild(row);
    });
    return wrapper;
  }

  // Detecteaza inteligent termenul sau formula imediat anterioara cursorului pentru autowrap in paranteze/modul/factorial
  function findPrecedingTermToWrap(range) {
    if (!range) return null;
    const container = range.startContainer;
    const offset = range.startOffset;

    // Cazul 1: containerul este element (ex: vmath-editor, vmath-num, etc.)
    if (container.nodeType === Node.ELEMENT_NODE) {
      if (offset > 0) {
        let idx = offset - 1;
        while (idx >= 0 && container.childNodes[idx] && container.childNodes[idx].nodeType === Node.TEXT_NODE && !container.childNodes[idx].textContent.trim()) {
          idx--;
        }
        if (idx >= 0) {
          const prevChild = container.childNodes[idx];
          if (prevChild && isVisualMathElement(prevChild)) {
            return { type: "element", node: prevChild };
          }
          if (prevChild && prevChild.nodeType === Node.TEXT_NODE) {
            const text = prevChild.textContent;
            const match = text.match(/(?:[=<>≤≥≠;,\n]|^)([^=<>≤≥≠;,\n]+)$/);
            if (match && match[1] && match[1].trim()) {
              const rawTerm = match[1];
              const term = rawTerm.trim();
              const startIdx = text.length - rawTerm.length + (rawTerm.length - rawTerm.trimStart().length);
              const endIdx = startIdx + term.length;
              return {
                type: "text",
                textNode: prevChild,
                start: startIdx,
                end: endIdx,
                term: term
              };
            }
          }
        }
      }
    }

    // Cazul 2: containerul este nod text
    if (container.nodeType === Node.TEXT_NODE) {
      const textBefore = container.textContent.slice(0, offset);
      if (offset === 0 || !textBefore.trim()) {
        // Cursorul este la inceputul nodului text sau are doar spatii inainte
        let prev = container.previousSibling;
        while (prev && prev.nodeType === Node.TEXT_NODE && !prev.textContent.trim()) {
          prev = prev.previousSibling;
        }
        if (prev && isVisualMathElement(prev)) {
          return { type: "element", node: prev };
        }
      } else {
        const match = textBefore.match(/(?:[=<>≤≥≠;,\n]|^)([^=<>≤≥≠;,\n]+)$/);
        if (match && match[1] && match[1].trim()) {
          const rawTerm = match[1];
          const term = rawTerm.trim();
          const startIdx = offset - rawTerm.length + (rawTerm.length - rawTerm.trimStart().length);
          const endIdx = startIdx + term.length;
          return {
            type: "text",
            textNode: container,
            start: startIdx,
            end: endIdx,
            term: term
          };
        }
      }
    }

    return null;
  }

  function insertNodeAtCaret(node, focusSelector) {
    if (!elements.visualEditor) return;

    let sel = window.getSelection();
    let range = null;

    if (sel && sel.rangeCount > 0 && elements.visualEditor.contains(sel.anchorNode)) {
      range = sel.getRangeAt(0);
    } else if (lastSavedRange && elements.visualEditor.contains(lastSavedRange.commonAncestorContainer)) {
      range = lastSavedRange.cloneRange();
      sel.removeAllRanges();
      sel.addRange(range);
    }

    if (!range) {
      elements.visualEditor.focus();
      range = document.createRange();
      range.selectNodeContents(elements.visualEditor);
      range.collapse(false);
      sel.removeAllRanges();
      sel.addRange(range);
    }

    // Preluam textul si fragmentul selectat daca exista
    let selectedText = "";
    let selectedFragment = null;
    let hadSelection = !range.collapsed;

    if (hadSelection) {
      selectedText = range.toString().trim();
      selectedFragment = range.cloneContents();
      range.deleteContents();
    }

    // Inseram nodul la pozitia cursorului (chiar si in interiorul altei formule: frac in frac, sqrt in sqrt, paranteze in paranteze!)
    range.insertNode(node);

    const target = focusSelector ? node.querySelector(focusSelector) : null;
    if (target) {
      if (selectedFragment && selectedFragment.childNodes.length > 0) {
        target.innerHTML = "";
        target.appendChild(selectedFragment);
      } else if (selectedText) {
        target.textContent = selectedText;
      }

      if (hadSelection) {
        // Daca am realizat wrap pe un termen/formula existenta, plasam cursorul imediat DUPA widget
        // pentru a putea continua scrierea ecuatiei fara a suprascrie termenul
        const newRange = document.createRange();
        newRange.setStartAfter(node);
        newRange.collapse(true);
        sel.removeAllRanges();
        sel.addRange(newRange);
      } else {
        target.focus();
        const newRange = document.createRange();
        newRange.selectNodeContents(target);
        sel.removeAllRanges();
        sel.addRange(newRange);
      }
    } else {
      const newRange = document.createRange();
      newRange.setStartAfter(node);
      newRange.collapse(true);
      sel.removeAllRanges();
      sel.addRange(newRange);
    }

    saveEditorSelection();
    syncVisualEditorToTextarea();
    setTimeout(() => updateParenthesesScaling(elements.visualEditor), 0);
  }

  function updateParenthesesScaling(root = elements.visualEditor) {
    if (!root) return;
    const groups = root.querySelectorAll(".vmath-paren-group, .vmath-brace-group");
    groups.forEach(group => {
      const height = group.getBoundingClientRect().height;
      if (height > 0) {
        // Latimea parantezei/acoladei creste proportional cu inaltimea pentru a pastra curbura rotunjita si eleganta
        const w = Math.min(28, Math.max(11, Math.round(8 + height * 0.11)));
        const svgs = group.querySelectorAll(".vmath-paren-svg, .vmath-brace-svg");
        svgs.forEach(s => {
          s.style.width = w + "px";
        });
        const body = group.querySelector(".vmath-paren-body, .vmath-brace-body");
        if (body) {
          body.style.paddingLeft = (w + 2) + "px";
          body.style.paddingRight = (w + 2) + "px";
        }
      }
    });

    const caseGroups = root.querySelectorAll(".vmath-cases-group");
    caseGroups.forEach(group => {
      const height = group.getBoundingClientRect().height;
      if (height > 0) {
        const w = Math.min(30, Math.max(13, Math.round(9 + height * 0.08)));
        const svg = group.querySelector(".vmath-cases-svg");
        if (svg) svg.style.width = w + "px";
        const stack = group.querySelector(".vmath-cases-stack");
        if (stack) stack.style.paddingLeft = (w + 4) + "px";
      }
    });
  }

  function syncVisualEditorToTextarea() {
    if (!elements.visualEditor || !elements.solutionTextarea) return;
    elements.solutionTextarea.value = elements.visualEditor.innerHTML;
    state.modalData.text = elements.visualEditor.innerHTML;
  }

  // Conversie automata inteligenta din text tastat "lim" -> functia vizuala de limita lim_{n→∞}
  function checkAutoConvertLim() {
    if (!elements.visualEditor) return false;
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || !sel.isCollapsed) return false;

    const range = sel.getRangeAt(0);
    let container = range.startContainer;
    let offset = range.startOffset;

    // Daca cursorul este pe un element container si nu pe text direct, coboram la nodul text corespunzator
    if (container.nodeType === Node.ELEMENT_NODE) {
      if (container.childNodes.length > 0 && offset > 0) {
        const candidate = container.childNodes[offset - 1];
        if (candidate && candidate.nodeType === Node.TEXT_NODE) {
          container = candidate;
          offset = candidate.textContent.length;
        } else if (candidate && candidate.lastChild && candidate.lastChild.nodeType === Node.TEXT_NODE) {
          container = candidate.lastChild;
          offset = container.textContent.length;
        }
      }
    }

    if (!container || container.nodeType !== Node.TEXT_NODE) return false;

    // Nu convertim daca suntem deja in interiorul simbolului lim sau al altui operator matematic dedicat
    const parentEl = container.parentElement;
    if (parentEl && parentEl.closest('.vmath-op-lim, .vmath-op-sym, .vmath-nthroot-deg, .vmath-fact')) {
      return false;
    }

    const textBefore = container.textContent.substring(0, offset);
    // Cautam "lim" sau "\lim" chiar inainte de cursor, precedat de inceput de rand, spatiu (inclusiv NBSP sau ZWSP) sau operator matematic
    const match = textBefore.match(/(?:^|[\s=+\-*/(\[;,\\|\u200B\uFEFF\u00A0]|&nbsp;)(lim)\s*$/i);
    if (!match) return false;

    const limWord = match[1];
    const limIndex = textBefore.lastIndexOf(limWord);
    if (limIndex === -1) return false;

    // Stergem textul "lim" si eventualele spatii tastate dupa el pana la cursor
    const rDel = document.createRange();
    rDel.setStart(container, limIndex);
    rDel.setEnd(container, offset);
    rDel.deleteContents();

    // Cream widget-ul vizual de limita (identic cu butonul [lim Limită] din toolbar)
    const wrapper = document.createElement("span");
    wrapper.className = "vmath-op-lim";
    wrapper.contentEditable = "false";
    wrapper.innerHTML = `<span class="vmath-op-sym">lim</span><span class="vmath-op-sub" contenteditable="true">n→∞</span>`;

    rDel.insertNode(wrapper);

    // Inseram un spatiu dupa widget pentru continuare usoara a scrisului
    const spacer = document.createTextNode("\u00A0");
    if (wrapper.nextSibling) {
      wrapper.parentNode.insertBefore(spacer, wrapper.nextSibling);
    } else {
      wrapper.parentNode.appendChild(spacer);
    }

    // Selectam campul n→∞ pentru editare rapida sau continuare rapida cu Space/Tab/Dreapta
    const subField = wrapper.querySelector(".vmath-op-sub");
    if (subField) {
      subField.focus();
      const rFocus = document.createRange();
      rFocus.selectNodeContents(subField);
      sel.removeAllRanges();
      sel.addRange(rFocus);
    }

    updateParenthesesScaling(elements.visualEditor);
    syncVisualEditorToTextarea();
    saveEditorSelection();
    return true;
  }

  if (elements.visualEditor) {
    elements.visualEditor.addEventListener("input", () => {
      checkAutoConvertLim();

      // Daca suntem in sub-indicele limitei si s-a tastat -> convertim in sageata →
      const sel = window.getSelection();
      if (sel && sel.anchorNode) {
        const sub = (sel.anchorNode.nodeType === Node.ELEMENT_NODE ? sel.anchorNode : sel.anchorNode.parentElement)?.closest('.vmath-op-sub');
        if (sub && sub.textContent.includes("->")) {
          const curOff = sel.anchorOffset;
          sub.textContent = sub.textContent.replace(/->/g, "→");
          const r = document.createRange();
          r.setStart(sub.firstChild || sub, Math.min(curOff, (sub.textContent || "").length));
          r.collapse(true);
          sel.removeAllRanges();
          sel.addRange(r);
        }
      }

      updateParenthesesScaling(elements.visualEditor);
      syncVisualEditorToTextarea();
    });
    if (window.ResizeObserver) {
      const parenObserver = new ResizeObserver(() => {
        updateParenthesesScaling(elements.visualEditor);
      });
      parenObserver.observe(elements.visualEditor);
    }
  }

  // Prevenim blur-ul pe toate butoanele toolbar-ului la mousedown pentru a pastra selectia intacta in formula
  document.querySelectorAll(".vmath-tpl-btn, .vmath-sym-btn").forEach(btn => {
    btn.addEventListener("mousedown", (e) => {
      e.preventDefault();
      saveEditorSelection();
    });
  });

  // Inserare sau aplicare functie Factorial n! (atat la click cat si la wrap pe selectie / termen)
  function insertFactorialAtCaret() {
    if (!elements.visualEditor) return;
    let sel = window.getSelection();
    let range = null;

    if (sel && sel.rangeCount > 0 && elements.visualEditor.contains(sel.anchorNode)) {
      range = sel.getRangeAt(0);
    } else if (lastSavedRange && elements.visualEditor.contains(lastSavedRange.commonAncestorContainer)) {
      range = lastSavedRange.cloneRange();
      sel.removeAllRanges();
      sel.addRange(range);
    }

    if (!range) {
      elements.visualEditor.focus();
      range = document.createRange();
      range.selectNodeContents(elements.visualEditor);
      range.collapse(false);
      sel.removeAllRanges();
      sel.addRange(range);
    }

    // 1. Daca exista text sau fragment selectat
    if (!range.collapsed) {
      const selectedText = range.toString().trim();
      const needsParens = /[\s+\-*/=]/.test(selectedText) && !(selectedText.startsWith("(") && selectedText.endsWith(")"));
      if (needsParens) {
        const parenBtn = document.querySelector('.vmath-tpl-btn[data-tpl="parens"]');
        if (parenBtn) {
          parenBtn.click();
          const bang = document.createTextNode("!");
          insertNodeAtCaret(bang, null);
        }
      } else {
        const bang = document.createTextNode("!");
        range.collapse(false);
        range.insertNode(bang);
        const r = document.createRange();
        r.setStartAfter(bang);
        r.collapse(true);
        sel.removeAllRanges();
        sel.addRange(r);
      }
      syncVisualEditorToTextarea();
      return;
    }

    // 2. Daca NU exista selectie: cautam termenul anterior pentru a-i atasa factorial
    const autoTarget = findPrecedingTermToWrap(range);
    if (autoTarget) {
      if (autoTarget.type === "element") {
        const bang = document.createTextNode("!");
        const r = document.createRange();
        r.setStartAfter(autoTarget.node);
        r.collapse(true);
        r.insertNode(bang);
        r.setStartAfter(bang);
        r.collapse(true);
        sel.removeAllRanges();
        sel.addRange(r);
        syncVisualEditorToTextarea();
        return;
      } else if (autoTarget.type === "text") {
        const term = autoTarget.term;
        const needsParens = /[\s+\-*/=]/.test(term) && !(term.startsWith("(") && term.endsWith(")"));
        if (needsParens) {
          const parenBtn = document.querySelector('.vmath-tpl-btn[data-tpl="parens"]');
          if (parenBtn) {
            parenBtn.click();
            const bang = document.createTextNode("!");
            insertNodeAtCaret(bang, null);
            syncVisualEditorToTextarea();
            return;
          }
        } else {
          const bang = document.createTextNode("!");
          range.insertNode(bang);
          const r = document.createRange();
          r.setStartAfter(bang);
          r.collapse(true);
          sel.removeAllRanges();
          sel.addRange(r);
          syncVisualEditorToTextarea();
          return;
        }
      }
    }

    // 3. Loc gol: inseram n! cu n selectat pentru editare rapida
    const factSpan = document.createElement("span");
    factSpan.className = "vmath-fact";
    factSpan.innerHTML = `<span class="vmath-fact-base" contenteditable="true">n</span><span class="vmath-fact-mark">!</span>`;
    insertNodeAtCaret(factSpan, ".vmath-fact-base");
  }

  // Butoane sabloane vizuale (suporta imbricare completa, paranteze scalabile si limite aliniate!)
  document.querySelectorAll(".vmath-tpl-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const tpl = btn.dataset.tpl;
      const wrapper = document.createElement("span");

      if (tpl === "sqrt") {
        wrapper.className = "vmath-sqrt";
        wrapper.contentEditable = "false";
        wrapper.innerHTML = `<span class="vmath-sqrt-sign">√</span><span class="vmath-sqrt-body" contenteditable="true">x</span>`;
        insertNodeAtCaret(wrapper, ".vmath-sqrt-body");
      } else if (tpl === "nthroot") {
        wrapper.className = "vmath-nthroot";
        wrapper.contentEditable = "false";
        wrapper.innerHTML = `<span class="vmath-nthroot-deg" contenteditable="true">3</span><span class="vmath-sqrt-sign">√</span><span class="vmath-sqrt-body" contenteditable="true">x</span>`;
        insertNodeAtCaret(wrapper, ".vmath-sqrt-body");
      } else if (tpl === "frac") {
        wrapper.className = "vmath-frac";
        wrapper.contentEditable = "false";
        wrapper.innerHTML = `<span class="vmath-num" contenteditable="true">a</span><span class="vmath-den" contenteditable="true">b</span>`;
        insertNodeAtCaret(wrapper, ".vmath-num");
      } else if (tpl === "parens") {
        wrapper.className = "vmath-paren-group";
        wrapper.contentEditable = "false";
        wrapper.innerHTML = `
          <svg class="vmath-paren-svg vmath-paren-l" viewBox="0 0 20 100" preserveAspectRatio="none">
            <path d="M 18,2 C 10,2 2,12 2,28 L 2,72 C 2,88 10,98 18,98" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
          </svg>
          <span class="vmath-paren-body" contenteditable="true"></span>
          <svg class="vmath-paren-svg vmath-paren-r" viewBox="0 0 20 100" preserveAspectRatio="none">
            <path d="M 2,2 C 10,2 18,12 18,28 L 18,72 C 18,88 10,98 2,98" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
          </svg>
        `;
        insertNodeAtCaret(wrapper, ".vmath-paren-body");
      } else if (tpl === "brackets") {
        wrapper.className = "vmath-bracket-group";
        wrapper.contentEditable = "false";
        wrapper.innerHTML = `
          <svg class="vmath-bracket-svg vmath-bracket-l" viewBox="0 0 10 100" preserveAspectRatio="none">
            <path d="M 8,2 L 2,2 L 2,98 L 8,98" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" vector-effect="non-scaling-stroke"/>
          </svg>
          <span class="vmath-bracket-body" contenteditable="true"></span>
          <svg class="vmath-bracket-svg vmath-bracket-r" viewBox="0 0 10 100" preserveAspectRatio="none">
            <path d="M 2,2 L 8,2 L 8,98 L 2,98" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" vector-effect="non-scaling-stroke"/>
          </svg>
        `;
        insertNodeAtCaret(wrapper, ".vmath-bracket-body");
      } else if (tpl === "braces") {
        wrapper.className = "vmath-brace-group";
        wrapper.contentEditable = "false";
        wrapper.innerHTML = `
          <svg class="vmath-brace-svg vmath-brace-l" viewBox="0 0 20 100" preserveAspectRatio="none">
            <path d="M 18,2 C 10,2 8,8 8,16 L 8,42 C 8,47 2,49 2,50 C 2,51 8,53 8,58 L 8,84 C 8,92 10,98 18,98" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
          </svg>
          <span class="vmath-brace-body" contenteditable="true"></span>
          <svg class="vmath-brace-svg vmath-brace-r" viewBox="0 0 20 100" preserveAspectRatio="none">
            <path d="M 2,2 C 10,2 12,8 12,16 L 12,42 C 12,47 18,49 18,50 C 18,51 12,53 12,58 L 12,84 C 12,92 10,98 2,98" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
          </svg>
        `;
        insertNodeAtCaret(wrapper, ".vmath-brace-body");
      } else if (tpl === "cases") {
        let selText = "";
        const sel = window.getSelection();
        if (sel && sel.rangeCount > 0 && !sel.getRangeAt(0).collapsed) {
          selText = sel.getRangeAt(0).toString().trim();
        }
        let rows = ["", ""];
        if (selText) {
          const lines = selText.split(/\r?\n|;/).map(l => l.trim()).filter(l => l.length > 0);
          if (lines.length > 0) rows = lines.length === 1 ? [lines[0], ""] : lines;
        }
        const widget = createCasesWidget(rows);
        insertNodeAtCaret(widget, ".vmath-cases-row");
      } else if (tpl === "abs") {
        wrapper.className = "vmath-abs-group";
        wrapper.contentEditable = "false";
        wrapper.innerHTML = `
          <span class="vmath-abs-bar vmath-abs-l"></span>
          <span class="vmath-abs-body" contenteditable="true"></span>
          <span class="vmath-abs-bar vmath-abs-r"></span>
        `;
        insertNodeAtCaret(wrapper, ".vmath-abs-body");
      } else if (tpl === "fact") {
        insertFactorialAtCaret();
      } else if (tpl === "pd") {
        wrapper.className = "vmath-frac";
        wrapper.contentEditable = "false";
        wrapper.innerHTML = `<span class="vmath-num" contenteditable="true">∂f</span><span class="vmath-den" contenteditable="true">∂x</span>`;
        insertNodeAtCaret(wrapper, ".vmath-num");
      } else if (tpl === "sup") {
        const sup = document.createElement("sup");
        sup.className = "vmath-sup px-0.5";
        sup.contentEditable = "true";
        sup.textContent = "2";
        insertNodeAtCaret(sup, null);
        const after = document.createTextNode("\u200B");
        if (sup.nextSibling) {
          sup.parentNode.insertBefore(after, sup.nextSibling);
        } else {
          sup.parentNode.appendChild(after);
        }
        const sel = window.getSelection();
        const r = document.createRange();
        r.selectNodeContents(sup);
        sel.removeAllRanges();
        sel.addRange(r);
        saveEditorSelection();
      } else if (tpl === "sub") {
        const sub = document.createElement("sub");
        sub.className = "vmath-sub px-0.5";
        sub.contentEditable = "true";
        sub.textContent = "n";
        insertNodeAtCaret(sub, null);
        const after = document.createTextNode("\u200B");
        if (sub.nextSibling) {
          sub.parentNode.insertBefore(after, sub.nextSibling);
        } else {
          sub.parentNode.appendChild(after);
        }
        const sel = window.getSelection();
        const r = document.createRange();
        r.selectNodeContents(sub);
        sel.removeAllRanges();
        sel.addRange(r);
        saveEditorSelection();
      } else if (tpl === "sum") {
        wrapper.className = "vmath-op-group";
        wrapper.contentEditable = "false";
        wrapper.innerHTML = `<span class="vmath-op-stack"><span class="vmath-op-sup" contenteditable="true">∞</span><span class="vmath-op-sym">∑</span><span class="vmath-op-sub" contenteditable="true">n=1</span></span>`;
        insertNodeAtCaret(wrapper, ".vmath-op-sub");
      } else if (tpl === "int") {
        wrapper.className = "vmath-op-group";
        wrapper.contentEditable = "false";
        wrapper.innerHTML = `<span class="vmath-op-stack"><span class="vmath-op-sup" contenteditable="true">b</span><span class="vmath-op-sym">∫</span><span class="vmath-op-sub" contenteditable="true">a</span></span>`;
        insertNodeAtCaret(wrapper, ".vmath-op-sub");
      } else if (tpl === "lim") {
        // Formula lim pozitionata exact la nivelul liniei de baza a textului
        wrapper.className = "vmath-op-lim";
        wrapper.contentEditable = "false";
        wrapper.innerHTML = `<span class="vmath-op-sym">lim</span><span class="vmath-op-sub" contenteditable="true">n→∞</span>`;
        insertNodeAtCaret(wrapper, ".vmath-op-sub");
      }
    });
  });

  // Butoane de simboluri matematice directe
  document.querySelectorAll(".vmath-sym-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const sym = btn.dataset.sym;
      if (!sym) return;
      const textNode = document.createTextNode(sym);
      insertNodeAtCaret(textNode, null);
    });
  });

  // Handler inteligent Backspace pentru formule vizuale
  function handleEditorBackspace(e) {
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount) return;
    const range = sel.getRangeAt(0);

    if (!range.collapsed) {
      setTimeout(syncVisualEditorToTextarea, 0);
      return;
    }

    const container = range.startContainer;
    const offset = range.startOffset;

    // 1. Verificam daca suntem in interiorul unui camp editabil din formula
    const editableField = container.nodeType === Node.ELEMENT_NODE
      ? container.closest('.vmath-num, .vmath-den, .vmath-sqrt-body, .vmath-nthroot-deg, .vmath-op-sup, .vmath-op-sub, .vmath-sup, .vmath-sub, .vmath-paren-body, .vmath-bracket-body, .vmath-brace-body, .vmath-abs-body, .vmath-cases-row')
      : container.parentElement?.closest('.vmath-num, .vmath-den, .vmath-sqrt-body, .vmath-nthroot-deg, .vmath-op-sup, .vmath-op-sub, .vmath-sup, .vmath-sub, .vmath-paren-body, .vmath-bracket-body, .vmath-brace-body, .vmath-abs-body, .vmath-cases-row');

    if (editableField) {
      // Verificam daca exista o formula imbricata imediat inaintea cursorului (ex: radical in radical, fractie in paranteza)
      const prevInner = getPrecedingNode(container, offset);
      if (prevInner && isVisualMathElement(prevInner)) {
        e.preventDefault();
        if (isParenGroupElement(prevInner)) {
          unwrapParenGroup(prevInner, true);
        } else {
          removeFormulaWidget(prevInner);
        }
        return;
      }

      // Verificam daca randul din sistem de ecuatii este gol
      if (editableField.classList.contains("vmath-cases-row")) {
        const rowText = editableField.textContent.replace(/[\u200B\uFEFF]/g, "").trim();
        const hasRowChildren = editableField.querySelector(".vmath-sqrt, .vmath-frac, .vmath-op-group, .vmath-paren-group, .vmath-bracket-group, .vmath-brace-group");
        if (rowText === "" && !hasRowChildren) {
          e.preventDefault();
          const stack = editableField.parentElement;
          const allRows = stack ? stack.querySelectorAll(".vmath-cases-row") : [];
          if (allRows.length > 1) {
            const prevRow = editableField.previousElementSibling || editableField.nextElementSibling;
            editableField.remove();
            if (prevRow) {
              prevRow.focus();
              const r = document.createRange();
              r.selectNodeContents(prevRow);
              r.collapse(false);
              sel.removeAllRanges();
              sel.addRange(r);
            }
            updateParenthesesScaling(elements.visualEditor);
            syncVisualEditorToTextarea();
            return;
          } else {
            const casesGroup = editableField.closest(".vmath-cases-group");
            if (casesGroup) {
              removeFormulaWidget(casesGroup);
              return;
            }
          }
        }
      }

      // Verificam daca campul este complet gol
      const fieldText = editableField.textContent.replace(/[\u200B\uFEFF]/g, "").trim();
      const hasChildren = editableField.querySelector(".vmath-sqrt, .vmath-nthroot, .vmath-frac, .vmath-op-group, .vmath-op-lim, .vmath-paren-group, .vmath-bracket-group, .vmath-brace-group, .vmath-abs-group, .vmath-sup, .vmath-sub");

      if (fieldText === "" && !hasChildren) {
        e.preventDefault();
        if (editableField.classList.contains("vmath-den")) {
          const frac = editableField.closest(".vmath-frac");
          const num = frac?.querySelector(".vmath-num");
          if (num && num.textContent.replace(/[\u200B\uFEFF]/g, "").trim() !== "") {
            const r = document.createRange();
            r.selectNodeContents(num);
            r.collapse(false);
            sel.removeAllRanges();
            sel.addRange(r);
            num.focus();
            return;
          }
        }

        const outerFormula = editableField.closest(".vmath-sqrt, .vmath-nthroot, .vmath-frac, .vmath-op-group, .vmath-op-lim, .vmath-paren-group, .vmath-bracket-group, .vmath-brace-group, .vmath-abs-group, .vmath-sup, .vmath-sub") || editableField;
        removeFormulaWidget(outerFormula);
        return;
      }

      // Verificam daca suntem la inceputul campului (offset 0 vizual)
      let atStart = false;
      if (container.nodeType === Node.TEXT_NODE) {
        atStart = container.textContent.substring(0, offset).replace(/[\u200B\uFEFF]/g, "") === "" &&
                  !container.previousSibling;
      } else if (container.nodeType === Node.ELEMENT_NODE) {
        atStart = (offset === 0);
      }

      if (atStart) {
        e.preventDefault();
        if (editableField.classList.contains("vmath-den")) {
          const frac = editableField.closest(".vmath-frac");
          const num = frac?.querySelector(".vmath-num");
          if (num) {
            const r = document.createRange();
            r.selectNodeContents(num);
            r.collapse(false);
            sel.removeAllRanges();
            sel.addRange(r);
            num.focus();
            return;
          }
        }

        // Iesim inaintea formulei
        const outerFormula = editableField.closest(".vmath-sqrt, .vmath-nthroot, .vmath-frac, .vmath-op-group, .vmath-op-lim, .vmath-paren-group, .vmath-bracket-group, .vmath-brace-group, .vmath-abs-group, .vmath-sup, .vmath-sub") || editableField;
        const r = document.createRange();
        r.setStartBefore(outerFormula);
        r.collapse(true);
        sel.removeAllRanges();
        sel.addRange(r);
        return;
      }

      return;
    }

    // 2. Suntem in editorul principal: daca e o formula imediat inaintea cursorului
    const prevNode = getPrecedingNode(container, offset);
    if (prevNode && isVisualMathElement(prevNode)) {
      e.preventDefault();
      if (prevNode.classList.contains("vmath-sub") || prevNode.classList.contains("vmath-sup")) {
        const textInside = prevNode.textContent.replace(/[\u200B\uFEFF]/g, "");
        if (textInside.length > 0) {
          prevNode.focus();
          const r = document.createRange();
          r.selectNodeContents(prevNode);
          r.collapse(false);
          sel.removeAllRanges();
          sel.addRange(r);
          return;
        }
      }
      if (prevNode.classList.contains("vmath-cases-group")) {
        const lastRow = prevNode.querySelector(".vmath-cases-row:last-child");
        if (lastRow) {
          lastRow.focus();
          const r = document.createRange();
          r.selectNodeContents(lastRow);
          r.collapse(false);
          sel.removeAllRanges();
          sel.addRange(r);
          return;
        }
      }
      if (isParenGroupElement(prevNode)) {
        unwrapParenGroup(prevNode, true);
      } else {
        removeFormulaWidget(prevNode);
      }
      return;
    }
  }

  // Handler Delete (forward delete)
  function handleEditorDelete(e) {
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount) return;
    const range = sel.getRangeAt(0);
    if (!range.collapsed) {
      setTimeout(syncVisualEditorToTextarea, 0);
      return;
    }

    const container = range.startContainer;
    const offset = range.startOffset;

    const nextNode = getFollowingNode(container, offset);
    if (nextNode && isVisualMathElement(nextNode)) {
      e.preventDefault();
      if (isParenGroupElement(nextNode)) {
        unwrapParenGroup(nextNode, false);
      } else {
        removeFormulaWidget(nextNode);
      }
      return;
    }
  }

  // Creare wrapper paranteze scalabile (rotunde, drepte, modul)
  function createParenWrapper(type = "round") {
    const wrapper = document.createElement("span");
    wrapper.contentEditable = "false";
    if (type === "round") {
      wrapper.className = "vmath-paren-group";
      wrapper.innerHTML = `
        <svg class="vmath-paren-svg vmath-paren-l" viewBox="0 0 20 100" preserveAspectRatio="none">
          <path d="M 18,2 C 10,2 2,12 2,28 L 2,72 C 2,88 10,98 18,98" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
        </svg>
        <span class="vmath-paren-body" contenteditable="true"></span>
        <svg class="vmath-paren-svg vmath-paren-r" viewBox="0 0 20 100" preserveAspectRatio="none">
          <path d="M 2,2 C 10,2 18,12 18,28 L 18,72 C 18,88 10,98 2,98" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
        </svg>
      `;
    } else if (type === "square") {
      wrapper.className = "vmath-bracket-group";
      wrapper.innerHTML = `
        <svg class="vmath-bracket-svg vmath-bracket-l" viewBox="0 0 10 100" preserveAspectRatio="none">
          <path d="M 8,2 L 2,2 L 2,98 L 8,98" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" vector-effect="non-scaling-stroke"/>
        </svg>
        <span class="vmath-bracket-body" contenteditable="true"></span>
        <svg class="vmath-bracket-svg vmath-bracket-r" viewBox="0 0 10 100" preserveAspectRatio="none">
          <path d="M 2,2 L 8,2 L 8,98 L 2,98" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" vector-effect="non-scaling-stroke"/>
        </svg>
      `;
    } else if (type === "brace" || type === "curly") {
      wrapper.className = "vmath-brace-group";
      wrapper.innerHTML = `
        <svg class="vmath-brace-svg vmath-brace-l" viewBox="0 0 20 100" preserveAspectRatio="none">
          <path d="M 18,2 C 10,2 8,8 8,16 L 8,42 C 8,47 2,49 2,50 C 2,51 8,53 8,58 L 8,84 C 8,92 10,98 18,98" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
        </svg>
        <span class="vmath-brace-body" contenteditable="true"></span>
        <svg class="vmath-brace-svg vmath-brace-r" viewBox="0 0 20 100" preserveAspectRatio="none">
          <path d="M 2,2 C 10,2 12,8 12,16 L 12,42 C 12,47 18,49 18,50 C 18,51 12,53 12,58 L 12,84 C 12,92 10,98 2,98" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
        </svg>
      `;
    } else if (type === "abs") {
      wrapper.className = "vmath-abs-group";
      wrapper.innerHTML = `
        <span class="vmath-abs-bar vmath-abs-l"></span>
        <span class="vmath-abs-body" contenteditable="true"></span>
        <span class="vmath-abs-bar vmath-abs-r"></span>
      `;
    }
    return wrapper;
  }

  function getParenBodySelector(type) {
    if (type === "square") return ".vmath-bracket-body";
    if (type === "brace" || type === "curly") return ".vmath-brace-body";
    if (type === "abs") return ".vmath-abs-body";
    return ".vmath-paren-body";
  }

  // Incadrare selectie activa in paranteze scalabile
  function wrapRangeInParens(range, type = "round") {
    const sel = window.getSelection();
    if (!sel) return;
    const fragment = range.extractContents();
    const wrapper = createParenWrapper(type);
    const bodySelector = getParenBodySelector(type);
    const body = wrapper.querySelector(bodySelector);
    if (body) {
      body.appendChild(fragment);
    }
    range.insertNode(wrapper);

    const newRange = document.createRange();
    newRange.setStartAfter(wrapper);
    newRange.collapse(true);
    sel.removeAllRanges();
    sel.addRange(newRange);

    updateParenthesesScaling(elements.visualEditor);
    syncVisualEditorToTextarea();
    saveEditorSelection();
  }

  // Cauta cel mai apropiat caracter de deschidere '(' sau '[' sau '{' sau '|' neimperecheat anterior cursorului
  function findPrecedingUnmatchedParen(range, openChar, closeChar) {
    const container = range.startContainer;
    const offset = range.startOffset;
    const root = (container.nodeType === Node.ELEMENT_NODE ? container : container.parentElement)
      ?.closest('.vmath-editor, .vmath-num, .vmath-den, .vmath-sqrt-body, .vmath-nthroot-deg, .vmath-op-sup, .vmath-op-sub, .vmath-paren-body, .vmath-bracket-body, .vmath-brace-body, .vmath-abs-body');
    if (!root) return null;

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    const textNodes = [];
    let curr = walker.nextNode();
    while (curr) {
      const cmp = range.comparePoint(curr, 0);
      if (cmp <= 0) {
        textNodes.push(curr);
      }
      curr = walker.nextNode();
    }

    if (textNodes.length === 0) return null;

    const groupOfCurrent = (container.nodeType === Node.ELEMENT_NODE ? container : container.parentElement)
      ?.closest('.vmath-paren-group, .vmath-bracket-group, .vmath-brace-group, .vmath-abs-group');

    let depth = 0;
    for (let i = textNodes.length - 1; i >= 0; i--) {
      const tNode = textNodes[i];
      const maxIdx = (tNode === container) ? offset : tNode.textContent.length;
      const text = tNode.textContent;

      const groupOfTNode = tNode.parentElement?.closest('.vmath-paren-group, .vmath-bracket-group, .vmath-brace-group, .vmath-abs-group');
      if (groupOfTNode && groupOfTNode !== groupOfCurrent) {
        continue;
      }

      for (let j = maxIdx - 1; j >= 0; j--) {
        const ch = text[j];
        if (openChar === closeChar) {
          if (ch === openChar) {
            return { textNode: tNode, offset: j };
          }
        } else {
          if (ch === closeChar) {
            depth++;
          } else if (ch === openChar) {
            if (depth > 0) {
              depth--;
            } else {
              return { textNode: tNode, offset: j };
            }
          }
        }
      }
    }
    return null;
  }

  // Incadreaza tot continutul dintre caracterul de deschidere gasit si cursorul curent
  function wrapBetweenPositions(openPos, endRange, type = "round") {
    const sel = window.getSelection();
    if (!sel) return;

    // 1. Definim range-ul pentru continutul dintre '(' si cursor
    const contentRange = document.createRange();
    contentRange.setStart(openPos.textNode, openPos.offset + 1);
    contentRange.setEnd(endRange.startContainer, endRange.startOffset);

    // 2. Extragem continutul
    const fragment = contentRange.extractContents();

    // 3. Stergem caracterul de deschidere '(' din textNode
    const parenCharRange = document.createRange();
    parenCharRange.setStart(openPos.textNode, openPos.offset);
    parenCharRange.setEnd(openPos.textNode, openPos.offset + 1);
    parenCharRange.deleteContents();

    // 4. Cream wrapper-ul
    const wrapper = createParenWrapper(type);
    const bodySelector = getParenBodySelector(type);
    const body = wrapper.querySelector(bodySelector);
    if (body) {
      if (fragment && fragment.childNodes.length > 0) {
        body.innerHTML = "";
        body.appendChild(fragment);
      }
    }

    // 5. Inseram wrapper-ul la pozitia unde a fost '('
    parenCharRange.insertNode(wrapper);

    // 6. Plasam cursorul dupa wrapper sau in interior daca era gol
    const newRange = document.createRange();
    if (!body || body.childNodes.length === 0 || body.textContent.trim() === "") {
      if (body) {
        body.focus();
        newRange.selectNodeContents(body);
      } else {
        newRange.setStartAfter(wrapper);
        newRange.collapse(true);
      }
    } else {
      newRange.setStartAfter(wrapper);
      newRange.collapse(true);
    }

    sel.removeAllRanges();
    sel.addRange(newRange);

    updateParenthesesScaling(elements.visualEditor);
    syncVisualEditorToTextarea();
    saveEditorSelection();
  }

  // Helper pentru iesirea eleganta din orice widget matematic (indici, exponenti, paranteze, fractii)
  // si plasarea cursorului la linia normala de baza (baseline)
  function exitMathWidgetToRight(widget, initialChar = "\u200B") {
    if (!widget || !widget.parentNode) return null;
    let after = widget.nextSibling;
    let justCreated = false;

    if (!after) {
      after = document.createTextNode(initialChar);
      widget.parentNode.appendChild(after);
      justCreated = true;
    } else if (after.nodeType !== Node.TEXT_NODE) {
      after = document.createTextNode(initialChar);
      widget.parentNode.insertBefore(after, widget.nextSibling);
      justCreated = true;
    } else if (after.textContent.length === 0) {
      after.textContent = initialChar;
      justCreated = true;
    } else if (initialChar !== "\u200B") {
      after.textContent = after.textContent.replace(/[\u200B\uFEFF]/g, "") + initialChar;
      justCreated = true;
    }

    const sel = window.getSelection();
    if (sel) {
      const r = document.createRange();
      const cleanLen = after.textContent.replace(/[\u200B\uFEFF]/g, "").length;
      const pos = (justCreated || cleanLen === 0) ? after.textContent.length : 0;
      r.setStart(after, pos);
      r.collapse(true);
      sel.removeAllRanges();
      sel.addRange(r);
    }
    saveEditorSelection();
    syncVisualEditorToTextarea();
    if (elements.visualEditor) elements.visualEditor.focus();
    return after;
  }

  // Interceptor de clic pentru plasarea corecta a cursorului la dreapta indicilor, exponentilor si formulelor
  function handleEditorClick(e) {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);
    const container = range.startContainer;

    // 1. Daca selectia a aterizat intr-un indice (sub) sau exponent (sup)
    const subSup = (container.nodeType === Node.ELEMENT_NODE ? container : container.parentElement)?.closest('.vmath-sub, .vmath-sup');
    if (subSup) {
      const rect = subSup.getBoundingClientRect();
      if (e.clientX >= rect.right - 4) {
        exitMathWidgetToRight(subSup);
        return;
      }
    }

    // 2. Daca selectia a aterizat intr-o formula matematica (fractie, radical, etc.)
    const formulaWidget = (container.nodeType === Node.ELEMENT_NODE ? container : container.parentElement)?.closest('.vmath-frac, .vmath-sqrt, .vmath-nthroot, .vmath-op-group, .vmath-op-lim, .vmath-paren-group, .vmath-bracket-group, .vmath-brace-group, .vmath-cases-group, .vmath-abs-group');
    if (formulaWidget) {
      const rect = formulaWidget.getBoundingClientRect();
      if (e.clientX >= rect.right - 4) {
        exitMathWidgetToRight(formulaWidget);
        return;
      }
    }

    // 3. Daca utilizatorul a dat clic direct pe spatiul gol din editor
    if (e.target === elements.visualEditor) {
      const last = elements.visualEditor.lastChild;
      if (last && last.nodeType === Node.ELEMENT_NODE && isVisualMathElement(last)) {
        const rect = last.getBoundingClientRect();
        if (e.clientX >= rect.right - 4) {
          exitMathWidgetToRight(last);
          return;
        }
      }
    }
  }

  // Navigare inteligenta cu Tab si Enter intre campuri matematice si incadrare la tastarea ')'
  function handleEditorKeyDown(e) {
    if (e.key === "Backspace") {
      handleEditorBackspace(e);
      return;
    }
    if (e.key === "Delete") {
      handleEditorDelete(e);
      return;
    }

    // Sageti Stanga / Dreapta pentru iesire intuitiva din indici (sub), exponenti (sup) si formule
    if (e.key === "ArrowRight") {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0 && sel.getRangeAt(0).collapsed) {
        const range = sel.getRangeAt(0);
        const container = range.startContainer;
        const offset = range.startOffset;

        // 1. Daca suntem intr-un indice (sub) sau exponent (sup)
        const subSup = (container.nodeType === Node.ELEMENT_NODE ? container : container.parentElement)?.closest('.vmath-sub, .vmath-sup');
        if (subSup) {
          let atEnd = false;
          if (container.nodeType === Node.TEXT_NODE) {
            atEnd = (offset >= container.textContent.length);
          } else if (container.nodeType === Node.ELEMENT_NODE) {
            atEnd = (offset >= container.childNodes.length);
          }
          if (atEnd) {
            e.preventDefault();
            exitMathWidgetToRight(subSup);
            return;
          }
        }

        // 2. Daca suntem la finalul unui camp matematic editabil
        const editableField = (container.nodeType === Node.ELEMENT_NODE ? container : container.parentElement)?.closest('.vmath-den, .vmath-sqrt-body, .vmath-nthroot-deg, .vmath-paren-body, .vmath-bracket-body, .vmath-brace-body, .vmath-abs-body, .vmath-op-sub');
        if (editableField) {
          let atEnd = false;
          if (container.nodeType === Node.TEXT_NODE) {
            atEnd = (offset >= container.textContent.length);
          } else if (container.nodeType === Node.ELEMENT_NODE) {
            atEnd = (offset >= container.childNodes.length);
          }
          if (atEnd) {
            const outer = editableField.closest('.vmath-frac, .vmath-sqrt, .vmath-nthroot, .vmath-paren-group, .vmath-bracket-group, .vmath-brace-group, .vmath-abs-group, .vmath-op-group');
            if (outer) {
              e.preventDefault();
              exitMathWidgetToRight(outer);
              return;
            }
          }
        }
      }
    }

    if (e.key === "ArrowLeft") {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0 && sel.getRangeAt(0).collapsed) {
        const range = sel.getRangeAt(0);
        const container = range.startContainer;
        const offset = range.startOffset;

        const subSup = (container.nodeType === Node.ELEMENT_NODE ? container : container.parentElement)?.closest('.vmath-sub, .vmath-sup');
        if (subSup) {
          let atStart = false;
          if (container.nodeType === Node.TEXT_NODE) {
            atStart = (offset === 0);
          } else if (container.nodeType === Node.ELEMENT_NODE) {
            atStart = (offset === 0);
          }
          if (atStart) {
            e.preventDefault();
            const r = document.createRange();
            r.setStartBefore(subSup);
            r.collapse(true);
            sel.removeAllRanges();
            sel.addRange(r);
            saveEditorSelection();
            return;
          }
        }
      }
    }

    // Tasta Space la finalul unui indice, exponent sau limita -> iese la linia normala si adauga spatiu
    if (e.key === " ") {
      // Daca tocmai s-a tastat "lim", facem conversia chiar acum
      if (checkAutoConvertLim()) {
        const selAfter = window.getSelection();
        const curLim = selAfter?.anchorNode?.parentElement?.closest('.vmath-op-lim');
        if (curLim) {
          e.preventDefault();
          exitMathWidgetToRight(curLim, " ");
          return;
        }
      }

      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0) {
        const range = sel.getRangeAt(0);
        const container = range.startContainer;
        const offset = range.startOffset;

        // 1. Daca utilizatorul este in sub-indicele limitei (vmath-op-lim .vmath-op-sub) si apasa Space -> iesim elegant la dreapta
        const limSub = (container.nodeType === Node.ELEMENT_NODE ? container : container.parentElement)?.closest('.vmath-op-lim .vmath-op-sub');
        if (limSub) {
          const limWidget = limSub.closest('.vmath-op-lim');
          if (limWidget) {
            e.preventDefault();
            exitMathWidgetToRight(limWidget, " ");
            return;
          }
        }

        // 2. Daca este la finalul unui indice sau exponent
        if (range.collapsed) {
          const subSup = (container.nodeType === Node.ELEMENT_NODE ? container : container.parentElement)?.closest('.vmath-sub, .vmath-sup');
          if (subSup) {
            let atEnd = false;
            if (container.nodeType === Node.TEXT_NODE) {
              atEnd = (offset >= container.textContent.length);
            } else if (container.nodeType === Node.ELEMENT_NODE) {
              atEnd = (offset >= container.childNodes.length);
            }
            if (atEnd) {
              e.preventDefault();
              exitMathWidgetToRight(subSup, " ");
              return;
            }
          }
        }
      }
    }

    // Tasta Escape -> iesire rapida din orice formula sau indice la linia normala
    if (e.key === "Escape") {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0) {
        const container = sel.getRangeAt(0).startContainer;
        const widget = (container.nodeType === Node.ELEMENT_NODE ? container : container.parentElement)?.closest('.vmath-sub, .vmath-sup, .vmath-frac, .vmath-sqrt, .vmath-nthroot, .vmath-paren-group, .vmath-bracket-group, .vmath-brace-group, .vmath-cases-group, .vmath-abs-group, .vmath-op-group, .vmath-op-lim');
        if (widget) {
          e.preventDefault();
          exitMathWidgetToRight(widget);
          return;
        }
      }
    }

    // Scurtatura de tastatura '_' pentru a crea instant indice inferior
    if (e.key === "_") {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0) {
        const container = sel.getRangeAt(0).startContainer;
        const inSub = (container.nodeType === Node.ELEMENT_NODE ? container : container.parentElement)?.closest('.vmath-sub');
        if (!inSub) {
          e.preventDefault();
          const sub = document.createElement("sub");
          sub.className = "vmath-sub px-0.5";
          sub.contentEditable = "true";
          sub.textContent = "n";
          insertNodeAtCaret(sub, null);
          const after = document.createTextNode("\u200B");
          if (sub.nextSibling) {
            sub.parentNode.insertBefore(after, sub.nextSibling);
          } else {
            sub.parentNode.appendChild(after);
          }
          const r = document.createRange();
          r.selectNodeContents(sub);
          sel.removeAllRanges();
          sel.addRange(r);
          saveEditorSelection();
          return;
        }
      }
    }

    // Scurtatura de tastatura '^' pentru a crea instant exponent
    if (e.key === "^") {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0) {
        const container = sel.getRangeAt(0).startContainer;
        const inSup = (container.nodeType === Node.ELEMENT_NODE ? container : container.parentElement)?.closest('.vmath-sup');
        if (!inSup) {
          e.preventDefault();
          const sup = document.createElement("sup");
          sup.className = "vmath-sup px-0.5";
          sup.contentEditable = "true";
          sup.textContent = "2";
          insertNodeAtCaret(sup, null);
          const after = document.createTextNode("\u200B");
          if (sup.nextSibling) {
            sup.parentNode.insertBefore(after, sup.nextSibling);
          } else {
            sup.parentNode.appendChild(after);
          }
          const r = document.createRange();
          r.selectNodeContents(sup);
          sel.removeAllRanges();
          sel.addRange(r);
          saveEditorSelection();
          return;
        }
      }
    }

    // Paranteze rotunde '('
    if (e.key === "(") {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0 && !sel.getRangeAt(0).collapsed) {
        e.preventDefault();
        wrapRangeInParens(sel.getRangeAt(0), "round");
        return;
      }
      // Daca nu exista selectie, '(' se insereaza ca text normal la pozitia cursorului,
      // FARA a inghiti sau pune in paranteza textul scris inainte!
      return;
    }

    // Paranteze rotunde ')'
    if (e.key === ")") {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0) {
        const range = sel.getRangeAt(0);

        // 1. Daca suntem deja intr-o paranteza rotunda formata, sarim elegant dupa ea
        const container = range.startContainer;
        const parenBody = container.nodeType === Node.ELEMENT_NODE
          ? container.closest('.vmath-paren-body')
          : container.parentElement?.closest('.vmath-paren-body');
        if (parenBody) {
          const parenGroup = parenBody.closest('.vmath-paren-group');
          if (parenGroup) {
            e.preventDefault();
            const r = document.createRange();
            r.setStartAfter(parenGroup);
            r.collapse(true);
            sel.removeAllRanges();
            sel.addRange(r);
            return;
          }
        }

        // 2. Daca exista selectie activa, o incadram in paranteze
        if (!range.collapsed) {
          e.preventDefault();
          wrapRangeInParens(range, "round");
          return;
        }

        // 3. Cautam '(' deschis anterior neimperecheat si incadram tot ce este intre '(' si ')'
        const openPos = findPrecedingUnmatchedParen(range, "(", ")");
        if (openPos) {
          e.preventDefault();
          wrapBetweenPositions(openPos, range, "round");
          return;
        }
      }
    }

    // Paranteze drepte '['
    if (e.key === "[") {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0 && !sel.getRangeAt(0).collapsed) {
        e.preventDefault();
        wrapRangeInParens(sel.getRangeAt(0), "square");
        return;
      }
      return;
    }

    // Paranteze drepte ']'
    if (e.key === "]") {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0) {
        const range = sel.getRangeAt(0);
        const container = range.startContainer;
        const bracketBody = container.nodeType === Node.ELEMENT_NODE
          ? container.closest('.vmath-bracket-body')
          : container.parentElement?.closest('.vmath-bracket-body');
        if (bracketBody) {
          const bracketGroup = bracketBody.closest('.vmath-bracket-group');
          if (bracketGroup) {
            e.preventDefault();
            const r = document.createRange();
            r.setStartAfter(bracketGroup);
            r.collapse(true);
            sel.removeAllRanges();
            sel.addRange(r);
            return;
          }
        }

        if (!range.collapsed) {
          e.preventDefault();
          wrapRangeInParens(range, "square");
          return;
        }

        const openPos = findPrecedingUnmatchedParen(range, "[", "]");
        if (openPos) {
          e.preventDefault();
          wrapBetweenPositions(openPos, range, "square");
          return;
        }
      }
    }

    // Acolade '{'
    if (e.key === "{") {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0 && !sel.getRangeAt(0).collapsed) {
        e.preventDefault();
        wrapRangeInParens(sel.getRangeAt(0), "brace");
        return;
      }
      return;
    }

    // Acolade '}'
    if (e.key === "}") {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0) {
        const range = sel.getRangeAt(0);
        const container = range.startContainer;
        const braceBody = container.nodeType === Node.ELEMENT_NODE
          ? container.closest('.vmath-brace-body')
          : container.parentElement?.closest('.vmath-brace-body');
        if (braceBody) {
          const braceGroup = braceBody.closest('.vmath-brace-group');
          if (braceGroup) {
            e.preventDefault();
            const r = document.createRange();
            r.setStartAfter(braceGroup);
            r.collapse(true);
            sel.removeAllRanges();
            sel.addRange(r);
            return;
          }
        }

        if (!range.collapsed) {
          e.preventDefault();
          wrapRangeInParens(range, "brace");
          return;
        }

        const openPos = findPrecedingUnmatchedParen(range, "{", "}");
        if (openPos) {
          e.preventDefault();
          wrapBetweenPositions(openPos, range, "brace");
          return;
        }
      }
    }

    // Modul '|'
    if (e.key === "|") {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0) {
        const range = sel.getRangeAt(0);
        const container = range.startContainer;
        const absBody = container.nodeType === Node.ELEMENT_NODE
          ? container.closest('.vmath-abs-body')
          : container.parentElement?.closest('.vmath-abs-body');
        if (absBody) {
          const absGroup = absBody.closest('.vmath-abs-group');
          if (absGroup) {
            e.preventDefault();
            const r = document.createRange();
            r.setStartAfter(absGroup);
            r.collapse(true);
            sel.removeAllRanges();
            sel.addRange(r);
            return;
          }
        }

        if (!range.collapsed) {
          e.preventDefault();
          wrapRangeInParens(range, "abs");
          return;
        }

        const openPos = findPrecedingUnmatchedParen(range, "|", "|");
        if (openPos) {
          e.preventDefault();
          wrapBetweenPositions(openPos, range, "abs");
          return;
        }
      }
    }

    // Factorial '!' pe selectie
    if (e.key === "!") {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0 && !sel.getRangeAt(0).collapsed) {
        e.preventDefault();
        insertFactorialAtCaret();
        return;
      }
    }

    // Navigare verticala intre ecuatiile unui sistem cu sagetile Sus/Jos
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      const sel = window.getSelection();
      if (sel && sel.rangeCount) {
        const container = sel.getRangeAt(0).startContainer;
        const casesRow = (container.nodeType === Node.ELEMENT_NODE ? container : container.parentElement)?.closest('.vmath-cases-row');
        if (casesRow) {
          const targetRow = e.key === "ArrowDown" ? casesRow.nextElementSibling : casesRow.previousElementSibling;
          if (targetRow && targetRow.classList.contains("vmath-cases-row")) {
            e.preventDefault();
            targetRow.focus();
            const r = document.createRange();
            r.selectNodeContents(targetRow);
            r.collapse(false);
            sel.removeAllRanges();
            sel.addRange(r);
            return;
          }
        }
      }
    }

    if (e.key === "Tab") {
      const sel = window.getSelection();
      if (sel && sel.rangeCount) {
        const container = sel.getRangeAt(0).startContainer;
        const casesRow = (container.nodeType === Node.ELEMENT_NODE ? container : container.parentElement)?.closest('.vmath-cases-row');
        if (casesRow) {
          e.preventDefault();
          const nextRow = casesRow.nextElementSibling;
          if (nextRow && nextRow.classList.contains("vmath-cases-row")) {
            nextRow.focus();
            const r = document.createRange();
            r.selectNodeContents(nextRow);
            sel.removeAllRanges();
            sel.addRange(r);
            return;
          } else {
            const casesGroup = casesRow.closest(".vmath-cases-group");
            if (casesGroup) {
              let after = casesGroup.nextSibling;
              if (!after || after.nodeType !== Node.TEXT_NODE) {
                after = document.createTextNode(" ");
                casesGroup.parentNode.insertBefore(after, casesGroup.nextSibling);
              }
              const r = document.createRange();
              r.setStart(after, 1);
              r.collapse(true);
              sel.removeAllRanges();
              sel.addRange(r);
              return;
            }
          }
        }

        const editableField = container.nodeType === Node.ELEMENT_NODE
          ? container.closest('.vmath-num, .vmath-den, .vmath-sqrt-body, .vmath-nthroot-deg, .vmath-op-sup, .vmath-op-sub, .vmath-sub, .vmath-sup, .vmath-paren-body, .vmath-bracket-body, .vmath-brace-body, .vmath-abs-body')
          : container.parentElement?.closest('.vmath-num, .vmath-den, .vmath-sqrt-body, .vmath-nthroot-deg, .vmath-op-sup, .vmath-op-sub, .vmath-sub, .vmath-sup, .vmath-paren-body, .vmath-bracket-body, .vmath-brace-body, .vmath-abs-body');

        if (editableField) {
          e.preventDefault();
          if (editableField.classList.contains("vmath-num")) {
            const frac = editableField.closest(".vmath-frac");
            const den = frac?.querySelector(".vmath-den");
            if (den) {
              const r = document.createRange();
              r.selectNodeContents(den);
              sel.removeAllRanges();
              sel.addRange(r);
              den.focus();
              return;
            }
          } else if (editableField.classList.contains("vmath-nthroot-deg")) {
            const nth = editableField.closest(".vmath-nthroot");
            const body = nth?.querySelector(".vmath-sqrt-body");
            if (body) {
              const r = document.createRange();
              r.selectNodeContents(body);
              sel.removeAllRanges();
              sel.addRange(r);
              body.focus();
              return;
            }
          } else if (editableField.classList.contains("vmath-op-sub")) {
            const stack = editableField.closest(".vmath-op-stack");
            const sup = stack?.querySelector(".vmath-op-sup");
            if (sup) {
              const r = document.createRange();
              r.selectNodeContents(sup);
              sel.removeAllRanges();
              sel.addRange(r);
              sup.focus();
              return;
            }
          }

          // Iesim dupa formula la Tab (inclusiv dupa indici, exponenti, paranteze, acolade si limite)
          const outerFormula = editableField.closest(".vmath-sqrt, .vmath-nthroot, .vmath-frac, .vmath-op-group, .vmath-op-lim, .vmath-paren-group, .vmath-bracket-group, .vmath-brace-group, .vmath-cases-group, .vmath-abs-group, .vmath-sub, .vmath-sup") || editableField;
          let after = outerFormula.nextSibling;
          if (!after || after.nodeType !== Node.TEXT_NODE) {
            after = document.createTextNode(" ");
            outerFormula.parentNode.insertBefore(after, outerFormula.nextSibling);
          }
          const r = document.createRange();
          r.setStart(after, 1);
          r.collapse(true);
          sel.removeAllRanges();
          sel.addRange(r);
          return;
        }
      }
    }

    if (e.key === "Enter") {
      // Daca tocmai s-a tastat "lim", facem conversia chiar acum
      if (checkAutoConvertLim()) {
        const selAfter = window.getSelection();
        const curLim = selAfter?.anchorNode?.parentElement?.closest('.vmath-op-lim');
        if (curLim) {
          e.preventDefault();
          exitMathWidgetToRight(curLim, " ");
          return;
        }
      }

      const sel = window.getSelection();
      if (sel && sel.rangeCount) {
        const container = sel.getRangeAt(0).startContainer;
        const offset = sel.getRangeAt(0).startOffset;

        // 1. Verificam daca suntem intr-un rand al unui sistem de ecuatii
        const casesRow = (container.nodeType === Node.ELEMENT_NODE ? container : container.parentElement)?.closest('.vmath-cases-row');
        if (casesRow) {
          e.preventDefault();
          const stack = casesRow.parentElement;
          const rowText = casesRow.textContent.replace(/[\u200B\uFEFF]/g, "").trim();
          const isLastRow = casesRow === stack?.lastElementChild;
          const hasChildren = casesRow.querySelector(".vmath-sqrt, .vmath-frac, .vmath-op-group, .vmath-paren-group, .vmath-bracket-group, .vmath-brace-group");

          // Daca e ultimul rand si e complet gol, iesim elegant dupa sistem
          if (isLastRow && rowText === "" && !hasChildren && stack && stack.children.length > 1) {
            casesRow.remove();
            const casesGroup = stack.closest(".vmath-cases-group");
            if (casesGroup) {
              let after = casesGroup.nextSibling;
              if (!after || after.nodeType !== Node.TEXT_NODE) {
                after = document.createTextNode(" ");
                casesGroup.parentNode.insertBefore(after, casesGroup.nextSibling);
              }
              const r = document.createRange();
              r.setStart(after, 1);
              r.collapse(true);
              sel.removeAllRanges();
              sel.addRange(r);
              updateParenthesesScaling(elements.visualEditor);
              syncVisualEditorToTextarea();
              return;
            }
          }

          // Altfel inseram rand nou in sistem imediat dupa randul curent
          const newRow = document.createElement("span");
          newRow.className = "vmath-cases-row";
          newRow.contentEditable = "true";
          casesRow.parentNode.insertBefore(newRow, casesRow.nextSibling);

          newRow.focus();
          const r = document.createRange();
          r.selectNodeContents(newRow);
          r.collapse(false);
          sel.removeAllRanges();
          sel.addRange(r);

          updateParenthesesScaling(elements.visualEditor);
          syncVisualEditorToTextarea();
          saveEditorSelection();
          return;
        }

        const editableField = container.nodeType === Node.ELEMENT_NODE
          ? container.closest('.vmath-num, .vmath-den, .vmath-sqrt-body, .vmath-nthroot-deg, .vmath-op-sup, .vmath-op-sub, .vmath-sup, .vmath-sub, .vmath-paren-body, .vmath-bracket-body, .vmath-brace-body, .vmath-abs-body')
          : container.parentElement?.closest('.vmath-num, .vmath-den, .vmath-sqrt-body, .vmath-nthroot-deg, .vmath-op-sup, .vmath-op-sub, .vmath-sup, .vmath-sub, .vmath-paren-body, .vmath-bracket-body, .vmath-brace-body, .vmath-abs-body');

        if (editableField) {
          e.preventDefault();
          if (editableField.classList.contains("vmath-num")) {
            const frac = editableField.closest(".vmath-frac");
            const den = frac?.querySelector(".vmath-den");
            if (den) {
              const r = document.createRange();
              r.selectNodeContents(den);
              sel.removeAllRanges();
              sel.addRange(r);
              den.focus();
              return;
            }
          }
          // Iesim dupa formula la Enter
          const outerFormula = editableField.closest(".vmath-sqrt, .vmath-nthroot, .vmath-frac, .vmath-op-group, .vmath-op-lim, .vmath-paren-group, .vmath-bracket-group, .vmath-brace-group, .vmath-cases-group, .vmath-abs-group, .vmath-sup, .vmath-sub") || editableField;
          let after = outerFormula.nextSibling;
          if (!after || after.nodeType !== Node.TEXT_NODE) {
            after = document.createTextNode(" ");
            outerFormula.parentNode.insertBefore(after, outerFormula.nextSibling);
          }
          const r = document.createRange();
          r.setStart(after, after.textContent.length);
          r.collapse(true);
          sel.removeAllRanges();
          sel.addRange(r);
          return;
        }

        // 2. Daca utilizatorul a tastat '{' la inceputul liniei si apasa Enter -> transformam instant in sistem de ecuatii!
        if (container.nodeType === Node.TEXT_NODE) {
          const textBefore = container.textContent.substring(0, offset);
          const braceMatch = textBefore.match(/(?:^|\n)\s*\{([^\n]*)$/);
          if (braceMatch) {
            e.preventDefault();
            const eq1 = braceMatch[1].trim();
            const fullMatch = braceMatch[0];
            const matchStart = offset - fullMatch.length + (fullMatch.startsWith("\n") ? 1 : 0);

            const rDel = document.createRange();
            rDel.setStart(container, matchStart);
            rDel.setEnd(container, offset);
            rDel.deleteContents();

            const casesWidget = createCasesWidget([eq1, ""]);
            rDel.insertNode(casesWidget);

            const secondRow = casesWidget.querySelectorAll(".vmath-cases-row")[1];
            if (secondRow) {
              secondRow.focus();
              const rFocus = document.createRange();
              rFocus.selectNodeContents(secondRow);
              sel.removeAllRanges();
              sel.addRange(rFocus);
            }

            updateParenthesesScaling(elements.visualEditor);
            syncVisualEditorToTextarea();
            saveEditorSelection();
            return;
          }
        }
      }
    }
  }

  if (elements.visualEditor) {
    elements.visualEditor.addEventListener("input", syncVisualEditorToTextarea);
    elements.visualEditor.addEventListener("keyup", saveEditorSelection);
    elements.visualEditor.addEventListener("mouseup", (e) => {
      handleEditorClick(e);
      saveEditorSelection();
    });
    elements.visualEditor.addEventListener("click", (e) => {
      handleEditorClick(e);
      saveEditorSelection();
    });
    elements.visualEditor.addEventListener("focus", saveEditorSelection);
    elements.visualEditor.addEventListener("keydown", handleEditorKeyDown);
  }

  // ==========================================
  // MODALUL DE REZOLVARE & ATASAMENTE
  // ==========================================

  function openSolutionModal(exerciseId) {
    const ex = allExercises.find(e => e.id === exerciseId);
    if (!ex) return;

    state.activeExercise = ex;
    const sol = userSolutions[exerciseId] || {
      exerciseId: exerciseId,
      userSolutionText: "",
      images: [],
      drawings: [],
      status: "unsolved",
      isFavorite: false,
      notes: ""
    };

    state.modalData = {
      text: sol.userSolutionText || "",
      images: Array.isArray(sol.images) ? [...sol.images] : [],
      drawings: Array.isArray(sol.drawings) ? [...sol.drawings] : [],
      status: sol.status || "unsolved",
      isFavorite: !!sol.isFavorite,
      notes: sol.notes || ""
    };

    const isEn = window.I18N && window.I18N.getCurrentLanguage() === "en";
    if (elements.modalExId) elements.modalExId.textContent = ex.id;
    const ch = (window.MATH_CHAPTERS || []).find(c => c.id === ex.chapterId) || { name: ex.chapterId };
    if (elements.modalChapterBadge) elements.modalChapterBadge.textContent = window.I18N ? window.I18N.getChapterName(ex.chapterId, ch.name) : ch.name;
    if (elements.modalPageBadge) elements.modalPageBadge.textContent = isEn ? `Page ${ex.page} • Exercise ${ex.number}` : `Pagina ${ex.page} • Exercițiul ${ex.number}`;
    
    let diffName = ex.difficulty;
    if (isEn) {
      if (diffName === "Ușor") diffName = "Easy";
      else if (diffName === "Avansat") diffName = "Advanced";
      else diffName = "Medium";
    }
    if (elements.modalDifficultyBadge) elements.modalDifficultyBadge.textContent = isEn ? `Difficulty: ${diffName}` : `Dificultate: ${diffName}`;

    if (elements.modalStatement) {
      elements.modalStatement.innerHTML = window.I18N ? window.I18N.translateStatement(ex.statement, ex.id) : ex.statement;
      renderLatex(elements.modalStatement);
    }

    if (elements.modalStatusSelect) {
      elements.modalStatusSelect.value = state.modalData.status;
    }

    updateModalFavButton();

    // Populam editorul vizual
    if (elements.visualEditor) {
      elements.visualEditor.innerHTML = state.modalData.text || "";
      renderLatex(elements.visualEditor);
      setTimeout(() => updateParenthesesScaling(elements.visualEditor), 20);
    }
    if (elements.solutionTextarea) {
      elements.solutionTextarea.value = state.modalData.text || "";
    }

    renderPhotosGrid();

    if (elements.officialHint) {
      elements.officialHint.innerHTML = ex.hints || "Fără indiciu disponibil.";
      renderLatex(elements.officialHint);
    }
    if (elements.officialSolution) {
      if (ex.sampleSolution) {
        // Structuram solutia in paragrafe aerisite cu spatiere verticala pentru a preveni suprapunerea formulelor
        const paragraphs = ex.sampleSolution
          .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
          .split(/\n\s*\n/);
        elements.officialSolution.innerHTML = paragraphs
          .map(p => `<div class="solution-para my-2.5">${p.replace(/\n/g, "<br>")}</div>`)
          .join("");
      } else {
        elements.officialSolution.innerHTML = "Rezolvare de referință în curs de completare.";
      }
      renderLatex(elements.officialSolution);
    }

    if (elements.solutionVerifyPanel) {
      elements.solutionVerifyPanel.classList.add("hidden");
      elements.solutionVerifyPanel.innerHTML = "";
    }

    renderExerciseTheoryModal(ex);

    // Resetam pânza la dimensiunea initiala pentru noul exercitiu
    resetCanvasForExercise();
    switchModalTab("editor");

    elements.solutionModal.classList.remove("hidden");
    elements.solutionModal.classList.add("flex");
    document.body.classList.add("overflow-hidden");

    if (elements.pageFindBar && !elements.pageFindBar.classList.contains("hidden") && elements.pageFindInput && elements.pageFindInput.value.trim()) {
      setTimeout(() => executePageFind(elements.pageFindInput.value), 80);
    }
  }

  function closeSolutionModal() {
    if (!elements.solutionModal) return;
    if (state.canvas.isFullscreen) {
      toggleCanvasFullscreen(false);
    }
    hideCanvasCursor();
    elements.solutionModal.classList.add("hidden");
    elements.solutionModal.classList.remove("flex");
    document.body.classList.remove("overflow-hidden");
    state.activeExercise = null;

    if (elements.pageFindBar && !elements.pageFindBar.classList.contains("hidden") && elements.pageFindInput && elements.pageFindInput.value.trim()) {
      setTimeout(() => executePageFind(elements.pageFindInput.value), 80);
    }
  }

  function updateModalFavButton() {
    if (!elements.modalFavBtn) return;
    if (state.modalData.isFavorite) {
      elements.modalFavBtn.innerHTML = `★ Favorit`;
      elements.modalFavBtn.className = "px-3 py-1.5 text-xs font-semibold rounded-lg bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 transition-colors";
    } else {
      elements.modalFavBtn.innerHTML = `☆ Adaugă favorit`;
      elements.modalFavBtn.className = "px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 hover:bg-slate-200 transition-colors";
    }
  }

  function renderExerciseTheoryModal(ex) {
    if (!elements.modalExerciseTheoryContent) return;
    if (!ex) {
      elements.modalExerciseTheoryContent.innerHTML = "<p class='text-slate-400 p-4'>Niciun exercițiu selectat.</p>";
      return;
    }

    if (typeof window.getExerciseTheoryHtml === "function") {
      elements.modalExerciseTheoryContent.innerHTML = window.getExerciseTheoryHtml(ex);
    } else {
      elements.modalExerciseTheoryContent.innerHTML = "<p class='text-slate-400 p-4'>Modulul de teorie este indisponibil momentan.</p>";
    }

    renderLatex(elements.modalExerciseTheoryContent);

    // Daca utilizatorul da click pe butonul de deschidere a ghidului complet de teorie
    const fullTheoryBtn = elements.modalExerciseTheoryContent.querySelector("#btn-open-full-theory-view");
    if (fullTheoryBtn) {
      fullTheoryBtn.addEventListener("click", () => {
        const targetChapter = fullTheoryBtn.dataset.chapter;
        closeSolutionModal();
        if (targetChapter && elements.theoryChapterSelect) {
          elements.theoryChapterSelect.value = targetChapter;
        }
        switchMainView("theory");
      });
    }
  }

  const MODAL_TAB_ACTIVE_CLASS = "modal-tab-btn shrink-0 py-3 border-b-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold flex items-center gap-1.5 whitespace-nowrap transition-colors";
  const MODAL_TAB_INACTIVE_CLASS = "modal-tab-btn shrink-0 py-3 border-b-2 border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 flex items-center gap-1.5 whitespace-nowrap transition-colors";

  function switchModalTab(tabName) {
    state.modalTab = tabName;
    if (tabName !== "canvas" && state.canvas.isFullscreen) {
      toggleCanvasFullscreen(false);
    }
    if (tabName !== "canvas") {
      hideCanvasCursor();
    }

    const tabs = ["editor", "photos", "canvas", "hint", "theory"];
    tabs.forEach(t => {
      const btn = elements[`modalTab${t.charAt(0).toUpperCase() + t.slice(1)}Btn`];
      const panel = elements[`modalTab${t.charAt(0).toUpperCase() + t.slice(1)}`];
      if (btn && panel) {
        if (t === tabName) {
          btn.className = MODAL_TAB_ACTIVE_CLASS;
          panel.classList.remove("hidden");
        } else {
          btn.className = MODAL_TAB_INACTIVE_CLASS;
          panel.classList.add("hidden");
        }
      }
    });

    if (tabName === "theory" && state.activeExercise) {
      renderExerciseTheoryModal(state.activeExercise);
    }

    if (elements.pageFindBar && !elements.pageFindBar.classList.contains("hidden") && elements.pageFindInput && elements.pageFindInput.value.trim()) {
      setTimeout(() => executePageFind(elements.pageFindInput.value), 80);
    }
  }

  // Galerie imagini atașate
  function renderPhotosGrid() {
    if (!elements.photosGrid) return;
    const images = [...state.modalData.images, ...state.modalData.drawings];

    if (images.length === 0) {
      elements.photosGrid.innerHTML = `
        <div class="col-span-full py-8 text-center text-slate-400 dark:text-slate-500 text-sm">
          Nu ai atașat încă nicio imagine sau scanare cu caietul. Poți da <strong>Ctrl + V</strong> direct oriunde pe ecran sau să salvezi o schiță din tab-ul <strong>🎨 Pânză Schiță / Desen</strong>!
        </div>
      `;
      return;
    }

    let html = "";
    images.forEach((img, idx) => {
      html += `
        <div class="relative group rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 shadow-sm aspect-video flex items-center justify-center">
          <img src="${img.dataUrl}" alt="Rezolvare foto" class="w-full h-full object-contain cursor-pointer transition-transform group-hover:scale-105" data-idx="${idx}">
          <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <button class="zoom-img-btn p-2 rounded-full bg-white text-slate-800 hover:bg-slate-100 shadow" data-idx="${idx}" title="Mărește imaginea">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"/></svg>
            </button>
            <button class="delete-img-btn p-2 rounded-full bg-red-600 text-white hover:bg-red-700 shadow" data-idx="${idx}" title="Șterge imaginea">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
            </button>
          </div>
          <div class="absolute bottom-1 left-2 text-[10px] text-white/80 bg-black/60 px-1.5 py-0.5 rounded pointer-events-none">
            ${img.type === 'drawing' ? '🎨 Schiță' : '📷 Foto'}
          </div>
        </div>
      `;
    });

    elements.photosGrid.innerHTML = html;

    elements.photosGrid.querySelectorAll(".zoom-img-btn, img").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.idx);
        const target = images[idx];
        if (target && elements.zoomedImage && elements.imageZoomModal) {
          elements.zoomedImage.src = target.dataUrl;
          elements.imageZoomModal.classList.remove("hidden");
          elements.imageZoomModal.classList.add("flex");
        }
      });
    });

    elements.photosGrid.querySelectorAll(".delete-img-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.idx);
        if (confirm("Sigur vrei să ștergi această imagine atașată?")) {
          if (idx < state.modalData.images.length) {
            state.modalData.images.splice(idx, 1);
          } else {
            state.modalData.drawings.splice(idx - state.modalData.images.length, 1);
          }
          renderPhotosGrid();
          showToast("Imagine eliminată.");
        }
      });
    });
  }

  function addImageToModal(file) {
    if (!file || !file.type.startsWith("image/")) {
      showToast("Fișierul selectat nu este o imagine!");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      state.modalData.images.push({
        id: "img_" + Date.now() + "_" + Math.random().toString(36).substr(2, 5),
        dataUrl: dataUrl,
        name: file.name || "Pasted image",
        date: Date.now(),
        type: "photo"
      });
      renderPhotosGrid();
      showToast("Imagine atașată cu succes! 📷");
      switchModalTab("photos");
    };
    reader.readAsDataURL(file);
  }

  // =========================================================================
  // PANZA DE DESEN (CU CERC VIZIBIL PT RADIERA, FULLSCREEN & EXTINDERE PANZA)
  // =========================================================================

  let ctx = elements.sketchCanvas ? elements.sketchCanvas.getContext("2d") : null;

  function updateCanvasDimensionsLabel() {
    if (!elements.sketchCanvas || !elements.canvasDimensionsInfo) return;
    elements.canvasDimensionsInfo.textContent = `Dimensiune pânză: ${elements.sketchCanvas.width} × ${elements.sketchCanvas.height} px`;
  }

  function saveCanvasHistorySnapshot() {
    if (!elements.sketchCanvas) return;
    state.canvas.history.push(elements.sketchCanvas.toDataURL("image/png"));
    if (state.canvas.history.length > 30) {
      state.canvas.history.shift();
    }
    state.canvas.redoHistory = [];
  }

  function resetCanvasForExercise() {
    if (!elements.sketchCanvas) return;
    ctx = elements.sketchCanvas.getContext("2d");
    elements.sketchCanvas.width = 820;
    elements.sketchCanvas.height = 480;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, elements.sketchCanvas.width, elements.sketchCanvas.height);
    state.canvas.history = [elements.sketchCanvas.toDataURL("image/png")];
    state.canvas.redoHistory = [];
    updateCanvasDimensionsLabel();
  }

  function updateCanvasCursorAppearance(clientX, clientY) {
    const ind = elements.canvasCursorIndicator;
    if (!ind) return;
    const size = Math.max(4, state.canvas.lineWidth);
    ind.style.width = `${size}px`;
    ind.style.height = `${size}px`;
    if (typeof clientX === "number" && typeof clientY === "number") {
      ind.style.left = `${clientX}px`;
      ind.style.top = `${clientY}px`;
    }
    if (state.canvas.mode === "eraser") {
      ind.classList.add("eraser-mode");
      ind.classList.remove("pen-mode");
    } else {
      ind.classList.add("pen-mode");
      ind.classList.remove("eraser-mode");
    }
  }

  function hideCanvasCursor() {
    if (elements.canvasCursorIndicator) {
      elements.canvasCursorIndicator.style.display = "none";
    }
  }

  function setupCanvasEvents() {
    if (!elements.sketchCanvas) return;
    ctx = elements.sketchCanvas.getContext("2d");

    let isDrawing = false;
    let lastX = 0;
    let lastY = 0;

    function getCoords(e) {
      const rect = elements.sketchCanvas.getBoundingClientRect();
      const clientX = e.clientX !== undefined ? e.clientX : (e.touches && e.touches[0].clientX);
      const clientY = e.clientY !== undefined ? e.clientY : (e.touches && e.touches[0].clientY);
      const scaleX = elements.sketchCanvas.width / rect.width;
      const scaleY = elements.sketchCanvas.height / rect.height;
      return {
        x: (clientX - rect.left) * scaleX,
        y: (clientY - rect.top) * scaleY,
        clientX,
        clientY
      };
    }

    function startDraw(e) {
      isDrawing = true;
      const coords = getCoords(e);
      lastX = coords.x;
      lastY = coords.y;

      // Desenam si un punct pe click simplu (util mai ales la radiera)
      ctx.beginPath();
      ctx.arc(lastX, lastY, state.canvas.lineWidth / 2, 0, Math.PI * 2);
      ctx.fillStyle = state.canvas.mode === "eraser" ? "#ffffff" : state.canvas.color;
      ctx.fill();
    }

    function draw(e) {
      const coords = getCoords(e);
      if (coords.clientX !== undefined && coords.clientY !== undefined) {
        if (elements.canvasCursorIndicator) {
          elements.canvasCursorIndicator.style.display = "block";
        }
        updateCanvasCursorAppearance(coords.clientX, coords.clientY);
      }

      if (!isDrawing) return;
      e.preventDefault();

      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(coords.x, coords.y);
      ctx.strokeStyle = state.canvas.mode === "eraser" ? "#ffffff" : state.canvas.color;
      ctx.lineWidth = state.canvas.lineWidth;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();

      lastX = coords.x;
      lastY = coords.y;
    }

    function stopDraw() {
      if (isDrawing) {
        isDrawing = false;
        saveCanvasHistorySnapshot();
      }
    }

    elements.sketchCanvas.addEventListener("mouseenter", (e) => {
      if (elements.canvasCursorIndicator) {
        elements.canvasCursorIndicator.style.display = "block";
        updateCanvasCursorAppearance(e.clientX, e.clientY);
      }
    });

    elements.sketchCanvas.addEventListener("mouseleave", () => {
      hideCanvasCursor();
    });

    elements.sketchCanvas.addEventListener("mousedown", startDraw);
    elements.sketchCanvas.addEventListener("mousemove", draw);
    window.addEventListener("mouseup", stopDraw);

    elements.sketchCanvas.addEventListener("touchstart", startDraw, { passive: false });
    elements.sketchCanvas.addEventListener("touchmove", draw, { passive: false });
    window.addEventListener("touchend", stopDraw);
  }

  setupCanvasEvents();

  // Comutare Creion vs Radiera (cu actualizarea marimii si cercului vizibil)
  function setCanvasToolMode(mode) {
    state.canvas.mode = mode;
    if (mode === "eraser") {
      state.canvas.lineWidth = state.canvas.eraserSize;
      if (elements.canvasEraserBtn) {
        elements.canvasEraserBtn.classList.add("bg-rose-600", "text-white");
        elements.canvasEraserBtn.classList.remove("bg-white", "dark:bg-slate-700", "text-slate-700", "dark:text-slate-200");
      }
      if (elements.canvasPenBtn) {
        elements.canvasPenBtn.classList.remove("bg-indigo-600", "text-white");
        elements.canvasPenBtn.classList.add("bg-white", "dark:bg-slate-700", "text-slate-700", "dark:text-slate-200");
      }
    } else {
      state.canvas.lineWidth = state.canvas.penSize;
      if (elements.canvasPenBtn) {
        elements.canvasPenBtn.classList.add("bg-indigo-600", "text-white");
        elements.canvasPenBtn.classList.remove("bg-white", "dark:bg-slate-700", "text-slate-700", "dark:text-slate-200");
      }
      if (elements.canvasEraserBtn) {
        elements.canvasEraserBtn.classList.remove("bg-rose-600", "text-white");
        elements.canvasEraserBtn.classList.add("bg-white", "dark:bg-slate-700", "text-slate-700", "dark:text-slate-200");
      }
    }

    if (elements.canvasBrushSize) {
      elements.canvasBrushSize.value = state.canvas.lineWidth;
    }
    if (elements.canvasSizeLabel) {
      elements.canvasSizeLabel.textContent = `${state.canvas.lineWidth} px`;
    }
    updateCanvasCursorAppearance();
  }

  if (elements.canvasPenBtn) {
    elements.canvasPenBtn.addEventListener("click", () => setCanvasToolMode("pen"));
  }

  if (elements.canvasEraserBtn) {
    elements.canvasEraserBtn.addEventListener("click", () => setCanvasToolMode("eraser"));
  }

  if (elements.canvasColorPicker) {
    elements.canvasColorPicker.addEventListener("input", (e) => {
      state.canvas.color = e.target.value;
      setCanvasToolMode("pen");
    });
  }

  if (elements.canvasBrushSize) {
    elements.canvasBrushSize.addEventListener("input", (e) => {
      const val = parseInt(e.target.value) || 3;
      state.canvas.lineWidth = val;
      if (state.canvas.mode === "eraser") {
        state.canvas.eraserSize = val;
      } else {
        state.canvas.penSize = val;
      }
      if (elements.canvasSizeLabel) {
        elements.canvasSizeLabel.textContent = `${val} px`;
      }
      updateCanvasCursorAppearance();
    });
  }

  // Buton UNDO pe panza (anuleaza ultimul pas)
  if (elements.canvasUndoBtn) {
    elements.canvasUndoBtn.addEventListener("click", () => {
      if (state.canvas.history.length <= 1) {
        showToast("Nu mai există pași de anulat.");
        return;
      }
      const undoneData = state.canvas.history.pop();
      if (!state.canvas.redoHistory) state.canvas.redoHistory = [];
      state.canvas.redoHistory.push(undoneData);

      const prevDataUrl = state.canvas.history[state.canvas.history.length - 1];
      const img = new Image();
      img.onload = () => {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, elements.sketchCanvas.width, elements.sketchCanvas.height);
        ctx.drawImage(img, 0, 0);
      };
      img.src = prevDataUrl;
    });
  }

  // Buton REDO pe panza (reface pasul anulat)
  if (elements.canvasRedoBtn) {
    elements.canvasRedoBtn.addEventListener("click", () => {
      if (!state.canvas.redoHistory || state.canvas.redoHistory.length === 0) {
        showToast("Nu mai există pași de refăcut (Redo).");
        return;
      }
      const redoData = state.canvas.redoHistory.pop();
      state.canvas.history.push(redoData);

      const img = new Image();
      img.onload = () => {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, elements.sketchCanvas.width, elements.sketchCanvas.height);
        ctx.drawImage(img, 0, 0);
      };
      img.src = redoData;
    });
  }

  // CERINTA 2: Buton "➕ Mărește pânza (+400px jos)" fara a pierde desenul existent!
  if (elements.canvasExpandBtn) {
    elements.canvasExpandBtn.addEventListener("click", () => {
      if (!elements.sketchCanvas || !ctx) return;

      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = elements.sketchCanvas.width;
      tempCanvas.height = elements.sketchCanvas.height;
      tempCanvas.getContext("2d").drawImage(elements.sketchCanvas, 0, 0);

      const newHeight = elements.sketchCanvas.height + 400;
      elements.sketchCanvas.height = newHeight;

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, elements.sketchCanvas.width, newHeight);

      // Linie discreta de ghidaj unde s-a prelungit pagina
      ctx.save();
      ctx.strokeStyle = "#e2e8f0";
      ctx.setLineDash([6, 6]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, tempCanvas.height);
      ctx.lineTo(elements.sketchCanvas.width, tempCanvas.height);
      ctx.stroke();
      ctx.restore();

      ctx.drawImage(tempCanvas, 0, 0);
      saveCanvasHistorySnapshot();
      updateCanvasDimensionsLabel();

      if (elements.canvasScrollContainer) {
        elements.canvasScrollContainer.scrollTo({
          top: elements.canvasScrollContainer.scrollHeight,
          behavior: "smooth"
        });
      }
      showToast(`Pânza a fost mărită în jos! Înălțime nouă: ${newHeight} px 📏`);
    });
  }

  // CERINTA 1: Buton "⛶ Fullscreen" pentru panza de desen
  function toggleCanvasFullscreen(forceState) {
    if (!elements.modalTabCanvas || !elements.sketchCanvas) return;
    const nextState = typeof forceState === "boolean" ? forceState : !state.canvas.isFullscreen;
    state.canvas.isFullscreen = nextState;

    // Pastram desenul si adaptam latimea daca intram in Fullscreen pe ecran lat
    const tempCanvas = document.createElement("canvas");
    tempCanvas.width = elements.sketchCanvas.width;
    tempCanvas.height = elements.sketchCanvas.height;
    tempCanvas.getContext("2d").drawImage(elements.sketchCanvas, 0, 0);

    if (nextState) {
      elements.modalTabCanvas.classList.add("canvas-fullscreen-active");
      if (elements.canvasFullscreenBtn) {
        elements.canvasFullscreenBtn.innerHTML = `✕ Ieși din Fullscreen (Esc)`;
        elements.canvasFullscreenBtn.classList.replace("bg-indigo-100", "bg-amber-500");
        elements.canvasFullscreenBtn.classList.replace("text-indigo-700", "text-white");
      }
      const targetWidth = Math.max(elements.sketchCanvas.width, Math.min(window.innerWidth - 60, 1400));
      const targetHeight = Math.max(elements.sketchCanvas.height, window.innerHeight - 140);
      if (targetWidth > elements.sketchCanvas.width || targetHeight > elements.sketchCanvas.height) {
        elements.sketchCanvas.width = targetWidth;
        elements.sketchCanvas.height = targetHeight;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, targetWidth, targetHeight);
        ctx.drawImage(tempCanvas, 0, 0);
      }
      updateCanvasDimensionsLabel();
      showToast("Mod Fullscreen activat! Apasă Esc sau pe buton pentru a reveni.");
    } else {
      elements.modalTabCanvas.classList.remove("canvas-fullscreen-active");
      if (elements.canvasFullscreenBtn) {
        elements.canvasFullscreenBtn.innerHTML = `⛶ Fullscreen`;
        elements.canvasFullscreenBtn.classList.replace("bg-amber-500", "bg-indigo-100");
        elements.canvasFullscreenBtn.classList.replace("text-white", "text-indigo-700");
      }
      updateCanvasDimensionsLabel();
    }
  }

  if (elements.canvasFullscreenBtn) {
    elements.canvasFullscreenBtn.addEventListener("click", () => toggleCanvasFullscreen());
  }

  // =========================================================
  // SISTEM UNIVERSAL DE ZOOM TAB / APLICATIE (GOOGLE CHROME STYLE: CTRL + / CTRL - / CTRL 0)
  // Interval optim: 75% - 150% pentru lizibilitate excelentă fără degradarea layout-ului
  // =========================================================
  const APP_ZOOM_LEVELS = [0.75, 0.85, 0.9, 1.0, 1.1, 1.15, 1.25, 1.35, 1.45, 1.5];
  let zoomIndicatorTimer = null;

  function getCurrentAppZoom() {
    const raw = parseFloat(document.documentElement.style.zoom) || parseFloat(document.body.style.zoom) || parseFloat(localStorage.getItem("app_zoom_factor")) || 1.0;
    return isFinite(raw) && raw > 0 ? Math.round(raw * 100) / 100 : 1.0;
  }

  function applyAppZoom(level, showPill = true) {
    const rounded = Math.round(level * 100) / 100;
    // Aplicam zoom pe documentElement pentru scalare omogena a intregii ferestre (fara goluri negre pe dreapta si fara decalaje de click)
    document.documentElement.style.zoom = rounded;
    document.body.style.zoom = ""; // Curatam body pentru a preveni spatiul negru pe dreapta si ruperea pozitiei sticky
    if (rounded > 1.15) {
      document.documentElement.classList.add("app-zoomed");
      document.body.classList.add("app-zoomed");
    } else {
      document.documentElement.classList.remove("app-zoomed");
      document.body.classList.remove("app-zoomed");
    }
    try {
      localStorage.setItem("app_zoom_factor", rounded.toString());
    } catch (_) {}

    if (showPill) {
      showZoomIndicator(rounded);
    }
  }

  function zoomInApp() {
    const current = getCurrentAppZoom();
    const next = APP_ZOOM_LEVELS.find((lvl) => lvl > current + 0.02) || APP_ZOOM_LEVELS[APP_ZOOM_LEVELS.length - 1];
    applyAppZoom(next);
  }

  function zoomOutApp() {
    const current = getCurrentAppZoom();
    const prev = [...APP_ZOOM_LEVELS].reverse().find((lvl) => lvl < current - 0.02) || APP_ZOOM_LEVELS[0];
    applyAppZoom(prev);
  }

  function zoomResetApp() {
    applyAppZoom(1.0);
  }

  function showZoomIndicator(level) {
    const pill = document.getElementById("zoom-indicator-pill");
    const val = document.getElementById("zoom-indicator-val");
    const resetBtn = document.getElementById("zoom-reset-btn");
    if (!pill || !val) return;

    const pct = Math.round(level * 100);
    let label = `${pct}%`;
    if (pct >= 150) label += " (Maxim)";
    else if (pct <= 75) label += " (Minim)";
    val.textContent = label;

    // Evitare suprapunere daca bara de cautare Ctrl + F este deschisa
    if (elements.pageFindBar && !elements.pageFindBar.classList.contains("hidden")) {
      pill.style.top = "4.75rem";
    } else {
      pill.style.top = "1.0rem";
    }

    if (resetBtn) {
      if (pct !== 100) {
        resetBtn.classList.remove("hidden");
      } else {
        resetBtn.classList.add("hidden");
      }
    }

    pill.classList.remove("opacity-0", "-translate-y-2", "pointer-events-none");
    pill.classList.add("opacity-100", "translate-y-0");

    if (zoomIndicatorTimer) clearTimeout(zoomIndicatorTimer);
    zoomIndicatorTimer = setTimeout(() => {
      pill.classList.remove("opacity-100", "translate-y-0");
      pill.classList.add("opacity-0", "-translate-y-2", "pointer-events-none");
    }, 1600);
  }

  // Restaurare automata nivel zoom salvat anterior (cu limitare sigura la intervalul optim)
  try {
    let savedZoom = parseFloat(localStorage.getItem("app_zoom_factor"));
    if (savedZoom && isFinite(savedZoom)) {
      if (savedZoom > 1.5) savedZoom = 1.5;
      if (savedZoom < 0.75) savedZoom = 0.75;
      if (savedZoom !== 1.0) {
        applyAppZoom(savedZoom, false);
      }
    }
  } catch (_) {}

  const zoomResetBtnEl = document.getElementById("zoom-reset-btn");
  if (zoomResetBtnEl) {
    zoomResetBtnEl.addEventListener("click", () => zoomResetApp());
  }

  // Ctrl + Wheel pentru Zoom In / Zoom Out (Google Chrome Style)
  window.addEventListener("wheel", (e) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      if (e.deltaY < 0) {
        zoomInApp();
      } else if (e.deltaY > 0) {
        zoomOutApp();
      }
    }
  }, { passive: false });

  window.addEventListener("keydown", (e) => {
    // Scurtatura universala Ctrl + F / Cmd + F pentru Gasire in Pagina (Google Chrome Style)
    if ((e.ctrlKey || e.metaKey) && (e.key === "f" || e.key === "F" || e.keyCode === 70)) {
      e.preventDefault();
      openPageFindBar();
      return;
    }

    // Zoom In: Ctrl + + / Ctrl + = / Ctrl + NumpadAdd (Google Chrome Style)
    const isZoomIn = (e.ctrlKey || e.metaKey) && (
      e.key === "+" || e.key === "=" || e.code === "Equal" || e.code === "NumpadAdd" || e.keyCode === 187 || e.keyCode === 107 || e.keyCode === 61 || e.keyCode === 171
    );
    if (isZoomIn) {
      e.preventDefault();
      zoomInApp();
      return;
    }

    // Zoom Out: Ctrl + - / Ctrl + _ / Ctrl + NumpadSubtract (Google Chrome Style)
    const isZoomOut = (e.ctrlKey || e.metaKey) && (
      e.key === "-" || e.key === "_" || e.code === "Minus" || e.code === "NumpadSubtract" || e.keyCode === 189 || e.keyCode === 109 || e.keyCode === 173
    );
    if (isZoomOut) {
      e.preventDefault();
      zoomOutApp();
      return;
    }

    // Zoom Reset: Ctrl + 0 / Ctrl + Numpad0 (Google Chrome Style)
    const isZoomReset = (e.ctrlKey || e.metaKey) && (
      e.key === "0" || e.code === "Digit0" || e.code === "Numpad0" || e.keyCode === 48 || e.keyCode === 96
    );
    if (isZoomReset) {
      e.preventDefault();
      zoomResetApp();
      return;
    }

    if (e.key === "Escape") {
      if (elements.pageFindBar && !elements.pageFindBar.classList.contains("hidden")) {
        closePageFindBar();
        return;
      }
      if (state.canvas.isFullscreen) {
        toggleCanvasFullscreen(false);
      }
    }
    // Scurtaturi tastatura pentru Canvas cand tab-ul este activ
    if (state.modalTab === "canvas" && (e.ctrlKey || e.metaKey)) {
      if (e.key.toLowerCase() === "z" && !e.shiftKey) {
        e.preventDefault();
        elements.canvasUndoBtn?.click();
      } else if (e.key.toLowerCase() === "y" || (e.key.toLowerCase() === "z" && e.shiftKey)) {
        e.preventDefault();
        elements.canvasRedoBtn?.click();
      }
    }
  });

  // Salvare schita din Canvas
  if (elements.canvasSaveBtn) {
    elements.canvasSaveBtn.addEventListener("click", () => {
      if (!elements.sketchCanvas) return;
      if (state.canvas.isFullscreen) {
        toggleCanvasFullscreen(false);
      }
      const dataUrl = elements.sketchCanvas.toDataURL("image/png");
      state.modalData.drawings.push({
        id: "draw_" + Date.now(),
        dataUrl: dataUrl,
        date: Date.now(),
        type: "drawing"
      });
      renderPhotosGrid();
      showToast("Schița a fost salvată și atașată la rezolvare! 🎨");
      switchModalTab("photos");
    });
  }

  if (elements.canvasClearBtn) {
    elements.canvasClearBtn.addEventListener("click", () => {
      if (!ctx || !elements.sketchCanvas) return;
      if (!confirm("Sigur vrei să ștergi toată pânza curentă?")) return;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, elements.sketchCanvas.width, elements.sketchCanvas.height);
      saveCanvasHistorySnapshot();
      showToast("Pânza a fost curățată.");
    });
  }

  // ==========================================
  // SALVARE SOLUTIE IN INDEXEDDB
  // ==========================================

  async function saveActiveSolution() {
    if (!state.activeExercise) return;
    const id = state.activeExercise.id;
    syncVisualEditorToTextarea();

    const solRecord = {
      exerciseId: id,
      userSolutionText: elements.visualEditor ? elements.visualEditor.innerHTML : state.modalData.text,
      images: state.modalData.images,
      drawings: state.modalData.drawings,
      status: elements.modalStatusSelect ? elements.modalStatusSelect.value : state.modalData.status,
      isFavorite: state.modalData.isFavorite,
      notes: state.modalData.notes,
      updatedAt: Date.now()
    };

    try {
      await window.exerciseDB.saveSolution(solRecord);
      userSolutions[id] = solRecord;

      updateGlobalStats();
      renderExercisesTable();
      showToast("Rezolvare salvată cu succes! 💾");
    } catch (err) {
      console.error("Eroare la salvarea soluției:", err);
      showToast("Eroare la salvare: " + err.message);
    }
  }

  if (elements.saveSolutionBtn) {
    elements.saveSolutionBtn.addEventListener("click", async () => {
      await saveActiveSolution();
      closeSolutionModal();
    });
  }

  if (elements.prevExBtn) {
    elements.prevExBtn.addEventListener("click", async () => {
      await saveActiveSolution();
      const filtered = getFilteredExercises();
      const currentIdx = filtered.findIndex(e => e.id === state.activeExercise.id);
      if (currentIdx > 0) {
        openSolutionModal(filtered[currentIdx - 1].id);
      } else {
        showToast("Acesta este primul exercițiu din lista filtrată.");
      }
    });
  }

  if (elements.nextExBtn) {
    elements.nextExBtn.addEventListener("click", async () => {
      await saveActiveSolution();
      const filtered = getFilteredExercises();
      const currentIdx = filtered.findIndex(e => e.id === state.activeExercise.id);
      if (currentIdx < filtered.length - 1) {
        openSolutionModal(filtered[currentIdx + 1].id);
      } else {
        showToast("Ai ajuns la ultimul exercițiu din lista filtrată!");
      }
    });
  }

  // =========================================================================
  // MODALITATE DE VERIFICARE REZOLVARE PE SCURT (TEXT & FORMULE MATEMATICE)
  // =========================================================================

  function extractMathTextFromNode(node) {
    if (!node) return "";
    if (node.nodeType === Node.TEXT_NODE) {
      return (node.textContent || "").replace(/[\u200B\uFEFF]/g, "");
    }
    if (node.nodeType === Node.ELEMENT_NODE) {
      if (node.tagName.toLowerCase() === "br") return "\n";
      // Ignoram iconite SVG decorative (ex: paranteze scalabile vectoriale)
      if (node.tagName.toLowerCase() === "svg") return "";

      function getDirectChild(parent, className) {
        if (!parent || !parent.children) return null;
        for (let i = 0; i < parent.children.length; i++) {
          if (parent.children[i].classList && parent.children[i].classList.contains(className)) {
            return parent.children[i];
          }
        }
        return null;
      }

      // Subscript / Indice (ex: a_n, x_k)
      if (node.tagName.toLowerCase() === "sub" || node.classList.contains("vmath-sub")) {
        let subText = "";
        node.childNodes.forEach(c => { subText += extractMathTextFromNode(c); });
        return `_${subText.trim()}`;
      }

      // Superscript / Putere (ex: x^2, e^n)
      if (node.tagName.toLowerCase() === "sup" || node.classList.contains("vmath-sup")) {
        let supText = "";
        node.childNodes.forEach(c => { supText += extractMathTextFromNode(c); });
        return `^(${supText.trim()})`;
      }

      // Fractie supraetajata (IMPORTANT: doar copiii directi ai fractiei curente!)
      if (node.classList.contains("vmath-frac")) {
        const num = getDirectChild(node, "vmath-num") || node.querySelector(":scope > .vmath-num") || node.querySelector(".vmath-num");
        const den = getDirectChild(node, "vmath-den") || node.querySelector(":scope > .vmath-den") || node.querySelector(".vmath-den");
        return `((${extractMathTextFromNode(num).trim()}) / (${extractMathTextFromNode(den).trim()}))`;
      }

      // Radical simplu
      if (node.classList.contains("vmath-sqrt")) {
        const body = getDirectChild(node, "vmath-sqrt-body") || node.querySelector(":scope > .vmath-sqrt-body") || node.querySelector(".vmath-sqrt-body");
        return `√(${extractMathTextFromNode(body).trim()})`;
      }

      // Radical de ordin n
      if (node.classList.contains("vmath-nthroot")) {
        const deg = getDirectChild(node, "vmath-nthroot-deg") || node.querySelector(":scope > .vmath-nthroot-deg");
        const body = getDirectChild(node, "vmath-sqrt-body") || node.querySelector(":scope > .vmath-sqrt-body");
        return `${extractMathTextFromNode(deg).trim()}√(${extractMathTextFromNode(body).trim()})`;
      }

      // Paranteze rotunde scalabile
      if (node.classList.contains("vmath-paren-group")) {
        const body = getDirectChild(node, "vmath-paren-body") || node.querySelector(":scope > .vmath-paren-body") || node.querySelector(".vmath-paren-body");
        return `(${extractMathTextFromNode(body).trim()})`;
      }

      // Paranteze drepte scalabile
      if (node.classList.contains("vmath-bracket-group")) {
        const body = getDirectChild(node, "vmath-bracket-body") || node.querySelector(":scope > .vmath-bracket-body") || node.querySelector(".vmath-bracket-body");
        return `[${extractMathTextFromNode(body).trim()}]`;
      }

      // Acolade scalabile
      if (node.classList.contains("vmath-brace-group")) {
        const body = getDirectChild(node, "vmath-brace-body") || node.querySelector(":scope > .vmath-brace-body") || node.querySelector(".vmath-brace-body");
        return `{${extractMathTextFromNode(body).trim()}}`;
      }

      // Sistem de ecuații cu acoladă deschisă
      if (node.classList.contains("vmath-cases-group")) {
        const rows = node.querySelectorAll(".vmath-cases-row");
        const rowTexts = [];
        rows.forEach(r => rowTexts.push(extractMathTextFromNode(r).trim()));
        return `\\begin{cases} ${rowTexts.join(" \\\\ ")} \\end{cases}`;
      }

      // Formula lim
      if (node.classList.contains("vmath-op-lim")) {
        const sub = getDirectChild(node, "vmath-lim-sub") || getDirectChild(node, "vmath-op-sub") || node.querySelector(".vmath-lim-sub, .vmath-op-sub");
        return `lim_{${extractMathTextFromNode(sub).trim()}} `;
      }

      // Modul / Valoare absoluta | x |
      if (node.classList.contains("vmath-abs-group")) {
        const body = getDirectChild(node, "vmath-abs-body") || node.querySelector(":scope > .vmath-abs-body") || node.querySelector(".vmath-abs-body");
        return `|${extractMathTextFromNode(body).trim()}|`;
      }

      // Functie Factorial n!
      if (node.classList.contains("vmath-fact")) {
        const base = getDirectChild(node, "vmath-fact-base") || node.querySelector(":scope > .vmath-fact-base") || node.querySelector(".vmath-fact-base");
        return `${extractMathTextFromNode(base).trim()}!`;
      }

      // Suma / Integrala
      if (node.classList.contains("vmath-op-group")) {
        const sym = getDirectChild(node, "vmath-op-sym") || node.querySelector(".vmath-op-sym");
        const sub = getDirectChild(node, "vmath-op-sub") || node.querySelector(".vmath-op-sub");
        const sup = getDirectChild(node, "vmath-op-sup") || node.querySelector(".vmath-op-sup");
        return `${extractMathTextFromNode(sym).trim()}_{${extractMathTextFromNode(sub).trim()}}^{${extractMathTextFromNode(sup).trim()}} `;
      }

      let res = "";
      node.childNodes.forEach(child => {
        const isBlock = child.nodeType === Node.ELEMENT_NODE && ["div", "p", "h1", "h2", "h3", "h4", "li", "tr"].includes(child.tagName.toLowerCase());
        if (isBlock && res.length > 0 && !res.endsWith("\n")) {
          res += "\n";
        }
        res += extractMathTextFromNode(child);
        if (isBlock && !res.endsWith("\n")) {
          res += "\n";
        }
      });
      if (["div", "p", "h1", "h2", "h3", "h4", "li", "tr"].includes(node.tagName.toLowerCase())) {
        if (!res.endsWith("\n")) res += "\n";
      }
      return res;
    }
    return "";
  }

  function normalizeTextForMathMatch(str) {
    return (str || "")
      .toLowerCase()
      .replace(/[ăâ]/g, "a")
      .replace(/[șş]/g, "s")
      .replace(/[țţ]/g, "t")
      .replace(/[î]/g, "i")
      .replace(/≠/g, "!=")
      .replace(/≤/g, "<=")
      .replace(/≥/g, ">=")
      .replace(/→/g, "->")
      .replace(/∞/g, "inf")
      .replace(/∈/g, "in")
      .replace(/\s+/g, " ");
  }

  function extractOfficialSteps(solRaw) {
    if (!solRaw) return [];
    const steps = [];
    const regex = /\*\*Pasul\s*(\d+)(?:[^\*:]*:\s*([^\*\r\n]+)\*\*|\s*\(([^\*\r\n\)]+)\)\s*:?\s*\*)/gi;
    let match;
    while ((match = regex.exec(solRaw)) !== null) {
      const stepNum = match[1];
      const stepTitle = (match[2] || match[3] || "").trim().replace(/\.$/, "");
      if (stepTitle) {
        steps.push({
          num: stepNum,
          title: stepTitle
        });
      }
    }
    return steps;
  }


  // =========================================================================
  // SISTEM DE CALCUL MATEMATIC ÎN SPATE (MATH ENGINE) PENTRU VERIFICARE
  // =========================================================================

  const MathEngine = (function() {
    // 1. Expansiune recursivă a fracțiilor LaTeX (\frac{num}{den} -> ((num) / (den)))
    function expandLatexFractions(str) {
      let s = str;
      let idx;
      while ((idx = s.indexOf("\\frac")) !== -1) {
        let i = idx + 5;
        while (i < s.length && /\s/.test(s[i])) i++;
        if (s[i] !== "{") break;
        let depth = 1;
        let j = i + 1;
        while (j < s.length && depth > 0) {
          if (s[j] === "{") depth++;
          else if (s[j] === "}") depth--;
          j++;
        }
        const num = s.substring(i + 1, j - 1);
        while (j < s.length && /\s/.test(s[j])) j++;
        if (s[j] !== "{") break;
        depth = 1;
        let k = j + 1;
        while (k < s.length && depth > 0) {
          if (s[k] === "{") depth++;
          else if (s[k] === "}") depth--;
          k++;
        }
        const den = s.substring(j + 1, k - 1);
        s = s.substring(0, idx) + ` ((${num}) / (${den})) ` + s.substring(k);
      }
      return s;
    }

    // 2. Normalizare radicali, paranteze și operatori speciali
    function expandSqrtAndPowers(str) {
      let s = str
        .replace(/\\left\(/g, "(").replace(/\\right\)/g, ")")
        .replace(/\\left\[/g, "[").replace(/\\right\]/g, "]")
        .replace(/\\left\{/g, "{").replace(/\\right\}/g, "}")
        .replace(/\\cdot/g, "*").replace(/\\times/g, "*")
        .replace(/–|—/g, "-")
        .replace(/,/g, ".")
        .replace(/√\s*\(([^)]+)\)/g, "sqrt($1)")
        .replace(/\\sqrt\s*\{([^}]+)\}/g, "sqrt($1)")
        .replace(/\\sqrt\s*\[([^\]]+)\]\s*\{([^}]+)\}/g, "pow($2, 1/($1))")
        .replace(/\^\{([^}]+)\}/g, "^($1)");
      return s;
    }

    // 3. Tokenizer matematic cu multiplicare implicită (e.g. 2n -> 2*n, n(n+1) -> n*(n+1))
    function tokenize(str) {
      let s = expandLatexFractions(str);
      s = expandSqrtAndPowers(s);

      // Leagă strâns coeficientul de variabilă și putere: 2n^2 -> (2 * (n ^ 2)), 2n -> (2 * n)
      s = s.replace(/\b(\d+(?:\.\d+)?)\s*([a-zA-Z_]\w*)(?:\s*\^\s*(\d+|\([^)]+\)|\{[^}]+\}))?/g, (match, coef, varName, pwr) => {
        if (pwr) {
          return `(${coef} * (${varName} ^ ${pwr}))`;
        }
        return `(${coef} * ${varName})`;
      });

      const tokens = [];
      let i = 0;

      function isAlpha(c) {
        return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || c === '_';
      }
      function isDigit(c) {
        return (c >= '0' && c <= '9') || c === '.';
      }

      while (i < s.length) {
        const c = s[i];
        if (/\s/.test(c)) {
          i++;
          continue;
        }

        if (isDigit(c)) {
          let numStr = "";
          while (i < s.length && (isDigit(s[i]) || s[i] === '.')) {
            numStr += s[i];
            i++;
          }
          tokens.push({ type: "NUMBER", value: parseFloat(numStr), raw: numStr });
          continue;
        }

        if (isAlpha(c) || c === '\\') {
          let ident = "";
          if (c === '\\') i++;
          while (i < s.length && isAlpha(s[i])) {
            ident += s[i];
            i++;
          }
          ident = ident.toLowerCase();
          if (ident === "pi") {
            tokens.push({ type: "CONST", value: Math.PI, name: "pi" });
          } else if (ident === "e" && (i >= s.length || !isAlpha(s[i]))) {
            tokens.push({ type: "CONST", value: Math.E, name: "e" });
          } else if (ident === "infty" || ident === "inf") {
            tokens.push({ type: "CONST", value: Infinity, name: "inf" });
          } else if (["sin", "cos", "tg", "tan", "ctg", "cot", "arctg", "arctan", "ln", "log", "exp", "sqrt", "abs", "pow"].includes(ident)) {
            tokens.push({ type: "FUNC", name: ident });
          } else {
            tokens.push({ type: "VAR", name: ident });
          }
          continue;
        }

        if ("+-*/^!,()[]{}".includes(c)) {
          let op = c;
          if (c === '[' || c === '{') op = '(';
          if (c === ']' || c === '}') op = ')';
          tokens.push({ type: "OP", value: op });
          i++;
          continue;
        }

        i++;
      }

      // Inserare multiplicare implicită între termeni adiacenți
      const expanded = [];
      for (let k = 0; k < tokens.length; k++) {
        const curr = tokens[k];
        expanded.push(curr);
        if (k < tokens.length - 1) {
          const next = tokens[k + 1];
          const canEndPrimary = (curr.type === "NUMBER" || curr.type === "VAR" || curr.type === "CONST" || (curr.type === "OP" && (curr.value === ')' || curr.value === '!')));
          const canStartPrimary = (next.type === "NUMBER" || next.type === "VAR" || next.type === "CONST" || next.type === "FUNC" || (next.type === "OP" && next.value === '('));

          if (canEndPrimary && canStartPrimary) {
            expanded.push({ type: "OP", value: "*" });
          }
        }
      }

      return expanded;
    }

    // 4. Parser recursiv descendent pentru expresii matematice (AST)
    function parse(tokens) {
      let pos = 0;

      function peek() {
        return tokens[pos];
      }
      function consume() {
        return tokens[pos++];
      }

      function parseExpr() {
        let left = parseTerm();
        while (pos < tokens.length) {
          const tok = peek();
          if (tok && tok.type === "OP" && (tok.value === '+' || tok.value === '-')) {
            consume();
            const right = parseTerm();
            left = { type: "BIN_OP", op: tok.value, left, right };
          } else {
            break;
          }
        }
        return left;
      }

      function parseTerm() {
        let left = parsePower();
        while (pos < tokens.length) {
          const tok = peek();
          if (tok && tok.type === "OP" && (tok.value === '*' || tok.value === '/')) {
            consume();
            const right = parsePower();
            left = { type: "BIN_OP", op: tok.value, left, right };
          } else {
            break;
          }
        }
        return left;
      }

      function parsePower() {
        let left = parseUnary();
        const tok = peek();
        if (tok && tok.type === "OP" && tok.value === '^') {
          consume();
          const right = parsePower();
          return { type: "BIN_OP", op: "^", left, right };
        }
        return left;
      }

      function parseUnary() {
        const tok = peek();
        if (tok && tok.type === "OP" && (tok.value === '-' || tok.value === '+')) {
          consume();
          const arg = parseUnary();
          return { type: "UNARY_OP", op: tok.value, arg };
        }
        return parsePostfix();
      }

      function parsePostfix() {
        let expr = parsePrimary();
        while (pos < tokens.length) {
          const tok = peek();
          if (tok && tok.type === "OP" && tok.value === '!') {
            consume();
            expr = { type: "POSTFIX_OP", op: "!", arg: expr };
          } else {
            break;
          }
        }
        return expr;
      }

      function parsePrimary() {
        const tok = consume();
        if (!tok) return { type: "NUMBER", value: 0 };

        if (tok.type === "NUMBER") return { type: "NUMBER", value: tok.value };
        if (tok.type === "CONST") return { type: "CONST", value: tok.value, name: tok.name };
        if (tok.type === "VAR") return { type: "VAR", name: tok.name };
        if (tok.type === "FUNC") {
          const next = peek();
          if (next && next.type === "OP" && next.value === '(') {
            consume();
            const arg = parseExpr();
            if (peek() && peek().type === "OP" && peek().value === ')') {
              consume();
            }
            return { type: "FUNC_CALL", name: tok.name, arg };
          }
          const arg = parsePower();
          return { type: "FUNC_CALL", name: tok.name, arg };
        }
        if (tok.type === "OP" && tok.value === '(') {
          const inner = parseExpr();
          if (peek() && peek().type === "OP" && peek().value === ')') {
            consume();
          }
          return inner;
        }

        return { type: "NUMBER", value: 0 };
      }

      return parseExpr();
    }

    // 5. Calcul factorial / funcția gamma
    function gammaFact(n) {
      if (n < 0) return NaN;
      if (n === 0 || n === 1) return 1;
      if (n <= 15 && Math.floor(n) === n) {
        let res = 1;
        for (let k = 2; k <= n; k++) res *= k;
        return res;
      }
      return Math.sqrt(2 * Math.PI * n) * Math.pow(n / Math.E, n);
    }

    // 6. Evaluator de noduri AST
    function evalAST(node, vars = {}) {
      if (!node) return 0;
      switch (node.type) {
        case "NUMBER":
        case "CONST":
          return node.value;
        case "VAR":
          if (vars[node.name] !== undefined) return vars[node.name];
          if (node.name === "n" && vars.n !== undefined) return vars.n;
          if (node.name === "x" && vars.x !== undefined) return vars.x;
          if (node.name === "y" && vars.y !== undefined) return vars.y;
          if (node.name === "z" && vars.z !== undefined) return vars.z;
          return 1;
        case "BIN_OP": {
          const l = evalAST(node.left, vars);
          const r = evalAST(node.right, vars);
          if (node.op === '+') return l + r;
          if (node.op === '-') return l - r;
          if (node.op === '*') return l * r;
          if (node.op === '/') return r === 0 ? (l >= 0 ? Infinity : -Infinity) : l / r;
          if (node.op === '^') return Math.pow(l, r);
          return 0;
        }
        case "UNARY_OP": {
          const a = evalAST(node.arg, vars);
          return node.op === '-' ? -a : a;
        }
        case "POSTFIX_OP": {
          const a = evalAST(node.arg, vars);
          return gammaFact(a);
        }
        case "FUNC_CALL": {
          const a = evalAST(node.arg, vars);
          switch (node.name) {
            case "sin": return Math.sin(a);
            case "cos": return Math.cos(a);
            case "tg":
            case "tan": return Math.tan(a);
            case "ctg":
            case "cot": return 1 / Math.tan(a);
            case "arctg":
            case "arctan": return Math.atan(a);
            case "ln":
            case "log": return a <= 0 ? -Infinity : Math.log(a);
            case "exp": return Math.exp(a);
            case "sqrt": return a < 0 ? NaN : Math.sqrt(a);
            case "abs": return Math.abs(a);
            default: return a;
          }
        }
      }
      return 0;
    }

    // 7. Evaluare numerică de limită la infinit cu eșantionare asimptotică progresivă
    function evalLimit(ast, varName = "n") {
      const n1 = 1e4;
      const n2 = 1e6;
      const n3 = 1e8;

      const v1 = evalAST(ast, { [varName]: n1 });
      const v2 = evalAST(ast, { [varName]: n2 });
      const v3 = evalAST(ast, { [varName]: n3 });

      if (isNaN(v3)) {
        if (!isNaN(v2)) return v2;
        if (!isNaN(v1)) return v1;
        return null;
      }

      if (!isFinite(v3)) {
        return v3;
      }

      // Detectam limita finita si eliminam micro-erorile reziduale floating-point (ex: 2.08e-14 -> 0)
      if (Math.abs(v3 - v2) < 1e-4) {
        if (Math.abs(v3) < 1e-6) return 0;
        return Number(v3.toFixed(6));
      }
      const L = (v3 * n3 - v2 * n2) / (n3 - n2);
      if (isFinite(L)) {
        if (Math.abs(L) < 1e-6) return 0;
        return Number(L.toFixed(6));
      }
      return Number(v3.toFixed(6));
    }

    function parseNerdamerValue(nObj) {
      if (!nObj) return null;
      try {
        let txt = nObj.text().trim();
        // Daca contine litere (sin, cos, n, etc.), este inca o expresie simbolica neevaluata
        if (/[a-zA-Z]/.test(txt)) {
          try {
            txt = nObj.text('decimals').trim();
            if (/[a-zA-Z]/.test(txt)) return null;
          } catch (_) {
            return null;
          }
        }
        // Fractie simpla numerica (ex: 1/2, -3/4)
        if (/^-?\s*\d+\s*\/\s*\d+$/.test(txt)) {
          const p = txt.split("/");
          const val = parseFloat(p[0]) / parseFloat(p[1]);
          return (!isNaN(val) && isFinite(val)) ? val : null;
        }
        // Numar intreg sau zecimal
        if (/^-?\s*\d+(?:\.\d+)?$/.test(txt)) {
          const val = parseFloat(txt);
          return (!isNaN(val) && isFinite(val)) ? val : null;
        }
        return null;
      } catch (_) {
        return null;
      }
    }

    function toCanonicalMath(str) {
      let s = (str || "").trim();
      s = s.replace(/[\u200B\uFEFF]/g, "");
      s = s.replace(/\\cdot|\\times|\u00B7/g, "*");
      s = s.replace(/\\left|\\right/g, "");
      s = expandLatexFractions(s);

      // Expand radicale de ordin n \sqrt[k]{A}
      let nthIdx;
      while ((nthIdx = s.indexOf("\\sqrt[")) !== -1) {
        const closeBracket = s.indexOf("]", nthIdx);
        if (closeBracket === -1) break;
        const deg = s.substring(nthIdx + 6, closeBracket).trim();
        let openBrace = closeBracket + 1;
        while (openBrace < s.length && /\s/.test(s[openBrace])) openBrace++;
        if (s[openBrace] !== "{") break;
        let depth = 1;
        let j = openBrace + 1;
        while (j < s.length && depth > 0) {
          if (s[j] === "{") depth++;
          else if (s[j] === "}") depth--;
          j++;
        }
        if (depth !== 0) break;
        const body = s.substring(openBrace + 1, j - 1);
        s = s.substring(0, nthIdx) + `((${body}) ^ (1 / (${deg})))` + s.substring(j);
      }

      // Expand radical simplu \sqrt{A}
      let sqrtIdx;
      while ((sqrtIdx = s.indexOf("\\sqrt{")) !== -1) {
        let depth = 1;
        let j = sqrtIdx + 6;
        while (j < s.length && depth > 0) {
          if (s[j] === "{") depth++;
          else if (s[j] === "}") depth--;
          j++;
        }
        if (depth !== 0) break;
        const body = s.substring(sqrtIdx + 6, j - 1);
        s = s.substring(0, sqrtIdx) + `sqrt(${body})` + s.substring(j);
      }

      s = s.replace(/√\s*\(([^)]+)\)/g, "sqrt($1)");
      s = s.replace(/\^\{([^}]+)\}/g, "^($1)");

      // Multiplicare 2n -> (2 * n)
      s = s.replace(/\b(\d+(?:\.\d+)?)\s*([a-zA-Z_]\w*)(?:\s*\^\s*(\d+|\([^)]+\)))?/g, (m, c, v, p) => {
        return p ? `(${c} * (${v} ^ ${p}))` : `(${c} * ${v})`;
      });

      s = s.replace(/\\sin\b/g, "sin")
           .replace(/\\cos\b/g, "cos")
           .replace(/\\tan\b|\\tg\b/g, "tan")
           .replace(/\\cot\b|\\ctg\b/g, "cot")
           .replace(/\\ln\b/g, "ln")
           .replace(/\\exp\b/g, "exp")
           .replace(/\\sqrt\b/g, "sqrt")
           .replace(/\\arctan\b|\\arctg\b/g, "arctan")
           .replace(/\\arcsin\b/g, "arcsin")
           .replace(/\\arccos\b/g, "arccos");

      s = s.replace(/\)\s*\(/g, ") * (");
      s = s.replace(/([0-9\)])\s*([a-zA-Z_])/g, "$1 * $2");

      const funcs = ["sin", "cos", "tan", "tg", "cot", "ctg", "ln", "exp", "sqrt", "arctan", "arctg", "arcsin", "arccos"];

      s = s.replace(/\b([a-zA-Z_]\w*)\s*\(/g, (m, id) => {
        return funcs.includes(id) ? `${id}(` : `${id} * (`;
      });

      s = s.replace(/\b([a-zA-Z_]\w*)\s+([a-zA-Z_]\w*)\b/g, (m, w1, w2) => {
        return `${w1} * ${w2}`;
      });

      return s;
    }

    function parseString(str) {
      const tokens = tokenize(str);
      return parse(tokens);
    }

    function evaluate(str, vars = {}) {
      if (!str) return null;
      try {
        const ast = parseString(str);
        const val = evalAST(ast, vars);
        if (typeof val === "number" && !isNaN(val)) return val;
      } catch (_) {}

      if (typeof window !== "undefined" && window.nerdamer) {
        try {
          const canon = toCanonicalMath(str);
          const nObj = window.nerdamer(canon, vars);
          const val = parseNerdamerValue(nObj);
          if (val !== null) return val;
        } catch (_) {}
      }

      return null;
    }

    function evaluateLimit(str, varName = "n") {
      if (!str) return null;
      const clean = String(str).replace(/(?:\\?lim|limita)(?:_\{[^}]*\}|_[a-zA-Z0-9\->\s]+)?/gi, "").trim();

      // 1. Evaluare asimptotica numerica robusta prin AST
      let numLim = null;
      try {
        const ast = parseString(clean);
        const val = evalLimit(ast, varName);
        if (typeof val === "number" && !isNaN(val)) {
          numLim = val;
        }
      } catch (_) {}

      // 2. Evaluare Nerdamer daca este disponibil
      if (typeof window !== "undefined" && window.nerdamer) {
        try {
          const canon = toCanonicalMath(clean);

          // Testam substitutie t = 1/n -> 0 (evita bug-urile de infinit ale lui Nerdamer)
          try {
            const subst = canon.replace(new RegExp(`\\b${varName}\\b`, 'g'), `(1/t)`);
            const limSub = window.nerdamer(`limit(${subst}, t, 0)`);
            const valSub = parseNerdamerValue(limSub);
            if (valSub !== null) {
              if (numLim === null || Math.abs(valSub - numLim) < 0.05) {
                return valSub;
              }
            }
          } catch (_) {}

          // Incercam limita directa Nerdamer la infinit
          try {
            const lim = window.nerdamer(`limit(${canon}, ${varName}, Infinity)`);
            const val = parseNerdamerValue(lim);
            if (val !== null) {
              if (numLim === null || Math.abs(val - numLim) < 0.05) {
                return val;
              }
            }
          } catch (_) {}
        } catch (_) {}
      }

      if (numLim !== null) return numLim;
      return null;
    }

    function checkIdentity(strA, strB, varName = "n", points = [5, 10, 20, 50, 100]) {
      if (typeof window !== "undefined" && window.nerdamer) {
        try {
          const cA = toCanonicalMath(strA);
          const cB = toCanonicalMath(strB);
          const diff = window.nerdamer(`simplify((${cA}) - (${cB}))`).text();
          if (diff === '0' || diff === '0/1') {
            return { identical: true };
          }
        } catch (_) {}
      }

      // Fallback la eșantionare numerică
      try {
        const astA = parseString(strA);
        const astB = parseString(strB);
        for (const p of points) {
          const vA = evalAST(astA, { [varName]: p });
          const vB = evalAST(astB, { [varName]: p });
          if (isNaN(vA) || isNaN(vB)) continue;
          if (Math.abs(vA - vB) > 0.005) {
            return { identical: false, p, vA, vB };
          }
        }
        return { identical: true };
      } catch (_) {
        return { identical: true };
      }
    }

    return {
      tokenize,
      parse: parseString,
      eval: evaluate,
      evalLimit: evaluateLimit,
      checkIdentity,
      toCanonical: toCanonicalMath
    };
  })();

  window.MathEngine = MathEngine;

  function convertFractions(str) {
    let s = str;
    let changed = true;
    let it = 0;
    while (changed && it < 15) {
      changed = false;
      it++;
      for (let i = 0; i < s.length; i++) {
        if (s[i] === '(') {
          let depth = 1;
          let slashIdx = -1;
          let j = i + 1;
          while (j < s.length && depth > 0) {
            if (s[j] === '(') depth++;
            else if (s[j] === ')') depth--;
            else if (s[j] === '/' && depth === 1) {
              slashIdx = j;
            }
            j++;
          }
          if (depth === 0 && slashIdx !== -1) {
            let num = s.substring(i + 1, slashIdx).trim();
            let den = s.substring(slashIdx + 1, j - 1).trim();
            num = convertFractions(num);
            den = convertFractions(den);
            s = s.substring(0, i) + `\\frac{${num}}{${den}}` + s.substring(j);
            changed = true;
            break;
          }
        }
      }
    }
    s = s.replace(/\((\\frac\{[^{}]+\}\{[^{}]+\})\)/g, "$1");
    s = s.replace(/\\frac\{\s*\(([\s\S]+?)\)\s*\}\{/g, "\\frac{$1}{");
    s = s.replace(/\\frac\{([\s\S]+?)\}\{\s*\(([\s\S]+?)\)\s*\}/g, "\\frac{$1}{$2}");
    s = s.replace(/\{(?:\s*\(\s*([a-zA-Z0-9_]+)\s*\)\s*)\}/g, "{$1}");
    s = s.replace(/\(\s*([a-zA-Z0-9_]+)\s*\)/g, "$1");
    return s;
  }

  // Helper pentru formatare LaTeX vizuala frumoasa (KaTeX)
  function formatMathForDisplay(expr) {
    if (!expr) return "";
    let s = String(expr).trim();
    s = convertFractions(s);

    // Normalizare lim
    s = s.replace(/(?:\\?lim|limita)(?:_\{([^}]+)\}|_([a-zA-Z0-9\->\\infty\s]+))?/gi, (m, sub1, sub2) => {
      let sub = sub1 || sub2 || "n \\to \\infty";
      sub = sub.replace(/->|\\->/g, "\\to ").replace(/\binf\b/g, "\\infty ");
      return `\\lim_{${sub.trim()}} `;
    });

    // Functii matematice standard
    s = s.replace(/\b(sin|cos|tan|tg|ctg|cot|ln|exp|arcsin|arccos|arctan|arctg)\b/g, "\\$1 ");
    s = s.replace(/\\(tg|arctg)\b/g, "\\tan ");
    s = s.replace(/\\ctg\b/g, "\\cot ");

    // Radicali
    s = s.replace(/√\s*\(([^)]+)\)/g, "\\sqrt{$1}");
    s = s.replace(/sqrt\s*\(([^)]+)\)/g, "\\sqrt{$1}");

    // Variabile cu indici (asiguram a_n cu indice n, nu an sau a*n)
    s = s.replace(/\b(?:a_n|an)\b/g, "a_n");
    s = s.replace(/\b(?:x_n|xn)\b/g, "x_n");

    // Inmultire
    s = s.replace(/\s*\*\s*/g, " \\cdot ");

    return s;
  }

  function formatLimitVal(v) {
    if (v === null || v === undefined) return "?";
    if (!isFinite(v)) return v > 0 ? "\\infty" : "-\\infty";
    if (Math.abs(v - 0.5) < 1e-4) return "\\frac{1}{2}";
    if (Math.abs(v + 0.5) < 1e-4) return "-\\frac{1}{2}";
    if (Math.abs(v - 0.25) < 1e-4) return "\\frac{1}{4}";
    if (Math.abs(v - 0.75) < 1e-4) return "\\frac{3}{4}";
    if (Math.abs(v - 0.3333) < 1e-3) return "\\frac{1}{3}";
    if (Math.abs(v - 0.6667) < 1e-3) return "\\frac{2}{3}";
    if (Math.abs(v - Math.round(v)) < 1e-4) return String(Math.round(v));
    return String(Number(v.toFixed(3)));
  }

  // Diagnostic contextual precis bazat pe AST si reguli de analiza matematica:
  // Identifica exact greseala pas cu pas (argumente modificate, limite fundamentale gresite, semne, numitori)
  function findStepDiagnostic(left, right, leftExpr, rightExpr, vL, vR, defTerm) {
    function cleanForAST(str) {
      if (!str) return "";
      let s = String(str).trim();
      s = s.replace(/[\u200B\uFEFF]/g, "");
      s = s.replace(/(?:\\?lim|limita)(?:_\{[^}]*\}|_[a-zA-Z0-9\->\\infty\s]+)?/gi, " ");
      return s.trim();
    }

    let sLeft = cleanForAST(leftExpr || left || "");
    let sRight = cleanForAST(rightExpr || right || "");

    if (defTerm) {
      const defClean = cleanForAST(defTerm);
      sLeft = sLeft.replace(/\b(?:a_n|an)\b/g, `(${defClean})`);
      sRight = sRight.replace(/\b(?:a_n|an)\b/g, `(${defClean})`);
    }

    let astL = null;
    let astR = null;
    try { astL = MathEngine.parse(sLeft); } catch (_) {}
    try { astR = MathEngine.parse(sRight); } catch (_) {}

    function astToLatex(node) {
      if (!node) return "";
      switch (node.type) {
        case "NUMBER": {
          const val = node.value;
          if (Math.abs(val - Math.round(val)) < 1e-6) return String(Math.round(val));
          return String(Number(val.toFixed(4)));
        }
        case "CONST": {
          if (node.name === "pi") return "\\pi";
          if (node.name === "e") return "e";
          if (node.name === "inf") return "\\infty";
          return node.name;
        }
        case "VAR": {
          if (node.name === "an" || node.name === "a_n") return "a_n";
          if (node.name === "xn" || node.name === "x_n") return "x_n";
          return node.name;
        }
        case "FUNC_CALL": {
          const fn = node.name === "tg" ? "tan" : (node.name === "ctg" ? "cot" : (node.name === "arctg" ? "arctan" : node.name));
          return `\\${fn}\\left(${astToLatex(node.arg)}\\right)`;
        }
        case "BIN_OP": {
          const l = astToLatex(node.left);
          const r = astToLatex(node.right);
          if (node.op === '/') return `\\frac{${l}}{${r}}`;
          if (node.op === '*') {
            if (node.left.type === "NUMBER" && (node.right.type === "VAR" || node.right.type === "FUNC_CALL")) return `${l}${r}`;
            return `${l} \\cdot ${r}`;
          }
          if (node.op === '^') {
            const base = (node.left.type === "BIN_OP" || node.left.type === "UNARY_OP") ? `\\left(${l}\\right)` : l;
            return `{${base}}^{${r}}`;
          }
          if (node.op === '+') return `${l} + ${r}`;
          if (node.op === '-') {
            const rStr = (node.right.type === "BIN_OP" && (node.right.op === '+' || node.right.op === '-')) ? `\\left(${r}\\right)` : r;
            return `${l} - ${rStr}`;
          }
          return `${l} ${node.op} ${r}`;
        }
        case "UNARY_OP": return `${node.op}${astToLatex(node.arg)}`;
        case "POSTFIX_OP": return `${astToLatex(node.arg)}!`;
      }
      return "";
    }

    function collectNodes(node, predicate) {
      const list = [];
      function walk(n) {
        if (!n) return;
        if (predicate(n)) list.push(n);
        if (n.left) walk(n.left);
        if (n.right) walk(n.right);
        if (n.arg) walk(n.arg);
      }
      walk(node);
      return list;
    }

    // 1. Schimbare de argument la functii (sin, cos, tan, tg, ctg, cot, ln, exp, sqrt, arctan)
    if (astL && astR) {
      const funcsL = collectNodes(astL, n => n.type === "FUNC_CALL");
      const funcsR = collectNodes(astR, n => n.type === "FUNC_CALL");
      for (let fL of funcsL) {
        for (let fR of funcsR) {
          if (fL.name === fR.name && fL.arg && fR.arg) {
            const argLStr = astToLatex(fL.arg);
            const argRStr = astToLatex(fR.arg);
            const id = MathEngine.checkIdentity(argLStr, argRStr, "n");
            if (!id.identical) {
              const fnDisp = fL.name === "tg" ? "tan" : (fL.name === "ctg" ? "cot" : fL.name);
              return `Ai schimbat ce se află în interiorul funcției <strong>${fnDisp}</strong>: în loc de \\(\\${fnDisp}\\left(${formatMathForDisplay(argLStr)}\\right)\\), ai scris \\(\\${fnDisp}\\left(${formatMathForDisplay(argRStr)}\\right)\\). Din acest motiv, calculul tău a devenit greșit.`;
            }
          }
        }
      }
    }

    // 2. Aplicare eronata a limitelor fundamentale remarcabile:
    // a) lim_{u -> 0} sin(u) / u = 1 (sau tg, arcsin)
    if (astL) {
      const trigFracs = collectNodes(astL, n => {
        if (n.type === "BIN_OP" && n.op === '/') {
          const num = n.left;
          if (num && num.type === "FUNC_CALL" && ["sin", "tan", "tg", "arcsin", "arctg"].includes(num.name)) return true;
        }
        return false;
      });
      for (let tf of trigFracs) {
        const uNode = tf.left.arg;
        const vNode = tf.right;
        const uStr = astToLatex(uNode);
        const vStr = astToLatex(vNode);
        const idUV = MathEngine.checkIdentity(uStr, vStr, "n");
        if (!idUV.identical) {
          const fnDisp = tf.left.name === "tg" ? "tan" : (tf.left.name === "arctg" ? "arctan" : tf.left.name);
          const ratioVal = MathEngine.evalLimit(`\\frac{\\${fnDisp}(${uStr})}{${vStr}}`, "n");
          let ratioDisplay = ratioVal !== null ? `${Number(ratioVal.toFixed(3))}` : "o valoare diferită de 1";
          if (ratioVal !== null && Math.abs(ratioVal - 0.5) < 1e-4) ratioDisplay = "\\frac{1}{2}";
          return `Ai presupus că fracția \\(\\frac{\\${fnDisp}\\left(${formatMathForDisplay(uStr)}\\right)}{${formatMathForDisplay(vStr)}}\\) tinde la $1$. Regula \\(\\lim_{u \\to 0} \\frac{\\${fnDisp} u}{u} = 1\\) funcționează <strong>doar dacă ce este în interiorul funcției este exact la fel cu numitorul</strong>! La tine, sus ai \\(${formatMathForDisplay(uStr)}\\), iar jos ai \\(${formatMathForDisplay(vStr)}\\), deci limita corectă a acestei fracții este <strong>$${ratioDisplay}$</strong>, nu $1$.`;
        }
      }

      // b) lim_{u -> 0} ln(1 + u) / u = 1
      const lnFracs = collectNodes(astL, n => {
        if (n.type === "BIN_OP" && n.op === '/') {
          const num = n.left;
          if (num && num.type === "FUNC_CALL" && (num.name === "ln" || num.name === "log")) return true;
        }
        return false;
      });
      for (let lf of lnFracs) {
        const lnArg = lf.left.arg;
        const vNode = lf.right;
        let uNode = null;
        if (lnArg && lnArg.type === "BIN_OP" && lnArg.op === '+') {
          if (lnArg.left.type === "NUMBER" && lnArg.left.value === 1) uNode = lnArg.right;
          else if (lnArg.right.type === "NUMBER" && lnArg.right.value === 1) uNode = lnArg.left;
        }
        if (uNode) {
          const uStr = astToLatex(uNode);
          const vStr = astToLatex(vNode);
          const idUV = MathEngine.checkIdentity(uStr, vStr, "n");
          if (!idUV.identical) {
            return `Ai presupus că fracția cu logaritm tinde la $1$. Regula \\(\\lim_{u \\to 0} \\frac{\\ln(1 + u)}{u} = 1\\) cere ca termenul adunat la $1$ să fie exact la fel cu numitorul! La tine, sus ai \\(${formatMathForDisplay(uStr)}\\), iar jos la numitor ai \\(${formatMathForDisplay(vStr)}\\).`;
          }
        }
      }
    }

    // 3. Modificare numitor / numărător la fracție
    if (astL && astR) {
      const fracsL = collectNodes(astL, n => n.type === "BIN_OP" && n.op === '/');
      const fracsR = collectNodes(astR, n => n.type === "BIN_OP" && n.op === '/');
      for (let fL of fracsL) {
        for (let fR of fracsR) {
          const numLStr = astToLatex(fL.left);
          const numRStr = astToLatex(fR.left);
          const denLStr = astToLatex(fL.right);
          const denRStr = astToLatex(fR.right);
          const idNum = MathEngine.checkIdentity(numLStr, numRStr, "n");
          const idDen = MathEngine.checkIdentity(denLStr, denRStr, "n");
          if (idNum.identical && !idDen.identical) {
            return `Ai schimbat numitorul (partea de jos a fracției): trebuia să fie \\(${formatMathForDisplay(denLStr)}\\), dar ai scris \\(${formatMathForDisplay(denRStr)}\\).`;
          }
          if (!idNum.identical && idDen.identical) {
            return `Ai schimbat numărătorul (partea de sus a fracției): trebuia să fie \\(${formatMathForDisplay(numLStr)}\\), dar ai scris \\(${formatMathForDisplay(numRStr)}\\).`;
          }
        }
      }
    }

    // 4. Eroare de semn (+ in loc de - sau invers)
    if (astL && astR && astL.type === "BIN_OP" && astR.type === "BIN_OP") {
      if ((astL.op === '-' && astR.op === '+') || (astL.op === '+' && astR.op === '-')) {
        const idLeft = MathEngine.checkIdentity(astToLatex(astL.left), astToLatex(astR.left), "n");
        const idRight = MathEngine.checkIdentity(astToLatex(astL.right), astToLatex(astR.right), "n");
        if (idLeft.identical && idRight.identical) {
          return `Ai greșit semnul: ai pus <strong>${astR.op}</strong> în loc de <strong>${astL.op}</strong> între termeni.`;
        }
      }
    }
    const hasPlusL = sLeft.includes("+");
    const hasMinusL = sLeft.includes("-");
    const hasPlusR = sRight.includes("+");
    const hasMinusR = sRight.includes("-");
    if ((hasPlusL && !hasPlusR && hasMinusR) || (hasMinusL && !hasMinusR && hasPlusR)) {
      return `Ai greșit semnul: ai pus <strong>${hasPlusR ? '+' : '-'}</strong> în loc de <strong>${hasPlusL ? '+' : '-'}</strong>.`;
    }

    // 5. Calcul elementar incorect (cand cel putin una din parti este pur numerica/aritmetica)
    if (vL !== null && vR !== null) {
      const isNumL = !/[a-zA-Z_]/.test(sLeft);
      const isNumR = !/[a-zA-Z_]/.test(sRight);
      if (isNumL || isNumR) {
        const vLDisp = formatLimitVal(vL);
        const vRDisp = formatLimitVal(vR);
        return `Greșeală simplă de calcul: operația \\(${formatMathForDisplay(sLeft)}\\) dă <strong>$${vLDisp}$</strong>, dar ai scris <strong>$${vRDisp}$</strong>.`;
      }
    }

    // 6. Raport constant omis (factor de 2, 1/2, etc.)
    if (vL !== null && vR !== null && vL !== 0) {
      const ratio = vR / vL;
      if (Math.abs(ratio - 2) < 1e-3) {
        return `Rezultatul obținut este de 2 ori mai mare decât ar trebui (ai pierdut un factor de $2$ la numitor). Limita corectă este <strong>$${formatLimitVal(vL)}$</strong>, nu <strong>$${formatLimitVal(vR)}$</strong>.`;
      }
      if (Math.abs(ratio - 0.5) < 1e-3) {
        return `Ai împărțit greșit la 2 (ai omis un factor de $2$ la numărător). Limita corectă este <strong>$${formatLimitVal(vL)}$</strong>, nu <strong>$${formatLimitVal(vR)}$</strong>.`;
      }
      if (Math.abs(ratio + 1) < 1e-3) {
        return `Rezultatul are semnul opus (+ în loc de - sau invers): trebuia să fie <strong>$${formatLimitVal(vL)}$</strong>, dar ai obținut <strong>$${formatLimitVal(vR)}$</strong>.`;
      }
    }

    // 7. Fallback informativ clar
    if (vL !== null && vR !== null) {
      const vLDisp = formatLimitVal(vL);
      const vRDisp = formatLimitVal(vR);
      return `Rezultatul corect este <strong>$${vLDisp}$</strong>, dar din calculele tale a ieșit <strong>$${vRDisp}$</strong>.`;
    }

    return "Partea din stânga nu este egală cu partea din dreapta.";
  }

  // Extrage limita oficiala calculata a exercitiului din barem (sampleSolution)
  function extractOfficialLimit(sol) {
    if (!sol) return null;
    const displayMathMatches = [...sol.matchAll(/\$\$([^\$]+)\$\$/g)];
    let lastLimEq = null;
    for (const dm of displayMathMatches) {
      const inner = dm[1].trim();
      if (/(?:\\lim|L\s*=)/.test(inner)) {
        lastLimEq = inner;
      }
    }

    if (lastLimEq) {
      const parts = lastLimEq.split(/(?<![!<>≠≤≥])=(?![=<>])/g).map(p => p.trim());
      if (parts.length > 0) {
        const last = parts[parts.length - 1].replace(/[\$\*\.]/g, "").trim();
        const num = MathEngine.eval(last);
        if (num !== null) {
          return { raw: last, num };
        }
      }
    }

    const neqMatch = sol.match(/\\lim(?:_\{[^}]+\})?\s*(?:a_n|x_n)?\s*=\s*([^\\\$]+?)\s*\\neq\s*0/i);
    if (neqMatch) {
      const raw = neqMatch[1].replace(/[\$\*\.]/g, "").trim();
      const num = MathEngine.eval(raw);
      if (num !== null) return { raw, num };
    }

    const lMatch = sol.match(/(?<![a-zA-Z])L\s*=\s*(?:\\lim[^\n=]+=)?\s*([^\s\$\n,]+)/i);
    if (lMatch) {
      const raw = lMatch[1].replace(/[\$\*\.]/g, "").trim();
      const num = MathEngine.eval(raw);
      if (num !== null) return { raw, num };
    }

    return null;
  }

  // Verificare completa in fundal a calculelor studentului prin MathEngine
  function verifyStudentCalculations(cleanStudent, ex) {
    const errors = [];
    const solRaw = ex ? (ex.sampleSolution || "") : "";
    const stmtRaw = ex ? (ex.statement || "") : "";

    const cleaned = (cleanStudent || "").replace(/[\u200B\uFEFF]/g, "");

    // Asiguram separarea clara a randurilor / ecuatiilor chiar daca au fost lipite fara newline
    let preprocessed = cleaned
      .replace(/;\s*/g, "\n")
      .replace(/([^\s=\n\r!<>≠≤≥\\])\s*(?=(?:\\lim|lim)(?:_|\b|\s*\{))/gi, "$1\n");
    const lines = preprocessed.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
    const definitions = {};

    let studentCalculatedLimit = null;

    // Extragem expresia termenului general oficial din enunt pentru comparatie de integritate
    let statementGeneralTerm = null;
    const sumMatch = stmtRaw.match(/\\sum(?:_\{[^}]+\})?(?:\^\{[^}]+\})?\s*(?:\\left\()?\s*([^$\n\r]+?)(?:\\right\))?(?:\$\$|\$|$)/);
    if (sumMatch) {
      let raw = sumMatch[1].trim();
      if (raw.startsWith("(") && raw.endsWith(")")) raw = raw.slice(1, -1).trim();
      if (raw.startsWith("\\left(") && raw.endsWith("\\right)")) raw = raw.slice(7, -7).trim();
      statementGeneralTerm = raw;
    }

    for (const line of lines) {
      const cleanNoImplies = line.replace(/(=>|\\implies|\\Longrightarrow|\\Rightarrow|\\iff|\\Leftrightarrow|\bdeci\b|\brezulta\b)[\s\S]*/i, "").trim();
      const parts = cleanNoImplies.split(/(?<![!<>≠≤≥])=(?![=<>])/g).map(p => p.trim()).filter(p => p.length > 0);

      if (parts.length >= 2) {
        // Daca linia este o definitie directa, ex: a_n = ... sau an = ...
        const isDef = /^([a-zA-Z](?:_[a-zA-Z0-9]+)?|[a-zA-Z_]\w*)$/.test(parts[0]) && !/(?:lim|limita)/i.test(parts[0]);
        if (isDef && parts.length === 2) {
          const varName = parts[0] === "an" ? "a_n" : parts[0];
          definitions[varName] = parts[1];
          definitions[parts[0]] = parts[1];

          // Verificam daca definitia studentului a_n corespunde cu enuntul exercitiului
          if (varName === "a_n" && statementGeneralTerm) {
            const identCheck = MathEngine.checkIdentity(parts[1], statementGeneralTerm, "n");
            if (!identCheck.identical) {
              errors.push({
                type: "STATEMENT_ALTERATION",
                message: `<strong>Eroare de transcriere a enunțului:</strong> În enunțul problemei termenul general este:
                  <div class="my-2 p-2 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-rose-300 dark:border-rose-800 text-center font-sans shadow-xs overflow-x-auto select-all">
                    $$a_n = ${formatMathForDisplay(statementGeneralTerm)}$$
                  </div>
                  dar tu ai scris în caiet:
                  <div class="my-2 p-2 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-rose-300 dark:border-rose-800 text-center font-sans shadow-xs overflow-x-auto select-all">
                    $$a_n = ${formatMathForDisplay(parts[1])}$$
                  </div>
                  Calculele tale pornesc de la o expresie modificată față de enunțul oficial!`
              });
            }
          }
          continue;
        }

        for (let i = 0; i < parts.length - 1; i++) {
          let left = parts[i];
          let right = parts[i + 1];

          const neqIdxL = left.search(/(!=|≠|\\neq)/);
          if (neqIdxL !== -1) {
            left = left.substring(0, neqIdxL).trim();
          }

          const neqIdxR = right.search(/(!=|≠|\\neq)/);
          if (neqIdxR !== -1) {
            right = right.substring(0, neqIdxR).trim();
          }

          if (/^([a-zA-Z](?:_[a-zA-Z0-9]+)?|[a-zA-Z_]\w*)$/.test(left)) {
            continue;
          }

          const isLeftLim = /(?:lim|limita)/i.test(left);
          const isRightLim = /(?:lim|limita)/i.test(right);

          // Cazul 1: Limita = Limita
          if (isLeftLim && isRightLim) {
            let leftExpr = left;
            let rightExpr = right;
            const defTerm = definitions["a_n"] || definitions["an"] || statementGeneralTerm;
            if (defTerm) {
              leftExpr = leftExpr.replace(/\b(?:a_n|an)\b/g, `(${defTerm})`);
              rightExpr = rightExpr.replace(/\b(?:a_n|an)\b/g, `(${defTerm})`);
            }

            const vL = MathEngine.evalLimit(leftExpr, "n");
            const vR = MathEngine.evalLimit(rightExpr, "n");
            if (vL !== null && vR !== null && Math.abs(vL - vR) > 0.005) {
              const diag = findStepDiagnostic(left, right, leftExpr, rightExpr, vL, vR, defTerm);
              errors.push({
                type: "LIMIT_CALC_ERROR",
                message: `<strong>Eroare de rescriere la limită:</strong> Pasul scris în caiet:
                  <div class="my-2 p-2 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-rose-300 dark:border-rose-800 text-center font-sans shadow-xs overflow-x-auto select-all">
                    $$${formatMathForDisplay(left)} = ${formatMathForDisplay(right)}$$
                  </div>
                  Acest pas este incorect: membrul stâng tinde la <strong>$${formatLimitVal(vL)}$</strong>, pe când membrul drept tinde la <strong>$${formatLimitVal(vR)}$</strong>.
                  <div class="mt-2.5 pt-2 border-t border-rose-200/80 dark:border-rose-900/60 text-xs text-rose-950 dark:text-rose-100 flex items-start gap-1.5 font-medium leading-relaxed">
                    <span class="text-sm leading-none shrink-0 mt-0.5">🔍</span>
                    <div>
                      <span class="font-bold text-rose-700 dark:text-rose-300">Unde este greșeala exactă:</span> ${diag}
                    </div>
                  </div>`
              });
            }
          }
          // Cazul 2: Limita stanga = Membru drept (fie expresie cu n, fie constanta/aritmetica)
          else if (isLeftLim && !isRightLim) {
            let leftExpr = left;
            const defTerm = definitions["a_n"] || definitions["an"] || statementGeneralTerm;
            if (defTerm) {
              leftExpr = leftExpr.replace(/\b(?:a_n|an)\b/g, `(${defTerm})`);
            }

            const vL = MathEngine.evalLimit(leftExpr, "n");
            const rightClean = right.replace(/\\(sin|cos|tan|tg|ctg|cot|ln|log|exp|sqrt|frac)\b/g, "");
            const hasVar = /\b[nxyz]\b/.test(rightClean);

            if (hasVar) {
              let rightExpr = right;
              if (defTerm) rightExpr = rightExpr.replace(/\b(?:a_n|an)\b/g, `(${defTerm})`);
              const vR = MathEngine.evalLimit(rightExpr, "n");
              if (vL !== null && vR !== null && Math.abs(vL - vR) > 0.005) {
                const diag = findStepDiagnostic(left, right, leftExpr, rightExpr, vL, vR, defTerm);
                errors.push({
                  type: "LIMIT_CALC_ERROR",
                  message: `<strong>Eroare de rescriere la limită:</strong> Pasul scris în caiet:
                    <div class="my-2 p-2 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-rose-300 dark:border-rose-800 text-center font-sans shadow-xs overflow-x-auto select-all">
                      $$${formatMathForDisplay(left)} = ${formatMathForDisplay(right)}$$
                    </div>
                    Acest pas este incorect: membrul stâng tinde la <strong>$${formatLimitVal(vL)}$</strong>, pe când membrul drept tinde la <strong>$${formatLimitVal(vR)}$</strong>.
                    <div class="mt-2.5 pt-2 border-t border-rose-200/80 dark:border-rose-900/60 text-xs text-rose-950 dark:text-rose-100 flex items-start gap-1.5 font-medium leading-relaxed">
                      <span class="text-sm leading-none shrink-0 mt-0.5">🔍</span>
                      <div>
                        <span class="font-bold text-rose-700 dark:text-rose-300">Unde este greșeala exactă:</span> ${diag}
                      </div>
                    </div>`
                });
              }
            } else {
              const vR = MathEngine.eval(right);
              if (vL !== null && vR !== null) {
                if (Math.abs(vL - vR) > 0.005) {
                  const diag = findStepDiagnostic(left, right, leftExpr, right, vL, vR, defTerm);
                  errors.push({
                    type: "LIMIT_EVAL_ERROR",
                    message: `<strong>Eroare de calcul la egalitate:</strong> Pasul scris în caiet:
                      <div class="my-2 p-2 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-rose-300 dark:border-rose-800 text-center font-sans shadow-xs overflow-x-auto select-all">
                        $$${formatMathForDisplay(left)} = ${formatMathForDisplay(right)}$$
                      </div>
                      Acest pas este incorect: limita din stânga tinde la <strong>$${formatLimitVal(vL)}$</strong>, pe când membrul drept calculat este <strong>$${formatLimitVal(vR)}$</strong>.
                      <div class="mt-2.5 pt-2 border-t border-rose-200/80 dark:border-rose-900/60 text-xs text-rose-950 dark:text-rose-100 flex items-start gap-1.5 font-medium leading-relaxed">
                        <span class="text-sm leading-none shrink-0 mt-0.5">🔍</span>
                        <div>
                          <span class="font-bold text-rose-700 dark:text-rose-300">Unde este greșeala exactă:</span> ${diag}
                        </div>
                      </div>`
                  });
                }
                studentCalculatedLimit = { raw: right, num: vR };
              }
            }
          }
          // Cazul 3: Stanga fara lim, dreapta cu lim
          else if (!isLeftLim && isRightLim) {
            let rightExpr = right;
            const defTerm = definitions["a_n"] || definitions["an"] || statementGeneralTerm;
            if (defTerm) rightExpr = rightExpr.replace(/\b(?:a_n|an)\b/g, `(${defTerm})`);
            const vR = MathEngine.evalLimit(rightExpr, "n");
            const leftClean = left.replace(/\\(sin|cos|tan|tg|ctg|cot|ln|log|exp|sqrt|frac)\b/g, "");
            const hasVar = /\b[nxyz]\b/.test(leftClean);
            if (hasVar) {
              let leftExpr = left;
              if (defTerm) leftExpr = leftExpr.replace(/\b(?:a_n|an)\b/g, `(${defTerm})`);
              const vL = MathEngine.evalLimit(leftExpr, "n");
              if (vL !== null && vR !== null && Math.abs(vL - vR) > 0.005) {
                const diag = findStepDiagnostic(left, right, leftExpr, rightExpr, vL, vR, defTerm);
                errors.push({
                  type: "LIMIT_CALC_ERROR",
                  message: `<strong>Eroare de rescriere la limită:</strong> Pasul scris în caiet:
                    <div class="my-2 p-2 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-rose-300 dark:border-rose-800 text-center font-sans shadow-xs overflow-x-auto select-all">
                      $$${formatMathForDisplay(left)} = ${formatMathForDisplay(right)}$$
                    </div>
                    Acest pas este incorect: membrul stâng tinde la <strong>$${formatLimitVal(vL)}$</strong>, pe când membrul drept tinde la <strong>$${formatLimitVal(vR)}$</strong>.
                    <div class="mt-2.5 pt-2 border-t border-rose-200/80 dark:border-rose-900/60 text-xs text-rose-950 dark:text-rose-100 flex items-start gap-1.5 font-medium leading-relaxed">
                      <span class="text-sm leading-none shrink-0 mt-0.5">🔍</span>
                      <div>
                        <span class="font-bold text-rose-700 dark:text-rose-300">Unde este greșeala exactă:</span> ${diag}
                      </div>
                    </div>`
                });
              }
            } else {
              const vL = MathEngine.eval(left);
              if (vL !== null && vR !== null && Math.abs(vL - vR) > 0.005) {
                const diag = findStepDiagnostic(left, right, left, rightExpr, vL, vR, defTerm);
                errors.push({
                  type: "LIMIT_EVAL_ERROR",
                  message: `<strong>Eroare de calcul la egalitate:</strong> Pasul scris în caiet:
                    <div class="my-2 p-2 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-rose-300 dark:border-rose-800 text-center font-sans shadow-xs overflow-x-auto select-all">
                      $$${formatMathForDisplay(left)} = ${formatMathForDisplay(right)}$$
                    </div>
                    Acest pas este incorect: membrul stâng este <strong>$${formatLimitVal(vL)}$</strong>, pe când limita din dreapta tinde la <strong>$${formatLimitVal(vR)}$</strong>.
                    <div class="mt-2.5 pt-2 border-t border-rose-200/80 dark:border-rose-900/60 text-xs text-rose-950 dark:text-rose-100 flex items-start gap-1.5 font-medium leading-relaxed">
                      <span class="text-sm leading-none shrink-0 mt-0.5">🔍</span>
                      <div>
                        <span class="font-bold text-rose-700 dark:text-rose-300">Unde este greșeala exactă:</span> ${diag}
                      </div>
                    </div>`
                });
              }
            }
          }
          // Cazul 4: Expresie = Expresie (aritmetica pura sau algebrica)
          else {
            const vL = MathEngine.eval(left);
            const vR = MathEngine.eval(right);
            if (vL !== null && vR !== null) {
              if (Math.abs(vL - vR) > 0.005) {
                const diag = findStepDiagnostic(left, right, left, right, vL, vR, defTerm);
                errors.push({
                  type: "ARITHMETIC_ERROR",
                  message: `<strong>Eroare de calcul aritmetic:</strong> Pasul scris în caiet:
                    <div class="my-2 p-2 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-rose-300 dark:border-rose-800 text-center font-sans shadow-xs overflow-x-auto select-all">
                      $$${formatMathForDisplay(left)} = ${formatMathForDisplay(right)}$$
                    </div>
                    Acest calcul este incorect: membrul stâng dă <strong>$${formatLimitVal(vL)}$</strong>, în timp ce membrul drept este <strong>$${formatLimitVal(vR)}$</strong>.
                    <div class="mt-2.5 pt-2 border-t border-rose-200/80 dark:border-rose-900/60 text-xs text-rose-950 dark:text-rose-100 flex items-start gap-1.5 font-medium leading-relaxed">
                      <span class="text-sm leading-none shrink-0 mt-0.5">🔍</span>
                      <div>
                        <span class="font-bold text-rose-700 dark:text-rose-300">Unde este greșeala exactă:</span> ${diag}
                      </div>
                    </div>`
                });
              }
              studentCalculatedLimit = { raw: right, num: vR };
            } else {
              // Pas algebric cu variabile
              const ident = MathEngine.checkIdentity(left, right, "n");
              if (!ident.identical) {
                const diag = findStepDiagnostic(left, right, left, right, null, null, defTerm);
                errors.push({
                  type: "ALGEBRAIC_ERROR",
                  message: `<strong>Eroare de transformare algebrică:</strong> Pasul scris în caiet:
                    <div class="my-2 p-2 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-rose-300 dark:border-rose-800 text-center font-sans shadow-xs overflow-x-auto select-all">
                      $$${formatMathForDisplay(left)} = ${formatMathForDisplay(right)}$$
                    </div>
                    Această egalitate este incorectă: expresia din stânga nu este egală cu cea din dreapta.
                    <div class="mt-2.5 pt-2 border-t border-rose-200/80 dark:border-rose-900/60 text-xs text-rose-950 dark:text-rose-100 flex items-start gap-1.5 font-medium leading-relaxed">
                      <span class="text-sm leading-none shrink-0 mt-0.5">🔍</span>
                      <div>
                        <span class="font-bold text-rose-700 dark:text-rose-300">Unde este greșeala exactă:</span> ${diag}
                      </div>
                    </div>`
                });
              }
            }
          }
        }
      }
    }

    // Comparare cu valoarea oficiala din barem (sampleSolution)
    const offLimit = extractOfficialLimit(solRaw);
    if (studentCalculatedLimit && offLimit) {
      if (Math.abs(studentCalculatedLimit.num - offLimit.num) > 0.005) {
        errors.push({
          type: "LIMIT_VALUE_ERROR",
          message: `<strong>Eroare la valoarea finală a limitei:</strong> Ai obținut limita:
            <div class="my-2 p-2 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-rose-300 dark:border-rose-800 text-center font-sans shadow-xs overflow-x-auto select-all">
              $$L = ${formatMathForDisplay(studentCalculatedLimit.raw)} = ${formatLimitVal(studentCalculatedLimit.num)}$$
            </div>
            însă valoarea corectă din rezolvarea oficială este:
            <div class="my-2 p-2 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-rose-300 dark:border-rose-800 text-center font-sans shadow-xs overflow-x-auto select-all">
              $$L_{corect} = ${formatMathForDisplay(offLimit.raw)} = ${formatLimitVal(offLimit.num)}$$
            </div>`
        });
      }
    }

    return {
      errors,
      studentCalculatedLimit,
      officialLimit: offLimit
    };
  }


  function analyzeExerciseVerification(rawStudentText, ex) {
    if (!ex) return { status: "EMPTY" };
    const cleanStudent = (rawStudentText || "").trim();
    if (cleanStudent.length < 3) {
      return { status: "EMPTY" };
    }

    const normStudent = normalizeTextForMathMatch(cleanStudent);
    const solRaw = ex.sampleSolution || "";
    const normSol = normalizeTextForMathMatch(solRaw);
    const catRaw = ex.category || "";
    const normCat = normalizeTextForMathMatch(catRaw);
    const hintsRaw = ex.hints || "";
    const normHints = normalizeTextForMathMatch(hintsRaw);
    const stmtRaw = ex.statement || "";
    const normStmt = normalizeTextForMathMatch(stmtRaw);

    // 1. Extragere concluzie oficiala din sampleSolution
    let officialConclusion = "";
    const conclMatch = solRaw.match(/(?:\*\*Concluzie:\*\*|Concluzie:)\s*([^\n\r]+)/i);
    if (conclMatch) {
      officialConclusion = conclMatch[1].replace(/\*\*/g, "").trim();
    } else {
      const boldMatches = [...solRaw.matchAll(/\*\*([^\*]+)\*\*/g)];
      if (boldMatches.length > 0) {
        officialConclusion = boldMatches[boldMatches.length - 1][1].trim();
      } else {
        const lines = solRaw.split(/\n+/).filter(l => l.trim().length > 0);
        officialConclusion = lines.length > 0 ? lines[lines.length - 1].trim() : "Concluzie de referință";
      }
    }

    // 2. Clasificare natura oficiala
    const offIsDiv = normSol.includes("divergenta") || normSol.includes("diverge") || normSol.includes("nu converge");
    const offIsConv = !offIsDiv && (normSol.includes("convergenta") || normSol.includes("converge"));
    const offIsNotUniform = normSol.includes("nu converge uniform") || normSol.includes("nu este uniform");
    const offIsUniform = !offIsNotUniform && (normSol.includes("converge uniform") || normSol.includes("uniform convergent"));
    const offIsMin = normSol.includes("minim");
    const offIsMax = normSol.includes("maxim");
    const offIsSaddle = normSol.includes("punct de sa") || normSol.includes("punct sa");
    const offNoExtrem = normSol.includes("nu are puncte de extrem") || normSol.includes("nu are extreme");

    // 3. Clasificare raspuns student
    const stIsDiv = normStudent.includes("divergenta") || normStudent.includes("diverge") || normStudent.includes("nu converge") || normStudent.includes("nu este convergenta");
    const stIsConv = !stIsDiv && (normStudent.includes("convergenta") || normStudent.includes("converge") || normStudent.includes("acestea converg"));
    const stIsNotUniform = normStudent.includes("nu converge uniform") || normStudent.includes("nu este uniform");
    const stIsUniform = !stIsNotUniform && (normStudent.includes("converge uniform") || normStudent.includes("uniform convergent"));
    const stIsMin = normStudent.includes("minim");
    const stIsMax = normStudent.includes("maxim");
    const stIsSaddle = normStudent.includes("punct de sa") || normStudent.includes("punct sa");
    const stNoExtrem = normStudent.includes("nu are extrem") || normStudent.includes("fara extrem") || normStudent.includes("nu exista extrem");

    // 4. Analiza matematica & semne
    const words = cleanStudent.split(/\s+/).filter(w => w.length > 0);
    const wordCount = words.length;

    // Detectare semne si operatori matematici
    const mathSymbolsRegex = /[=+\-*/^√_!|<>≤≥≠→∈∞]/g;
    const mathSymbolsCount = (cleanStudent.match(mathSymbolsRegex) || []).length;

    // Termeni cheie specifici de calcul
    const mathKeywords = [
      "lim", "limita", "termen", "notam", "calculam", "avem", "deoarece", "intrucat",
      "rezulta", "obtinem", "criteriu", "criteriul", "raport", "radacina", "comparatie",
      "taylor", "maclaurin", "leibniz", "dalembert", "d'alembert", "cauchy", "raabe",
      "riemann", "dirichlet", "abel", "telescop", "derivat", "derivata", "partiala",
      "hessian", "hessiana", "matrice", "gradient", "integrala", "substitutie", "parti",
      "majoram", "minoram", "echivalent", "asimptotic", "infinit", "modul", "sin", "cos",
      "tg", "ctg", "arctg", "ln", "exp", "e^", "1/n", "1/x", "n!", "x^2", "y^2"
    ];
    let detectedMathKeywords = [];
    mathKeywords.forEach(k => {
      if (normStudent.includes(k)) detectedMathKeywords.push(k);
    });

    // Verificam daca este DOAR o concluzie scurta (fara justificare matematica)
    const conclusionOnlyPhrases = [
      "divergenta", "divergent", "este divergenta", "seria este divergenta", "seria e divergenta",
      "seria diverge", "diverge", "convergenta", "convergent", "este convergenta", "seria este convergenta",
      "seria e convergenta", "seria converge", "converge", "nu converge", "nu este convergenta",
      "minim", "maxim", "punct de sa", "punct sa", "fara extrem", "nu are extrem", "0", "1",
      "converge uniform", "nu converge uniform"
    ];
    const isExactConclusionOnly = conclusionOnlyPhrases.some(phrase => normStudent.trim() === phrase);
    const hasEquationsOrCalculations = mathSymbolsCount >= 2 || (normStudent.includes("=") && mathSymbolsCount >= 1);
    const hasStepKeywords = detectedMathKeywords.some(k => ["lim", "limita", "raport", "radacina", "derivat", "hessian", "taylor", "maclaurin", "substitut", "majoram", "integrala"].includes(k));

    // Daca textul este scurt (<= 5 cuvinte) si nu contine ecuatii sau cuvinte de calcul
    const isBareConclusion = isExactConclusionOnly || (wordCount <= 5 && !hasEquationsOrCalculations && !hasStepKeywords);

    // 5. Metoda recomandata este categoria oficiala din baza de date
    const recommendedMethod = catRaw || "Metodă Analiză Matematică";
    const methodTokens = normCat.split(/[^a-z0-9]+/).filter(t => t.length >= 4 && !["criteriul", "criterii", "pentru", "serii"].includes(t));
    const methodMatched = methodTokens.some(token => normStudent.includes(token));

    // 6. Rulam verificarea de calcul in spate (identificare greseli aritmetice / semne / valori de limita / argumente)
    const calcAudit = verifyStudentCalculations(cleanStudent, ex);

    // 7. Corectie esentiala != 0 vs = 0:
    // Daca studentul a scris != 0, \neq 0 sau diferit de 0, a precizat explicit ca limita e NENULA!
    const studentAssertsNonZero = /(!=|≠|\\neq)\s*0\b/.test(cleanStudent) || /(?:diferit[a-z]*\s+de\s+0|nu\s+(?:este|tinde\s+la)\s*0)/i.test(cleanStudent);
    const studentClaimsLimitZero = !studentAssertsNonZero && (
      (/(?:^|[^!<>≠≤≥])=\s*0\b/.test(cleanStudent) && /lim/i.test(cleanStudent)) ||
      /limita\s+(?:este|e)\s*0\b/i.test(normStudent) ||
      /tinde\s+la\s*0\b/i.test(normStudent)
    );

    // 8. Evaluare verdict si diagnostic detaliat
    let status = "IN_PROGRESS";
    let studentConclusionText = "În curs de redactare (nespecificată clar)";
    let explanationText = "";
    const diagnosisErrors = [];
    const diagnosisMissing = [];
    const diagnosisGuidance = [];

    const officialSteps = extractOfficialSteps(solRaw);

    // Adaugam orice eroare detectata de calculatorul de calcul in spate:
    if (calcAudit.errors && calcAudit.errors.length > 0) {
      calcAudit.errors.forEach(err => {
        diagnosisErrors.push(err.message);
      });
    }

    // Doar daca studentul a sustinut eronat ca limita este 0 (fara !=) si oficial este != 0
    if (studentClaimsLimitZero) {
      if (normSol.includes("\\neq 0") || normSol.includes("!= 0") || normSol.includes("este 1/2") || normSol.includes("= 1/2") || normSol.includes("= 1")) {
        diagnosisErrors.push("Eroare de calcul la limită: Ai afirmat că limita termenului general este 0, însă conform calculelor riguroase limita este nenulă (\\(\\lim a_n \\neq 0\\))!");
      }
    }

    if (normStudent.includes("dalembert") && (normCat.includes("conditia necesara") || normCat.includes("comparatie") || normCat.includes("maclaurin"))) {
      diagnosisErrors.push("Alegere ineficientă a metodei: Criteriul raportului D'Alembert dă limita raportului \\(L = 1\\) (caz de dubiu) pentru expresii raționale sau trigonometrice fără factoriale. Folosește condiția necesară sau comparația asimptotică!");
    }

    // A. Serii numerice / integrale improprii
    if (offIsDiv || offIsConv) {
      if (stIsDiv) studentConclusionText = "Seria / integrala este divergentă";
      else if (stIsConv) studentConclusionText = "Seria / integrala este convergentă";

      const hasCorrectConclusion = (stIsDiv && offIsDiv) || (stIsConv && offIsConv);
      const hasWrongConclusion = (stIsDiv && offIsConv) || (stIsConv && offIsDiv);

      if (isBareConclusion) {
        if (hasCorrectConclusion) {
          status = "ONLY_CONCLUSION";
          explanationText = `Ai nimerit concluzia corectă (<strong>«${offIsDiv ? 'divergentă' : 'convergentă'}»</strong>), dar <strong>fără nicio justificare matematică</strong>! La un examen sau parțial de facultate, o concluzie fără calcule primește <strong>0 puncte</strong>.`;
          diagnosisMissing.push("Lipsesc calculele justificative: nu ai arătat calculul limitei termenului general, dezvoltarea sau criteriul folosit.");
          diagnosisGuidance.push(`Pentru a primi punctaj și validare, trebuie să notezi pașii de calcul folosind metoda recomandată: <strong>${recommendedMethod}</strong>.`);
        } else if (hasWrongConclusion) {
          status = "WRONG_CONCLUSION";
          explanationText = `Ai concluzionat că seria/integrala este <strong>«${stIsDiv ? 'divergentă' : 'convergentă'}»</strong>, însă răspunsul corect este că este <strong>${offIsDiv ? 'DIVERGENTĂ' : 'CONVERGENTĂ'}</strong>.`;
          diagnosisErrors.push(`Concluzie incorectă: seria/integrala nu este ${stIsDiv ? 'divergentă' : 'convergentă'}, ci ${offIsDiv ? 'DIVERGENTĂ' : 'CONVERGENTĂ'}.`);
          if (offIsDiv) {
            diagnosisErrors.push("De ce diverge? Condiția necesară de convergență cere ca \\(\\lim_{n \\to \\infty} a_n = 0\\). Dacă limita este nenulă (sau nu există), seria este garantat DIVERGENTĂ fără nicio excepție.");
          } else {
            diagnosisErrors.push("De ce converge? Criteriul aplicat indică o descreștere suficient de rapidă a termenilor (ex: \\(L < 1\\) sau majorare cu o serie Riemann convergentă).");
          }
        } else {
          status = "IN_PROGRESS";
          explanationText = "Ai notat câteva cuvinte, dar nu ai formulat nici pașii de calcul și nici concluzia finală.";
          diagnosisMissing.push("Lipsește rezolvarea și concluzia.");
        }
      } else {
        // Exista calcule sau formule redactate
        if (hasCorrectConclusion) {
          // Verificam daca exista erori de calcul (argument alteration, sign error, arithmetic mismatch, wrong limit value)
          if (calcAudit.errors && calcAudit.errors.length > 0) {
            status = "CALCULATION_ERROR";
            explanationText = `Ai stabilit corect concluzia finală (<strong>«${offIsDiv ? 'divergentă' : 'convergentă'}»</strong>), dar <strong>calculele tale conțin erori matematice</strong>! La un examen de facultate, un calcul greșit duce la depunctare severă chiar dacă ai ghicit răspunsul.`;
          } else if (hasEquationsOrCalculations || hasStepKeywords || wordCount >= 7) {
            status = "CORRECT";
            explanationText = `Felicitări! Ai demonstrat pas cu pas că seria / integrala este <strong>${offIsDiv ? 'divergentă' : 'convergentă'}</strong>, calculele sunt exacte și concluzia este impecabilă!`;
          } else {
            status = "ONLY_CONCLUSION";
            explanationText = `Ai formulat concluzia corectă, dar justificarea ta este prea sumară. Adaugă calculele explicite pentru o validare completă.`;
            diagnosisMissing.push("Justificare sumară: detaliază formulele matematice.");
          }
        } else if (hasWrongConclusion) {
          status = "WRONG_CONCLUSION";
          explanationText = `Atenție: Ai concluzionat că seria/integrala este <strong>«${stIsDiv ? 'divergentă' : 'convergentă'}»</strong>, dar conform calculelor oficiale aceasta este <strong>${offIsDiv ? 'DIVERGENTĂ' : 'CONVERGENTĂ'}</strong>.`;
          diagnosisErrors.push(`Concluzia ta contrazice rezolvarea oficială.`);
          if (offIsDiv) {
            diagnosisErrors.push("Verifică limita termenului general: dacă \\(\\lim a_n \\neq 0\\), seria este divergentă.");
          } else {
            diagnosisErrors.push("Verifică pragul criteriului: la D'Alembert sau Cauchy, \\(L < 1\\) înseamnă convergență.");
          }
        } else {
          status = "IN_PROGRESS";
          explanationText = "Ai notat pași de calcul, dar nu ai formulat explicit concluzia finală (dacă seria/integrala <strong>converge</strong> sau <strong>diverge</strong>).";
          diagnosisMissing.push("Lipsește concluzia finală: precizează clar dacă seria este convergentă sau divergentă.");
        }
      }
    }
    // B. Convergență uniformă
    else if (offIsNotUniform || offIsUniform) {
      if (stIsNotUniform) studentConclusionText = "Nu converge uniform";
      else if (stIsUniform) studentConclusionText = "Converge uniform";

      const hasCorrectConclusion = (stIsNotUniform && offIsNotUniform) || (stIsUniform && offIsUniform);
      const hasWrongConclusion = (stIsNotUniform && offIsUniform) || (stIsUniform && offIsNotUniform);

      if (isBareConclusion) {
        if (hasCorrectConclusion) {
          status = "ONLY_CONCLUSION";
          explanationText = `Ai precizat doar că seria/șirul <strong>${offIsNotUniform ? 'nu converge uniform' : 'converge uniform'}</strong>, dar fără nicio justificare matematică (criteriul lui Weierstrass, calculul normei supreme \\(\\|f_n - f\\|_\\infty\\), etc.).`;
          diagnosisMissing.push("Lipsește calculul normei uniforme sau aplicarea criteriului lui Weierstrass (M-test).");
        } else if (hasWrongConclusion) {
          status = "WRONG_CONCLUSION";
          explanationText = `Concluzie eronată legată de convergența uniformă: conform calculelor oficiale, seria/șirul <strong>${offIsNotUniform ? 'NU converge uniform' : 'CONVERGE uniform'}</strong>.`;
          diagnosisErrors.push("Concluzia diferă de soluția de referință.");
        }
      } else {
        if (hasCorrectConclusion) {
          if (calcAudit.errors && calcAudit.errors.length > 0) {
            status = "CALCULATION_ERROR";
            explanationText = `Concluzia este corectă, dar calculele tale intermediare conțin erori!`;
          } else {
            status = "CORRECT";
            explanationText = `Corect! Ai stabilit și justificat corect că seria/șirul <strong>${offIsNotUniform ? 'nu converge uniform' : 'converge uniform'}</strong> pe domeniul cerut.`;
          }
        } else if (hasWrongConclusion) {
          status = "WRONG_CONCLUSION";
          explanationText = `Atenție: Concluzia ta diferă de soluția de referință. Reanalizează supremul diferenței pe intervalul dat.`;
          diagnosisErrors.push("Calculul normei supreme diferă de soluția de referință.");
        } else {
          status = "IN_PROGRESS";
          explanationText = "Ai notat pași de calcul, dar nu ai concluzionat explicit dacă există sau nu convergență uniformă.";
          diagnosisMissing.push("Lipsește concluzia despre convergența uniformă.");
        }
      }
    }
    // C. Extreme locale
    else if (offIsMin || offIsMax || offIsSaddle || offNoExtrem) {
      if (stIsMin) studentConclusionText = "Punct de minim local";
      else if (stIsMax) studentConclusionText = "Punct de maxim local";
      else if (stIsSaddle) studentConclusionText = "Punct șa (fără extrem)";
      else if (stNoExtrem) studentConclusionText = "Nu are puncte de extrem";

      const hasCorrectExtrem = (stIsMin && offIsMin) || (stIsMax && offIsMax) || (stIsSaddle && offIsSaddle) || (stNoExtrem && offNoExtrem);
      const hasAnyExtrem = stIsMin || stIsMax || stIsSaddle || stNoExtrem;

      if (isBareConclusion) {
        if (hasCorrectExtrem) {
          status = "ONLY_CONCLUSION";
          explanationText = `Ai numit corect natura punctului critic, dar lipsesc derivatele parțiale, rezolvarea sistemului staționar și calculul determinantului Hessianei!`;
          diagnosisMissing.push("Lipsește calculul derivatelor parțiale de ordinul I și al matricei Hessiene.");
        } else if (hasAnyExtrem) {
          status = "WRONG_CONCLUSION";
          explanationText = `Clasificare incorectă: punctul nu are natura afirmată de tine. Soluția corectă este: <strong>${officialConclusion}</strong>.`;
          diagnosisErrors.push("Verifică semnul determinantului Hessianei: \\(\\Delta = f_{xx}f_{yy} - f_{xy}^2\\). Dacă \\(\\Delta < 0\\), este punct șa; dacă \\(\\Delta > 0\\) și \\(f_{xx} > 0\\), este minim.");
        }
      } else {
        if (hasCorrectExtrem) {
          if (calcAudit.errors && calcAudit.errors.length > 0) {
            status = "CALCULATION_ERROR";
            explanationText = `Clasificarea punctului este corectă, dar ai greșit la calculele derivatelor sau determinantului!`;
          } else {
            status = "CORRECT";
            explanationText = "Corect! Ai calculat derivatele, ai rezolvat sistemul și ai clasificat impecabil natura punctului critic.";
          }
        } else if (hasAnyExtrem) {
          status = "WRONG_CONCLUSION";
          explanationText = "Atenție: Clasificarea punctelor critice diferă de soluția de referință. Reanalizează valorile determinantului Hessianei.";
          diagnosisErrors.push("Verifică valorile derivatelor parțiale secunde în punctul staționar.");
        } else {
          status = "IN_PROGRESS";
          explanationText = "Ai notat ecuațiile sau derivatele, dar nu ai concluzionat explicit natura punctelor staționare.";
          diagnosisMissing.push("Precizează dacă punctul este de minim local, maxim local sau punct șa.");
        }
      }
    }
    // D. Alte tipuri de exercitii
    else {
      if (isBareConclusion) {
        status = "ONLY_CONCLUSION";
        explanationText = "Răspunsul tău este prea scurt (doar o concluzie sau un număr). La matematică este necesară redactarea pașilor de calcul.";
        diagnosisMissing.push("Lipsește justificarea și redactarea etapelor de calcul.");
      } else if (cleanStudent.length > 30 && (hasEquationsOrCalculations || hasStepKeywords)) {
        if (calcAudit.errors && calcAudit.errors.length > 0) {
          status = "CALCULATION_ERROR";
          explanationText = "Ai parcurs calculul, dar au fost detectate nepotriviri în egalitățile de calcul.";
        } else {
          status = "CORRECT";
          studentConclusionText = "Calcule și raționament redactate";
          explanationText = "Ai parcurs calculele necesare exercițiului. Compară rezultatele tale intermediare cu pașii oficiali de mai jos.";
        }
      } else {
        status = "IN_PROGRESS";
        studentConclusionText = "Calcule sumare";
        explanationText = "Ai notat puține detalii. Continuă calculul pentru o verificare aprofundată.";
        diagnosisMissing.push("Detaliază calculele intermediare.");
      }
    }

    let shortOfficialSteps = solRaw;
    if (shortOfficialSteps.length > 350) {
      const parts = shortOfficialSteps.split(/\n+/);
      shortOfficialSteps = parts.slice(0, 3).join("<br>") + (parts.length > 3 ? "<br>..." : "");
    } else {
      shortOfficialSteps = shortOfficialSteps.replace(/\n/g, "<br>");
    }

    return {
      status,
      studentConclusionText,
      officialConclusionText: officialConclusion || "Vezi soluția de referință",
      recommendedMethod,
      methodMatched,
      isBareConclusion,
      explanationText,
      diagnosisErrors,
      diagnosisMissing,
      diagnosisGuidance,
      officialSteps,
      shortOfficialSteps
    };
  }

  window.verifyStudentCalculations = verifyStudentCalculations;
  window.analyzeExerciseVerification = analyzeExerciseVerification;

  function renderVerificationResult(res) {
    if (!elements.solutionVerifyPanel) return;

    if (res.status === "EMPTY") {
      elements.solutionVerifyPanel.className = "mt-3.5 p-4 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/90 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100 shadow-sm animate-in fade-in duration-150";
      elements.solutionVerifyPanel.innerHTML = `
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-start gap-2.5">
            <span class="text-2xl leading-none">✍️</span>
            <div>
              <h4 class="font-bold text-sm text-amber-900 dark:text-amber-200">Caietul de rezolvare este gol</h4>
              <p class="text-xs text-amber-800 dark:text-amber-300 mt-1 leading-relaxed">
                Scrie pașii de calcul, formulele și concluzia ta în caietul de deasupra, apoi apasă pe <strong>Verifică dacă e corectă</strong>.
              </p>
            </div>
          </div>
          <button type="button" id="btn-close-verify-panel" class="text-amber-700 hover:text-amber-900 dark:text-amber-400 p-1 font-bold text-sm">✕</button>
        </div>
      `;
      elements.solutionVerifyPanel.classList.remove("hidden");
      const closeBtn = document.getElementById("btn-close-verify-panel");
      if (closeBtn) closeBtn.addEventListener("click", () => elements.solutionVerifyPanel.classList.add("hidden"));
      return;
    }

    // Configurare stil si mesaje dupa status
    let statusTheme = {
      cardBorder: "border-emerald-300 dark:border-emerald-800 bg-emerald-50/90 dark:bg-emerald-950/40 text-slate-800 dark:text-slate-100",
      badgeClass: "bg-emerald-600 text-white",
      badgeIcon: "✓",
      title: "Rezolvare Verificată: Corectă & Justificată!",
      statusText: "Rezolvarea ta conține atât calculele necesare, cât și concluzia corectă!"
    };

    if (res.status === "CALCULATION_ERROR") {
      statusTheme = {
        cardBorder: "border-amber-400 dark:border-amber-600 bg-amber-50/95 dark:bg-amber-950/50 text-slate-900 dark:text-slate-100",
        badgeClass: "bg-amber-500 text-white",
        badgeIcon: "⚠️",
        title: "Concluzia este nimerită, dar ai o eroare în calcul!",
        statusText: "Ai stabilit concluzia corectă, însă pașii tăi de calcul conțin erori care se depunctează la examen!"
      };
    } else if (res.status === "ONLY_CONCLUSION") {
      statusTheme = {
        cardBorder: "border-amber-400 dark:border-amber-700 bg-amber-50/95 dark:bg-amber-950/50 text-slate-900 dark:text-slate-100",
        badgeClass: "bg-amber-500 text-white",
        badgeIcon: "⚠️",
        title: "Ai precizat doar concluzia — lipsește rezolvarea matematică!",
        statusText: "La un examen sau test de facultate, o concluzie fără calcule primește 0 puncte."
      };
    } else if (res.status === "WRONG_CONCLUSION") {
      statusTheme = {
        cardBorder: "border-rose-400 dark:border-rose-700 bg-rose-50/95 dark:bg-rose-950/50 text-slate-900 dark:text-slate-100",
        badgeClass: "bg-rose-600 text-white",
        badgeIcon: "❌",
        title: "Atenție: Concluzia ta este incorectă!",
        statusText: "Există o contradicție directă între concluzia ta și soluția corectă de referință."
      };
    } else if (res.status === "IN_PROGRESS") {
      statusTheme = {
        cardBorder: "border-sky-400 dark:border-sky-700 bg-sky-50/95 dark:bg-sky-950/50 text-slate-900 dark:text-slate-100",
        badgeClass: "bg-sky-600 text-white",
        badgeIcon: "⏳",
        title: "Calcule identificate: Concluzia finală lipsește!",
        statusText: "Ai parcurs pași de calcul, dar nu ai formulat clar concluzia la sfârșitul rezolvării."
      };
    }

    // Sectiunea de erori specifice (daca exista)
    let errorsHtml = "";
    if (res.diagnosisErrors && res.diagnosisErrors.length > 0) {
      errorsHtml = `
        <div class="p-3 rounded-lg bg-rose-100/80 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-800 text-xs space-y-1.5">
          <div class="font-bold text-rose-800 dark:text-rose-300 flex items-center gap-1.5">
            <span>❌</span>
            <span>Ce ai greșit / Unde este capcana:</span>
          </div>
          <div class="space-y-2 text-rose-900 dark:text-rose-200 leading-relaxed font-sans">
            ${res.diagnosisErrors.map(err => `
              <div class="p-3 rounded-lg bg-white/90 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-900/60 shadow-xs">
                ${err}
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    // Sectiunea de lipsuri (ce lipseste din rezolvare)
    let missingHtml = "";
    if (res.diagnosisMissing && res.diagnosisMissing.length > 0) {
      missingHtml = `
        <div class="p-3 rounded-lg bg-amber-100/80 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 text-xs space-y-1.5">
          <div class="font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
            <span>⚠️</span>
            <span>Ce lipsește din rezolvarea ta:</span>
          </div>
          <ul class="list-disc list-inside space-y-1 text-amber-900 dark:text-amber-200 leading-relaxed">
            ${res.diagnosisMissing.map(m => `<li>${m}</li>`).join("")}
          </ul>
        </div>
      `;
    }

    // Lista pasilor oficiali recomandati
    let stepsChecklistHtml = "";
    if (res.officialSteps && res.officialSteps.length > 0) {
      stepsChecklistHtml = `
        <div class="p-3 rounded-lg bg-white/70 dark:bg-slate-900/70 border border-black/5 dark:border-white/10 text-xs space-y-2">
          <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
            <span>🛠️</span>
            <span>Pașii necesari pentru rezolvarea completă a acestui exercițiu:</span>
          </span>
          <div class="space-y-1.5">
            ${res.officialSteps.map(st => `
              <div class="flex items-start gap-2 p-1.5 rounded bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                <span class="px-1.5 py-0.2 rounded font-mono font-bold text-[10px] bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 shrink-0">Pasul ${st.num}</span>
                <span class="text-slate-800 dark:text-slate-200 font-medium">${st.title}</span>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    elements.solutionVerifyPanel.className = `mt-3.5 p-4 sm:p-5 rounded-xl border ${statusTheme.cardBorder} shadow-lg space-y-3.5 animate-in fade-in duration-150`;

    elements.solutionVerifyPanel.innerHTML = `
      <!-- Antet Verificare -->
      <div class="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-3">
        <div class="flex items-center gap-2.5">
          <span class="inline-flex items-center justify-center w-7 h-7 rounded-full ${statusTheme.badgeClass} font-bold text-sm shadow-sm shrink-0">
            ${statusTheme.badgeIcon}
          </span>
          <div>
            <h4 class="font-bold text-sm sm:text-base leading-tight">${statusTheme.title}</h4>
            <div class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">${statusTheme.statusText}</div>
          </div>
        </div>
        <button type="button" id="btn-close-verify-panel" class="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 text-xs font-bold hover:bg-black/5 dark:hover:bg-white/5" title="Închide panoul de verificare">
          Închide ✕
        </button>
      </div>

      <!-- Sumar Feedback -->
      <p class="text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-slate-100 font-serif">
        ${res.explanationText}
      </p>

      <!-- Grilă Comparativă pe Scurt (3 căsuțe compacte) -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        
        <!-- Caseta 1: Concluzia Studentului -->
        <div class="p-3 rounded-lg bg-white/80 dark:bg-slate-900/80 border border-black/5 dark:border-white/10 shadow-sm space-y-1">
          <div class="flex items-center justify-between">
            <span class="text-[10px] uppercase font-bold tracking-wider text-slate-500">🎯 Concluzia Ta:</span>
            ${res.status === "CORRECT" ? '<span class="text-[10px] px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold">✓ Corectă</span>' : ''}
            ${res.status === "CALCULATION_ERROR" ? '<span class="text-[10px] px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 font-bold">⚠️ Calcul greșit</span>' : ''}
            ${res.status === "ONLY_CONCLUSION" ? '<span class="text-[10px] px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 font-bold">⚠️ Fără calcul</span>' : ''}
            ${res.status === "WRONG_CONCLUSION" ? '<span class="text-[10px] px-1.5 py-0.2 rounded bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 font-bold">❌ Incorectă</span>' : ''}
          </div>
          <div class="font-semibold text-slate-900 dark:text-white leading-snug">
            ${res.studentConclusionText}
          </div>
        </div>

        <!-- Caseta 2: Concluzia Oficiala -->
        <div class="p-3 rounded-lg bg-white/80 dark:bg-slate-900/80 border border-black/5 dark:border-white/10 shadow-sm space-y-1">
          <span class="text-[10px] uppercase font-bold tracking-wider text-indigo-600 dark:text-indigo-400">📘 Soluția Oficială:</span>
          <div class="font-semibold text-slate-900 dark:text-white leading-snug">
            ${res.officialConclusionText}
          </div>
        </div>

        <!-- Caseta 3: Metoda Recomandata -->
        <div class="p-3 rounded-lg bg-white/80 dark:bg-slate-900/80 border border-black/5 dark:border-white/10 shadow-sm space-y-1">
          <span class="text-[10px] uppercase font-bold tracking-wider text-slate-500">📐 Metodă Recomandată:</span>
          <div class="font-medium text-slate-900 dark:text-white leading-snug flex items-center gap-1 flex-wrap">
            <span>${res.recommendedMethod}</span>
            ${res.methodMatched ? '<span class="text-[10px] px-1.5 py-0.2 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 rounded font-bold">✓ Folosită</span>' : ''}
          </div>
        </div>

      </div>

      <!-- Erori identificate -->
      ${errorsHtml}

      <!-- Ce lipseste -->
      ${missingHtml}

      <!-- Checklist pasi -->
      ${stepsChecklistHtml}

      <!-- Sinteza pe Scurt a Rezolvării Oficiale -->
      <div class="p-3 rounded-lg bg-white/60 dark:bg-slate-900/60 border border-black/5 dark:border-white/5 space-y-1 text-xs">
        <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
          <span>⚡ Sinteza calculelor de referință (pe scurt):</span>
        </span>
        <div class="font-serif leading-relaxed text-slate-800 dark:text-slate-200 select-text">
          ${res.shortOfficialSteps}
        </div>
      </div>

      <!-- Butoane Rapide de Actiune -->
      <div class="flex items-center justify-between pt-1 flex-wrap gap-2">
        <div class="flex items-center gap-2">
          ${res.status === "CORRECT" ? `
            <button type="button" id="btn-quick-mark-solved" class="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-xs shadow-md flex items-center gap-1.5 transition-all cursor-pointer">
              <span>✓ Marchează ca Rezolvat</span>
            </button>
          ` : `
            <button type="button" id="btn-continue-edit" class="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-sm flex items-center gap-1 transition-all cursor-pointer">
              <span>✍️ Corectează Calculele în Caiet</span>
            </button>
          `}
          <button type="button" id="btn-open-hint-tab" class="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-all">
            📘 Deschide Soluția Completă
          </button>
        </div>
        <span class="text-[11px] text-slate-500 dark:text-slate-400">Verificare matematică avansată</span>
      </div>
    `;

    renderLatex(elements.solutionVerifyPanel);
    elements.solutionVerifyPanel.classList.remove("hidden");

    const closeBtn = document.getElementById("btn-close-verify-panel");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        elements.solutionVerifyPanel.classList.add("hidden");
      });
    }

    const markSolvedBtn = document.getElementById("btn-quick-mark-solved");
    if (markSolvedBtn) {
      markSolvedBtn.addEventListener("click", async () => {
        if (elements.modalStatusSelect) {
          elements.modalStatusSelect.value = "solved";
          state.modalData.status = "solved";
        }
        await saveActiveSolution();
        showToast("✓ Exercițiul a fost marcat ca Rezolvat!");
        elements.solutionVerifyPanel.classList.add("hidden");
      });
    }

    const continueEditBtn = document.getElementById("btn-continue-edit");
    if (continueEditBtn) {
      continueEditBtn.addEventListener("click", () => {
        if (elements.visualEditor) {
          elements.visualEditor.focus();
          elements.visualEditor.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    }

    const openHintBtn = document.getElementById("btn-open-hint-tab");
    if (openHintBtn) {
      openHintBtn.addEventListener("click", () => {
        switchModalTab("hint");
      });
    }

    try {
      elements.solutionVerifyPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } catch (_) {}
  }


  function verifyCurrentSolution() {
    try {
      if (!state.activeExercise) return;
      const rawStudentText = elements.visualEditor ? extractMathTextFromNode(elements.visualEditor) : "";
      const result = analyzeExerciseVerification(rawStudentText, state.activeExercise);
      renderVerificationResult(result);
    } catch (err) {
      console.error("Eroare verificare soluție:", err);
      if (elements.solutionVerifyPanel) {
        elements.solutionVerifyPanel.className = "mt-3.5 p-4 rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50/90 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100 shadow-sm animate-in fade-in duration-150";
        elements.solutionVerifyPanel.innerHTML = `
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-start gap-2.5">
              <span class="text-2xl leading-none">⚠️</span>
              <div>
                <h4 class="font-bold text-sm text-rose-900 dark:text-rose-200">A apărut o problemă la verificarea formulelor</h4>
                <p class="text-xs text-rose-800 dark:text-rose-300 mt-1 leading-relaxed">
                  Verifică dacă formulele sau simbolurile introduse sunt bine formate, apoi apasă din nou pe verificare. (${err && err.message ? err.message : "Eroare internă"})
                </p>
              </div>
            </div>
            <button type="button" id="btn-close-verify-panel-err" class="text-rose-700 hover:text-rose-900 dark:text-rose-400 p-1 font-bold text-sm">✕</button>
          </div>
        `;
        elements.solutionVerifyPanel.classList.remove("hidden");
        const cb = document.getElementById("btn-close-verify-panel-err");
        if (cb) cb.addEventListener("click", () => elements.solutionVerifyPanel.classList.add("hidden"));
      }
    }
  }

  if (elements.btnVerifySolution) {
    elements.btnVerifySolution.addEventListener("click", verifyCurrentSolution);
  }
  if (elements.btnVerifySolutionBottom) {
    elements.btnVerifySolutionBottom.addEventListener("click", verifyCurrentSolution);
  }

  if (elements.modalFavBtn) {
    elements.modalFavBtn.addEventListener("click", () => {
      state.modalData.isFavorite = !state.modalData.isFavorite;
      updateModalFavButton();
    });
  }

  if (elements.modalCloseBtn) {
    elements.modalCloseBtn.addEventListener("click", async () => {
      await saveActiveSolution();
      closeSolutionModal();
    });
  }

  if (elements.modalTabEditorBtn) elements.modalTabEditorBtn.addEventListener("click", () => switchModalTab("editor"));
  if (elements.modalTabPhotosBtn) elements.modalTabPhotosBtn.addEventListener("click", () => switchModalTab("photos"));
  if (elements.modalTabCanvasBtn) elements.modalTabCanvasBtn.addEventListener("click", () => switchModalTab("canvas"));
  if (elements.modalTabHintBtn) elements.modalTabHintBtn.addEventListener("click", () => switchModalTab("hint"));
  if (elements.modalTabTheoryBtn) elements.modalTabTheoryBtn.addEventListener("click", () => switchModalTab("theory"));
  if (elements.modalQuickTheoryBtn) elements.modalQuickTheoryBtn.addEventListener("click", () => switchModalTab("theory"));
  if (elements.editorGotoTheoryBtn) elements.editorGotoTheoryBtn.addEventListener("click", () => switchModalTab("theory"));

  if (elements.photoDropzone && elements.photoInput) {
    elements.photoDropzone.addEventListener("click", () => elements.photoInput.click());
  }

  if (elements.photoInput) {
    elements.photoInput.addEventListener("change", (e) => {
      const files = Array.from(e.target.files);
      files.forEach(f => addImageToModal(f));
      elements.photoInput.value = "";
    });
  }

  if (elements.photoDropzone) {
    elements.photoDropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      elements.photoDropzone.classList.add("border-indigo-500", "bg-indigo-50/20");
    });
    elements.photoDropzone.addEventListener("dragleave", () => {
      elements.photoDropzone.classList.remove("border-indigo-500", "bg-indigo-50/20");
    });
    elements.photoDropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      elements.photoDropzone.classList.remove("border-indigo-500", "bg-indigo-50/20");
      if (e.dataTransfer && e.dataTransfer.files) {
        Array.from(e.dataTransfer.files).forEach(f => addImageToModal(f));
      }
    });
  }

  window.addEventListener("paste", (e) => {
    if (!state.activeExercise) return;
    const items = (e.clipboardData || e.originalEvent.clipboardData).items;
    for (let index in items) {
      const item = items[index];
      if (item.kind === "file" && item.type.startsWith("image/")) {
        const blob = item.getAsFile();
        addImageToModal(blob);
        break;
      }
    }
  });

  if (elements.imageZoomClose) {
    elements.imageZoomClose.addEventListener("click", () => {
      elements.imageZoomModal.classList.add("hidden");
      elements.imageZoomModal.classList.remove("flex");
    });
  }
  if (elements.imageZoomModal) {
    elements.imageZoomModal.addEventListener("click", (e) => {
      if (e.target === elements.imageZoomModal) {
        elements.imageZoomModal.classList.add("hidden");
        elements.imageZoomModal.classList.remove("flex");
      }
    });
  }

  // ==========================================
  // FILTRE SI CAUTARE
  // ==========================================

  if (elements.chapterFilter) {
    elements.chapterFilter.addEventListener("change", (e) => {
      state.selectedChapter = e.target.value;
      state.currentPage = 1;
      renderExercisesTable();
    });
  }

  if (elements.statusFilter) {
    elements.statusFilter.addEventListener("change", (e) => {
      state.selectedStatus = e.target.value;
      state.currentPage = 1;
      renderExercisesTable();
    });
  }

  if (elements.difficultyFilter) {
    elements.difficultyFilter.addEventListener("change", (e) => {
      state.selectedDifficulty = e.target.value;
      state.currentPage = 1;
      renderExercisesTable();
    });
  }

  if (elements.searchInput) {
    let timeout = null;
    elements.searchInput.addEventListener("input", (e) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        state.searchQuery = e.target.value;
        state.currentPage = 1;
        renderExercisesTable();
      }, 200);
    });
  }

  // ==========================================================
  // CAUTARE IN PAGINA (FIND IN PAGE - GOOGLE CHROME STYLE) (CTRL + F)
  // ==========================================================

  let pageFindMatches = [];
  let pageFindCurrentIndex = -1;
  let pageFindDebounceTimer = null;

  function buildPageFindRegex(query) {
    if (!query) return null;
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const diacriticMap = {
      a: "[aăâAĂÂ]",
      ă: "[aăâAĂÂ]",
      â: "[aăâAĂÂ]",
      i: "[iîIÎ]",
      î: "[iîIÎ]",
      s: "[sșşSȘŞ]",
      ș: "[sșşSȘŞ]",
      ş: "[sșşSȘŞ]",
      t: "[tțţTȚŢ]",
      ț: "[tțţTȚŢ]",
      ţ: "[tțţTȚŢ]",
      e: "[eéèEÉÈ]",
      c: "[cceC]"
    };

    let pattern = "";
    for (let i = 0; i < escaped.length; i++) {
      const char = escaped[i];
      const lower = char.toLowerCase();
      if (diacriticMap[lower]) {
        pattern += diacriticMap[lower];
      } else {
        pattern += char;
      }
    }

    try {
      return new RegExp(pattern, "gi");
    } catch (e) {
      return null;
    }
  }

  function clearPageFindHighlights() {
    const marks = document.querySelectorAll("mark.page-find-highlight");
    marks.forEach(mark => {
      const parent = mark.parentNode;
      if (parent) {
        const textNode = document.createTextNode(mark.textContent);
        parent.replaceChild(textNode, mark);
        parent.normalize();
      }
    });
    pageFindMatches = [];
    pageFindCurrentIndex = -1;
    updatePageFindCountUI();
  }

  function isNodeEligibleForFind(textNode) {
    const parent = textNode.parentElement;
    if (!parent) return false;

    // Ignora bara de cautare insasi
    if (parent.closest("#page-find-bar")) return false;

    // Ignora scripturi, stiluri, inputuri, textarea, select, svg si MathML intern KaTeX
    if (parent.closest("script, style, textarea, input, select, svg, .katex-mathml")) {
      return false;
    }

    // Ignora orice container ascuns (tab inactiv sau modal ascuns)
    if (parent.closest(".hidden, [hidden], [style*='display: none'], [style*='display:none']")) {
      return false;
    }

    const style = window.getComputedStyle(parent);
    if (style.display === "none" || style.visibility === "hidden") return false;

    return true;
  }

  function updatePageFindCountUI() {
    if (!elements.pageFindCount) return;

    const query = elements.pageFindInput ? elements.pageFindInput.value.trim() : "";
    if (elements.pageFindClear) {
      elements.pageFindClear.classList.toggle("hidden", query.length === 0);
    }

    if (query.length === 0) {
      elements.pageFindCount.textContent = "0/0";
      elements.pageFindCount.className = "text-xs font-mono font-semibold text-slate-400 dark:text-slate-500 min-w-[36px] text-center";
      if (elements.pageFindPrev) elements.pageFindPrev.disabled = true;
      if (elements.pageFindNext) elements.pageFindNext.disabled = true;
      return;
    }

    if (pageFindMatches.length === 0) {
      elements.pageFindCount.textContent = "0/0";
      elements.pageFindCount.className = "text-xs font-mono font-semibold text-rose-500 dark:text-rose-400 min-w-[36px] text-center";
      if (elements.pageFindPrev) elements.pageFindPrev.disabled = true;
      if (elements.pageFindNext) elements.pageFindNext.disabled = true;
    } else {
      elements.pageFindCount.textContent = `${pageFindCurrentIndex + 1}/${pageFindMatches.length}`;
      elements.pageFindCount.className = "text-xs font-mono font-semibold text-indigo-600 dark:text-indigo-400 min-w-[36px] text-center";
      if (elements.pageFindPrev) elements.pageFindPrev.disabled = false;
      if (elements.pageFindNext) elements.pageFindNext.disabled = false;
    }
  }

  function setActivePageFindMatch(index, shouldScroll = true) {
    if (pageFindMatches.length === 0) {
      pageFindCurrentIndex = -1;
      updatePageFindCountUI();
      return;
    }

    if (index < 0) index = pageFindMatches.length - 1;
    if (index >= pageFindMatches.length) index = 0;
    pageFindCurrentIndex = index;

    pageFindMatches.forEach((mark, i) => {
      if (i === pageFindCurrentIndex) {
        mark.classList.add("page-find-active");
      } else {
        mark.classList.remove("page-find-active");
      }
    });

    if (shouldScroll && pageFindMatches[pageFindCurrentIndex]) {
      const activeMark = pageFindMatches[pageFindCurrentIndex];
      activeMark.scrollIntoView({
        behavior: "smooth",
        block: "center",
        inline: "nearest"
      });
    }

    updatePageFindCountUI();
  }

  function executePageFind(query) {
    clearPageFindHighlights();

    const trimmed = (query || "").trim();
    if (!trimmed || trimmed.length < 1) {
      updatePageFindCountUI();
      return;
    }

    const regex = buildPageFindRegex(trimmed);
    if (!regex) {
      updatePageFindCountUI();
      return;
    }

    // Determinam containerul activ: modal deschis sau continutul principal al paginii curente
    const activeModal = document.querySelector("#solution-modal:not(.hidden), #modal-theory-panel:not(.hidden)");
    const root = activeModal || document.querySelector("main") || document.body;

    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_SKIP;
          return isNodeEligibleForFind(node) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        }
      }
    );

    const textNodes = [];
    let currentNode;
    while ((currentNode = walker.nextNode())) {
      textNodes.push(currentNode);
    }

    const newMatches = [];

    textNodes.forEach(node => {
      const text = node.nodeValue;
      regex.lastIndex = 0;

      const matchesInNode = [];
      let match;
      while ((match = regex.exec(text)) !== null) {
        if (match[0].length === 0) {
          regex.lastIndex++;
          continue;
        }
        matchesInNode.push({
          index: match.index,
          length: match[0].length,
          text: match[0]
        });
      }

      if (matchesInNode.length > 0) {
        const fragment = document.createDocumentFragment();
        let lastIdx = 0;

        matchesInNode.forEach(m => {
          if (m.index > lastIdx) {
            fragment.appendChild(document.createTextNode(text.substring(lastIdx, m.index)));
          }

          const mark = document.createElement("mark");
          mark.className = "page-find-highlight";
          mark.textContent = text.substring(m.index, m.index + m.length);
          fragment.appendChild(mark);
          newMatches.push(mark);

          lastIdx = m.index + m.length;
        });

        if (lastIdx < text.length) {
          fragment.appendChild(document.createTextNode(text.substring(lastIdx)));
        }

        if (node.parentNode) {
          node.parentNode.replaceChild(fragment, node);
        }
      }
    });

    pageFindMatches = newMatches;
    if (pageFindMatches.length > 0) {
      setActivePageFindMatch(0, true);
    } else {
      updatePageFindCountUI();
    }
  }

  function pageFindNext() {
    if (pageFindMatches.length > 0) {
      setActivePageFindMatch(pageFindCurrentIndex + 1, true);
    }
  }

  function pageFindPrev() {
    if (pageFindMatches.length > 0) {
      setActivePageFindMatch(pageFindCurrentIndex - 1, true);
    }
  }

  function openPageFindBar() {
    if (!elements.pageFindBar) return;
    elements.pageFindBar.classList.remove("hidden");
    elements.pageFindBar.classList.add("flex");

    const sel = (window.getSelection ? window.getSelection().toString() : "").trim();
    if (sel && sel.length > 0 && sel.length < 80 && elements.pageFindInput) {
      elements.pageFindInput.value = sel;
    }

    setTimeout(() => {
      if (elements.pageFindInput) {
        elements.pageFindInput.focus();
        elements.pageFindInput.select();
        if (elements.pageFindInput.value.trim()) {
          executePageFind(elements.pageFindInput.value);
        }
      }
    }, 40);
  }

  function closePageFindBar() {
    if (elements.pageFindBar) {
      elements.pageFindBar.classList.add("hidden");
      elements.pageFindBar.classList.remove("flex");
    }
    clearPageFindHighlights();
  }

  // Evenimente pentru bara de cautare in pagina
  if (elements.pageFindInput) {
    elements.pageFindInput.addEventListener("input", () => {
      clearTimeout(pageFindDebounceTimer);
      pageFindDebounceTimer = setTimeout(() => {
        executePageFind(elements.pageFindInput.value);
      }, 40);
    });

    elements.pageFindInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        if (e.shiftKey) {
          pageFindPrev();
        } else {
          pageFindNext();
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        pageFindNext();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        pageFindPrev();
      } else if (e.key === "Escape") {
        e.preventDefault();
        closePageFindBar();
      }
    });
  }

  if (elements.pageFindNext) {
    elements.pageFindNext.addEventListener("click", () => pageFindNext());
  }

  if (elements.pageFindPrev) {
    elements.pageFindPrev.addEventListener("click", () => pageFindPrev());
  }

  if (elements.pageFindClear) {
    elements.pageFindClear.addEventListener("click", () => {
      if (elements.pageFindInput) {
        elements.pageFindInput.value = "";
        elements.pageFindInput.focus();
        executePageFind("");
      }
    });
  }

  if (elements.pageFindClose) {
    elements.pageFindClose.addEventListener("click", () => closePageFindBar());
  }

  if (elements.globalSearchBtn) {
    elements.globalSearchBtn.addEventListener("click", () => openPageFindBar());
  }

  // ==========================================
  // SCHIMBARE TAB-URI PRINCIPALE (VIEWS)
  // ==========================================

  function switchMainView(viewName) {
    state.currentTab = viewName;
    const views = ["table", "course", "theory", "exam", "stats"];
    views.forEach(v => {
      const navBtn = elements[`nav${v.charAt(0).toUpperCase() + v.slice(1)}`];
      const viewEl = elements[`view${v.charAt(0).toUpperCase() + v.slice(1)}`];
      if (navBtn && viewEl) {
        if (v === viewName) {
          navBtn.classList.add("bg-indigo-600", "text-white");
          navBtn.classList.remove("text-slate-600", "dark:text-slate-300", "hover:bg-slate-100", "dark:hover:bg-slate-800");
          viewEl.classList.remove("hidden");
        } else {
          navBtn.classList.remove("bg-indigo-600", "text-white");
          navBtn.classList.add("text-slate-600", "dark:text-slate-300", "hover:bg-slate-100", "dark:hover:bg-slate-800");
          viewEl.classList.add("hidden");
        }
      }
    });

    if (viewName === "course") renderCourseView();
    if (viewName === "theory") {
      renderTheoryView();
    }
    if (viewName === "stats") {
      renderStatsView();
    }

    if (elements.pageFindBar && !elements.pageFindBar.classList.contains("hidden") && elements.pageFindInput && elements.pageFindInput.value.trim()) {
      setTimeout(() => executePageFind(elements.pageFindInput.value), 80);
    }
  }

  if (elements.navTable) elements.navTable.addEventListener("click", () => switchMainView("table"));
  if (elements.navCourse) elements.navCourse.addEventListener("click", () => switchMainView("course"));
  if (elements.navTheory) elements.navTheory.addEventListener("click", () => switchMainView("theory"));
  if (elements.navExam) elements.navExam.addEventListener("click", () => switchMainView("exam"));
  if (elements.navStats) elements.navStats.addEventListener("click", () => switchMainView("stats"));

  // ==========================================================
  // CURS INTERACTIV & LABORATOR GRAFIC (DIN window.COURSE_MODULES)
  // ==========================================================

  let courseLabInitialized = false;

  function renderCustomMathPlot() {
    if (!elements.courseCanvas || !window.COURSE_GRAPHICS || !window.COURSE_GRAPHICS.plot_custom_math) return;
    const mode = state.customMathSubMode || state.customMathMode;
    window.COURSE_GRAPHICS.plot_custom_math(elements.courseCanvas, {
      mode: mode,
      expr: state.customMathExpr,
      xRange: state.customMathXRange,
      derivRange: state.customDerivRange,
      derivX0: state.customDerivX0,
      derivShowTangent: state.customDerivShowTangent,
      derivShowCurve: state.customDerivShowCurve,
      integralRange: state.customIntegralRange,
      integralA: state.customIntegralA,
      integralB: state.customIntegralB,
      integralMode: state.customIntegralMode,
      integralN: state.customIntegralN,
      integralShowPrimitive: state.customIntegralShowPrimitive,
      implicitRange: state.customImplicitRange,
      nVal: state.customMathN,
      N: state.customMathNTerms,
      seriesX: state.customSeriesX,
      seriesStartN: state.customSeriesStartN,
      showDeriv: state.customMathShowDeriv,
      showIntegral: state.customMathShowIntegral,
      surfaceRange: state.customSurfaceRange,
      surfaceRot: state.customSurfaceRot,
      surfaceTilt: state.customSurfaceTilt,
      surfaceZoom: state.customSurfaceZoom,
      surfacePanX: state.customSurfacePanX,
      surfacePanY: state.customSurfacePanY,
      surfaceShaded: state.customSurfaceShaded
    });

    if (elements.courseCanvasPovHint) {
      elements.courseCanvasPovHint.classList.toggle("hidden", mode !== "surface");
    }
    if (elements.courseSeriesLegend) {
      elements.courseSeriesLegend.classList.toggle("hidden", mode !== "series");
    }
    if (elements.courseCanvas) {
      elements.courseCanvas.style.cursor = mode === "surface" ? "grab" : "default";
    }
  }

  function renderCustomChips() {
    if (!elements.customChipsContainer) return;
    elements.customChipsContainer.innerHTML = "";

    const subMode = state.customMathSubMode || state.customMathMode;
    let chips = [];

    if (subMode === "deriv") {
      chips = [
        { label: "sin(x) -> cos(x)", expr: "sin(x)" },
        { label: "x³ - 3x (Puncte critice)", expr: "x^3 - 3*x" },
        { label: "exp(-x²) (Gauss)", expr: "exp(-x^2)" },
        { label: "x·sin(x)", expr: "x * sin(x)" },
        { label: "1/(1 + x²)", expr: "1 / (1 + x^2)" },
        { label: "ln(x² + 1)", expr: "ln(x^2 + 1)" },
        { label: "cos(2x)", expr: "cos(2*x)" }
      ];
    } else if (subMode === "integral") {
      chips = [
        { label: "sin(x) (Arie = 2 pe [0, π])", expr: "sin(x)" },
        { label: "x² (Parabolă sub arie)", expr: "x^2" },
        { label: "exp(-x²) (Clopot Gauss)", expr: "exp(-x^2)" },
        { label: "1/(1 + x²) (-> arctan)", expr: "1 / (1 + x^2)" },
        { label: "sqrt(4 - x²) (Semicerc)", expr: "sqrt(max(0, 4 - x^2))" },
        { label: "2x pe [0, 4] -> 16", expr: "2*x" },
        { label: "x·cos(x)", expr: "x * cos(x)" }
      ];
    } else if (subMode === "implicit") {
      chips = [
        { label: "Inimă: (x² + y² - 1)³ = x²y³", expr: "(x^2 + y^2 - 1)^3 = x^2 * y^3" },
        { label: "Cerc R=3: x² + y² = 9", expr: "x^2 + y^2 = 9" },
        { label: "Elipsă: x²/9 + y²/4 = 1", expr: "x^2/9 + y^2/4 = 1" },
        { label: "Lemniscată: (x²+y²)² = 4(x²-y²)", expr: "(x^2 + y^2)^2 = 4*(x^2 - y^2)" },
        { label: "Folium Descartes: x³ + y³ = 3xy", expr: "x^3 + y^3 = 3*x*y" },
        { label: "Curbă Eliptică: y² = x³ - x", expr: "y^2 = x^3 - x" },
        { label: "Hiperbolă: x² - y² = 1", expr: "x^2 - y^2 = 1" },
        { label: "Astroidă: x^(2/3) + y^(2/3) = 1", expr: "abs(x)^(2/3) + abs(y)^(2/3) = 1" }
      ];
    } else if (subMode === "surface") {
      chips = [
        { label: "x² + y² (Paraboloid)", expr: "x^2 + y^2" },
        { label: "x² - y² (Șa de cal)", expr: "x^2 - y^2" },
        { label: "sin(x)·cos(y) (Unde)", expr: "sin(x) * cos(y)" },
        { label: "exp(-x²-y²) (Gauss)", expr: "exp(-(x^2 + y^2))" },
        { label: "sqrt(x²+y²) (Con)", expr: "sqrt(x^2 + y^2)" },
        { label: "sin(sqrt(x²+y²)) (Picătură)", expr: "sin(sqrt(x^2 + y^2))" },
        { label: "x·y (Hiperboloid)", expr: "x * y" },
        { label: "cos(x) + cos(y) (Rețea)", expr: "cos(x) + cos(y)" },
        { label: "1/(1 + x² + y²) (Clopot)", expr: "1 / (1 + x^2 + y^2)" },
        { label: "x³ - 3xy² (Șa Maimuță)", expr: "x^3 - 3*x*y^2" }
      ];
    } else if (subMode === "series") {
      chips = [
        { label: "1/n² (Riemann, p=2)", expr: "1/n^2" },
        { label: "(-1)ⁿ/n (Leibniz)", expr: "(-1)^n / n" },
        { label: "1/(n(n+1)) (Telescopic)", expr: "1 / (n*(n+1))" },
        { label: "2ⁿ/3ⁿ (Geom, q=2/3)", expr: "2^n / 3^n" },
        { label: "xⁿ/n! (Taylor eˣ)", expr: "x^n / fact(n)", seriesX: 1.0, startN: 0 },
        { label: "(-1)ⁿ⁻¹·xⁿ/n (ln(1+x))", expr: "(-1)^(n-1) * x^n / n", seriesX: 0.5, startN: 1 },
        { label: "Ex. 52: ((-1)ⁿ⁻¹/(2n-1))·((1-2x)/(x-5))ⁿ", expr: "(((-1)^(n-1))/(2*n-1)) * ((1 - 2*x)/(x - 5))^n", seriesX: 0.0, startN: 1 },
        { label: "2n/(3n+1) (Divergentă)", expr: "(2*n) / (3*n + 1)" },
        { label: "1/(n·ln(n+1))", expr: "1 / (n * ln(n+1))" }
      ];
    } else {
      chips = [
        { label: "sin(x)/x", expr: "sin(x)/x" },
        { label: "exp(-x²)", expr: "exp(-x^2)" },
        { label: "xⁿ/(1+xⁿ)", expr: "x^n / (1 + x^n)" },
        { label: "nx/(1+n²x²)", expr: "n*x / (1 + n^2*x^2)" },
        { label: "x·sin(1/x)", expr: "x*sin(1/x)" },
        { label: "1/(1+x²)", expr: "1 / (1 + x^2)" },
        { label: "cos(x)", expr: "cos(x)" }
      ];
    }

    chips.forEach(c => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "px-2 py-0.5 rounded bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700 text-[10px] font-mono transition-all";
      btn.textContent = c.label;
      btn.addEventListener("click", () => {
        state.customMathExpr = c.expr;
        if (elements.customMathExpr) elements.customMathExpr.value = c.expr;
        if (typeof c.seriesX === "number") {
          state.customSeriesX = c.seriesX;
          if (elements.customSeriesXSlider) elements.customSeriesXSlider.value = c.seriesX;
          if (elements.customSeriesXNum) elements.customSeriesXNum.value = c.seriesX.toFixed(2);
          if (elements.customSeriesXDisplay) elements.customSeriesXDisplay.textContent = `x = ${c.seriesX.toFixed(2)}`;
        }
        if (typeof c.startN === "number") {
          state.customSeriesStartN = c.startN;
          if (elements.customSeriesStart1) elements.customSeriesStart1.checked = (c.startN === 1);
          if (elements.customSeriesStart0) elements.customSeriesStart0.checked = (c.startN === 0);
        }
        renderCustomMathPlot();
      });
      elements.customChipsContainer.appendChild(btn);
    });
  }

  let isOrbitDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragStartRot = 35;
  let dragStartTilt = 32;
  let dragStartPanX = 0;
  let dragStartPanY = 0;
  let isPanningMode = false;
  let autoRotateAnimId = null;

  function updateSurfaceControlsUI() {
    if (elements.customSurfaceRotSlider) elements.customSurfaceRotSlider.value = Math.round(state.customSurfaceRot);
    if (elements.customSurfaceRotDisplay) elements.customSurfaceRotDisplay.textContent = `${Math.round(state.customSurfaceRot)}°`;
    if (elements.customSurfaceTiltSlider) elements.customSurfaceTiltSlider.value = Math.round(state.customSurfaceTilt);
    if (elements.customSurfaceTiltDisplay) elements.customSurfaceTiltDisplay.textContent = `${Math.round(state.customSurfaceTilt)}°`;
    if (elements.customSurfaceZoomSlider) elements.customSurfaceZoomSlider.value = state.customSurfaceZoom.toFixed(1);
    if (elements.customSurfaceZoomDisplay) elements.customSurfaceZoomDisplay.textContent = `${state.customSurfaceZoom.toFixed(1)}x`;
  }

  function startAutoRotate() {
    if (state.customSurfaceAutoRotate) return;
    state.customSurfaceAutoRotate = true;
    if (elements.btnPovAutoRot) {
      elements.btnPovAutoRot.textContent = "⏸ Pauză";
      elements.btnPovAutoRot.classList.add("bg-indigo-600", "text-white");
    }
    function loop() {
      if (!state.customSurfaceAutoRotate) return;
      state.customSurfaceRot = (state.customSurfaceRot + 0.6) % 360;
      updateSurfaceControlsUI();
      renderCustomMathPlot();
      autoRotateAnimId = requestAnimationFrame(loop);
    }
    autoRotateAnimId = requestAnimationFrame(loop);
  }

  function stopAutoRotate() {
    state.customSurfaceAutoRotate = false;
    if (autoRotateAnimId) {
      cancelAnimationFrame(autoRotateAnimId);
      autoRotateAnimId = null;
    }
    if (elements.btnPovAutoRot) {
      elements.btnPovAutoRot.textContent = "▶ Auto-Rotație";
      elements.btnPovAutoRot.classList.remove("bg-indigo-600", "text-white");
    }
  }

  function toggleAutoRotate() {
    if (state.customSurfaceAutoRotate) stopAutoRotate();
    else startAutoRotate();
  }

  function setCustomMathSubMode(targetMode) {
    if (targetMode !== "surface" && state.customSurfaceAutoRotate) {
      stopAutoRotate();
    }
    state.customMathSubMode = targetMode;
    state.customMathMode = targetMode;

    const activeClasses = "py-1.5 px-1.5 rounded font-bold text-center transition-all bg-indigo-600 text-white text-[11px]";
    const inactiveClasses = "py-1.5 px-1.5 rounded font-medium text-center transition-all text-slate-400 hover:text-white text-[11px]";

    if (elements.customModeFn) elements.customModeFn.className = targetMode === "function" ? activeClasses : inactiveClasses;
    if (elements.customModeDeriv) elements.customModeDeriv.className = targetMode === "deriv" ? activeClasses : inactiveClasses;
    if (elements.customModeIntegral) elements.customModeIntegral.className = targetMode === "integral" ? activeClasses : inactiveClasses;
    if (elements.customModeImplicit) elements.customModeImplicit.className = targetMode === "implicit" ? activeClasses : inactiveClasses;
    if (elements.customModeSurface) elements.customModeSurface.className = targetMode === "surface" ? activeClasses : inactiveClasses;
    if (elements.customModeSeries) elements.customModeSeries.className = targetMode === "series" ? activeClasses : inactiveClasses;

    if (elements.customFnSliders) {
      if (targetMode === "function") elements.customFnSliders.classList.remove("hidden");
      else elements.customFnSliders.classList.add("hidden");
    }
    if (elements.customDerivSliders) {
      if (targetMode === "deriv") elements.customDerivSliders.classList.remove("hidden");
      else elements.customDerivSliders.classList.add("hidden");
    }
    if (elements.customIntegralSliders) {
      if (targetMode === "integral") elements.customIntegralSliders.classList.remove("hidden");
      else elements.customIntegralSliders.classList.add("hidden");
    }
    if (elements.customImplicitSliders) {
      if (targetMode === "implicit") elements.customImplicitSliders.classList.remove("hidden");
      else elements.customImplicitSliders.classList.add("hidden");
    }
    if (elements.customSurfaceSliders) {
      if (targetMode === "surface") elements.customSurfaceSliders.classList.remove("hidden");
      else elements.customSurfaceSliders.classList.add("hidden");
    }
    if (elements.customSeriesSliders) {
      if (targetMode === "series") elements.customSeriesSliders.classList.remove("hidden");
      else elements.customSeriesSliders.classList.add("hidden");
    }

    if (targetMode === "deriv" && (state.customMathExpr.includes("=") || (/\by\b/i.test(state.customMathExpr) && !state.customMathExpr.includes("exp")) || state.customMathExpr.includes("1/n^2"))) {
      state.customMathExpr = "sin(x)";
      if (elements.customMathExpr) elements.customMathExpr.value = "sin(x)";
    } else if (targetMode === "integral" && (state.customMathExpr.includes("=") || (/\by\b/i.test(state.customMathExpr) && !state.customMathExpr.includes("exp")) || state.customMathExpr.includes("1/n^2"))) {
      state.customMathExpr = "x^2";
      if (elements.customMathExpr) elements.customMathExpr.value = "x^2";
    } else if (targetMode === "implicit" && !state.customMathExpr.includes("=") && !state.customMathExpr.includes("y")) {
      state.customMathExpr = "x^2 + y^2 = 9";
      if (elements.customMathExpr) elements.customMathExpr.value = "x^2 + y^2 = 9";
    } else if (targetMode === "surface" && !(/\by\b/i.test(state.customMathExpr))) {
      state.customMathExpr = "x^2 + y^2";
      if (elements.customMathExpr) elements.customMathExpr.value = "x^2 + y^2";
    } else if (targetMode === "function" && (/\by\b/i.test(state.customMathExpr) || state.customMathExpr.includes("1/n^2") || state.customMathExpr.includes("="))) {
      state.customMathExpr = "sin(x)/x";
      if (elements.customMathExpr) elements.customMathExpr.value = "sin(x)/x";
    } else if (targetMode === "series" && !state.customMathExpr.includes("n")) {
      state.customMathExpr = "1/n^2";
      if (elements.customMathExpr) elements.customMathExpr.value = "1/n^2";
    }

    renderCustomChips();
    renderCustomMathPlot();
  }

  function initCourseLabEvents() {
    if (courseLabInitialized) return;
    courseLabInitialized = true;

    if (elements.courseTabClassic) {
      elements.courseTabClassic.addEventListener("click", () => {
        state.courseLabMode = "classic";
        renderCourseView();
      });
    }

    if (elements.courseTabCustom) {
      elements.courseTabCustom.addEventListener("click", () => {
        state.courseLabMode = "custom";
        renderCourseView();
      });
    }

    if (elements.customModeFn) {
      elements.customModeFn.addEventListener("click", () => {
        setCustomMathSubMode("function");
      });
    }

    if (elements.customModeDeriv) {
      elements.customModeDeriv.addEventListener("click", () => {
        setCustomMathSubMode("deriv");
      });
    }

    if (elements.customModeIntegral) {
      elements.customModeIntegral.addEventListener("click", () => {
        setCustomMathSubMode("integral");
      });
    }

    if (elements.customModeImplicit) {
      elements.customModeImplicit.addEventListener("click", () => {
        setCustomMathSubMode("implicit");
      });
    }

    if (elements.customModeSurface) {
      elements.customModeSurface.addEventListener("click", () => {
        setCustomMathSubMode("surface");
      });
    }

    if (elements.customModeSeries) {
      elements.customModeSeries.addEventListener("click", () => {
        setCustomMathSubMode("series");
      });
    }

    // Controale Derivata
    if (elements.customDerivRangeSlider) {
      elements.customDerivRangeSlider.addEventListener("input", (e) => {
        state.customDerivRange = parseFloat(e.target.value);
        if (elements.customDerivRangeDisplay) elements.customDerivRangeDisplay.textContent = `±${state.customDerivRange.toFixed(1)}`;
        if (elements.customDerivX0Slider) {
          elements.customDerivX0Slider.min = -state.customDerivRange;
          elements.customDerivX0Slider.max = state.customDerivRange;
        }
        renderCustomMathPlot();
      });
    }

    if (elements.customDerivX0Slider) {
      elements.customDerivX0Slider.addEventListener("input", (e) => {
        state.customDerivX0 = parseFloat(e.target.value);
        if (elements.customDerivX0Display) elements.customDerivX0Display.textContent = `x₀ = ${state.customDerivX0.toFixed(2)}`;
        renderCustomMathPlot();
      });
    }

    if (elements.customDerivTangentChk) {
      elements.customDerivTangentChk.addEventListener("change", (e) => {
        state.customDerivShowTangent = e.target.checked;
        renderCustomMathPlot();
      });
    }

    if (elements.customDerivCurveChk) {
      elements.customDerivCurveChk.addEventListener("change", (e) => {
        state.customDerivShowCurve = e.target.checked;
        renderCustomMathPlot();
      });
    }

    // Controale Integrala
    if (elements.customIntegralRangeSlider) {
      elements.customIntegralRangeSlider.addEventListener("input", (e) => {
        state.customIntegralRange = parseFloat(e.target.value);
        if (elements.customIntegralRangeDisplay) elements.customIntegralRangeDisplay.textContent = `±${state.customIntegralRange.toFixed(1)}`;
        if (elements.customIntegralASlider) {
          elements.customIntegralASlider.min = -state.customIntegralRange;
          elements.customIntegralASlider.max = state.customIntegralRange;
        }
        if (elements.customIntegralBSlider) {
          elements.customIntegralBSlider.min = -state.customIntegralRange;
          elements.customIntegralBSlider.max = state.customIntegralRange;
        }
        renderCustomMathPlot();
      });
    }

    if (elements.customIntegralASlider) {
      elements.customIntegralASlider.addEventListener("input", (e) => {
        state.customIntegralA = parseFloat(e.target.value);
        if (elements.customIntegralADisplay) elements.customIntegralADisplay.textContent = `a = ${state.customIntegralA.toFixed(1)}`;
        renderCustomMathPlot();
      });
    }

    if (elements.customIntegralBSlider) {
      elements.customIntegralBSlider.addEventListener("input", (e) => {
        state.customIntegralB = parseFloat(e.target.value);
        if (elements.customIntegralBDisplay) elements.customIntegralBDisplay.textContent = `b = ${state.customIntegralB.toFixed(1)}`;
        renderCustomMathPlot();
      });
    }

    const setIntegralMethod = (m) => {
      state.customIntegralMode = m;
      const activeBtn = "px-2 py-0.5 rounded text-[11px] font-bold bg-indigo-600 text-white";
      const inactiveBtn = "px-2 py-0.5 rounded text-[11px] font-medium text-slate-400 hover:text-white";
      if (elements.btnIntegralModeSmooth) elements.btnIntegralModeSmooth.className = m === "continuous" ? activeBtn : inactiveBtn;
      if (elements.btnIntegralModeRiemann) elements.btnIntegralModeRiemann.className = m === "riemann" ? activeBtn : inactiveBtn;
      if (elements.btnIntegralModeTrap) elements.btnIntegralModeTrap.className = m === "trap" ? activeBtn : inactiveBtn;
      if (elements.customIntegralNWrap) {
        elements.customIntegralNWrap.classList.toggle("hidden", m === "continuous");
      }
      renderCustomMathPlot();
    };

    if (elements.btnIntegralModeSmooth) elements.btnIntegralModeSmooth.addEventListener("click", () => setIntegralMethod("continuous"));
    if (elements.btnIntegralModeRiemann) elements.btnIntegralModeRiemann.addEventListener("click", () => setIntegralMethod("riemann"));
    if (elements.btnIntegralModeTrap) elements.btnIntegralModeTrap.addEventListener("click", () => setIntegralMethod("trap"));

    if (elements.customIntegralPrimitiveChk) {
      elements.customIntegralPrimitiveChk.addEventListener("change", (e) => {
        state.customIntegralShowPrimitive = e.target.checked;
        renderCustomMathPlot();
      });
    }

    if (elements.customIntegralNSlider) {
      elements.customIntegralNSlider.addEventListener("input", (e) => {
        state.customIntegralN = parseInt(e.target.value, 10);
        if (elements.customIntegralNDisplay) elements.customIntegralNDisplay.textContent = state.customIntegralN;
        renderCustomMathPlot();
      });
    }

    if (elements.customToggleDeriv) {
      elements.customToggleDeriv.addEventListener("click", () => {
        state.customMathShowDeriv = !state.customMathShowDeriv;
        if (state.customMathShowDeriv) {
          elements.customToggleDeriv.classList.add("bg-amber-500/20", "text-amber-300", "border-amber-500/60");
          elements.customToggleDeriv.classList.remove("bg-slate-900", "text-slate-300", "border-slate-700");
        } else {
          elements.customToggleDeriv.classList.remove("bg-amber-500/20", "text-amber-300", "border-amber-500/60");
          elements.customToggleDeriv.classList.add("bg-slate-900", "text-slate-300", "border-slate-700");
        }
        renderCustomMathPlot();
      });
    }

    if (elements.customToggleIntegral) {
      elements.customToggleIntegral.addEventListener("click", () => {
        state.customMathShowIntegral = !state.customMathShowIntegral;
        if (state.customMathShowIntegral) {
          elements.customToggleIntegral.classList.add("bg-emerald-500/20", "text-emerald-300", "border-emerald-500/60");
          elements.customToggleIntegral.classList.remove("bg-slate-900", "text-slate-300", "border-slate-700");
        } else {
          elements.customToggleIntegral.classList.remove("bg-emerald-500/20", "text-emerald-300", "border-emerald-500/60");
          elements.customToggleIntegral.classList.add("bg-slate-900", "text-slate-300", "border-slate-700");
        }
        renderCustomMathPlot();
      });
    }

    if (elements.customMathExpr) {
      elements.customMathExpr.addEventListener("input", (e) => {
        state.customMathExpr = e.target.value;
        const val = e.target.value.trim();

        // Auto-detectie ecuație implicită dacă conține '='
        if (val.includes("=") && state.customMathSubMode !== "implicit") {
          setCustomMathSubMode("implicit");
          return;
        }

        // Auto-detectie derivata daca scrie deriv(...) sau d/dx(...)
        if ((val.startsWith("deriv") || val.startsWith("d/dx")) && state.customMathSubMode !== "deriv") {
          setCustomMathSubMode("deriv");
          return;
        }

        // Auto-detectie integrala daca scrie int(...) sau integral(...)
        if ((val.startsWith("int(") || val.startsWith("integral(")) && state.customMathSubMode !== "integral") {
          setCustomMathSubMode("integral");
          return;
        }

        if (state.customMathSubMode === "function" && /\by\b/i.test(val)) {
          setCustomMathSubMode("surface");
          return;
        }
        renderCustomMathPlot();
      });
    }

    if (elements.customXrangeSlider) {
      elements.customXrangeSlider.addEventListener("input", (e) => {
        state.customMathXRange = parseFloat(e.target.value);
        if (elements.customXrangeDisplay) elements.customXrangeDisplay.textContent = `±${state.customMathXRange.toFixed(1)}`;
        renderCustomMathPlot();
      });
    }

    if (elements.customImplicitRangeSlider) {
      elements.customImplicitRangeSlider.addEventListener("input", (e) => {
        state.customImplicitRange = parseFloat(e.target.value);
        if (elements.customImplicitRangeDisplay) elements.customImplicitRangeDisplay.textContent = `±${state.customImplicitRange.toFixed(1)}`;
        renderCustomMathPlot();
      });
    }

    if (elements.customNSlider) {
      elements.customNSlider.addEventListener("input", (e) => {
        state.customMathN = parseFloat(e.target.value);
        if (elements.customNDisplay) elements.customNDisplay.textContent = state.customMathN;
        renderCustomMathPlot();
      });
    }

    if (elements.customSurfaceRangeSlider) {
      elements.customSurfaceRangeSlider.addEventListener("input", (e) => {
        state.customSurfaceRange = parseFloat(e.target.value);
        if (elements.customSurfaceRangeDisplay) elements.customSurfaceRangeDisplay.textContent = `±${state.customSurfaceRange.toFixed(1)}`;
        renderCustomMathPlot();
      });
    }

    if (elements.customSurfaceRotSlider) {
      elements.customSurfaceRotSlider.addEventListener("input", (e) => {
        state.customSurfaceRot = parseFloat(e.target.value);
        if (elements.customSurfaceRotDisplay) elements.customSurfaceRotDisplay.textContent = `${Math.round(state.customSurfaceRot)}°`;
        renderCustomMathPlot();
      });
    }

    if (elements.customSurfaceTiltSlider) {
      elements.customSurfaceTiltSlider.addEventListener("input", (e) => {
        state.customSurfaceTilt = parseFloat(e.target.value);
        if (elements.customSurfaceTiltDisplay) elements.customSurfaceTiltDisplay.textContent = `${Math.round(state.customSurfaceTilt)}°`;
        renderCustomMathPlot();
      });
    }

    if (elements.customSurfaceZoomSlider) {
      elements.customSurfaceZoomSlider.addEventListener("input", (e) => {
        state.customSurfaceZoom = parseFloat(e.target.value);
        if (elements.customSurfaceZoomDisplay) elements.customSurfaceZoomDisplay.textContent = `${state.customSurfaceZoom.toFixed(1)}x`;
        renderCustomMathPlot();
      });
    }

    if (elements.customSurfaceShadedCheckbox) {
      elements.customSurfaceShadedCheckbox.addEventListener("change", (e) => {
        state.customSurfaceShaded = e.target.checked;
        renderCustomMathPlot();
      });
    }

    if (elements.btnPovIso) {
      elements.btnPovIso.addEventListener("click", () => {
        stopAutoRotate();
        state.customSurfaceRot = 35;
        state.customSurfaceTilt = 32;
        state.customSurfaceZoom = 1.0;
        state.customSurfacePanX = 0;
        state.customSurfacePanY = 0;
        updateSurfaceControlsUI();
        renderCustomMathPlot();
      });
    }

    if (elements.btnPovTop) {
      elements.btnPovTop.addEventListener("click", () => {
        stopAutoRotate();
        state.customSurfaceRot = 0;
        state.customSurfaceTilt = 85;
        state.customSurfaceZoom = 1.0;
        state.customSurfacePanX = 0;
        state.customSurfacePanY = 0;
        updateSurfaceControlsUI();
        renderCustomMathPlot();
      });
    }

    if (elements.btnPovFront) {
      elements.btnPovFront.addEventListener("click", () => {
        stopAutoRotate();
        state.customSurfaceRot = 0;
        state.customSurfaceTilt = 5;
        state.customSurfaceZoom = 1.0;
        state.customSurfacePanX = 0;
        state.customSurfacePanY = 0;
        updateSurfaceControlsUI();
        renderCustomMathPlot();
      });
    }

    if (elements.btnPovSide) {
      elements.btnPovSide.addEventListener("click", () => {
        stopAutoRotate();
        state.customSurfaceRot = 90;
        state.customSurfaceTilt = 5;
        state.customSurfaceZoom = 1.0;
        state.customSurfacePanX = 0;
        state.customSurfacePanY = 0;
        updateSurfaceControlsUI();
        renderCustomMathPlot();
      });
    }

    if (elements.btnPovAutoRot) {
      elements.btnPovAutoRot.addEventListener("click", toggleAutoRotate);
    }

    if (elements.btnPovReset) {
      elements.btnPovReset.addEventListener("click", () => {
        stopAutoRotate();
        state.customSurfaceRot = 35;
        state.customSurfaceTilt = 32;
        state.customSurfaceZoom = 1.0;
        state.customSurfacePanX = 0;
        state.customSurfacePanY = 0;
        updateSurfaceControlsUI();
        renderCustomMathPlot();
      });
    }

    // Interacțiune directă cu mouse-ul și touch pe Canvas pentru rotire POV 3D
    if (elements.courseCanvas) {
      const is3DActive = () => (state.courseLabMode === "custom" && (state.customMathSubMode || state.customMathMode) === "surface");

      elements.courseCanvas.addEventListener("mousedown", (e) => {
        if (!is3DActive()) return;
        if (state.customSurfaceAutoRotate) stopAutoRotate();

        isOrbitDragging = true;
        isPanningMode = (e.button === 2 || e.shiftKey);
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        dragStartRot = state.customSurfaceRot;
        dragStartTilt = state.customSurfaceTilt;
        dragStartPanX = state.customSurfacePanX;
        dragStartPanY = state.customSurfacePanY;

        elements.courseCanvas.style.cursor = isPanningMode ? "move" : "grabbing";
        e.preventDefault();
      });

      window.addEventListener("mousemove", (e) => {
        if (!isOrbitDragging || !is3DActive()) return;
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;

        if (isPanningMode) {
          state.customSurfacePanX = dragStartPanX + dx;
          state.customSurfacePanY = dragStartPanY + dy;
        } else {
          let newRot = (dragStartRot + dx * 0.6) % 360;
          if (newRot < 0) newRot += 360;
          state.customSurfaceRot = Math.round(newRot);

          let newTilt = Math.round(dragStartTilt - dy * 0.4);
          state.customSurfaceTilt = Math.max(-75, Math.min(85, newTilt));
        }

        updateSurfaceControlsUI();
        renderCustomMathPlot();
      });

      window.addEventListener("mouseup", () => {
        if (isOrbitDragging) {
          isOrbitDragging = false;
          if (elements.courseCanvas && is3DActive()) {
            elements.courseCanvas.style.cursor = "grab";
          }
        }
      });

      elements.courseCanvas.addEventListener("contextmenu", (e) => {
        if (is3DActive()) e.preventDefault();
      });

      elements.courseCanvas.addEventListener("wheel", (e) => {
        if (!is3DActive()) return;
        if (e.ctrlKey || e.metaKey) return; // Permite zoom-ului general de pagină (Ctrl + Wheel) să aibă prioritate
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.08 : 0.92;
        state.customSurfaceZoom = Math.max(0.4, Math.min(3.5, state.customSurfaceZoom * factor));
        updateSurfaceControlsUI();
        renderCustomMathPlot();
      }, { passive: false });

      elements.courseCanvas.addEventListener("dblclick", () => {
        if (!is3DActive()) return;
        stopAutoRotate();
        state.customSurfaceRot = 35;
        state.customSurfaceTilt = 32;
        state.customSurfaceZoom = 1.0;
        state.customSurfacePanX = 0;
        state.customSurfacePanY = 0;
        updateSurfaceControlsUI();
        renderCustomMathPlot();
      });

      // Touch events (pentru ecrane tactile)
      let touchStartDist = 0;
      elements.courseCanvas.addEventListener("touchstart", (e) => {
        if (!is3DActive()) return;
        if (state.customSurfaceAutoRotate) stopAutoRotate();

        if (e.touches.length === 1) {
          isOrbitDragging = true;
          isPanningMode = false;
          dragStartX = e.touches[0].clientX;
          dragStartY = e.touches[0].clientY;
          dragStartRot = state.customSurfaceRot;
          dragStartTilt = state.customSurfaceTilt;
        } else if (e.touches.length === 2) {
          isOrbitDragging = false;
          const dx = e.touches[0].clientX - e.touches[1].clientX;
          const dy = e.touches[0].clientY - e.touches[1].clientY;
          touchStartDist = Math.hypot(dx, dy);
        }
        e.preventDefault();
      }, { passive: false });

      elements.courseCanvas.addEventListener("touchmove", (e) => {
        if (!is3DActive()) return;
        if (e.touches.length === 1 && isOrbitDragging) {
          const dx = e.touches[0].clientX - dragStartX;
          const dy = e.touches[0].clientY - dragStartY;
          let newRot = (dragStartRot + dx * 0.6) % 360;
          if (newRot < 0) newRot += 360;
          state.customSurfaceRot = Math.round(newRot);

          let newTilt = Math.round(dragStartTilt - dy * 0.4);
          state.customSurfaceTilt = Math.max(-75, Math.min(85, newTilt));
          updateSurfaceControlsUI();
          renderCustomMathPlot();
        } else if (e.touches.length === 2 && touchStartDist > 0) {
          const dx = e.touches[0].clientX - e.touches[1].clientX;
          const dy = e.touches[0].clientY - e.touches[1].clientY;
          const dist = Math.hypot(dx, dy);
          const ratio = dist / touchStartDist;
          state.customSurfaceZoom = Math.max(0.4, Math.min(3.5, state.customSurfaceZoom * ratio));
          touchStartDist = dist;
          updateSurfaceControlsUI();
          renderCustomMathPlot();
        }
        e.preventDefault();
      }, { passive: false });

      elements.courseCanvas.addEventListener("touchend", () => {
        isOrbitDragging = false;
        touchStartDist = 0;
      });
    }

    if (elements.customNtermsSlider) {
      elements.customNtermsSlider.addEventListener("input", (e) => {
        state.customMathNTerms = parseInt(e.target.value, 10);
        if (elements.customNtermsDisplay) elements.customNtermsDisplay.textContent = state.customMathNTerms;
        renderCustomMathPlot();
      });
    }

    if (elements.customSeriesXSlider) {
      elements.customSeriesXSlider.addEventListener("input", (e) => {
        state.customSeriesX = parseFloat(e.target.value);
        if (elements.customSeriesXNum) elements.customSeriesXNum.value = state.customSeriesX.toFixed(2);
        if (elements.customSeriesXDisplay) elements.customSeriesXDisplay.textContent = `x = ${state.customSeriesX.toFixed(2)}`;
        renderCustomMathPlot();
      });
    }

    if (elements.customSeriesXNum) {
      elements.customSeriesXNum.addEventListener("input", (e) => {
        const val = parseFloat(e.target.value);
        if (!isNaN(val)) {
          state.customSeriesX = val;
          if (elements.customSeriesXSlider) elements.customSeriesXSlider.value = Math.max(-5, Math.min(5, val));
          if (elements.customSeriesXDisplay) elements.customSeriesXDisplay.textContent = `x = ${state.customSeriesX.toFixed(2)}`;
          renderCustomMathPlot();
        }
      });
    }

    if (elements.customSeriesStart1) {
      elements.customSeriesStart1.addEventListener("change", (e) => {
        if (e.target.checked) {
          state.customSeriesStartN = 1;
          renderCustomMathPlot();
        }
      });
    }

    if (elements.customSeriesStart0) {
      elements.customSeriesStart0.addEventListener("change", (e) => {
        if (e.target.checked) {
          state.customSeriesStartN = 0;
          renderCustomMathPlot();
        }
      });
    }
  }

  function renderCourseView(moduleId) {
    if (!window.COURSE_MODULES || !elements.viewCourse) return;
    if (moduleId) state.currentCourseModule = moduleId;
    const currentModId = state.currentCourseModule || window.COURSE_MODULES[0].id;
    const mod = window.COURSE_MODULES.find(m => m.id === currentModId) || window.COURSE_MODULES[0];
    const isEn = window.I18N && window.I18N.getCurrentLanguage() === "en";

    const courseModuleTitlesEn = {
      serii_numerice: "1. Numerical Series — From Zero to Elite Problem Solver",
      siruri_functii: "2. Sequences of Functions — Uniform Convergence",
      serii_puteri_taylor: "3. Power Series, Taylor's Formula & Approximations",
      calcul_diferential: "4. Differential Calculus in ℝⁿ — Partial Derivatives & Extrema",
      integrale_improprii: "5. Improper Integrals & Euler Functions",
      formule_integrale: "6. Integral Formulas — Green, Stokes & Gauss-Ostrogradsky"
    };
    const courseModuleBadgesEn = {
      "Fundament al Analizei": "Foundation of Analysis",
      "Punct Cheie de Examen": "Key Exam Topic",
      "Esențial Inginerie & Fizică": "Essential for Engineering & Physics",
      "Capcană Frecventă de Parțial": "Common Midterm Pitfall",
      "Top Formulă de Examen": "Top Exam Formula"
    };

    const modTitle = isEn && courseModuleTitlesEn[mod.id] ? courseModuleTitlesEn[mod.id] : mod.title;
    const modBadge = isEn && courseModuleBadgesEn[mod.badge] ? courseModuleBadgesEn[mod.badge] : (mod.badge || "Modul");

    // Randare pastile / butoane module de curs
    if (elements.courseModulePills) {
      elements.courseModulePills.innerHTML = "";
      window.COURSE_MODULES.forEach(m => {
        const btn = document.createElement("button");
        btn.type = "button";
        const isActive = m.id === mod.id;
        btn.className = `px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
          isActive
            ? "bg-indigo-600 text-white border-indigo-400 shadow-md shadow-indigo-600/30 scale-105"
            : "bg-slate-800/80 text-slate-300 border-slate-700/80 hover:bg-slate-700 hover:text-white"
        }`;
        const rawTitle = isEn && courseModuleTitlesEn[m.id] ? courseModuleTitlesEn[m.id] : m.title;
        const shortTitle = rawTitle.split("—")[0].trim();
        btn.textContent = shortTitle;
        btn.addEventListener("click", () => renderCourseView(m.id));
        elements.courseModulePills.appendChild(btn);
      });
    }

    // Header modul
    if (elements.courseModuleBadge) elements.courseModuleBadge.textContent = modBadge;
    if (elements.courseModuleTitle) elements.courseModuleTitle.textContent = modTitle;
    if (elements.courseModuleSummary) elements.courseModuleSummary.textContent = mod.summary;

    // Continut teorie & strategii
    if (elements.courseTheoryContent) {
      elements.courseTheoryContent.innerHTML = mod.theory_html || "";
    }

    // Exemple de examen rezolvate pas cu pas
    if (elements.courseExamplesContainer) {
      elements.courseExamplesContainer.innerHTML = "";
      if (mod.examples && mod.examples.length > 0) {
        mod.examples.forEach(ex => {
          const card = document.createElement("div");
          card.className = "p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-3";

          let stepsHtml = "";
          (ex.steps || []).forEach((step, sIdx) => {
            stepsHtml += `
              <div class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <span class="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-bold flex items-center justify-center shrink-0 text-[10px] mt-0.5">${sIdx + 1}</span>
                <div class="flex-1 leading-relaxed">${step}</div>
              </div>
            `;
          });

          card.innerHTML = `
            <div class="flex items-center justify-between">
              <h5 class="text-xs sm:text-sm font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide">${ex.title}</h5>
              <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">${isEn ? "Model Example" : "Exercițiu Model"}</span>
            </div>
            <div class="p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-medium">
              ${ex.statement_latex}
            </div>
            <div class="space-y-2 pt-1">
              ${stepsHtml}
            </div>
            ${ex.conclusion ? `
              <div class="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/50 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                ${isEn ? "🎯 Conclusion:" : "🎯 Concluzie:"} ${ex.conclusion}
              </div>
            ` : ""}
          `;
          elements.courseExamplesContainer.appendChild(card);
        });
      }
    }

    // Laborator Vizual Interactiv Canvas
    initCourseLabEvents();

    const isCustom = state.courseLabMode === "custom";

    if (elements.courseTabClassic) {
      elements.courseTabClassic.className = !isCustom
        ? "flex-1 py-1.5 px-2 rounded-lg font-bold text-center transition-all bg-indigo-600 text-white shadow-sm text-[11px] sm:text-xs"
        : "flex-1 py-1.5 px-2 rounded-lg font-medium text-center transition-all text-slate-400 hover:text-white hover:bg-slate-800 text-[11px] sm:text-xs";
    }
    if (elements.courseTabCustom) {
      elements.courseTabCustom.className = isCustom
        ? "flex-1 py-1.5 px-2 rounded-lg font-bold text-center transition-all bg-indigo-600 text-white shadow-sm text-[11px] sm:text-xs"
        : "flex-1 py-1.5 px-2 rounded-lg font-medium text-center transition-all text-slate-400 hover:text-white hover:bg-slate-800 text-[11px] sm:text-xs";
    }

    if (elements.courseControlsContainer) {
      elements.courseControlsContainer.classList.toggle("hidden", isCustom);
    }
    if (elements.courseCustomControls) {
      elements.courseCustomControls.classList.toggle("hidden", !isCustom);
    }

    if (isCustom) {
      if (elements.courseGraphicTitle) elements.courseGraphicTitle.textContent = "Laborator Personalizat: Funcții 2D, Curbe Implicite, Suprafețe 3D & Serii";
      if (elements.courseGraphicDesc) elements.courseGraphicDesc.textContent = "Introdu orice formulă: funcție f(x) (cu derivate și integrale), ecuație carteziană 2D (ex: x² + y² = 9), suprafață 3D sau serie numerică ∑ a_n.";
      renderCustomChips();
      renderCustomMathPlot();
    } else {
      if (mod.graphic && elements.courseCanvas && window.COURSE_GRAPHICS) {
        if (elements.courseGraphicTitle) elements.courseGraphicTitle.textContent = mod.graphic.title;
        if (elements.courseGraphicDesc) elements.courseGraphicDesc.textContent = mod.graphic.description;

        const renderGraphic = (param) => {
          const fn = window.COURSE_GRAPHICS[mod.graphic.type];
          if (typeof fn === "function") {
            fn(elements.courseCanvas, param);
          }
        };

        if (elements.courseControlsContainer) {
          elements.courseControlsContainer.innerHTML = "";

          if (mod.graphic.options) {
            // Butoane pentru optiuni / tipuri de serii sau functii
            let currentOpt = mod.graphic.options[0].id;
            const group = document.createElement("div");
            group.className = "grid grid-cols-1 gap-2";

            mod.graphic.options.forEach((opt, idx) => {
              const btn = document.createElement("button");
              btn.type = "button";
              const isSel = idx === 0;
              btn.className = `text-left px-3 py-2 rounded-lg text-xs font-medium transition-all border ${
                isSel
                  ? "bg-indigo-600 text-white border-indigo-500 shadow-sm font-semibold"
                  : "bg-slate-900/70 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-white"
              }`;
              btn.textContent = opt.label;
              btn.addEventListener("click", () => {
                group.querySelectorAll("button").forEach(b => {
                  b.classList.remove("bg-indigo-600", "text-white", "border-indigo-500", "shadow-sm", "font-semibold");
                  b.classList.add("bg-slate-900/70", "text-slate-300", "border-slate-700");
                });
                btn.classList.add("bg-indigo-600", "text-white", "border-indigo-500", "shadow-sm", "font-semibold");
                btn.classList.remove("bg-slate-900/70", "text-slate-300", "border-slate-700");
                renderGraphic(opt.id);
              });
              group.appendChild(btn);
            });
            elements.courseControlsContainer.appendChild(group);
            renderGraphic(currentOpt);

          } else if (mod.graphic.slider) {
            // Slider de parametri dinamici
            const s = mod.graphic.slider;
            let currentVal = s.default;

            const wrap = document.createElement("div");
            wrap.className = "space-y-2";
            const isScaled = s.label.includes("val/10");
            const formatVal = (v) => isScaled ? (v / 10).toFixed(1) : v;

            wrap.innerHTML = `
              <div class="flex items-center justify-between text-xs">
                <label class="font-semibold text-slate-300">${s.label}:</label>
                <span id="course-slider-val" class="font-mono font-bold text-indigo-400 bg-slate-900 px-2.5 py-0.5 rounded border border-slate-700">${formatVal(currentVal)}</span>
              </div>
              <input type="range" min="${s.min}" max="${s.max}" step="${s.step}" value="${s.default}" class="w-full accent-indigo-500 cursor-pointer">
              <div class="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>Min: ${formatVal(s.min)}</span>
                <span>Max: ${formatVal(s.max)}</span>
              </div>
            `;

            const input = wrap.querySelector("input[type=range]");
            const valDisplay = wrap.querySelector("#course-slider-val");
            input.addEventListener("input", (e) => {
              const val = parseFloat(e.target.value);
              valDisplay.textContent = formatVal(val);
              renderGraphic(val);
            });

            elements.courseControlsContainer.appendChild(wrap);
            renderGraphic(currentVal);
          }
        }
      }
    }

    // Render LaTeX pe intreg view-ul de curs
    renderLatex(elements.viewCourse);
  }

  // ==========================================================
  // GHID TEORIE BOGAT & BINE FORMATAT (DIN window.THEORY_DATA)
  // ==========================================================

  function renderTheoryView() {
    if (!elements.theoryContent || !elements.theoryChapterSelect) return;
    const selectedCh = elements.theoryChapterSelect.value || "serii_numerice";

    // Evidentiem pastila activa
    if (elements.theoryPillsNav) {
      elements.theoryPillsNav.querySelectorAll(".theory-pill-btn").forEach(btn => {
        if (btn.dataset.ch === selectedCh) {
          btn.classList.add("bg-indigo-600", "text-white", "border-indigo-600", "font-bold");
        } else {
          btn.classList.remove("bg-indigo-600", "text-white", "border-indigo-600", "font-bold");
        }
      });
    }

    const theoryObj = window.THEORY_DATA && window.THEORY_DATA[selectedCh];
    if (!theoryObj) {
      elements.theoryContent.innerHTML = `<div class="p-6 text-slate-400">Selectează un capitol pentru a afișa breviarul teoretic.</div>`;
      return;
    }

    let sectionsHtml = "";
    (theoryObj.sections || []).forEach(sec => {
      const badgeColors = {
        blue: "bg-blue-500/20 text-blue-300 border-blue-500/40",
        emerald: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
        amber: "bg-amber-500/20 text-amber-300 border-amber-500/40",
        purple: "bg-purple-500/20 text-purple-300 border-purple-500/40"
      };
      const bClass = badgeColors[sec.badgeColor] || badgeColors.blue;

      sectionsHtml += `
        <div class="rounded-2xl bg-slate-900 text-slate-100 border border-slate-800 shadow-lg overflow-hidden">
          <div class="px-5 py-3.5 bg-slate-800/70 border-b border-slate-700/80 flex items-center justify-between flex-wrap gap-2">
            <h3 class="text-sm sm:text-base font-bold text-white">${sec.heading}</h3>
            ${sec.badge ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${bClass}">${sec.badge}</span>` : ""}
          </div>
          <div class="p-5 text-sm leading-relaxed space-y-3">
            ${sec.content_html}
          </div>
        </div>
      `;
    });

    const isEn = window.I18N && window.I18N.getCurrentLanguage() === "en";
    const ch = (window.MATH_CHAPTERS || []).find(c => c.id === selectedCh);
    const titleDisplay = (isEn && ch) ? `${ch.icon} ${window.I18N.getChapterName(ch.id, theoryObj.title)}` : theoryObj.title;
    const subTitleDisplay = isEn ? "All fundamental formulas, convergence tests, and essential series expansions" : (theoryObj.subtitle || "");

    elements.theoryContent.innerHTML = `
      <div class="space-y-5">
        <div class="p-5 rounded-2xl bg-gradient-to-r from-indigo-900/90 via-slate-900 to-violet-950/90 text-white border border-indigo-500/30 shadow-md">
          <h2 class="text-xl font-bold">${titleDisplay}</h2>
          <p class="text-xs sm:text-sm text-indigo-200 mt-1">${subTitleDisplay}</p>
        </div>
        <div class="space-y-5">
          ${sectionsHtml}
        </div>
      </div>
    `;

    renderLatex(elements.theoryContent);
  }

  if (elements.theoryChapterSelect) {
    elements.theoryChapterSelect.addEventListener("change", renderTheoryView);
  }

  // ==========================================
  // GENERATOR BILET EXAMEN
  // ==========================================

  if (elements.generateExamBtn) {
    elements.generateExamBtn.addEventListener("click", () => {
      const checkedBoxes = Array.from(document.querySelectorAll('input[name="examChapter"]:checked')).map(cb => cb.value);
      if (checkedBoxes.length === 0) {
        showToast("Selectează cel puțin un capitol pentru test!");
        return;
      }

      const count = parseInt(elements.examCountInput ? elements.examCountInput.value : 4) || 4;
      const eligible = allExercises.filter(e => checkedBoxes.includes(e.chapterId));

      if (eligible.length === 0) {
        showToast("Nu există exerciții în capitolele selectate.");
        return;
      }

      const shuffled = [...eligible].sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, Math.min(count, shuffled.length));

      const isEn = window.I18N && window.I18N.getCurrentLanguage() === "en";
      let html = `
        <div class="p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm print:border-none print:shadow-none">
          <div class="text-center mb-6 pb-4 border-b border-slate-200 dark:border-slate-800">
            <h3 class="text-xl font-bold text-slate-900 dark:text-white uppercase tracking-wide">${isEn ? "Exam Paper / Assessment Test" : "Bilet de Examen / Test de Verificare"}</h3>
            <p class="text-xs text-slate-500 mt-1">${isEn ? `Mathematical Analysis Guide • Problem Collection • ${selected.length} problems` : `Ghid Analiză Matematică • Culegere de Probleme • ${selected.length} subiecte`}</p>
          </div>
          <div class="space-y-6">
      `;

      selected.forEach((ex, idx) => {
        const ch = (window.MATH_CHAPTERS || []).find(c => c.id === ex.chapterId) || { name: ex.chapterId };
        const chName = window.I18N ? window.I18N.getChapterName(ex.chapterId, ch.name) : ch.name;
        const stmtDisplay = window.I18N ? window.I18N.translateStatement(ex.statement, ex.id) : ex.statement;
        let diffName = ex.difficulty;
        if (isEn) {
          if (diffName === "Ușor") diffName = "Easy";
          else if (diffName === "Avansat") diffName = "Advanced";
          else diffName = "Medium";
        }
        html += `
          <div class="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <div class="flex items-center justify-between mb-2">
              <span class="font-bold text-indigo-600 dark:text-indigo-400 text-sm">${isEn ? `Problem ${idx + 1}` : `Subiectul ${idx + 1}`} (${ex.id} • ${chName})</span>
              <span class="text-xs text-slate-500">${isEn ? "Difficulty" : "Dificultate"}: ${diffName}</span>
            </div>
            <div class="text-base text-slate-900 dark:text-slate-100 font-serif leading-relaxed mb-3">
              ${stmtDisplay}
            </div>
            <div class="pt-2 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center text-xs text-slate-500 print:hidden">
              <span>${isEn ? `Page ${ex.page} of PDF (Ex. ${ex.number})` : `Pag. ${ex.page} din PDF (Ex. ${ex.number})`}</span>
              <div class="flex items-center gap-3">
                <button class="text-emerald-600 dark:text-emerald-400 hover:underline font-semibold open-theory-btn flex items-center gap-1" data-id="${ex.id}">
                  <span>${isEn ? "📚 Theory" : "📚 Teorie"}</span>
                </button>
                <button class="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold open-modal-btn" data-id="${ex.id}">
                  ${isEn ? "Solve or view solution &rarr;" : "Rezolvă sau vezi rezolvarea &rarr;"}
                </button>
              </div>
            </div>
          </div>
        `;
      });

      html += `</div></div>`;
      elements.examResultsContainer.innerHTML = html;
      renderLatex(elements.examResultsContainer);

      elements.examResultsContainer.querySelectorAll(".open-modal-btn").forEach(btn => {
        btn.addEventListener("click", () => openSolutionModal(btn.dataset.id));
      });

      elements.examResultsContainer.querySelectorAll(".open-theory-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          openSolutionModal(btn.dataset.id);
          switchModalTab("theory");
        });
      });

      showToast("Biletul a fost generat! Succes la rezolvare! 🎯");
    });
  }

  if (elements.printExamBtn) {
    elements.printExamBtn.addEventListener("click", () => window.print());
  }

  // ==========================================
  // PAGINA DE STATISTICI & PROGRES PE CAPITOLE
  // ==========================================

  function renderStatsView() {
    if (!elements.statsContainer || !window.MATH_CHAPTERS) return;

    let html = `<div class="grid grid-cols-1 md:grid-cols-2 gap-4">`;

    window.MATH_CHAPTERS.forEach(ch => {
      const chapterExercises = allExercises.filter(e => e.chapterId === ch.id);
      const totalInChapter = chapterExercises.length;
      let solvedInChapter = 0;
      let photoInChapter = 0;

      chapterExercises.forEach(ex => {
        const sol = userSolutions[ex.id];
        if (sol) {
          if (sol.status === "solved" || sol.status === "verified") solvedInChapter++;
          if ((sol.images && sol.images.length > 0) || (sol.drawings && sol.drawings.length > 0)) photoInChapter++;
        }
      });

      const pct = totalInChapter > 0 ? Math.round((solvedInChapter / totalInChapter) * 100) : 0;

      html += `
        <div class="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-2">
              <div class="flex items-center gap-2">
                <span class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-sm">
                  ${ch.icon}
                </span>
                <div>
                  <h4 class="font-bold text-slate-900 dark:text-white text-base leading-tight">${window.I18N ? window.I18N.getChapterName(ch.id, ch.name) : ch.name}</h4>
                  <span class="text-[11px] text-slate-400">${isEn ? `Pages ${ch.pdfPages} of PDF • ${totalInChapter} exercises` : `Paginile ${ch.pdfPages} din PDF • ${totalInChapter} exerciții`}</span>
                </div>
              </div>
              <span class="text-xs font-bold ${pct === 100 ? 'text-emerald-500' : 'text-indigo-600 dark:text-indigo-400'}">${pct}%</span>
            </div>
            <p class="text-xs text-slate-500 dark:text-slate-400 mb-3">${ch.description}</p>
          </div>

          <div>
            <div class="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden mb-2">
              <div class="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-full transition-all duration-500" style="width: ${pct}%"></div>
            </div>
            <div class="flex items-center justify-between text-xs text-slate-500">
              <span>${isEn ? "Solved:" : "Rezolvate:"} <strong>${solvedInChapter}</strong> / ${totalInChapter}</span>
              <span>${isEn ? "With photos/notebook:" : "Cu poze/caiet:"} <strong>${photoInChapter}</strong></span>
              <button class="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold filter-chapter-btn" data-chapter="${ch.id}">
                ${isEn ? "View exercises &rarr;" : "Vezi exercițiile &rarr;"}
              </button>
            </div>
          </div>
        </div>
      `;
    });

    html += `</div>`;
    elements.statsContainer.innerHTML = html;

    elements.statsContainer.querySelectorAll(".filter-chapter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.selectedChapter = btn.dataset.chapter;
        if (elements.chapterFilter) elements.chapterFilter.value = state.selectedChapter;
        switchMainView("table");
        state.currentPage = 1;
        renderExercisesTable();
      });
    });
  }

  // ==========================================
  // EXPORT / IMPORT BACKUP
  // ==========================================

  if (elements.exportBtn) {
    elements.exportBtn.addEventListener("click", async () => {
      try {
        const jsonStr = await window.exerciseDB.exportAll();
        const blob = new Blob([jsonStr], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Ghid_Analiza_Matematica_Backup_${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast("Backup descărcat cu succes! Păstrează-l în siguranță. 💾");
      } catch (err) {
        showToast("Eroare la export: " + err.message);
      }
    });
  }

  if (elements.importBtn && elements.importInput) {
    elements.importBtn.addEventListener("click", () => elements.importInput.click());

    elements.importInput.addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = async (event) => {
        try {
          const count = await window.exerciseDB.importAll(event.target.result);
          userSolutions = await window.exerciseDB.getAllSolutions();
          updateGlobalStats();
          renderExercisesTable();
          showToast(`Import reușit! S-au restaurat ${count} rezolvări! 🎉`);
        } catch (err) {
          alert("Eroare la importul fișierului JSON: " + err.message);
        }
      };
      reader.readAsText(file);
      elements.importInput.value = "";
    });
  }

  // ==========================================
  // INITIALIZARE APLICATIE (INSTANTANEE + SYNC DB)
  // ==========================================
  initChapterFilters();
  updateDropdownsLanguage();
  updateGlobalStats();
  renderExercisesTable();
  renderTheoryView();

  // Sincronizare asincrona din IndexedDB (fara sa blocheze randarea initiala)
  if (window.exerciseDB && window.exerciseDB.getAllSolutions) {
    window.exerciseDB.getAllSolutions().then((dbSolutions) => {
      if (dbSolutions && Object.keys(dbSolutions).length > 0) {
        userSolutions = { ...userSolutions, ...dbSolutions };
        updateGlobalStats();
        renderExercisesTable();
      }
    }).catch((err) => {
      console.warn("Sincronizare DB optionala:", err);
    });
  }

  // Re-randare dinamica la schimbarea limbii (Romana / Engleza)
  window.reapplyLanguage = function() {
    initChapterFilters();
    updateDropdownsLanguage();
    updateGlobalStats();
    renderExercisesTable();
    renderTheoryView();
    if (elements.viewCourse && !elements.viewCourse.classList.contains("hidden")) {
      renderCourseView();
    }
    // Daca modalul de rezolvare este deschis in acest moment, actualizam datele si enuntul
    if (state.currentModalExId) {
      const ex = allExercises.find(e => e.id === state.currentModalExId);
      if (ex) {
        const isEn = window.I18N && window.I18N.getCurrentLanguage() === "en";
        const ch = (window.MATH_CHAPTERS || []).find(c => c.id === ex.chapterId) || { name: ex.chapterId };
        if (elements.modalChapterBadge) elements.modalChapterBadge.textContent = window.I18N ? window.I18N.getChapterName(ex.chapterId, ch.name) : ch.name;
        if (elements.modalPageBadge) elements.modalPageBadge.textContent = isEn ? `Page ${ex.page} • Exercise ${ex.number}` : `Pagina ${ex.page} • Exercițiul ${ex.number}`;
        let diffName = ex.difficulty;
        if (isEn) {
          if (diffName === "Ușor") diffName = "Easy";
          else if (diffName === "Avansat") diffName = "Advanced";
          else diffName = "Medium";
        }
        if (elements.modalDifficultyBadge) elements.modalDifficultyBadge.textContent = isEn ? `Difficulty: ${diffName}` : `Dificultate: ${diffName}`;
        if (elements.modalStatement) {
          elements.modalStatement.innerHTML = window.I18N ? window.I18N.translateStatement(ex.statement, ex.id) : ex.statement;
          renderLatex(elements.modalStatement);
        }
      }
    }
  };

  window.addEventListener("app-language-changed", window.reapplyLanguage);
}

// Initializare garantata si robusta indiferent de starea readyState a documentului
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}