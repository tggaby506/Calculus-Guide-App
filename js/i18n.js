/**
 * i18n.js - Sistem complet de internaționalizare bilingv (Română / Engleză)
 * Ghid Analiză Matematică
 * Traducere profundă pentru: Meniu, Butoane, Formulare, Dropdowns,
 * Enunțuri Matematice (379 Exerciții), Categorii / Criterii, Modaluri și Simulatoare.
 */

(function () {
  const translations = {
    ro: {
      app_title: "Ghid Analiză Matematică",
      app_subtitle: "Culegere completă Analiză Matematică & Caiet interactiv de rezolvări",
      header_badge: "379 Exerciții • Pag. 1–26",

      // Navigare
      nav_table: "📋 Tabel Exerciții",
      nav_course: "🎓 Curs & Grafice",
      nav_theory: "📖 Ghid Teorie & Formule",
      nav_exam: "🎯 Test / Examen",
      nav_stats: "📊 Progres",

      // Actiuni Header
      backup_title: "Descarcă backup JSON cu toate rezolvările și pozele salvate",
      backup_label: "Backup",
      restore_title: "Restaurează rezolvările dintr-un backup JSON anterior",
      restore_label: "Restaurare",
      dark_toggle_title: "Comută tema întunecată / luminoasă",
      lang_switch_title: "Comută limba în Engleză / Switch to English",

      // Statistici Header
      stat_total: "Total exerciții în PDF:",
      stat_solved: "Rezolvate:",
      stat_photos: "Cu poze/schițe atașate:",
      stat_progress: "Progres rezolvare:",

      // Filtre & Cautare
      filter_chapter: "Capitol",
      filter_all_chapters: "Toate capitolele",
      filter_status: "Stare",
      filter_all_status: "Toate stările",
      filter_has_sol: "Doar cu rezolvare atașată ✍️📷",
      filter_favs: "Doar favorite ★",
      filter_solved: "Rezolvate ✓",
      filter_verified: "Verificate ★",
      filter_in_progress: "În lucru ⏳",
      filter_unsolved: "Nerezolvate ○",
      filter_unsolved_only: "Doar nerezolvate",
      filter_solved_only: "Doar rezolvate",
      filter_photos_only: "Doar cu poze/schițe",
      filter_difficulty: "Dificultate",
      filter_all_diff: "Toate dificultățile",
      filter_diff_easy: "Ușor",
      filter_diff_medium: "Mediu",
      filter_diff_hard: "Avansat",
      search_placeholder: "Căutare după enunț sau ID (ex: SN-01, Euler, Taylor)...",
      search_free_label: "Căutare liberă",
      search_clear: "Șterge",
      search_results: "Rezultate găsite:",
      loading_exercises: "Se încarcă exercițiile...",

      // Coloane Tabel
      col_id: "ID",
      col_chapter_page: "Capitol & Pagină",
      col_statement: "Enunț Matematic",
      col_difficulty: "Dificultate",
      col_status: "Stare",
      col_actions: "Acțiuni",
      btn_solve: "Rezolvă",
      btn_view_solution: "Vezi Soluția",
      status_solved: "Rezolvat",
      status_unsolved: "Nerezolvat",
      status_in_progress: "În lucru",
      status_verified: "Verificat",
      diff_easy: "Ușor",
      diff_medium: "Mediu",
      diff_hard: "Avansat",

      // Paginare
      btn_prev_page: "« Înapoi",
      btn_next_page: "Înainte »",

      // Modal Rezolvare
      modal_title: "Rezolvare & Notițe Personale",
      modal_statement_header: "ENUNȚ EXERCIȚIU:",
      modal_show_theory_btn: "Arată Teoria Necesară",
      modal_theory_box_title: "📚 Teorie Strict Necesară",
      modal_status_label: "Stare exercițiu:",
      modal_status_unsolved: "○ Nerezolvat",
      modal_status_in_progress: "⏳ În lucru",
      modal_status_solved: "✓ Rezolvat",
      modal_status_verified: "★ Verificat",
      modal_fav_add: "☆ Adaugă la favorite",
      modal_fav_remove: "★ Elimină din favorite",
      modal_prev_btn: "← Anteriorul",
      modal_next_btn: "Următorul →",
      modal_close_btn: "Închide ✕",
      modal_hint_title: "💡 Indiciu de rezolvare",
      modal_sol_title: "🎯 Soluție de referință & Concluzie",
      tab_text: "✍️ Text & Formule Matematice",
      tab_canvas: "🎨 Pânză Schiță / Desen",
      tab_photos: "📷 Poze Caiet / Scanări",
      tab_hint: "💡 Indiciu & Rezolvare Ghid",
      tab_theory: "📚 Teorie Necesară",

      // Formula Toolbar
      vmath_formulas: "FORMULE VIZUALE:",
      vmath_symbols: "SIMBOLURI DIRECTE:",
      vmath_btn_sqrt: "Radical",
      vmath_btn_nthroot: "Radical ord. n",
      vmath_btn_frac: "Fracție",
      vmath_btn_parens: "Paranteze",
      vmath_btn_brackets: "[ Drepte ]",
      vmath_btn_braces: "{ Acolade }",
      vmath_btn_system: "Sistem",
      vmath_btn_abs: "Modul",
      vmath_btn_fact: "Factorial",
      vmath_btn_pow: "Putere",
      vmath_btn_sub: "Indice",
      vmath_btn_sum: "Sumă",
      vmath_btn_int: "Integrală",
      vmath_btn_lim: "Limită",
      vmath_btn_diff: "Derivată",
      editor_instructions: "Caiet de rezolvare (scrie direct textul și apasă pe butoanele de mai sus pentru a insera radicali, fracții, limite sau simboluri):",
      editor_visual_toggle: "Afișare matematică vizuală",
      editor_verify_btn: "Verifică Rezolvarea pe Scurt",
      btn_save_close: "Salvează și Închide",
      btn_mark_solved: "Marchează ca Rezolvat",
      btn_mark_unsolved: "Marchează ca Nerezolvat",
      btn_clear_all: "Șterge Tot",

      // Canvas Schita
      canvas_pencil: "✏️ Creion",
      canvas_eraser: "🧹 Radieră (cu cerc vizibil)",
      canvas_size_label: "Mărime:",
      canvas_undo: "↩ Anulează",
      canvas_redo: "↪ Refă",
      canvas_expand: "➕ Mărește pânza (+400px jos)",
      canvas_fullscreen: "⛶ Fullscreen",
      canvas_clear: "🗑️ Curăță tot",
      canvas_save: "💾 Salvează în rezolvare",
      canvas_dimensions: "Dimensiune pânză:",

      // Poze & Scanari
      photos_drop_hint: "Apasă aici pentru a alege imagini sau trage fișierele foto aici",
      photos_attached_title: "Imagini și schițe atașate la acest exercițiu:",

      // Laborator & Grafice
      lab_title: "Laborator Personalizat: Funcții 2D, Curbe Implicite, Suprafețe 3D & Serii",
      lab_desc: "Introdu orice formulă: funcție f(x) (cu derivate și integrale), ecuație carteziană 2D, suprafață 3D sau serie numerică ∑ a_n.",
      lab_btn_classic: "📊 Exemple Clasice",
      lab_btn_custom: "🔬 Funcție / Serie Personalizată",
      lab_mode_func: "📈 Funcție f(x)",
      lab_mode_deriv: "📐 Derivată f'(x)",
      lab_mode_integ: "∫ Integrală & Arie",
      lab_mode_curve: "Curbă 2D F(x, y)=0",
      lab_mode_surf: "🌐 Suprafață 3D",
      lab_mode_series: "🔢 Serie ∑ a de n",
      lab_sim_live: "Simulare Live",
      lab_rotate_hint: "Trage cu mouse-ul pentru rotație POV 3D • Scroll: Zoom • Dublu-click: Reset",
      lab_camera_3d: "Cameră 3D",
      lab_input_formula_label: "Introduceți Formula Matematică:",
      lab_quick_suggestions: "Sugestii rapide (click pentru test):",
      lab_tools_title: "Instrumente de Analiză Matematică:",
      lab_overlay_plot: "Suprapune pe grafic",
      lab_tangent_point: "Punct de Tangență x₀ (analiză pantă instantanee):",
      lab_domain_interval: "Interval Domeniu [ -x, +x ]:",
      lab_lower_limit: "Limita Inferioară a:",
      lab_upper_limit: "Limita Superioară b:",
      area_continuous: "Arie Continuă",
      area_riemann: "Sume Riemann",
      area_trapezoids: "Trapeze",
      riemann_subdivisions: "Număr Subdiviziuni Riemann (N dreptunghiuri):",
      domain_scale_2d: "Domeniu Scală 2D [ -R, +R ] (ambele axe X, Y):",
      domain_scale_3d: "Domeniu [ -R, +R ] (pe ambele axe x, y):",
      rotation_horiz: "Rotație Orizontală (Azimut):",
      rotation_vert: "Înclinație Verticală (Tilt):",
      zoom_dist: "Zoom / Distanță Cameră (sau Scroll):",
      pov_perspectives: "Perspective Rapide (POV):",
      pov_drag_hint: "Click direct pe grafic și trage",
      pov_isometric: "Izometric",
      pov_top: "De Sus",
      pov_front: "Din Față",
      pov_side: "Din Lateral",
      pov_autorotate: "▶ Auto-Rotație",
      pov_reset: "↺ Reset",
      shading_translucent: "Fețe Translucide Shaded (Adâncime 3D & Sortare Panou)",
      series_terms_n: "Număr de termeni cumulați N:",
      series_start_idx: "Indexul primului termen al seriei:",

      // Curs & Ghid
      course_title: "🎓 Curs Interactiv de Analiză Matematică",
      course_subtitle: "Ghidul Esențial de Concepte, Algoritmi de Examen & Reprezentări Grafice",
      course_desc: "Înțelege geometria din spatele formulelor, algoritmii riguroși de atac pentru examen, însoțiți de exemple detaliate și simulări interactive Canvas.",
      course_modules_badge: "7 Module & Laborator Grafic",
      course_modules: "Module de Curs",
      course_step_by_step: "📝 Exemple Rezolvate Pas cu Pas (Tipare de Examen)",
      course_model_ex: "Exercițiu Model",
      course_key_points: "Ce urmărește profesorul la examen:",

      // Ghid Teorie & Formule
      theory_title: "📖 Ghid de Teorie & Formule",
      theory_h2: "📖 Breviar Complet de Teorie, Sume, Limite Remarcabile & Criterii",
      theory_desc: "Toate formulele de la sume, limitele remarcabile, dezvoltările Taylor și algoritmii de rezolvare pe capitole.",
      theory_subtitle: "Toate formulele fundamentale, criterii de convergență și dezvoltări esențiale",
      theory_search_placeholder: "Caută în teoria matematică...",

      // Test / Examen
      exam_title: "🎯 Test / Examen",
      exam_h2: "Generator de Test / Bilet de Examen",
      exam_desc: "Alege capitolele și numărul de subiecte pentru o simulare de parțial sau examen.",
      exam_select_ch: "Selectează capitolele:",
      exam_num_ex: "Număr de exerciții:",
      exam_recommended: "Recomandat: 3 sau 4 subiecte",
      exam_generate_btn: "🎲 Generează Bilet Aleatoriu",
      exam_print_btn: "🖨️ Printează / Salvează PDF",
      exam_btn_generate: "Generează Test Nou (4 Exerciții)",
      exam_btn_submit: "Trimite Testul pentru Notare",
      exam_time_left: "Timp Rămas:",

      // Progres
      stats_overview_title: "📊 Raport Detaliat de Progres & Soluții",
      progress_h2: "Progres detaliat pe capitole (379 Exerciții)",
      progress_desc: "Urmărește câte exerciții ai rezolvat și unde ai atașat poze sau rezolvări din fiecare capitol.",
      stats_chapter_breakdown: "Distribuție pe Capitole",

      // Toast & Mesaje
      toast_saved: "Rezolvarea a fost salvată cu succes!",
      toast_copied: "Copiat în clipboard!",
      toast_restored: "Rezolvările au fost restaurate cu succes!",
      toast_backup_downloaded: "Fișierul de backup a fost descărcat!",
      toast_marked_solved: "Exercițiul a fost marcat ca rezolvat!",
      toast_marked_unsolved: "Exercițiul a fost marcat ca nerezolvat!"
    },

    en: {
      app_title: "Mathematical Analysis Guide",
      app_subtitle: "Complete Mathematical Analysis Collection & Interactive Solution Notebook",
      header_badge: "379 Exercises • Pages 1–26",

      // Navigation
      nav_table: "📋 Exercise Table",
      nav_course: "🎓 Course & Plots",
      nav_theory: "📖 Theory & Formulas",
      nav_exam: "🎯 Test / Exam",
      nav_stats: "📊 Progress",

      // Header Actions
      backup_title: "Download JSON backup with all saved solutions and drawings",
      backup_label: "Backup",
      restore_title: "Restore solutions from a previous JSON backup file",
      restore_label: "Restore",
      dark_toggle_title: "Toggle dark / light theme",
      lang_switch_title: "Comută limba în Română / Switch to Romanian",

      // Statistics Header
      stat_total: "Total exercises in PDF:",
      stat_solved: "Solved:",
      stat_photos: "With photos/drawings:",
      stat_progress: "Solution progress:",

      // Filters & Search
      filter_chapter: "Chapter",
      filter_all_chapters: "All chapters",
      filter_status: "Status",
      filter_all_status: "All statuses",
      filter_has_sol: "With solution attached ✍️📷",
      filter_favs: "Favorites only ★",
      filter_solved: "Solved ✓",
      filter_verified: "Verified ★",
      filter_in_progress: "In progress ⏳",
      filter_unsolved: "Unsolved ○",
      filter_unsolved_only: "Only unsolved",
      filter_solved_only: "Only solved",
      filter_photos_only: "Only with photos/drawings",
      filter_difficulty: "Difficulty",
      filter_all_diff: "All difficulties",
      filter_diff_easy: "Easy",
      filter_diff_medium: "Medium",
      filter_diff_hard: "Advanced",
      search_placeholder: "Search by statement or ID (e.g., SN-01, Euler, Taylor)...",
      search_free_label: "Search filter",
      search_clear: "Clear",
      search_results: "Results found:",
      loading_exercises: "Loading exercises...",

      // Table Columns
      col_id: "ID",
      col_chapter_page: "Chapter & Page",
      col_statement: "Mathematical Statement",
      col_difficulty: "Difficulty",
      col_status: "Status",
      col_actions: "Actions",
      btn_solve: "Solve",
      btn_view_solution: "View Solution",
      status_solved: "Solved",
      status_unsolved: "Unsolved",
      status_in_progress: "In Progress",
      status_verified: "Verified",
      diff_easy: "Easy",
      diff_medium: "Medium",
      diff_hard: "Advanced",

      // Pagination
      btn_prev_page: "« Previous",
      btn_next_page: "Next »",

      // Exercise Modal
      modal_title: "Solution & Personal Notes",
      modal_statement_header: "EXERCISE STATEMENT:",
      modal_show_theory_btn: "Show Required Theory",
      modal_theory_box_title: "📚 Required Theory",
      modal_status_label: "Exercise status:",
      modal_status_unsolved: "○ Unsolved",
      modal_status_in_progress: "⏳ In Progress",
      modal_status_solved: "✓ Solved",
      modal_status_verified: "★ Verified",
      modal_fav_add: "☆ Add to favorites",
      modal_fav_remove: "★ Remove from favorites",
      modal_prev_btn: "← Previous",
      modal_next_btn: "Next →",
      modal_close_btn: "Close ✕",
      modal_hint_title: "💡 Solution Hint",
      modal_sol_title: "🎯 Reference Solution & Conclusion",
      tab_text: "✍️ Text & Math Formulas",
      tab_canvas: "🎨 Sketch Canvas / Drawing",
      tab_photos: "📷 Notebook Photos / Scans",
      tab_hint: "💡 Hint & Guide Solution",
      tab_theory: "📚 Required Theory",

      // Formula Toolbar
      vmath_formulas: "VISUAL FORMULAS:",
      vmath_symbols: "DIRECT SYMBOLS:",
      vmath_btn_sqrt: "Sqrt",
      vmath_btn_nthroot: "N-th Root",
      vmath_btn_frac: "Fraction",
      vmath_btn_parens: "Parentheses",
      vmath_btn_brackets: "[ Brackets ]",
      vmath_btn_braces: "{ Braces }",
      vmath_btn_system: "System",
      vmath_btn_abs: "Absolute",
      vmath_btn_fact: "Factorial",
      vmath_btn_pow: "Power",
      vmath_btn_sub: "Subscript",
      vmath_btn_sum: "Sum",
      vmath_btn_int: "Integral",
      vmath_btn_lim: "Limit",
      vmath_btn_diff: "Derivative",
      editor_instructions: "Solution notebook (type text directly and click the buttons above to insert roots, fractions, limits, or symbols):",
      editor_visual_toggle: "Visual mathematical display",
      editor_verify_btn: "Quick Verify Solution",
      btn_save_close: "Save & Close",
      btn_mark_solved: "Mark as Solved",
      btn_mark_unsolved: "Mark as Unsolved",
      btn_clear_all: "Clear All",

      // Canvas Sketch
      canvas_pencil: "✏️ Pencil",
      canvas_eraser: "🧹 Eraser (visible brush)",
      canvas_size_label: "Size:",
      canvas_undo: "↩ Undo",
      canvas_redo: "↪ Redo",
      canvas_expand: "➕ Expand Canvas (+400px down)",
      canvas_fullscreen: "⛶ Fullscreen",
      canvas_clear: "🗑️ Clear Canvas",
      canvas_save: "💾 Save to Solution",
      canvas_dimensions: "Canvas dimensions:",

      // Photos & Scans
      photos_drop_hint: "Click here to choose images or drag photo files here",
      photos_attached_title: "Images and sketches attached to this exercise:",

      // Lab & Graphics
      lab_title: "Custom Lab: 2D Functions, Implicit Curves, 3D Surfaces & Series",
      lab_desc: "Enter any formula: function f(x) (with derivatives and integrals), 2D Cartesian equation, 3D surface or numerical series ∑ a_n.",
      lab_btn_classic: "📊 Classic Examples",
      lab_btn_custom: "🔬 Custom Function / Series",
      lab_mode_func: "📈 Function f(x)",
      lab_mode_deriv: "📐 Derivative f'(x)",
      lab_mode_integ: "∫ Integral & Area",
      lab_mode_curve: "2D Curve F(x, y)=0",
      lab_mode_surf: "🌐 3D Surface",
      lab_mode_series: "🔢 Series ∑ a of n",
      lab_sim_live: "Live Simulation",
      lab_rotate_hint: "Drag with mouse to rotate 3D POV • Scroll: Zoom • Double-click: Reset",
      lab_camera_3d: "3D Camera",
      lab_input_formula_label: "Enter Mathematical Formula:",
      lab_quick_suggestions: "Quick suggestions (click to test):",
      lab_tools_title: "Mathematical Analysis Tools:",
      lab_overlay_plot: "Overlay on plot",
      lab_tangent_point: "Tangent Point x₀ (instantaneous slope analysis):",
      lab_domain_interval: "Domain Interval [ -x, +x ]:",
      lab_lower_limit: "Lower Limit a:",
      lab_upper_limit: "Upper Limit b:",
      area_continuous: "Continuous Area",
      area_riemann: "Riemann Sums",
      area_trapezoids: "Trapezoids",
      riemann_subdivisions: "Riemann Subdivisions (N rectangles):",
      domain_scale_2d: "2D Domain Scale [ -R, +R ] (both X, Y axes):",
      domain_scale_3d: "Domain [ -R, +R ] (on both x, y axes):",
      rotation_horiz: "Horizontal Rotation (Azimuth):",
      rotation_vert: "Vertical Tilt:",
      zoom_dist: "Camera Zoom / Distance (or Scroll):",
      pov_perspectives: "Quick Perspectives (POV):",
      pov_drag_hint: "Click directly on the plot and drag",
      pov_isometric: "Isometric",
      pov_top: "Top View",
      pov_front: "Front View",
      pov_side: "Side View",
      pov_autorotate: "▶ Auto-Rotation",
      pov_reset: "↺ Reset",
      shading_translucent: "Shaded Translucent Faces (3D Depth & Panel Sorting)",
      series_terms_n: "Number of cumulative terms N:",
      series_start_idx: "Initial term index of the series:",

      // Course & Guide
      course_title: "🎓 Interactive Mathematical Analysis Course",
      course_subtitle: "Essential Guide to Concepts, Exam Algorithms & Visual Simulations",
      course_desc: "Understand the geometry behind formulas, rigorous exam problem-solving algorithms, accompanied by detailed examples and interactive Canvas simulations.",
      course_modules_badge: "7 Modules & Graphic Lab",
      course_modules: "Course Modules",
      course_step_by_step: "📝 Step-by-Step Solved Examples (Exam Patterns)",
      course_model_ex: "Model Example",
      course_key_points: "What professors look for on exams:",

      // Theory Guide & Formulas
      theory_title: "📖 Theory & Formulas Guide",
      theory_h2: "📖 Complete Reference: Theory, Notable Sums & Limits, Series & Criteria",
      theory_desc: "All fundamental formulas, notable limits, Taylor expansions and chapter-by-chapter problem-solving algorithms.",
      theory_subtitle: "All fundamental formulas, convergence tests, and essential series expansions",
      theory_search_placeholder: "Search mathematical theory...",

      // Test / Exam
      exam_title: "🎯 Test / Exam",
      exam_h2: "Exam Paper & Test Generator",
      exam_desc: "Choose chapters and number of questions for a mock midterm or final exam.",
      exam_select_ch: "Select chapters:",
      exam_num_ex: "Number of exercises:",
      exam_recommended: "Recommended: 3 or 4 problems",
      exam_generate_btn: "🎲 Generate Random Exam",
      exam_print_btn: "🖨️ Print / Save as PDF",
      exam_btn_generate: "Generate New Test (4 Exercises)",
      exam_btn_submit: "Submit Test for Grading",
      exam_time_left: "Time Remaining:",

      // Progress
      stats_overview_title: "📊 Detailed Progress & Solutions Report",
      progress_h2: "Detailed Chapter Progress (379 Exercises)",
      progress_desc: "Track how many exercises you have solved and where photos or solutions have been attached for each chapter.",
      stats_chapter_breakdown: "Chapter Breakdown",

      // Toast & Messages
      toast_saved: "Solution saved successfully!",
      toast_copied: "Copied to clipboard!",
      toast_restored: "Solutions restored successfully!",
      toast_backup_downloaded: "Backup file downloaded!",
      toast_marked_solved: "Exercise marked as solved!",
      toast_marked_unsolved: "Exercise marked as unsolved!"
    }
  };

  // Nume capitole traduse in engleza
  const chapterTranslations = {
    serii_numerice: "Numerical Series",
    siruri_functii: "Sequences of Functions",
    serii_functii: "Series of Functions",
    serii_puteri_taylor: "Power Series & Taylor's Formula",
    derivate_partiale: "Partial Derivatives & Differential Equations",
    continuitate_diferentiabilitate: "Continuity & Differentiability in ℝⁿ",
    extreme_locale: "Local Extrema",
    extreme_cu_legaturi: "Constrained Extrema (Lagrange Multipliers)",
    functii_implicite: "Implicit Functions",
    integrale_improprii: "Improper Integrals",
    integrale_parametri: "Integrals with Parameters & Euler Functions",
    integrale_curbilinii: "Line Integrals",
    integrale_duble: "Double Integrals",
    integrale_triple: "Triple Integrals",
    integrale_suprafata: "Surface Integrals",
    formule_integrale: "Integral Formulas (Green, Stokes, Gauss-Ostrogradsky)"
  };
  // Dictionar complet de traducere categorii / criterii (207 categorii)
  const categoryTranslations = {
    "Absolut convergență": "Absolute Convergence",
    "Absolut convergență vs Uniform convergență": "Absolute Convergence vs Uniform Convergence",
    "Aparentă singularitate": "Apparent Singularity",
    "Aproximare cu formula lui Taylor": "Approximation via Taylor's Formula",
    "Aproximare uniformă cu partea întreagă": "Uniform Approximation with Floor Function",
    "Calcul numeric cu zecimale exacte (Formula lui Taylor)": "Numerical Computation to Exact Decimals (Taylor's Formula)",
    "Calcul numeric cu zecimale exacte (Integrale)": "Numerical Computation to Exact Decimals (Integrals)",
    "Calculul integralelor cu formula lui Taylor": "Evaluation of Integrals via Taylor's Formula",
    "Calculul integralelor improprii": "Evaluation of Improper Integrals",
    "Calculul limitelor folosind serii de puteri": "Evaluation of Limits using Power Series",
    "Calculul limitelor pentru sume de serii": "Evaluation of Limits for Series Sums",
    "Comparație pentru convergența uniformă": "Comparison Test for Uniform Convergence",
    "Comutarea limitei cu integrala": "Interchanging Limit and Integral",
    "Comutarea sumei cu integrala": "Interchanging Sum and Integral",
    "Comutarea sumei cu integrala pe serii telescopice": "Interchanging Sum and Integral for Telescoping Series",
    "Continuitate și clasa C¹": "Continuity & Class C¹",
    "Continuitate și convergență uniformă": "Continuity & Uniform Convergence",
    "Continuitate și derivate direcționale fără diferențiabilitate": "Continuity & Directional Derivatives without Differentiability",
    "Continuitatea sumei unei serii de funcții discontinue": "Continuity of Sum of Discontinuous Functions Series",
    "Convergență cu doi parametri pe (0, ∞)": "Convergence with Two Parameters on (0, ∞)",
    "Convergență cu parametru": "Convergence with Parameter",
    "Convergență și absolut convergență": "Convergence & Absolute Convergence",
    "Convergența șirului lui Euler": "Convergence of Euler's Sequence",
    "Convergență uniformă": "Uniform Convergence",
    "Convergență uniformă pe subintervale": "Uniform Convergence on Subintervals",
    "Convergență uniformă și comutarea limitei cu integrala": "Uniform Convergence & Interchanging Limit and Integral",
    "Criterii de comparație": "Comparison Tests",
    "Criterii de comparație / Condiția necesară de convergență": "Comparison Tests / Necessary Condition",
    "Criterii de comparație la infinit": "Comparison Tests at Infinity",
    "Criteriul Cauchy pentru convergența uniformă": "Cauchy Criterion for Uniform Convergence",
    "Criteriul de comparație / Transformare logaritmică": "Comparison Test / Logarithmic Transformation",
    "Criteriul de comparație la limită cu parametru": "Limit Comparison Test with Parameter",
    "Criteriul Dirichlet / Abel": "Dirichlet / Abel Test",
    "Criteriul Dirichlet / Dezvoltare asimptotică": "Dirichlet Test / Asymptotic Expansion",
    "Criteriul lui Abel / Dirichlet": "Abel / Dirichlet Test",
    "Criteriul lui Dirichlet": "Dirichlet's Test",
    "Criteriul lui Dirichlet / Integrare prin părți": "Dirichlet's Test / Integration by Parts",
    "Criteriul lui Dirichlet / Telescopare": "Dirichlet's Test / Telescoping",
    "Criteriul lui Dirichlet pentru integrale": "Dirichlet's Test for Integrals",
    "Criteriul lui Leibniz / Constanta lui Euler": "Leibniz Test / Euler's Constant",
    "Criteriul lui Leibniz / Restul seriei alternante": "Leibniz Test / Alternating Series Remainder",
    "Criteriul lui Weierstrass": "Weierstrass M-Test",
    "Criteriul Raabe-Duhamel": "Raabe-Duhamel Test",
    "Criteriul Raabe-Duhamel cu doi parametri": "Raabe-Duhamel Test with Two Parameters",
    "Criteriul Raabe-Duhamel cu parametru": "Raabe-Duhamel Test with Parameter",
    "Criteriul rădăcinii (Cauchy)": "Root Test (Cauchy)",
    "Criteriul rădăcinii / Dezvoltare Taylor": "Root Test / Taylor Expansion",
    "Criteriul rădăcinii cu parametru": "Root Test with Parameter",
    "Criteriul raportului (D'Alembert)": "Ratio Test (D'Alembert)",
    "Criteriul raportului (D'Alembert) cu parametru": "Ratio Test (D'Alembert) with Parameter",
    "Criteriul raportului / Absolut convergență": "Ratio Test / Absolute Convergence",
    "Criteriul raportului / Raabe-Duhamel": "Ratio Test / Raabe-Duhamel",
    "Criteriul raportului cu parametru": "Ratio Test with Parameter",
    "Derivabilitate direcțională vs Continuitate": "Directional Differentiability vs Continuity",
    "Derivabilitatea sumei unei serii": "Differentiability of Series Sum",
    "Derivare în raport cu un parametru": "Differentiation with Respect to Parameter",
    "Derivare în raport cu un parametru (Leibniz)": "Differentiation under Integral Sign (Leibniz)",
    "Derivarea formulei complementelor": "Derivation of Reflection Formula",
    "Derivarea funcțiilor compuse": "Chain Rule (Composite Functions)",
    "Derivarea funcțiilor compuse de 3 variabile": "Chain Rule for 3 Variables",
    "Derivarea funcțiilor compuse de 4 variabile": "Chain Rule for 4 Variables",
    "Derivarea funcțiilor compuse simetrice": "Chain Rule for Symmetric Composite Functions",
    "Derivarea termen cu termen": "Term-by-Term Differentiation",
    "Derivata după o direcție": "Directional Derivative",
    "Derivate parțiale și diferențiabilitate": "Partial Derivatives & Differentiability",
    "Descompunere / Serii alternante și Bertrand": "Decomposition / Alternating & Bertrand Series",
    "Descompunere / Serii telescopice": "Decomposition / Telescoping Series",
    "Descompunere / Serii telescopice și alternante": "Decomposition / Telescoping & Alternating Series",
    "Descompunere în sumă de două serii": "Decomposition into Sum of Two Series",
    "Dezvoltare asimptotică / Absolut convergență": "Asymptotic Expansion / Absolute Convergence",
    "Dezvoltare asimptotică / Divergență": "Asymptotic Expansion / Divergence",
    "Dezvoltare asimptotică / Taylor": "Asymptotic Expansion / Taylor",
    "Dezvoltare asimptotică cu parametru": "Asymptotic Expansion with Parameter",
    "Dezvoltare Maclaurin & Criteriul de comparație la limită": "Maclaurin Expansion & Limit Comparison Test",
    "Dezvoltare Taylor & Criteriul de comparație la limită": "Taylor Expansion & Limit Comparison Test",
    "Dezvoltare Taylor / Condiția necesară de convergență": "Taylor Expansion / Necessary Condition",
    "Dezvoltare Taylor în singularitate": "Taylor Expansion at Singularity",
    "Dezvoltarea funcțiilor în serie de puteri (Maclaurin)": "Power Series Expansion (Maclaurin)",
    "Dezvoltări binomiale particulare și integrare": "Binomial Series Expansions & Integration",
    "Diferențiabilitate fără clasa C¹": "Differentiability without Class C¹",
    "Diferențiala de ordinul 1": "First-Order Differential",
    "Diferențiala de ordinul 2": "Second-Order Differential",
    "Două puncte singulare în capete": "Two Singular Endpoints",
    "Ecuația lui Laplace (Potențialul armonic în ℝ³)": "Laplace's Equation (Harmonic Potential in ℝ³)",
    "Ecuații cu derivate parțiale de ordinul 2": "Second-Order Partial Differential Equations",
    "Ecuații cu derivate parțiale în ℝⁿ": "Partial Differential Equations in ℝⁿ",
    "Ecuații de ordinul 2 pentru funcții omogene": "Second-Order Equations for Homogeneous Functions",
    "Ecuații diferențiale de ordin 4 și suma seriei": "4th-Order Differential Equations & Series Sum",
    "Ecuații diferențiale prin serii de puteri": "Differential Equations via Power Series",
    "Extreme cu două legături în ℝ³": "Extrema with Two Constraints in ℝ³",
    "Extreme cu funcție monotonă de o variabilă auxiliară": "Extrema with Monotonic Function of Auxiliary Variable",
    "Extreme cu legături în ℝ³": "Constrained Extrema in ℝ³",
    "Extreme locale cu parametri": "Local Extrema with Parameters",
    "Extreme locale în ℝ²": "Local Extrema in ℝ²",
    "Extreme locale în ℝ² (Caz degenerat Δ = 0)": "Local Extrema in ℝ² (Degenerate Case Δ = 0)",
    "Extreme locale în ℝ² (Dreaptă de puncte critice)": "Local Extrema in ℝ² (Line of Critical Points)",
    "Extreme locale în ℝ² (Variabile separabile)": "Local Extrema in ℝ² (Separable Variables)",
    "Extreme locale în ℝ³": "Local Extrema in ℝ³",
    "Extreme locale în ℝ³ (Criteriul lui Sylvester)": "Local Extrema in ℝ³ (Sylvester's Criterion)",
    "Extreme locale pe interiorul elipsei": "Local Extrema in Ellipse Interior",
    "Extreme locale pe o dreaptă de puncte critice": "Local Extrema on Line of Critical Points",
    "Extreme locale pentru func?ii trigonometrice": "Local Extrema for Trigonometric Functions",
    "Extreme locale pentru funcții trigonometrice": "Local Extrema for Trigonometric Functions",
    "Extreme pe compacte": "Extrema on Compact Sets",
    "Extreme pe domenii cu parametru": "Extrema on Domains with Parameter",
    "Extreme pe domeniu poligonal": "Extrema on Polygonal Domain",
    "Extreme pe pătrat compact": "Extrema on Compact Square",
    "Extreme pe simplex": "Extrema on Simplex",
    "Extreme pe triunghi compact": "Extrema on Compact Triangle",
    "Extreme simetrice pe simplex": "Symmetric Extrema on Simplex",
    "Formula lui Euler a complementelor": "Euler's Reflection Formula",
    "Formula lui Taylor pentru polinoame": "Taylor's Formula for Polynomials",
    "Funcția Beta": "Beta Function",
    "Funcția Beta (Forma trigonometrică)": "Beta Function (Trigonometric Form)",
    "Funcția Beta pe intervalul [a, b]": "Beta Function on Interval [a, b]",
    "Funcția Beta și Formula complementelor": "Beta Function & Reflection Formula",
    "Funcția Gamma": "Gamma Function",
    "Funcția Gamma (Integrala lui Poisson-Gauss)": "Gamma Function (Poisson-Gauss Integral)",
    "Funcția Gamma a lui Euler": "Euler's Gamma Function",
    "Funcții definite implicit": "Implicit Functions",
    "Funcții generalizat omogene în ℝⁿ": "Generalized Homogeneous Functions in ℝⁿ",
    "I. Calculul integralelor triple (Ex. 19)": "I. Triple Integrals Computation (Ex. 1–9)",
    "I. Calculul integralelor triple (Ex. 1–9)": "I. Triple Integrals Computation (Ex. 1–9)",
    "I. Formula lui Stokes (Ex. 1–7)": "I. Stokes' Theorem (Ex. 1–7)",
    "II. Calculul volumelor cu integrale triple (Ex. 111)": "II. Volume Computation via Triple Integrals (Ex. 1–11)",
    "II. Calculul volumelor cu integrale triple (Ex. 1–11)": "II. Volume Computation via Triple Integrals (Ex. 1–11)",
    "II. Formula lui Gauss-Ostrogradski (Ex. 1–6)": "II. Divergence Theorem (Gauss-Ostrogradsky) (Ex. 1–6)",
    "III. Formula lui Green (Ex. 1–5)": "III. Green's Theorem (Ex. 1–5)",
    "III. Integrale de suprafață de speța I și II (Ex. 1–14)": "III. Surface Integrals of 1st & 2nd Kind (Ex. 1–14)",
    "Independența de drum": "Path Independence",
    "Independența de drum / Diferențiale totale exacte": "Path Independence / Exact Differentials",
    "Independența de drum în ℝ³": "Path Independence in ℝ³",
    "Inegalități cu formula lui Taylor": "Inequalities via Taylor's Formula",
    "Inegalități și erori cu formula lui Taylor": "Inequalities & Errors via Taylor's Formula",
    "Inegalități Wallis & Criteriul Raabe-Duhamel": "Wallis Inequalities & Raabe-Duhamel Test",
    "Integrala lui Frullani": "Frullani's Integral",
    "Integrale Bertrand pe (0, ∞)": "Bertrand Integrals on (0, ∞)",
    "Integrale curbilinii de prima speță": "Line Integrals of the First Kind",
    "Integrale curbilinii de speța a doua": "Line Integrals of the Second Kind",
    "Integrale curbilinii în spațiu": "Line Integrals in Space",
    "Integrale curbilinii pe sfertul de elipsă": "Line Integrals on Quarter Ellipse",
    "Integrale de speța a doua în spațiu": "Line Integrals of the Second Kind in Space",
    "Integrale de speța a doua pe elipsă": "Line Integrals of the Second Kind on Ellipse",
    "Integrale de speța a doua pe un triunghi": "Line Integrals of the Second Kind on Triangle",
    "Integrale de speța a II-a": "Line Integrals of the Second Kind",
    "Integrale Gamma cu parametru": "Gamma Integrals with Parameter",
    "Integrale improprii de speța a II-a": "Improper Integrals of the Second Kind",
    "Integrale improprii mixte": "Mixed Improper Integrals",
    "Integrale improprii pe (0, ∞)": "Improper Integrals on (0, ∞)",
    "Integrale Laplace-Euler": "Laplace-Euler Integrals",
    "Integrale oscilante la infinit": "Oscillating Integrals at Infinity",
    "Integrale pe contur compus": "Integrals on Composite Contour",
    "Integrale pe conturul unui triunghi în ℝ³": "Integrals on Triangle Contour in ℝ³",
    "Integrale pe Curba lui Viviani": "Integrals on Viviani's Curve",
    "Integrale pe elipsă în spațiu": "Integrals on Ellipse in Space",
    "Integrale pe Lemniscata lui Bernoulli": "Integrals on Bernoulli's Lemniscate",
    "Integrale pe triunghi în spațiu": "Integrals on Triangle in Space",
    "Integrale pe un semicerc în spațiu": "Integrals on Semicircle in Space",
    "Integrare în raport cu un parametru": "Integration with Respect to Parameter",
    "Integrare prin părți": "Integration by Parts",
    "Integrare prin părți + Funcția Beta": "Integration by Parts + Beta Function",
    "Integrare termen cu termen": "Term-by-Term Integration",
    "IV. Calculul ariei unei suprafețe (Ex. 1–8)": "IV. Surface Area Computation (Ex. 1–8)",
    "IV. Calculul ariilor cu integrala curbilinie (Ex. 1–4)": "IV. Area Computation via Line Integrals (Ex. 1–4)",
    "Lema Cauchy-D'Alembert / Condiția necesară": "Cauchy-D'Alembert Lemma / Necessary Condition",
    "Limite iterate vs Limită globală": "Iterated Limits vs Multivariable Limit",
    "Lungimea curbelor (Astroida)": "Arc Length (Astroid)",
    "Lungimea curbelor (Cardioida)": "Arc Length (Cardioid)",
    "Lungimea curbelor (Cicloida)": "Arc Length (Cycloid)",
    "Lungimea curbelor (Spirala lui Arhimede)": "Arc Length (Archimedean Spiral)",
    "Lungimea curbelor în coordonate polare": "Arc Length in Polar Coordinates",
    "Lungimea unei curbe în spațiu (Semicerc mare pe sferă)": "Arc Length in Space (Great Semicircle on Sphere)",
    "Lungimea unei elice în ℝ³": "Length of Helix in ℝ³",
    "Mulțime de convergență și convergență uniformă": "Convergence Set & Uniform Convergence",
    "Mulțime de existență și continuitatea sumei": "Domain of Existence & Continuity of Sum",
    "Mulțimea de convergență și suma seriei": "Convergence Set & Sum of Series",
    "Multiplicatorii lui Lagrange (Semiaxele elipsoidului)": "Lagrange Multipliers (Ellipsoid Semiaxes)",
    "Multiplicatorii lui Lagrange (Suma cosinusurilor într-un triunghi)": "Lagrange Multipliers (Sum of Cosines in Triangle)",
    "Multiplicatorii lui Lagrange / Extreme pe disc": "Lagrange Multipliers / Extrema on Disk",
    "Polinomul lui Taylor și evaluarea erorii": "Taylor Polynomial & Error Estimation",
    "Raționalizare diferență de cuburi & Criteriul de comparație": "Difference of Cubes Rationalization & Comparison Test",
    "Raționalizare la infinit": "Rationalization at Infinity",
    "Seria Bertrand generală / Criteriul integral Cauchy-Maclaurin": "General Bertrand Series / Cauchy-Maclaurin Integral Test",
    "Seria binomială / Ecuații diferențiale": "Binomial Series / Differential Equations",
    "Seria lui Leibniz-Gregory pentru arctg x": "Leibniz-Gregory Series for arctan(x)",
    "Serii alternante / Capcana criteriului Leibniz": "Alternating Series / Leibniz Test Pitfall",
    "Serii alternante / Criteriul lui Leibniz": "Alternating Series / Leibniz Test",
    "Serii alternante / Dezvoltare asimptotică": "Alternating Series / Asymptotic Expansion",
    "Serii alternante / Dezvoltare Taylor": "Alternating Series / Taylor Expansion",
    "Serii Bertrand / Criteriul de comparație la limită": "Bertrand Series / Limit Comparison Test",
    "Serii cu termeni complecși": "Series with Complex Terms",
    "Serii cu termeni complecși / Criteriul rădăcinii": "Series with Complex Terms / Root Test",
    "Serii de puteri (cu parametru real x)": "Power Series (with Real Parameter x)",
    "Serii telescopice cu produse": "Telescoping Series with Products",
    "Serii telescopice de funcții": "Telescoping Series of Functions",
    "Serii telescopice și continuitatea sumei": "Telescoping Series & Continuity of Sum",
    "Serii trigonometrice / Transformare produs în sumă": "Trigonometric Series / Product-to-Sum Transformation",
    "Simetrie pe curba de intersecție": "Symmetry on Intersection Curve",
    "Șiruri definite pe bucăți și integrale": "Piecewise Defined Sequences & Integrals",
    "Studiu complet serie de funcții": "Complete Study of Function Series",
    "Studiu complet și integrare termen cu termen": "Complete Study & Term-by-Term Integration",
    "Studiul cazului de dubiu Δ = 0 cu șiruri": "Analysis of Inconclusive Case Δ = 0 via Sequences",
    "Studiul continuității și diferențiabilității în origine": "Continuity & Differentiability at Origin",
    "Teorema lui Schwarz": "Schwarz's Theorem",
    "Teorema lui Schwarz (Contraexemplul lui Peano)": "Schwarz's Theorem (Peano's Counterexample)",
    "Transfer de derivabilitate": "Transfer of Differentiability",
    "Verificarea ecuațiilor cu derivate parțiale": "Verification of Partial Differential Equations"
  };

  let currentLang = localStorage.getItem("app_lang") || "ro";
  if (currentLang !== "ro" && currentLang !== "en") currentLang = "ro";

  function t(key, fallback) {
    const dict = translations[currentLang] || translations.ro;
    if (dict && dict[key]) return dict[key];
    if (translations.ro && translations.ro[key]) return translations.ro[key];
    return fallback !== undefined ? fallback : key;
  }

  function getChapterName(chapterId, defaultName) {
    if (currentLang === "en" && chapterTranslations[chapterId]) {
      return chapterTranslations[chapterId];
    }
    return defaultName;
  }

  // Normalizare text pentru comparatie robusta categorii
  function cleanCatString(s) {
    if (!s) return "";
    return s.trim()
      .replace(/[\u2013\u2014]/g, "-")
      .replace(/ş/g, "ș")
      .replace(/ţ/g, "ț")
      .replace(/Ş/g, "Ș")
      .replace(/Ţ/g, "Ț")
      .replace(/[\u200B\uFEFF]/g, "")
      .replace(/\s+/g, " ");
  }

  function translateCategory(category) {
    if (!category || currentLang !== "en") return category;
    const clean = cleanCatString(category);
    
    // Potrivire directa exacta
    if (categoryTranslations[clean]) return categoryTranslations[clean];
    if (categoryTranslations[category]) return categoryTranslations[category];

    // Cautare case-insensitive si normalizata
    const cleanLower = clean.toLowerCase();
    for (const [k, v] of Object.entries(categoryTranslations)) {
      if (cleanCatString(k).toLowerCase() === cleanLower) {
        return v;
      }
    }

    // Reguli inteligente de compunere daca nu a fost gasit direct
    let res = category;
    res = res.replace(/Criteriul rădăcinii \(Cauchy\)/gi, "Root Test (Cauchy)");
    res = res.replace(/Criteriul raportului \(D'Alembert\)/gi, "Ratio Test (D'Alembert)");
    res = res.replace(/Criteriul Raabe-Duhamel/gi, "Raabe-Duhamel Test");
    res = res.replace(/Criteriul lui Weierstrass/gi, "Weierstrass M-Test");
    res = res.replace(/Criteriul lui Leibniz/gi, "Leibniz Test");
    res = res.replace(/Criteriul lui Dirichlet/gi, "Dirichlet's Test");
    res = res.replace(/Criteriul lui Abel/gi, "Abel's Test");
    res = res.replace(/Criteriul de comparație/gi, "Comparison Test");
    res = res.replace(/Criterii de comparație/gi, "Comparison Tests");
    res = res.replace(/Convergență uniformă/gi, "Uniform Convergence");
    res = res.replace(/Absolut convergență/gi, "Absolute Convergence");
    res = res.replace(/Extreme locale/gi, "Local Extrema");
    res = res.replace(/Formula lui Taylor/gi, "Taylor's Formula");
    res = res.replace(/Formula lui Stokes/gi, "Stokes' Theorem");
    res = res.replace(/Formula lui Green/gi, "Green's Theorem");
    res = res.replace(/Formula lui Gauss-Ostrogradski/gi, "Divergence Theorem (Gauss-Ostrogradsky)");
    res = res.replace(/Integrale curbilinii/gi, "Line Integrals");
    res = res.replace(/Integrale de suprafață/gi, "Surface Integrals");
    res = res.replace(/Integrale triple/gi, "Triple Integrals");
    res = res.replace(/Integrale duble/gi, "Double Integrals");
    res = res.replace(/Integrale improprii/gi, "Improper Integrals");
    res = res.replace(/Calculul integralelor/gi, "Evaluation of Integrals");
    res = res.replace(/Calculul volumelor/gi, "Volume Computation");
    res = res.replace(/Calculul ariei/gi, "Area Computation");
    res = res.replace(/Calculul ariilor/gi, "Area Computation");
    res = res.replace(/Calcul numeric cu zecimale exacte/gi, "Numerical Computation to Exact Decimals");
    res = res.replace(/cu parametru/gi, "with Parameter");
    res = res.replace(/la infinit/gi, "at Infinity");
    res = res.replace(/și/gi, "&");
    res = res.replace(/în/gi, "in");
    res = res.replace(/pe/gi, "on");

    return res;
  }

  const statementTranslations = {
    "SN-31": "a) Show that: $$\\frac{1}{2\\sqrt{n}} \\le \\frac{1 \\cdot 3 \\cdot 5 \\dots (2n-1)}{2 \\cdot 4 \\cdot 6 \\dots (2n)} < \\frac{1}{\\sqrt{2n+1}}, \\quad \\forall n \\in \\mathbb{N}^*$$\nb) Determine the convergence of the series: $$\\sum_{n \\ge 1} \\left( \\frac{1 \\cdot 3 \\cdot 5 \\dots (2n-1)}{2 \\cdot 4 \\cdot 6 \\dots (2n)} \\right)^a \\cdot n^b, \\quad a, b \\in \\mathbb{R}$$",
    "SFU-22": "Show that $f_n(x) = \\frac{\\cos nx}{n}$ converges uniformly on the interval $(0, \\pi)$ to a differentiable function, but $f_n'(x)$ does not converge for any $x \\in (0, \\pi)$.",
    "SFU-23-a": "Let $f_n: [0, 1] \\to \\mathbb{R}, \\; f_n(x) = \\frac{\\operatorname{arctg} x^n}{n}, \\; \\forall x \\in [0, 1], n \\ge 1$.\ni) Show that $f_n$ converges uniformly to a differentiable function $f$.\nii) Does the equality $\\lim_{n \\to \\infty} f_n'(x) = f'(x)$ hold on $[0, 1]$?\niii) Does $f_n'$ converge uniformly on $[0, 1]$?",
    "SFU-23-b": "Let $f_n: [0, 1] \\to \\mathbb{R}, \\; f_n(x) = \\frac{\\ln(1 + n^4 x^2)}{n}, \\; \\forall x \\in [0, 1], n \\ge 1$.\ni) Show that $f_n$ converges uniformly to a differentiable function $f$.\nii) Does the equality $\\lim_{n \\to \\infty} f_n'(x) = f'(x)$ hold on $[0, 1]$?\niii) Does $f_n'$ converge uniformly on $[0, 1]$?",
    "SFU-24": "Let $f_n: \\mathbb{R} \\to \\mathbb{R}$, $$f_n(x) = \\begin{cases} \\frac{1}{n}, & \\text{if } x \\in \\mathbb{Q} \\\\ 0, & \\text{if } x \\in \\mathbb{R} \\setminus \\mathbb{Q} \\end{cases}, \\quad n \\ge 1.$$\ni) Show that the functions $f_n$ are discontinuous at every point.\nii) Show that $f_n$ converges uniformly to a continuous function.",
    "SFU-25": "Let $f_n: [0, 1] \\to \\mathbb{R}, f_n(x) = (1+x) \\ln \\frac{1 + n + nx}{n + e^{-x}}, \\forall x \\in [0, 1], n \\ge 1$.\nStudy whether $f_n$ is uniformly convergent and evaluate $\\lim_{n \\to \\infty} \\int_0^1 f_n(x) dx$.",
    "SFU-26": "Let $f_n: [0, 1] \\to \\mathbb{R}, f_n(x) = \\frac{n x}{1 + n^2 x^4}, \\forall x \\in [0, 1], n \\ge 1$.\nShow that $f_n$ converges to a continuous function, but: $$\\lim_{n \\to \\infty} \\int_0^1 f_n(x) dx \\neq \\int_0^1 \\lim_{n \\to \\infty} f_n(x) dx.$$\nIs $f_n$ uniformly convergent?",
    "SFU-27": "Let $f_n: [0, 1] \\to \\mathbb{R}, f_n(x) = \\frac{n^3 x^3}{1 + n^4 x^4}, \\forall x \\in [0, 1], n \\ge 1$. Show that:\ni) $f_n$ converges pointwise to a continuous function;\nii) $f_n$ is not uniformly convergent;\niii) $\\lim_{n \\to \\infty} \\int_0^1 f_n(x) dx = \\int_0^1 \\lim_{n \\to \\infty} f_n(x) dx$.",
    "SFU-28-a": "Let $f_n: [0, 1] \\to \\mathbb{R}, \\; f_n(x) = x(1-x)^n, \\; \\forall x \\in [0, 1], n \\ge 1$.\ni) Show that $f_n$ converges pointwise to a continuous function.\nii) Study whether $\\lim_{n \\to \\infty} \\int_0^1 f_n(x) dx$ exists.\niii) Does the equality $\\lim_{n \\to \\infty} \\int_0^1 f_n(x) dx = \\int_0^1 \\lim_{n \\to \\infty} f_n(x) dx$ hold?\niv) Is $f_n$ uniformly convergent on $[0, 1]$?",
    "SFU-28-b": "Let $f_n: [0, 1] \\to \\mathbb{R}, \\; f_n(x) = n x(1-x)^n, \\; \\forall x \\in [0, 1], n \\ge 1$.\ni) Show that $f_n$ converges pointwise to a continuous function.\nii) Study whether $\\lim_{n \\to \\infty} \\int_0^1 f_n(x) dx$ exists.\niii) Does the equality $\\lim_{n \\to \\infty} \\int_0^1 f_n(x) dx = \\int_0^1 \\lim_{n \\to \\infty} f_n(x) dx$ hold?\niv) Is $f_n$ uniformly convergent on $[0, 1]$?",
    "SFU-28-c": "Let $f_n: [0, 1] \\to \\mathbb{R}, \\; f_n(x) = n^2 x(1-x)^n, \\; \\forall x \\in [0, 1], n \\ge 1$.\ni) Show that $f_n$ converges pointwise to a continuous function.\nii) Study whether $\\lim_{n \\to \\infty} \\int_0^1 f_n(x) dx$ exists.\niii) Does the equality $\\lim_{n \\to \\infty} \\int_0^1 f_n(x) dx = \\int_0^1 \\lim_{n \\to \\infty} f_n(x) dx$ hold?\niv) Is $f_n$ uniformly convergent on $[0, 1]$?",
    "SFU-28-d": "Let $f_n: [0, 1] \\to \\mathbb{R}, \\; f_n(x) = n^3 x(1-x)^n, \\; \\forall x \\in [0, 1], n \\ge 1$.\ni) Show that $f_n$ converges pointwise to a continuous function.\nii) Study whether $\\lim_{n \\to \\infty} \\int_0^1 f_n(x) dx$ exists.\niii) Does the equality $\\lim_{n \\to \\infty} \\int_0^1 f_n(x) dx = \\int_0^1 \\lim_{n \\to \\infty} f_n(x) dx$ hold?\niv) Is $f_n$ uniformly convergent on $[0, 1]$?",
    "SFU-28-e": "Let $f_n: [0, 1] \\to \\mathbb{R}, \\; f_n(x) = n^2 x(x-1)^n, \\; \\forall x \\in [0, 1], n \\ge 1$.\ni) Show that $f_n$ converges pointwise to a continuous function.\nii) Study whether $\\lim_{n \\to \\infty} \\int_0^1 f_n(x) dx$ exists.\niii) Does the equality $\\lim_{n \\to \\infty} \\int_0^1 f_n(x) dx = \\int_0^1 \\lim_{n \\to \\infty} f_n(x) dx$ hold?\niv) Is $f_n$ uniformly convergent on $[0, 1]$?",
    "SFU-29-a": "Let $f_n: [0, 1] \\to \\mathbb{R}$, $$f_n(x) = \\begin{cases} n, & x \\in \\left(0, \\frac{1}{n}\\right] \\\\ 0, & x = 0 \\text{ or } x \\in \\left(\\frac{1}{n}, 1\\right] \\end{cases}, \\quad n \\ge 2.$$\ni) Show that $f_n$ converges pointwise to $0$.\nii) Evaluate $\\lim_{n \\to \\infty} \\int_0^1 f_n(x) dx$ and $\\int_0^1 \\lim_{n \\to \\infty} f_n(x) dx$.\niii) Does $f_n$ converge uniformly on $[0, 1]$?",
    "SFU-29-b": "Let $f_n: [0, 1] \\to \\mathbb{R}$, $$f_n(x) = \\begin{cases} n x, & x \\in \\left(0, \\frac{1}{n}\\right] \\\\ 0, & x = 0 \\text{ or } x \\in \\left(\\frac{1}{n}, 1\\right] \\end{cases}, \\quad n \\ge 2.$$\ni) Find the pointwise limit.\nii) Evaluate $\\lim_{n \\to \\infty} \\int_0^1 f_n(x) dx$ and $\\int_0^1 \\lim_{n \\to \\infty} f_n(x) dx$.\niii) Does $f_n$ converge uniformly on $[0, 1]$?",
    "SFU-29-c": "Let $f_n: [0, 1] \\to \\mathbb{R}$, $$f_n(x) = \\begin{cases} n x^2, & x \\in \\left(0, \\frac{1}{n}\\right] \\\\ 0, & x = 0 \\text{ or } x \\in \\left(\\frac{1}{n}, 1\\right] \\end{cases}, \\quad n \\ge 2.$$\ni) Find the pointwise limit.\nii) Verify whether $\\lim_{n \\to \\infty} \\int_0^1 f_n(x) dx = \\int_0^1 \\lim_{n \\to \\infty} f_n(x) dx$.\niii) Does $f_n$ converge uniformly on $[0, 1]$?",
    "SFU-29-d": "Let $f_n: [0, 1] \\to \\mathbb{R}$, $$f_n(x) = \\begin{cases} n \\sin x, & x \\in \\left(0, \\frac{1}{n}\\right] \\\\ 0, & x = 0 \\text{ or } x \\in \\left(\\frac{1}{n}, 1\\right] \\end{cases}, \\quad n \\ge 2.$$\ni) Find the pointwise limit.\nii) Evaluate $\\lim_{n \\to \\infty} \\int_0^1 f_n(x) dx$ and $\\int_0^1 \\lim_{n \\to \\infty} f_n(x) dx$.\niii) Does $f_n$ converge uniformly on $[0, 1]$?",
    "SFU-29-e": "Let $f_n: [0, 1] \\to \\mathbb{R}$, $$f_n(x) = \\begin{cases} \\frac{n \\sqrt{x}}{x\\sqrt{x} + 1}, & x \\in \\left(0, \\frac{1}{n}\\right] \\\\ 0, & x = 0 \\text{ or } x \\in \\left(\\frac{1}{n}, 1\\right] \\end{cases}, \\quad n \\ge 2.$$\ni) Find the pointwise limit.\nii) Evaluate $\\lim_{n \\to \\infty} \\int_0^1 f_n(x) dx$ and $\\int_0^1 \\lim_{n \\to \\infty} f_n(x) dx$.\niii) Does $f_n$ converge uniformly on $[0, 1]$?",
    "SFU-30": "Let $A$ be a non-empty set and $f: A \\to \\mathbb{R}$ a function. For $n \\in \\mathbb{N}^*$, define the function:\n$$f_n: A \\to \\mathbb{R}, \\quad f_n(x) = \\frac{[n f(x)]}{n}, \\quad \\forall x \\in A.$$\nShow that $f_n$ converges uniformly to $f$ on $A$.",
    "SF-17-d": "Evaluate $\\lim_{x \\to a} \\sum_{n=1}^\\infty \\frac{x^2}{(1 + x^2)^n}$, if $a = 0$ or $a \\neq 0$.",
    "SF-18": "Let $f_n: [0, 1] \\to \\mathbb{R}, f_n(x) = (-1)^n (1-x) x^n, \\forall x \\in [0, 1], n \\ge 0$. Show that:\na) $\\sum_{n \\ge 0} f_n(x)$ is absolutely convergent, $\\forall x \\in [0, 1]$;\nb) $\\sum_{n \\ge 0} f_n$ is uniformly convergent on $[0, 1]$;\nc) $\\sum_{n \\ge 0} |f_n|$ is not uniformly convergent on $[0, 1]$.",
    "SF-19": "Let $f_n: [0, 1] \\to \\mathbb{R}, f_n(x) = \\frac{n(n+1)x^3 - x}{(1 + n^2 x^2)(1 + (n+1)^2 x^2)}, \\forall x \\in [0, 1], n \\ge 1$.\nIs the series $\\sum_{n \\ge 1} f_n$ uniformly convergent? Is the sum of the series continuous? Does the equality hold:\n$$\\int_0^1 \\sum_{n=1}^\\infty f_n(x) dx = \\sum_{n=1}^\\infty \\int_0^1 f_n(x) dx?$$",
    "SF-20": "Let $f_n: [0, 1] \\to \\mathbb{R}$:\na) $f_n(x) = x(n e^{-nx} - (n-1)e^{-(n-1)x})$;\nb) $f_n(x) = \\frac{n x}{1 + n^2 x^2} - \\frac{(n-1)x}{1 + (n-1)^2 x^2}$;\nc) $f_n(x) = \\frac{n x}{1 + n^3 x^2} - \\frac{(n-1)x}{1 + (n-1)^3 x^2}$;\nd) $f_n(x) = \\frac{x^2}{n^2 + x^2} - \\frac{x^2}{(n-1)^2 + x^2}$.\nShow that the series converges pointwise to a continuous function, but cannot be integrated term by term.",
    "SF-21": "Let $f_n: \\mathbb{R} \\to \\mathbb{R}$, $$f_n(x) = \\begin{cases} \\frac{1}{2^n}, & \\text{if } x \\in \\mathbb{Q} \\\\ \\frac{2}{3^n}, & \\text{if } x \\in \\mathbb{R} \\setminus \\mathbb{Q} \\end{cases}, \\quad n \\ge 1.$$\ni) Show that the functions $f_n$ are discontinuous at every point.\nii) Show that $\\sum_{n \\ge 1} f_n$ converges uniformly to a continuous function.",
    "SF-22": "Can the following series be differentiated term by term?\na) $\\sum_{n=1}^\\infty \\frac{\\sin nx}{n^3}$; b) $\\sum_{n=1}^\\infty \\frac{\\cos nx}{n^2}$; c) $\\sum_{n=1}^\\infty \\operatorname{arctg} \\frac{x}{n^2}$.",
    "SF-23": "Show that the series $\\sum_{n \\ge 1} (-1)^n \\frac{e^{-nx} + \\sqrt{n}}{n}$ converges on $(0, \\infty)$, and its sum, $S(x)$, is a differentiable function. Evaluate $S'(x)$. For what values of $x \\in \\mathbb{R}$ is the series absolutely convergent?",
    "SF-24": "Consider the series $\\sum_{n \\ge 1} (-1)^n \\frac{\\sqrt{n + x}}{n}, \\; x \\in [0, \\infty)$. Study:\na) pointwise convergence; b) absolute convergence; c) uniform convergence on $[0, \\infty)$;\nd) Is the sum of the series continuous on $[0, \\infty)$?",
    "SF-25": "Consider the series $\\sum_{n \\ge 1} (-1)^{n-1} \\frac{x^2 + n}{n^2}, \\; x \\in \\mathbb{R}$. Study:\na) pointwise convergence; b) absolute convergence; c) uniform convergence on $\\mathbb{R}$;\nd) uniform convergence on compact intervals $[-a, a] \\subset \\mathbb{R}$.",
    "SF-26": "Consider the series $\\sum_{n \\ge 1} n e^{-nx}, \\; x \\in \\mathbb{R}$. Study:\na) pointwise convergence; b) uniform convergence on $(0, \\infty)$;\nc) uniform convergence on $[a, \\infty)$ with $a > 0$;\nd) term-by-term integrability on $[1, 2]$.",
    "SF-27": "Show that the series $\\sum_{n \\ge 0} \\sin x \\cos^n x$ can be integrated term by term on any interval $[a, b] \\subseteq \\left(0, \\frac{\\pi}{2}\\right]$. Integrate on $\\left[\\frac{\\pi}{3}, \\frac{\\pi}{2}\\right]$ and deduce that $\\sum_{n=1}^\\infty \\frac{1}{n 2^n} = \\ln 2$.",
    "SF-28": "For $x \\in (-1, 1)$, show that the series $\\sum_{n \\ge 0} (-1)^n t^{2n}$ can be integrated term by term on $[0, x]$ or $[x, 0]$. Integrate and deduce that:\n$$\\sum_{n=0}^\\infty (-1)^n \\frac{x^{2n+1}}{2n+1} = \\operatorname{arctg} x, \\quad \\sum_{n=0}^\\infty \\frac{(-1)^n}{(2n+1)3^n} = \\frac{\\pi}{2\\sqrt{3}}.$$",
    "SPT-01": "1) Show that $\\forall a \\in \\mathbb{R} \\setminus \\mathbb{N}, \\forall x \\in (-1, 1)$, the series:\n$$\\sum_{n \\ge 1} \\frac{a(a-1)(a-2)\\dots(a-n+1)}{n!} x^n$$\nconverges absolutely.\n2) Using the derivative of the sum function, show that $(1+x)^a = 1 + \\sum_{n=1}^\\infty \\binom{a}{n} x^n$.",
    "SPT-02": "Using exercise 1) c), show that:\na) $\\sqrt{1+x} = 1 + \\frac{1}{2}x - \\frac{1}{8}x^2 + \\frac{1}{16}x^3 - \\dots$;\nb) $\\frac{1}{\\sqrt{1+x}} = 1 - \\frac{1}{2}x + \\frac{3}{8}x^2 - \\frac{5}{16}x^3 + \\dots$;\nc) $\\sqrt[3]{1+x} = 1 + \\frac{1}{3}x - \\frac{1}{9}x^2 + \\frac{5}{81}x^3 - \\dots$;\nd) $\\frac{1}{\\sqrt[3]{1+x}} = 1 - \\frac{1}{3}x + \\frac{2}{9}x^2 - \\frac{14}{81}x^3 + \\dots$;\ne) $\\frac{1}{\\sqrt{1-x^2}} = 1 + \\frac{1}{2}x^2 + \\frac{3}{8}x^4 + \\frac{5}{16}x^6 + \\dots$",
    "SPT-06": "Let $f: (-1, \\infty) \\to \\mathbb{R}, f(x) = \\ln(1+x), \\forall x > -1$.\na) Write the Taylor polynomial of degree 4, $T_4(x)$, associated with $f$ (for $a = 0$).\nb) Estimate the error when approximating $\\ln(1.2)$ using $T_4(0.2)$.",
    "SPT-08": "Expand the polynomials $P(X) = X^4$ and $Q(X) = 2X^4 + 6X^3 + 17X^2 + 11X + 3$ in powers of $X + 1$, using Taylor's formula.",
    "SPT-10": "Using Taylor's formula, show that if $x \\in (0, \\infty)$ then:\n$$0 < \\sqrt{1+x} - \\left(1 + \\frac{x}{2} - \\frac{x^2}{8}\\right) < \\frac{x^3}{16} \\quad \\text{and} \\quad 0 < \\sqrt[3]{1+x} - \\left(1 + \\frac{x}{3} - \\frac{x^2}{9}\\right) < \\frac{x^3}{16}.$$",
    "SPT-13": "Show that the function $y: \\mathbb{R} \\to \\mathbb{R}$, $y(x) = \\sum_{n=0}^\\infty \\frac{x^{4n}}{(4n)!}$ is well-defined and is a solution to the differential equation $y^{(4)} - y = 0$ satisfying $y(0) = 1, y'(0) = y''(0) = y'''(0) = 0$.",
    "SPT-14": "Show that the function $y: \\mathbb{R} \\to \\mathbb{R}$, $y(x) = \\sum_{n=0}^\\infty \\frac{(-1)^n x^{2n}}{(n!)^2 2^{2n}}$ is well-defined and is a solution to Bessel's differential equation $x y'' + y' + x y = 0$ with $y(0) = 1, y'(0) = 0$.",
    "CD-01": "Let $f: \\mathbb{R}^2 \\to \\mathbb{R}$, $$f(x, y) = \\begin{cases} \\frac{\\sin x \\cdot \\sin y}{x^2 + y^2}, & \\text{if } (x, y) \\neq (0, 0) \\\\ 0, & \\text{if } (x, y) = (0, 0) \\end{cases}$$\na) Show that for every $x \\in \\mathbb{R}$, $\\lim_{y \\to 0} f(x, y)$ exists.\nb) Show that for every $y \\in \\mathbb{R}$, $\\lim_{x \\to 0} f(x, y)$ exists.\nc) Prove that the functions $g, h: \\mathbb{R} \\to \\mathbb{R}, g(x) = \\lim_{y \\to 0} f(x, y), h(y) = \\lim_{x \\to 0} f(x, y)$ are continuous and $\\lim_{x \\to 0}(\\lim_{y \\to 0} f(x, y)) = \\lim_{y \\to 0}(\\lim_{x \\to 0} f(x, y))$. Does $\\lim_{(x, y) \\to (0, 0)} f(x, y)$ exist? Is the function $f$ continuous?",
    "CD-05": "Let $f: \\mathbb{R}^2 \\to \\mathbb{R}, f(x, y) = \\sqrt{x^4 + y^2}$. Show that $\\frac{\\partial f}{\\partial x}(0, 0)$ exists. Show that $\\frac{\\partial f}{\\partial y}(0, 0)$ does not exist. Is the function $f$ differentiable at $(0, 0)$?",
    "CD-06": "Let $f: \\mathbb{R}^2 \\to \\mathbb{R}$, $$f(x, y) = \\begin{cases} \\frac{x y^3}{x^2 + y^2}, & \\text{if } (x, y) \\neq (0, 0) \\\\ a, & \\text{if } (x, y) = (0, 0) \\end{cases}$$\nDetermine $a \\in \\mathbb{R}$ such that $f$ is continuous, and show that for the obtained values, $f$ is of class $C^1$.",
    "CD-07": "Let $f: \\mathbb{R}^2 \\to \\mathbb{R}$, $$f(x, y) = \\begin{cases} \\frac{x^2 y}{x^4 + y^2}, & \\text{if } (x, y) \\neq (0, 0) \\\\ 0, & \\text{if } (x, y) = (0, 0) \\end{cases}$$\nShow that $f$ is directionally differentiable in every direction at $(0, 0)$; show that $f$ is not continuous at $(0, 0)$. Is $f$ differentiable at $(0, 0)$?",
    "CD-08": "Let $f: \\mathbb{R}^2 \\to \\mathbb{R}$, $$f(x, y) = \\begin{cases} \\frac{x^5}{(x^2 + y^2)^2}, & \\text{if } (x, y) \\neq (0, 0) \\\\ 0, & \\text{if } (x, y) = (0, 0) \\end{cases}$$\nShow that $f$ is a continuous function on $\\mathbb{R}^2$. Show that $f$ is directionally differentiable in every direction at $(0, 0)$, but $f$ is not differentiable at $(0, 0)$.",
    "EXT-22": "Find the local extrema of the function:\n$$f: \\mathbb{R}^2 \\to \\mathbb{R}, \\quad f(x, y) = x^4 + y^4 - x^2 - y^2 + xy$$\n*(With the textbook hint for the critical points $(0,0), \\left(\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}\\right), \\dots$)*",
    "IC-III-11": "Evaluate:\n$$\\int_\\gamma (x^2 + y) dx + (y^2 + 2z) dy + (z^2 + 3x) dz$$\na) $\\gamma$ is the line segment $[AB]$, with $A(0, 0, 0), B(2, 3, 4)$;\nb) $\\gamma: \\begin{cases} x^2 + y^2 + z^2 = 2 \\\\ 2x + z = 1 \\end{cases}$.",
    "IT-1-01": "Evaluate the triple integral: $$\\iiint_K \\frac{1}{\\sqrt{x + y + z + 1}} \\, dx\\,dy\\,dz$$ where $K$ is bounded by the surfaces with equations $x = 0,\\; y = 0,\\; z = 0,\\; x + y + z = 3$.",
    "IT-1-02": "Evaluate the triple integrals: $$\\text{a) } \\iiint_K z^2 \\, dx\\,dy\\,dz; \\qquad \\text{b) } \\iiint_K (x^2 + y^2 + z^2) \\, dx\\,dy\\,dz$$ where $K$ is bounded by the surfaces with equations $x = 0,\\; y = 0,\\; z = 0,\\; x + y + z = a\\; (a > 0)$.",
    "IT-1-03": "Evaluate the triple integral: $$\\iiint_K xyz \\, dx\\,dy\\,dz$$ where $K$ is bounded by the surfaces with equations $x = 1,\\; y = 0,\\; y = 2x,\\; z = 0,\\; z = x^2 y^2 + 1$.",
    "IT-1-05": "Evaluate the triple integral: $$\\iiint_K \\frac{1}{\\sqrt{x^2 + y^2 + z^2}} \\, dx\\,dy\\,dz$$ where $S_1: x^2 + y^2 + z^2 = 3,\\; S_2: x^2 + y^2 + z^2 = 2z$, and $K$ is situated outside $S_1$ and inside $S_2$.",
    "IT-1-08": "Evaluate the triple integral: $$\\iiint_K \\frac{1}{(x^2 + y^2 + 3)^2} \\, dx\\,dy\\,dz$$ where $K$ is bounded by the surfaces with equations $x^2 + y^2 = z^2,\\; z = 1,\\; z = 3$.",
    "IS-1-09": "Evaluate the surface integral: $$\\iint_S xz\\,dy\\wedge dz + yz\\,dz\\wedge dx + zx\\,dx\\wedge dy$$ where $S$ is the outer surface of $z = \\sqrt{x^2 + y^2},\\; z \\le 1$.",
    "SPT-09": "Using Taylor's formula, evaluate the integral to three decimal places: $$\\int_0^{1/2} \\frac{e^x - 1}{x} dx$$",
    "CD-09": "Let $f: \\mathbb{R}^2 \\to \\mathbb{R}$, $$f(x, y) = \\begin{cases} x y \\cdot \\sin \\frac{1}{x^2 + y^2}, & \\text{if } (x, y) \\neq (0, 0) \\\\ 0, & \\text{if } (x, y) = (0, 0) \\end{cases}$$\nShow that $f$ is a differentiable function on $\\mathbb{R}^2$, but is not of class $C^1$.",
    "CD-11": "Let $g: \\mathbb{R}^3 \\to \\mathbb{R}, g(x, y, z) = \\sqrt{(x-a)^2 + (y-b)^2 + (z-c)^2}$, where $a, b, c$ are fixed real constants.\nLet $f: \\mathbb{R}^3 \\setminus \\{(a, b, c)\\} \\to \\mathbb{R}, f(x, y, z) = \\frac{1}{g(x, y, z)}$. Show that:\n$$\\frac{\\partial^2 f}{\\partial x^2} + \\frac{\\partial^2 f}{\\partial y^2} + \\frac{\\partial^2 f}{\\partial z^2} = 0$$",
    "CD-12": "Let $f: \\mathbb{R}^2 \\to \\mathbb{R}$, $$f(x, y) = \\begin{cases} x y \\cdot \\frac{x^2 - y^2}{x^2 + y^2}, & \\text{if } (x, y) \\neq (0, 0) \\\\ 0, & \\text{if } (x, y) = (0, 0) \\end{cases}$$\nShow that $f$ is a function of class $C^1$. Show that $\\frac{\\partial^2 f}{\\partial x \\partial y}(0, 0) \\neq \\frac{\\partial^2 f}{\\partial y \\partial x}(0, 0)$.",
    "CD-13": "Let $f: \\mathbb{R}^2 \\to \\mathbb{R}$, $$f(x, y) = \\begin{cases} \\frac{x y^3}{2x^2 + 3y^2}, & \\text{if } (x, y) \\neq (0, 0) \\\\ 0, & \\text{if } (x, y) = (0, 0) \\end{cases}$$\nShow that $f$ is a function of class $C^1$. Show that $\\frac{\\partial^2 f}{\\partial x \\partial y}(0, 0) \\neq \\frac{\\partial^2 f}{\\partial y \\partial x}(0, 0)$.",
    "GB-I-18": "Show that ($a > 1$): $$\\int_0^\\infty \\frac{1}{x^a + 1} dx = \\frac{\\frac{\\pi}{a}}{\\sin\\frac{\\pi}{a}}$$",
    "GB-I-19": "Show that ($a \\in (0, 1)$): $$\\int_0^\\infty \\frac{x^{a-1} \\ln x}{1 + x} dx = \\frac{-\\pi^2 \\operatorname{ctg}(a\\pi)}{\\sin(a\\pi)}$$",
    "IS-1-10": "Evaluate the surface integral: $$\\iint_S (z - x)\\,dy\\wedge dz + (x - y)\\,dz\\wedge dx + (y - z)\\,dx\\wedge dy$$ where $S$ is the portion of the paraboloid $x^2 + y^2 + 8z = 0$ located above the plane $x + y + z = 0$."
  };

  
  function translateStatement(stmt, id) {
    if (!stmt || currentLang !== "en") return stmt;

    if (!stmt) return stmt;
    if (id && statementTranslations[id]) return statementTranslations[id];

    let res = stmt;

    // 1. Long prefixes & titles
    res = res.replace(/S[aă] se studieze uniform convergen[țţ]a seriei(?:\s*\*\(Folosi[țţ]i ex\. (\d+)\)\*)?:/gi, (m, exNum) => "Study the uniform convergence of the series" + (exNum ? " *(Use ex. " + exNum + ")*" : "") + ":");
    res = res.replace(/S[aă] se studieze convergen[țţ]a uniform[aă] a [șş]irului de func[țţ]ii(?:\s+\$[^$]+\$)?\s+pe mul[țţ]imile indicate:/gi, "Study the uniform convergence of the sequence of functions on the specified sets:");
    res = res.replace(/S[aă] se studieze convergen[țţ]a uniform[aă] a [șş]irului de func[țţ]ii(?:\s+\$[^$]+\$)?\s+pe mul[țţ]imea indicat[aă]:/gi, "Study the uniform convergence of the sequence of functions on the indicated set:");
    res = res.replace(/S[aă] se studieze convergen[țţ]a uniform[aă] a [șş]irului(?:\s+de\s+func[țţ]ii)?:/gi, "Study the uniform convergence of the sequence:");
    res = res.replace(/S[aă] se arate c[aă] seria de func[țţ]ii este convergent[aă] pe mul[țţ]imea indicat[aă] [șş]i s[aă] se studieze uniform convergen[țţ]a:/gi, "Show that the series of functions is convergent on the indicated set and study uniform convergence:");
    res = res.replace(/S[aă] se arate c[aă] seria este convergent[aă] pe\s+([^ș]+?)\s+[șş]i s[aă] se studieze uniform convergen[țţ]a:/gi, (m, p) => "Show that the series is convergent on " + p + " and study its uniform convergence:");
    res = res.replace(/S[aă] se arate c[aă] seria este convergent[aă] [șş]i s[aă] se studieze uniform convergen[țţ]a:/gi, "Show that the series is convergent and study its uniform convergence:");
    res = res.replace(/S[aă] se arate c[aă] seria urm[aă]toare este convergent[aă]:/gi, "Show that the following series is convergent:");
    res = res.replace(/S[aă] se determine mul[țţ]imea de numere reale pentru care exist[aă]\s+\$f\(x\)\$\s+[șş]i s[aă] se studieze continuitatea func[țţ]iei\s+\$f\$:/gi, "Find the set of real numbers for which $f(x)$ exists and study the continuity of $f$:");
    res = res.replace(/S[aă] se determine mul[țţ]imea pe care este convergent [șş]irul de func[țţ]ii:/gi, "Find the set on which the sequence of functions converges:");
    res = res.replace(/S[aă] se determine mul[țţ]imea de convergen[țţ][aă] [șş]i s[aă] se calculeze suma seriei:/gi, "Find the convergence set and evaluate the sum of the series:");
    res = res.replace(/S[aă] se determine mul[țţ]imea de convergen[țţ][aă] [șş]i s[aă] se calculeze suma seriilor:/gi, "Find the convergence set and evaluate the sum of the series:");
    res = res.replace(/S[aă] se studieze convergen[țţ]a [șş]i absolut convergen[țţ]a seriei(?:\s*\(([^)]+)\))?:/gi, (m, p) => "Study the convergence and absolute convergence of the series" + (p ? " (" + p + ")" : "") + ":");
    res = res.replace(/S[aă] se discute dup[aă]\s+([^c]+?)\s+convergen[țţ]a [șş]i absolut convergen[țţ]a seriei:/gi, (m, p) => "Discuss the convergence and absolute convergence of the series depending on " + p + ":");
    res = res.replace(/Folosind criteriul Raabe-Duhamel s[aă] se studieze convergen[țţ]a seriei(?:\s*\(([^)]+)\))?:/gi, (m, p) => "Using the Raabe-Duhamel test, determine the convergence of the series" + (p ? " (" + p + ")" : "") + ":");
    res = res.replace(/S[aă] se studieze convergen[țţ]a seriei(?:\s*\(([^)]+)\))?:/gi, (m, p) => "Determine the convergence of the series" + (p ? " (" + p + ")" : "") + ":");
    res = res.replace(/S[aă] se studieze convergen[țţ]a integralei(?:\s*\(([^)]+)\))?:/gi, (m, p) => "Determine the convergence of the integral" + (p ? " (" + p + ")" : "") + ":");
    res = res.replace(/Folosind func[țţ]iile\s+\$?\\Gamma\$?\s+[șş]i\s+\$?(?:\\mathrm\{B\}|B)\$?\s+s[aă] se calculeze(?:\s*\(([^)]+)\))?:/gi, (m, p) => "Using the Gamma and Beta functions, evaluate" + (p ? " (" + p + ")" : "") + ":");
    res = res.replace(/Folosind derivarea(?:\s+sau integrarea)?\s+Ã®n raport cu un parametru s[aă] se calculeze(?:\s*\(([^)]+)\))?:/gi, (m, p) => "Using differentiation" + (m.includes("integrarea") ? " or integration" : "") + " with respect to a parameter, evaluate" + (p ? " (" + p + ")" : "") + ":");
    res = res.replace(/Folosind derivarea(?:\s+sau integrarea)?\s+în raport cu un parametru s[aă] se calculeze(?:\s*\(([^)]+)\))?:/gi, (m, p) => "Using differentiation" + (m.includes("integrarea") ? " or integration" : "") + " with respect to a parameter, evaluate" + (p ? " (" + p + ")" : "") + ":");

    // Extreme & multivariable
    res = res.replace(/S[aă] se determine\s+\$\\max_K f\$\s+[șş]i\s+\$\\min_K f\$(?:\s+pentru\s+([^:]+))?:/gi, (m, p) => "Find $\\max_K f$ and $\\min_K f$" + (p ? " for " + p : "") + ":");
    res = res.replace(/S[aă] se determine\s+\$\\max_K f\$\s+[șş]i\s+\$\\min_K f\$\.\s*ÃŽn ce puncte se ob[țţ]in acestea\?/gi, "Find $\\max_K f$ and $\\min_K f$. At what points are they achieved?");
    res = res.replace(/S[aă] se determine\s+\$\\max_K f\$\s+[șş]i\s+\$\\min_K f\$\.\s*În ce puncte se ob[țţ]in acestea\?/gi, "Find $\\max_K f$ and $\\min_K f$. At what points are they achieved?");
    res = res.replace(/Sa? se determine punctele de extrem local ale func[ț\?]iei:/gi, "Find the local extrema of the function:");
    res = res.replace(/S[aă] se determine punctele de extrem cu leg[aă]turi ale func[țţ]iei:/gi, "Find the constrained extrema of the function:");
    res = res.replace(/S[aă] se determine punctele de extrem ale func[țţ]iei:/gi, "Find the extrema of the function:");

    // Integrals & areas
    res = res.replace(/S[aă] se calculeze aria suprafe[țţ]ei(?:\s+([^:]+))?:/gi, (m, p) => "Compute the surface area" + (p ? " of " + p : "") + ":");
    res = res.replace(/S[aă] se calculeze integrala de suprafa[țţ][aă](?:\s+de spe[țţ]a a II-a)?:/gi, "Evaluate the surface integral:");
    res = res.replace(/S[aă] se calculeze integralele de suprafa[țţ][aă]:/gi, "Evaluate the surface integrals:");
    res = res.replace(/Sa? se calculeze integrala tripla?:/gi, "Evaluate the triple integral:");
    res = res.replace(/Sa? se calculeze integralele triple?:/gi, "Evaluate the triple integrals:");
    res = res.replace(/Sa? se calculeze volumul mul[ț\?]imii:/gi, "Compute the volume of the set:");
    res = res.replace(/S[aă] se calculeze integrala improprie:/gi, "Evaluate the improper integral:");
    res = res.replace(/S[aă] se calculeze integrala cu trei zecimale exacte:/gi, "Evaluate the integral to three decimal places:");
    res = res.replace(/S[aă] se calculeze integrala cu dou[aă] zecimale exacte(?:\s*\([^)]+\))?:/gi, "Evaluate the integral to two decimal places (error $< 10^{-2}$):");

    // Theorems
    res = res.replace(/Folosind formula lui Green,\s+s[aă] se calculeze integrala:/gi, "Using Green's Theorem, evaluate the integral:");
    res = res.replace(/Folosind formula lui Green,\s+s[aă] se calculeze integralele:/gi, "Using Green's Theorem, evaluate the integrals:");
    res = res.replace(/Folosind formula lui Stokes,\s+s[aă] se calculeze integrala:/gi, "Using Stokes' Theorem, evaluate the integral:");
    res = res.replace(/Folosind formula lui Stokes,\s+s[aă] se calculeze integralele:/gi, "Using Stokes' Theorem, evaluate the integrals:");
    res = res.replace(/Folosind formula lui Gauss-Ostrogradsk[iy],\s+s[aă] se calculeze integrala:/gi, "Using the Divergence Theorem (Gauss-Ostrogradsky), evaluate the integral:");
    res = res.replace(/Folosind formula lui Gauss-Ostrogradsk[iy],\s+s[aă] se calculeze integralele:/gi, "Using the Divergence Theorem (Gauss-Ostrogradsky), evaluate the integrals:");
    res = res.replace(/Cu ajutorul integralei curbilinii s[aă] se calculeze aria mul[țţ]imii m[aă]rginite de curba(?:\s*\(([^)]+)\))?:/gi, (m, p) => "Using line integrals, compute the area of the region bounded by the curve" + (p ? " (" + p + ")" : "") + ":");
    res = res.replace(/Calcula[țţ]i lungimea curbei:/gi, "Compute the arc length of the curve:");
    res = res.replace(/Folosind dezvolt[aă]rile Ã®n serii de puteri,\s+calcula[țţ]i:/gi, "Using power series expansions, compute:");
    res = res.replace(/Folosind dezvolt[aă]rile în serii de puteri,\s+calcula[țţ]i:/gi, "Using power series expansions, compute:");
    res = res.replace(/Folosind formula lui Taylor,\s+s[aă] se arate c[aă](?:\s+dac[aă])?/gi, "Using Taylor's formula, show that if");

    // Differential calculus & PDE
    res = res.replace(/S[aă] se arate c[aă] func[țţ]ia\s+([^v]+?)\s+verific[aă] ecua[țţ]ia:/gi, (m, f) => "Show that the function " + f + " satisfies the equation:");
    res = res.replace(/Fie\s+([^;]+?)\s+de clas[aă]\s+([^;]+?);\s+([^.]+?)\.\s*S[aă] se arate c[aă]:/gi, (m, g, c, d) => "Let " + g + " be of class " + c + "; " + d + ". Show that:");
    res = res.replace(/Fie\s+([^;]+?)\s+de clas[aă]\s+([^;]+?);\s+([^\n]+)/gi, (m, g, c, d) => "Let " + g + " be of class " + c + "; " + d);

    // Multivariable continuity & differentiability
    res = res.replace(/Ar[aă]ta[țţ]i c[aă] pentru orice\s+([^,]+?),\s+exist[aă]/gi, (m, p) => "Show that for every " + p + ", there exists");
    res = res.replace(/Ar[aă]ta[țţ]i c[aă] pentru orice\s+([^,]+?),\s+nu exist[aă]/gi, (m, p) => "Show that for every " + p + ", there does not exist");
    res = res.replace(/Ar[aă]ta[țţ]i c[aă]\s+exist[aă]/gi, "Show that there exists");
    res = res.replace(/Ar[aă]ta[țţ]i c[aă]\s+nu exist[aă]/gi, "Show that there does not exist");
    res = res.replace(/Determina[țţ]i\s+(\$[^$]+\$)\s+astfel Ã®ncÃ¢t func[țţ]ia\s+(\$[^$]+\$)\s+s[aă] fie continu[aă]\s+[șş]i ar[aă]ta[țţ]i c[aă] pentru valorile ob[țţ]inute,\s+func[țţ]ia\s+\2\s+este de clas[aă]\s+(\$?[^.]+?\$?)\./gi, (m, a, f, c) => "Determine " + a + " such that the function " + f + " is continuous and show that for the obtained values, " + f + " is of class " + c + ".");
    res = res.replace(/este derivabil[aă] dup[aă] orice direc[țţ]ie Ã®n punctul\s+([^;]+?);\s*ar[aă]ta[țţ]i c[aă]\s+\1\s+nu este continu[aă] Ã®n\s+\1\.\s*Este\s+\1\s+diferen[țţ]iabil[aă] Ã®n\s+\1\?/gi, (m, pt) => "is directionally differentiable in every direction at " + pt + "; show that it is not continuous at " + pt + ". Is it differentiable at " + pt + "?");
    res = res.replace(/Este func[țţ]ia\s+(\$?[^?]+?\$?)\s+diferen[țţ]iabil[aă] Ã®n\s+([^?]+?)\?/gi, (m, f, pt) => "Is the function " + f + " differentiable at " + pt + "?");
    res = res.replace(/Este\s+(\$?[^?]+?\$?)\s+diferen[țţ]iabil[aă] Ã®n\s+([^?]+?)\?/gi, (m, f, pt) => "Is " + f + " differentiable at " + pt + "?");
    res = res.replace(/este o func[țţ]ie continu[aă] pe/gi, "is a continuous function on");
    res = res.replace(/este o func[țţ]ie diferen[țţ]iabil[aă] pe/gi, "is a differentiable function on");
    res = res.replace(/este o func[țţ]ie de clas[aă]/gi, "is a function of class");
    res = res.replace(/dar\s+(\$?[^ ]+?\$?)\s+nu este diferen[țţ]iabil[aă] Ã®n/gi, (m, f) => "but " + f + " is not differentiable at");
    res = res.replace(/dar\s+(\$?[^ ]+?\$?)\s+nu este func[țţ]ie de clas[aă]/gi, (m, f) => "but " + f + " is not a function of class");
    res = res.replace(/sunt constante reale fixate\./gi, "are fixed real constants.");

    // 2. Middle clauses & sub-questions
    res = res.replace(/i\)\s*S[aă] se determine limita punctual[aă]\./gi, "i) Find the pointwise limit.");
    res = res.replace(/ii\)\s*S[aă] se studieze dac[aă] exist[aă]/gi, "ii) Study whether there exists");
    res = res.replace(/iii\)\s*Este adev[aă]rat[aă] egalitatea/gi, "iii) Does the equality hold");
    res = res.replace(/iv\)\s*Este\s+\$f_n\$\s+uniform convergent pe/gi, "iv) Is $f_n$ uniformly convergent on");
    res = res.replace(/Este\s+(\$?[a-zA-Z0-9_]+(?:\([a-zA-Z0-9_]+\))?\$?)\s+uniform convergent[aă]\?/gi, "Is $1 uniformly convergent?");
    res = res.replace(/Este\s+(\$?[a-zA-Z0-9_]+(?:\([a-zA-Z0-9_]+\))?\$?)\s+uniform convergent\?/gi, "Is $1 uniformly convergent?");
    res = res.replace(/Este\s+(\$?[a-zA-Z0-9_]+(?:\([a-zA-Z0-9_]+\))?\$?)\s+uniform convergent pe aceast[aă] mul[țţ]ime\?/gi, "Is $1 uniformly convergent on this set?");
    res = res.replace(/Este suma seriei continu[aă]\?/gi, "Is the sum of the series continuous?");
    res = res.replace(/Este adev[aă]rat[aă] egalitatea:/gi, "Does the equality hold:");

    res = res.replace(/converge uniform la o func[țţ]ie derivabil[aă]/gi, "converges uniformly to a differentiable function");
    res = res.replace(/converge uniform la o func[țţ]ie continu[aă]/gi, "converges uniformly to a continuous function");
    res = res.replace(/converge simplu la o func[țţ]ie continu[aă]/gi, "converges pointwise to a continuous function");
    res = res.replace(/converge simplu la/gi, "converges pointwise to");
    res = res.replace(/func[țţ]iile\s+(\$?[a-zA-Z0-9_]+\$?)\s+sunt discontinue Ã®n orice punct/gi, "the functions $1 are discontinuous at every point");
    res = res.replace(/func[țţ]iile\s+(\$?[a-zA-Z0-9_]+\$?)\s+sunt discontinue în orice punct/gi, "the functions $1 are discontinuous at every point");

    // Geometric & set descriptions
    res = res.replace(/unde\s+\$S\$\s+este fa[țţ]a exterioar[aă] a sferei/gi, "where $S$ is the outer surface of the sphere");
    res = res.replace(/unde\s+\$S\$\s+este fa[țţ]a exterioar[aă] a cilindrului/gi, "where $S$ is the outer surface of the cylinder");
    res = res.replace(/unde\s+\$S\$\s+este fa[țţ]a exterioar[aă] a elipsoidului/gi, "where $S$ is the outer surface of the ellipsoid");
    res = res.replace(/unde\s+\$S\$\s+este frontiera mul[țţ]imii/gi, "where $S$ is the boundary of the set");
    res = res.replace(/unde\s+\$S\$\s+este tetraedrul/gi, "where $S$ is the tetrahedron");
    res = res.replace(/unde\s+\$\\gamma\$\s+este triunghiul/gi, "where $\\gamma$ is the triangle");
    res = res.replace(/este m[aă]rginit[aă] de suprafe[țţ]ele de ecua[ț\?]ii/gi, "is bounded by the surfaces with equations");
    res = res.replace(/este m[aă]rginit[aă] de suprafa[ț\?]a de ecua[ț\?]ie/gi, "is bounded by the surface with equation");
    res = res.replace(/este m[aă]rginit[aă] de sfera de ecua[ț\?]ie/gi, "is bounded by the sphere with equation");
    res = res.replace(/situat[aă] Ã®n interiorul suprafe[țţ]ei/gi, "located inside the surface");
    res = res.replace(/situat[aă] în interiorul suprafe[țţ]ei/gi, "located inside the surface");
    res = res.replace(/situat[aă] Ã®n interiorul cilindrului/gi, "located inside the cylinder");
    res = res.replace(/situat[aă] în interiorul cilindrului/gi, "located inside the cylinder");
    res = res.replace(/por[țţ]iunea din\s+([^s]+?)\s+situat[aă] deasupra planului/gi, (m, p) => "the portion of " + p + " located above the plane");

    // Implicit functions & PDE
    res = res.replace(/Ar[aă]ta[țţ]i c[aă] func[țţ]ia\s+(\$?[a-zA-Z0-9_]+\([a-zA-Z0-9_,\s]+\)\$?)\s+definit[aă] implicit de rela[țţ]ia:/gi, (m, f) => "Show that the function " + f + " defined implicitly by the relation:");
    res = res.replace(/Ar[aă]ta[țţ]i c[aă] func[țţ]ia\s+(\$?[a-zA-Z0-9_]+\([a-zA-Z0-9_,\s]+\)\$?)\s+definit[aă] implicit verific[aă] ecua[țţ]ia:/gi, (m, f) => "Show that the function " + f + " defined implicitly satisfies the equation:");

    // Directional derivatives & differentiability
    res = res.replace(/S[aă] se studieze continuitatea [șş]i diferen[țţ]iabilitatea func[țţ]iei\s+([^d]+?)\s+definit[aă] prin:/gi, (m, f) => "Study the continuity and differentiability of the function " + f + " defined by:");
    res = res.replace(/Calcula[țţ]i derivata func[țţ]iei\s+(\$?[a-zA-Z0-9_]+\$?)\s+dup[aă] direc[țţ]ia\s+([^,]+?),\s+Ã®n punctul/gi, (m, f, u) => "Compute the directional derivative of " + f + " along the direction " + u + ", at the point");
    res = res.replace(/Calcula[țţ]i derivata func[țţ]iei\s+(\$?[a-zA-Z0-9_]+\$?)\s+dup[aă] direc[țţ]ia\s+([^,]+?),\s+în punctul/gi, (m, f, u) => "Compute the directional derivative of " + f + " along the direction " + u + ", at the point");

    // Power series & Taylor
    res = res.replace(/S[aă] se dezvolte Ã®n serie de puteri ale lui\s+([^,]+?),\s+Ã®n vecin[aă]tatea lui\s+([^,]+?),\s+func[țţ]ia:/gi, (m, v, a) => "Expand in a power series of " + v + ", in a neighborhood of " + a + ", the function:");
    res = res.replace(/S[aă] se dezvolte în serie de puteri ale lui\s+([^,]+?),\s+în vecin[aă]tatea lui\s+([^,]+?),\s+func[țţ]ia:/gi, (m, v, a) => "Expand in a power series of " + v + ", in a neighborhood of " + a + ", the function:");
    res = res.replace(/S[aă] se dezvolte polinoamele\s+([^d]+?)\s+dup[aă] puterile lui\s+([^,]+?),\s+folosind formula lui Taylor\./gi, (m, p, v) => "Expand the polynomials " + p + " in powers of " + v + ", using Taylor's formula.");

    // 3. General phrases
    res = res.replace(/\bFie func[țţ]ia\b/gi, "Let the function");
    res = res.replace(/\bFie\b/gi, "Let");
    res = res.replace(/\bde clas[aă]\b/gi, "of class");
    res = res.replace(/\bShow that\b/gi, "Show that");
    res = res.replace(/\bAr[aă]ta[țţ]i c[aă]\b/gi, "Show that");
    res = res.replace(/\bDemonstra[țţ]i c[aă]\b/gi, "Prove that");
    res = res.replace(/\bS[aă] se arate c[aă]\b/gi, "Show that");
    res = res.replace(/\ba\)\s*S[aă] se arate c[aă]:/gi, "a) Show that:");
    res = res.replace(/\bb\)\s*S[aă] se studieze convergen[țţ]a seriei:/gi, "b) Determine the convergence of the series:");
    res = res.replace(/\bS[aă] se determine\b/gi, "Find");
    res = res.replace(/\bS[aă] se calculeze\b/gi, "Evaluate");
    res = res.replace(/\bCalcula[țţ]i\b/gi, "Compute");
    res = res.replace(/\bunde\b/gi, "where");
    res = res.replace(/\bcu\b/gi, "with");
    res = res.replace(/\bÃ®n punctul\b/gi, "at the point");
    res = res.replace(/\bîn punctul\b/gi, "at the point");
    res = res.replace(/\bpe intervalul\b/gi, "on the interval");
    res = res.replace(/\bpe mul[țţ]imea\b/gi, "on the set");
    res = res.replace(/\bpe domeniul\b/gi, "on the domain");
    res = res.replace(/\bdac[aă]\b/gi, "if");
    res = res.replace(/\bsau\b/gi, "or");

    return res;
  
  }

  const FLAG_RO_SVG = `<svg class="w-4 h-3 rounded-[2px] shadow-xs inline-block shrink-0 overflow-hidden" viewBox="0 0 3 2"><rect width="1" height="2" fill="#002B7F"/><rect x="1" width="1" height="2" fill="#FCD116"/><rect x="2" width="1" height="2" fill="#CE1126"/></svg>`;

  const FLAG_EN_SVG = `<svg class="w-4 h-3 rounded-[2px] shadow-xs inline-block shrink-0 overflow-hidden" viewBox="0 0 60 30"><clipPath id="uk-flag-clip"><rect width="60" height="30" rx="2"/></clipPath><g clip-path="url(#uk-flag-clip)"><rect width="60" height="30" fill="#012169"/><path d="M0 0 L60 30 M60 0 L0 30" stroke="#ffffff" stroke-width="7"/><path d="M0 0 L60 30 M60 0 L0 30" stroke="#C8102E" stroke-width="3.5"/><path d="M30 0 V30 M0 15 H60" stroke="#ffffff" stroke-width="10"/><path d="M30 0 V30 M0 15 H60" stroke="#C8102E" stroke-width="6"/></g></svg>`;

  function applyTranslations() {
    document.documentElement.lang = currentLang;

    // Traduce toate elementele cu atributul data-i18n
    try {
      document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        const trans = t(key);
        if (trans) el.textContent = trans;
      });
    } catch(e) { console.error("i18n data-i18n error:", e); }

    // Traduce toate elementele cu data-i18n-html
    try {
      document.querySelectorAll("[data-i18n-html]").forEach(el => {
        const key = el.getAttribute("data-i18n-html");
        const trans = t(key);
        if (trans) el.innerHTML = trans;
      });
    } catch(e) { console.error("i18n data-i18n-html error:", e); }

    // Traduce placeholder-ele
    try {
      document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        const trans = t(key);
        if (trans) el.placeholder = trans;
      });
    } catch(e) { console.error("i18n placeholder error:", e); }

    // Traduce title-urile (tooltips)
    try {
      document.querySelectorAll("[data-i18n-title]").forEach(el => {
        const key = el.getAttribute("data-i18n-title");
        const trans = t(key);
        if (trans) el.title = trans;
      });
    } catch(e) { console.error("i18n title error:", e); }

    // Actualizeaza butonul de limba din header cu stegulete SVG reale si indicator vizual explicit (activ/inactiv)
    try {
      const langBtn = document.getElementById("lang-toggle-btn");
      if (langBtn) {
        if (currentLang === "ro") {
          langBtn.innerHTML = `
            <span class="inline-flex items-center gap-1.5 p-0.5">
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold bg-indigo-600 text-white shadow-xs">
                ${FLAG_RO_SVG}
                <span>RO</span>
              </span>
              <span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200">
                ${FLAG_EN_SVG}
                <span>EN</span>
              </span>
            </span>
          `;
          langBtn.title = "Limbă activă: Română • Click pentru comutare în Engleză";
        } else {
          langBtn.innerHTML = `
            <span class="inline-flex items-center gap-1.5 p-0.5">
              <span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200">
                ${FLAG_RO_SVG}
                <span>RO</span>
              </span>
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold bg-indigo-600 text-white shadow-xs">
                ${FLAG_EN_SVG}
                <span>EN</span>
              </span>
            </span>
          `;
          langBtn.title = "Active language: English • Click to switch to Romanian";
        }
      }
    } catch(e) { console.error("i18n langBtn error:", e); }

    // Notificare sincrona directa catre app.js (fara dependenta exclusiva de event listener)
    try {
      if (typeof window.reapplyLanguage === "function") {
        window.reapplyLanguage();
      }
      window.dispatchEvent(new CustomEvent("app-language-changed", { detail: { lang: currentLang } }));
    } catch(e) { console.error("i18n language dispatch error:", e); }
  }

  function setLanguage(lang) {
    if (lang !== "ro" && lang !== "en") lang = "ro";
    currentLang = lang;
    localStorage.setItem("app_lang", currentLang);
    applyTranslations();
  }

  function toggleLanguage() {
    setLanguage(currentLang === "ro" ? "en" : "ro");
  }

  window.I18N = {
    t,
    getChapterName,
    translateCategory,
    translateStatement,
    getCurrentLanguage: () => currentLang,
    setLanguage,
    toggleLanguage,
    applyTranslations
  };

  // Initializare la incarcarea DOM-ului
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyTranslations);
  } else {
    setTimeout(applyTranslations, 10);
  }
})();

