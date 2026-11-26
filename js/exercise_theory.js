// js/exercise_theory.js - Modul dedicat pentru determinarea si afisarea teoriei STRICT necesare fiecarui exercitiu

(function () {
  /**
   * Returneaza teoria si formulele STRICT necesare pentru a rezolva exercitiul dat.
   * @param {Object} ex - Obiectul exercitiului (id, chapterId, category, hints, statement, sampleSolution)
   * @returns {string} HTML-ul structurat cu formule KaTeX si sfaturi de rezolvare
   */
  function getExerciseTheoryHtml(ex) {
    if (!ex) return "<p class='text-slate-400 p-4'>Niciun exercițiu selectat.</p>";

    const ch = (window.MATH_CHAPTERS || []).find(c => c.id === ex.chapterId) || { name: ex.chapterId };
    const targetedBlock = getStrictlyTargetedFormula(ex);

    const isEn = window.I18N && window.I18N.getCurrentLanguage() === "en";
    const chName = window.I18N ? window.I18N.getChapterName(ex.chapterId, ch.name) : ch.name;
    const catName = window.I18N ? window.I18N.translateCategory(ex.category) : ex.category;
    return `
      <div class="space-y-4">
        <!-- Antet Teorie Exercitiu -->
        <div class="p-4 rounded-xl bg-slate-900 border border-indigo-500/30 text-white flex items-center justify-between flex-wrap gap-3 shadow-sm">
          <div class="space-y-1">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
                ${isEn ? "📚 Required Theory" : "📚 Teorie Strict Necesară"}
              </span>
              <span class="text-xs text-slate-300 font-medium">${ex.id} • ${chName}</span>
            </div>
            <h3 class="text-sm sm:text-base font-bold text-slate-100">${catName}</h3>
          </div>
          <button type="button" id="btn-open-full-theory-view" data-chapter="${ex.chapterId}" class="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-indigo-300 hover:text-white border border-slate-700 transition-colors flex items-center gap-1.5 whitespace-nowrap">
            <span>${isEn ? "📖 Open Full Chapter in Guide &rarr;" : "📖 Deschide tot capitolul în Ghid &rarr;"}</span>
          </button>
        </div>

        <!-- Cardul Unic cu Teoria Direct Aplicata -->
        <div>
          ${targetedBlock}
        </div>
      </div>
    `;
  }

  /**
   * Identifica EXACT metoda / criteriul / formula matematica aplicata in exercitiu.
   */
  function getStrictlyTargetedFormula(ex) {
    const cat = (ex.category || "").toLowerCase();
    const hint = (ex.hints || "").toLowerCase();
    const chId = ex.chapterId || "";

    // -------------------------------------------------------------------------
    // 1. CAPITOL: SERII NUMERICE
    // -------------------------------------------------------------------------
    if (chId === "serii_numerice") {
      // 1.1 Criteriul Radacinii (Cauchy)
      if (cat.includes("radacin") || cat.includes("rădăcin") || cat.includes("cauchy") || hint.includes("radacinii") || hint.includes("rădăcinii")) {
        return `
          <div class="p-4 sm:p-5 rounded-xl bg-slate-900 border border-indigo-500/40 text-slate-200 space-y-3">
            <div class="flex items-center justify-between">
              <h4 class="font-bold text-indigo-300 text-sm sm:text-base">🌱 Criteriul Rădăcinii (Cauchy)</h4>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">Serii cu termeni pozitivi</span>
            </div>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Fie seria $\\sum_{n \\ge 1} a_n$ cu $a_n > 0$. Acest criteriu este cel mai eficient când termenul general $a_n$ conține puteri de forma $(...)^n$ sau expresii ridicate la $n$.
            </p>
            <div class="p-3 rounded-lg bg-slate-950/90 border border-slate-800 text-center font-serif text-sm sm:text-base text-indigo-200">
              $$L = \\lim_{n \\to \\infty} \\sqrt[n]{a_n} = \\lim_{n \\to \\infty} (a_n)^{1/n}$$
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div class="p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30">
                <strong class="text-emerald-400 block mb-1">Dacă $L < 1$:</strong>
                Seria este <strong>convergentă</strong>.
              </div>
              <div class="p-2.5 rounded-lg bg-rose-950/40 border border-rose-500/30">
                <strong class="text-rose-400 block mb-1">Dacă $L > 1$:</strong>
                Seria este <strong>divergentă</strong> (termenul general $a_n \\not\\to 0$).
              </div>
              <div class="p-2.5 rounded-lg bg-amber-950/40 border border-amber-500/30">
                <strong class="text-amber-400 block mb-1">Dacă $L = 1$:</strong>
                <strong>Caz de dubiu</strong>! Criteriul nu decide.
              </div>
            </div>
            <div class="text-xs text-slate-300 bg-slate-950/60 p-3 rounded-lg border border-slate-800 space-y-1">
              <strong class="text-indigo-400">Limite remarcabile utile la calculul lui $L$:</strong>
              <div class="text-slate-300">
                $$\\lim_{n \\to \\infty} \\sqrt[n]{n} = 1, \\qquad \\lim_{n \\to \\infty} \\sqrt[n]{P(n)} = 1 \\quad (\\forall P \\text{ polinom cu coef. dominant } > 0), \\qquad \\lim_{n \\to \\infty} \\left(1 + \\frac{x}{n}\\right)^n = e^x$$
              </div>
            </div>
          </div>
        `;
      }

      // 1.2 Criteriul Raportului (D'Alembert)
      if (cat.includes("raport") || cat.includes("d'alembert") || cat.includes("d alembert") || hint.includes("raportului") || hint.includes("d'alembert")) {
        return `
          <div class="p-4 sm:p-5 rounded-xl bg-slate-900 border border-indigo-500/40 text-slate-200 space-y-3">
            <div class="flex items-center justify-between">
              <h4 class="font-bold text-indigo-300 text-sm sm:text-base">📏 Criteriul Raportului (D'Alembert)</h4>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">Serii cu factoriale / puteri</span>
            </div>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Fie seria $\\sum_{n \\ge 1} a_n$ cu $a_n > 0$. Acest criteriu se aplică întotdeauna când apar factoriale ($n!$, $(2n)!$) sau produse succesive, simplificându-se prin raportul termenilor consecutivi:
            </p>
            <div class="p-3 rounded-lg bg-slate-950/90 border border-slate-800 text-center font-serif text-sm sm:text-base text-indigo-200">
              $$L = \\lim_{n \\to \\infty} \\frac{a_{n+1}}{a_n}$$
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div class="p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30">
                <strong class="text-emerald-400 block mb-1">Dacă $L < 1$:</strong>
                Seria este <strong>convergentă</strong>.
              </div>
              <div class="p-2.5 rounded-lg bg-rose-950/40 border border-rose-500/30">
                <strong class="text-rose-400 block mb-1">Dacă $L > 1$:</strong>
                Seria este <strong>divergentă</strong> (termenul general $a_n \\to +\\infty$).
              </div>
              <div class="p-2.5 rounded-lg bg-amber-950/40 border border-amber-500/30">
                <strong class="text-amber-400 block mb-1">Dacă $L = 1$:</strong>
                <strong>Caz de dubiu</strong>! Se trece imediat la <em>Criteriul Raabe-Duhamel</em>.
              </div>
            </div>
            <div class="text-xs text-slate-300 bg-slate-950/60 p-3 rounded-lg border border-slate-800 space-y-1">
              <strong class="text-indigo-400">Reguli esențiale de simplificare algebrică:</strong>
              <div>$$(n+1)! = n! \\cdot (n+1), \\qquad (2n+2)! = (2n)! \\cdot (2n+1)(2n+2), \\qquad (n+1)^{n+1} = (n+1)^n \\cdot (n+1)$$</div>
            </div>
          </div>
        `;
      }

      // 1.3 Criteriul Raabe-Duhamel
      if (cat.includes("raabe") || cat.includes("duhamel") || hint.includes("raabe")) {
        return `
          <div class="p-4 sm:p-5 rounded-xl bg-slate-900 border border-amber-500/40 text-slate-200 space-y-3">
            <div class="flex items-center justify-between">
              <h4 class="font-bold text-amber-300 text-sm sm:text-base">⚖️ Criteriul Raabe-Duhamel</h4>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">Când L = 1 la Criteriul Raportului</span>
            </div>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Când limita raportului $\\lim_{n \\to \\infty} \\frac{a_{n+1}}{a_n} = 1$, Criteriul lui D'Alembert este neconcludent. Raabe-Duhamel măsoară viteza fină de descreștere prin:
            </p>
            <div class="p-3 rounded-lg bg-slate-950/90 border border-slate-800 text-center font-serif text-sm sm:text-base text-amber-200">
              $$\\rho = \\lim_{n \\to \\infty} n \\left( \\frac{a_n}{a_{n+1}} - 1 \\right)$$
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div class="p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30">
                <strong class="text-emerald-400 block mb-1">Dacă $\\rho > 1$:</strong>
                Seria este <strong>convergentă</strong>.
              </div>
              <div class="p-2.5 rounded-lg bg-rose-950/40 border border-rose-500/30">
                <strong class="text-rose-400 block mb-1">Dacă $\\rho < 1$:</strong>
                Seria este <strong>divergentă</strong>.
              </div>
              <div class="p-2.5 rounded-lg bg-amber-950/40 border border-amber-500/30">
                <strong class="text-amber-400 block mb-1">Dacă $\\rho = 1$:</strong>
                Caz de dubiu (serii Bertrand $\\frac{1}{n \\ln^q n}$).
              </div>
            </div>
            <div class="p-2.5 rounded-lg bg-amber-950/30 border border-amber-500/30 text-xs text-amber-300">
              ⚠️ <strong>Atenție la inversare:</strong> În paranteză este raportul inversat $\\frac{a_n}{a_{n+1}}$, nu $\\frac{a_{n+1}}{a_n}$! Dacă folosești $\\frac{a_{n+1}}{a_n}$, formula echivalentă este $\\lim n(1 - \\frac{a_{n+1}}{a_n})$.
            </div>
          </div>
        `;
      }

      // 1.4 Criteriul lui Leibniz (Serii Alternante)
      if (cat.includes("leibniz") || cat.includes("alternant") || hint.includes("leibniz")) {
        return `
          <div class="p-4 sm:p-5 rounded-xl bg-slate-900 border border-indigo-500/40 text-slate-200 space-y-3">
            <div class="flex items-center justify-between">
              <h4 class="font-bold text-indigo-300 text-sm sm:text-base">🔄 Criteriul lui Leibniz (Serii Alternante)</h4>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">Serii cu Semn Alternant</span>
            </div>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
              O serie alternantă de forma $\\sum_{n=1}^\\infty (-1)^{n-1} b_n$ (sau $\\sum (-1)^n b_n$) cu $b_n > 0$ este <strong>convergentă</strong> dacă satisface simultan două condiții:
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800">
                <strong class="text-indigo-400 block mb-1">1. Monotonie descrescătoare:</strong>
                $b_{n+1} \\le b_n, \\quad \\forall n \\ge n_0$ (șirul termenilor pozitivi descrește).
              </div>
              <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800">
                <strong class="text-indigo-400 block mb-1">2. Limită nulă:</strong>
                $\\lim_{n \\to \\infty} b_n = 0$.
              </div>
            </div>
            <div class="p-3 rounded-lg bg-slate-950/60 border border-slate-800 text-xs space-y-1.5">
              <strong class="text-indigo-300">Studiul Convergenței Absolute:</strong>
              <p class="text-slate-300">
                1. Se studiază mai întâi seria modulelor $\\sum |a_n| = \\sum b_n$. Dacă converge, seria inițială este <strong>absolut convergentă</strong> (AC).<br>
                2. Dacă seria modulelor diverge, dar seria satisface criteriul lui Leibniz, seria este <strong>semiconvergentă</strong> (SC).
              </p>
            </div>
          </div>
        `;
      }

      // 1.5 Conditia Necesara de Convergenta
      if (cat.includes("condi") || cat.includes("necesar") || hint.includes("conditia necesara") || hint.includes("condiția necesară")) {
        return `
          <div class="p-4 sm:p-5 rounded-xl bg-slate-900 border border-indigo-500/40 text-slate-200 space-y-3">
            <div class="flex items-center justify-between">
              <h4 class="font-bold text-indigo-300 text-sm sm:text-base">⚡ Condiția Necesară de Convergență (Criteriul Practic de Divergență)</h4>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">Primul Test Obligatoriu</span>
            </div>

            <!-- 1. Criteriul practic de divergenta PRIMUL -->
            <div class="p-3.5 rounded-lg bg-rose-950/40 border border-rose-500/40 text-center font-serif text-sm sm:text-base text-rose-200 shadow-sm space-y-1">
              <span class="text-xs font-bold uppercase tracking-wider text-rose-400 block font-sans">1. Criteriul Direct de Divergență (Testul Practic la Examen):</span>
              $$\\lim_{n \\to \\infty} a_n \\neq 0 \\quad \\text{(sau limita nu există)} \\implies \\sum_{n=1}^\\infty a_n \\text{ este } \\mathbf{DIVERGENTĂ}$$
            </div>

            <!-- 2. Teorema teoretica DUPA -->
            <div class="p-3 rounded-lg bg-slate-950/90 border border-slate-800 text-center font-serif text-xs sm:text-sm text-indigo-200 space-y-1">
              <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-400 block font-sans">2. Condiția Necesară Teoretică:</span>
              $$\\sum_{n=1}^\\infty a_n \\text{ este convergentă} \\implies \\lim_{n \\to \\infty} a_n = 0$$
            </div>

            <p class="text-xs text-slate-400">
              ⚠️ <em>Capcană clasică:</em> Reciproca este FALSĂ! Faptul că $\\lim a_n = 0$ NU garantează convergența (exemplu: seria armonică $\\sum 1/n$ are $\\lim 1/n = 0$, dar este divergentă).
            </p>
          </div>
        `;
      }

      // 1.6 Criteriul de Comparatie la Limita & Seria Riemann
      return `
        <div class="p-4 sm:p-5 rounded-xl bg-slate-900 border border-indigo-500/40 text-slate-200 space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="font-bold text-indigo-300 text-sm sm:text-base">🔍 Criteriul de Comparație la Limită & Seria Riemann</h4>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">Criteriul II de Comparație</span>
          </div>
          <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Fie $\\sum a_n$ și $\\sum b_n$ două serii cu termeni strict pozitivi ($a_n > 0, b_n > 0$). Se alege seria etalon $b_n = \\frac{1}{n^p}$ prin identificarea puterilor dominante ale lui $n$ și se calculează limita:
          </p>
          <div class="p-3 rounded-lg bg-slate-950/90 border border-slate-800 text-center font-serif text-sm sm:text-base text-indigo-200">
            $$L = \\lim_{n \\to \\infty} \\frac{a_n}{b_n}$$
          </div>
          <p class="text-xs sm:text-sm text-slate-300">
            Dacă $L \\in (0, +\\infty)$ (limită finită și nenulă), atunci ambele serii au <strong>aceeași natură</strong> (ambele converg sau ambele diverg).
          </p>
          <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800 text-xs sm:text-sm space-y-1">
            <strong class="text-indigo-400">Seria Armonică Generalizată (Riemann) $\\sum_{n=1}^\\infty \\frac{1}{n^p}$:</strong>
            <div class="flex items-center gap-6 mt-1 font-serif">
              <span class="text-emerald-400">Convergentă $\\iff p > 1$</span>
              <span class="text-rose-400">Divergentă $\\iff p \\le 1$</span>
            </div>
          </div>
        </div>
      `;
    }

    // -------------------------------------------------------------------------
    // 2. CAPITOL: SERII DE PUTERI SI TAYLOR
    // -------------------------------------------------------------------------
    if (chId === "serii_puteri_taylor") {
      if (cat.includes("taylor") || cat.includes("maclaurin") || hint.includes("taylor")) {
        return `
          <div class="p-4 sm:p-5 rounded-xl bg-slate-900 border border-indigo-500/40 text-slate-200 space-y-3">
            <div class="flex items-center justify-between">
              <h4 class="font-bold text-indigo-300 text-sm sm:text-base">📐 Serii Taylor și Maclaurin</h4>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">Dezvoltări în Serie</span>
            </div>
            <div class="p-3 rounded-lg bg-slate-950/90 border border-slate-800 text-center font-serif text-sm sm:text-base text-indigo-200">
              $$f(x) = \\sum_{n=0}^\\infty \\frac{f^{(n)}(x_0)}{n!} (x - x_0)^n$$
            </div>
            <div class="text-xs text-slate-300 bg-slate-950/60 p-3 rounded-lg border border-slate-800 space-y-1.5">
              <strong class="text-indigo-400">Dezvoltări Maclaurin esențiale ($x_0 = 0$):</strong>
              <div>$$e^x = \\sum_{n=0}^\\infty \\frac{x^n}{n!}, \\qquad \\sin x = \\sum_{n=0}^\\infty (-1)^n \\frac{x^{2n+1}}{(2n+1)!}, \\qquad \\cos x = \\sum_{n=0}^\\infty (-1)^n \\frac{x^{2n}}{(2n)!}$$</div>
              <div>$$\\frac{1}{1 - x} = \\sum_{n=0}^\\infty x^n \\quad (|x| < 1), \\qquad \\ln(1 + x) = \\sum_{n=1}^\\infty (-1)^{n-1} \\frac{x^n}{n} \\quad (x \\in (-1, 1])$$</div>
            </div>
          </div>
        `;
      }

      // Serii de puteri & parametru real x (ex: SN-52)
      return `
        <div class="p-4 sm:p-5 rounded-xl bg-slate-900 border border-indigo-500/40 text-slate-200 space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="font-bold text-indigo-300 text-sm sm:text-base">🌀 Rază și Interval de Convergență (Cauchy-Hadamard)</h4>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">Serii de Puteri / Parametru x</span>
          </div>
          <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Pentru o serie de puteri $\\sum c_n y^n$ (unde $y = g(x)$ este expresia cu parametrul $x$), raza de convergență $R \\in [0, +\\infty]$ se calculează cu:
          </p>
          <div class="p-3 rounded-lg bg-slate-950/90 border border-slate-800 text-center font-serif text-sm sm:text-base text-indigo-200">
            $$R = \\lim_{n \\to \\infty} \\left| \\frac{c_n}{c_{n+1}} \\right| \\qquad \\text{sau} \\qquad \\frac{1}{R} = \\lim_{n \\to \\infty} \\sqrt[n]{|c_n|}$$
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div class="p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30">
              <strong class="text-emerald-400 block mb-1">1. Interior ($|y| < R$):</strong>
              Seria este <strong>absolut convergentă</strong>.
            </div>
            <div class="p-2.5 rounded-lg bg-rose-950/40 border border-rose-500/30">
              <strong class="text-rose-400 block mb-1">2. Exterior ($|y| > R$):</strong>
              Seria este <strong>divergentă</strong>.
            </div>
            <div class="p-2.5 rounded-lg bg-amber-950/40 border border-amber-500/30">
              <strong class="text-amber-400 block mb-1">3. Capete ($y = \\pm R$):</strong>
              Se înlocuiesc separat și se studiază ca serii numerice.
            </div>
          </div>
          <div class="p-2.5 rounded-lg bg-indigo-950/30 border border-indigo-500/20 text-xs text-indigo-200">
            <strong>Substituția în $x$:</strong> După ce ai găsit intervalul pentru $y$, rezolvă inecuația $|g(x)| < R$ pentru a găsi mulțimea de convergență în variabila $x$.
          </div>
        </div>
      `;
    }

    // -------------------------------------------------------------------------
    // 3. CAPITOL: SIRURI SI SERII DE FUNCTII
    // -------------------------------------------------------------------------
    if (chId === "serii_functii") {
      return `
        <div class="p-4 sm:p-5 rounded-xl bg-slate-900 border border-indigo-500/40 text-slate-200 space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="font-bold text-indigo-300 text-sm sm:text-base">🎯 Convergență Uniformă & Criteriul M al lui Weierstrass</h4>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">Serii de Funcții</span>
          </div>
          <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Fie seria de funcții $\\sum_{n=1}^\\infty f_n(x)$ definită pe o mulțime $A \\subset \\mathbb{R}$.
          </p>
          <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800 text-xs sm:text-sm space-y-1.5">
            <strong class="text-indigo-400">Criteriul lui Weierstrass:</strong>
            <p>Dacă există un șir de constante pozitive $M_n > 0$ astfel încât:</p>
            <div class="text-center font-serif text-indigo-200">$$|f_n(x)| \\le M_n, \\quad \\forall x \\in A, \\; \\forall n \\ge 1$$</div>
            <p>și seria numerică $\\sum_{n=1}^\\infty M_n$ este <strong>convergentă</strong>, atunci seria de funcții $\\sum f_n(x)$ este <strong>absolut și uniform convergentă</strong> pe $A$.</p>
          </div>
          <div class="text-xs text-slate-300 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
            <strong>Consecință:</strong> Dacă termenii $f_n$ sunt funcții continue pe $A$ și seria converge uniform pe $A$, atunci suma seriei $S(x) = \\sum_{n=1}^\\infty f_n(x)$ este o <strong>funcție continuă</strong> pe $A$.
          </div>
        </div>
      `;
    }

    // -------------------------------------------------------------------------
    // 4. CAPITOL: CALCUL DIFERENTIAL IN R^N
    // -------------------------------------------------------------------------
    if (chId === "calcul_diferential") {
      if (cat.includes("directie") || cat.includes("direcție") || hint.includes("directie")) {
        return `
          <div class="p-4 sm:p-5 rounded-xl bg-slate-900 border border-indigo-500/40 text-slate-200 space-y-3">
            <div class="flex items-center justify-between">
              <h4 class="font-bold text-indigo-300 text-sm sm:text-base">🧭 Derivata după o Direcție & Gradientul</h4>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">Calcul Diferențial</span>
            </div>
            <p class="text-xs sm:text-sm text-slate-300">
              Derivata funcției diferențiabile $f$ în punctul $P_0(x_0, y_0)$ după direcția vectorului $\\vec{v}$ se calculează cu produsul scalar dintre gradient și versorul direcției $\\vec{u} = \\frac{\\vec{v}}{\\|\\vec{v}\\|}$:
            </p>
            <div class="p-3 rounded-lg bg-slate-950/90 border border-slate-800 text-center font-serif text-sm sm:text-base text-indigo-200">
              $$\\frac{\\partial f}{\\partial \\vec{v}}(P_0) = \\nabla f(P_0) \\cdot \\vec{u} = \\frac{\\partial f}{\\partial x}(P_0) \\cos \\alpha + \\frac{\\partial f}{\\partial y}(P_0) \\cos \\beta$$
            </div>
            <p class="text-xs text-slate-400">
              Gradientul $\\nabla f(P_0) = \\left( \\frac{\\partial f}{\\partial x}, \\frac{\\partial f}{\\partial y} \\right)$ indică direcția de <strong>creștere maximă</strong> a funcției.
            </p>
          </div>
        `;
      }

      return `
        <div class="p-4 sm:p-5 rounded-xl bg-slate-900 border border-indigo-500/40 text-slate-200 space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="font-bold text-indigo-300 text-sm sm:text-base">📐 Derivate Parțiale, Diferențiabilitate & Matricea Jacobiană</h4>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">Functii de mai multe variabile</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800">
              <strong class="text-indigo-400 block mb-1">Diferențiala Totală $df$:</strong>
              $$df = \\frac{\\partial f}{\\partial x} dx + \\frac{\\partial f}{\\partial y} dy + \\frac{\\partial f}{\\partial z} dz$$
            </div>
            <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800">
              <strong class="text-indigo-400 block mb-1">Teorema lui Schwarz:</strong>
              Dacă derivatele de ordinul 2 sunt continue, derivatele mixte sunt egale:
              $$\\frac{\\partial^2 f}{\\partial x \\partial y} = \\frac{\\partial^2 f}{\\partial y \\partial x}$$
            </div>
          </div>
        </div>
      `;
    }

    // -------------------------------------------------------------------------
    // 5. CAPITOL: PUNCTE DE EXTREM SI MULTIPLICATORI LAGRANGE
    // -------------------------------------------------------------------------
    if (chId === "extreme") {
      if (cat.includes("legatur") || cat.includes("legătur") || cat.includes("lagrange") || hint.includes("lagrange")) {
        return `
          <div class="p-4 sm:p-5 rounded-xl bg-slate-900 border border-indigo-500/40 text-slate-200 space-y-3">
            <div class="flex items-center justify-between">
              <h4 class="font-bold text-indigo-300 text-sm sm:text-base">🔗 Extreme cu Legături (Metoda Multiplicatorilor lui Lagrange)</h4>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">Optimizare Condiționată</span>
            </div>
            <p class="text-xs sm:text-sm text-slate-300">
              Pentru a găsi extremele funcției $f(x, y, z)$ supusă legăturii $g(x, y, z) = 0$:
            </p>
            <div class="p-3 rounded-lg bg-slate-950/90 border border-slate-800 text-center font-serif text-xs sm:text-sm text-indigo-200">
              $$\\mathcal{L}(x, y, z, \\lambda) = f(x, y, z) - \\lambda g(x, y, z)$$
            </div>
            <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800 text-xs space-y-1.5">
              <strong class="text-indigo-400">Etape de rezolvare:</strong>
              <p>1. Se rezolvă sistemul gradienților: $\\nabla \\mathcal{L} = 0 \\iff \\begin{cases} \\mathcal{L}_x' = 0, \\; \\mathcal{L}_y' = 0, \\; \\mathcal{L}_z' = 0 \\\\ g(x, y, z) = 0 \\end{cases}$ pentru a găsi punctele staționare $(P_0, \\lambda_0)$.</p>
              <p>2. Se determină natura punctului studiind semnul diferențialei a doua $d^2 \\mathcal{L}(P_0)$ condiționată de $dg = g_x' dx + g_y' dy + g_z' dz = 0$:</p>
              <div class="font-serif text-indigo-200 text-center">$$d^2\\mathcal{L} > 0 \\implies \\text{Minim Condiționat}, \\qquad d^2\\mathcal{L} < 0 \\implies \\text{Maxim Condiționat}$$</div>
            </div>
          </div>
        `;
      }

      // Extreme libere (Sylvester / Hessiana)
      return `
        <div class="p-4 sm:p-5 rounded-xl bg-slate-900 border border-indigo-500/40 text-slate-200 space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="font-bold text-indigo-300 text-sm sm:text-base">🏔️ Puncte de Extrem Libere & Criteriul lui Sylvester</h4>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">Optimizare Fără Restricții</span>
          </div>
          <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800 text-xs sm:text-sm space-y-1.5">
            <strong class="text-indigo-400">Pasul 1: Determinarea punctelor critice (staționare):</strong>
            <p>Se rezolvă sistemul derivatelor parțiale de ordinul I:</p>
            <div class="font-serif text-indigo-200 text-center">$$\\begin{cases} f_x'(x, y) = 0 \\\\ f_y'(x, y) = 0 \\end{cases} \\implies P_0(x_0, y_0)$$</div>
          </div>
          <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800 text-xs sm:text-sm space-y-2">
            <strong class="text-indigo-400">Pasul 2: Matricea Hessiană $H$ & Minorii Sylvester în $P_0$:</strong>
            <div class="font-serif text-indigo-200 text-center">
              $$H = \\begin{pmatrix} f_{xx}'' & f_{xy}'' \\\\ f_{yx}'' & f_{yy}'' \\end{pmatrix}, \\qquad \\Delta_1 = f_{xx}'', \\qquad \\Delta_2 = \\det(H) = f_{xx}'' f_{yy}'' - (f_{xy}'')^2$$
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs pt-1">
              <div class="p-2 rounded bg-emerald-950/40 border border-emerald-500/30">
                <strong class="text-emerald-400 block mb-0.5">$\\Delta_2 > 0$ și $\\Delta_1 > 0$:</strong>
                Punct de <strong>Minim Local</strong>
              </div>
              <div class="p-2 rounded bg-cyan-950/40 border border-cyan-500/30">
                <strong class="text-cyan-400 block mb-0.5">$\\Delta_2 > 0$ și $\\Delta_1 < 0$:</strong>
                Punct de <strong>Maxim Local</strong>
              </div>
              <div class="p-2 rounded bg-rose-950/40 border border-rose-500/30">
                <strong class="text-rose-400 block mb-0.5">$\\Delta_2 < 0$:</strong>
                <strong>Punct Șa</strong> (nu este extrem)
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // -------------------------------------------------------------------------
    // 6. CAPITOL: FUNCTII IMPLICITE
    // -------------------------------------------------------------------------
    if (chId === "functii_implicite") {
      return `
        <div class="p-4 sm:p-5 rounded-xl bg-slate-900 border border-indigo-500/40 text-slate-200 space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="font-bold text-indigo-300 text-sm sm:text-base">🔀 Teorema Funcțiilor Implicite & Derivatele Succesive</h4>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">F(x, y) = 0</span>
          </div>
          <p class="text-xs sm:text-sm text-slate-300">
            Fie ecuația $F(x, y) = 0$. Dacă $F(x_0, y_0) = 0$, $F \\in C^1$ și $F_y'(x_0, y_0) \\neq 0$, ecuația definește local o unică funcție $y = y(x)$ cu $y(x_0) = y_0$.
          </p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800 text-center font-serif text-indigo-200">
              <strong class="text-indigo-400 block mb-1 font-sans text-xs">Derivata de ordinul I:</strong>
              $$y'(x) = -\\frac{F_x'(x, y)}{F_y'(x, y)}$$
            </div>
            <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800 text-center font-serif text-indigo-200">
              <strong class="text-indigo-400 block mb-1 font-sans text-xs">Pentru $z = z(x, y)$ din $F(x, y, z) = 0$:</strong>
              $$\\frac{\\partial z}{\\partial x} = -\\frac{F_x'}{F_z'}, \\qquad \\frac{\\partial z}{\\partial y} = -\\frac{F_y'}{F_z'}$$
            </div>
          </div>
        </div>
      `;
    }

    // -------------------------------------------------------------------------
    // 7. CAPITOL: INTEGRALE IMPROPRII
    // -------------------------------------------------------------------------
    if (chId === "integrale_improprii") {
      return `
        <div class="p-4 sm:p-5 rounded-xl bg-slate-900 border border-indigo-500/40 text-slate-200 space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="font-bold text-indigo-300 text-sm sm:text-base">♾️ Integrale Improprii & Integrale Etalon</h4>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">Criterii de Comparație</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800 space-y-1.5">
              <strong class="text-indigo-400 block">1. Interval Nemărginit $[a, +\\infty)$:</strong>
              <div class="font-serif text-indigo-200 text-center">$$\\int_1^\\infty \\frac{1}{x^p} dx$$</div>
              <p class="text-xs text-slate-300">
                • <strong>Convergentă</strong> $\\iff p > 1$<br>
                • <strong>Divergentă</strong> $\\iff p \\le 1$
              </p>
            </div>
            <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800 space-y-1.5">
              <strong class="text-indigo-400 block">2. Funcție Nemărginită la $x = a$:</strong>
              <div class="font-serif text-indigo-200 text-center">$$\\int_a^b \\frac{1}{(x - a)^p} dx$$</div>
              <p class="text-xs text-slate-300">
                • <strong>Convergentă</strong> $\\iff p < 1$<br>
                • <strong>Divergentă</strong> $\\iff p \\ge 1$
              </p>
            </div>
          </div>
          <p class="text-xs text-slate-300 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
            <strong>Criteriul de comparație la limită:</strong> Dacă $L = \\lim_{x \\to \\infty} \\frac{f(x)}{g(x)} \\in (0, \\infty)$, integralele $\\int_a^\\infty f(x) dx$ și $\\int_a^\\infty g(x) dx$ au aceeași natură.
          </p>
        </div>
      `;
    }

    // -------------------------------------------------------------------------
    // 8. CAPITOL: INTEGRALE CU PARAMETRI & FUNCTII EULER
    // -------------------------------------------------------------------------
    if (chId === "integrale_parametri_euler") {
      if (cat.includes("gamma") || cat.includes("beta") || cat.includes("euler") || hint.includes("gamma") || hint.includes("beta")) {
        return `
          <div class="p-4 sm:p-5 rounded-xl bg-slate-900 border border-indigo-500/40 text-slate-200 space-y-3">
            <div class="flex items-center justify-between">
              <h4 class="font-bold text-indigo-300 text-sm sm:text-base">🧪 Funcțiile Speciale Euleriene: $\\Gamma(p)$ și $B(p, q)$</h4>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">Integrale Euler</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800 space-y-1">
                <strong class="text-indigo-400 block">Funcția Gamma $\\Gamma(p)$ ($p > 0$):</strong>
                <div class="font-serif text-indigo-200 text-center">$$\\Gamma(p) = \\int_0^\\infty x^{p-1} e^{-x} dx$$</div>
                <p class="text-xs text-slate-300">• $\\Gamma(p+1) = p \\Gamma(p)$<br>• $\\Gamma(n+1) = n! \\quad (\\forall n \\in \\mathbb{N})$<br>• $\\Gamma(1/2) = \\sqrt{\\pi}$</p>
              </div>
              <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800 space-y-1">
                <strong class="text-indigo-400 block">Funcția Beta $B(p, q)$ ($p, q > 0$):</strong>
                <div class="font-serif text-indigo-200 text-center">$$B(p, q) = \\int_0^1 x^{p-1} (1-x)^{q-1} dx$$</div>
                <div class="font-serif text-indigo-200 text-center">$$B(p, q) = \\frac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p+q)}$$</div>
              </div>
            </div>
          </div>
        `;
      }

      return `
        <div class="p-4 sm:p-5 rounded-xl bg-slate-900 border border-indigo-500/40 text-slate-200 space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="font-bold text-indigo-300 text-sm sm:text-base">⚡ Derivarea sub Semnul Integral (Regula lui Leibniz)</h4>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">Integrale cu Parametri</span>
          </div>
          <div class="p-3 rounded-lg bg-slate-950/90 border border-slate-800 text-center font-serif text-xs sm:text-sm text-indigo-200">
            $$\\frac{d}{d\\alpha} \\left( \\int_a^b f(x, \\alpha) dx \\right) = \\int_a^b \\frac{\\partial f}{\\partial \\alpha}(x, \\alpha) dx$$
          </div>
        </div>
      `;
    }

    // -------------------------------------------------------------------------
    // 9. CAPITOL: INTEGRALE CURBILINII
    // -------------------------------------------------------------------------
    if (chId === "integrale_curbilinii") {
      return `
        <div class="p-4 sm:p-5 rounded-xl bg-slate-900 border border-indigo-500/40 text-slate-200 space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="font-bold text-indigo-300 text-sm sm:text-base">➰ Formule pentru Integrale Curbilinii</h4>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">Speța I și II</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800 space-y-1">
              <strong class="text-indigo-400 block">Speța I (Element de arc $ds$):</strong>
              <div class="font-serif text-indigo-200 text-center">$$ds = \\sqrt{x'(t)^2 + y'(t)^2} dt$$</div>
              <div class="font-serif text-indigo-200 text-center">$$\\int_C f ds = \\int_a^b f(x(t), y(t)) ds$$</div>
            </div>
            <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800 space-y-1">
              <strong class="text-indigo-400 block">Speța a II-a (Lucru Mecanic):</strong>
              <div class="font-serif text-indigo-200 text-center">$$\\int_C P dx + Q dy = \\int_a^b (P x' + Q y') dt$$</div>
              <p class="text-[11px] text-slate-400">Independentă de drum $\\iff \\frac{\\partial Q}{\\partial x} = \\frac{\\partial P}{\\partial y}$.</p>
            </div>
          </div>
        </div>
      `;
    }

    // -------------------------------------------------------------------------
    // 10. CAPITOL: INTEGRALE TRIPLE SI DE SUPRAFATA
    // -------------------------------------------------------------------------
    if (chId === "integrale_triple_suprafata") {
      return `
        <div class="p-4 sm:p-5 rounded-xl bg-slate-900 border border-indigo-500/40 text-slate-200 space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="font-bold text-indigo-300 text-sm sm:text-base">🌐 Integrale Triple & Integrale de Suprafață</h4>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">Geometrie Integrală 3D</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800 space-y-1">
              <strong class="text-indigo-400 block">Coordonate Cilindrice:</strong>
              <p class="text-xs text-slate-300">$x = r\\cos\\theta, \\; y = r\\sin\\theta, \\; z = z$</p>
              <div class="font-serif text-indigo-200 text-center">$$dV = r \\, dr \\, d\\theta \\, dz$$</div>
            </div>
            <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800 space-y-1">
              <strong class="text-indigo-400 block">Element de arie de suprafață:</strong>
              <p class="text-xs text-slate-300">Pentru suprafața $z = z(x, y)$:</p>
              <div class="font-serif text-indigo-200 text-center">$$d\\sigma = \\sqrt{1 + (z_x')^2 + (z_y')^2} \\, dx \\, dy$$</div>
            </div>
          </div>
        </div>
      `;
    }

    // -------------------------------------------------------------------------
    // 11. CAPITOL: FORMULE INTEGRALE (GREEN, GAUSS, STOKES)
    // -------------------------------------------------------------------------
    if (chId === "formule_integrale") {
      if (cat.includes("green") || hint.includes("green")) {
        return `
          <div class="p-4 sm:p-5 rounded-xl bg-slate-900 border border-indigo-500/40 text-slate-200 space-y-3">
            <div class="flex items-center justify-between">
              <h4 class="font-bold text-indigo-300 text-sm sm:text-base">🟢 Formula lui Green în Plan</h4>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">Teorema Green</span>
            </div>
            <div class="p-3 rounded-lg bg-slate-950/90 border border-slate-800 text-center font-serif text-xs sm:text-sm text-indigo-200">
              $$\\oint_{\\partial D} P dx + Q dy = \\iint_D \\left( \\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} \\right) dx dy$$
            </div>
            <div class="p-2.5 rounded-lg bg-indigo-950/30 border border-indigo-500/20 text-xs text-indigo-200">
              <strong>Calculul ariei cu Green:</strong> $\\operatorname{Aria}(D) = \\frac{1}{2} \\oint_{\\partial D} (x dy - y dx) = \\oint_{\\partial D} x dy = -\\oint_{\\partial D} y dx$.
            </div>
          </div>
        `;
      }

      if (cat.includes("gauss") || cat.includes("ostrogradski") || hint.includes("gauss") || hint.includes("divergen")) {
        return `
          <div class="p-4 sm:p-5 rounded-xl bg-slate-900 border border-indigo-500/40 text-slate-200 space-y-3">
            <div class="flex items-center justify-between">
              <h4 class="font-bold text-indigo-300 text-sm sm:text-base">🔷 Formula Gauss-Ostrogradski (Teorema Divergenței)</h4>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">Flux 3D</span>
            </div>
            <div class="p-3 rounded-lg bg-slate-950/90 border border-slate-800 text-center font-serif text-xs sm:text-sm text-indigo-200">
              $$\\iint_{\\partial \\Omega} \\vec{F} \\cdot \\vec{n} \\, d\\sigma = \\iiint_\\Omega \\operatorname{div} \\vec{F} \\, dV = \\iiint_\\Omega \\left( \\frac{\\partial P}{\\partial x} + \\frac{\\partial Q}{\\partial y} + \\frac{\\partial R}{\\partial z} \\right) dV$$
            </div>
          </div>
        `;
      }

      return `
        <div class="p-4 sm:p-5 rounded-xl bg-slate-900 border border-indigo-500/40 text-slate-200 space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="font-bold text-indigo-300 text-sm sm:text-base">🔄 Formula lui Stokes (Teorema Rotorului)</h4>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">Circulație & Rotor</span>
          </div>
          <div class="p-3 rounded-lg bg-slate-950/90 border border-slate-800 text-center font-serif text-xs sm:text-sm text-indigo-200">
            $$\\oint_{\\partial S} \\vec{F} \\cdot d\\vec{r} = \\iint_S (\\operatorname{rot} \\vec{F}) \\cdot \\vec{n} \\, d\\sigma$$
          </div>
        </div>
      `;
    }

    // Fallback general curat
    const isEn = window.I18N && window.I18N.getCurrentLanguage() === "en";
    const catName = window.I18N ? window.I18N.translateCategory(ex.category) : ex.category;
    return `
      <div class="p-4 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 text-xs sm:text-sm space-y-2">
        <h4 class="font-bold text-white">${isEn ? `📌 Methodological Summary for ${catName}` : `📌 Sinteză Metodologică pentru ${ex.category}`}</h4>
        <p>
          ${isEn ? `Solving this problem involves applying the standard algorithm for <strong>${catName}</strong>.` : `Rezolvarea acestui exercițiu presupune aplicarea algoritmului standard pentru <strong>${ex.category}</strong>.`}
        </p>
      </div>
    `;
  }

  window.getExerciseTheoryHtml = getExerciseTheoryHtml;
})();
