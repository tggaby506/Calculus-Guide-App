// ==========================================================================
// CURS COMPLET & SISTEMATIZAT DE ANALIZĂ MATEMATICĂ & LABORATOR GRAFIC
// Fiecare criteriu explicat riguros: Enunț Teoretic, Semnale Specifice de Examen
// și Exemple Rezolvate Pas cu Pas.
// Include Laborator Vizual Interactiv Canvas și Modul de Testare Funcție Proprie.
// ==========================================================================

window.COURSE_MODULES = [
  // ------------------------------------------------------------------------
  // MODULUL 1: SERII NUMERICE
  // ------------------------------------------------------------------------
  {
    id: "serii_numerice",
    title: "1. Serii Numerice — De la Zero la Rezolvitor de Elită",
    badge: "Fundament al Analizei",
    badgeColor: "indigo",
    summary: "Învață să distingi o serie convergentă de una divergentă, stăpânește semnalele specifice de examen pentru fiecare criteriu și vizualizează în timp real sumele parțiale pe Canvas.",
    theory_html: `
      <div class="space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <!-- Notiuni introductive -->
        <div class="p-4 rounded-xl bg-indigo-50/80 dark:bg-slate-800/80 border border-indigo-200 dark:border-indigo-900/50">
          <h4 class="font-bold text-indigo-700 dark:text-indigo-400 text-base mb-1">Ce este, de fapt, o serie numerică?</h4>
          <p>
            O serie nu este o simplă sumă finită, ci o <strong>poveste infinită de adunări</strong>. Plecăm de la un șir de numere reale $(a_n)_{n \\ge 1}$ și construim la fiecare pas suma termenilor cumulați:
            $$S_1 = a_1, \\quad S_2 = a_1 + a_2, \\quad S_n = \\sum_{k=1}^n a_k = a_1 + a_2 + \\dots + a_n$$
            Spunem că seria $\\sum_{n=1}^\\infty a_n$ este <strong>convergentă</strong> dacă șirul sumelor parțiale are o limită finită: $\\lim_{n\\to\\infty} S_n = S \\in \\mathbb{R}$. Dacă limita este $\\pm\\infty$ sau nu există, seria este <strong>divergentă</strong>.
          </p>
        </div>

        <!-- Harta rapida de diagnostic -->
        <div class="p-4 rounded-xl bg-slate-900 text-slate-100 border border-indigo-500/30">
          <h5 class="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">⚡ Harta Decizională Rapidă pentru Examen</h5>
          <ol class="list-decimal pl-5 space-y-1.5 text-xs">
            <li><strong>Pasul 0 (Testul de 3 secunde):</strong> Calculează $\\lim_{n\\to\\infty} a_n$. Dacă limita nu este $0$, seria este <strong>DIVERGENTĂ</strong> și ai terminat exercițiul!</li>
            <li><strong>Dacă se cere suma exactă:</strong> Caută o <em>Serie Geometrică</em> $\\sum q^n$ sau o <em>Serie Telescopică</em> unde termenii se anulează în lanț ($a_n = b_n - b_{n+1}$).</li>
            <li><strong>Dacă ai factoriale ($n!$) sau exponențiale ($a^n$):</strong> Aplică direct <em>Criteriul Raportului (D'Alembert)</em>.</li>
            <li><strong>Dacă ai totul la puterea $n$ sau $n^2$:</strong> Aplică direct <em>Criteriul Rădăcinii (Cauchy)</em>.</li>
            <li><strong>Dacă ai polinoame și radicali:</strong> Folosește <em>Criteriul Comparației la Limită</em> cu seria Riemann $\\sum \\frac{1}{n^p}$.</li>
            <li><strong>Dacă D'Alembert dă $L=1$:</strong> Salvarea de examen este <em>Criteriul Raabe-Duhamel</em>.</li>
            <li><strong>Dacă ai semn alternat $(-1)^n$:</strong> Verifică dacă seria modulelor converge (absolut convergentă) sau aplică <em>Criteriul lui Leibniz</em> (semiconvergentă).</li>
            <li><strong>Dacă ai logaritmi la numitor $\\frac{1}{n \\ln^p n}$:</strong> Aplică <em>Criteriul Integral Cauchy-Maclaurin</em>.</li>
          </ol>
        </div>

        <!-- Criteriul 1: Conditia Necesara -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-amber-400 uppercase tracking-wider">1. Condiția Necesară de Convergență & Capcana Armonică</span>
            <span class="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-mono">Regulă de Bază</span>
          </div>
          <p class="text-xs">
            <strong>Criteriul direct de divergență:</strong> Dacă $\\lim_{n\\to\\infty} a_n \\neq 0$ (sau nu există), seria este garantat <strong>DIVERGENTĂ</strong>.<br>
            <strong>Condiția necesară (teoretică):</strong> Dacă seria $\\sum a_n$ este convergentă, atunci în mod necesar $\\lim_{n\\to\\infty} a_n = 0$.
          </p>
          <div class="p-2.5 rounded-lg bg-amber-950/30 border border-amber-900/50 text-xs text-amber-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Calculează mental $\\lim a_n$. Dacă observi un raport de polinoame de același grad (ex: $\\frac{2n^2+1}{3n^2-5} \\to \\frac{2}{3} \\neq 0$) sau funcții oscilante precum $(-1)^n \\frac{n}{n+1}$, oprește-te! Concluzionează direct divergența conform condiției necesare.
          </div>
          <p class="text-xs text-rose-300">
            <strong>Capcana clasică:</strong> Reciproca este FALSĂ! La seria armonică $\\sum \\frac{1}{n}$, termenul $\\frac{1}{n} \\to 0$, însă seria diverge la $+\\infty$. Faptul că $a_n \\to 0$ este o condiție necesară, dar <em>nu și suficientă</em>!
          </p>
        </div>

        <!-- Criteriul 2: Seria Geometrica -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-indigo-400 uppercase tracking-wider">2. Seria Geometrică & Calculul Sumelor</span>
            <span class="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded font-mono">Sumă Exactă</span>
          </div>
          <p class="text-xs">
            Seria $\\sum_{n=0}^\\infty q^n = 1 + q + q^2 + \\dots$ are rația $q$.
            $$|q| < 1 \\implies \\text{CONVERGENTĂ cu suma } S = \\frac{1}{1-q}; \\qquad |q| \\ge 1 \\implies \\text{DIVERGENTĂ}$$
            Dacă seria pornește de la un prim termen oarecare $a_1$, suma devine $S = \\frac{a_1}{1 - q}$.
          </p>
          <div class="p-2.5 rounded-lg bg-indigo-950/30 border border-indigo-900/50 text-xs text-indigo-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Când la numărători sau numitori ai constante la puterea $n$, cum ar fi $\\frac{2^n + 3^n}{5^n}$. Desparți fracția în două serii geometrice independente cu rațiile $q_1 = 2/5 < 1$ și $q_2 = 3/5 < 1$ și aduni sumele exacte.
          </div>
        </div>

        <!-- Criteriul 3: Serii Telescopice -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-sky-400 uppercase tracking-wider">3. Serii Telescopice (Metoda Diferențelor)</span>
            <span class="text-[10px] bg-sky-500/20 text-sky-300 px-2 py-0.5 rounded font-mono">Anulare în Lanț</span>
          </div>
          <p class="text-xs">
            Dacă termenul general se poate scrie ca diferență de doi termeni consecutivi $a_n = b_n - b_{n+1}$, atunci suma parțială se simplifică miraculos:
            $$S_n = (b_1 - b_2) + (b_2 - b_3) + \\dots + (b_n - b_{n+1}) = b_1 - b_{n+1} \\implies S = b_1 - \\lim_{n\\to\\infty} b_{n+1}$$
          </p>
          <div class="p-2.5 rounded-lg bg-sky-950/30 border border-sky-900/50 text-xs text-sky-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Apare când cerința este „Calculați suma seriei” și ai fracții cu numitor factorizabil $\\frac{1}{n(n+k)}$ (descompunere în fracții simple), logaritmi $\\ln(1 + 1/n) = \\ln(n+1) - \\ln n$, sau funcții trigonometrice inverse $\\operatorname{arctg}\\frac{1}{n^2+n+1} = \\operatorname{arctg}(n+1) - \\operatorname{arctg} n$.
          </div>
        </div>

        <!-- Criteriul 4: Seria Armonica Generalizata (Riemann) -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-emerald-400 uppercase tracking-wider">4. Seria Armonică Generalizată (Riemann)</span>
            <span class="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono">Etalon Universal</span>
          </div>
          <p class="text-xs">
            Seria $\\sum_{n=1}^\\infty \\frac{1}{n^p}$ este etalonul suprem de comparație în analiza matematică:
            $$p > 1 \\implies \\text{CONVERGENTĂ}; \\qquad p \\le 1 \\implies \\text{DIVERGENTĂ}$$
          </p>
          <div class="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-900/50 text-xs text-emerald-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Orice serie algebrică cu puteri raționale sau radicali se compară cu $\\frac{1}{n^p}$. La examen calculezi $p = \\text{grad numitor} - \\text{grad numărător}$. Dacă diferența este $> 1$, seria converge!
          </div>
        </div>

        <!-- Criteriul 5: Criteriul I de Comparatie -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-teal-400 uppercase tracking-wider">5. Criteriul I de Comparație (Inegalități Directe)</span>
            <span class="text-[10px] bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded font-mono">Majorare / Minorare</span>
          </div>
          <p class="text-xs">
            Fie $0 \\le a_n \\le c \\cdot b_n$ pentru orice $n \\ge n_0$:
            $$\\sum b_n \\text{ convergentă} \\implies \\sum a_n \\text{ convergentă}; \\qquad \\sum a_n \\text{ divergentă} \\implies \\sum b_n \\text{ divergentă}$$
          </p>
          <div class="p-2.5 rounded-lg bg-teal-950/30 border border-teal-900/50 text-xs text-teal-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Numărători ce conțin funcții mărginite care nu au limită la infinit: $\\sin(n \\alpha)$, $\\cos(n)$, $\\operatorname{arctg} n$. Folosești inegalitățile evidente $|\\sin(n)| \\le 1$ sau $\\operatorname{arctg} n < \\frac{\\pi}{2}$ pentru a majora termenul cu o serie Riemann.
          </div>
        </div>

        <!-- Criteriul 6: Criteriul II de Comparatie la Limita -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-cyan-400 uppercase tracking-wider">6. Criteriul II de Comparație la Limită (Echivalențe)</span>
            <span class="text-[10px] bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded font-mono">Asimptotic</span>
          </div>
          <p class="text-xs">
            Fie $a_n, b_n > 0$. Dacă $\\lim_{n\\to\\infty} \\frac{a_n}{b_n} = l \\in (0, \\infty)$, atunci ambele serii $\\sum a_n$ și $\\sum b_n$ au <strong>exact aceeași natură</strong>.
          </p>
          <div class="p-2.5 rounded-lg bg-cyan-950/30 border border-cyan-900/50 text-xs text-cyan-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Fracții raționale cu polinoame și radicali de forma $a_n = \\frac{P(n)}{Q(n)}$. Reții doar termenul de grad cel mai mare de la numărător și de la numitor. Dacă $a_n \\sim \\frac{c}{n^p}$, alegi $b_n = \\frac{1}{n^p}$ și deduci convergența direct din valoarea lui $p$.
          </div>
        </div>

        <!-- Criteriul 7: D'Alembert (Raport) -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-violet-400 uppercase tracking-wider">7. Criteriul Raportului (D'Alembert)</span>
            <span class="text-[10px] bg-violet-500/20 text-violet-300 px-2 py-0.5 rounded font-mono">Factoriale & Puteri</span>
          </div>
          <p class="text-xs">
            Fie $a_n > 0$ și calculăm raportul a doi termeni consecutivi: $L = \\lim_{n\\to\\infty} \\frac{a_{n+1}}{a_n}$.
            $$L < 1 \\implies \\text{CONVERGENTĂ}; \\quad L > 1 \\implies \\text{DIVERGENTĂ}; \\quad L = 1 \\implies \\text{INCONCLUDENT (dubiu)}$$
          </p>
          <div class="p-2.5 rounded-lg bg-violet-950/30 border border-violet-900/50 text-xs text-violet-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Prezența factorialelor ($n!$, $(2n)!$), a constantelor la puterea $n$ ($3^n$, $e^n$) sau a produselor de numere impare $1 \\cdot 3 \\cdot 5 \\dots (2n-1)$. Simplificarea factorialelor este imediată: $\\frac{(n+1)!}{n!} = n+1$.<br>
            ⚠️ <em>Nu folosi niciodată D'Alembert dacă ai doar polinoame în $n$, deoarece limita dă întotdeauna $L=1$!</em>
          </div>
        </div>

        <!-- Criteriul 8: Cauchy (Radacina) -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-fuchsia-400 uppercase tracking-wider">8. Criteriul Rădăcinii (Cauchy)</span>
            <span class="text-[10px] bg-fuchsia-500/20 text-fuchsia-300 px-2 py-0.5 rounded font-mono">Puteri de Ordin n</span>
          </div>
          <p class="text-xs">
            Fie $a_n \\ge 0$ și calculăm radicalul de ordin $n$: $L = \\lim_{n\\to\\infty} \\sqrt[n]{a_n}$.
            $$L < 1 \\implies \\text{CONVERGENTĂ}; \\quad L > 1 \\implies \\text{DIVERGENTĂ}; \\quad L = 1 \\implies \\text{INCONCLUDENT}$$
          </p>
          <div class="p-2.5 rounded-lg bg-fuchsia-950/30 border border-fuchsia-900/50 text-xs text-fuchsia-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Întreaga expresie este ridicată la puterea $n$ sau $n^2$: $\\left(\\frac{a n + b}{c n + d}\\right)^n$, $\\left(\\ln(n)\\right)^{-n}$, $\\left(\\cos\\frac{1}{n}\\right)^{n^3}$. Rădăcina $\\sqrt[n]{(f(n))^n} = f(n)$ elimină instantaneu exponentul cel mai greu!
          </div>
        </div>

        <!-- Criteriul 9: Raabe-Duhamel -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-amber-400 uppercase tracking-wider">9. Criteriul Raabe-Duhamel (Salvarea din $L=1$)</span>
            <span class="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-mono">Arbitru la $L=1$</span>
          </div>
          <p class="text-xs">
            Când D'Alembert a dat $L = 1$, calculăm limita fină:
            $$\\rho = \\lim_{n\\to\\infty} n \\left( \\frac{a_n}{a_{n+1}} - 1 \\right)$$
            $$\\rho > 1 \\implies \\text{CONVERGENTĂ}; \\quad \\rho < 1 \\implies \\text{DIVERGENTĂ}; \\quad \\rho = 1 \\implies \\text{INCONCLUDENT}$$
            <em>Atenție la inversarea raportului: este $\\frac{a_n}{a_{n+1}}$, nu $\\frac{a_{n+1}}{a_n}$!</em>
          </p>
          <div class="p-2.5 rounded-lg bg-amber-950/30 border border-amber-900/50 text-xs text-amber-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Ai aplicat D'Alembert pe o serie cu factoriale sau produse duble de tip Wallis $\\frac{(2n)!}{(2^n n!)^2}$, iar raportul a ieșit de forma $\\frac{2n+1}{2n+2} \\to 1$. Raabe-Duhamel este obligatoriu și aduce punctajul maxim!
          </div>
        </div>

        <!-- Criteriul 10: Criteriul Logaritmului -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-teal-400 uppercase tracking-wider">10. Criteriul Logaritmului (Criteriul Logaritmic)</span>
            <span class="text-[10px] bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded font-mono">Pentru Puteri & Logaritmi</span>
          </div>
          <p class="text-xs">
            Pentru o serie cu termeni strict pozitivi $\\sum a_n$, se calculează limita:
            $$L = \\lim_{n \\to \\infty} \\frac{\\ln(1 / a_n)}{\\ln n} = -\\lim_{n \\to \\infty} \\frac{\\ln a_n}{\\ln n}$$
            $$L > 1 \\implies \\text{CONVERGENTĂ}; \\quad L < 1 \\implies \\text{DIVERGENTĂ}; \\quad L = 1 \\implies \\text{INCONCLUDENT}$$
          </p>
          <div class="p-2.5 rounded-lg bg-teal-950/30 border border-teal-900/50 text-xs text-teal-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Când termenul general este de tipul $a_n = n^{-\\ln n}$ sau $(\\ln n)^{-\\ln n}$, raportul $\\frac{a_{n+1}}{a_n} \\to 1$ devine foarte anevoios. Cu criteriul logaritmic:
            $$\\frac{\\ln(1/a_n)}{\\ln n} = \\frac{\\ln(n^{\\ln n})}{\\ln n} = \\frac{\\ln^2 n}{\\ln n} = \\ln n \\xrightarrow{n\\to\\infty} \\infty > 1 \\implies \\text{Convergență demonstrată imediat!}$$
            De asemenea, când Raabe-Duhamel dă $\\rho = 1$, formula fină a criteriului logaritmic este: $L = \\lim_{n\\to\\infty} \\left[ n\\left(\\frac{a_n}{a_{n+1}}-1\\right) - 1 \\right] \\ln n$.
          </div>
        </div>

        <!-- Criteriul 11: Leibniz -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-rose-400 uppercase tracking-wider">11. Criteriul lui Leibniz pentru Serii Alternate</span>
            <span class="text-[10px] bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded font-mono">Semn Alternat</span>
          </div>
          <p class="text-xs">
            O serie alternată are forma $\\sum_{n=1}^\\infty (-1)^n a_n$ sau $\\sum (-1)^{n-1} a_n$, unde $a_n > 0$. Dacă:
            <br>1) Șirul $(a_n)$ este descrescător: $a_{n+1} \\le a_n$ pentru orice $n$;
            <br>2) $\\lim_{n\\to\\infty} a_n = 0$;
            <br>atunci seria este <strong>CONVERGENTĂ</strong>, iar restul seriei este mărginit de primul termen neglijat: $|R_n| \\le a_{n+1}$.
          </p>
          <div class="p-2.5 rounded-lg bg-rose-950/30 border border-rose-900/50 text-xs text-rose-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Prezența factorului $(-1)^n$ sau $\\cos(n\\pi)$. La examen se cere ÎNTOTDEAUNA să studiezi dacă seria este:
            <br>• <em>Absolut convergentă:</em> seria modulelor $\\sum |(-1)^n a_n| = \\sum a_n$ converge.
            <br>• <em>Semiconvergentă:</em> seria converge prin Leibniz, dar seria modulelor $\\sum a_n$ diverge (ex: $\\sum \\frac{(-1)^n}{n}$).
          </div>
        </div>

        <!-- Criteriul 12: Integral Cauchy-Maclaurin -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-purple-400 uppercase tracking-wider">12. Criteriul Integral & Seriile Bertrand</span>
            <span class="text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded font-mono">Logaritmi la Numitor</span>
          </div>
          <p class="text-xs">
            Fie $f:[1, \\infty) \\to [0, \\infty)$ continuă și descrescătoare astfel încât $f(n) = a_n$.
            Atunci seria $\\sum a_n$ și integrala improprie $\\int_1^\\infty f(x) dx$ au <strong>exact aceeași natură</strong>.
          </p>
          <div class="p-2.5 rounded-lg bg-purple-950/30 border border-purple-900/50 text-xs text-purple-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Serii de tip Bertrand: $\\sum_{n=2}^\\infty \\frac{1}{n \\ln^p n}$. D'Alembert și Cauchy dau $L=1$, iar Raabe-Duhamel devine complicat. Prin substituția $u = \\ln x$, integrala $\\int_2^\\infty \\frac{dx}{x \\ln^p x} = \\int_{\\ln 2}^\\infty \\frac{du}{u^p}$ se rezolvă într-un singur rând: converge $\\iff p > 1$!
          </div>
        </div>
      </div>
    `,
    examples: [
      {
        title: "Criteriul Seriei Geometrice: Calculul Sumei Exacte",
        statement_latex: "Să se calculeze suma seriei: $$\\sum_{n=1}^\\infty \\frac{2^n + 3^n}{6^n}$$",
        steps: [
          "Pasul 1: Recunoaștem structura de exponențiale la numărător și numitor. Spargem fracția în două serii geometrice independente: $$\\sum_{n=1}^\\infty \\left(\\frac{2}{6}\\right)^n + \\sum_{n=1}^\\infty \\left(\\frac{3}{6}\\right)^n = \\sum_{n=1}^\\infty \\left(\\frac{1}{3}\\right)^n + \\sum_{n=1}^\\infty \\left(\\frac{1}{2}\\right)^n$$",
          "Pasul 2: Verificăm rațiile. Pentru prima serie $q_1 = 1/3 < 1$, primul termen este $a_1 = 1/3$. Suma este: $$S_{(1)} = \\frac{1/3}{1 - 1/3} = \\frac{1/3}{2/3} = \\frac{1}{2}$$",
          "Pasul 3: Pentru a doua serie $q_2 = 1/2 < 1$, primul termen este $a_2 = 1/2$. Suma este: $$S_{(2)} = \\frac{1/2}{1 - 1/2} = \\frac{1/2}{1/2} = 1$$",
          "Pasul 4: Sumăm cele două rezultate obținute: $$S = S_{(1)} + S_{(2)} = \\frac{1}{2} + 1 = \\frac{3}{2}$$"
        ],
        conclusion: "Seria este convergentă și are suma exactă S = 3/2."
      },
      {
        title: "Criteriul Telescopic: Descompunere în Fracții Simple",
        statement_latex: "Să se studieze natura și să se calculeze suma seriei: $$\\sum_{n=1}^\\infty \\frac{1}{(2n-1)(2n+1)}$$",
        steps: [
          "Pasul 1: Descompunem fracția în fracții simple: $$\\frac{1}{(2n-1)(2n+1)} = \\frac{A}{2n-1} + \\frac{B}{2n+1} \\implies 1 = A(2n+1) + B(2n-1)$$",
          "Pentru $n = 1/2 \\implies 1 = 2A \\implies A = 1/2$. Pentru $n = -1/2 \\implies 1 = -2B \\implies B = -1/2$. Deci: $$a_n = \\frac{1}{2}\\left( \\frac{1}{2n-1} - \\frac{1}{2n+1} \\right)$$",
          "Pasul 2: Scriem suma parțială $S_n$ și observăm telescoparea termenilor: $$S_n = \\frac{1}{2}\\left[ \\left(1 - \\frac{1}{3}\\right) + \\left(\\frac{1}{3} - \\frac{1}{5}\\right) + \\dots + \\left(\\frac{1}{2n-1} - \\frac{1}{2n+1}\\right) \\right]$$",
          "Pasul 3: Toți termenii intermediari se reduc în lanț! Rămâne primul și ultimul: $$S_n = \\frac{1}{2}\\left( 1 - \\frac{1}{2n+1} \\right)$$",
          "Pasul 4: Trecem la limită când $n \\to \\infty$: $$S = \\lim_{n\\to\\infty} S_n = \\frac{1}{2}(1 - 0) = \\frac{1}{2}$$"
        ],
        conclusion: "Seria este convergentă și are suma exactă S = 1/2."
      },
      {
        title: "Criteriul II de Comparație la Limită: Polinoame & Radicali",
        statement_latex: "Să se determine natura seriei: $$\\sum_{n=1}^\\infty \\frac{3\\sqrt{n} + 2}{5n^2 - n + 4}$$",
        steps: [
          "Pasul 1: Identificăm comportamentul asimptotic la infinit. La numărător domină $3n^{1/2}$, iar la numitor domină $5n^2$.",
          "Pasul 2: Termenul general este asimptotic echivalent cu: $$a_n \\sim \\frac{3\\sqrt{n}}{5n^2} = \\frac{3}{5} \\cdot \\frac{1}{n^{2 - 1/2}} = \\frac{3}{5} \\cdot \\frac{1}{n^{3/2}}$$",
          "Pasul 3: Alegem ca serie de comparație seria Riemann $\\sum b_n = \\sum \\frac{1}{n^{3/2}}$ cu exponentul $p = 3/2 > 1$ (convergentă).",
          "Pasul 4: Calculăm limita raportului: $$\\lim_{n\\to\\infty} \\frac{a_n}{b_n} = \\lim_{n\\to\\infty} \\frac{3\\sqrt{n}+2}{5n^2-n+4} \\cdot n^{3/2} = \\lim_{n\\to\\infty} \\frac{3n^2 + 2n^{3/2}}{5n^2 - n + 4} = \\frac{3}{5} \\in (0, \\infty)$$",
          "Pasul 5: Deoarece limita este finită și nenulă, conform Criteriului II de Comparație, seria dată are aceeași natură cu $\\sum \\frac{1}{n^{3/2}}$."
        ],
        conclusion: "Deoarece p = 3/2 > 1, seria este CONVERGENTĂ."
      },
      {
        title: "Criteriul Raportului (D'Alembert): Prezența Factorialelor",
        statement_latex: "Să se studieze convergența seriei: $$\\sum_{n=1}^\\infty \\frac{(n!)^2}{(2n)!}$$",
        steps: [
          "Pasul 1: Observăm factoriale atât la numărător cât și la numitor. Acesta este semnalul clar pentru D'Alembert.",
          "Pasul 2: Scriem termenul $a_{n+1}$: $$a_{n+1} = \\frac{((n+1)!)^2}{(2(n+1))!} = \\frac{(n+1)^2 (n!)^2}{(2n+2)(2n+1)(2n)!}$$",
          "Pasul 3: Formăm raportul $\\frac{a_{n+1}}{a_n}$: $$\\frac{a_{n+1}}{a_n} = \\frac{(n+1)^2 (n!)^2}{(2n+2)(2n+1)(2n)!} \\cdot \\frac{(2n)!}{(n!)^2} = \\frac{(n+1)^2}{(2n+2)(2n+1)} = \\frac{n+1}{2(2n+1)}$$",
          "Pasul 4: Calculăm limita raportului: $$L = \\lim_{n\\to\\infty} \\frac{n+1}{4n+2} = \\frac{1}{4}$$",
          "Pasul 5: Comparăm cu 1: $L = 1/4 < 1$."
        ],
        conclusion: "Conform Criteriului D'Alembert, deoarece L = 1/4 < 1, seria este CONVERGENTĂ."
      },
      {
        title: "Criteriul Rădăcinii (Cauchy): Putere de Ordinul n",
        statement_latex: "Să se studieze convergența seriei: $$\\sum_{n=1}^\\infty \\left( \\frac{2n+3}{3n+1} \\right)^{2n}$$",
        steps: [
          "Pasul 1: Întreaga fracție este ridicată la puterea $2n$. Acesta este semnalul direct pentru Criteriul Rădăcinii Cauchy.",
          "Pasul 2: Aplicăm radicalul de ordin $n$: $$\\sqrt[n]{a_n} = \\sqrt[n]{\\left( \\frac{2n+3}{3n+1} \\right)^{2n}} = \\left( \\frac{2n+3}{3n+1} \\right)^2$$",
          "Pasul 3: Calculăm limita expresiei când $n \\to \\infty$: $$L = \\lim_{n\\to\\infty} \\left( \\frac{2n+3}{3n+1} \\right)^2 = \\left( \\lim_{n\\to\\infty} \\frac{2 + 3/n}{3 + 1/n} \\right)^2 = \\left(\\frac{2}{3}\\right)^2 = \\frac{4}{9}$$",
          "Pasul 4: Comparăm cu 1: $L = 4/9 < 1$."
        ],
        conclusion: "Conform Criteriului Cauchy, deoarece L = 4/9 < 1, seria este CONVERGENTĂ."
      },
      {
        title: "Cazul de Indecizie D'Alembert & Salvarea prin Raabe-Duhamel",
        statement_latex: "Să se studieze natura seriei: $$\\sum_{n=1}^\\infty \\frac{1 \\cdot 3 \\cdot 5 \\cdots (2n-1)}{2 \\cdot 4 \\cdot 6 \\cdots (2n)} \\cdot \\frac{1}{2n+1}$$",
        steps: [
          "Pasul 1: Încercăm D'Alembert: $$\\frac{a_{n+1}}{a_n} = \\frac{2n+1}{2n+2} \\cdot \\frac{2n+1}{2n+3} = \\frac{4n^2 + 4n + 1}{4n^2 + 10n + 6} \\xrightarrow{n\\to\\infty} 1$$",
          "Limita este $L = 1$, deci D'Alembert este neconcludent! Trecem imediat la Raabe-Duhamel.",
          "Pasul 2: Inversăm raportul și scădem 1: $$\\frac{a_n}{a_{n+1}} - 1 = \\frac{4n^2 + 10n + 6}{4n^2 + 4n + 1} - 1 = \\frac{6n + 5}{4n^2 + 4n + 1}$$",
          "Pasul 3: Înmulțim cu $n$ și trecem la limită: $$\\rho = \\lim_{n\\to\\infty} n \\cdot \\frac{6n + 5}{4n^2 + 4n + 1} = \\lim_{n\\to\\infty} \\frac{6n^2 + 5n}{4n^2 + 4n + 1} = \\frac{6}{4} = \\frac{3}{2}$$",
          "Pasul 4: Comparăm cu 1: $\\rho = 3/2 = 1.5 > 1$."
        ],
        conclusion: "Conform Criteriului Raabe-Duhamel, deoarece ρ = 3/2 > 1, seria este CONVERGENTĂ."
      },
      {
        title: "Criteriul lui Leibniz: Serie Alternată & Semiconvergență",
        statement_latex: "Să se studieze natura seriei: $$\\sum_{n=1}^\\infty \\frac{(-1)^n}{\\sqrt{n} + 1}$$",
        steps: [
          "Pasul 1: Observăm semnul alternat $(-1)^n$. Notăm $a_n = \\frac{1}{\\sqrt{n} + 1} > 0$.",
          "Pasul 2: Verificăm condițiile lui Leibniz: <br>a) Monotonia: $\\sqrt{n+1} > \\sqrt{n} \\implies \\sqrt{n+1}+1 > \\sqrt{n}+1 \\implies a_{n+1} < a_n$ (strict descrescător).<br>b) Limita la infinit: $\\lim_{n\\to\\infty} \\frac{1}{\\sqrt{n}+1} = 0$.",
          "Conform Criteriului lui Leibniz, seria este convergentă!",
          "Pasul 3: Studiem convergența absolută (seria modulelor): $$\\sum_{n=1}^\\infty |a_n| = \\sum_{n=1}^\\infty \\frac{1}{\\sqrt{n} + 1}$$",
          "Comparăm cu seria Riemann $\\sum \\frac{1}{n^{1/2}}$: $\\frac{1}{\\sqrt{n}+1} \\sim \\frac{1}{n^{1/2}}$. Exponentul $p = 1/2 \\le 1 \\implies$ seria modulelor DIVERGE!"
        ],
        conclusion: "Seria NU este absolut convergentă, ci este SEMICONVERGENTĂ (converge prin Leibniz, dar seria modulelor diverge)."
      },
      {
        title: "Criteriul Logaritmului: Seria n^(-ln n)",
        statement_latex: "Să se studieze natura seriei cu termeni pozitivi: $$\\sum_{n=2}^\\infty \\frac{1}{n^{\\ln n}}$$",
        steps: [
          "Pasul 1: Notăm termenul general $a_n = \\frac{1}{n^{\\ln n}} > 0$. Deoarece $n$ apare atât la bază cât și la exponent sub logaritm, criteriul raportului D'Alembert dă $L = 1$.",
          "Pasul 2: Aplicăm Criteriul Logaritmului (forma directă): $$L = \\lim_{n\\to\\infty} \\frac{\\ln(1/a_n)}{\\ln n}$$",
          "Pasul 3: Calculăm numărătorul: $$\\ln\\left(\\frac{1}{a_n}\\right) = \\ln\\left(n^{\\ln n}\\right) = \\ln n \\cdot \\ln n = \\ln^2 n$$",
          "Pasul 4: Calculăm limita raportului: $$L = \\lim_{n\\to\\infty} \\frac{\\ln^2 n}{\\ln n} = \\lim_{n\\to\\infty} \\ln n = +\\infty$$",
          "Pasul 5: Comparăm cu 1: $L = +\\infty > 1$."
        ],
        conclusion: "Deoarece L = +∞ > 1, conform Criteriului Logaritmului seria este CONVERGENTĂ."
      },
      {
        title: "Criteriul Integral Cauchy-Maclaurin: Seria Bertrand",
        statement_latex: "Să se studieze convergența seriei: $$\\sum_{n=2}^\\infty \\frac{1}{n \\ln^2 n}$$",
        steps: [
          "Pasul 1: Termenul general conține $n \\ln^2 n$ la numitor. Asociem funcția continuă și descrescătoare $f(x) = \\frac{1}{x \\ln^2 x}$ pe $[2, \\infty)$.",
          "Pasul 2: Scriem integrala improprie asociată: $$I = \\int_2^\\infty \\frac{1}{x \\ln^2 x} dx = \\lim_{M \\to \\infty} \\int_2^M \\frac{1}{x \\ln^2 x} dx$$",
          "Pasul 3: Facem schimbarea de variabilă $u = \\ln x \\implies du = \\frac{1}{x} dx$. Când $x = 2 \\implies u = \\ln 2$; când $x \\to \\infty \\implies u \\to \\infty$:",
          "$$I = \\int_{\\ln 2}^\\infty \\frac{du}{u^2} = \\left[ -\\frac{1}{u} \\right]_{\\ln 2}^\\infty = 0 - \\left( -\\frac{1}{\\ln 2} \\right) = \\frac{1}{\\ln 2} < \\infty$$",
          "Pasul 4: Integrala improprie converge la o valoare finită."
        ],
        conclusion: "Conform Criteriului Integral, seria este CONVERGENTĂ."
      }
    ],
    graphic: {
      type: "series_convergence",
      title: "Laborator Vizual: Convergența Sumei Parțiale Sₙ",
      description: "Selectează o serie clasică pentru a observa comportamentul sumelor parțiale. Seriile convergente tind spre asimptotă, în timp ce seriile divergente explodează spre infinit.",
      options: [
        { id: "geom", label: "Seria Geometrică: (1/2)ⁿ → S = 1" },
        { id: "harm", label: "Seria Armonică: 1/n → Divergentă (~ ln n)" },
        { id: "riemann2", label: "Seria Riemann: 1/n² → S = π²/6 ≈ 1.645" },
        { id: "riemann_half", label: "Seria Riemann: 1/√n → Divergentă" },
        { id: "leibniz", label: "Seria Alternată: (-1)ⁿ⁺¹/n → S = ln(2) ≈ 0.693" },
        { id: "telescopic", label: "Seria Telescopică: 1/(n(n+1)) → S = 1" },
        { id: "factorial", label: "Seria Exponențială: 1/n! → S = e - 1 ≈ 1.718" }
      ]
    }
  },

  // ------------------------------------------------------------------------
  // MODULUL 2: ȘIRURI ȘI SERII DE FUNCȚII
  // ------------------------------------------------------------------------
  {
    id: "siruri_functii",
    title: "2. Șiruri și Serii de Funcții — Convergența Simplă vs. Uniformă",
    badge: "Analiză Funcțională",
    badgeColor: "blue",
    summary: "Înțelege distincția critică între convergența punctuală și uniformă, cum se calculează norma suprem cu derivate, criteriul de negație și criteriul M al lui Weierstrass.",
    theory_html: `
      <div class="space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <!-- Notiuni fundamentele -->
        <div class="p-4 rounded-xl bg-blue-50/80 dark:bg-slate-800/80 border border-blue-200 dark:border-blue-900/50">
          <h4 class="font-bold text-blue-700 dark:text-blue-400 text-base mb-1">Diferența Esențială: Punctual vs. Uniform</h4>
          <p>
            La <strong>convergența simplă (punctuală)</strong> $f_n \\to f$, fixăm un punct $x_0$ și calculăm limita obișnuită de șir numeric $\\lim_{n\\to\\infty} f_n(x_0) = f(x_0)$. Viteza cu care punctele se apropie de graficul limită poate diferi masiv de la un punct la altul.
          </p>
          <p class="mt-2">
            La <strong>convergența uniformă</strong> $f_n \\rightrightarrows f$, întregul grafic al funcției $y = f_n(x)$ intră simultan într-un „tub” de rază $\\varepsilon$ în jurul funcției limită $y = f(x)$ pe întreg domeniul $A$:
            $$\\mu_n = \\sup_{x \\in A} |f_n(x) - f(x)| \\xrightarrow{n \\to \\infty} 0$$
          </p>
        </div>

        <!-- Criteriul 1: Metoda Normei Suprem cu Derivata -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-indigo-400 uppercase tracking-wider">1. Algoritmul Normei Suprem (Studiul cu Derivata)</span>
            <span class="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded font-mono">Metoda Standard</span>
          </div>
          <p class="text-xs">
            1. Calculezi limita punctuală $f(x) = \\lim_{n\\to\\infty} f_n(x)$ pe domeniul $A$.<br>
            2. Construiești funcția diferență: $g_n(x) = f_n(x) - f(x)$.<br>
            3. Derivăm $g'_n(x) = 0$ pentru a afla punctul de extrem $x_n \\in A$.<br>
            4. Evaluezi valoarea maximă $\\mu_n = |g_n(x_n)|$ și calculezi limita $\\lim_{n\\to\\infty} \\mu_n$. Dacă limita e $0 \\implies f_n \\rightrightarrows f$. Dacă e $\\neq 0 \\implies f_n \\not\\rightrightarrows f$.
          </p>
          <div class="p-2.5 rounded-lg bg-indigo-950/30 border border-indigo-900/50 text-xs text-indigo-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Apare când funcția conține termeni de tipul $\\frac{n^p x}{1 + n^q x^2}$ sau $x e^{-n x}$. Derivata se calculează ușor și oferă punctul de maxim $x_n = 1/n$.
          </div>
        </div>

        <!-- Criteriul 2: Negatia Convergentei Uniforme -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-rose-400 uppercase tracking-wider">2. Criteriul de Negație a Convergenței Uniforme</span>
            <span class="text-[10px] bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded font-mono">Contraexemplu Șir x_n</span>
          </div>
          <p class="text-xs">
            Dacă poți găsi un șir de puncte $(x_n)_{n\\ge 1} \\subset A$ astfel încât:
            $$\\lim_{n\\to\\infty} |f_n(x_n) - f(x_n)| = c > 0 \\quad (\\text{sau } \\ge \\varepsilon_0)$$
            atunci convergența <strong>NU este uniformă pe $A$</strong>!
          </p>
          <div class="p-2.5 rounded-lg bg-rose-950/30 border border-rose-900/50 text-xs text-rose-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Când derivata e prea urâtă sau când bănuiești că în apropierea originii există un „vârf” (cocoașă) care nu scade. Alegi puncte de test precum $x_n = \\frac{1}{n}$, $x_n = \\frac{1}{\\sqrt{n}}$ sau $x_n = 1 - \\frac{1}{n}$.
          </div>
        </div>

        <!-- Criteriul 3: Teoremele de Transfer -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-amber-400 uppercase tracking-wider">3. Teoremele de Transfer (Continuitate, Integrare, Derivare)</span>
            <span class="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-mono">Proprietăți Conservate</span>
          </div>
          <p class="text-xs">
            <strong>Continuitate:</strong> Dacă toate $f_n$ sunt continue pe $A$ și $f_n \\rightrightarrows f$, atunci funcția limită $f$ este obligatoriu <strong>continuă</strong> pe $A$. <em>Contrareciproca:</em> Dacă limita punctuală $f(x)$ are o discontinuitate, convergența NU poate fi uniformă!<br>
            <strong>Integrare:</strong> $\\lim_{n\\to\\infty} \\int_a^b f_n(x) dx = \\int_a^b f(x) dx$ dacă convergența este uniformă.<br>
            <strong>Derivare:</strong> Dacă $f_n(x_0)$ converge și derivatele $f'_n \\rightrightarrows g$ uniform, atunci $(\\lim f_n)' = \\lim f'_n$.
          </p>
          <div class="p-2.5 rounded-lg bg-amber-950/30 border border-amber-900/50 text-xs text-amber-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Când la $f_n(x) = x^n$ pe $[0, 1]$ găsești limita $f(x) = 0$ pe $[0, 1)$ și $f(1) = 1$. Deoarece $f$ este discontinuă în $1$, convergența pe $[0, 1]$ nu este uniformă într-un singur rând de justificare!
          </div>
        </div>

        <!-- Criteriul 4: Weierstrass (M-Test) -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-emerald-400 uppercase tracking-wider">4. Criteriul lui Weierstrass (M-Testul) pentru Serii de Funcții</span>
            <span class="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono">Regele Examenelor</span>
          </div>
          <p class="text-xs">
            Fie seria de funcții $\\sum_{n=1}^\\infty u_n(x)$ pe mulțimea $A$. Dacă găsești o serie numerică cu termeni pozitivi $\\sum_{n=1}^\\infty M_n < \\infty$ convergentă astfel încât:
            $$|u_n(x)| \\le M_n, \\quad \\forall x \\in A, \\; \\forall n \\ge 1$$
            atunci seria $\\sum u_n(x)$ converge <strong>absolut și uniform</strong> pe mulțimea $A$.
          </p>
          <div class="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-900/50 text-xs text-emerald-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Serii trigonometrice de forma $\\sum \\frac{\\sin(n x)}{n^2}$ sau $\\sum \\frac{\\cos(n^2 x)}{n^3 + x^2}$. Majorezi $|\sin| \\le 1$ sau minorizezi numitorul $n^3 + x^2 \\ge n^3$, obținând marginea $M_n = \\frac{1}{n^p}$ cu $p > 1$.
          </div>
        </div>
      </div>
    `,
    examples: [
      {
        title: "Metoda Normei Suprem: $f_n(x) = \\frac{2nx}{1 + n^2 x^2}$ pe $[0, 1]$",
        statement_latex: "Să se studieze convergența simplă și uniformă a șirului: $$f_n(x) = \\frac{2nx}{1 + n^2 x^2}, \\quad x \\in [0, 1]$$",
        steps: [
          "Pasul 1: Convergența simplă. Fixăm $x \\in [0, 1]$: <br>- Dacă $x = 0 \\implies f_n(0) = 0 \\to 0$.<br>- Dacă $x \\in (0, 1] \\implies f_n(x) = \\frac{2nx}{n^2 x^2 (1 + 1/(n^2 x^2))} = \\frac{2}{n x} \\xrightarrow{n\\to\\infty} 0$.<br>Deci limita punctuală este $f(x) = 0$ pe întreg intervalul $[0, 1]$.",
          "Pasul 2: Calculul normei suprem $\\mu_n = \\sup_{x \\in [0, 1]} |f_n(x) - f(x)| = \\sup_{x \\in [0, 1]} \\frac{2nx}{1 + n^2 x^2}$.",
          "Pasul 3: Aflăm punctele de extrem prin derivare: $$g'_n(x) = \\frac{2n(1+n^2 x^2) - 2nx(2n^2 x)}{(1+n^2 x^2)^2} = \\frac{2n(1 - n^2 x^2)}{(1+n^2 x^2)^2}$$",
          "Egalăm cu $0 \\implies 1 - n^2 x^2 = 0 \\implies x_n = \\frac{1}{n} \\in [0, 1]$ este punctul de maxim!",
          "Pasul 4: Calculăm valoarea maximă a funcției: $$\\mu_n = g_n\\left(\\frac{1}{n}\\right) = \\frac{2n(1/n)}{1 + n^2(1/n^2)} = \\frac{2}{1+1} = 1$$",
          "Pasul 5: Calculăm limita normei: $\\lim_{n\\to\\infty} \\mu_n = \\lim 1 = 1 \\neq 0$."
        ],
        conclusion: "Șirul converge simplu la 0 pe [0, 1], dar NU converge uniform pe [0, 1] deoarece 'cocoașa' de înălțime 1 călătorește spre origine fără să scadă!"
      },
      {
        title: "Criteriul de Negație și Discontinuitatea Limitei: $f_n(x) = x^n$",
        statement_latex: "Să se studieze convergența uniformă a șirului $f_n(x) = x^n$ pe $[0, 1]$.",
        steps: [
          "Pasul 1: Calculăm limita punctuală $f(x) = \\lim_{n\\to\\infty} x^n$: <br>- Dacă $x \\in [0, 1) \\implies x^n \\to 0$.<br>- Dacă $x = 1 \\implies 1^n = 1 \\to 1$.",
          "Deci $f(x) = \\begin{cases} 0, & x \\in [0, 1) \\\\ 1, & x = 1 \\end{cases}$.",
          "Pasul 2: Verificăm continuitatea. Fiecare $f_n(x) = x^n$ este o funcție continuă pe $[0, 1]$. Însă funcția limită $f(x)$ are un salt în $x=1$, deci este DISCONTINUĂ!",
          "Pasul 3: Conform Teoremei de Transfer a Continuității, dacă o succesiune de funcții continue converge uniform, limita sa trebuie să fie continuă. Deoarece $f(x)$ este discontinuă, convergența NU poate fi uniformă pe $[0, 1]$!",
          "Pasul 4: Verificare alternativă prin șirul $x_n = 1 - 1/n$: $$f_n(x_n) = \\left(1 - \\frac{1}{n}\\right)^n \\to \\frac{1}{e} \\neq f(1) = 1 \\implies |f_n(x_n) - f(x_n)| \\to 1/e > 0$$"
        ],
        conclusion: "Șirul NU converge uniform pe [0, 1]. În schimb, pe orice interval închis [0, a] cu a < 1, convergența este uniformă!"
      },
      {
        title: "Criteriul lui Weierstrass: Serii de Funcții Trigonometrice",
        statement_latex: "Să se arate că seria converge uniform pe $\\mathbb{R}$: $$\\sum_{n=1}^\\infty \\frac{\\cos(nx)}{n^2 + x^4}$$",
        steps: [
          "Pasul 1: Identificăm termenul general: $u_n(x) = \\frac{\\cos(nx)}{n^2 + x^4}$.",
          "Pasul 2: Căutăm o margine superioară independentă de $x \\in \\mathbb{R}$.",
          "Știm că $|\\cos(nx)| \\le 1$ pentru orice $x \\in \\mathbb{R}$. De asemenea, $x^4 \\ge 0 \\implies n^2 + x^4 \\ge n^2$, prin urmare: $$|u_n(x)| = \\frac{|\\cos(nx)|}{n^2 + x^4} \\le \\frac{1}{n^2} = M_n, \\quad \\forall x \\in \\mathbb{R}$$",
          "Pasul 3: Analizăm seria numerică a marginilor: $\\sum_{n=1}^\\infty M_n = \\sum_{n=1}^\\infty \\frac{1}{n^2}$.",
          "Aceasta este o serie Riemann cu $p = 2 > 1$, deci este CONVERGENTĂ."
        ],
        conclusion: "Conform Criteriului lui Weierstrass (M-Test), seria de funcții converge absolut și uniform pe întreg ℝ."
      },
      {
        title: "Teorema de Transfer a Integrabilității: Inversarea Limitei cu Integrala",
        statement_latex: "Să se calculeze: $$\\lim_{n\\to\\infty} \\int_0^1 \\frac{x^n}{1 + x} dx$$",
        steps: [
          "Pasul 1: Notăm $f_n(x) = \\frac{x^n}{1+x}$ pe intervalul $[0, 1]$.",
          "Pasul 2: Majorezi funcția pentru a evalua integrala: pentru $x \\in [0, 1]$, avem $1 + x \\ge 1 \\implies 0 \\le \\frac{x^n}{1+x} \\le x^n$.",
          "Pasul 3: Integrăm inegalitatea pe $[0, 1]$: $$0 \\le \\int_0^1 \\frac{x^n}{1+x} dx \\le \\int_0^1 x^n dx = \\left[ \\frac{x^{n+1}}{n+1} \\right]_0^1 = \\frac{1}{n+1}$$",
          "Pasul 4: Aplicăm Criteriul Cleștelui când $n \\to \\infty$: $$\\lim_{n\\to\\infty} 0 \\le \\lim_{n\\to\\infty} \\int_0^1 \\frac{x^n}{1+x} dx \\le \\lim_{n\\to\\infty} \\frac{1}{n+1} = 0$$"
        ],
        conclusion: "Limita integralei este exact 0."
      }
    ],
    graphic: {
      type: "function_sequence",
      title: "Laborator Vizual: Șirul fₙ(x) pe [0, 1]",
      description: "Observă cum variază profilul graficului când modifici parametrul n. Schimbă tipul funcției pentru a compara șirurile care converg uniform cu cele care dezvoltă discontinuități.",
      slider: { min: 1, max: 35, step: 1, default: 2, label: "Valoare n" }
    }
  },

  // ------------------------------------------------------------------------
  // MODULUL 3: SERII DE PUTERI ȘI FORMULA LUI TAYLOR
  // ------------------------------------------------------------------------
  {
    id: "serii_puteri_taylor",
    title: "3. Serii de Puteri și Taylor — Cum Aproximăm Funcțiile Complexe",
    badge: "Calcul Numeric & Aproximări",
    badgeColor: "emerald",
    summary: "Algoritmul pas cu pas pentru raza și intervalul de convergență, studiul pe frontiere, dezvoltările Maclaurin fundamentale și sumarea seriilor prin derivare/integrare.",
    theory_html: `
      <div class="space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <!-- Raza de convergenta -->
        <div class="p-4 rounded-xl bg-emerald-50/80 dark:bg-slate-800/80 border border-emerald-200 dark:border-emerald-900/50">
          <h4 class="font-bold text-emerald-700 dark:text-emerald-400 text-base mb-1">Raza de Convergență $R$ și Teorema lui Abel</h4>
          <p>
            O serie de puteri are forma $\\sum_{n=0}^\\infty a_n (x - x_0)^n$. Ea converge pe un interval perfect simetric $(x_0 - R, x_0 + R)$ centrat în $x_0$.
            Raza $R$ se calculează cu una din cele două formule fundamentale:
            $$R = \\lim_{n \\to \\infty} \\left|\\frac{a_n}{a_{n+1}}\\right| \\qquad \\text{sau} \\qquad R = \\frac{1}{\\limsup_{n\\to\\infty} \\sqrt[n]{|a_n|}}$$
          </p>
          <div class="mt-2 text-xs text-slate-600 dark:text-slate-400">
            • Dacă $|x - x_0| < R \\implies$ seria converge <strong>absolut și uniform</strong> pe orice interval interior.<br>
            • Dacă $|x - x_0| > R \\implies$ seria este <strong>divergentă</strong>.<br>
            • Dacă $|x - x_0| = R \\implies$ <strong>studiu obligatoriu separat</strong> prin înlocuirea lui $x$!
          </div>
        </div>

        <!-- Criteriul Frontierei -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-amber-400 uppercase tracking-wider">Studiul Obligatoriu pe Frontiere ($x = x_0 \\pm R$)</span>
            <span class="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-mono">Punctaj Maxim</span>
          </div>
          <p class="text-xs">
            În capetele $x = x_0 - R$ și $x = x_0 + R$, seria de puteri devine o <strong>serie numerică obișnuită</strong>.
            Înlocuiești manual valoarea lui $x$ și aplici criteriile de la Capitolul 1 (de obicei Leibniz pentru capătul alternat și Riemann / Raabe-Duhamel pentru capătul pozitiv).
          </p>
          <div class="p-2.5 rounded-lg bg-amber-950/30 border border-amber-900/50 text-xs text-amber-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Răspunsul final nu este niciodată doar raza $R$, ci <em>Domeniul de Convergență</em>: stabilești dacă intervalul este deschis $(x_0-R, x_0+R)$, semiînchis $[x_0-R, x_0+R)$ sau complet închis $[x_0-R, x_0+R]$.
          </div>
        </div>

        <!-- Formula lui Taylor & Polinomul Taylor -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-100 border border-slate-800 space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-teal-400 uppercase tracking-wider">Formula lui Taylor &amp; Polinomul Taylor $T_n(x)$</span>
            <span class="text-[10px] bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded font-mono">Teorie Esențială</span>
          </div>
          <p class="text-xs text-slate-300">
            Dacă o funcție $f$ admite derivate până la ordinul $n+1$ pe o vecinătate a punctului $x_0$, atunci $f(x)$ se poate aproxima printr-un polinom de grad $n$, numit <strong>Polinomul lui Taylor</strong>:
          </p>
          <div class="p-3 bg-slate-950 rounded-lg border border-slate-800 text-center text-xs font-mono">
            $$T_n(x) = f(x_0) + \\frac{f'(x_0)}{1!}(x-x_0) + \\frac{f''(x_0)}{2!}(x-x_0)^2 + \\dots + \\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n = \\sum_{k=0}^n \\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k$$
          </div>
          <p class="text-xs text-slate-300">
            <strong>Formula lui Taylor cu rest:</strong> $f(x) = T_n(x) + R_n(x)$, unde $R_n(x)$ reprezintă eroarea de aproximare. Formele uzuale ale restului sunt:
          </p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
            <div class="p-2.5 bg-slate-950/80 rounded border border-slate-800 space-y-1">
              <span class="font-bold text-emerald-400 text-[11px] block">1. Restul Lagrange (Aproximare numerică &amp; eroare):</span>
              $$R_n(x) = \\frac{f^{(n+1)}(\\xi)}{(n+1)!} (x - x_0)^{n+1}, \\quad \\xi \\text{ între } x_0 \\text{ și } x$$
              <p class="text-[11px] text-slate-400">Eroarea maximă: $|f(x) - T_n(x)| \\le \\frac{M_{n+1}}{(n+1)!} |x-x_0|^{n+1}$, unde $M_{n+1} = \\sup |f^{(n+1)}|$.</p>
            </div>
            <div class="p-2.5 bg-slate-950/80 rounded border border-slate-800 space-y-1">
              <span class="font-bold text-cyan-400 text-[11px] block">2. Restul Peano (Calculul limitelor de funcții):</span>
              $$R_n(x) = o\\left((x - x_0)^n\\right) \\quad \\text{când } x \\to x_0$$
              <p class="text-[11px] text-slate-400">Permite rescrierea $f(x) = T_n(x) + o\\left((x-x_0)^n\\right)$ pentru rezolvarea rapidă a nedeterminărilor $\\frac{0}{0}$.</p>
            </div>
          </div>
          <div class="p-2.5 rounded-lg bg-teal-950/30 border border-teal-900/50 text-xs text-teal-200">
            <strong>Cazul Maclaurin:</strong> Când centrul de dezvoltare este originea ($x_0 = 0$), formula lui Taylor poartă denumirea de <strong>Formula lui Maclaurin</strong>: $f(x) = \\sum_{k=0}^n \\frac{f^{(k)}(0)}{k!} x^k + R_n(x)$. Când $n \\to \\infty$ și $R_n(x) \\to 0$, obținem <strong>Seria Taylor</strong>: $f(x) = \\sum_{n=0}^\\infty \\frac{f^{(n)}(x_0)}{n!} (x - x_0)^n$.
          </div>
        </div>

        <!-- Dezvoltari Maclaurin Fundamentale -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-100 border border-slate-800 space-y-2">
          <span class="text-xs font-bold text-cyan-400 uppercase tracking-wider block">Dezvoltările Maclaurin de Știut pe de Rost</span>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-mono">
            <div class="p-2 bg-slate-950 rounded border border-slate-800">
              $$e^x = \\sum_{n=0}^\\infty \\frac{x^n}{n!} = 1 + x + \\frac{x^2}{2!} + \\dots \\quad (R=\\infty)$$
            </div>
            <div class="p-2 bg-slate-950 rounded border border-slate-800">
              $$\\frac{1}{1-x} = \\sum_{n=0}^\\infty x^n = 1 + x + x^2 + \\dots \\quad (R=1)$$
            </div>
            <div class="p-2 bg-slate-950 rounded border border-slate-800">
              $$\\sin x = \\sum_{n=0}^\\infty (-1)^n \\frac{x^{2n+1}}{(2n+1)!} \\quad (R=\\infty)$$
            </div>
            <div class="p-2 bg-slate-950 rounded border border-slate-800">
              $$\\cos x = \\sum_{n=0}^\\infty (-1)^n \\frac{x^{2n}}{(2n)!} \\quad (R=\\infty)$$
            </div>
            <div class="p-2 bg-slate-950 rounded border border-slate-800">
              $$\\ln(1+x) = \\sum_{n=1}^\\infty (-1)^{n-1} \\frac{x^n}{n} \\quad (x \\in (-1, 1])$$
            </div>
            <div class="p-2 bg-slate-950 rounded border border-slate-800">
              $$(1+x)^\\alpha = 1 + \\alpha x + \\frac{\\alpha(\\alpha-1)}{2!} x^2 + \\dots$$
            </div>
          </div>
        </div>

        <!-- Derivare și Integrare Termen cu Termen -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-violet-400 uppercase tracking-wider">Sumarea Seriilor Numerice prin Derivare & Integrare</span>
            <span class="text-[10px] bg-violet-500/20 text-violet-300 px-2 py-0.5 rounded font-mono">Truc de Calcul</span>
          </div>
          <p class="text-xs">
            În interiorul intervalului $(-R, R)$, o serie de puteri se poate deriva și integra termen cu termen fără a-și schimba raza de convergență:
            $$\\left(\\sum_{n=0}^\\infty a_n x^n\\right)' = \\sum_{n=1}^\\infty n a_n x^{n-1}; \\qquad \\int \\left(\\sum_{n=0}^\\infty a_n x^n\\right) dx = \\sum_{n=0}^\\infty \\frac{a_n}{n+1} x^{n+1}$$
          </p>
          <div class="p-2.5 rounded-lg bg-violet-950/30 border border-violet-900/50 text-xs text-violet-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Când ți se cere suma numerică $\\sum_{n=1}^\\infty \\frac{n}{2^n}$, recunoști că termenul $n x^n$ provine din $x (\\sum x^n)' = x \\left(\\frac{1}{1-x}\\right)' = \\frac{x}{(1-x)^2}$. Înlocuiești $x = 1/2$ și găsești suma instantaneu!
          </div>
        </div>
      </div>
    `,
    examples: [
      {
        title: "Raza și Domeniul Complet de Convergență: $\\sum \\frac{(x-2)^n}{n \\cdot 3^n}$",
        statement_latex: "Să se afle domeniul complet de convergență al seriei de puteri: $$\\sum_{n=1}^\\infty \\frac{(x-2)^n}{n \\cdot 3^n}$$",
        steps: [
          "Pasul 1: Identificăm centrul seriei $x_0 = 2$ și coeficientul $a_n = \\frac{1}{n \\cdot 3^n}$.",
          "Pasul 2: Calculăm raza de convergență $R$ cu raportul: $$R = \\lim_{n\\to\\infty} \\left| \\frac{a_n}{a_{n+1}} \\right| = \\lim_{n\\to\\infty} \\frac{(n+1) \\cdot 3^{n+1}}{n \\cdot 3^n} = \\lim_{n\\to\\infty} 3 \\cdot \\frac{n+1}{n} = 3$$",
          "Intervalul deschis de convergență este $(x_0 - R, x_0 + R) = (2 - 3, 2 + 3) = (-1, 5)$.",
          "Pasul 3: Studiul în capătul stâng $x = -1$: $$\\sum_{n=1}^\\infty \\frac{(-1 - 2)^n}{n \\cdot 3^n} = \\sum_{n=1}^\\infty \\frac{(-3)^n}{n \\cdot 3^n} = \\sum_{n=1}^\\infty \\frac{(-1)^n}{n}$$",
          "Aceasta este seria armonică alternată, care CONVERGE conform Criteriului lui Leibniz! Deci $-1$ face parte din domeniu.",
          "Pasul 4: Studiul în capătul drept $x = 5$: $$\\sum_{n=1}^\\infty \\frac{(5 - 2)^n}{n \\cdot 3^n} = \\sum_{n=1}^\\infty \\frac{3^n}{n \\cdot 3^n} = \\sum_{n=1}^\\infty \\frac{1}{n}$$",
          "Aceasta este seria armonică simplă, care DIVERGE! Deci $5$ nu face parte din domeniu."
        ],
        conclusion: "Raza este R = 3, iar Domeniul de Convergență este intervalul semiînchis D = [-1, 5)."
      },
      {
        title: "Dezvoltare în Serie Maclaurin prin Fracții Simple",
        statement_latex: "Să se dezvolte în serie Maclaurin funcția: $$f(x) = \\frac{2x + 3}{x^2 - 3x + 2}$$",
        steps: [
          "Pasul 1: Factorizăm numitorul: $x^2 - 3x + 2 = (x - 1)(x - 2)$.",
          "Pasul 2: Descompunem în fracții simple: $$\\frac{2x+3}{(x-1)(x-2)} = \\frac{A}{x-1} + \\frac{B}{x-2} \\implies 2x+3 = A(x-2) + B(x-1)$$",
          "Pentru $x = 1 \\implies 5 = -A \\implies A = -5$. Pentru $x = 2 \\implies 7 = B$. Deci: $$f(x) = \\frac{5}{1-x} - \\frac{7}{2(1 - x/2)}$$",
          "Pasul 3: Folosim dezvoltarea seriei geometrice $\\frac{1}{1-u} = \\sum_{n=0}^\\infty u^n$:",
          "$$\\frac{5}{1-x} = 5 \\sum_{n=0}^\\infty x^n, \\quad (|x| < 1)$$",
          "$$-\\frac{7}{2} \\frac{1}{1 - x/2} = -\\frac{7}{2} \\sum_{n=0}^\\infty \\left(\\frac{x}{2}\\right)^n = -\\sum_{n=0}^\\infty \\frac{7}{2^{n+1}} x^n, \\quad (|x| < 2)$$",
          "Pasul 4: Suprapunem seriile pe domeniul comun $|x| < \\min(1, 2) = 1$: $$f(x) = \\sum_{n=0}^\\infty \\left( 5 - \\frac{7}{2^{n+1}} \\right) x^n$$"
        ],
        conclusion: "Dezvoltarea este f(x) = ∑ (5 - 7/2ⁿ⁺¹) xⁿ, valabilă pentru |x| < 1."
      },
      {
        title: "Calculul Sumei Exacte a unei Serii prin Derivare",
        statement_latex: "Să se calculeze suma exactă a seriei: $$\\sum_{n=1}^\\infty \\frac{n}{2^n}$$",
        steps: [
          "Pasul 1: Plecăm de la seria geometrică standard: $$\\sum_{n=0}^\\infty x^n = \\frac{1}{1-x}, \\quad \\forall x \\in (-1, 1)$$",
          "Pasul 2: Derivăm termen cu termen în raport cu $x$: $$\\sum_{n=1}^\\infty n x^{n-1} = \\left(\\frac{1}{1-x}\\right)' = \\frac{1}{(1-x)^2}$$",
          "Pasul 3: Înmulțim ambele părți cu $x$ pentru a aduce exponentul la $n$: $$\\sum_{n=1}^\\infty n x^n = \\frac{x}{(1-x)^2}$$",
          "Pasul 4: Înlocuim $x = 1/2 \\in (-1, 1)$: $$\\sum_{n=1}^\\infty \\frac{n}{2^n} = \\frac{1/2}{(1 - 1/2)^2} = \\frac{1/2}{(1/2)^2} = \\frac{1/2}{1/4} = 2$$"
        ],
        conclusion: "Suma seriei este exact S = 2."
      },
      {
        title: "Estimarea Erorii prin Restul Lagrange: Calculul lui $\\sqrt{e}$",
        statement_latex: "Să se aproximeze $\\sqrt{e}$ folosind polinomul Maclaurin de ordinul 3 și să se determine eroarea maximă.",
        steps: [
          "Pasul 1: Scriem dezvoltarea lui $e^x$ cu rest Lagrange: $$e^x = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6} + R_3(x), \\quad R_3(x) = \\frac{e^\\xi}{4!} x^4, \\; \\xi \\in (0, x)$$",
          "Pasul 2: Evaluăm în $x = 1/2$: $$P_3(1/2) = 1 + \\frac{1}{2} + \\frac{1/4}{2} + \\frac{1/8}{6} = 1 + 0.5 + 0.125 + 0.02083 = 1.64583$$",
          "Pasul 3: Evaluăm restul pentru $\\xi \\in (0, 1/2)$. Deoarece $e^\\xi < e^{1/2} < \\sqrt{4} = 2$: $$|R_3(1/2)| = \\frac{e^\\xi}{24} \\left(\\frac{1}{2}\\right)^4 < \\frac{2}{24 \\cdot 16} = \\frac{1}{192} \\approx 0.0052$$"
        ],
        conclusion: "Valoarea aproximată este √e ≈ 1.6458 cu o eroare garantată mai mică decât 0.0052."
      }
    ],
    graphic: {
      type: "taylor_approximation",
      title: "Laborator Vizual: Polinomul Taylor & Aproximarea Funcțiilor",
      description: "Modifică gradul polinomului Taylor pentru a vedea cum curba polinomială 'îmbrățișează' din ce în ce mai fidel funcția transcendentală.",
      slider: { min: 1, max: 15, step: 2, default: 3, label: "Grad Polinom N" }
    }
  },

  // ------------------------------------------------------------------------
  // MODULUL 4: CALCUL DIFERENȚIAL ÎN Rⁿ
  // ------------------------------------------------------------------------
  {
    id: "calcul_diferential",
    title: "4. Calcul Diferențial în Rⁿ — Gradientul și Harta Implicațiilor",
    badge: "Calcul Multivariat",
    badgeColor: "rose",
    summary: "Limite în două variabile, tehnica direcțiilor și polarelor, diferențiabilitatea Fréchet, derivata după o direcție, matricea jacobiană și gradientul.",
    theory_html: `
      <div class="space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <!-- Harta Implicatiilor -->
        <div class="p-4 rounded-xl bg-rose-50/80 dark:bg-slate-800/80 border border-rose-200 dark:border-rose-900/50">
          <h4 class="font-bold text-rose-700 dark:text-rose-400 text-base mb-1">Harta Implicațiilor Fundamentale în Calculul Multivariat</h4>
          <p class="text-xs">
            În $\\mathbb{R}^2$ și $\\mathbb{R}^n$, ierarhia noțiunilor este mult mai strictă decât în cazul 1D:
          </p>
          <div class="p-3 my-2 rounded-lg bg-slate-900 text-slate-100 font-mono text-center text-xs border border-rose-500/30">
            $f \\in C^1$ (derivate parțiale continue) $\\implies$ $f$ este Diferențiabilă Fréchet $\\implies$ <br>
            $\\implies$ Există toate derivatele direcționale $D_{\\vec{v}} f$ AND $f$ este Continuă!
          </div>
          <p class="text-xs text-rose-300 font-medium">
            ⚠️ Capcana clasică de examen: Faptul că există ambele derivate parțiale $f'_x$ și $f'_y$ NU garantează nici măcar continuitatea funcției!
          </p>
        </div>

        <!-- Tehnica Directiilor -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-amber-400 uppercase tracking-wider">1. Limite în $\\mathbb{R}^2$: Metoda Direcțiilor $y = mx$ și Negația Limitei</span>
            <span class="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-mono">Inexistență</span>
          </div>
          <p class="text-xs">
            Dacă la apropierea de origine pe dreptele $y = mx$ limita depinde de panta $m$:
            $$\\lim_{x\\to 0} f(x, mx) = L(m) \\implies \\text{LIMITA NU EXISTĂ!}$$
          </p>
          <div class="p-2.5 rounded-lg bg-amber-950/30 border border-amber-900/50 text-xs text-amber-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Fracții cu grade omogene, de exemplu $\\frac{xy}{x^2+y^2}$. Dacă pe drepte limita dă mereu 0, dar la numitor ai $x^4 + y^2$, testezi parabole $y = m x^2$! Dacă rezultatul depinde de $m$, limita nu există.
          </div>
        </div>

        <!-- Coordonate Polare -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-emerald-400 uppercase tracking-wider">2. Calculul Limitei prin Coordonate Polare</span>
            <span class="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono">Existență Limită</span>
          </div>
          <p class="text-xs">
            Substituim $x = r\\cos\\theta, y = r\\sin\\theta$. Dacă putem majora expresia independent de unghiul $\\theta$:
            $$|f(r\\cos\\theta, r\\sin\\theta) - L| \\le g(r) \\xrightarrow{r \\to 0} 0 \\implies \\lim_{(x,y)\\to(0,0)} f(x,y) = L$$
          </p>
          <div class="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-900/50 text-xs text-emerald-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Când gradul numărătorului este strict mai mare decât al numitorului (ex: $\\frac{x^3 + y^3}{x^2 + y^2}$). Prin polare obții $r \\cdot (\\cos^3\\theta + \\sin^3\\theta) \\le 2r \\to 0$.
          </div>
        </div>

        <!-- Diferentiabilitate Frechet -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-indigo-400 uppercase tracking-wider">3. Studiul Diferențiabilității Fréchet în Puncte Singulare</span>
            <span class="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded font-mono">Definiție Riguroasă</span>
          </div>
          <p class="text-xs">
            1. Calculezi derivatele parțiale în origine prin definiție: $f'_x(0,0) = \\lim_{h\\to 0} \\frac{f(h, 0) - f(0,0)}{h}$, respectiv $f'_y(0,0) = \\lim_{k\\to 0} \\frac{f(0, k) - f(0,0)}{k}$.<br>
            2. Verifici dacă limita raportului Fréchet este $0$:
            $$\\lim_{(h,k)\\to(0,0)} \\frac{f(h,k) - f(0,0) - h f'_x(0,0) - k f'_y(0,0)}{\\sqrt{h^2 + k^2}} = 0$$
          </p>
          <div class="p-2.5 rounded-lg bg-indigo-950/30 border border-indigo-900/50 text-xs text-indigo-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Funcții definite pe ramuri ce conțin radicali în origine, de exemplu $f(x,y) = \\sqrt[3]{x^3 + y^3}$ sau $f(x,y) = \\sqrt{x^2+y^2} \\sin(xy)$.
          </div>
        </div>

        <!-- Derivata Direcțională și Gradientul -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-cyan-400 uppercase tracking-wider">4. Derivata după o Direcție & Vectorul Gradient $\\nabla f$</span>
            <span class="text-[10px] bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded font-mono">Geometrie & Câmpuri</span>
          </div>
          <p class="text-xs">
            Dacă $f$ este diferențiabilă, derivata după versorul $\\vec{u} = (u_1, u_2)$ cu $\\|\\vec{u}\\| = 1$ este:
            $$D_{\\vec{u}} f(P) = \\nabla f(P) \\cdot \\vec{u} = \\frac{\\partial f}{\\partial x} u_1 + \\frac{\\partial f}{\\partial y} u_2$$
            • Vectorul gradient $\\nabla f$ este perpendicular pe curbele de nivel.<br>
            • Direcția de <strong>creștere maximă</strong> a funcției este chiar direcția gradientului $\\nabla f$, iar valoarea maximă a derivatei este chiar norma $\\|\\nabla f\\|$.
          </p>
        </div>
      </div>
    `,
    examples: [
      {
        title: "Inexistența Limitei prin Metoda Parabolelor: $\\lim_{(x,y)\\to(0,0)} \\frac{x^2 y}{x^4 + y^2}$",
        statement_latex: "Să se studieze existența limitei: $$\\lim_{(x,y)\\to(0,0)} \\frac{x^2 y}{x^4 + y^2}$$",
        steps: [
          "Pasul 1: Testăm mai întâi pe dreptele $y = mx$: $$\\lim_{x\\to 0} \\frac{x^2 (mx)}{x^4 + m^2 x^2} = \\lim_{x\\to 0} \\frac{m x^3}{x^2(x^2 + m^2)} = \\lim_{x\\to 0} \\frac{mx}{x^2 + m^2} = 0$$",
          "Pe orice dreaptă limita este 0! Atenție: aceasta NU demonstrează că limita globală există!",
          "Pasul 2: Observăm că la numitor avem $x^4 + y^2$. Dacă alegem o parabolă astfel încât $y$ să aibă același grad cu $x^2$, adică $y = m x^2$:",
          "$$\\lim_{x\\to 0} \\frac{x^2 (m x^2)}{x^4 + (m x^2)^2} = \\lim_{x\\to 0} \\frac{m x^4}{x^4 + m^2 x^4} = \\lim_{x\\to 0} \\frac{m x^4}{x^4(1 + m^2)} = \\frac{m}{1 + m^2}$$",
          "Pasul 3: Limita depinde de parametrul $m$! De exemplu, pentru $m=1$ obținem $1/2$, iar pentru $m=-1$ obținem $-1/2$."
        ],
        conclusion: "Deoarece valorile diferă pe direcții parabolice distincte, LIMITA NU EXISTĂ!"
      },
      {
        title: "Calculul Limitei prin Coordonate Polare: $\\lim_{(x,y)\\to(0,0)} \\frac{x^3 - xy^2}{x^2 + y^2}$",
        statement_latex: "Să se calculeze limita: $$\\lim_{(x,y)\\to(0,0)} \\frac{x^3 - x y^2}{x^2 + y^2}$$",
        steps: [
          "Pasul 1: Observăm că numărătorul are gradul 3, iar numitorul are gradul 2. Trecem la coordonate polare: $x = r\\cos\\theta, y = r\\sin\\theta$, cu $r \\to 0$.",
          "Pasul 2: Înlocuim în expresie: $$\\frac{x^3 - xy^2}{x^2+y^2} = \\frac{r^3 \\cos^3\\theta - r^3 \\cos\\theta \\sin^2\\theta}{r^2 (\\cos^2\\theta + \\sin^2\\theta)} = \\frac{r^3 \\cos\\theta (\\cos^2\\theta - \\sin^2\\theta)}{r^2} = r \\cos\\theta \\cos(2\\theta)$$",
          "Pasul 3: Evaluăm modulul diferenței față de 0: $$|r \\cos\\theta \\cos(2\\theta) - 0| = r |\\cos\\theta| |\\cos(2\\theta)| \\le r \\cdot 1 \\cdot 1 = r$$",
          "Pasul 4: Când $r \\to 0$, marginea superioară $r \\to 0$ uniform în raport cu $\\theta$."
        ],
        conclusion: "Limita există și este egală cu 0."
      },
      {
        title: "Studiul Diferențiabilității Fréchet în Origine: $f(x,y) = \\sqrt[3]{x^3 + y^3}$",
        statement_latex: "Să se studieze diferențiabilitatea Fréchet în $(0,0)$ a funcției $f(x,y) = \\sqrt[3]{x^3 + y^3}$.",
        steps: [
          "Pasul 1: Calculăm derivatele parțiale în origine prin definiție: $$f'_x(0,0) = \\lim_{h\\to 0} \\frac{f(h, 0) - f(0,0)}{h} = \\lim_{h\\to 0} \\frac{\\sqrt[3]{h^3}}{h} = \\lim_{h\\to 0} \\frac{h}{h} = 1$$",
          "Analog, prin simetrie: $$f'_y(0,0) = \\lim_{k\\to 0} \\frac{f(0, k) - f(0,0)}{k} = \\lim_{k\\to 0} \\frac{\\sqrt[3]{k^3}}{k} = 1$$",
          "Pasul 2: Scriem raportul Fréchet $\\rho(h, k)$: $$\\rho(h, k) = \\frac{f(h,k) - f(0,0) - h f'_x(0,0) - k f'_y(0,0)}{\\sqrt{h^2+k^2}} = \\frac{\\sqrt[3]{h^3+k^3} - h - k}{\\sqrt{h^2+k^2}}$$",
          "Pasul 3: Testăm limita pe dreapta $k = h$ când $h \\to 0^+$: $$\\rho(h, h) = \\frac{\\sqrt[3]{2h^3} - 2h}{\\sqrt{2h^2}} = \\frac{h \\sqrt[3]{2} - 2h}{h\\sqrt{2}} = \\frac{\\sqrt[3]{2} - 2}{\\sqrt{2}} \\neq 0$$"
        ],
        conclusion: "Deoarece limita raportului Fréchet nu este 0, funcția NU este diferențiabilă în origine (deși admite ambele derivate parțiale)!"
      },
      {
        title: "Derivata Direcțională & Direcția de Creștere Maximă",
        statement_latex: "Fie $f(x,y) = x^2 y + e^{xy}$. Să se afle derivata în $P(1,0)$ pe direcția vectorului $\\vec{v} = (3, 4)$ și direcția de creștere maximă.",
        steps: [
          "Pasul 1: Calculăm gradientul $\\nabla f = \\left(\\frac{\\partial f}{\\partial x}, \\frac{\\partial f}{\\partial y}\\right)$: $$\\frac{\\partial f}{\\partial x} = 2xy + y e^{xy}, \\qquad \\frac{\\partial f}{\\partial y} = x^2 + x e^{xy}$$",
          "Pasul 2: Evaluăm în punctul $P(1, 0)$: $$\\frac{\\partial f}{\\partial x}(1,0) = 0 + 0 = 0, \\qquad \\frac{\\partial f}{\\partial y}(1,0) = 1^2 + 1 \\cdot e^0 = 2 \\implies \\nabla f(1,0) = (0, 2)$$",
          "Pasul 3: Normalizăm vectorul direcție $\\vec{v} = (3, 4)$: $\\|\\vec{v}\\| = \\sqrt{3^2+4^2} = 5 \\implies \\vec{u} = (3/5, 4/5)$.",
          "Pasul 4: Calculăm derivata direcțională: $$D_{\\vec{u}} f(1,0) = \\nabla f(1,0) \\cdot \\vec{u} = 0 \\cdot \\frac{3}{5} + 2 \\cdot \\frac{4}{5} = \\frac{8}{5}$$",
          "Pasul 5: Direcția de creștere maximă este chiar $\\vec{u}_{\\max} = \\frac{\\nabla f}{\\|\\nabla f\\|} = (0, 1)$, iar rata maximă de creștere este $\\|\\nabla f\\| = 2$."
        ],
        conclusion: "Derivata pe direcția v este 8/5, iar rata maximă de creștere este 2 (pe axa OY)."
      }
    ],
    graphic: {
      type: "contour_gradient",
      title: "Laborator Vizual: Curbe de Nivel și Vectorul Gradient ∇f",
      description: "Vizualizează cum vectorul gradient (săgețile albastre) este întotdeauna perpendicular pe curbele de nivel și indică drumul celei mai abrupte pante spre vârf.",
      options: [
        { id: "paraboloid", label: "Paraboloid: z = x² + y² (Minim în origine)" },
        { id: "saddle", label: "Paraboloid Hiperbolic: z = x² - y² (Punct Șa)" },
        { id: "no_limit", label: "Funcție Fără Limită: z = 2xy / (x² + y²)" },
        { id: "peaks", label: "Suprafață Ondulată: z = sin(x)cos(y)" }
      ]
    }
  },

  // ------------------------------------------------------------------------
  // MODULUL 5: PUNCTE DE EXTREM ȘI LAGRANGE
  // ------------------------------------------------------------------------
  {
    id: "extreme",
    title: "5. Extreme Locale și Multiplicatorii lui Lagrange",
    badge: "Optimizare & Geometrie",
    badgeColor: "amber",
    summary: "Sistemul punctelor staționare, matricea Hessiană în R² și criteriul Sylvester în R³, cazul degenerat Δ=0 și optimizarea cu restricții prin metoda Lagrange.",
    theory_html: `
      <div class="space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <!-- Puncte Stationare -->
        <div class="p-4 rounded-xl bg-amber-50/80 dark:bg-slate-800/80 border border-amber-200 dark:border-amber-900/50">
          <h4 class="font-bold text-amber-700 dark:text-amber-400 text-base mb-1">Pasul 1: Găsirea Punctelor Staționare (Critice)</h4>
          <p class="text-xs">
            Punctele în care planul tangent este perfect orizontal sunt soluțiile sistemului gradient:
            $$\\nabla f(x, y) = \\mathbf{0} \\iff \\begin{cases} \\frac{\\partial f}{\\partial x}(x, y) = 0 \\\\[2pt] \\frac{\\partial f}{\\partial y}(x, y) = 0 \\end{cases}$$
            ⚠️ <em>Atenție la examen: Nu împărți niciodată prin variabile care se pot anula, factorizează pentru a nu pierde puncte critice!</em>
          </p>
        </div>

        <!-- Criteriul Hessianei -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-indigo-400 uppercase tracking-wider">2. Criteriul Hessianei în $\\mathbb{R}^2$ (Discriminantul $\\Delta$)</span>
            <span class="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded font-mono">Clasificare</span>
          </div>
          <p class="text-xs">
            Notăm notațiile clasice ale lui Monge: $r = \\frac{\\partial^2 f}{\\partial x^2}, \\; s = \\frac{\\partial^2 f}{\\partial x \\partial y}, \\; t = \\frac{\\partial^2 f}{\\partial y^2}$.<br>
            Determinantul matricei Hessiene este: $\\Delta = \\det H = rt - s^2$.
          </p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono pt-1">
            <div class="p-2 bg-emerald-950/40 border border-emerald-800/50 rounded text-emerald-300">
              • $\\Delta > 0$ și $r > 0 \\implies$ <strong>MINIM LOCAL</strong><br>
              • $\\Delta > 0$ și $r < 0 \\implies$ <strong>MAXIM LOCAL</strong>
            </div>
            <div class="p-2 bg-rose-950/40 border border-rose-800/50 rounded text-rose-300">
              • $\\Delta < 0 \\implies$ <strong>PUNCT ȘA</strong> (nu e extrem!)<br>
              • $\\Delta = 0 \\implies$ <strong>CAZ DUBIOS</strong> (studiu prin definiție)
            </div>
          </div>
        </div>

        <!-- Cazul Dubios Delta = 0 -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-rose-400 uppercase tracking-wider">3. Cazul Dubios ($\\Delta = 0$) & Studiul prin Definiție</span>
            <span class="text-[10px] bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded font-mono">Semnul Diferenței</span>
          </div>
          <p class="text-xs">
            Când $\\Delta = 0$, Hessiana nu poate decide natura punctului. Studiem semnul diferenței $\\Delta f(x,y) = f(x, y) - f(x_0, y_0)$ în jurul punctului critic:
            <br>• Dacă $\\Delta f \\ge 0$ pe o vecinătate întreagă $\\implies$ Minim local.
            <br>• Dacă $\\Delta f$ își schimbă semnul pe direcții diferite (ex: pe $y=0$ este pozitiv, iar pe $y=x^2$ este negativ) $\\implies$ Punct șa!
          </p>
        </div>

        <!-- Metoda Multiplicatorilor Lagrange -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-teal-400 uppercase tracking-wider">4. Metoda Multiplicatorilor lui Lagrange (Extreme cu Legături)</span>
            <span class="text-[10px] bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded font-mono">Optimizare Condiționată</span>
          </div>
          <p class="text-xs">
            Pentru a găsi extremele lui $f(x,y)$ supuse constrângerii $g(x,y) = 0$:<br>
            1. Construim funcția lui Lagrange: $\\Phi(x, y, \\lambda) = f(x, y) + \\lambda g(x, y)$.<br>
            2. Rezolvăm sistemul de 3 ecuații cu 3 necunoscute:
            $$\\begin{cases} \\Phi'_x = f'_x + \\lambda g'_x = 0 \\\\[2pt] \\Phi'_y = f'_y + \\lambda g'_y = 0 \\\\[2pt] g(x, y) = 0 \\end{cases}$$
            3. <strong>Natura punctelor:</strong> Calculăm $d^2\\Phi = \\Phi''_{xx} dx^2 + 2\\Phi''_{xy} dx dy + \\Phi''_{yy} dy^2$ restricționat pe spațiul tangent $dg = g'_x dx + g'_y dy = 0$. Dacă $d^2\\Phi > 0 \\implies$ Minim; dacă $d^2\\Phi < 0 \\implies$ Maxim.
          </p>
        </div>
      </div>
    `,
    examples: [
      {
        title: "Clasificarea Punctelor Staționare cu Matricea Hessiană: $f(x,y) = x^3 + y^3 - 3xy$",
        statement_latex: "Să se determine punctele de extrem local ale funcției: $$f(x, y) = x^3 + y^3 - 3xy$$",
        steps: [
          "Pasul 1: Calculăm derivatele parțiale de ordinul I: $$\\begin{cases} f'_x = 3x^2 - 3y = 0 \\implies y = x^2 \\\\[3pt] f'_y = 3y^2 - 3x = 0 \\implies y^2 = x \\end{cases}$$",
          "Pasul 2: Înlocuim $y = x^2$ în a doua ecuație: $$(x^2)^2 = x \\implies x^4 - x = 0 \\implies x(x^3 - 1) = 0$$",
          "Obținem soluțiile reale: $x_1 = 0 \\implies y_1 = 0$, și $x_2 = 1 \\implies y_2 = 1$. Deci avem două puncte staționare: $A(0, 0)$ și $B(1, 1)$.",
          "Pasul 3: Calculăm derivatele de ordinul II: $$r = f''_{xx} = 6x, \\quad s = f''_{xy} = -3, \\quad t = f''_{yy} = 6y \\implies \\Delta = rt - s^2 = 36xy - 9$$",
          "Pasul 4: Analiza în punctul $A(0, 0)$: $$\\Delta(0, 0) = 36(0)(0) - 9 = -9 < 0 \\implies A(0, 0) \\text{ este PUNCT ȘA!}$$",
          "Pasul 5: Analiza în punctul $B(1, 1)$: $$\\Delta(1, 1) = 36(1)(1) - 9 = 27 > 0 \\quad \\text{și} \\quad r(1, 1) = 6(1) = 6 > 0$$"
        ],
        conclusion: "A(0,0) este punct șa (nu e extrem), iar B(1,1) este punct de MINIM LOCAL strict cu f(1,1) = -1."
      },
      {
        title: "Cazul Degenerat $\\Delta = 0$ Analizat prin Definiție",
        statement_latex: "Să se determine natura punctului critic $(0,0)$ pentru funcția: $$f(x, y) = x^4 + y^4$$",
        steps: [
          "Pasul 1: Derivatele de ordinul I: $f'_x = 4x^3 = 0, f'_y = 4y^3 = 0 \\implies (0,0)$ este punct staționar unic.",
          "Pasul 2: Derivatele de ordinul II: $r = 12x^2, s = 0, t = 12y^2$.",
          "În origine: $r(0,0) = 0, s(0,0) = 0, t(0,0) = 0 \\implies \\Delta = rt - s^2 = 0$.",
          "Criteriul Hessianei este NEPUTINCIOS (caz dubios)!",
          "Pasul 3: Trecem la studiul semnului diferenței prin definiție: $$\\Delta f = f(x, y) - f(0, 0) = x^4 + y^4 - 0 = x^4 + y^4$$",
          "Deoarece $x^4 \\ge 0$ și $y^4 \\ge 0$, suma $x^4 + y^4 > 0$ pentru orice $(x,y) \\neq (0,0)$."
        ],
        conclusion: "Deoarece Δf ≥ 0 pe tot planul, punctul (0,0) este un punct de MINIM LOCAL global strict!"
      },
      {
        title: "Metoda Multiplicatorilor lui Lagrange: $f(x,y) = x + 2y$ pe cercul $x^2 + y^2 = 5$",
        statement_latex: "Să se afle extremele funcției $f(x, y) = x + 2y$ condiționate de legătura $x^2 + y^2 = 5$.",
        steps: [
          "Pasul 1: Construim funcția lui Lagrange cu legătura $g(x,y) = x^2 + y^2 - 5 = 0$: $$\\Phi(x, y, \\lambda) = x + 2y + \\lambda (x^2 + y^2 - 5)$$",
          "Pasul 2: Egalăm derivatele parțiale cu 0: $$\\begin{cases} \\Phi'_x = 1 + 2\\lambda x = 0 \\implies x = -\\frac{1}{2\\lambda} \\\\[3pt] \\Phi'_y = 2 + 2\\lambda y = 0 \\implies y = -\\frac{1}{\\lambda} \\\\[3pt] x^2 + y^2 = 5 \\end{cases}$$",
          "Pasul 3: Observăm că $y = 2x$. Înlocuim în ecuația cercului: $$x^2 + (2x)^2 = 5 \\implies 5x^2 = 5 \\implies x^2 = 1 \\implies x = \\pm 1$$",
          "Obținem două puncte critice condiționate: <br>• Pentru $x = 1 \\implies y = 2$ și $\\lambda = -1/2$. Punctul $P_1(1, 2)$.<br>• Pentru $x = -1 \\implies y = -2$ și $\\lambda = 1/2$. Punctul $P_2(-1, -2)$.",
          "Pasul 4: Evaluăm valorile funcției: $$f(P_1) = 1 + 2(2) = 5, \\qquad f(P_2) = -1 + 2(-2) = -5$$"
        ],
        conclusion: "P₁(1, 2) este punct de MAXIM CONDIȚIONAT (f_max = 5), iar P₂(-1, -2) este punct de MINIM CONDIȚIONAT (f_min = -5)."
      },
      {
        title: "Justificarea Naturii Punctelor Condiționate prin $d^2\\Phi$ pe Spațiul Tangent",
        statement_latex: "Să se justifice riguros cu diferențiala a doua că $P_1(1, 2, \\lambda=-1/2)$ este un maxim condiționat.",
        steps: [
          "Pasul 1: Calculăm derivatele parțiale de ordinul II ale funcției Lagrange: $$\\Phi''_{xx} = 2\\lambda, \\quad \\Phi''_{xy} = 0, \\quad \\Phi''_{yy} = 2\\lambda$$",
          "Pentru $\\lambda = -1/2$: $\\Phi''_{xx} = -1, \\Phi''_{xy} = 0, \\Phi''_{yy} = -1$.",
          "Pasul 2: Scriem diferențiala a doua: $$d^2\\Phi = \\Phi''_{xx} dx^2 + 2\\Phi''_{xy} dx dy + \\Phi''_{yy} dy^2 = -dx^2 - dy^2$$",
          "Pasul 3: Diferențiem ecuația legăturii $g(x,y) = x^2 + y^2 - 5 = 0$: $$dg = 2x dx + 2y dy = 0 \\implies x dx + y dy = 0$$",
          "În punctul $P_1(1, 2)$: $1 \\cdot dx + 2 \\cdot dy = 0 \\implies dx = -2 dy$.",
          "Pasul 4: Restricționăm $d^2\\Phi$ pe spațiul tangent: $$d^2\\Phi = -(-2dy)^2 - dy^2 = -4dy^2 - dy^2 = -5dy^2 < 0, \\quad \\forall dy \\neq 0$$"
        ],
        conclusion: "Deoarece d²Φ < 0 pe spațiul tangent dg = 0, punctul P₁(1, 2) este garantat un punct de MAXIM CONDIȚIONAT strict."
      }
    ],
    graphic: {
      type: "lagrange_visualization",
      title: "Laborator Vizual: Metoda Multiplicatorilor lui Lagrange",
      description: "Punctele de extrem condiționat apar exact acolo unde curba de nivel a funcției este tangentă la curba de constrângere (gradienții ∇f și ∇g sunt coliniari).",
      slider: { min: 5, max: 25, step: 1, default: 10, label: "Parametru Constrângere c (val/10)" }
    }
  },

  // ------------------------------------------------------------------------
  // MODULUL 6: INTEGRALE IMPROPRII ȘI FUNCȚIILE LUI EULER
  // ------------------------------------------------------------------------
  {
    id: "integrale_improprii",
    title: "6. Integrale Improprii și Funcțiile Speciale ale lui Euler (Γ și B)",
    badge: "Calcul Integral Avansat",
    badgeColor: "cyan",
    summary: "Integrale pe intervale nemărginite și singularități finite, etaloanele fundamentale de comparație, funcțiile Gamma și Beta, integrale Frullani și derivarea sub integrală.",
    theory_html: `
      <div class="space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <!-- Speta I vs Speta II -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div class="p-3.5 rounded-xl bg-slate-900 text-slate-200 border border-slate-800">
            <span class="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">Speța I: Interval Nemărginit $[a, \\infty)$</span>
            <p class="text-xs">
              Etalonul fundamental:
              $$\\int_1^\\infty \\frac{1}{x^p} dx \\implies \\begin{cases} \\mathbf{CONVERGE}, & p > 1 \\\\[2pt] \\mathbf{DIVERGE}, & p \\le 1 \\end{cases}$$
              La infinit, numitorul trebuie să crească suficient de repede ($p > 1$) pentru ca aria de sub coadă să fie finită!
            </p>
          </div>
          <div class="p-3.5 rounded-xl bg-slate-900 text-slate-200 border border-slate-800">
            <span class="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">Speța a II-a: Singularitate Finită $\\frac{1}{(x-a)^p}$</span>
            <p class="text-xs">
              Etalonul fundamental pe $[a, b]$:
              $$\\int_a^b \\frac{1}{(x-a)^p} dx \\implies \\begin{cases} \\mathbf{CONVERGE}, & p < 1 \\\\[2pt] \\mathbf{DIVERGE}, & p \\ge 1 \\end{cases}$$
              ⚠️ <em>Regula este exact inversată față de speța I! În jurul singularității $x=a$, puterea trebuie să fie strict subunitară!</em>
            </p>
          </div>
        </div>

        <!-- Functia Gamma -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-indigo-400 uppercase tracking-wider">Funcția Gamma a lui Euler $\\Gamma(p)$</span>
            <span class="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded font-mono">Factorial Generalizat</span>
          </div>
          <p class="text-xs">
            $$\\Gamma(p) = \\int_0^\\infty x^{p-1} e^{-x} dx, \\quad (p > 0)$$
            Proprietățile de aur de știut pe de rost:
            <br>• $\\Gamma(p+1) = p \\Gamma(p)$ (relația de recurență)
            <br>• $\\Gamma(n+1) = n!$ pentru orice număr natural $n \\in \\mathbb{N}$
            <br>• $\\Gamma(1/2) = \\sqrt{\\pi}$ (rezultat celebru dedus din integrala lui Gauss $\\int_{-\\infty}^\\infty e^{-t^2} dt = \\sqrt{\\pi}$)
          </p>
          <div class="p-2.5 rounded-lg bg-indigo-950/30 border border-indigo-900/50 text-xs text-indigo-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Integrale de tipul $\\int_0^\\infty x^k e^{-c x^m} dx$. Faci schimbarea de variabilă $u = c x^m$ și o transformi instantaneu într-o valoare $\\Gamma$.
          </div>
        </div>

        <!-- Functia Beta -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-teal-400 uppercase tracking-wider">Funcția Beta a lui Euler $\\mathrm{B}(p, q)$</span>
            <span class="text-[10px] bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded font-mono">Formă Trigonometrică</span>
          </div>
          <p class="text-xs">
            Forma algebrică și trigonometrică:
            $$\\mathrm{B}(p, q) = \\int_0^1 x^{p-1} (1-x)^{q-1} dx = 2 \\int_0^{\\pi/2} \\sin^{2p-1}\\theta \\cos^{2q-1}\\theta d\\theta$$
            Legătura fundamentală cu Gamma:
            $$\\mathrm{B}(p, q) = \\frac{\\Gamma(p) \\Gamma(q)}{\\Gamma(p+q)}$$
          </p>
          <div class="p-2.5 rounded-lg bg-teal-950/30 border border-teal-900/50 text-xs text-teal-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Integrale trigonometrice pe $[0, \\pi/2]$ de forma $\\int_0^{\\pi/2} \\sin^m x \\cos^n x dx$. Identifici $2p-1 = m \\implies p = (m+1)/2$ și $2q-1 = n \\implies q = (n+1)/2$. Valoarea este $\\frac{1}{2} \\mathrm{B}(p, q)$!
          </div>
        </div>

        <!-- Integrale Frullani & Leibniz -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-rose-400 uppercase tracking-wider">Integralele lui Frullani & Derivarea sub Semnul Integrală</span>
            <span class="text-[10px] bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded font-mono">Formule Directe</span>
          </div>
          <p class="text-xs">
            <strong>Formula lui Frullani:</strong>
            $$\\int_0^\\infty \\frac{f(ax) - f(bx)}{x} dx = [f(\\infty) - f(0)] \\ln\\left(\\frac{a}{b}\\right)$$
            <strong>Regula lui Leibniz (Derivare cu parametru $\\alpha$):</strong>
            $$\\frac{d}{d\\alpha} \\left( \\int_a^b f(x, \\alpha) dx \\right) = \\int_a^b \\frac{\\partial f}{\\partial \\alpha}(x, \\alpha) dx$$
          </p>
        </div>
      </div>
    `,
    examples: [
      {
        title: "Studiul Convergenței la Ambele Capete: $\\int_0^\\infty \\frac{dx}{x^2 + \\sqrt{x}}$",
        statement_latex: "Să se studieze natura integralei improprii: $$\\int_0^\\infty \\frac{dx}{x^2 + \\sqrt{x}}$$",
        steps: [
          "Pasul 1: Identificăm problemele integralei. Are două singularități: în $x = 0$ (numitorul tinde la 0) și la $+\\infty$.",
          "Pasul 2: Spargem integrala în două integrale independente: $$I = \\int_0^1 \\frac{dx}{x^2 + \\sqrt{x}} + \\int_1^\\infty \\frac{dx}{x^2 + \\sqrt{x}} = I_1 + I_2$$",
          "Pasul 3: Studiul lui $I_1$ în jurul lui $0$: când $x \\to 0$, domină termenul cu puterea cea mai mică: $x^2 + \\sqrt{x} \\sim \\sqrt{x} = x^{1/2}$.",
          "$$\\frac{1}{x^2 + \\sqrt{x}} \\sim \\frac{1}{x^{1/2}}$$ Integrala etalon de speța a II-a cu $p = 1/2 < 1$ este CONVERGENTĂ!",
          "Pasul 4: Studiul lui $I_2$ la $+\\infty$: când $x \\to \\infty$, domină puterea cea mai mare: $x^2 + \\sqrt{x} \\sim x^2$.",
          "$$\\frac{1}{x^2 + \\sqrt{x}} \\sim \\frac{1}{x^2}$$ Integrala etalon de speța I cu $p = 2 > 1$ este CONVERGENTĂ!"
        ],
        conclusion: "Ambele integrale parțiale I₁ și I₂ converg, prin urmare integrala totală pe (0, ∞) este CONVERGENTĂ."
      },
      {
        title: "Calculul Integralei Gauss/Gamma prin Schimbare de Variabilă",
        statement_latex: "Să se calculeze integrala: $$\\int_0^\\infty x^4 e^{-x^2} dx$$",
        steps: [
          "Pasul 1: Facem schimbarea de variabilă $t = x^2 \\implies x = t^{1/2} \\implies dx = \\frac{1}{2} t^{-1/2} dt$.",
          "Pasul 2: Înlocuim în integrală: $$\\int_0^\\infty (t^2) e^{-t} \\left( \\frac{1}{2} t^{-1/2} \\right) dt = \\frac{1}{2} \\int_0^\\infty t^{2 - 1/2} e^{-t} dt = \\frac{1}{2} \\int_0^\\infty t^{3/2} e^{-t} dt$$",
          "Pasul 3: Recunoaștem definiția funcției Gamma: $\\int_0^\\infty t^{p-1} e^{-t} dt = \\Gamma(p)$, unde $p - 1 = 3/2 \\implies p = 5/2$.",
          "Deci integrala este $\\frac{1}{2} \\Gamma(5/2)$.",
          "Pasul 4: Calculăm $\\Gamma(5/2)$ folosind recurența $\\Gamma(p+1) = p\\Gamma(p)$: $$\\Gamma(5/2) = \\frac{3}{2} \\Gamma(3/2) = \\frac{3}{2} \\cdot \\frac{1}{2} \\Gamma(1/2) = \\frac{3}{4} \\sqrt{\\pi}$$",
          "Pasul 5: Rezultatul final este: $$I = \\frac{1}{2} \\cdot \\frac{3}{4} \\sqrt{\\pi} = \\frac{3\\sqrt{\\pi}}{8}$$"
        ],
        conclusion: "Valoarea exactă a integralei este 3√π / 8."
      },
      {
        title: "Calculul Integralelor Trigonometrice prin Funcția Beta",
        statement_latex: "Să se calculeze integrala: $$\\int_0^{\\pi/2} \\sin^4 x \\cos^6 x dx$$",
        steps: [
          "Pasul 1: Recunoaștem forma trigonometrică a funcției Beta: $$\\int_0^{\\pi/2} \\sin^{2p-1}x \\cos^{2q-1}x dx = \\frac{1}{2} \\mathrm{B}(p, q)$$",
          "Pasul 2: Identificăm exponenții: $$2p - 1 = 4 \\implies p = 5/2, \\qquad 2q - 1 = 6 \\implies q = 7/2$$",
          "Deci integrala este $I = \\frac{1}{2} \\mathrm{B}(5/2, 7/2) = \\frac{1}{2} \\frac{\\Gamma(5/2) \\Gamma(7/2)}{\\Gamma(5/2 + 7/2)} = \\frac{1}{2} \\frac{\\Gamma(5/2) \\Gamma(7/2)}{\\Gamma(6)}$.",
          "Pasul 3: Calculăm termenii: <br>• $\\Gamma(6) = 5! = 120$.<br>• $\\Gamma(5/2) = \\frac{3}{4}\\sqrt{\\pi}$.<br>• $\\Gamma(7/2) = \\frac{5}{2} \\Gamma(5/2) = \\frac{15}{8}\\sqrt{\\pi}$.",
          "Pasul 4: Înmulțim valorile: $$I = \\frac{1}{2} \\frac{(3/4 \\sqrt{\\pi})(15/8 \\sqrt{\\pi})}{120} = \\frac{1}{2} \\frac{\\frac{45}{32} \\pi}{120} = \\frac{45 \\pi}{7680} = \\frac{3\\pi}{512}$$"
        ],
        conclusion: "Integrala este exact 3π / 512."
      },
      {
        title: "Calculul Integralei Frullani: $\\int_0^\\infty \\frac{e^{-2x} - e^{-5x}}{x} dx$",
        statement_latex: "Să se calculeze: $$\\int_0^\\infty \\frac{e^{-2x} - e^{-5x}}{x} dx$$",
        steps: [
          "Pasul 1: Recunoaștem forma integralei lui Frullani: $$\\int_0^\\infty \\frac{f(ax) - f(bx)}{x} dx$$ cu $f(t) = e^{-t}$, $a = 2$ și $b = 5$.",
          "Pasul 2: Evaluăm valorile funcției $f$ la extremități: $$f(0) = e^0 = 1, \\qquad f(\\infty) = \\lim_{t\\to\\infty} e^{-t} = 0$$",
          "Pasul 3: Aplicăm direct formula lui Frullani: $$I = [f(\\infty) - f(0)] \\ln\\left(\\frac{a}{b}\\right) = [0 - 1] \\ln\\left(\\frac{2}{5}\\right) = -\\ln\\left(\\frac{2}{5}\\right) = \\ln\\left(\\frac{5}{2}\\right)$$"
        ],
        conclusion: "Integrala se rezolvă într-un singur rând și dă exact ln(5/2)."
      }
    ],
    graphic: {
      type: "improper_integral",
      title: "Laborator Vizual: Comportamentul lui 1 / xᵖ pe [1, ∞)",
      description: "Modifică exponentul p pentru a vedea cum aria de sub curbă se stabilizează când p > 1 și explodează la infinit când p ≤ 1.",
      slider: { min: 2, max: 30, step: 1, default: 15, label: "Valoare p (val/10)" }
    }
  },

  // ------------------------------------------------------------------------
  // MODULUL 7: INTEGRALE CURBILINII, GREEN, STOKES ȘI GAUSS
  // ------------------------------------------------------------------------
  {
    id: "formule_integrale",
    title: "7. Integrale Curbilinii, Green, Stokes și Gauss-Ostrogradski",
    badge: "Analiză Vectorială & Câmpuri",
    badgeColor: "emerald",
    summary: "Integrale curbilinii de speța I și a II-a, potențialul scalar și independența de drum, formula lui Green, teorema divergenței Gauss-Ostrogradski și teorema lui Stokes.",
    theory_html: `
      <div class="space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <!-- Speta I vs Speta II -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div class="p-3.5 rounded-xl bg-slate-900 text-slate-200 border border-slate-800">
            <span class="text-xs font-bold text-sky-400 uppercase tracking-wider block mb-1">Speța I: Lungimi & Mase de Fir $\\int_C f ds$</span>
            <p class="text-xs">
              Elementul de arc: $ds = \\sqrt{x'(t)^2 + y'(t)^2} dt$.<br>
              Valoarea integralei este <strong>întotdeauna pozitivă</strong> și <strong>NU depinde de sensul de parcurgere</strong> al curbei: $\\int_{-C} f ds = \\int_C f ds$.
            </p>
          </div>
          <div class="p-3.5 rounded-xl bg-slate-900 text-slate-200 border border-slate-800">
            <span class="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">Speța a II-a: Lucru Mecanic $\\int_C P dx + Q dy$</span>
            <p class="text-xs">
              Măsoară lucrul mecanic al unui câmp de forțe $\\vec{F} = (P, Q)$.<br>
              <strong>Depinde esențial de sensul de parcurgere</strong>: la inversarea sensului, integrala își schimbă semnul: $\\int_{-C} = -\\int_C$.
            </p>
          </div>
        </div>

        <!-- Independența de drum și Potențial -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-emerald-400 uppercase tracking-wider">Câmpuri Conservative & Independența de Drum</span>
            <span class="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono">Potențial U</span>
          </div>
          <p class="text-xs">
            Dacă pe un domeniu simplu conex este verificată condiția de rotor nul:
            $$\\frac{\\partial Q}{\\partial x} = \\frac{\\partial P}{\\partial y}$$
            atunci există o funcție potențial $U(x, y)$ astfel încât $dU = P dx + Q dy$. Integrala <strong>nu mai depinde de forma drumului</strong>, ci doar de extremități:
            $$\\int_A^B P dx + Q dy = U(B) - U(A)$$
          </p>
          <div class="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-900/50 text-xs text-emerald-200">
            <strong>🔍 După ce ne uităm specific la examen:</strong> Primul lucru pe care îl verifici la orice integrală de speța a II-a este egalitatea $\\frac{\\partial Q}{\\partial x} = \\frac{\\partial P}{\\partial y}$. Dacă sunt egale, găsești $U$ prin integrare parțială și ai evitat orice parametrizare complicată!
          </div>
        </div>

        <!-- Formula lui Green -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-teal-400 uppercase tracking-wider">Formula lui Green în Plan & Calculul Ariilor</span>
            <span class="text-[10px] bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded font-mono">Contur → Suprafață</span>
          </div>
          <p class="text-xs">
            Transformă o integrală pe un contur închis $\\partial D$ parcurs în sens trigonometric într-o integrală dublă pe interiorul $D$:
            $$\\oint_{\\partial D} P dx + Q dy = \\iint_D \\left( \\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} \\right) dx dy$$
            <strong>Formula de calcul a ariei unui domeniu $D$:</strong>
            $$\\mathcal{A}(D) = \\frac{1}{2} \\oint_{\\partial D} x dy - y dx$$
          </p>
        </div>

        <!-- Gauss și Stokes -->
        <div class="p-4 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-violet-400 uppercase tracking-wider">Teoremele Integrale Fundamentale în 3D: Gauss & Stokes</span>
            <span class="text-[10px] bg-violet-500/20 text-violet-300 px-2 py-0.5 rounded font-mono">Divergență & Rotor</span>
          </div>
          <p class="text-xs">
            <strong>Teorema Divergenței (Gauss-Ostrogradski):</strong> Fluxul unui câmp printr-o suprafață închisă $S = \\partial \\Omega$:
            $$\\iint_S \\vec{F} \\cdot \\vec{n} dS = \\iiint_\\Omega \\operatorname{div}\\vec{F} dV = \\iiint_\\Omega \\left( \\frac{\\partial P}{\\partial x} + \\frac{\\partial Q}{\\partial y} + \\frac{\\partial R}{\\partial z} \\right) dxdydz$$
            <strong>Teorema Rotorului (Stokes):</strong> Circulația pe conturul unei suprafețe deschise $S$:
            $$\\oint_{\\partial S} \\vec{F} \\cdot d\\vec{r} = \\iint_S (\\operatorname{rot}\\vec{F}) \\cdot \\vec{n} dS$$
          </p>
        </div>
      </div>
    `,
    examples: [
      {
        title: "Integrala Curbilinie de Speța I: Lungimea și Masa pe un Cerc",
        statement_latex: "Să se calculeze $\\int_C (x^2 + y^2) ds$, unde $C$ este cercul $x = R\\cos t, y = R\\sin t, t \\in [0, 2\\pi]$.",
        steps: [
          "Pasul 1: Calculăm derivatele parametrizării: $x'(t) = -R\\sin t, y'(t) = R\\cos t$.",
          "Pasul 2: Calculăm elementul de arc $ds$: $$ds = \\sqrt{x'(t)^2 + y'(t)^2} dt = \\sqrt{R^2 \\sin^2 t + R^2 \\cos^2 t} dt = R dt$$",
          "Pasul 3: Evaluăm funcția pe curbă: $x^2 + y^2 = R^2 \\cos^2 t + R^2 \\sin^2 t = R^2$.",
          "Pasul 4: Integrăm de la $0$ la $2\\pi$: $$\\int_C (x^2 + y^2) ds = \\int_0^{2\\pi} R^2 (R dt) = R^3 \\int_0^{2\\pi} dt = 2\\pi R^3$$"
        ],
        conclusion: "Valoarea integralei de speța I este 2π R³."
      },
      {
        title: "Câmp Conservativ și Calculul Potențialului Scalar $U(x,y)$",
        statement_latex: "Să se arate că integrala $\\int_{(0,0)}^{(1,2)} (2xy + 3) dx + (x^2 + 2y) dy$ este independentă de drum și să se calculeze valoarea ei.",
        steps: [
          "Pasul 1: Identificăm $P(x,y) = 2xy + 3$ și $Q(x,y) = x^2 + 2y$.",
          "Pasul 2: Verificăm condiția de rotor nul: $$\\frac{\\partial Q}{\\partial x} = \\frac{\\partial}{\\partial x}(x^2 + 2y) = 2x, \\qquad \\frac{\\partial P}{\\partial y} = \\frac{\\partial}{\\partial y}(2xy + 3) = 2x$$",
          "Deoarece $\\frac{\\partial Q}{\\partial x} = \\frac{\\partial P}{\\partial y}$, forma diferențială este exactă și integrala nu depinde de drum!",
          "Pasul 3: Aflăm potențialul $U(x,y)$: $$U(x,y) = \\int P dx = \\int (2xy + 3) dx = x^2 y + 3x + C(y)$$",
          "Derivăm în raport cu $y$: $\\frac{\\partial U}{\\partial y} = x^2 + C'(y) = Q(x,y) = x^2 + 2y \\implies C'(y) = 2y \\implies C(y) = y^2$.",
          "Deci potențialul scalar este $U(x,y) = x^2 y + 3x + y^2$.",
          "Pasul 4: Calculăm integrala direct prin diferența de potențial: $$I = U(1, 2) - U(0, 0) = (1^2 \\cdot 2 + 3(1) + 2^2) - 0 = 2 + 3 + 4 = 9$$"
        ],
        conclusion: "Câmpul este conservativ cu U(x,y) = x²y + 3x + y², iar integrala este exact 9."
      },
      {
        title: "Calculul Ariei Elipsei prin Formula lui Green",
        statement_latex: "Să se calculeze aria domeniului mărginit de elipsa $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ folosind formula lui Green.",
        steps: [
          "Pasul 1: Parametrizăm elipsa în sens trigonometric: $x(t) = a\\cos t, y(t) = b\\sin t, t \\in [0, 2\\pi]$.",
          "Pasul 2: Calculăm diferențialele: $dx = -a\\sin t dt, dy = b\\cos t dt$.",
          "Pasul 3: Folosim formula ariei cu Green: $\\mathcal{A} = \\frac{1}{2} \\oint_{\\partial D} x dy - y dx$.",
          "$$x dy - y dx = (a\\cos t)(b\\cos t dt) - (b\\sin t)(-a\\sin t dt) = a b (\\cos^2 t + \\sin^2 t) dt = a b dt$$",
          "Pasul 4: Integrăm: $$\\mathcal{A} = \\frac{1}{2} \\int_0^{2\\pi} ab dt = \\frac{1}{2} ab (2\\pi) = \\pi a b$$"
        ],
        conclusion: "Aria elipsei este exact A = π a b."
      },
      {
        title: "Teorema Divergenței Gauss-Ostrogradski: Fluxul pe Sferă",
        statement_latex: "Să se calculeze fluxul câmpului $\\vec{F} = (x^3, y^3, z^3)$ prin sfera unitate $x^2 + y^2 + z^2 = 1$.",
        steps: [
          "Pasul 1: Deoarece suprafața este închisă, aplicăm Teorema lui Gauss-Ostrogradski în loc de integrala de suprafață:",
          "$$\\iint_S \\vec{F} \\cdot \\vec{n} dS = \\iiint_\\Omega \\operatorname{div}\\vec{F} dV$$",
          "Pasul 2: Calculăm divergența câmpului $\\vec{F}$: $$\\operatorname{div}\\vec{F} = \\frac{\\partial}{\\partial x}(x^3) + \\frac{\\partial}{\\partial y}(y^3) + \\frac{\\partial}{\\partial z}(z^3) = 3(x^2 + y^2 + z^2)$$",
          "Pasul 3: Trecem la coordonate sferice în integrala triplă: $x^2+y^2+z^2 = r^2$, iar iacobianul este $J = r^2\\sin\\theta$:",
          "$$I = 3 \\int_0^1 r^2 \\cdot r^2 dr \\int_0^\\pi \\sin\\theta d\\theta \\int_0^{2\\pi} d\\varphi$$",
          "Pasul 4: Calculăm integralele parțiale: <br>• $\\int_0^1 r^4 dr = 1/5$.<br>• $\\int_0^\\pi \\sin\\theta d\\theta = [-\\cos\\theta]_0^\\pi = 2$.<br>• $\\int_0^{2\\pi} d\\varphi = 2\\pi$.",
          "$$I = 3 \\cdot \\frac{1}{5} \\cdot 2 \\cdot 2\\pi = \\frac{12\\pi}{5}$$"
        ],
        conclusion: "Fluxul total este exact 12π / 5."
      }
    ],
    graphic: {
      type: "green_vector_field",
      title: "Laborator Vizual: Teorema lui Green & Câmpuri Vectoriale",
      description: "Compară circulația pe contur a unui câmp rotativ (rotor nenul) cu un câmp conservativ (de gradient, rotor nul).",
      options: [
        { id: "vortex", label: "Câmp de Rotație (Vortex): F = (-y, x), Rotor ≠ 0" },
        { id: "conservative", label: "Câmp Conservativ: F = (x, y), Rotor = 0" },
        { id: "source", label: "Câmp cu Sursă (Gauss): F = (2x, 2y), Divergență > 0" },
        { id: "ellipse", label: "Circulație Green pe Elipsă: Sens Trigonometric" }
      ]
    }
  }
];

// ==========================================================================
// EVALUATOR MATEMATIC SIGUR PENTRU TESTAREA FUNCȚIILOR PERSONALIZATE
// ==========================================================================

window.safeEvalMath = function(exprStr, vars = {}) {
  if (!exprStr || typeof exprStr !== 'string') return NaN;
  let s = exprStr.trim();
  if (!s) return NaN;

  // 1. Suport pentru ecuatii cu '=': LHS = RHS -> ((LHS) - (RHS))
  if (s.includes('=')) {
    const eqParts = s.split('=');
    if (eqParts.length === 2) {
      s = '((' + eqParts[0].trim() + ') - (' + eqParts[1].trim() + '))';
    }
  }

  // 2. Prefixare minus/plus unar inainte de puteri: -x^2 sau -x**2 -> (0 - 1) * x^2
  // Previne eroarea de sintaxa din JS: "Unary operator used immediately before exponentiation expression"
  s = s.replace(/(^|[(+\-*/%,])\s*-\s*([a-zA-Z0-9_.]+|\([^()]+\))\s*(?=\^|\*\*)/g, '$1(0 - 1) * $2');
  s = s.replace(/(^|[(+\-*/%,])\s*\+\s*([a-zA-Z0-9_.]+|\([^()]+\))\s*(?=\^|\*\*)/g, '$1(1) * $2');

  // 3. Transformare puteri
  s = s.replace(/\^/g, '**');

  // 4. Multiplicare implicita pentru numere si paranteze: 2x -> 2*x, 2 x -> 2*x, )x -> )*x
  s = s.replace(/(\d)\s*([a-zA-Z(])/g, '$1*$2');
  s = s.replace(/(\))\s*([a-zA-Z\d(])/g, '$1*$2');

  // 5. Sinonime matematice
  s = s.replace(/\btg\b/gi, 'tan');
  s = s.replace(/\bctg\(([^)]+)\)/gi, '(1/tan($1))');
  s = s.replace(/\barctg\b/gi, 'atan');
  s = s.replace(/\barcsin\b/gi, 'asin');
  s = s.replace(/\barccos\b/gi, 'acos');
  s = s.replace(/\bln\b/gi, 'log');

  const factFn = (n) => {
    n = Math.round(n);
    if (n < 0 || n > 170) return Infinity;
    if (n === 0 || n === 1) return 1;
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
  };

  const allowedMathFns = ['sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'exp', 'log', 'sqrt', 'cbrt', 'abs', 'floor', 'ceil', 'round'];
  for (const fn of allowedMathFns) {
    const reg = new RegExp('\\b' + fn + '\\b(?=\\s*\\()', 'gi');
    s = s.replace(reg, 'Math.' + fn);
  }

  s = s.replace(/\bpi\b/gi, 'Math.PI');
  s = s.replace(/\be\b(?![a-zA-Z0-9_])/gi, 'Math.E');
  s = s.replace(/\bfact(?:orial)?\b(?=\s*\()/gi, '_fact');

  let prev;
  do {
    prev = s;
    s = s.replace(/(\b[a-zA-Z0-9_.]+|\([^()]+\))!/g, '_fact($1)');
  } while (s !== prev);

  // 6. Multiplicare implicita pentru variabile alaturate: xy, yx, nx, xn, n(..., x(..., y(..., etc.
  s = s.replace(/\b([xyztna-c])\s*([xyztna-c])\b/gi, '$1*$2');
  s = s.replace(/\b([xyztna-c])\s*([xyztna-c])\b/gi, '$1*$2');
  s = s.replace(/\b([xyztna-c])\s*\(/gi, '$1*(');

  const safeTokens = s.replace(/\b(Math\.(?:sin|cos|tan|asin|acos|atan|exp|log|sqrt|cbrt|abs|floor|ceil|round|PI|E)|_fact)\b/g, '')
                      .replace(/\b(x|y|z|n|t)\b/gi, '')
                      .replace(/[\d\s+\-*/%(),.><=?:|&!~]/g, '');
  if (safeTokens.length > 0) return NaN;

  try {
    const fn = new Function('x', 'y', 'z', 'n', 't', '_fact', 'return (' + s + ');');
    const val = fn(vars.x ?? 0, vars.y ?? 0, vars.z ?? 0, vars.n ?? 0, vars.t ?? 0, factFn);
    return (typeof val === 'number' && !isNaN(val)) ? val : NaN;
  } catch (e) {
    return NaN;
  }
};

// ==========================================================================
// MOTOARE DE REPREZENTARE GRAFICĂ PE CANVAS (EXEMPLE CLASICE & CUSTOM)
// ==========================================================================

window.COURSE_GRAPHICS = {
  // 1. Serii numerice: Sume parțiale S_n
  series_convergence: function(canvas, optId) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const N = 25;
    const Sn = [];
    let limitVal = 0;
    let limitLabel = '';

    if (optId === 'geom') {
      let sum = 0;
      for (let n = 1; n <= N; n++) {
        sum += Math.pow(0.5, n);
        Sn.push(sum);
      }
      limitVal = 1;
      limitLabel = 'S = 1 (Seria Geometrică)';
    } else if (optId === 'harm') {
      let sum = 0;
      for (let n = 1; n <= N; n++) {
        sum += 1 / n;
        Sn.push(sum);
      }
      limitVal = null;
      limitLabel = 'Diverge la +∞ (~ ln n)';
    } else if (optId === 'riemann2') {
      let sum = 0;
      for (let n = 1; n <= N; n++) {
        sum += 1 / (n * n);
        Sn.push(sum);
      }
      limitVal = (Math.PI * Math.PI) / 6;
      limitLabel = 'S = π²/6 ≈ 1.645 (Riemann p=2)';
    } else if (optId === 'riemann_half') {
      let sum = 0;
      for (let n = 1; n <= N; n++) {
        sum += 1 / Math.sqrt(n);
        Sn.push(sum);
      }
      limitVal = null;
      limitLabel = 'Diverge la +∞ (Riemann p=1/2)';
    } else if (optId === 'leibniz') {
      let sum = 0;
      for (let n = 1; n <= N; n++) {
        sum += (n % 2 === 1 ? 1 : -1) / n;
        Sn.push(sum);
      }
      limitVal = Math.LN2;
      limitLabel = 'S = ln(2) ≈ 0.693 (Alternată)';
    } else if (optId === 'telescopic') {
      let sum = 0;
      for (let n = 1; n <= N; n++) {
        sum += 1 / (n * (n + 1));
        Sn.push(sum);
      }
      limitVal = 1;
      limitLabel = 'S = 1 (Telescopică 1/(n(n+1)))';
    } else if (optId === 'factorial') {
      let sum = 0, fact = 1;
      for (let n = 1; n <= N; n++) {
        fact *= n;
        sum += 1 / fact;
        Sn.push(sum);
      }
      limitVal = Math.E - 1;
      limitLabel = 'S = e - 1 ≈ 1.718 (Exponențială)';
    } else {
      let sum = 0;
      for (let n = 1; n <= N; n++) {
        sum += Math.pow(0.5, n);
        Sn.push(sum);
      }
      limitVal = 1;
      limitLabel = 'S = 1 (Seria Geometrică)';
    }

    const padL = 60, padR = 40, padT = 40, padB = 40;
    const maxVal = limitVal !== null ? Math.max(...Sn, limitVal) * 1.25 : Math.max(...Sn) * 1.15;
    const minVal = Math.min(0, ...Sn);

    function mapX(n) { return padL + ((n - 1) / (N - 1)) * (W - padL - padR); }
    function mapY(v) { return H - padB - ((v - minVal) / (maxVal - minVal)) * (H - padT - padB); }

    // Axe
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, H - padB);
    ctx.lineTo(W - padR, H - padB);
    ctx.stroke();

    // Text axe
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px sans-serif';
    ctx.fillText('n (număr termeni)', W - padR - 75, H - padB + 28);
    ctx.fillText('Sₙ (suma parțială)', padL - 45, padT - 15);

    // Grila
    for (let i = 0; i <= 4; i++) {
      const v = minVal + (i / 4) * (maxVal - minVal);
      const y = mapY(v);
      ctx.strokeStyle = '#1e293b';
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(W - padR, y);
      ctx.stroke();
      ctx.fillText(v.toFixed(2), padL - 45, y + 4);
    }

    // Asimptota
    if (limitVal !== null) {
      const yLim = mapY(limitVal);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(padL, yLim);
      ctx.lineTo(W - padR, yLim);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#ef4444';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText(limitLabel, padL + 10, yLim - 6);
    } else {
      ctx.fillStyle = '#ef4444';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText(limitLabel, padL + 10, padT + 20);
    }

    // Linia sumei parțiale
    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i < N; i++) {
      const x = mapX(i + 1);
      const y = mapY(Sn[i]);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Puncte
    for (let i = 0; i < N; i++) {
      const x = mapX(i + 1);
      const y = mapY(Sn[i]);
      ctx.fillStyle = '#a5b4fc';
      ctx.beginPath();
      ctx.arc(x, y, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  },

  // 2. Șiruri de funcții f_n(x)
  function_sequence: function(canvas, nVal) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const padL = 50, padR = 40, padT = 40, padB = 40;
    const n = Math.max(1, parseInt(nVal || 2, 10));

    function mapX(x) { return padL + x * (W - padL - padR); }
    function mapY(y) { return H - padB - (y / 1.3) * (H - padT - padB); }

    // Grila si axe
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, H - padB);
    ctx.lineTo(W - padR, H - padB);
    ctx.stroke();

    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px sans-serif';
    ctx.fillText('x ∈ [0, 1]', W - padR - 50, H - padB + 25);
    ctx.fillText('y', padL - 20, padT - 10);
    ctx.fillText('0', padL - 15, H - padB + 15);
    ctx.fillText('1.0', mapX(1) - 10, H - padB + 15);
    ctx.fillText('1.0', padL - 30, mapY(1) + 4);

    // Linia punctata orizontala y = 1
    ctx.strokeStyle = '#475569';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(padL, mapY(1));
    ctx.lineTo(W - padR, mapY(1));
    ctx.stroke();
    ctx.setLineDash([]);

    // Grafic f_n(x) = 2nx / (1 + n²x²)
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    const steps = 300;
    for (let i = 0; i <= steps; i++) {
      const x = i / steps;
      const y = (2 * n * x) / (1 + n * n * x * x);
      const px = mapX(x);
      const py = mapY(y);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Punctul de maxim (1/n, 1)
    const xMax = 1 / n;
    const pMaxX = mapX(xMax);
    const pMaxY = mapY(1);
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(pMaxX, pMaxY, 5, 0, Math.PI * 2);
    ctx.fill();

    // Linie verticala din maxim spre axa ox
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(pMaxX, pMaxY);
    ctx.lineTo(pMaxX, H - padB);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#fbbf24';
    ctx.font = '11px monospace';
    ctx.fillText(`x_n = 1/${n}`, Math.min(pMaxX + 8, W - padR - 70), pMaxY + 15);

    // Text explicativ
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '12px sans-serif';
    ctx.fillText(`f_${n}(x) = 2(${n})x / (1 + ${n*n}x²)`, padL + 10, padT + 15);
    ctx.fillStyle = '#f87171';
    ctx.fillText(`sup |f_${n}(x) - 0| = 1 ≠ 0 ⇒ Convergența NU este uniformă pe [0, 1]!`, padL + 10, padT + 35);
  },

  // 3. Serii Taylor & Aproximare
  taylor_approximation: function(canvas, degVal) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const padL = 50, padR = 40, padT = 40, padB = 40;
    const deg = Math.max(1, parseInt(degVal || 3, 10));

    function mapX(x) { return padL + ((x + 2 * Math.PI) / (4 * Math.PI)) * (W - padL - padR); }
    function mapY(y) { return H / 2 - (y / 2.2) * (H / 2 - padT); }

    // Axe carteziene
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, mapY(0));
    ctx.lineTo(W - padR, mapY(0));
    ctx.moveTo(mapX(0), padT);
    ctx.lineTo(mapX(0), H - padB);
    ctx.stroke();

    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px monospace';
    ctx.fillText('-2π', mapX(-2 * Math.PI) - 8, mapY(0) + 15);
    ctx.fillText('-π', mapX(-Math.PI) - 5, mapY(0) + 15);
    ctx.fillText('0', mapX(0) + 5, mapY(0) + 15);
    ctx.fillText('π', mapX(Math.PI) - 3, mapY(0) + 15);
    ctx.fillText('2π', mapX(2 * Math.PI) - 10, mapY(0) + 15);

    // Functia reala sin(x)
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    const steps = 300;
    for (let i = 0; i <= steps; i++) {
      const x = -2 * Math.PI + (i / steps) * 4 * Math.PI;
      const y = Math.sin(x);
      const px = mapX(x);
      const py = mapY(y);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Polinomul Taylor P_deg(x) pentru sin(x)
    function taylorSin(x, maxDeg) {
      let sum = 0;
      let term = x;
      for (let k = 0; 2 * k + 1 <= maxDeg; k++) {
        if (k > 0) term = -term * x * x / ((2 * k) * (2 * k + 1));
        sum += term;
      }
      return sum;
    }

    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const x = -2 * Math.PI + (i / steps) * 4 * Math.PI;
      const y = taylorSin(x, deg);
      const px = mapX(x);
      const py = mapY(y);
      if (py >= 0 && py <= H) {
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
    }
    ctx.stroke();

    // Legenda
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText(`Polinom Taylor P_${deg}(x) vs sin(x)`, padL + 10, padT + 15);
    ctx.fillStyle = '#64748b';
    ctx.fillText('--- sin(x) real', padL + 10, padT + 32);
    ctx.fillStyle = '#10b981';
    ctx.fillText(`— Polinom Taylor de grad ${deg}`, padL + 100, padT + 32);
  },

  // 4. Calcul diferential: Curbe de nivel & Gradient
  contour_gradient: function(canvas, optId) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const cx = W / 2;
    const cy = H / 2;

    // Curbe de nivel concentrice
    ctx.lineWidth = 1;
    for (let r = 20; r <= 150; r += 25) {
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.4)';
      ctx.beginPath();
      if (optId === 'saddle') {
        // hiperbole
        ctx.arc(cx - r, cy, r * 0.8, -Math.PI / 3, Math.PI / 3);
        ctx.arc(cx + r, cy, r * 0.8, (2 * Math.PI) / 3, (4 * Math.PI) / 3);
      } else {
        // cercuri/elipse
        ctx.ellipse(cx, cy, r, r * 0.7, 0, 0, Math.PI * 2);
      }
      ctx.stroke();
    }

    // Punctul de test
    const px = cx + 70;
    const py = cy - 45;
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(px, py, 5, 0, Math.PI * 2);
    ctx.fill();

    // Vectorul gradient perpendicular pe curba de nivel
    const gx = 55;
    const gy = -35;
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + gx, py + gy);
    ctx.stroke();

    // Varf sageata gradient
    const angle = Math.atan2(gy, gx);
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(px + gx, py + gy);
    ctx.lineTo(px + gx - 10 * Math.cos(angle - Math.PI / 6), py + gy - 10 * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(px + gx - 10 * Math.cos(angle + Math.PI / 6), py + gy - 10 * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();

    // Text explicativ
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('Vector Gradient ∇f (Albastru) ⊥ Curba de Nivel (Violet)', 20, 25);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px sans-serif';
    ctx.fillText('Gradientul indică drumul de urcare cu panta maximă!', 20, 42);
  },

  // 5. Extreme & Multiplicatorul Lagrange
  lagrange_visualization: function(canvas, cParam) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const cx = W / 2;
    const cy = H / 2;
    const c = (cParam || 10) / 10;

    // Curbe de nivel ale functiei z = x^2 + y^2
    ctx.strokeStyle = 'rgba(129, 140, 248, 0.35)';
    ctx.lineWidth = 1;
    for (let r = 25; r <= 150; r += 25) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Dreapta de constrangere x + y = c
    const dOffset = c * 70;
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx + dOffset - 180, cy - dOffset - 180);
    ctx.lineTo(cx + dOffset + 180, cy - dOffset + 180);
    ctx.stroke();

    // Punctul de tangenta (extrem conditionat)
    const tX = cx + dOffset / 2;
    const tY = cy - dOffset / 2;
    const tR = Math.hypot(tX - cx, tY - cy);

    // Curba tangenta
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, tR, 0, Math.PI * 2);
    ctx.stroke();

    // Punct
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(tX, tY, 5, 0, Math.PI * 2);
    ctx.fill();

    // Text
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText(`Constrângere: x + y = ${c.toFixed(1)}`, 20, 25);
    ctx.fillStyle = '#10b981';
    ctx.fillText('Punct de Tangență (∇f coliniar cu ∇g) ⇒ Extrem Condiționat', 20, 42);
  },

  // 6. Integrale improprii: Comportamentul lui 1/x^p
  improper_integral: function(canvas, pParam) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const padL = 50, padR = 40, padT = 50, padB = 40;
    const p = (pParam || 15) / 10;

    function mapX(x) { return padL + ((x - 1) / 9) * (W - padL - padR); }
    function mapY(y) { return H - padB - (Math.min(1.2, y) / 1.25) * (H - padT - padB); }

    // Axe
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, H - padB);
    ctx.lineTo(W - padR, H - padB);
    ctx.stroke();

    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px monospace';
    ctx.fillText('x=1', padL - 10, H - padB + 15);
    ctx.fillText('x=10', W - padR - 15, H - padB + 15);
    ctx.fillText('1.0', padL - 25, mapY(1) + 4);

    // Suprafata hasurata
    ctx.fillStyle = p > 1 ? 'rgba(16, 185, 129, 0.25)' : 'rgba(239, 68, 68, 0.25)';
    ctx.beginPath();
    ctx.moveTo(mapX(1), mapY(0));
    const steps = 200;
    for (let i = 0; i <= steps; i++) {
      const x = 1 + (i / steps) * 9;
      const y = Math.pow(x, -p);
      ctx.lineTo(mapX(x), mapY(y));
    }
    ctx.lineTo(mapX(10), mapY(0));
    ctx.closePath();
    ctx.fill();

    // Curba
    ctx.strokeStyle = p > 1 ? '#10b981' : '#ef4444';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const x = 1 + (i / steps) * 9;
      const y = Math.pow(x, -p);
      const px = mapX(x);
      const py = mapY(y);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Verdict
    ctx.font = 'bold 12px sans-serif';
    if (p > 1) {
      const val = (1 / (p - 1)).toFixed(3);
      ctx.fillStyle = '#10b981';
      ctx.fillText(`p = ${p.toFixed(1)} > 1 ⇒ CONVERGENTĂ! Aria totală pe [1, ∞) = 1/(p-1) = ${val}`, padL + 10, padT - 15);
    } else {
      ctx.fillStyle = '#ef4444';
      ctx.fillText(`p = ${p.toFixed(1)} ≤ 1 ⇒ DIVERGENTĂ! Aria pe [1, ∞) este INFINITĂ!`, padL + 10, padT - 15);
    }
  },

  // 7. Formule integrale & Teorema lui Green
  green_vector_field: function(canvas, optId) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const cx = W / 2;
    const cy = H / 2;

    // Camp de vectori
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1;
    for (let x = -180; x <= 180; x += 36) {
      for (let y = -120; y <= 120; y += 36) {
        if (Math.abs(x) < 5 && Math.abs(y) < 5) continue;
        const px = cx + x;
        const py = cy - y;
        let vx, vy;
        if (optId === 'conservative') {
          vx = x * 0.12;
          vy = y * 0.12;
        } else if (optId === 'source') {
          vx = x * 0.2;
          vy = y * 0.2;
        } else {
          // vortex F = (-y, x)
          vx = -y * 0.12;
          vy = x * 0.12;
        }
        const len = Math.hypot(vx, vy);
        if (len < 1) continue;
        const ux = (vx / len) * 12;
        const uy = (vy / len) * 12;

        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + ux, py - uy);
        ctx.stroke();
      }
    }

    // Contur orientat
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 3;
    ctx.beginPath();
    if (optId === 'ellipse') {
      ctx.ellipse(cx, cy, 140, 80, 0, 0, Math.PI * 2);
    } else {
      ctx.arc(cx, cy, 100, 0, Math.PI * 2);
    }
    ctx.stroke();

    // Sageti sens trigonometric
    const arrowAngles = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2];
    ctx.fillStyle = '#10b981';
    arrowAngles.forEach(ang => {
      const rx = optId === 'ellipse' ? 140 : 100;
      const ry = optId === 'ellipse' ? 80 : 100;
      const px = cx + rx * Math.cos(ang);
      const py = cy - ry * Math.sin(ang);
      ctx.beginPath();
      ctx.arc(px, py, 4, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('Circulația Câmpului pe Contur Închis ∮ (P dx + Q dy)', 20, 25);
  },

  // 8. LABORATOR VIZUAL PERSONALIZAT: TESTEAZĂ PROPRIA TA FUNCȚIE / SERIE
  plot_custom_math: function(canvas, config = {}) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Fundal dark gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, '#090d16');
    bgGrad.addColorStop(1, '#020617');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    const mode = config.mode || 'function'; // 'function', 'deriv', 'integral', 'implicit', 'surface', sau 'series'
    const expr = (config.expr || (mode === 'series' ? '1/n^2' : (mode === 'surface' ? 'x^2 + y^2' : (mode === 'implicit' ? 'x^2 + y^2 = 9' : (mode === 'integral' ? 'x^2' : (mode === 'deriv' ? 'sin(x)' : 'sin(x)/x')))))).trim();
    const padL = 55, padR = 30, padT = (mode === 'series' ? 68 : 35), padB = (mode === 'series' ? 46 : 40);

    const isImplicit = mode === 'implicit' || expr.includes('=');
    const isSurface = !isImplicit && (mode === 'surface');

    if (mode === 'series') {
      const N = Math.max(5, Math.min(100, parseInt(config.N || 25, 10)));
      const startN = (config.seriesStartN === 0) ? 0 : 1;
      const endN = startN + N - 1;

      const hasN = /\bn\b/i.test(expr);
      const hasX = /\bx\b/i.test(expr);
      const xVal = (typeof config.seriesX === 'number' && !isNaN(config.seriesX)) ? config.seriesX : 0.0;

      const terms = [];
      const partialSums = [];
      let runningSum = 0;
      let hasSingularity = false;
      let singularityK = null;

      for (let k = startN; k <= endN; k++) {
        let vars;
        if (hasN && hasX) {
          vars = { n: k, x: xVal };
        } else if (hasN && !hasX) {
          vars = { n: k, x: 0 };
        } else if (!hasN && hasX) {
          // Utilizatorul a scris x ca index de sumare (ex: 1/x^2)
          vars = { n: k, x: k };
        } else {
          vars = { n: k, x: k };
        }

        let ak = window.safeEvalMath(expr, vars);
        if (isNaN(ak) || !isFinite(ak)) {
          if (!hasSingularity) {
            hasSingularity = true;
            singularityK = k;
          }
          terms.push(NaN);
          partialSums.push(NaN);
        } else {
          terms.push(ak);
          if (!hasSingularity) {
            runningSum += ak;
            partialSums.push(runningSum);
          } else {
            partialSums.push(NaN);
          }
        }
      }

      const finiteTerms = terms.filter(v => typeof v === 'number' && isFinite(v));
      const finiteSums = partialSums.filter(v => typeof v === 'number' && isFinite(v));

      if (finiteTerms.length === 0) {
        ctx.fillStyle = '#f87171';
        ctx.font = 'bold 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`⚠️ Termenii seriei nu pot fi calculați (singularitate / împărțire la zero la toți termenii).`, W / 2, H / 2 - 10);
        if (hasX && hasN) {
          ctx.fillStyle = '#94a3b8';
          ctx.font = '11px sans-serif';
          ctx.fillText(`Încearcă să schimbi valoarea parametrului x (valoarea curentă: x = ${xVal.toFixed(2)}).`, W / 2, H / 2 + 15);
        }
        ctx.textAlign = 'left';
        return;
      }

      // Calcul domenii Y robust
      let maxVal = Math.max(0.5, ...finiteSums, ...finiteTerms);
      let minVal = Math.min(-0.2, ...finiteSums, ...finiteTerms);

      // Protectie impotriva exploziei spre infinit (cap grafic)
      const isDivergingHuge = Math.abs(maxVal) > 1e7 || Math.abs(minVal) > 1e7;
      if (isDivergingHuge) {
        maxVal = Math.min(1e5, maxVal);
        minVal = Math.max(-1e5, minVal);
      }

      const ySpan = (maxVal - minVal) || 1;
      const effMin = minVal - 0.12 * ySpan;
      const effMax = maxVal + 0.18 * ySpan;

      const mapX = (idx) => padL + (idx / Math.max(1, N - 1)) * (W - padL - padR);
      const mapY = (v) => {
        if (typeof v !== 'number' || !isFinite(v)) return NaN;
        return H - padB - ((v - effMin) / (effMax - effMin)) * (H - padT - padB);
      };

      // Grilă orizontală
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      for (let i = 0; i <= 5; i++) {
        const v = effMin + (i / 5) * (effMax - effMin);
        const y = mapY(v);
        if (isNaN(y)) continue;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(W - padR, y);
        ctx.stroke();
        ctx.fillStyle = '#64748b';
        ctx.font = '10px monospace';
        const labelText = Math.abs(v) >= 1000 ? v.toExponential(1) : v.toFixed(2);
        ctx.fillText(labelText, padL - 46, y + 3);
      }

      // Axe
      const yZero = mapY(0);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      const axisY = (!isNaN(yZero) && yZero >= padT && yZero <= H - padB) ? yZero : H - padB;
      ctx.moveTo(padL, axisY);
      ctx.lineTo(W - padR, axisY);
      ctx.moveTo(padL, padT);
      ctx.lineTo(padL, H - padB);
      ctx.stroke();

      // Grilă și gradații discrete pe axa X (n) - fără suprapuneri de etichete
      ctx.textAlign = 'center';
      ctx.fillStyle = '#94a3b8';
      ctx.font = '10px monospace';
      const stepN = N <= 12 ? 1 : (N <= 25 ? 2 : (N <= 50 ? 5 : 10));
      const chosenTicks = [];

      for (let idx = 0; idx < N; idx++) {
        const currentK = startN + idx;
        const isFirst = (idx === 0);
        const isLast = (idx === N - 1);
        const isStep = (currentK % stepN === 0);

        if (isFirst || isLast || isStep) {
          const x = mapX(idx);
          if (chosenTicks.length > 0) {
            const prev = chosenTicks[chosenTicks.length - 1];
            if (x - prev.x < 36) {
              if (isLast && !prev.isFirst) {
                chosenTicks.pop(); // Înlocuim penultimul tick cu ultimul tick (N) ca să nu se lipească
              } else if (!isLast) {
                continue; // Sărim acest tick dacă e prea înghesuit
              }
            }
          }
          chosenTicks.push({ x, k: currentK, isFirst, isLast });
        }
      }

      chosenTicks.forEach(t => {
        ctx.beginPath();
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1;
        ctx.moveTo(t.x, axisY - 3);
        ctx.lineTo(t.x, axisY + 3);
        ctx.stroke();
        ctx.fillText(`n=${t.k}`, t.x, H - padB + 14);
      });
      ctx.textAlign = 'left';

      // Termenii individuali a_k (tije verticale și puncte azurii)
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
      ctx.lineWidth = 1;
      for (let idx = 0; idx < N; idx++) {
        const x = mapX(idx);
        const val = terms[idx];
        if (isNaN(val)) {
          // Marcator de singularitate (X roșu)
          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(x - 3, axisY - 3);
          ctx.lineTo(x + 3, axisY + 3);
          ctx.moveTo(x + 3, axisY - 3);
          ctx.lineTo(x - 3, axisY + 3);
          ctx.stroke();
          continue;
        }
        const yA = mapY(val);
        if (isNaN(yA)) continue;

        ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, axisY);
        ctx.lineTo(x, yA);
        ctx.stroke();

        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(x, yA, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Curba sumei parțiale S_n (indigo)
      ctx.strokeStyle = '#818cf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      let firstPoint = true;
      for (let idx = 0; idx < N; idx++) {
        const val = partialSums[idx];
        if (isNaN(val)) break; // Oprim linia dacă s-a atins o singularitate
        const x = mapX(idx);
        const yS = mapY(val);
        if (isNaN(yS)) continue;
        if (firstPoint) {
          ctx.moveTo(x, yS);
          firstPoint = false;
        } else {
          ctx.lineTo(x, yS);
        }
      }
      ctx.stroke();

      // Puncte pe S_n
      const lastValidIdx = finiteSums.length - 1;
      for (let idx = 0; idx <= lastValidIdx; idx++) {
        const val = partialSums[idx];
        const x = mapX(idx);
        const yS = mapY(val);
        if (isNaN(yS)) continue;
        const isLast = (idx === lastValidIdx);
        ctx.fillStyle = isLast ? '#fbbf24' : '#6366f1';
        ctx.beginPath();
        ctx.arc(x, yS, isLast ? 5 : 3, 0, Math.PI * 2);
        ctx.fill();
        if (isLast) {
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }

      // Info header curat, aerisit și fără suprapuneri
      const lastValidN = startN + lastValidIdx;
      const lastTerm = (lastValidIdx >= 0) ? terms[lastValidIdx] : NaN;
      const lastSum = (lastValidIdx >= 0) ? partialSums[lastValidIdx] : NaN;

      const termTxt = isFinite(lastTerm) ? (Math.abs(lastTerm) >= 1000 ? lastTerm.toExponential(2) : lastTerm.toFixed(4)) : 'Nedefinit';
      const sumTxt = isFinite(lastSum) ? (Math.abs(lastSum) >= 10000 ? lastSum.toExponential(2) : lastSum.toFixed(4)) : 'Nedefinit';

      // RÂNDUL 1 (Y = 20): Titlu stânga și ultimul termen dreapta
      ctx.textAlign = 'left';
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 12px sans-serif';

      let displayExpr = expr;
      const maxTitleChars = (W >= 700) ? 44 : 32;
      if (displayExpr.length > maxTitleChars) {
        displayExpr = displayExpr.slice(0, maxTitleChars - 3) + '...';
      }
      let titleStr = `Serie: a de n = ${displayExpr}`;
      if (hasN && hasX) {
        titleStr += `  [la x = ${xVal.toFixed(2)}]`;
      }
      ctx.fillText(titleStr, padL, 20);

      // Dreapta Rândul 1 (Y = 20): Termenul a de N aliniat la dreapta
      ctx.textAlign = 'right';
      ctx.font = 'bold 11px monospace';
      ctx.fillStyle = '#38bdf8';
      ctx.fillText(`a de ${lastValidN} = ${termTxt}`, W - padR, 20);

      // RÂNDUL 2 (Y = 40): Legendă vizuală stânga și Suma S de N dreapta
      ctx.textAlign = 'left';
      ctx.font = '11px sans-serif';

      // Bulină albastră + text "a de n (termeni)"
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(padL + 4, 37, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('Puncte albastre: a de n (termen)', padL + 14, 40);

      // Linie violet + text "S de n (sumă parțială)"
      const legX2 = (W >= 700) ? (padL + 210) : (padL + 185);
      ctx.strokeStyle = '#818cf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(legX2, 37);
      ctx.lineTo(legX2 + 16, 37);
      ctx.stroke();
      ctx.fillStyle = '#818cf8';
      ctx.beginPath();
      ctx.arc(legX2 + 8, 37, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('Linie violet: S de n (sumă)', legX2 + 22, 40);

      // Dreapta Rândul 2 (Y = 40): Suma cumulată S de N aliniată la dreapta
      ctx.textAlign = 'right';
      ctx.font = 'bold 11px monospace';
      ctx.fillStyle = '#fbbf24';
      ctx.fillText(`S de ${lastValidN} = ${sumTxt}`, W - padR, 40);
      ctx.textAlign = 'left';

      // Diagnostic riguros matematic jos
      ctx.font = 'bold 11px sans-serif';
      if (hasSingularity) {
        ctx.fillStyle = '#f87171';
        ctx.fillText(`⚠️ Singularitate la n = ${singularityK}: termenul este nedefinit (ex: numitor zero în x = ${xVal.toFixed(2)})!`, padL, H - 12);
      } else if (isDivergingHuge || (!isFinite(lastTerm)) || Math.abs(lastTerm) > 0.05) {
        ctx.fillStyle = '#f87171';
        const absValStr = Math.abs(lastTerm) >= 1000 ? lastTerm.toExponential(2) : Math.abs(lastTerm).toFixed(4);
        ctx.fillText(`⚠️ Limita termenului a de n ≠ 0 (|a de ${lastValidN}| ≈ ${absValStr}) ⇒ Seria DIVERGE (Condiția Necesară nu este îndeplinită)!`, padL, H - 12);
      } else {
        // Verificăm dacă termenii alternează ca semn
        let isAlternating = true;
        for (let i = 0; i < Math.min(5, finiteTerms.length - 1); i++) {
          if (finiteTerms[i] * finiteTerms[i + 1] >= 0) {
            isAlternating = false;
            break;
          }
        }

        // Verificăm dacă sumele parțiale s-au stabilizat
        const sumDiff = (finiteSums.length >= 2) ? Math.abs(finiteSums[finiteSums.length - 1] - finiteSums[finiteSums.length - 2]) : 1;
        const isStabilized = Math.abs(lastTerm) < 0.005 && sumDiff < 0.005;

        if (isAlternating && Math.abs(lastTerm) < 0.02) {
          ctx.fillStyle = '#34d399';
          ctx.fillText(`✨ Serie alternantă (Criteriul lui Leibniz): |a de n| descrește spre 0 ⇒ Seria CONVERGE la S ≈ ${lastSum.toFixed(4)}.`, padL, H - 12);
        } else if (isStabilized) {
          ctx.fillStyle = '#34d399';
          ctx.fillText(`✨ Seria pare convergentă: termenii tind rapid la 0 (|a de ${lastValidN}| < 0.005), iar sumele parțiale se stabilizează la S ≈ ${lastSum.toFixed(4)}.`, padL, H - 12);
        } else {
          ctx.fillStyle = '#fbbf24';
          ctx.fillText(`ℹ️ Termenul scade lent (a de ${lastValidN} ≈ ${lastTerm.toFixed(4)}). Atenție: lim a de n = 0 este doar condiție NECESARĂ (nu suficientă). Suma curentă S de ${lastValidN} = ${lastSum.toFixed(4)}.`, padL, H - 12);
        }
      }

    } else if (isImplicit) {
      // Mod: Curbă 2D / Ecuație Carteziană Implicită F(x, y) = 0 (Cerc, Elipsă, Lemniscată, Hiperbolă)
      const impRange = Math.max(0.5, Math.min(25, parseFloat(config.implicitRange || config.xRange || 2.5)));
      const cx = W / 2;
      const cy = H / 2;
      const scale = Math.min(W - 80, H - 70) / (2 * impRange);

      const mapX = (x) => cx + x * scale;
      const mapY = (y) => cy - y * scale;

      // Grilă carteziană 2D
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      const step = impRange <= 3 ? 0.5 : (impRange <= 7 ? 1.0 : 2.0);
      for (let v = -impRange; v <= impRange; v += step) {
        ctx.beginPath();
        ctx.moveTo(mapX(v), mapY(-impRange));
        ctx.lineTo(mapX(v), mapY(impRange));
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(mapX(-impRange), mapY(v));
        ctx.lineTo(mapX(impRange), mapY(v));
        ctx.stroke();

        ctx.fillStyle = '#64748b';
        ctx.font = '10px monospace';
        if (Math.abs(v) > 1e-4) {
          ctx.fillText(v.toFixed(1), mapX(v) - 8, cy + 14);
          ctx.fillText(v.toFixed(1), cx + 6, mapY(v) + 3);
        }
      }

      // Axe principale Ox și Oy
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(mapX(-impRange), cy);
      ctx.lineTo(mapX(impRange), cy);
      ctx.moveTo(cx, mapY(-impRange));
      ctx.lineTo(cx, mapY(impRange));
      ctx.stroke();

      // Etichete axe
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 11px monospace';
      ctx.fillText('X', mapX(impRange) - 15, cy - 8);
      ctx.fillText('Y', cx + 8, mapY(impRange) + 15);
      ctx.fillText('0', cx - 12, cy + 14);

      // Evaluare pe grilă N x N
      const N = 220;
      const grid = [];
      const dx = (2 * impRange) / N;
      const dy = (2 * impRange) / N;

      for (let i = 0; i <= N; i++) {
        const row = [];
        const x = -impRange + i * dx;
        for (let j = 0; j <= N; j++) {
          const y = -impRange + j * dy;
          let v = window.safeEvalMath(expr, { x, y });
          if (isNaN(v) || !isFinite(v)) v = 1e6;
          row.push(v);
        }
        grid.push(row);
      }

      // Stil culori pentru curba implicita 2D
      const exprLow = expr.toLowerCase();
      const isHeart = exprLow.includes('x^2') && (exprLow.includes('y^3') || exprLow.includes('y**3'));
      const strokeColor = isHeart ? '#f43f5e' : '#38bdf8';
      const fillColor = isHeart ? 'rgba(244, 63, 94, 0.15)' : 'rgba(56, 189, 248, 0.10)';

      // Umplere interior contur F(x, y) < 0
      ctx.fillStyle = fillColor;
      for (let i = 0; i < N; i++) {
        const x0 = -impRange + i * dx;
        for (let j = 0; j < N; j++) {
          const y0 = -impRange + j * dy;
          if (grid[i][j] < 0) {
            ctx.fillRect(mapX(x0), mapY(y0 + dy), dx * scale + 0.5, dy * scale + 0.5);
          }
        }
      }

      // Marching Squares pentru trasare contur de nivel 0
      ctx.save();
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 2.8;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.shadowColor = isHeart ? 'rgba(244, 63, 94, 0.6)' : 'rgba(56, 189, 248, 0.5)';
      ctx.shadowBlur = 6;
      ctx.beginPath();

      let segCount = 0;
      for (let i = 0; i < N; i++) {
        const x0 = -impRange + i * dx;
        const x1 = x0 + dx;
        for (let j = 0; j < N; j++) {
          const y0 = -impRange + j * dy;
          const y1 = y0 + dy;

          const v0 = grid[i][j];
          const v1 = grid[i+1][j];
          const v2 = grid[i+1][j+1];
          const v3 = grid[i][j+1];

          let mask = 0;
          if (v0 > 0) mask |= 1;
          if (v1 > 0) mask |= 2;
          if (v2 > 0) mask |= 4;
          if (v3 > 0) mask |= 8;

          if (mask === 0 || mask === 15) continue;

          function interp(va, vb, a, b) {
            if (Math.abs(vb - va) < 1e-12) return (a + b) / 2;
            return a + (-va / (vb - va)) * (b - a);
          }

          const bPt = { x: interp(v0, v1, x0, x1), y: y0 };
          const rPt = { x: x1, y: interp(v1, v2, y0, y1) };
          const tPt = { x: interp(v3, v2, x0, x1), y: y1 };
          const lPt = { x: x0, y: interp(v0, v3, y0, y1) };

          function line(p1, p2) {
            ctx.moveTo(mapX(p1.x), mapY(p1.y));
            ctx.lineTo(mapX(p2.x), mapY(p2.y));
            segCount++;
          }

          switch (mask) {
            case 1: case 14: line(lPt, bPt); break;
            case 2: case 13: line(bPt, rPt); break;
            case 3: case 12: line(lPt, rPt); break;
            case 4: case 11: line(rPt, tPt); break;
            case 5: line(lPt, tPt); line(bPt, rPt); break;
            case 6: case 9:  line(bPt, tPt); break;
            case 7: case 8:  line(lPt, tPt); break;
            case 10: line(lPt, bPt); line(tPt, rPt); break;
          }
        }
      }
      ctx.stroke();
      ctx.restore();

      // Header info
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 12px sans-serif';
      const titlePrefix = isHeart ? 'Inimă Carteziană: ' : 'Curbă 2D / Ecuație Implicită: ';
      ctx.fillText(`${titlePrefix}${expr}`, 25, 20);

      ctx.font = '11px monospace';
      ctx.fillStyle = strokeColor;
      ctx.fillText(isHeart ? 'Inimă Carteziană' : 'F(x, y) = 0', W - 170, 20);

      ctx.fillStyle = '#94a3b8';
      ctx.fillText(`Domeniu x, y ∈ [±${impRange.toFixed(1)}] | ${segCount} segmente contur calculate`, 25, H - 10);
      ctx.fillStyle = '#34d399';
      ctx.fillText(`Plan Cartezian 2D (Scală 1:1 Isotropă)`, W - 250, H - 10);

    } else if (isSurface) {
      // Mod: Suprafață 3D z = f(x, y) cu POV cameră complet interactiv (Rotire, Înclinație, Zoom, Pan)
      const sRange = Math.max(1, Math.min(10, parseFloat(config.surfaceRange || config.xRange || 3)));
      const rotDeg = parseFloat(config.surfaceRot ?? 35);
      const rotRad = (rotDeg * Math.PI) / 180;
      const tiltDeg = parseFloat(config.surfaceTilt ?? 32);
      const tiltRad = (tiltDeg * Math.PI) / 180;
      const zoom = Math.max(0.4, Math.min(4.0, parseFloat(config.surfaceZoom ?? 1.0)));
      const panX = parseFloat(config.surfacePanX ?? 0);
      const panY = parseFloat(config.surfacePanY ?? 0);
      const showShaded = config.surfaceShaded !== false;
      const nVal = parseFloat(config.nVal || 1);

      const cosA = Math.cos(rotRad);
      const sinA = Math.sin(rotRad);
      const cosB = Math.cos(tiltRad);
      const sinB = Math.sin(tiltRad);

      const gridRes = 24; // Retea 25x25 puncte (576 suprafete / poligoane)
      const grid = [];
      let zMin = Infinity;
      let zMax = -Infinity;

      for (let i = 0; i <= gridRes; i++) {
        const row = [];
        const u = -sRange + (i / gridRes) * (2 * sRange); // x
        for (let j = 0; j <= gridRes; j++) {
          const v = -sRange + (j / gridRes) * (2 * sRange); // y
          let z = window.safeEvalMath(expr, { x: u, y: v, n: nVal, t: u });
          if (isNaN(z) || !isFinite(z)) z = 0;
          z = Math.max(-15, Math.min(15, z));
          if (z < zMin) zMin = z;
          if (z > zMax) zMax = z;
          row.push({ x: u, y: v, z });
        }
        grid.push(row);
      }

      if (!isFinite(zMin) || !isFinite(zMax) || zMin === zMax) {
        zMin = -2;
        zMax = 2;
      }
      const zSpan = (zMax - zMin) || 1;

      const cx = W / 2 + panX;
      const cy = H / 2 + 10 + panY;
      const scaleXY = Math.min(W, H) * 0.38 * zoom;
      const scaleZ = Math.min(W, H) * 0.28 * zoom;

      function project(x, y, z) {
        const normX = x / sRange;
        const normY = y / sRange;
        const normZ = (z - (zMin + zMax) / 2) / (zSpan / 2);
        const clampedNormZ = Math.max(-2.5, Math.min(2.5, normZ));

        // Rotație Azimut (Yaw) în planul orizontal în jurul axei Z
        const rx = normX * cosA - normY * sinA;
        const ry = normX * sinA + normY * cosA;

        // Proiecție Cameră cu Înclinație Verticală (Pitch / Tilt)
        const px = cx + rx * scaleXY;
        const py = cy + (ry * sinB - clampedNormZ * cosB) * scaleZ;
        // Distanța depth de-a lungul axei de privire a camerei
        const depth = ry * cosB - clampedNormZ * sinB;
        const valid = !isNaN(px) && !isNaN(py) && isFinite(px) && isFinite(py);
        return { px, py, depth, z, valid };
      }

      const projGrid = grid.map(row => row.map(pt => project(pt.x, pt.y, pt.z)));

      function getZColor(z, alpha = 0.85) {
        const t = Math.max(0, Math.min(1, (z - zMin) / zSpan));
        if (t < 0.5) {
          const lt = t * 2;
          const r = Math.round(99 + (6 - 99) * lt);
          const g = Math.round(102 + (182 - 102) * lt);
          const b = Math.round(241 + (212 - 241) * lt);
          return `rgba(${r}, ${g}, ${b}, ${alpha})`;
        } else {
          const lt = (t - 0.5) * 2;
          const r = Math.round(6 + (251 - 6) * lt);
          const g = Math.round(182 + (191 - 182) * lt);
          const b = Math.round(212 + (36 - 212) * lt);
          return `rgba(${r}, ${g}, ${b}, ${alpha})`;
        }
      }

      // Axe 3D de referință rotite în spațiu
      const oPt = project(0, 0, 0);
      const xPt = project(sRange * 1.15, 0, 0);
      const yPt = project(0, sRange * 1.15, 0);
      const zPosVal = zMax > 0 ? zMax * 1.15 : sRange * 0.8;
      const zNegVal = zMin < 0 ? zMin * 1.15 : -sRange * 0.8;
      const zPt = project(0, 0, zPosVal);
      const xNegPt = project(-sRange * 1.15, 0, 0);
      const yNegPt = project(0, -sRange * 1.15, 0);
      const zNegPt = project(0, 0, zNegVal);

      // Axe negative (linii punctate discrete)
      ctx.save();
      ctx.setLineDash([3, 4]);
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      if (oPt.valid && xNegPt.valid) {
        ctx.beginPath(); ctx.moveTo(oPt.px, oPt.py); ctx.lineTo(xNegPt.px, xNegPt.py); ctx.stroke();
      }
      if (oPt.valid && yNegPt.valid) {
        ctx.beginPath(); ctx.moveTo(oPt.px, oPt.py); ctx.lineTo(yNegPt.px, yNegPt.py); ctx.stroke();
      }
      if (oPt.valid && zNegPt.valid) {
        ctx.beginPath(); ctx.moveTo(oPt.px, oPt.py); ctx.lineTo(zNegPt.px, zNegPt.py); ctx.stroke();
      }
      ctx.restore();

      // Construire poligoane/fețe 3D pentru algoritmul Painter (sortare adâncime)
      const quads = [];
      for (let i = 0; i < gridRes; i++) {
        for (let j = 0; j < gridRes; j++) {
          const p00 = projGrid[i][j];
          const p10 = projGrid[i + 1][j];
          const p11 = projGrid[i + 1][j + 1];
          const p01 = projGrid[i][j + 1];
          if (!p00.valid || !p10.valid || !p11.valid || !p01.valid) continue;

          const avgDepth = (p00.depth + p10.depth + p11.depth + p01.depth) / 4;
          const avgZ = (p00.z + p10.z + p11.z + p01.z) / 4;
          quads.push({ p00, p10, p11, p01, avgDepth, avgZ });
        }
      }

      // Sortare Painter: de la cel mai depărtat (depth cel mai mare) la cel mai apropiat (depth cel mai mic)
      quads.sort((a, b) => b.avgDepth - a.avgDepth);

      // Randare fețe / rețea 3D
      if (showShaded) {
        ctx.lineWidth = 0.75;
        for (let q = 0; q < quads.length; q++) {
          const quad = quads[q];
          ctx.beginPath();
          ctx.moveTo(quad.p00.px, quad.p00.py);
          ctx.lineTo(quad.p10.px, quad.p10.py);
          ctx.lineTo(quad.p11.px, quad.p11.py);
          ctx.lineTo(quad.p01.px, quad.p01.py);
          ctx.closePath();

          ctx.fillStyle = getZColor(quad.avgZ, 0.45);
          ctx.fill();

          ctx.strokeStyle = getZColor(quad.avgZ, 0.75);
          ctx.stroke();
        }
      } else {
        // Doar schelet wireframe
        ctx.lineWidth = 1.0;
        for (let q = 0; q < quads.length; q++) {
          const quad = quads[q];
          ctx.beginPath();
          ctx.moveTo(quad.p00.px, quad.p00.py);
          ctx.lineTo(quad.p10.px, quad.p10.py);
          ctx.lineTo(quad.p11.px, quad.p11.py);
          ctx.lineTo(quad.p01.px, quad.p01.py);
          ctx.closePath();
          ctx.strokeStyle = getZColor(quad.avgZ, 0.75);
          ctx.stroke();
        }
      }

      // Noduri iluminate pe punctele de rețea principale
      for (let i = 0; i <= gridRes; i += 3) {
        for (let j = 0; j <= gridRes; j += 3) {
          const p = projGrid[i][j];
          if (!p.valid) continue;
          ctx.fillStyle = getZColor(p.z, 0.95);
          ctx.beginPath();
          ctx.arc(p.px, p.py, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Axe pozitive 3D trasate peste fundal cu indicatori clari
      ctx.lineWidth = 2.0;
      if (oPt.valid && xPt.valid) {
        ctx.strokeStyle = 'rgba(244, 63, 94, 0.85)';
        ctx.beginPath(); ctx.moveTo(oPt.px, oPt.py); ctx.lineTo(xPt.px, xPt.py); ctx.stroke();
        ctx.fillStyle = '#f43f5e';
        ctx.font = 'bold 11px monospace';
        ctx.fillText('+X', xPt.px + 4, xPt.py - 2);
      }

      if (oPt.valid && yPt.valid) {
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.85)';
        ctx.beginPath(); ctx.moveTo(oPt.px, oPt.py); ctx.lineTo(yPt.px, yPt.py); ctx.stroke();
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 11px monospace';
        ctx.fillText('+Y', yPt.px + 4, yPt.py - 2);
      }

      if (oPt.valid && zPt.valid) {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.9)';
        ctx.beginPath(); ctx.moveTo(oPt.px, oPt.py); ctx.lineTo(zPt.px, zPt.py); ctx.stroke();
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 11px monospace';
        ctx.fillText('+Z', zPt.px + 4, zPt.py - 2);
      }

      // Mini-Gizmo 3D (Compass de orientare a camerei) în colțul din dreapta-sus
      const gX = W - 42;
      const gY = 48;
      const gR = 24;

      ctx.save();
      // Fundal disc mini-gizmo
      ctx.fillStyle = 'rgba(15, 23, 42, 0.75)';
      ctx.strokeStyle = 'rgba(51, 65, 85, 0.7)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(gX, gY, gR + 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      function projectGizmo(gx, gy, gz) {
        const grx = gx * cosA - gy * sinA;
        const gry = gx * sinA + gy * cosA;
        const gpx = gX + grx * gR;
        const gpy = gY + (gry * sinB - gz * cosB) * gR;
        return { px: gpx, py: gpy };
      }

      const gO = { px: gX, py: gY };
      const gXEnd = projectGizmo(1, 0, 0);
      const gYEnd = projectGizmo(0, 1, 0);
      const gZEnd = projectGizmo(0, 0, 1);

      // Gizmo X
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(gO.px, gO.py); ctx.lineTo(gXEnd.px, gXEnd.py); ctx.stroke();
      ctx.fillStyle = '#f43f5e';
      ctx.font = 'bold 9px monospace';
      ctx.fillText('X', gXEnd.px - 3, gXEnd.py + 3);

      // Gizmo Y
      ctx.strokeStyle = '#10b981';
      ctx.beginPath(); ctx.moveTo(gO.px, gO.py); ctx.lineTo(gYEnd.px, gYEnd.py); ctx.stroke();
      ctx.fillStyle = '#10b981';
      ctx.fillText('Y', gYEnd.px - 3, gYEnd.py + 3);

      // Gizmo Z
      ctx.strokeStyle = '#38bdf8';
      ctx.beginPath(); ctx.moveTo(gO.px, gO.py); ctx.lineTo(gZEnd.px, gZEnd.py); ctx.stroke();
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('Z', gZEnd.px - 3, gZEnd.py + 3);

      ctx.restore();

      // Header info
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText(`Suprafață 3D: z = f(x, y) = ${expr}`, padL, 20);

      ctx.font = '11px monospace';
      ctx.fillStyle = '#38bdf8';
      ctx.fillText(`POV: Azimut ${Math.round(rotDeg)}° • Înclinație ${Math.round(tiltDeg)}° • Zoom ${zoom.toFixed(1)}x`, W - padR - 260, 20);

      ctx.fillStyle = '#fbbf24';
      ctx.fillText(`z ∈ [${zMin.toFixed(2)}, ${zMax.toFixed(2)}] | Domeniu [±${sRange.toFixed(1)}]`, padL, H - 10);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(`Axe: X (Roșu), Y (Verde), Z (Cyan)`, W - padR - 215, H - 10);

    } else if (mode === 'deriv') {
      // Mod: Derivată f'(x), Tangentă la curbă și Analiză de Pantă
      const xRange = Math.max(1, Math.min(20, parseFloat(config.derivRange || config.xRange || 5)));
      const xMin = -xRange;
      const xMax = xRange;
      const nVal = parseFloat(config.nVal || 1);
      const x0 = Math.max(xMin, Math.min(xMax, parseFloat(config.derivX0 ?? 1.0)));
      const showTangent = config.derivShowTangent !== false;
      const showCurve = config.derivShowCurve !== false;
      const steps = 400;

      const xs = [];
      const ys = [];
      const yDerivs = [];
      let yMin = Infinity;
      let yMax = -Infinity;

      const h = 0.0005;
      for (let i = 0; i <= steps; i++) {
        const x = xMin + (i / steps) * (xMax - xMin);
        let y = window.safeEvalMath(expr, { x, n: nVal, t: x });
        if (isNaN(y) && expr.toLowerCase().includes('sin(x)/x') && Math.abs(x) < 1e-4) y = 1;
        xs.push(x);
        ys.push(y);

        const yP1 = window.safeEvalMath(expr, { x: x + h, n: nVal, t: x + h });
        const yP2 = window.safeEvalMath(expr, { x: x + 2*h, n: nVal, t: x + 2*h });
        const yM1 = window.safeEvalMath(expr, { x: x - h, n: nVal, t: x - h });
        const yM2 = window.safeEvalMath(expr, { x: x - 2*h, n: nVal, t: x - 2*h });
        let dy = NaN;
        if (isFinite(yP1) && isFinite(yP2) && isFinite(yM1) && isFinite(yM2)) {
          dy = (-yP2 + 8 * yP1 - 8 * yM1 + yM2) / (12 * h);
        } else if (isFinite(yP1) && isFinite(yM1)) {
          dy = (yP1 - yM1) / (2 * h);
        }
        yDerivs.push(dy);

        if (isFinite(y)) {
          if (y < yMin) yMin = y;
          if (y > yMax) yMax = y;
        }
        if (showCurve && isFinite(dy)) {
          const cDy = Math.max(-25, Math.min(25, dy));
          if (cDy < yMin) yMin = cDy;
          if (cDy > yMax) yMax = cDy;
        }
      }

      // Valori la punctul de tangenta x0
      let y0 = window.safeEvalMath(expr, { x: x0, n: nVal, t: x0 });
      if (isNaN(y0) && expr.toLowerCase().includes('sin(x)/x') && Math.abs(x0) < 1e-4) y0 = 1;
      const y0P = window.safeEvalMath(expr, { x: x0 + h, n: nVal, t: x0 + h });
      const y0M = window.safeEvalMath(expr, { x: x0 - h, n: nVal, t: x0 - h });
      const m0 = (isFinite(y0P) && isFinite(y0M)) ? (y0P - y0M) / (2 * h) : NaN;

      if (!isFinite(yMin) || !isFinite(yMax)) { yMin = -2; yMax = 2; }
      yMin = Math.max(-30, Math.min(yMin, -0.5));
      yMax = Math.min(30, Math.max(yMax, 0.5));
      const ySpan = (yMax - yMin) || 1;
      const effMin = yMin - 0.15 * ySpan;
      const effMax = yMax + 0.15 * ySpan;

      const mapX = (x) => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
      const mapY = (y) => H - padB - ((y - effMin) / (effMax - effMin)) * (H - padT - padB);

      // Grila
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      for (let i = 0; i <= 6; i++) {
        const v = effMin + (i / 6) * (effMax - effMin);
        const y = mapY(v);
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(W - padR, y);
        ctx.stroke();
        ctx.fillStyle = '#64748b';
        ctx.font = '10px monospace';
        ctx.fillText(v.toFixed(1), padL - 38, y + 3);
      }

      // Axe
      const xZero = mapX(0);
      const yZero = mapY(0);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      const axisY = (yZero >= padT && yZero <= H - padB) ? yZero : H - padB;
      ctx.moveTo(padL, axisY); ctx.lineTo(W - padR, axisY);
      const axisX = (xZero >= padL && xZero <= W - padR) ? xZero : padL;
      ctx.moveTo(axisX, padT); ctx.lineTo(axisX, H - padB);
      ctx.stroke();

      // Marcaje x
      ctx.fillStyle = '#94a3b8';
      ctx.font = '10px monospace';
      [-xRange, -xRange / 2, 0, xRange / 2, xRange].forEach(xv => {
        const xp = mapX(xv);
        ctx.fillText(xv.toFixed(1), xp - 10, axisY + 14);
      });

      // 1. Curba Derivatei f'(x) in auriu (#fbbf24)
      if (showCurve) {
        ctx.save();
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        let isDrawDeriv = false;
        for (let i = 0; i <= steps; i++) {
          const dy = yDerivs[i];
          if (isNaN(dy) || !isFinite(dy) || dy < effMin - ySpan || dy > effMax + ySpan) {
            isDrawDeriv = false;
            continue;
          }
          const px = mapX(xs[i]);
          const py = mapY(dy);
          if (!isDrawDeriv) { ctx.moveTo(px, py); isDrawDeriv = true; }
          else { ctx.lineTo(px, py); }
        }
        ctx.stroke();
        ctx.restore();
      }

      // 2. Dreapta Tangenta la punctul x0 in chihlimbar (#f59e0b)
      if (showTangent && isFinite(y0) && isFinite(m0)) {
        ctx.save();
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([6, 4]);

        const tanX1 = xMin;
        const tanY1 = y0 + m0 * (tanX1 - x0);
        const tanX2 = xMax;
        const tanY2 = y0 + m0 * (tanX2 - x0);

        ctx.beginPath();
        ctx.moveTo(mapX(tanX1), mapY(tanY1));
        ctx.lineTo(mapX(tanX2), mapY(tanY2));
        ctx.stroke();
        ctx.setLineDash([]);

        // Triunghi de panta (Slope Triangle) la x0
        const run = Math.min(1.2, xRange * 0.25);
        const rise = m0 * run;
        const pX0 = mapX(x0);
        const pY0 = mapY(y0);
        const pXRun = mapX(x0 + run);
        const pYRise = mapY(y0 + rise);

        ctx.fillStyle = 'rgba(245, 158, 11, 0.15)';
        ctx.beginPath();
        ctx.moveTo(pX0, pY0);
        ctx.lineTo(pXRun, pY0);
        ctx.lineTo(pXRun, pYRise);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = 'rgba(245, 158, 11, 0.6)';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Linie verticala de ghidaj la axa X
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
        ctx.setLineDash([2, 3]);
        ctx.beginPath();
        ctx.moveTo(pX0, axisY);
        ctx.lineTo(pX0, pY0);
        ctx.stroke();
        ctx.setLineDash([]);

        // Punctul de tangenta (x0, y0) cu inel stralucitor
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(pX0, pY0, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.restore();
      }

      // 3. Curba principala f(x) in albastru azuriu (#38bdf8)
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      let isDrawing = false;
      for (let i = 0; i <= steps; i++) {
        const x = xs[i];
        const y = ys[i];
        if (isNaN(y) || !isFinite(y) || y < effMin - ySpan || y > effMax + ySpan) {
          isDrawing = false;
          continue;
        }
        if (i > 0 && Math.abs(y - ys[i - 1]) > 0.45 * (effMax - effMin)) isDrawing = false;
        const px = mapX(x);
        const py = mapY(y);
        if (!isDrawing) { ctx.moveTo(px, py); isDrawing = true; }
        else { ctx.lineTo(px, py); }
      }
      ctx.stroke();

      // Header info & Legenda
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText(`f(x) = ${expr}`, padL, 20);

      ctx.font = '11px monospace';
      ctx.fillStyle = '#fbbf24';
      ctx.fillText(`— f'(x) Derivată`, padL + 140, 20);
      ctx.fillStyle = '#f59e0b';
      ctx.fillText(`--- Tangentă la x₀`, padL + 250, 20);

      // Footer info cu panta si ecuatia tangentei
      ctx.fillStyle = '#f59e0b';
      const tanEq = isFinite(m0) ? `y = ${m0.toFixed(2)}·(x ${x0 >= 0 ? '- ' + x0.toFixed(2) : '+ ' + Math.abs(x0).toFixed(2)}) ${y0 >= 0 ? '+ ' + y0.toFixed(2) : '- ' + Math.abs(y0).toFixed(2)}` : 'nedefinit';
      ctx.fillText(`Punct x₀ = ${x0.toFixed(2)}: f(x₀) = ${isFinite(y0) ? y0.toFixed(3) : 'nedefinit'} | Pantă f'(x₀) = ${isFinite(m0) ? m0.toFixed(3) : 'nedefinit'} | Tangenta: ${tanEq}`, padL, H - 10);

    } else if (mode === 'integral') {
      // Mod: Calcul Integral, Arie Netă, Sume Riemann și Primitivă F(x)
      const xRange = Math.max(1, Math.min(20, parseFloat(config.integralRange || config.xRange || 5)));
      const xMin = -xRange;
      const xMax = xRange;
      const nVal = parseFloat(config.nVal || 1);
      let a = parseFloat(config.integralA ?? -2);
      let b = parseFloat(config.integralB ?? 2);
      if (a > b) { const tmp = a; a = b; b = tmp; }
      const integralMode = config.integralMode || 'continuous';
      const N = Math.max(4, Math.min(60, parseInt(config.integralN || 16, 10)));
      const showPrimitive = config.integralShowPrimitive !== false;
      const steps = 400;

      const xs = [];
      const ys = [];
      let yMin = Infinity;
      let yMax = -Infinity;

      for (let i = 0; i <= steps; i++) {
        const x = xMin + (i / steps) * (xMax - xMin);
        let y = window.safeEvalMath(expr, { x, n: nVal, t: x });
        if (isNaN(y) && expr.toLowerCase().includes('sin(x)/x') && Math.abs(x) < 1e-4) y = 1;
        xs.push(x);
        ys.push(y);
        if (isFinite(y)) {
          if (y < yMin) yMin = y;
          if (y > yMax) yMax = y;
        }
      }

      // Calcul numeric fin integrala definita I = int_a^b f(x)dx
      const nInteg = 600;
      const dInteg = (b - a) / nInteg;
      let definiteIntegral = 0;
      let geomArea = 0;
      for (let k = 0; k < nInteg; k++) {
        const xk = a + (k + 0.5) * dInteg;
        let yk = window.safeEvalMath(expr, { x: xk, n: nVal, t: xk });
        if (isNaN(yk) && expr.toLowerCase().includes('sin(x)/x') && Math.abs(xk) < 1e-4) yk = 1;
        if (isFinite(yk)) {
          definiteIntegral += yk * dInteg;
          geomArea += Math.abs(yk) * dInteg;
        }
      }

      // Calcul suma Riemann
      const dXRiemann = (b - a) / N;
      let riemannSum = 0;
      const riemannRects = [];
      for (let k = 0; k < N; k++) {
        const rx = a + (k + 0.5) * dXRiemann;
        let ry = window.safeEvalMath(expr, { x: rx, n: nVal, t: rx });
        if (isNaN(ry) && expr.toLowerCase().includes('sin(x)/x') && Math.abs(rx) < 1e-4) ry = 1;
        if (isFinite(ry)) {
          riemannSum += ry * dXRiemann;
          riemannRects.push({ x1: a + k * dXRiemann, x2: a + (k + 1) * dXRiemann, y: ry });
        }
      }

      // Curba primitivei F(x) = int_a^x f(t)dt
      const dx = (xMax - xMin) / steps;
      const primY = [];
      for (let i = 0; i <= steps; i++) {
        const x = xs[i];
        let fVal = 0;
        if (x >= a) {
          const nSub = Math.max(2, Math.floor((x - a) / dx));
          const subDx = (x - a) / nSub;
          for (let s = 0; s < nSub; s++) {
            const sx = a + (s + 0.5) * subDx;
            let sy = window.safeEvalMath(expr, { x: sx, n: nVal, t: sx });
            if (isFinite(sy)) fVal += sy * subDx;
          }
        } else {
          const nSub = Math.max(2, Math.floor((a - x) / dx));
          const subDx = (a - x) / nSub;
          for (let s = 0; s < nSub; s++) {
            const sx = x + (s + 0.5) * subDx;
            let sy = window.safeEvalMath(expr, { x: sx, n: nVal, t: sx });
            if (isFinite(sy)) fVal -= sy * subDx;
          }
        }
        primY.push(fVal);
        if (showPrimitive && isFinite(fVal)) {
          const cF = Math.max(-25, Math.min(25, fVal));
          if (cF < yMin) yMin = cF;
          if (cF > yMax) yMax = cF;
        }
      }

      if (!isFinite(yMin) || !isFinite(yMax)) { yMin = -2; yMax = 2; }
      yMin = Math.max(-30, Math.min(yMin, -0.5));
      yMax = Math.min(30, Math.max(yMax, 0.5));
      const ySpan = (yMax - yMin) || 1;
      const effMin = yMin - 0.15 * ySpan;
      const effMax = yMax + 0.18 * ySpan;

      const mapX = (x) => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
      const mapY = (y) => H - padB - ((y - effMin) / (effMax - effMin)) * (H - padT - padB);

      // Grila
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      for (let i = 0; i <= 6; i++) {
        const v = effMin + (i / 6) * (effMax - effMin);
        const y = mapY(v);
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(W - padR, y);
        ctx.stroke();
        ctx.fillStyle = '#64748b';
        ctx.font = '10px monospace';
        ctx.fillText(v.toFixed(1), padL - 38, y + 3);
      }

      // Axe
      const xZero = mapX(0);
      const yZero = mapY(0);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      const axisY = (yZero >= padT && yZero <= H - padB) ? yZero : H - padB;
      ctx.moveTo(padL, axisY); ctx.lineTo(W - padR, axisY);
      const axisX = (xZero >= padL && xZero <= W - padR) ? xZero : padL;
      ctx.moveTo(axisX, padT); ctx.lineTo(axisX, H - padB);
      ctx.stroke();

      // Marcaje x
      ctx.fillStyle = '#94a3b8';
      ctx.font = '10px monospace';
      [-xRange, -xRange / 2, 0, xRange / 2, xRange].forEach(xv => {
        const xp = mapX(xv);
        ctx.fillText(xv.toFixed(1), xp - 10, axisY + 14);
      });

      // 1. Hasurare Arie Integrala
      const yZeroClamped = Math.min(Math.max(yZero, padT), H - padB);
      if (integralMode === 'riemann') {
        // Dreptunghiuri Riemann
        riemannRects.forEach(r => {
          const x1p = mapX(r.x1);
          const x2p = mapX(r.x2);
          const yp = mapY(r.y);
          ctx.fillStyle = r.y >= 0 ? 'rgba(16, 185, 129, 0.35)' : 'rgba(244, 63, 94, 0.35)';
          ctx.strokeStyle = r.y >= 0 ? 'rgba(16, 185, 129, 0.8)' : 'rgba(244, 63, 94, 0.8)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.rect(x1p, Math.min(yp, yZeroClamped), x2p - x1p, Math.abs(yp - yZeroClamped));
          ctx.fill();
          ctx.stroke();
        });
      } else {
        // Arie Continua sau Trapeze
        ctx.save();
        for (let i = 0; i < steps; i++) {
          const x1 = xs[i];
          const x2 = xs[i + 1];
          if (x2 < a || x1 > b) continue;
          const y1 = ys[i];
          const y2 = ys[i + 1];
          if (!isFinite(y1) || !isFinite(y2)) continue;

          const cx1 = Math.max(a, x1);
          const cx2 = Math.min(b, x2);
          const x1p = mapX(cx1);
          const x2p = mapX(cx2);
          const y1p = mapY(Math.min(effMax, Math.max(effMin, y1)));
          const y2p = mapY(Math.min(effMax, Math.max(effMin, y2)));

          ctx.beginPath();
          ctx.moveTo(x1p, yZeroClamped);
          ctx.lineTo(x1p, y1p);
          ctx.lineTo(x2p, y2p);
          ctx.lineTo(x2p, yZeroClamped);
          ctx.closePath();
          ctx.fillStyle = (y1 + y2) >= 0 ? 'rgba(16, 185, 129, 0.30)' : 'rgba(244, 63, 94, 0.30)';
          ctx.fill();
        }
        ctx.restore();
      }

      // Linii verticale delimitare [a, b]
      const pXa = mapX(a);
      const pXb = mapX(b);
      ctx.save();
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(pXa, padT); ctx.lineTo(pXa, H - padB);
      ctx.moveTo(pXb, padT); ctx.lineTo(pXb, H - padB);
      ctx.stroke();
      ctx.setLineDash([]);

      // Badges limite a si b
      ctx.fillStyle = '#10b981';
      ctx.font = 'bold 10px monospace';
      ctx.fillText(`a = ${a.toFixed(1)}`, pXa - 18, padT + 12);
      ctx.fillText(`b = ${b.toFixed(1)}`, pXb - 18, padT + 12);
      ctx.restore();

      // 2. Curba Primitivei F(x) in verde smarald intrerupt
      if (showPrimitive) {
        ctx.save();
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        let isDrawPrim = false;
        for (let i = 0; i <= steps; i++) {
          const y = primY[i];
          if (isNaN(y) || !isFinite(y) || y < effMin - ySpan || y > effMax + ySpan) {
            isDrawPrim = false;
            continue;
          }
          const px = mapX(xs[i]);
          const py = mapY(y);
          if (!isDrawPrim) { ctx.moveTo(px, py); isDrawPrim = true; }
          else { ctx.lineTo(px, py); }
        }
        ctx.stroke();
        ctx.restore();
      }

      // 3. Curba principala f(x)
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      let isDrawing = false;
      for (let i = 0; i <= steps; i++) {
        const x = xs[i];
        const y = ys[i];
        if (isNaN(y) || !isFinite(y) || y < effMin - ySpan || y > effMax + ySpan) {
          isDrawing = false;
          continue;
        }
        if (i > 0 && Math.abs(y - ys[i - 1]) > 0.45 * (effMax - effMin)) isDrawing = false;
        const px = mapX(x);
        const py = mapY(y);
        if (!isDrawing) { ctx.moveTo(px, py); isDrawing = true; }
        else { ctx.lineTo(px, py); }
      }
      ctx.stroke();

      // Header info & Legenda
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText(`f(x) = ${expr}`, padL, 20);

      ctx.font = '11px monospace';
      ctx.fillStyle = '#10b981';
      ctx.fillText(`∫ f(x)dx Arie Netă`, padL + 140, 20);
      if (showPrimitive) {
        ctx.fillText(`--- F(x) Primitivă`, padL + 280, 20);
      }

      // Footer info
      ctx.fillStyle = '#34d399';
      const riemannText = integralMode === 'riemann' ? ` | Sume Riemann S_${N} ≈ ${riemannSum.toFixed(4)}` : '';
      ctx.fillText(`∫ pe [${a.toFixed(2)}, ${b.toFixed(2)}] ≈ ${definiteIntegral.toFixed(4)} | Aria Geometrică = ${geomArea.toFixed(4)}${riemannText}`, padL, H - 10);

    } else {
      // Mod: Functie f(x) sau sir de functii f_n(x)
      const xRange = Math.max(1, Math.min(20, parseFloat(config.xRange || 5)));
      const xMin = -xRange;
      const xMax = xRange;
      const nVal = parseFloat(config.nVal || 1);
      const steps = 400;

      const xs = [];
      const ys = [];
      let yMin = Infinity;
      let yMax = -Infinity;

      for (let i = 0; i <= steps; i++) {
        const x = xMin + (i / steps) * (xMax - xMin);
        let y = window.safeEvalMath(expr, { x, n: nVal, t: x });
        if (isNaN(y) && expr.toLowerCase().includes('sin(x)/x') && Math.abs(x) < 1e-4) {
          y = 1;
        }
        xs.push(x);
        ys.push(y);
        if (!isNaN(y) && isFinite(y)) {
          if (y < yMin) yMin = y;
          if (y > yMax) yMax = y;
        }
      }

      // Includere derivate in calculul limitelor Y daca este activata
      const yDerivs = [];
      if (config.showDeriv) {
        const h = 0.0005;
        for (let i = 0; i <= steps; i++) {
          const x = xs[i];
          const yP = window.safeEvalMath(expr, { x: x + h, n: nVal, t: x + h });
          const yM = window.safeEvalMath(expr, { x: x - h, n: nVal, t: x - h });
          if (isFinite(yP) && isFinite(yM)) {
            const dy = (yP - yM) / (2 * h);
            yDerivs.push(dy);
            const cDy = Math.max(-25, Math.min(25, dy));
            if (cDy < yMin) yMin = cDy;
            if (cDy > yMax) yMax = cDy;
          } else {
            yDerivs.push(NaN);
          }
        }
      }

      if (!isFinite(yMin) || !isFinite(yMax)) {
        yMin = -2;
        yMax = 2;
      }
      yMin = Math.max(-25, Math.min(yMin, -0.5));
      yMax = Math.min(25, Math.max(yMax, 0.5));
      const ySpan = (yMax - yMin) || 1;
      const effMin = yMin - 0.12 * ySpan;
      const effMax = yMax + 0.16 * ySpan;

      const mapX = (x) => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
      const mapY = (y) => H - padB - ((y - effMin) / (effMax - effMin)) * (H - padT - padB);

      // Grila
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      for (let i = 0; i <= 6; i++) {
        const v = effMin + (i / 6) * (effMax - effMin);
        const y = mapY(v);
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(W - padR, y);
        ctx.stroke();
        ctx.fillStyle = '#64748b';
        ctx.font = '10px monospace';
        ctx.fillText(v.toFixed(1), padL - 38, y + 3);
      }

      // Axe
      const xZero = mapX(0);
      const yZero = mapY(0);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      if (yZero >= padT && yZero <= H - padB) {
        ctx.moveTo(padL, yZero);
        ctx.lineTo(W - padR, yZero);
      } else {
        ctx.moveTo(padL, H - padB);
        ctx.lineTo(W - padR, H - padB);
      }
      if (xZero >= padL && xZero <= W - padR) {
        ctx.moveTo(xZero, padT);
        ctx.lineTo(xZero, H - padB);
      } else {
        ctx.moveTo(padL, padT);
        ctx.lineTo(padL, H - padB);
      }
      ctx.stroke();

      // Marcaje x
      ctx.fillStyle = '#94a3b8';
      ctx.font = '10px monospace';
      [-xRange, -xRange / 2, 0, xRange / 2, xRange].forEach(xv => {
        const xp = mapX(xv);
        const yp = (yZero >= padT && yZero <= H - padB) ? yZero + 14 : H - padB + 14;
        ctx.fillText(xv.toFixed(1), xp - 10, yp);
      });

      // 1. DACA ESTE ACTIVATA INTEGRALA: Hasurare arie netă & calcul numeric
      let netIntegral = 0;
      if (config.showIntegral) {
        const dx = (xMax - xMin) / steps;
        ctx.save();
        const yZeroClamped = Math.min(Math.max(yZero, padT), H - padB);

        for (let i = 0; i < steps; i++) {
          const y1 = ys[i];
          const y2 = ys[i + 1];
          if (isNaN(y1) || isNaN(y2) || !isFinite(y1) || !isFinite(y2)) continue;
          netIntegral += ((y1 + y2) / 2) * dx;

          const x1p = mapX(xs[i]);
          const x2p = mapX(xs[i + 1]);
          const y1p = mapY(Math.min(effMax, Math.max(effMin, y1)));
          const y2p = mapY(Math.min(effMax, Math.max(effMin, y2)));

          ctx.beginPath();
          ctx.moveTo(x1p, yZeroClamped);
          ctx.lineTo(x1p, y1p);
          ctx.lineTo(x2p, y2p);
          ctx.lineTo(x2p, yZeroClamped);
          ctx.closePath();
          ctx.fillStyle = (y1 + y2) >= 0 ? 'rgba(16, 185, 129, 0.22)' : 'rgba(244, 63, 94, 0.22)';
          ctx.fill();
        }

        // Trasam si curba primitivei F(x) = int_0^x f(t)dt in verde smarald
        const primY = [];
        let accum = 0;
        for (let i = 0; i <= steps; i++) {
          const y = ys[i];
          if (!isNaN(y) && isFinite(y)) accum += y * dx;
          primY.push(accum);
        }
        const midIdx = Math.floor(steps / 2);
        const midOffset = primY[midIdx] || 0;
        const normPrimY = primY.map(v => v - midOffset);

        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        let isDrawPrim = false;
        for (let i = 0; i <= steps; i++) {
          const y = normPrimY[i];
          if (isNaN(y) || !isFinite(y) || y < effMin - ySpan || y > effMax + ySpan) {
            isDrawPrim = false;
            continue;
          }
          const px = mapX(xs[i]);
          const py = mapY(y);
          if (!isDrawPrim) {
            ctx.moveTo(px, py);
            isDrawPrim = true;
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.stroke();
        ctx.restore();
      }

      // 2. CURBA PRINCIPALA f(x)
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      let isDrawing = false;

      for (let i = 0; i <= steps; i++) {
        const x = xs[i];
        const y = ys[i];

        if (isNaN(y) || !isFinite(y) || y < effMin - ySpan || y > effMax + ySpan) {
          isDrawing = false;
          continue;
        }

        if (i > 0 && Math.abs(y - ys[i - 1]) > 0.45 * (effMax - effMin)) {
          isDrawing = false;
        }

        const px = mapX(x);
        const py = mapY(y);

        if (!isDrawing) {
          ctx.moveTo(px, py);
          isDrawing = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();

      // 3. DACA ESTE ACTIVATA DERIVATA: Calcul numeric f'(x) si trasare curba in auriu (#fbbf24)
      let derivAtZero = NaN;
      if (config.showDeriv) {
        const h = 0.0002;
        const yDerivs = [];
        for (let i = 0; i <= steps; i++) {
          const x = xs[i];
          const yPlus = window.safeEvalMath(expr, { x: x + h, n: nVal, t: x + h });
          const yMinus = window.safeEvalMath(expr, { x: x - h, n: nVal, t: x - h });
          if (!isNaN(yPlus) && !isNaN(yMinus) && isFinite(yPlus) && isFinite(yMinus)) {
            const dVal = (yPlus - yMinus) / (2 * h);
            yDerivs.push(dVal);
            if (Math.abs(x) < 0.02 && isNaN(derivAtZero)) derivAtZero = dVal;
          } else {
            yDerivs.push(NaN);
          }
        }

        ctx.save();
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2;
        ctx.beginPath();
        let isDrawDeriv = false;
        for (let i = 0; i <= steps; i++) {
          const dy = yDerivs[i];
          if (isNaN(dy) || !isFinite(dy) || dy < effMin - ySpan || dy > effMax + ySpan) {
            isDrawDeriv = false;
            continue;
          }
          const px = mapX(xs[i]);
          const py = mapY(dy);
          if (!isDrawDeriv) {
            ctx.moveTo(px, py);
            isDrawDeriv = true;
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.stroke();
        ctx.restore();
      }

      // Header info & Legenda
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText(`f(x) = ${expr}`, padL, 20);

      ctx.font = '11px monospace';
      if (config.showDeriv) {
        ctx.fillStyle = '#fbbf24';
        ctx.fillText(`— f'(x) Derivată`, padL + 130, 20);
      }
      if (config.showIntegral) {
        ctx.fillStyle = '#10b981';
        ctx.fillText(`--- F(x) Primitivă`, padL + (config.showDeriv ? 240 : 130), 20);
      }

      ctx.fillStyle = '#a5b4fc';
      if (expr.includes('n')) {
        ctx.fillText(`Parametru n = ${nVal}`, W - padR - 145, 20);
      }

      ctx.fillStyle = '#34d399';
      const centerVal = window.safeEvalMath(expr, { x: 0, n: nVal });
      const centerDisplay = (!isNaN(centerVal) && isFinite(centerVal)) ? centerVal.toFixed(3) : (expr.includes('sin(x)/x') ? '1.000' : 'nedefinit');

      let footerText = `f(0) = ${centerDisplay}`;
      if (config.showDeriv && !isNaN(derivAtZero)) {
        footerText += ` | f'(0) ≈ ${derivAtZero.toFixed(3)}`;
      }
      if (config.showIntegral) {
        footerText += ` | ∫ pe [±${xRange.toFixed(1)}] ≈ ${netIntegral.toFixed(3)}`;
      }
      ctx.fillText(footerText, padL, H - 10);

      ctx.fillStyle = '#94a3b8';
      ctx.fillText(`x ∈ [${xMin.toFixed(1)}, ${xMax.toFixed(1)}]`, W - padR - 140, H - 10);
    }
  }
};
