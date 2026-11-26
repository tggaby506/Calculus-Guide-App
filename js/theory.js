window.THEORY_DATA = {
  serii_numerice: {
    title: 'Serii Numerice — Sume, Limite Remarcabile, Criterii & Algoritm Decizional',
    subtitle: 'Formule de calcul al sumelor, limite și echivalențe asimptotice, serii etalon, toate criteriile de convergență și ghidul decizional complet de examen',
    sections: [
      {
        heading: '1. Definiție, Sume Parțiale și Condiția Necesară',
        badge: 'Fundamente',
        badgeColor: 'blue',
        content_html: `
          <p class="mb-2">Fie $(x_n)_{n \\ge 1}$ un șir de numere reale sau complexe. Perechea formată din șirul $(x_n)$ și șirul sumelor parțiale $S_n = \\sum_{k=1}^n x_k = x_1 + x_2 + \\dots + x_n$ se numește <strong>serie numerică</strong> și se notează $\\sum_{n=1}^\\infty x_n$.</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 my-3">
            <div class="p-3 rounded-lg bg-slate-900/90 border border-blue-500/30">
              <div class="text-xs font-bold uppercase tracking-wider text-blue-400 mb-1">Convergența prin definiție</div>
              <p class="text-xs text-slate-300">Seria $\\sum_{n=1}^\\infty x_n$ este <strong>convergentă</strong> dacă există și este finită limita șirului sumelor parțiale:</p>
              <div class="my-1 text-center">$$S = \\lim_{n \\to \\infty} S_n = \\lim_{n \\to \\infty} \\sum_{k=1}^n x_k \\in \\mathbb{R}$$</div>
            </div>
            <div class="p-3 rounded-lg bg-slate-900/90 border border-rose-500/30">
              <div class="text-xs font-bold uppercase tracking-wider text-rose-400 mb-1">Criteriul practic de divergență & Condiția necesară</div>
              <div class="my-1.5 text-center font-serif text-rose-200">$$\\lim_{n \\to \\infty} x_n \\neq 0 \\text{ (sau nu există)} \\implies \\sum_{n=1}^\\infty x_n \\text{ este DIVERGENTĂ}$$</div>
              <p class="text-xs text-slate-300">Teoretic (Condiția necesară): Dacă seria $\\sum x_n$ converge, atunci $\\lim_{n \\to \\infty} x_n = 0$.</p>
            </div>
          </div>
          <p class="text-xs text-amber-300 bg-amber-950/30 border border-amber-500/30 rounded-lg px-3 py-2">
            <strong>⚠️ Atenție:</strong> Reciproca nu este adevărată! De exemplu, seria armonică $\\sum_{n=1}^\\infty \\frac{1}{n}$ are $\\lim_{n\\to\\infty} \\frac{1}{n} = 0$, dar este <strong>divergentă</strong> ($S_n \\sim \\ln n \\to \\infty$).
          </p>
        `
      },
      {
        heading: '2. Ghid Decizional Step-by-Step: Cum Ataci un Exercițiu la Examen',
        badge: 'Algoritm de Examen',
        badgeColor: 'emerald',
        content_html: `
          <div class="p-4 rounded-xl bg-slate-900/90 border border-emerald-500/30 space-y-3">
            <div class="flex items-start gap-2">
              <span class="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center shrink-0 text-xs">1</span>
              <div>
                <strong class="text-white text-xs">Fă testul rapid de divergență:</strong>
                <p class="text-xs text-slate-300">Calculează $\\lim_{n \\to \\infty} a_n$. Dacă limita nu este zero (sau nu există), ai terminat exercițiul: seria este <strong>divergentă</strong>!</p>
              </div>
            </div>
            <div class="flex items-start gap-2">
              <span class="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center shrink-0 text-xs">2</span>
              <div>
                <strong class="text-white text-xs">Verifică forma dacă se sparge în diferențe (Serie Telescopică):</strong>
                <p class="text-xs text-slate-300">Dacă fracția se poate descompune în fracții simple (ex: $\\frac{1}{n(n+1)} = \\frac{1}{n} - \\frac{1}{n+1}$, $\\ln\\frac{n+1}{n} = \\ln(n+1)-\\ln n$), este serie telescopică: calculează suma direct prin $S = b_1 - \\lim b_{n+1}$.</p>
              </div>
            </div>
            <div class="flex items-start gap-2">
              <span class="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center shrink-0 text-xs">3</span>
              <div>
                <strong class="text-white text-xs">Identifică tiparele pentru criterii:</strong>
                <ul class="list-disc pl-5 text-xs text-slate-300 space-y-1 mt-1">
                  <li><strong>Are semn alternant $(-1)^n$?</strong> $\\implies$ Aplică <em>Criteriul lui Leibniz</em> (verifică dacă $a_n \\searrow 0$).</li>
                  <li><strong>Ai factoriale ($n!$) sau constante la puterea $n$ (ex: $3^n$)?</strong> $\\implies$ Aplică <em>Criteriul Raportului (D'Alembert)</em>: $L = \\lim \\frac{a_{n+1}}{a_n}$.</li>
                  <li><strong>Ai totul ridicat la o putere care îl conține pe $n$ (ex: $\\left(\\frac{2n}{2n+1}\\right)^{n^2}$)?</strong> $\\implies$ Aplică <em>Criteriul Rădăcinii (Cauchy)</em>: $L = \\lim \\sqrt[n]{a_n}$.</li>
                  <li><strong>Ai expresii raționale cu radicali sau trigonometrice în $1/n$?</strong> $\\implies$ Folosește <em>Echivalențe Asimptotice / Comparație la Limită</em> cu $\\sum \\frac{1}{n^p}$.</li>
                </ul>
              </div>
            </div>
            <div class="flex items-start gap-2">
              <span class="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center shrink-0 text-xs">4</span>
              <div>
                <strong class="text-white text-xs">Cazul de indecizie ($L = 1$ la D'Alembert / Cauchy):</strong>
                <p class="text-xs text-slate-300">Se întâmplă des când ai doar polinoame la numărător și numitor. Aplică direct <em>Raabe-Duhamel</em>: $\\rho = \\lim n\\left(\\frac{a_n}{a_{n+1}}-1\\right)$ (dacă $\\rho > 1 \\implies \\mathbf{C}$, dacă $\\rho < 1 \\implies \\mathbf{D}$) sau compară cu seria Riemann!</p>
              </div>
            </div>
          </div>
        `
      },
      {
        heading: '3. Prelucrări Algebrice & Formule Utile de Calcul',
        badge: 'Trucuri de Calcul',
        badgeColor: 'amber',
        content_html: `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="p-3 rounded-lg bg-slate-900/90 border border-slate-700">
              <span class="text-xs font-bold text-amber-400 block mb-1">Raționalizări (Diferență de Cuburi)</span>
              <p class="text-xs text-slate-300">Utilă la serii cu radicali de ordin 3 (ex: $\\sqrt[3]{n^3+1} - n$):</p>
              $$A^3 - B^3 = (A - B)(A^2 + AB + B^2) \\implies A - B = \\frac{A^3 - B^3}{A^2 + AB + B^2}$$
            </div>
            <div class="p-3 rounded-lg bg-slate-900/90 border border-slate-700">
              <span class="text-xs font-bold text-amber-400 block mb-1">Formula unghiului pe jumătate (Esențială)</span>
              <p class="text-xs text-slate-300">Apare frecvent când termenul conține $1 - \\cos(1/n)$:</p>
              $$1 - \\cos x = 2\\sin^2\\left(\\frac{x}{2}\\right) \\implies 1 - \\cos\\left(\\frac{1}{n}\\right) = 2\\sin^2\\left(\\frac{1}{2n}\\right) \\sim \\frac{1}{2n^2}$$
            </div>
            <div class="p-3 rounded-lg bg-slate-900/90 border border-slate-700">
              <span class="text-xs font-bold text-amber-400 block mb-1">Mărginiri fundamentale</span>
              <p class="text-xs text-slate-300">
                $|\\sin x| \\le 1, \\quad |\\cos x| \\le 1$<br>
                $|\\sin x| \\le |x| \\quad \\text{și} \\quad |\\operatorname{arctg} x| \\le |x|, \\quad \\forall x \\in \\mathbb{R}$
              </p>
            </div>
            <div class="p-3 rounded-lg bg-slate-900/90 border border-slate-700">
              <span class="text-xs font-bold text-amber-400 block mb-1">Proprietăți de Liniaritate (Adunarea Seriilor)</span>
              <ul class="text-xs text-slate-300 space-y-0.5">
                <li>$\\text{Conv} + \\text{Conv} = \\text{Conv}$ (suma este $A + B$)</li>
                <li>$\\text{Conv} + \\text{Div} = \\mathbf{Div}$ (garantat divergentă!)</li>
                <li>$\\text{Div} + \\text{Div} = \\text{Neprecizat}$ (termenii se pot anula reciproc, ex: $a_n = 1/n, b_n = -1/n$)</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        heading: '4. Formulele de la Sume (Sume Finite, Geometrice, Telescopice & Euler)',
        badge: 'Calcul Exact',
        badgeColor: 'emerald',
        content_html: `
          <div class="mb-4">
            <h5 class="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">A. Sume finite uzuale (Progresii și Sume de puteri)</h5>
            <div class="overflow-x-auto rounded-lg border border-slate-700/80">
              <table class="w-full text-left text-xs">
                <thead class="bg-slate-900/90 text-slate-300 border-b border-slate-700">
                  <tr>
                    <th class="py-2 px-3">Denumire</th>
                    <th class="py-2 px-3">Formula sumei finite</th>
                    <th class="py-2 px-3">Observații / Aplicații</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-800 bg-slate-900/40">
                  <tr>
                    <td class="py-2 px-3 font-medium text-white">Suma lui Gauss ($\\sum k$)</td>
                    <td class="py-2 px-3">$$\\sum_{k=1}^n k = 1 + 2 + \\dots + n = \\frac{n(n+1)}{2} \\sim \\frac{n^2}{2}$$</td>
                    <td class="py-2 px-3 text-slate-400">Progresie aritmetică de rație $1$</td>
                  </tr>
                  <tr>
                    <td class="py-2 px-3 font-medium text-white">Suma pătratelor ($\\sum k^2$)</td>
                    <td class="py-2 px-3">$$\\sum_{k=1}^n k^2 = 1^2 + 2^2 + \\dots + n^2 = \\frac{n(n+1)(2n+1)}{6} \\sim \\frac{n^3}{3}$$</td>
                    <td class="py-2 px-3 text-slate-400">Apare frecvent la limite cu Stolz-Cesàro</td>
                  </tr>
                  <tr>
                    <td class="py-2 px-3 font-medium text-white">Suma cuburilor ($\\sum k^3$)</td>
                    <td class="py-2 px-3">$$\\sum_{k=1}^n k^3 = 1^3 + 2^3 + \\dots + n^3 = \\left[\\frac{n(n+1)}{2}\\right]^2 \\sim \\frac{n^4}{4}$$</td>
                    <td class="py-2 px-3 text-slate-400">În general: $\\sum_{k=1}^n k^p \\sim \\frac{n^{p+1}}{p+1}$ ($p > -1$)</td>
                  </tr>
                  <tr>
                    <td class="py-2 px-3 font-medium text-white">Progresia geometrică finită</td>
                    <td class="py-2 px-3">$$\\sum_{k=0}^n q^k = 1 + q + q^2 + \\dots + q^n = \\frac{1 - q^{n+1}}{1 - q} \\quad (q \\neq 1)$$</td>
                    <td class="py-2 px-3 text-slate-400">Dacă $|q| < 1$, atunci $q^{n+1} \\to 0$</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="mb-4">
            <h5 class="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">B. Seria Geometrică Infinită și Serii Derivate ($|q| < 1$)</h5>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              <div class="p-2.5 rounded-lg bg-slate-900/80 border border-slate-700/70">
                <span class="text-xs text-slate-400 block">Seria geometrică standard ($|q| < 1$):</span>
                $$\\sum_{n=0}^\\infty q^n = \\frac{1}{1 - q}, \\qquad \\sum_{n=1}^\\infty q^n = \\frac{q}{1 - q}$$
              </div>
              <div class="p-2.5 rounded-lg bg-slate-900/80 border border-slate-700/70">
                <span class="text-xs text-slate-400 block">Seria aritmetico-geometrică ($|q| < 1$):</span>
                $$\\sum_{n=1}^\\infty n q^{n-1} = \\frac{1}{(1 - q)^2}, \\qquad \\sum_{n=1}^\\infty n q^n = \\frac{q}{(1 - q)^2}$$
              </div>
              <div class="p-2.5 rounded-lg bg-slate-900/80 border border-slate-700/70">
                <span class="text-xs text-slate-400 block">Derivata de ordinul 2 ($|q| < 1$):</span>
                $$\\sum_{n=2}^\\infty n(n-1) q^{n-2} = \\frac{2}{(1 - q)^3}, \\qquad \\sum_{n=1}^\\infty n^2 q^n = \\frac{q(1 + q)}{(1 - q)^3}$$
              </div>
              <div class="p-2.5 rounded-lg bg-slate-900/80 border border-slate-700/70">
                <span class="text-xs text-slate-400 block">Seria binomială generalizată ($|q| < 1$):</span>
                $$\\sum_{n=0}^\\infty \\binom{n+k}{k} q^n = \\frac{1}{(1 - q)^{k+1}}$$
              </div>
            </div>
          </div>

          <div class="mb-4">
            <h5 class="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">C. Sume și Serii Telescopice: $\\sum_{k=1}^n (a_{k+1} - a_k) = a_{n+1} - a_1$</h5>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              <div class="p-2.5 rounded-lg bg-slate-900/80 border border-slate-700/70">
                <span class="text-xs font-semibold text-blue-300 block">1. Fracții raționale cu 2 factori:</span>
                $$\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1} \\implies \\sum_{n=1}^\\infty \\frac{1}{n(n+1)} = 1$$
              </div>
              <div class="p-2.5 rounded-lg bg-slate-900/80 border border-slate-700/70">
                <span class="text-xs font-semibold text-blue-300 block">2. Fracții raționale cu 3 factori:</span>
                $$\\frac{1}{k(k+1)(k+2)} = \\frac{1}{2}\\left[\\frac{1}{k(k+1)} - \\frac{1}{(k+1)(k+2)}\\right] \\implies \\sum_{n=1}^\\infty \\frac{1}{n(n+1)(n+2)} = \\frac{1}{4}$$
              </div>
            </div>
          </div>

          <div>
            <h5 class="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">D. Sume Remarcabile (Euler, Alternante, Exponențiale, Constanta $\\gamma$)</h5>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              <div class="p-2.5 rounded-lg bg-slate-900/80 border border-purple-500/30">
                <span class="text-xs font-semibold text-purple-300 block">Sumele lui Euler ($\\zeta(2), \\zeta(4)$):</span>
                $$\\sum_{n=1}^\\infty \\frac{1}{n^2} = \\frac{\\pi^2}{6}, \\quad \\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{n^2} = \\frac{\\pi^2}{12}$$
              </div>
              <div class="p-2.5 rounded-lg bg-slate-900/80 border border-purple-500/30">
                <span class="text-xs font-semibold text-purple-300 block">Serii alternante și exponențiale:</span>
                $$\\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{n} = \\ln 2, \\quad \\sum_{n=0}^\\infty \\frac{1}{n!} = e, \\quad \\sum_{n=0}^\\infty \\frac{(-1)^n}{n!} = \\frac{1}{e}$$
              </div>
              <div class="p-2.5 rounded-lg bg-slate-900/80 border border-purple-500/30">
                <span class="text-xs font-semibold text-purple-300 block">Șirul armonic $H_n$ & Formula Stirling:</span>
                $$H_n = \\sum_{k=1}^n \\frac{1}{k} = \\ln n + \\gamma + \\varepsilon_n$$
                $$n! \\approx \\sqrt{2\\pi n}\\left(\\frac{n}{e}\\right)^n$$
              </div>
            </div>
          </div>
        `
      },
      {
        heading: '5. Toate Criteriile de Convergență (Tabel Recapitulativ)',
        badge: 'Criterii Complete',
        badgeColor: 'blue',
        content_html: `
          <div class="overflow-x-auto rounded-lg border border-slate-700/80">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-900/90 text-slate-300 border-b border-slate-700">
                <tr>
                  <th class="py-2.5 px-3">Criteriul</th>
                  <th class="py-2.5 px-3">Expresia / Limita de calculat</th>
                  <th class="py-2.5 px-3">Decizia</th>
                  <th class="py-2.5 px-3">Când se aplică ideal</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-800 bg-slate-900/40">
                <tr>
                  <td class="py-2.5 px-3 font-semibold text-white">Comparație la limită</td>
                  <td class="py-2.5 px-3">$$\\lim_{n\\to\\infty} \\frac{a_n}{b_n} = L \\in (0, \\infty)$$</td>
                  <td class="py-2.5 px-3">Aceeași natură</td>
                  <td class="py-2.5 px-3 text-slate-300">Funcții raționale, radicali, $\\sin, \\ln, \\operatorname{arctg}$</td>
                </tr>
                <tr>
                  <td class="py-2.5 px-3 font-semibold text-white">D'Alembert (raport)</td>
                  <td class="py-2.5 px-3">$$\\lim_{n\\to\\infty} \\frac{a_{n+1}}{a_n} = L$$</td>
                  <td class="py-2.5 px-3">$L < 1 \\implies \\mathbf{C}$, $L > 1 \\implies \\mathbf{D}$</td>
                  <td class="py-2.5 px-3 text-slate-300">Factoriale ($n!$), produse, puteri $a^n$</td>
                </tr>
                <tr>
                  <td class="py-2.5 px-3 font-semibold text-white">Cauchy (rădăcină)</td>
                  <td class="py-2.5 px-3">$$\\lim_{n\\to\\infty} \\sqrt[n]{a_n} = L$$</td>
                  <td class="py-2.5 px-3">$L < 1 \\implies \\mathbf{C}$, $L > 1 \\implies \\mathbf{D}$</td>
                  <td class="py-2.5 px-3 text-slate-300">Expresii cu puterea $n$ sau $n^2$</td>
                </tr>
                <tr>
                  <td class="py-2.5 px-3 font-semibold text-white">Raabe-Duhamel</td>
                  <td class="py-2.5 px-3">$$\\lim_{n\\to\\infty} n\\left(\\frac{a_n}{a_{n+1}} - 1\\right) = \\rho$$</td>
                  <td class="py-2.5 px-3">$\\rho > 1 \\implies \\mathbf{C}$, $\\rho < 1 \\implies \\mathbf{D}$</td>
                  <td class="py-2.5 px-3 text-slate-300">Când D'Alembert dă $L = 1$</td>
                </tr>
                <tr>
                  <td class="py-2.5 px-3 font-semibold text-white">Logaritmic (Criteriul Logaritmului)</td>
                  <td class="py-2.5 px-3">$$L = \\lim_{n\\to\\infty} \\frac{\\ln(1/a_n)}{\\ln n} = -\\lim_{n\\to\\infty} \\frac{\\ln a_n}{\\ln n}$$</td>
                  <td class="py-2.5 px-3">$L > 1 \\implies \\mathbf{C}$, $L < 1 \\implies \\mathbf{D}$</td>
                  <td class="py-2.5 px-3 text-slate-300">Expresii $n^{-\\ln n}$, $(\\ln n)^{-\\ln n}$, sau când Raabe dă $\\rho = 1$</td>
                </tr>
                <tr>
                  <td class="py-2.5 px-3 font-semibold text-white">Leibniz (alternante)</td>
                  <td class="py-2.5 px-3">$$\\sum (-1)^n a_n, \\; a_n \\ge 0$$</td>
                  <td class="py-2.5 px-3">$a_n \\searrow 0 \\implies \\mathbf{C}$</td>
                  <td class="py-2.5 px-3 text-slate-300">Serii cu semn schimbător</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="mt-3 p-3 rounded-lg bg-indigo-950/40 border border-indigo-900/60 text-xs text-indigo-200 space-y-1">
            <span class="font-bold text-indigo-300 block">💡 Focus Criteriul Logaritmului:</span>
            <p>Se utilizează cu mare succes pentru serii cu termeni pozitivi în care $a_n$ conține logaritmi la exponent sau factori greu de simplificat cu raportul:</p>
            <p>• Dacă $L = \\lim_{n \\to \\infty} \\frac{\\ln(1/a_n)}{\\ln n} > 1 \\implies$ seria este <strong>convergentă</strong>.</p>
            <p>• Dacă $L < 1 \\implies$ seria este <strong>divergentă</strong> (iar dacă $L = 1$, criteriul nu decide).</p>
            <p>• <em>Forma Bertrand la limită de raport</em>: când Raabe-Duhamel este neconcludent ($\\rho = 1$), calculăm $L = \\lim_{n\\to\\infty} \\left[ n \\left( \\frac{a_n}{a_{n+1}} - 1 \\right) - 1 \\right] \\ln n$. Dacă $L > 1 \\implies \\mathbf{C}$, dacă $L < 1 \\implies \\mathbf{D}$.</p>
          </div>
        `
      }
    ]
  },

  siruri_functii: {
    title: 'Șiruri de Funcții — Convergență Simplă, Uniformă & Identități Auxiliare',
    subtitle: 'Algoritmul de calcul al normei suprem, identități trigonometrice, inegalități și teoreme de transfer',
    sections: [
      {
        heading: '1. Convergența Simplă vs. Convergența Uniformă',
        badge: 'Definiții',
        badgeColor: 'blue',
        content_html: `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
            <div class="p-3 rounded-lg bg-slate-900/80 border border-blue-500/30">
              <div class="text-xs font-bold uppercase text-blue-400 mb-1">1. Convergența Simplă ($f_n \\xrightarrow{s} f$)</div>
              <p class="text-xs text-slate-300">Pentru fiecare $x \\in A$ <strong>fixat</strong>:</p>
              $$f(x) = \\lim_{n \\to \\infty} f_n(x)$$
            </div>
            <div class="p-3 rounded-lg bg-slate-900/80 border border-emerald-500/30">
              <div class="text-xs font-bold uppercase text-emerald-400 mb-1">2. Convergența Uniformă ($f_n \\xrightarrow{u} f$)</div>
              <p class="text-xs text-slate-300">Șirul $f_n$ converge uniform pe $A$ dacă și numai dacă:</p>
              $$\\mu_n = \\sup_{x \\in A} |f_n(x) - f(x)| \\xrightarrow{n \\to \\infty} 0$$
            </div>
          </div>
        `
      },
      {
        heading: '2. Identități și Inegalități Auxiliare Esențiale',
        badge: 'Arme de Lucru',
        badgeColor: 'amber',
        content_html: `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="p-3 rounded-lg bg-slate-900/85 border border-slate-700">
              <span class="text-xs font-bold text-amber-400 block mb-1">Identități cu Arctangentă</span>
              <p class="text-xs text-slate-300">
                $$\\operatorname{arctg} x + \\operatorname{arctg}\\left(\\frac{1}{x}\\right) = \\frac{\\pi}{2}, \\quad \\forall x > 0$$
                $$\\operatorname{arctg} x < x, \\quad \\forall x > 0$$
              </p>
            </div>
            <div class="p-3 rounded-lg bg-slate-900/85 border border-slate-700">
              <span class="text-xs font-bold text-amber-400 block mb-1">Diferență Trigonometrică</span>
              <p class="text-xs text-slate-300">
                $$\\sin(n+1)x - \\sin(n-1)x = 2\\sin x \\cos(nx)$$
              </p>
            </div>
            <div class="p-3 rounded-lg bg-slate-900/85 border border-slate-700">
              <span class="text-xs font-bold text-amber-400 block mb-1">Inegalitatea mediilor pentru numitori</span>
              <p class="text-xs text-slate-300">
                $$a^2 + b^2 \\ge 2ab$$
                Foarte des utilizată pentru a majora un numitor și a scăpa de variabila $x$ la calculul supremului!
              </p>
            </div>
            <div class="p-3 rounded-lg bg-slate-900/85 border border-slate-700">
              <span class="text-xs font-bold text-amber-400 block mb-1">Ridicarea la putere variabilă</span>
              <p class="text-xs text-slate-300">
                $$E = \\lim_{n\\to\\infty} u_n^{v_n} \\implies \\text{se scrie sub forma } e^{\\lim_{n\\to\\infty} v_n \\ln(u_n)}$$
              </p>
            </div>
          </div>
        `
      },
      {
        heading: '3. Teoremele de Transfer (Continuitate, Integrare, Derivare)',
        badge: 'Teoreme Cheie',
        badgeColor: 'purple',
        content_html: `
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div class="p-3 rounded-lg bg-slate-900/80 border border-slate-700">
              <div class="text-xs font-bold text-purple-300 mb-1">Transfer de Continuitate</div>
              <p class="text-xs text-slate-300">Dacă $f_n$ sunt continue și $f_n \\xrightarrow{u} f$ pe $A$, atunci $f$ este continuă pe $A$. <em>Truc: Dacă $f$ are discontinuitate $\\implies$ NON-uniformă!</em></p>
            </div>
            <div class="p-3 rounded-lg bg-slate-900/80 border border-slate-700">
              <div class="text-xs font-bold text-purple-300 mb-1">Transfer de Integrabilitate</div>
              <p class="text-xs text-slate-300">Dacă $f_n \\xrightarrow{u} f$ pe $[a, b]$, atunci:</p>
              $$\\lim_{n\\to\\infty} \\int_a^b f_n(x) dx = \\int_a^b f(x) dx$$
            </div>
            <div class="p-3 rounded-lg bg-slate-900/80 border border-slate-700">
              <div class="text-xs font-bold text-purple-300 mb-1">Transfer de Derivabilitate</div>
              <p class="text-xs text-slate-300">Dacă $f'_n \\xrightarrow{u} g$ pe $[a, b]$ și $f_n(x_0)$ converge, atunci:</p>
              $$\\lim_{n\\to\\infty} f'_n(x) = \\left(\\lim_{n\\to\\infty} f_n(x)\\right)'$$
            </div>
          </div>
        `
      }
    ]
  },

  serii_functii: {
    title: 'Serii de Funcții — Criteriul Weierstrass & Teoreme Operaționale',
    subtitle: 'Convergență simplă, absolută și uniformă, derivare și integrare termen cu termen',
    sections: [
      {
        heading: '1. Criteriul Majorării al lui Weierstrass (M-Test)',
        badge: 'Criteriul Nr. 1',
        badgeColor: 'emerald',
        content_html: `
          <p class="text-xs text-slate-300 mb-2">Este cel mai folosit criteriu în practică pentru a demonstra convergența uniformă a unei serii de funcții $\\sum u_n(x)$ pe o mulțime $A$:</p>
          <div class="p-3 rounded-lg bg-slate-900/90 border border-emerald-500/30">
            <ol class="list-decimal pl-5 text-xs text-slate-300 space-y-1">
              <li>Găsești o margine superioară $|u_n(x)| \\le M_n$ pentru orice $x \\in A$.</li>
              <li>Arăți că seria numerică $\\sum_{n=1}^\\infty M_n$ este convergentă.</li>
              <li><strong>Concluzie:</strong> Atunci seria $\\sum u_n(x)$ este absolut și <strong>uniform convergentă</strong> pe $A$!</li>
            </ol>
          </div>
        `
      },
      {
        heading: '2. Teoreme Operaționale (Trucuri de Calcul)',
        badge: 'Proprietăți',
        badgeColor: 'blue',
        content_html: `
          <p class="text-xs text-slate-300 mb-2">Dacă seria $\\sum u_n(x)$ converge uniform pe $A$:</p>
          <ul class="list-disc pl-5 text-xs text-slate-300 space-y-1">
            <li><strong>Continuitatea sumei:</strong> Dacă toți termenii $u_n(x)$ sunt funcții continue, atunci suma $S(x) = \\sum u_n(x)$ este o funcție continuă.</li>
            <li><strong>Integrarea termen cu termen:</strong> $\\int_a^b \\left(\\sum u_n(x)\\right) dx = \\sum \\left(\\int_a^b u_n(x) dx\\right)$.</li>
            <li><strong>Derivarea termen cu termen:</strong> Dacă seria derivatelor $\\sum u'_n(x)$ converge uniform, atunci $\\left(\\sum u_n(x)\\right)' = \\sum u'_n(x)$.</li>
          </ul>
        `
      }
    ]
  },

  serii_puteri_taylor: {
    title: 'Serii de Puteri & Taylor — Dezvoltări Suplimentare & Inegalități de Eroare',
    subtitle: 'Raza de convergență R, dezvoltări binomiale, radicali, evaluarea erorii și aproximări numerice exacte',
    sections: [
      {
        heading: '1. Calculul Razei de Convergență R',
        badge: 'Hadamard & D\'Alembert',
        badgeColor: 'blue',
        content_html: `
          <p class="text-xs text-slate-300 mb-2">Pentru $\\sum_{n=0}^\\infty a_n (x - x_0)^n$, raza $R$ se calculează cu:</p>
          $$R = \\lim_{n \\to \\infty} \\left|\\frac{a_n}{a_{n+1}}\\right| \\quad \\text{sau} \\quad R = \\frac{1}{\\lim \\sqrt[n]{|a_n|}}$$
          <p class="text-xs text-slate-300">Seria converge absolut pe $(x_0-R, x_0+R)$. În capete ($x = x_0 \\pm R$) se înlocuiește direct și se studiază seriile numerice obținute.</p>
        `
      },
      {
        heading: '2. Formula lui Taylor cu Rest (Lagrange, Peano, Cauchy)',
        badge: 'Polinomul Taylor',
        badgeColor: 'teal',
        content_html: `
          <p class="text-xs text-slate-300 mb-2">Pentru $f \\in C^{n+1}$ pe o vecinătate a lui $x_0$, formula lui Taylor de ordin $n$ este:</p>
          $$f(x) = T_n(x) + R_n(x) = \\sum_{k=0}^n \\frac{f^{(k)}(x_0)}{k!} (x - x_0)^k + R_n(x)$$
          <div class="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs mt-3">
            <div class="p-2.5 rounded bg-slate-950 border border-slate-800">
              <span class="font-bold text-emerald-400 block mb-1">Restul Lagrange</span>
              $$R_n(x) = \\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x - x_0)^{n+1}$$
              <span class="text-[11px] text-slate-400">$\\xi$ între $x_0$ și $x$. Util pentru estimarea numerică a erorii.</span>
            </div>
            <div class="p-2.5 rounded bg-slate-950 border border-slate-800">
              <span class="font-bold text-cyan-400 block mb-1">Restul Peano</span>
              $$R_n(x) = o\\left((x - x_0)^n\\right)$$
              <span class="text-[11px] text-slate-400">când $x \\to x_0$. Util pentru calculul rapid al limitelor de funcții.</span>
            </div>
            <div class="p-2.5 rounded bg-slate-950 border border-slate-800">
              <span class="font-bold text-violet-400 block mb-1">Restul Cauchy</span>
              $$R_n(x) = \\frac{f^{(n+1)}(\\xi)}{n!}(1-\\theta)^n (x - x_0)^{n+1}$$
              <span class="text-[11px] text-slate-400">$\\xi = x_0 + \\theta(x-x_0), \\theta \\in (0,1)$.</span>
            </div>
          </div>
          <p class="text-xs text-slate-400 mt-2">Când $x_0 = 0$, obținem <strong>Formula lui Maclaurin</strong>. Dacă $\\lim_{n\\to\\infty} R_n(x) = 0$, seria Taylor coincide cu $f(x)$.</p>
        `
      },
      {
        heading: '3. Dezvoltări Fundamentale Suplimentare',
        badge: 'Dezvoltări Cheie',
        badgeColor: 'emerald',
        content_html: `
          <div class="overflow-x-auto rounded-lg border border-slate-700/80">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-900/90 text-slate-300 border-b border-slate-700">
                <tr>
                  <th class="py-2 px-3">Funcția</th>
                  <th class="py-2 px-3">Dezvoltarea în Serie de Puteri</th>
                  <th class="py-2 px-3">Interval de valabilitate</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-800 bg-slate-900/40">
                <tr>
                  <td class="py-2 px-3 font-semibold text-white">$\\sqrt{1+x}$</td>
                  <td class="py-2 px-3">$$1 + \\frac{x}{2} + \\sum_{n=2}^\\infty (-1)^{n-1} \\frac{1\\cdot 3 \\cdots (2n-3)}{2\\cdot 4 \\cdots (2n)} x^n$$</td>
                  <td class="py-2 px-3 text-emerald-300">$x \\in [-1, 1]$</td>
                </tr>
                <tr>
                  <td class="py-2 px-3 font-semibold text-white">$\\frac{1}{\\sqrt{1+x}}$</td>
                  <td class="py-2 px-3">$$1 + \\sum_{n=1}^\\infty (-1)^n \\frac{1\\cdot 3 \\cdots (2n-1)}{2\\cdot 4 \\cdots (2n)} x^n$$</td>
                  <td class="py-2 px-3 text-emerald-300">$x \\in (-1, 1]$</td>
                </tr>
                <tr>
                  <td class="py-2 px-3 font-semibold text-white">$\\frac{1}{\\sqrt{1-x^2}}$</td>
                  <td class="py-2 px-3">$$1 + \\sum_{n=1}^\\infty \\frac{1\\cdot 3 \\cdots (2n-1)}{2\\cdot 4 \\cdots (2n)} x^{2n}$$</td>
                  <td class="py-2 px-3 text-emerald-300">$x \\in (-1, 1)$</td>
                </tr>
                <tr>
                  <td class="py-2 px-3 font-semibold text-white">$\\arcsin x$</td>
                  <td class="py-2 px-3">$$x + \\sum_{n=1}^\\infty \\frac{1\\cdot 3 \\cdots (2n-1)}{2\\cdot 4 \\cdots (2n)} \\frac{x^{2n+1}}{2n+1}$$</td>
                  <td class="py-2 px-3 text-emerald-300">$x \\in [-1, 1]$</td>
                </tr>
                <tr>
                  <td class="py-2 px-3 font-semibold text-white">$\\ln(x + \\sqrt{1+x^2})$</td>
                  <td class="py-2 px-3">$$x + \\sum_{n=1}^\\infty (-1)^n \\frac{1\\cdot 3 \\cdots (2n-1)}{2\\cdot 4 \\cdots (2n)} \\frac{x^{2n+1}}{2n+1}$$</td>
                  <td class="py-2 px-3 text-emerald-300">$x \\in [-1, 1]$</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        heading: '4. Inegalități & Formule de Aproximare (Evaluarea Erorii)',
        badge: 'Zecimale Exacte',
        badgeColor: 'amber',
        content_html: `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="p-3 rounded-lg bg-slate-900/90 border border-slate-700">
              <span class="text-xs font-bold text-amber-400 block mb-1">Aproximarea lui $\\sqrt{1+x}$ ($x > 0$)</span>
              $$0 < \\sqrt{1+x} - \\left(1 + \\frac{x}{2} - \\frac{x^2}{8}\\right) < \\frac{x^3}{16}$$
              <p class="text-[11px] text-slate-400 mt-1">Exemplu: Pentru $x \\in [0, 1/10]$, eroarea este $< 0{,}0000625$.</p>
            </div>
            <div class="p-3 rounded-lg bg-slate-900/90 border border-slate-700">
              <span class="text-xs font-bold text-amber-400 block mb-1">Aproximarea lui $\\sqrt[3]{1+x}$ ($x > 0$)</span>
              $$0 < \\sqrt[3]{1+x} - \\left(1 + \\frac{x}{3} - \\frac{x^2}{9}\\right) < \\frac{x^3}{16}$$
            </div>
          </div>
        `
      }
    ]
  },

  derivate_partiale: {
    title: 'Derivate Parțiale — Funcții Compuse & Teorema lui Schwarz',
    subtitle: 'Regula lanțului pentru funcții arbitrare g(u, v), derivarea produsului și metodologia pas cu pas',
    sections: [
      {
        heading: '1. Regula de Derivare a Funcțiilor Compuse Arbitrare $f = g(u, v)$',
        badge: 'Chain Rule',
        badgeColor: 'blue',
        content_html: `
          <p class="text-xs text-slate-300 mb-2">Când $f(x, y, z) = g(u(x, y, z), v(x, y, z))$, derivatele parțiale de ordinul I sunt:</p>
          $$\\frac{\\partial f}{\\partial x} = g'_u \\frac{\\partial u}{\\partial x} + g'_v \\frac{\\partial v}{\\partial x}, \\qquad \\frac{\\partial f}{\\partial y} = g'_u \\frac{\\partial u}{\\partial y} + g'_v \\frac{\\partial v}{\\partial y}, \\qquad \\frac{\\partial f}{\\partial z} = g'_u \\frac{\\partial u}{\\partial z} + g'_v \\frac{\\partial v}{\\partial z}$$
          <div class="p-3 rounded-lg bg-slate-900/90 border border-emerald-500/30 mt-2">
            <span class="text-xs font-bold text-emerald-400 block mb-1">Metodologia Pas cu Pas de Examen:</span>
            <ol class="list-decimal pl-5 text-xs text-slate-300 space-y-0.5">
              <li>Notează argumentele interioare: $u = \\dots, v = \\dots$.</li>
              <li>Calculează derivatele parțiale ale argumentelor: $u'_x, u'_y, u'_z, v'_x, v'_y, v'_z$.</li>
              <li>Scrie derivatele lui $f$ prin formula lanțului cu $g'_u$ și $g'_v$.</li>
              <li>Înlocuiește în ecuația dată și desfa parantezele — toți termenii necunoscuți se vor reduce reciproc, obținând $0 = 0$!</li>
            </ol>
          </div>
        `
      },
      {
        heading: '2. Derivarea Produsului $f(x, y) = x \\cdot g(x^2 - y^2)$',
        badge: 'Regula Produsului',
        badgeColor: 'amber',
        content_html: `
          <p class="text-xs text-slate-300 mb-2">Când funcția conține factori multiplicativi în fața funcției compuse:</p>
          $$\\frac{\\partial f}{\\partial x} = (x)'_x \\cdot g(x^2 - y^2) + x \\cdot \\big(g(x^2 - y^2)\\big)'_x = 1 \\cdot g(u) + x \\cdot (g'_u \\cdot 2x) = g(u) + 2x^2 g'_u$$
          $$\\frac{\\partial f}{\\partial y} = x \\cdot \\big(g(x^2 - y^2)\\big)'_y = x \\cdot (g'_u \\cdot (-2y)) = -2xy g'_u$$
        `
      }
    ]
  },

  continuitate_diferentiabilitate: {
    title: 'Continuitate & Diferențiabilitate în ℝⁿ — Harta Implicațiilor & Capcane',
    subtitle: 'Limite iterate vs pe direcții, derivata după o direcție și ierarhia completă de diferențiabilitate',
    sections: [
      {
        heading: '1. Harta Implicațiilor Logice (Arma împotriva Capcanelor)',
        badge: 'Esențial Examen',
        badgeColor: 'emerald',
        content_html: `
          <div class="p-3.5 bg-slate-900 rounded-xl border border-emerald-500/40 text-center mb-3">
            <span class="text-xs sm:text-sm font-mono font-bold text-emerald-300">
              f ∈ C¹ &nbsp;⇒&nbsp; f Diferențiabilă Fréchet &nbsp;⇒&nbsp; f Continuă
            </span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div class="p-3 rounded-lg bg-slate-900 border border-slate-700">
              <span class="font-bold text-amber-400 block mb-1">Ce IMPLICĂ diferențiabilitatea:</span>
              <ul class="list-disc pl-4 space-y-1 text-slate-300">
                <li>$f$ este obligatoriu <strong>continuă</strong>.</li>
                <li>Există ambele derivate parțiale $\\frac{\\partial f}{\\partial x}, \\frac{\\partial f}{\\partial y}$.</li>
                <li>Există derivata după <strong>orice direcție</strong> și se calculează cu gradientul: $\\frac{df}{d\\vec{u}} = \\nabla f \\cdot \\vec{u}$.</li>
              </ul>
            </div>
            <div class="p-3 rounded-lg bg-slate-900 border border-rose-500/30">
              <span class="font-bold text-rose-400 block mb-1">Ce NU este valabil (Capcanele clasice):</span>
              <ul class="list-disc pl-4 space-y-1 text-slate-300">
                <li>Existența derivatelor parțiale <strong>NU implică diferențiabilitatea</strong>!</li>
                <li>Existența derivatelor după orice direcție <strong>NU garantează nici măcar continuitatea</strong>!</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        heading: '2. Derivata după o Direcție $\\frac{df}{d\\vec{u}}$',
        badge: 'Versor Normalizat',
        badgeColor: 'blue',
        content_html: `
          <p class="text-xs text-slate-300 mb-2"><strong>Atenție maximă:</strong> Direcția trebuie să fie un <strong>versor</strong> (norma $= 1$). Dacă primești un vector oarecare $\\vec{v}$, normalizează-l: $\\vec{u} = \\frac{\\vec{v}}{\\|\\vec{v}\\|}$.</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div class="p-2.5 rounded-lg bg-slate-900 border border-slate-700">
              <span class="text-blue-300 font-bold block mb-0.5">Dacă $f$ este diferențiabilă:</span>
              $$\\frac{df}{d\\vec{u}} = \\nabla f \\cdot \\vec{u} = \\frac{\\partial f}{\\partial x}u_1 + \\frac{\\partial f}{\\partial y}u_2 + \\frac{\\partial f}{\\partial z}u_3$$
            </div>
            <div class="p-2.5 rounded-lg bg-slate-900 border border-slate-700">
              <span class="text-blue-300 font-bold block mb-0.5">Dacă $f$ NU este diferențiabilă:</span>
              $$\\frac{df}{d\\vec{u}}(x_0, y_0) = \\lim_{t \\to 0} \\frac{f(x_0 + tu_1, y_0 + tu_2) - f(x_0, y_0)}{t}$$
            </div>
          </div>
        `
      }
    ]
  },

  extreme_locale: {
    title: 'Extreme Locale în ℝ² și ℝ³ — Regula Hessianei & Criteriul Sylvester',
    subtitle: 'Puncte staționare, matricea Hessiană, regula rt - s², Sylvester și studiul prin definiție',
    sections: [
      {
        heading: '1. Clasificarea în ℝ² (Regula r, s, t)',
        badge: 'Algoritm R²',
        badgeColor: 'emerald',
        content_html: `
          <p class="text-xs text-slate-300 mb-2">Rezolvăm $f'_x = 0, f'_y = 0 \\implies M_0(x_0, y_0)$. Calculăm $r = f''_{xx}, s = f''_{xy}, t = f''_{yy}, \\Delta = rt - s^2$:</p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs">
            <div class="p-2.5 rounded-lg bg-slate-900 border border-emerald-500/30">
              <strong class="text-emerald-400 block mb-0.5">$\\Delta > 0, r > 0$</strong>
              Minim local strict
            </div>
            <div class="p-2.5 rounded-lg bg-slate-900 border border-blue-500/30">
              <strong class="text-blue-400 block mb-0.5">$\\Delta > 0, r < 0$</strong>
              Maxim local strict
            </div>
            <div class="p-2.5 rounded-lg bg-slate-900 border border-rose-500/30">
              <strong class="text-rose-400 block mb-0.5">$\\Delta < 0$</strong>
              Punct șa (nu e extrem)
            </div>
          </div>
          <p class="text-xs text-amber-300 mt-2">Dacă $\\Delta = 0$, cazul este dubios: restrângem diferența $f(x, y) - f(x_0, y_0)$ într-un pătrat perfect (ex: $2(x^2 - 1/4)^2 \\ge 0 \\implies$ minim).</p>
        `
      },
      {
        heading: '2. Clasificarea în ℝ³ (Criteriul lui Sylvester)',
        badge: 'Algoritm R³',
        badgeColor: 'blue',
        content_html: `
          <p class="text-xs text-slate-300 mb-2">Calculăm minorii principali diagonali ai Hessianei $H$:</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div class="p-2.5 rounded-lg bg-slate-900 border border-emerald-500/30">
              <strong class="text-emerald-400 block mb-1">Minim local:</strong>
              $$\\Delta_1 > 0, \\quad \\Delta_2 > 0, \\quad \\Delta_3 > 0$$
            </div>
            <div class="p-2.5 rounded-lg bg-slate-900 border border-amber-500/30">
              <strong class="text-amber-400 block mb-1">Maxim local:</strong>
              $$\\Delta_1 < 0, \\quad \\Delta_2 > 0, \\quad \\Delta_3 < 0$$
              (Semnele alternează pornind cu minus!)
            </div>
          </div>
        `
      }
    ]
  },

  extreme_cu_legaturi: {
    title: 'Extreme cu Legături — Algoritmul Lagrange Pas cu Pas',
    subtitle: 'Funcția lui Lagrange, diferențierea legăturii g(x, y) = 0 și determinarea semnului lui d²Φ = K dx²',
    sections: [
      {
        heading: '1. Algoritmul Practic Complet al Multiplicatorilor lui Lagrange',
        badge: 'Ghid Pas cu Pas',
        badgeColor: 'purple',
        content_html: `
          <div class="p-4 rounded-xl bg-slate-900/90 border border-purple-500/30 space-y-3 text-xs text-slate-300">
            <div>
              <strong class="text-white block mb-0.5">Pasul 1: Construirea funcției lui Lagrange:</strong>
              $$\\Phi(x, y, \\lambda) = f(x, y) + \\lambda \\cdot g(x, y)$$
            </div>
            <div>
              <strong class="text-white block mb-0.5">Pasul 2: Punctele staționare:</strong>
              Rezolvăm sistemul $\\Phi'_x = 0, \\Phi'_y = 0, g(x, y) = 0 \\implies M_0(x_0, y_0)$ și $\\lambda_0$.
            </div>
            <div>
              <strong class="text-white block mb-0.5">Pasul 3: Diferențiala a doua a lui $\\Phi$:</strong>
              $$d^2\\Phi(M_0) = A dx^2 + 2B dx dy + C dy^2, \\quad A = \\Phi''_{xx}, B = \\Phi''_{xy}, C = \\Phi''_{yy}$$
            </div>
            <div>
              <strong class="text-white block mb-0.5">Pasul 4: Diferențierea legăturii în $M_0$:</strong>
              $$g'_x(M_0) dx + g'_y(M_0) dy = 0 \\implies dy = -\\frac{g'_x(M_0)}{g'_y(M_0)} dx$$
            </div>
            <div>
              <strong class="text-white block mb-0.5">Pasul 5: Concluzia naturii extremului:</strong>
              Înlocuind $dy$ în $d^2\\Phi(M_0)$, obținem o formă $K dx^2$:
              <div class="grid grid-cols-2 gap-2 mt-1.5 font-bold">
                <div class="p-2 bg-slate-800 rounded text-emerald-400">Dacă $K > 0 \\implies$ Minim condiționat</div>
                <div class="p-2 bg-slate-800 rounded text-amber-400">Dacă $K < 0 \\implies$ Maxim condiționat</div>
              </div>
            </div>
          </div>
        `
      }
    ]
  },

  functii_implicite: {
    title: 'Teorema Funcțiilor Implicite — Cele 3 Tipologii de Examen',
    subtitle: 'Relație explicită, relație compusă F(u, v) = 0 și relație cu funcție necunoscută z = f(u)',
    sections: [
      {
        heading: '1. Cele 3 Tipuri de Probleme din PDF',
        badge: 'Ghid de Lucru',
        badgeColor: 'blue',
        content_html: `
          <div class="space-y-3 text-xs text-slate-300">
            <div class="p-3 rounded-lg bg-slate-900 border border-slate-700">
              <strong class="text-white block mb-1">Tipul 1: Relație explicită $F(x, y, z) = 0$</strong>
              <p>Formula directă cu minus (condiție $F'_z \\neq 0$):</p>
              $$\\frac{\\partial z}{\\partial x} = -\\frac{F'_x}{F'_z}, \\qquad \\frac{\\partial z}{\\partial y} = -\\frac{F'_y}{F'_z}$$
            </div>
            <div class="p-3 rounded-lg bg-slate-900 border border-slate-700">
              <strong class="text-white block mb-1">Tipul 2: Relație compusă $F(u, v) = 0$ (Exercițiul a din PDF)</strong>
              <p>Unde $u = x+y+z, v = xyz$. Diferențiem total relația în raport cu $x$ și $y$ și izolăm derivatele parțiale:</p>
              $$F'_u\\left(\\frac{\\partial u}{\\partial x} + \\frac{\\partial u}{\\partial z}\\frac{\\partial z}{\\partial x}\\right) + F'_v\\left(\\frac{\\partial v}{\\partial x} + \\frac{\\partial v}{\\partial z}\\frac{\\partial z}{\\partial x}\\right) = 0$$
            </div>
            <div class="p-3 rounded-lg bg-slate-900 border border-slate-700">
              <strong class="text-white block mb-1">Tipul 3: Relație cu funcție necunoscută $z = f(u)$ (Exercițiile b și c din PDF)</strong>
              <p>Pentru $y^2 + z^2 = f(x - yz)$, derivăm direct ambii membri în raport cu $x$ și $y$:</p>
              $$2z \\frac{\\partial z}{\\partial x} = f'(x - yz)\\left(1 - y \\frac{\\partial z}{\\partial x}\\right) \\implies \\text{se scoate } \\frac{\\partial z}{\\partial x}$$
            </div>
          </div>
        `
      }
    ]
  },

  integrale_improprii: {
    title: 'Integrale Improprii & Funcțiile Γ, B — Formule Gata Demonstrat & Leibniz',
    subtitle: 'Integrale etalon, formule speciale gata de utilizat și derivarea sub semnul integrală',
    sections: [
      {
        heading: '1. Integrale Etalon de Referință',
        badge: 'Etaloane',
        badgeColor: 'blue',
        content_html: `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div class="p-3 rounded-lg bg-slate-900 border border-blue-500/30">
              <strong class="text-blue-300 block mb-1">La infinit (Speța I): $\\int_a^\\infty \\frac{1}{x^p} dx$ ($a > 0$)</strong>
              $$\\text{Convergentă dacă } p > 1, \\quad \\text{Divergentă dacă } p \\le 1$$
            </div>
            <div class="p-3 rounded-lg bg-slate-900 border border-amber-500/30">
              <strong class="text-amber-300 block mb-1">În punct singular (Speța a II-a): $\\int_a^b \\frac{1}{(x-a)^p} dx$</strong>
              $$\\text{Convergentă dacă } p < 1, \\quad \\text{Divergentă dacă } p \\ge 1$$
            </div>
          </div>
        `
      },
      {
        heading: '2. Formule Speciale Gata Demonstrat',
        badge: 'Scurtături Masive',
        badgeColor: 'emerald',
        content_html: `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div class="p-3 rounded-lg bg-slate-900 border border-emerald-500/30">
              <span class="text-emerald-400 font-bold block mb-1">Integrala cu putere la numitor:</span>
              $$\\int_0^\\infty \\frac{1}{x^a + 1} dx = \\frac{\\pi/a}{\\sin(\\pi/a)} \\quad (a > 1)$$
            </div>
            <div class="p-3 rounded-lg bg-slate-900 border border-emerald-500/30">
              <span class="text-emerald-400 font-bold block mb-1">Integrala cu logaritm:</span>
              $$\\int_0^\\infty \\frac{x^{a-1} \\ln x}{1 + x} dx = -\\frac{\\pi^2 \\operatorname{ctg}(a\\pi)}{\\sin(a\\pi)} \\quad (a \\in (0, 1))$$
            </div>
          </div>
        `
      },
      {
        heading: '3. Regula lui Leibniz de Derivare sub Semnul Integrală',
        badge: 'Integrale cu Parametri',
        badgeColor: 'purple',
        content_html: `
          <p class="text-xs text-slate-300 mb-2">Pentru $I(y) = \\int_a^b f(x, y) dx$, dacă derivăm în raport cu parametrul $y$:</p>
          $$I'(y) = \\int_a^b \\frac{\\partial f}{\\partial y}(x, y) dx$$
          <p class="text-xs text-slate-400">Exemplu Frullani: $I(y) = \\int_0^\\infty \\frac{e^{-x} - e^{-yx}}{x} dx \\implies I'(y) = \\int_0^\\infty e^{-yx} dx = \\frac{1}{y} \\implies I(y) = \\ln y$.</p>
        `
      }
    ]
  },

  integrale_curbilinii: {
    title: 'Integrale Curbilinii — Lungimi de Curbe, Speța I, II & Potențial Scalar',
    subtitle: 'Formule pentru curbe 2D/3D, calculul lucrului mecanic și independența de drum',
    sections: [
      {
        heading: '1. Lungimea unei Curbe',
        badge: 'Formule L',
        badgeColor: 'blue',
        content_html: `
          <ul class="text-xs text-slate-300 space-y-1">
            <li><strong>Parametrizată 2D:</strong> $L = \\int_a^b \\sqrt{x'(t)^2 + y'(t)^2} dt$</li>
            <li><strong>Parametrizată 3D:</strong> $L = \\int_a^b \\sqrt{x'(t)^2 + y'(t)^2 + z'(t)^2} dt$</li>
            <li><strong>Explicită $y = f(x)$:</strong> $L = \\int_a^b \\sqrt{1 + f'(x)^2} dx$</li>
            <li><strong>Coordonate polare $r = r(\\varphi)$:</strong> $L = \\int_{\\alpha}^{\\beta} \\sqrt{r(\\varphi)^2 + r'(\\varphi)^2} d\\varphi$</li>
          </ul>
        `
      },
      {
        heading: '2. Independența de Drum & Câmpuri Conservative',
        badge: 'Potențial Scalar',
        badgeColor: 'emerald',
        content_html: `
          <p class="text-xs text-slate-300 mb-2">Dacă $\\frac{\\partial P}{\\partial y} = \\frac{\\partial Q}{\\partial x}, \\frac{\\partial P}{\\partial z} = \\frac{\\partial R}{\\partial x}, \\frac{\\partial Q}{\\partial z} = \\frac{\\partial R}{\\partial y}$, integrala nu depinde de drum:</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div class="p-2.5 rounded-lg bg-slate-900 border border-slate-700">
              <strong class="text-white block mb-0.5">Metoda 1: Potențialul $U$</strong>
              Găsim $U(x, y, z)$ cu $\\nabla U = (P, Q, R)$. Soluția este pur și simplu $U(B) - U(A)$.
            </div>
            <div class="p-2.5 rounded-lg bg-slate-900 border border-slate-700">
              <strong class="text-white block mb-0.5">Metoda 2: Segmente paralele cu axele</strong>
              Construim drumul $A(x_A, y_A, z_A) \\to (x_B, y_A, z_A) \\to (x_B, y_B, z_A) \\to B(x_B, y_B, z_B)$ unde pe fiecare bucată două coordonate sunt constante!
            </div>
          </div>
        `
      }
    ]
  },

  integrale_triple_suprafata: {
    title: 'Integrale Triple & de Suprafață — Fubini, Cilindrice, Sferice & Aplicații',
    subtitle: 'Teorema lui Fubini, masa, centrul de greutate, momente de inerție și aria unei suprafețe',
    sections: [
      {
        heading: '1. Aplicații Practice în Fizică și Geometrie',
        badge: 'Aplicații',
        badgeColor: 'emerald',
        content_html: `
          <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
            <div class="p-2.5 rounded-lg bg-slate-900 border border-slate-700">
              <strong class="text-emerald-400 block mb-0.5">Masa corpului</strong>
              $$M = \\iiint_V \\rho(x, y, z) dx dy dz$$
            </div>
            <div class="p-2.5 rounded-lg bg-slate-900 border border-slate-700">
              <strong class="text-blue-400 block mb-0.5">Centrul de greutate</strong>
              $$x_G = \\frac{1}{M}\\iiint x\\rho dV, \\; y_G = \\frac{1}{M}\\iiint y\\rho dV$$
            </div>
            <div class="p-2.5 rounded-lg bg-slate-900 border border-slate-700">
              <strong class="text-purple-400 block mb-0.5">Momentul de inerție $I_z$</strong>
              $$I_z = \\iiint (x^2 + y^2)\\rho(x, y, z) dV$$
            </div>
          </div>
        `
      },
      {
        heading: '2. Regula de Orientare la Flux (Integrala de Suprafață de Speța a II-a)',
        badge: 'Orientare Suprafețe',
        badgeColor: 'amber',
        content_html: `
          <p class="text-xs text-slate-300 mb-2">Pentru $z = z(x, y)$ proiectată pe domeniul $D$ din planul $xOy$:</p>
          <ul class="list-disc pl-5 text-xs text-slate-300 space-y-1">
            <li><strong>Orientare superioară</strong> (normala face unghi ascuțit cu $Oz$, $n_z > 0$): $$\\iint_S P dy\\wedge dz + Q dz\\wedge dx + R dx\\wedge dy = \\iint_D \\left(-P \\frac{\\partial z}{\\partial x} - Q \\frac{\\partial z}{\\partial y} + R\\right) dx dy$$</li>
            <li><strong>Orientare inferioară</strong> (normala face unghi obtuz cu $Oz$): se înmulțește rezultatul cu $-1$.</li>
          </ul>
        `
      }
    ]
  },

  formule_integrale: {
    title: 'Marile Formule Integrale: Stokes, Gauss-Ostrogradski & Green',
    subtitle: 'Pașii exacți de rezolvare și calculul ariei plane cu integrala curbilinie',
    sections: [
      {
        heading: '1. Formula lui Stokes (Circulație 3D $\\to$ Fluxul Rotorului)',
        badge: 'Stokes',
        badgeColor: 'blue',
        content_html: `
          $$\\oint_C P dx + Q dy + R dz = \\iint_S \\left(\\frac{\\partial R}{\\partial y} - \\frac{\\partial Q}{\\partial z}\\right)dy\\wedge dz + \\left(\\frac{\\partial P}{\\partial z} - \\frac{\\partial R}{\\partial x}\\right)dz\\wedge dx + \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right)dx\\wedge dy$$
          <p class="text-xs text-slate-300 mt-2"><strong>Pași de rezolvare:</strong> 1. Identifică $P, Q, R$. 2. Calculează rotorul $\\operatorname{rot}\\vec{F}$. 3. Proiectează pe planul curbei. 4. Evaluează integrala dublă rezultată.</p>
        `
      },
      {
        heading: '2. Formula lui Gauss-Ostrogradski (Teorema Divergenței)',
        badge: 'Gauss',
        badgeColor: 'purple',
        content_html: `
          $$\\oiint_S P dy\\wedge dz + Q dz\\wedge dx + R dx\\wedge dy = \\iiint_K \\left(\\frac{\\partial P}{\\partial x} + \\frac{\\partial Q}{\\partial y} + \\frac{\\partial R}{\\partial z}\\right) dx dy dz$$
          <p class="text-xs text-slate-300 mt-2"><strong>Regulă esențială:</strong> Se aplică EXCLUSIV pe suprafețe ÎNCHISE! Dacă suprafața e deschisă, adaugă capacul plan, aplică Gauss pe volum și scade fluxul prin capac.</p>
        `
      },
      {
        heading: '3. Formula lui Green și Calculul Ariilor cu Integrala Curbilinie',
        badge: 'Green & Arii',
        badgeColor: 'emerald',
        content_html: `
          $$\\oint_\\gamma P dx + Q dy = \\iint_D \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right) dx dy$$
          <div class="p-2.5 rounded-lg bg-slate-900 border border-emerald-500/30 mt-2 text-xs">
            <strong class="text-emerald-400 block mb-0.5">Calculul ariei unei mulțimi plane:</strong>
            $$\\operatorname{Aria}(D) = \\frac{1}{2} \\oint_\\gamma (x dy - y dx) = \\oint_\\gamma x dy = -\\oint_\\gamma y dx$$
            Se parametrizează conturul $x = x(t), y = y(t), t \\in [t_1, t_2]$ și se calculează integrala definită $x dy - y dx = (x y' - y x') dt$.
          </div>
        `
      }
    ]
  }
};
