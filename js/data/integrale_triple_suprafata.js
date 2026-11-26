// Exercitii din Capitolul: Integrale triple si de suprafata (Paginile 22 - 24, 42 exercitii)
window.EXERCISES_INTEGRALE_TRIPLE_SUPRAFATA = [
  // ==========================================================================
  // INTEGRALE TRIPLE � I. Sa se calculeze integralele triple (Pag. 22, Ex. 1 - 9)
  // ==========================================================================
  {
    id: "IT-1-01",
    chapterId: "integrale_triple_suprafata",
    page: 22,
    number: "I.1",
    category: "I. Calculul integralelor triple (Ex. 1�9)",
    statement: "Sa se calculeze integrala tripla: $$\\iiint_K \\frac{1}{\\sqrt{x + y + z + 1}} \\, dx\\,dy\\,dz$$ unde $K$ este marginita de suprafe?ele de ecua?ii $x = 0,\\; y = 0,\\; z = 0,\\; x + y + z = 3$.",
    difficulty: "U?or",
    hints: "Trece?i la integrale iterate pe tetraedrul $0 \\le x \\le 3,\\; 0 \\le y \\le 3-x,\\; 0 \\le z \\le 3-x-y$.",
    sampleSolution: "**1. Descrierea domeniului $K$ �n coordonate carteziene:**\nDomeniul $K$ este tetraedrul din primul octant marginit de planele de coordonate ?i de planul $x + y + z = 3$:\n$$K = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid 0 \\le x \\le 3,\\; 0 \\le y \\le 3 - x,\\; 0 \\le z \\le 3 - x - y\\}.$$\n\n**2. Calculul integralei interioare (dupa $z$):**\n$$I_1(x, y) = \\int_0^{3 - x - y} (x + y + z + 1)^{-1/2}\\,dz = \\left[2\\sqrt{x + y + z + 1}\\right]_{z=0}^{z=3-x-y}$$\n$$= 2\\sqrt{4} - 2\\sqrt{x + y + 1} = 4 - 2(x + y + 1)^{1/2}.$$\n\n**3. Calculul integralei intermediare (dupa $y$):**\n$$I_2(x) = \\int_0^{3 - x} \\left(4 - 2(x + y + 1)^{1/2}\\right)dy = \\left[4y - \\frac{4}{3}(x + y + 1)^{3/2}\\right]_{y=0}^{y=3-x}$$\n$$= 4(3 - x) - \\frac{4}{3}\\cdot 4^{3/2} + \\frac{4}{3}(x + 1)^{3/2} = \\frac{4}{3} - 4x + \\frac{4}{3}(x + 1)^{3/2}.$$\n\n**4. Calculul integralei exterioare (dupa $x$):**\n$$I = \\int_0^3 \\left(\\frac{4}{3} - 4x + \\frac{4}{3}(x + 1)^{3/2}\\right)dx = \\left[\\frac{4}{3}x - 2x^2 + \\frac{8}{15}(x + 1)^{5/2}\\right]_0^3$$\n$$= \\left(4 - 18 + \\frac{8}{15}\\cdot 32\\right) - \\frac{8}{15} = -14 + \\frac{248}{15} = \\frac{38}{15}.$$\n**Concluzie:** $I = \\frac{38}{15}$."
  },
  {
    id: "IT-1-02",
    chapterId: "integrale_triple_suprafata",
    page: 22,
    number: "I.2",
    category: "I. Calculul integralelor triple (Ex. 1�9)",
    statement: "Sa se calculeze integralele triple: $$\\text{a) } \\iiint_K z^2 \\, dx\\,dy\\,dz; \\qquad \\text{b) } \\iiint_K (x^2 + y^2 + z^2) \\, dx\\,dy\\,dz$$ unde $K$ este marginita de suprafe?ele de ecua?ii $x = 0,\\; y = 0,\\; z = 0,\\; x + y + z = a\\; (a > 0)$.",
    difficulty: "U?or",
    hints: "Prin simetrie, la punctul b) integrala este de $3$ ori integrala de la punctul a).",
    sampleSolution: "**a) Calculul integralei $I_a = \\iiint_K z^2\\,dx\\,dy\\,dz$:**\nDescriem tetraedrul $K$ convenabil ordon�nd variabilele sub forma:\n$$K = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid 0 \\le z \\le a,\\; 0 \\le y \\le a - z,\\; 0 \\le x \\le a - z - y\\}.$$\n1. **Integrala interioara (dupa $x$):**\n$$\\int_0^{a - z - y} dx = a - z - y.$$\n2. **Integrala intermediara (dupa $y$):**\n$$\\int_0^{a - z} (a - z - y)\\,dy = \\left[-\\frac{(a - z - y)^2}{2}\\right]_{y=0}^{y=a-z} = \\frac{(a - z)^2}{2}.$$\n3. **Integrala exterioara (dupa $z$):**\n$$I_a = \\int_0^a z^2 \\frac{(a - z)^2}{2}\\,dz = \\frac{1}{2}\\int_0^a (a^2 z^2 - 2a z^3 + z^4)\\,dz = \\frac{1}{2}\\left[\\frac{a^2 z^3}{3} - \\frac{2a z^4}{4} + \\frac{z^5}{5}\\right]_0^a$$\n$$= \\frac{a^5}{2}\\left(\\frac{1}{3} - \\frac{1}{2} + \\frac{1}{5}\\right) = \\frac{a^5}{2} \\cdot \\frac{1}{30} = \\frac{a^5}{60}.$$\n\n**b) Calculul integralei $I_b = \\iiint_K (x^2 + y^2 + z^2)\\,dx\\,dy\\,dz$:**\nDeoarece domeniul $K$ este invariant la orice permutare a variabilelor $(x, y, z)$, prin simetrie avem:\n$$\\iiint_K x^2\\,dx\\,dy\\,dz = \\iiint_K y^2\\,dx\\,dy\\,dz = \\iiint_K z^2\\,dx\\,dy\\,dz = \\frac{a^5}{60}.$$\nPrin urmare:\n$$I_b = 3 I_a = 3 \\cdot \\frac{a^5}{60} = \\frac{a^5}{20}.$$\n**Concluzie:** a) $I_a = \\frac{a^5}{60}$; b) $I_b = \\frac{a^5}{20}$."
  },
  {
    id: "IT-1-03",
    chapterId: "integrale_triple_suprafata",
    page: 22,
    number: "I.3",
    category: "I. Calculul integralelor triple (Ex. 1�9)",
    statement: "Sa se calculeze integrala tripla: $$\\iiint_K xyz \\, dx\\,dy\\,dz$$ unde $K$ este marginita de suprafe?ele de ecua?ii $x = 1,\\; y = 0,\\; y = 2x,\\; z = 0,\\; z = x^2 y^2 + 1$.",
    difficulty: "U?or",
    hints: "Proiec?ia pe planul $xOy$ este triunghiul $0 \\le x \\le 1,\\; 0 \\le y \\le 2x$, iar $0 \\le z \\le x^2 y^2 + 1$.",
    sampleSolution: "**1. Descrierea domeniului $K$:**\nProiec?ia lui $K$ pe planul $xOy$ este triunghiul marginit de $y = 0,\\; y = 2x$ ?i $x = 1$, deci:\n$$K = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid 0 \\le x \\le 1,\\; 0 \\le y \\le 2x,\\; 0 \\le z \\le x^2 y^2 + 1\\}.$$\n\n**2. Calculul integralei interioare (dupa $z$):**\n$$\\int_0^{x^2 y^2 + 1} xyz\\,dz = xy\\left[\\frac{z^2}{2}\\right]_0^{x^2 y^2 + 1} = \\frac{1}{2}xy(x^2 y^2 + 1)^2 = \\frac{1}{2}xy(x^4 y^4 + 2x^2 y^2 + 1).$$\n\n**3. Calculul integralei intermediare (dupa $y$):**\n$$\\frac{1}{2}x \\int_0^{2x} (x^4 y^5 + 2x^2 y^3 + y)\\,dy = \\frac{1}{2}x\\left[\\frac{x^4 y^6}{6} + \\frac{x^2 y^4}{2} + \\frac{y^2}{2}\\right]_{y=0}^{y=2x}$$\n$$= \\frac{1}{2}x\\left(\\frac{64x^{10}}{6} + 8x^6 + 2x^2\\right) = \\frac{16}{3}x^{11} + 4x^7 + x^3.$$\n\n**4. Calculul integralei exterioare (dupa $x$):**\n$$I = \\int_0^1 \\left(\\frac{16}{3}x^{11} + 4x^7 + x^3\\right)dx = \\left[\\frac{16}{36}x^{12} + \\frac{4}{8}x^8 + \\frac{x^4}{4}\\right]_0^1 = \\frac{4}{9} + \\frac{1}{2} + \\frac{1}{4} = \\frac{43}{36}.$$\n**Concluzie:** $I = \\frac{43}{36}$."
  },
  {
    id: "IT-1-04",
    chapterId: "integrale_triple_suprafata",
    page: 22,
    number: "I.4",
    category: "I. Calculul integralelor triple (Ex. 1�9)",
    statement: "Sa se calculeze integrala tripla: $$\\iiint_K (x^2 + y^2 - 17z^2) \\, dx\\,dy\\,dz$$ unde $K$ este marginita de sfera de ecua?ie $x^2 + y^2 + z^2 = a^2$.",
    difficulty: "Mediu",
    hints: "Folosi?i simetria sferei: $\\iiint_K x^2 dV = \\iiint_K y^2 dV = \\iiint_K z^2 dV = \\frac{1}{3} \\iiint_K (x^2+y^2+z^2) dV$.",
    sampleSolution: "**1. Transformarea �n coordonate sferice:**\nDomeniul $K: x^2 + y^2 + z^2 \\le a^2$ este bila de raza $a > 0$ centrata �n origine. Folosim coordonatele sferice:\n$$\\begin{cases} x = \\rho\\sin\\varphi\\cos\\theta \\\\ y = \\rho\\sin\\varphi\\sin\\theta \\\\ z = \\rho\\cos\\varphi \\end{cases}, \\quad \\rho \\in [0, a],\\; \\varphi \\in [0, \\pi],\\; \\theta \\in [0, 2\\pi], \\quad |J| = \\rho^2\\sin\\varphi.$$\n\n**2. Simplificarea prin simetrie (sau calcul direct):**\nDeoarece bila $K$ este simetrica la permutarea axelor, avem:\n$$\\iiint_K x^2\\,dx\\,dy\\,dz = \\iiint_K y^2\\,dx\\,dy\\,dz = \\iiint_K z^2\\,dx\\,dy\\,dz = \\frac{1}{3}\\iiint_K (x^2 + y^2 + z^2)\\,dx\\,dy\\,dz.$$\nAstfel:\n$$I = (1 + 1 - 17)\\iiint_K z^2\\,dx\\,dy\\,dz = -15 \\cdot \\frac{1}{3}\\iiint_K (x^2 + y^2 + z^2)\\,dx\\,dy\\,dz = -5\\iiint_K \\rho^2\\,dx\\,dy\\,dz.$$\n\n**3. Calculul integralei iterate �n coordonate sferice:**\n$$I = -5 \\int_0^{2\\pi} d\\theta \\int_0^\\pi \\sin\\varphi\\,d\\varphi \\int_0^a \\rho^2 \\cdot \\rho^2\\,d\\rho$$\n$$= -5 \\cdot \\left[\\theta\\right]_0^{2\\pi} \\cdot \\left[-\\cos\\varphi\\right]_0^\\pi \\cdot \\left[\\frac{\\rho^5}{5}\\right]_0^a = -5 \\cdot 2\\pi \\cdot 2 \\cdot \\frac{a^5}{5} = -4\\pi a^5.$$\n**Concluzie:** $I = -4\\pi a^5$."
  },
  {
    id: "IT-1-05",
    chapterId: "integrale_triple_suprafata",
    page: 22,
    number: "I.5",
    category: "I. Calculul integralelor triple (Ex. 1�9)",
    statement: "Sa se calculeze integrala tripla: $$\\iiint_K \\frac{1}{\\sqrt{x^2 + y^2 + z^2}} \\, dx\\,dy\\,dz$$ unde $S_1: x^2 + y^2 + z^2 = 3,\\; S_2: x^2 + y^2 + z^2 = 2z$, iar $K$ este situata �n exteriorul lui $S_1$ ?i �n interiorul lui $S_2$.",
    difficulty: "Mediu",
    hints: "�n coordonate sferice ($z = r\\cos\\theta$), condi?iile devin $\\sqrt{3} \\le r \\le 2\\cos\\theta$, de unde $\\cos\\theta \\ge \\frac{\\sqrt{3}}{2}$, deci $\\theta \\in [0, \\pi/6]$.",
    sampleSolution: "**1. Descrierea domeniului �n coordonate sferice:**\nFolosim coordonatele sferice $x = \\rho\\sin\\varphi\\cos\\theta,\\; y = \\rho\\sin\\varphi\\sin\\theta,\\; z = \\rho\\cos\\varphi$, cu jacobianul $|J| = \\rho^2\\sin\\varphi$.\nCondi?ia ca punctul sa fie �n exteriorul sferei $S_1$ ?i �n interiorul sferei $S_2$ se scrie:\n$$3 \\le x^2 + y^2 + z^2 \\le 2z \\iff 3 \\le \\rho^2 \\le 2\\rho\\cos\\varphi \\implies \\sqrt{3} \\le \\rho \\le 2\\cos\\varphi.$$\nPentru ca intervalul $[\\sqrt{3}, 2\\cos\\varphi]$ sa fie nevid, trebuie ca $\\sqrt{3} \\le 2\\cos\\varphi \\iff \\cos\\varphi \\ge \\frac{\\sqrt{3}}{2} \\implies \\varphi \\in \\left[0, \\frac{\\pi}{6}\\right]$, iar $\\theta \\in [0, 2\\pi]$.\n\n**2. Calculul integralelor iterate:**\nDeoarece $\\frac{1}{\\sqrt{x^2+y^2+z^2}} |J| = \\frac{1}{\\rho} \\cdot \\rho^2\\sin\\varphi = \\rho\\sin\\varphi$, ob?inem:\n- **Integrala interioara (dupa $\\rho$):**\n$$\\int_{\\sqrt{3}}^{2\\cos\\varphi} \\rho\\,d\\rho = \\left[\\frac{\\rho^2}{2}\\right]_{\\sqrt{3}}^{2\\cos\\varphi} = \\frac{4\\cos^2\\varphi - 3}{2}.$$\n- **Integrala intermediara (dupa $\\varphi$):**\n$$\\int_0^{\\pi/6} \\frac{4\\cos^2\\varphi - 3}{2}\\sin\\varphi\\,d\\varphi = \\frac{1}{2}\\left[-\\frac{4\\cos^3\\varphi}{3} + 3\\cos\\varphi\\right]_0^{\\pi/6}$$\n$$= \\frac{1}{2}\\left[\\left(-\\frac{4}{3}\\cdot\\frac{3\\sqrt{3}}{8} + \\frac{3\\sqrt{3}}{2}\\right) - \\left(-\\frac{4}{3} + 3\\right)\\right] = \\frac{1}{2}\\left(\\sqrt{3} - \\frac{5}{3}\\right) = \\frac{3\\sqrt{3} - 5}{6}.$$\n*(Verificare: $\\int_0^{\\pi/6} 2\\cos^2\\varphi\\sin\\varphi\\,d\\varphi = \\frac{2}{3}(1 - \\frac{3\\sqrt{3}}{8}) = \\frac{2}{3} - \\frac{\\sqrt{3}}{4}$, iar $-\\frac{3}{2}\\int_0^{\\pi/6}\\sin\\varphi\\,d\\varphi = -\\frac{3}{2}(1 - \\frac{\\sqrt{3}}{2}) = -\\frac{3}{2} + \\frac{3\\sqrt{3}}{4}$; suma lor este $\\frac{\\sqrt{3}}{2} - \\frac{5}{6} = \\frac{3\\sqrt{3}-5}{6} > 0$.)*\n- **Integrala exterioara (dupa $\\theta$):**\n$$I = \\int_0^{2\\pi} \\frac{3\\sqrt{3} - 5}{6}\\,d\\theta = 2\\pi \\cdot \\frac{3\\sqrt{3} - 5}{6} = \\frac{\\pi(3\\sqrt{3} - 5)}{3}.$$\n**Concluzie:** $I = \\frac{\\pi(3\\sqrt{3} - 5)}{3}$."
  },
  {
    id: "IT-1-06",
    chapterId: "integrale_triple_suprafata",
    page: 22,
    number: "I.6",
    category: "I. Calculul integralelor triple (Ex. 1�9)",
    statement: "Sa se calculeze integrala tripla: $$\\iiint_K (x^2 + y^2) \\, dx\\,dy\\,dz$$ unde $K$ este marginita de suprafa?a de ecua?ie $x^2 + y^2 + z^2 = x$.",
    difficulty: "Mediu",
    hints: "Sfera $(x - 1/2)^2 + y^2 + z^2 \\le (1/2)^2$ are raza $R = 1/2$ ?i centrul �n $(1/2, 0, 0)$.",
    sampleSolution: "**1. Transla?ia �n centrul sferei ?i trecerea la coordonate sferice:**\nCompletam patratul �n ecua?ia sferei:\n$$x^2 - x + y^2 + z^2 \\le 0 \\iff \\left(x - \\frac{1}{2}\\right)^2 + y^2 + z^2 \\le \\left(\\frac{1}{2}\\right)^2.$$\nEfectuam schimbarea de variabile (cu jacobianul $|J_1| = 1$) combinata cu coordonatele sferice pe bila de raza $R = \\frac{1}{2}$:\n$$\\begin{cases} x = \\frac{1}{2} + \\rho\\sin\\varphi\\cos\\theta \\\\ y = \\rho\\sin\\varphi\\sin\\theta \\\\ z = \\rho\\cos\\varphi \\end{cases}, \\quad \\rho \\in \\left[0, \\frac{1}{2}\\right],\\; \\varphi \\in [0, \\pi],\\; \\theta \\in [0, 2\\pi], \\quad |J| = \\rho^2\\sin\\varphi.$$\n\n**2. Dezvoltarea integrandului ?i calculul integralei:**\nNot�nd $u = x - \\frac{1}{2},\\; v = y,\\; w = z$ pe bila centrata �n origine $B: u^2 + v^2 + w^2 \\le R^2$ ($R = \\frac{1}{2}$):\n$$x^2 + y^2 = \\left(u + \\frac{1}{2}\\right)^2 + v^2 = \\frac{1}{4} + u + (u^2 + v^2).$$\n- Integrala lui $u$ pe bila simetrica $B$ este $0$ (func?ie impara).\n- Integrala constantei $\\frac{1}{4}$ este $\\frac{1}{4}\\operatorname{Vol}(B) = \\frac{1}{4} \\cdot \\frac{4\\pi R^3}{3} = \\frac{\\pi}{3}\\left(\\frac{1}{2}\\right)^3 = \\frac{\\pi}{24}$.\n- Prin simetria sferica ($\\iiint_B u^2 = \\iiint_B v^2 = \\iiint_B w^2 = \\frac{1}{3}\\iiint_B \\rho^2$):\n$$\\iiint_B (u^2 + v^2)\\,du\\,dv\\,dw = \\frac{2}{3}\\int_0^{2\\pi} d\\theta \\int_0^\\pi \\sin\\varphi\\,d\\varphi \\int_0^{1/2} \\rho^4\\,d\\rho = \\frac{2}{3} \\cdot 4\\pi \\cdot \\left[\\frac{\\rho^5}{5}\\right]_0^{1/2} = \\frac{8\\pi}{15 \\cdot 32} = \\frac{\\pi}{60}.$$\nAdun�nd termenii:\n$$I = \\frac{\\pi}{24} + \\frac{\\pi}{60} = \\frac{5\\pi + 2\\pi}{120} = \\frac{7\\pi}{120}.$$\n**Concluzie:** $I = \\frac{7\\pi}{120}$."
  },
  {
    id: "IT-1-07",
    chapterId: "integrale_triple_suprafata",
    page: 22,
    number: "I.7",
    category: "I. Calculul integralelor triple (Ex. 1�9)",
    statement: "Sa se calculeze integrala tripla: $$\\iiint_K x^2 z^2 \\, dx\\,dy\\,dz$$ unde $K$ este marginita de suprafa?a de ecua?ie $\\frac{x^2}{7^2} + \\frac{y^2}{5^2} + \\frac{z^2}{3^2} = 1$.",
    difficulty: "Mediu",
    hints: "Trece?i la coordonate sferice generalizate: $x = 7u,\\; y = 5v,\\; z = 3w$, cu jacobianul $J = 7 \\cdot 5 \\cdot 3 = 105$ pe sfera unitate $u^2+v^2+w^2 \\le 1$.",
    sampleSolution: "**1. Schimbarea la coordonate sferice generalizate:**\nPentru elipsoidul $\\frac{x^2}{7^2} + \\frac{y^2}{5^2} + \\frac{z^2}{3^2} \\le 1$, aplicam transformarea:\n$$\\begin{cases} x = 7\\rho\\sin\\varphi\\cos\\theta \\\\ y = 5\\rho\\sin\\varphi\\sin\\theta \\\\ z = 3\\rho\\cos\\varphi \\end{cases}, \\quad \\rho \\in [0, 1],\\; \\varphi \\in [0, \\pi],\\; \\theta \\in [0, 2\\pi].$$\nJacobianul transformarii este:\n$$|J| = 7 \\cdot 5 \\cdot 3 \\cdot \\rho^2\\sin\\varphi = 105\\rho^2\\sin\\varphi.$$\n\n**2. �nlocuirea �n integrala ?i separarea variabilelor:**\nAvem $x^2 z^2 = 49 \\cdot 9 \\cdot \\rho^4\\sin^2\\varphi\\cos^2\\varphi\\cos^2\\theta$. Atunci:\n$$I = 105 \\cdot 49 \\cdot 9 \\left(\\int_0^1 \\rho^6\\,d\\rho\\right)\\left(\\int_0^{2\\pi} \\cos^2\\theta\\,d\\theta\\right)\\left(\\int_0^\\pi \\sin^3\\varphi\\cos^2\\varphi\\,d\\varphi\\right).$$\n\n**3. Calculul celor trei integrale simple:**\n- $\\int_0^1 \\rho^6\\,d\\rho = \\left[\\frac{\\rho^7}{7}\\right]_0^1 = \\frac{1}{7}$;\n- $\\int_0^{2\\pi} \\cos^2\\theta\\,d\\theta = \\left[\\frac{\\theta}{2} + \\frac{\\sin(2\\theta)}{4}\\right]_0^{2\\pi} = \\pi$;\n- $\\int_0^\\pi (1 - \\cos^2\\varphi)\\cos^2\\varphi\\sin\\varphi\\,d\\varphi = \\left[-\\frac{\\cos^3\\varphi}{3} + \\frac{\\cos^5\\varphi}{5}\\right]_0^\\pi = 2\\left(\\frac{1}{3} - \\frac{1}{5}\\right) = \\frac{4}{15}$.\n\n�nmul?ind rezultatele:\n$$I = 105 \\cdot 49 \\cdot 9 \\cdot \\frac{1}{7} \\cdot \\pi \\cdot \\frac{4}{15} = 7 \\cdot 7 \\cdot 9 \\cdot 4\\pi = 1764\\pi.$$\n**Concluzie:** $I = 1764\\pi$."
  },
  {
    id: "IT-1-08",
    chapterId: "integrale_triple_suprafata",
    page: 22,
    number: "I.8",
    category: "I. Calculul integralelor triple (Ex. 1�9)",
    statement: "Sa se calculeze integrala tripla: $$\\iiint_K \\frac{1}{(x^2 + y^2 + 3)^2} \\, dx\\,dy\\,dz$$ unde $K$ este marginita de suprafe?ele de ecua?ii $x^2 + y^2 = z^2,\\; z = 1,\\; z = 3$.",
    difficulty: "Mediu",
    hints: "Folosi?i coordonate cilindrice: $x = \\rho\\cos\\varphi,\\; y = \\rho\\sin\\varphi,\\; z = z$, cu $z \\in [1, 3]$ ?i $\\rho \\in [0, z]$.",
    sampleSolution: "**1. Trecerea la coordonate cilindrice:**\nDomeniul $K$ este trunchiul de con definit de $1 \\le z \\le 3$ ?i $x^2 + y^2 \\le z^2$. Folosim coordonatele cilindrice:\n$$\\begin{cases} x = r\\cos\\theta \\\\ y = r\\sin\\theta \\\\ z = z \\end{cases}, \\quad \\theta \\in [0, 2\\pi],\\; z \\in [1, 3],\\; r \\in [0, z], \\quad |J| = r.$$\n\n**2. Calculul integralei interioare (dupa $r$):**\nCu substitu?ia $u = r^2 + 3,\\; du = 2r\\,dr$:\n$$\\int_0^z \\frac{r}{(r^2 + 3)^2}\\,dr = \\left[-\\frac{1}{2(r^2 + 3)}\\right]_{r=0}^{r=z} = \\frac{1}{2}\\left(\\frac{1}{3} - \\frac{1}{z^2 + 3}\\right).$$\n\n**3. Calculul integralei dupa $z$ ?i dupa $\\theta$:**\n$$I = \\int_0^{2\\pi} d\\theta \\int_1^3 \\frac{1}{2}\\left(\\frac{1}{3} - \\frac{1}{z^2 + 3}\\right)dz = \\pi\\left[\\frac{z}{3} - \\frac{1}{\\sqrt{3}}\\operatorname{arctg}\\frac{z}{\\sqrt{3}}\\right]_1^3$$\n$$= \\pi\\left[\\frac{3 - 1}{3} - \\frac{1}{\\sqrt{3}}\\left(\\operatorname{arctg}\\sqrt{3} - \\operatorname{arctg}\\frac{1}{\\sqrt{3}}\\right)\\right] = \\pi\\left[\\frac{2}{3} - \\frac{1}{\\sqrt{3}}\\left(\\frac{\\pi}{3} - \\frac{\\pi}{6}\\right)\\right] = \\pi\\left(\\frac{2}{3} - \\frac{\\pi}{6\\sqrt{3}}\\right).$$\n**Concluzie:** $I = \\pi\\left(\\frac{2}{3} - \\frac{\\pi}{6\\sqrt{3}}\\right)$."
  },
  {
    id: "IT-1-09",
    chapterId: "integrale_triple_suprafata",
    page: 22,
    number: "I.9",
    category: "I. Calculul integralelor triple (Ex. 1�9)",
    statement: "Sa se calculeze integrala tripla: $$\\iiint_K \\frac{1}{\\sqrt{x^2 + y^2 + (z - b)^2}} \\, dx\\,dy\\,dz$$ unde $K$ este marginita de sfera de ecua?ie $x^2 + y^2 + z^2 = a^2\\; (0 < a < b)$.",
    difficulty: "Avansat",
    hints: "Trece?i la coordonate sferice ?i face?i substitu?ia $u = \\sqrt{r^2 + b^2 - 2br\\cos\\theta}$ �n integrala dupa $\\theta \\in [0, \\pi]$.",
    sampleSolution: "**1. Trecerea la coordonate sferice:**\nPe bila $K: x^2 + y^2 + z^2 \\le a^2$, folosim coordonatele sferice $x = \\rho\\sin\\varphi\\cos\\theta,\\; y = \\rho\\sin\\varphi\\sin\\theta,\\; z = \\rho\\cos\\varphi$, cu $\\rho \\in [0, a],\\; \\varphi \\in [0, \\pi],\\; \\theta \\in [0, 2\\pi]$ ?i $|J| = \\rho^2\\sin\\varphi$.\nExpresia de sub radical devine:\n$$x^2 + y^2 + (z - b)^2 = \\rho^2\\sin^2\\varphi + (\\rho\\cos\\varphi - b)^2 = \\rho^2 + b^2 - 2b\\rho\\cos\\varphi.$$\n\n**2. Calculul integralei dupa $\\varphi \\in [0, \\pi]$ (pentru $\\rho \\in (0, a]$ fixat):**\nCu substitu?ia $u = \\rho^2 + b^2 - 2b\\rho\\cos\\varphi$, avem $du = 2b\\rho\\sin\\varphi\\,d\\varphi$. Deoarece $0 < \\rho \\le a < b$, la $\\varphi = 0$ avem $\\sqrt{u} = |b - \\rho| = b - \\rho$, iar la $\\varphi = \\pi$ avem $\\sqrt{u} = b + \\rho$:\n$$\\int_0^\\pi \\frac{\\rho^2\\sin\\varphi}{\\sqrt{\\rho^2 + b^2 - 2b\\rho\\cos\\varphi}}\\,d\\varphi = \\frac{\\rho}{b}\\left[\\sqrt{\\rho^2 + b^2 - 2b\\rho\\cos\\varphi}\\right]_{\\varphi=0}^{\\varphi=\\pi} = \\frac{\\rho}{b}\\big((b + \\rho) - (b - \\rho)\\big) = \\frac{2\\rho^2}{b}.$$\n\n**3. Calculul integralelor dupa $\\rho$ ?i $\\theta$:**\n$$I = \\int_0^{2\\pi} d\\theta \\int_0^a \\frac{2\\rho^2}{b}\\,d\\rho = 2\\pi \\cdot \\frac{2}{b}\\left[\\frac{\\rho^3}{3}\\right]_0^a = \\frac{4\\pi a^3}{3b}.$$\n**Concluzie:** $I = \\frac{4\\pi a^3}{3b}$."
  },

  // ==========================================================================
  // INTEGRALE TRIPLE � II. Sa se calculeze volumul mul?imii K (Pag. 22, Ex. 1 - 11)
  // ==========================================================================
  {
    id: "IT-2-01",
    chapterId: "integrale_triple_suprafata",
    page: 22,
    number: "II.1",
    category: "II. Calculul volumelor cu integrale triple (Ex. 1�11)",
    statement: "Sa se calculeze volumul mul?imii $K$: $$K = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid x + y \\le 3,\\; x + y + z \\le 8,\\; x \\ge 0,\\; y \\ge 0,\\; z \\ge 0\\}.$$",
    difficulty: "U?or",
    hints: "$V = \\iint_{D} (8 - x - y)\\,dx\\,dy$, unde $D = \\{x \\ge 0,\\; y \\ge 0,\\; x + y \\le 3\\}$.",
    sampleSolution: "**1. Descrierea domeniului $K$:**\nPentru $(x, y)$ �n triunghiul $D = \\{(x, y) \\in \\mathbb{R}^2 \\mid 0 \\le x \\le 3,\\; 0 \\le y \\le 3 - x\\}$, avem $x + y \\le 3 < 8$, deci cota $z$ variaza �ntre $0$ ?i $8 - x - y$.\n\n**2. Calculul volumului prin integrale iterate:**\n- **Integrala dupa $z$:**\n$$\\int_0^{8 - x - y} dz = 8 - x - y.$$\n- **Integrala dupa $y$:**\n$$\\int_0^{3 - x} (8 - x - y)\\,dy = \\left[(8 - x)y - \\frac{y^2}{2}\\right]_{y=0}^{y=3-x} = (8 - x)(3 - x) - \\frac{(3 - x)^2}{2} = \\frac{(3 - x)(13 - x)}{2} = \\frac{39 - 16x + x^2}{2}.$$\n- **Integrala dupa $x$:**\n$$V = \\frac{1}{2}\\int_0^3 (39 - 16x + x^2)\\,dx = \\frac{1}{2}\\left[39x - 8x^2 + \\frac{x^3}{3}\\right]_0^3 = \\frac{1}{2}(117 - 72 + 9) = \\frac{54}{2} = 27.$$\n**Concluzie:** $V = 27$."
  },
  {
    id: "IT-2-02",
    chapterId: "integrale_triple_suprafata",
    page: 22,
    number: "II.2",
    category: "II. Calculul volumelor cu integrale triple (Ex. 1�11)",
    statement: "Sa se calculeze volumul mul?imii $K$ marginita de suprafe?ele de ecua?ii: $$x^2 = y,\\quad y = 1,\\quad z = 1,\\quad 4z = x^2 + y^2 + 5.$$",
    difficulty: "Mediu",
    hints: "Proiec?ia pe $xOy$ este $D = \\{-1 \\le x \\le 1,\\; x^2 \\le y \\le 1\\}$, iar $1 \\le z \\le \\frac{x^2+y^2+5}{4}$.",
    sampleSolution: "**1. Descrierea domeniului $K$:**\nProiec?ia lui $K$ pe planul $xOy$ este domeniul marginit de parabola $y = x^2$ ?i dreapta $y = 1$:\n$$D = \\{(x, y) \\in \\mathbb{R}^2 \\mid -1 \\le x \\le 1,\\; x^2 \\le y \\le 1\\}.$$\nDeoarece $\\frac{x^2 + y^2 + 5}{4} \\ge \\frac{5}{4} > 1$, variabila $z$ ia valori �n intervalul $\\left[1, \\frac{x^2 + y^2 + 5}{4}\\right]$.\n\n**2. Calculul integralelor iterate:**\n- **Integrala dupa $z$:**\n$$\\int_1^{(x^2 + y^2 + 5)/4} dz = \\frac{x^2 + y^2 + 5}{4} - 1 = \\frac{x^2 + y^2 + 1}{4}.$$\n- **Integrala dupa $y$:**\n$$\\frac{1}{4}\\int_{x^2}^1 (x^2 + 1 + y^2)\\,dy = \\frac{1}{4}\\left[(x^2 + 1)y + \\frac{y^3}{3}\\right]_{y=x^2}^{y=1} = \\frac{1}{4}\\left(x^2 + 1 + \\frac{1}{3} - x^4 - x^2 - \\frac{x^6}{3}\\right) = \\frac{4 - 3x^4 - x^6}{12}.$$\n- **Integrala dupa $x$ (folosind paritatea pe $[-1, 1]$):**\n$$V = 2\\int_0^1 \\frac{4 - 3x^4 - x^6}{12}\\,dx = \\frac{1}{6}\\left[4x - \\frac{3x^5}{5} - \\frac{x^7}{7}\\right]_0^1 = \\frac{1}{6}\\left(4 - \\frac{3}{5} - \\frac{1}{7}\\right) = \\frac{1}{6} \\cdot \\frac{114}{35} = \\frac{19}{35}.$$\n**Concluzie:** $V = \\frac{19}{35}$."
  },
  {
    id: "IT-2-03",
    chapterId: "integrale_triple_suprafata",
    page: 22,
    number: "II.3",
    category: "II. Calculul volumelor cu integrale triple (Ex. 1�11)",
    statement: "Sa se calculeze volumul mul?imii $K$ marginita de suprafe?ele de ecua?ii: $$x^2 + y^2 = 2,\\quad z = 1,\\quad 4z = x^2 + y^2 + 5.$$",
    difficulty: "U?or",
    hints: "Folosi?i coordonate cilindrice pe discul $\\rho \\in [0, \\sqrt{2}]$, cu $z \\in [1, (\\rho^2+5)/4]$.",
    sampleSolution: "**1. Descrierea domeniului �n coordonate cilindrice:**\nFolosim coordonatele cilindrice $x = r\\cos\\theta,\\; y = r\\sin\\theta,\\; z = z$, cu $|J| = r$.\nCilindrul $x^2 + y^2 \\le 2$ devine $0 \\le r \\le \\sqrt{2},\\; \\theta \\in [0, 2\\pi]$, iar cota $z$ variaza �ntre planul $z = 1$ ?i paraboloidul $z = \\frac{r^2 + 5}{4}$.\n\n**2. Calculul volumului:**\n- **Integrala dupa $z$:**\n$$\\int_1^{(r^2 + 5)/4} dz = \\frac{r^2 + 5}{4} - 1 = \\frac{r^2 + 1}{4}.$$\n- **Integrala dupa $r$ ?i $\\theta$:**\n$$V = \\int_0^{2\\pi} d\\theta \\int_0^{\\sqrt{2}} \\frac{r^2 + 1}{4} r\\,dr = \\frac{2\\pi}{4}\\left[\\frac{r^4}{4} + \\frac{r^2}{2}\\right]_0^{\\sqrt{2}} = \\frac{\\pi}{2}\\left(\\frac{4}{4} + \\frac{2}{2}\\right) = \\pi.$$\n**Concluzie:** $V = \\pi$."
  },
  {
    id: "IT-2-04",
    chapterId: "integrale_triple_suprafata",
    page: 22,
    number: "II.4",
    category: "II. Calculul volumelor cu integrale triple (Ex. 1�11)",
    statement: "Sa se calculeze volumul mul?imii $K$ marginita de suprafe?ele de ecua?ii: $$x + y + z = 0,\\quad 4z + x^2 + y^2 = 1.$$",
    difficulty: "Mediu",
    hints: "Elimin�nd $z$, proiec?ia pe $xOy$ este discul $(x-2)^2 + (y-2)^2 \\le 9$.",
    sampleSolution: "**1. Determinarea domeniului de proiec?ie $D$:**\nCorpul $K$ este cuprins �ntre planul $z = -x - y$ (inferior) ?i paraboloidul $z = \\frac{1 - x^2 - y^2}{4}$ (superior). Condi?ia $-x - y \\le \\frac{1 - x^2 - y^2}{4}$ este echivalenta cu:\n$$x^2 - 4x + y^2 - 4y \\le 1 \\iff (x - 2)^2 + (y - 2)^2 \\le 9,$$\ncare reprezinta discul $D$ de centru $(2, 2)$ ?i raza $R = 3$.\n\n**2. Trecerea la coordonate cilindrice translatate ?i calculul volumului:**\nIntegr�nd mai �nt�i dupa $z$:\n$$V = \\iint_D \\left(\\frac{1 - x^2 - y^2}{4} - (-x - y)\\right)dx\\,dy = \\frac{1}{4}\\iint_D \\big(9 - (x - 2)^2 - (y - 2)^2\\big)\\,dx\\,dy.$$\nFacem schimbarea $x = 2 + r\\cos\\theta,\\; y = 2 + r\\sin\\theta$, cu $r \\in [0, 3],\\; \\theta \\in [0, 2\\pi]$ ?i $|J| = r$:\n$$V = \\frac{1}{4}\\int_0^{2\\pi} d\\theta \\int_0^3 (9 - r^2)r\\,dr = \\frac{\\pi}{2}\\left[\\frac{9r^2}{2} - \\frac{r^4}{4}\\right]_0^3 = \\frac{\\pi}{2}\\left(\\frac{81}{2} - \\frac{81}{4}\\right) = \\frac{81\\pi}{8}.$$\n**Concluzie:** $V = \\frac{81\\pi}{8}$."
  },
  {
    id: "IT-2-05",
    chapterId: "integrale_triple_suprafata",
    page: 22,
    number: "II.5",
    category: "II. Calculul volumelor cu integrale triple (Ex. 1�11)",
    statement: "Sa se calculeze volumul mul?imii $K$ situata �n exteriorul suprafe?ei $S_1: x^2 + y^2 = 1$ ?i �n interiorul suprafe?ei $S_2: x^2 + y^2 + z^2 = 4$.",
    difficulty: "Mediu",
    hints: "�n coordonate cilindrice, $\\rho \\in [1, 2]$ ?i $z \\in [-\\sqrt{4-\\rho^2}, \\sqrt{4-\\rho^2}]$.",
    sampleSolution: "**1. Descrierea domeniului �n coordonate cilindrice:**\nFolosim coordonatele cilindrice $x = r\\cos\\theta,\\; y = r\\sin\\theta,\\; z = z$, cu $|J| = r$.\nCondi?iile $x^2 + y^2 \\ge 1$ ?i $x^2 + y^2 + z^2 \\le 4$ devin:\n$$1 \\le r \\le 2, \\quad \\theta \\in [0, 2\\pi], \\quad -\\sqrt{4 - r^2} \\le z \\le \\sqrt{4 - r^2}.$$\n\n**2. Calculul integralelor iterate:**\n- **Integrala dupa $z$:**\n$$\\int_{-\\sqrt{4 - r^2}}^{\\sqrt{4 - r^2}} dz = 2\\sqrt{4 - r^2}.$$\n- **Integrala dupa $r$ ?i $\\theta$ (cu substitu?ia $u = 4 - r^2,\\; du = -2r\\,dr$):**\n$$V = \\int_0^{2\\pi} d\\theta \\int_1^2 2r\\sqrt{4 - r^2}\\,dr = 2\\pi\\left[-\\frac{2}{3}(4 - r^2)^{3/2}\\right]_1^2 = \\frac{4\\pi}{3}(3\\sqrt{3} - 0) = 4\\pi\\sqrt{3}.$$\n**Concluzie:** $V = 4\\pi\\sqrt{3}$."
  },
  {
    id: "IT-2-06",
    chapterId: "integrale_triple_suprafata",
    page: 22,
    number: "II.6",
    category: "II. Calculul volumelor cu integrale triple (Ex. 1�11)",
    statement: "Sa se calculeze volumul mul?imii $K$: $$K = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid (x^2 + y^2 + z^2)^2 \\le a^3 y\\}\\; (a > 0).$$",
    difficulty: "Mediu",
    hints: "Trece?i la coordonate sferice: $r^4 \\le a^3 r \\sin\\theta \\sin\\varphi \\implies 0 \\le r \\le a(\\sin\\theta \\sin\\varphi)^{1/3}$, cu $y \\ge 0 \\implies \\varphi \\in [0, \\pi]$.",
    sampleSolution: "**1. Trecerea la coordonate sferice:**\nPunem $x = \\rho\\sin\\varphi\\cos\\theta,\\; y = \\rho\\sin\\varphi\\sin\\theta,\\; z = \\rho\\cos\\varphi$, cu $|J| = \\rho^2\\sin\\varphi$.\nDeoarece $(x^2 + y^2 + z^2)^2 \\ge 0$, avem necesar $y \\ge 0 \\implies \\sin\\theta \\ge 0$, deci $\\theta \\in [0, \\pi]$ ?i $\\varphi \\in [0, \\pi]$.\nInegalitatea domeniului devine:\n$$\\rho^4 \\le a^3\\rho\\sin\\varphi\\sin\\theta \\implies 0 \\le \\rho \\le a(\\sin\\varphi\\sin\\theta)^{1/3}.$$\n\n**2. Calculul volumului:**\n- **Integrala interioara (dupa $\\rho$):**\n$$\\int_0^{a(\\sin\\varphi\\sin\\theta)^{1/3}} \\rho^2\\,d\\rho = \\left[\\frac{\\rho^3}{3}\\right]_0^{a(\\sin\\varphi\\sin\\theta)^{1/3}} = \\frac{a^3}{3}\\sin\\varphi\\sin\\theta.$$\n- **Integralele dupa $\\varphi$ ?i $\\theta$:**\n$$V = \\frac{a^3}{3}\\left(\\int_0^\\pi \\sin\\theta\\,d\\theta\\right)\\left(\\int_0^\\pi \\sin^2\\varphi\\,d\\varphi\\right) = \\frac{a^3}{3}\\left[-\\cos\\theta\\right]_0^\\pi \\cdot \\left[\\frac{\\varphi}{2} - \\frac{\\sin(2\\varphi)}{4}\\right]_0^\\pi = \\frac{a^3}{3} \\cdot 2 \\cdot \\frac{\\pi}{2} = \\frac{\\pi a^3}{3}.$$\n**Concluzie:** $V = \\frac{\\pi a^3}{3}$."
  },
  {
    id: "IT-2-07",
    chapterId: "integrale_triple_suprafata",
    page: 22,
    number: "II.7",
    category: "II. Calculul volumelor cu integrale triple (Ex. 1�11)",
    statement: "Sa se calculeze volumul mul?imii $K$: $$K = \\left\\{(x, y, z) \\in \\mathbb{R}^3 \\;\\middle|\\; \\frac{x^2}{a^2} + \\frac{y^2}{b^2} + \\frac{z^2}{c^2} \\le 1,\\; x \\ge 0,\\; y \\ge 0,\\; z \\ge 0\\right\\}.$$",
    difficulty: "U?or",
    hints: "$K$ este o optime din elipsoidul de semiaxe $a, b, c$.",
    sampleSolution: "**1. Trecerea la coordonate sferice generalizate:**\nFolosim transformarea (pentru primul octant $x, y, z \\ge 0$):\n$$\\begin{cases} x = a\\rho\\sin\\varphi\\cos\\theta \\\\ y = b\\rho\\sin\\varphi\\sin\\theta \\\\ z = c\\rho\\cos\\varphi \\end{cases}, \\quad \\rho \\in [0, 1],\\; \\varphi \\in \\left[0, \\frac{\\pi}{2}\\right],\\; \\theta \\in \\left[0, \\frac{\\pi}{2}\\right].$$\nJacobianul transformarii este $|J| = abc\\rho^2\\sin\\varphi$.\n\n**2. Calculul volumului:**\n$$V = abc \\left(\\int_0^{\\pi/2} d\\theta\\right)\\left(\\int_0^{\\pi/2} \\sin\\varphi\\,d\\varphi\\right)\\left(\\int_0^1 \\rho^2\\,d\\rho\\right)$$\n$$= abc \\cdot \\frac{\\pi}{2} \\cdot \\left[-\\cos\\varphi\\right]_0^{\\pi/2} \\cdot \\left[\\frac{\\rho^3}{3}\\right]_0^1 = abc \\cdot \\frac{\\pi}{2} \\cdot 1 \\cdot \\frac{1}{3} = \\frac{\\pi abc}{6}.$$\n**Concluzie:** $V = \\frac{\\pi abc}{6}$."
  },
  {
    id: "IT-2-08",
    chapterId: "integrale_triple_suprafata",
    page: 22,
    number: "II.8",
    category: "II. Calculul volumelor cu integrale triple (Ex. 1�11)",
    statement: "Fie suprafe?ele $S_1: x^2 + \\frac{y^2}{5^2} + \\frac{z^2}{3^2} = 1,\\; z \\ge 0$ ?i $S_2: x^2 + \\frac{y^2}{5^2} = \\frac{z^2}{4^2},\\; z \\ge 0$. Sa se calculeze volumul mul?imii $K$ marginite de $S_1$ ?i $S_2$.",
    difficulty: "Mediu",
    hints: "Face?i schimbarea $x = u,\\; y = 5v,\\; z = 3w$ ($J = 15$), care transforma $S_1$ �n semisfera $u^2+v^2+w^2 = 1$ ?i $S_2$ �n conul $u^2+v^2 = \\frac{9}{16}w^2$.",
    sampleSolution: "**1. Reducerea la sfera ?i con circular prin dilatarea axelor:**\nEfectuam schimbarea liniara de variabile $x = u,\\; y = 5v,\\; z = 3w$, cu jacobianul $|J_1| = 1 \\cdot 5 \\cdot 3 = 15$.\n�n variabilele $(u, v, w)$:\n- Elipsoidul $S_1$ devine semisfera $u^2 + v^2 + w^2 \\le 1,\\; w \\ge 0$;\n- Conul $S_2$ devine $u^2 + v^2 = \\frac{9w^2}{16} = \\left(\\frac{3}{4}w\\right)^2,\\; w \\ge 0$.\n\n**2. Trecerea la coordonate sferice �n spa?iul $(u, v, w)$:**\nPunem $u = \\rho\\sin\\varphi\\cos\\theta,\\; v = \\rho\\sin\\varphi\\sin\\theta,\\; w = \\rho\\cos\\varphi$, cu $|J_2| = \\rho^2\\sin\\varphi$.\nPentru interiorul p�nzei de con $u^2 + v^2 \\le \\left(\\frac{3}{4}w\\right)^2$, avem $\\operatorname{tg}\\varphi \\le \\frac{3}{4}$, deci $\\varphi \\in [0, \\varphi_0]$ unde $\\cos\\varphi_0 = \\frac{1}{\\sqrt{1 + (3/4)^2}} = \\frac{4}{5}$, iar $\\rho \\in [0, 1]$ ?i $\\theta \\in [0, 2\\pi]$.\n\n**3. Calculul volumului:**\n$$V = 15 \\int_0^{2\\pi} d\\theta \\int_0^{\\varphi_0} \\sin\\varphi\\,d\\varphi \\int_0^1 \\rho^2\\,d\\rho = 15 \\cdot 2\\pi \\cdot \\left[-\\cos\\varphi\\right]_0^{\\varphi_0} \\cdot \\left[\\frac{\\rho^3}{3}\\right]_0^1$$\n$$= 10\\pi(1 - \\cos\\varphi_0) = 10\\pi\\left(1 - \\frac{4}{5}\\right) = 2\\pi.$$\n*(Nota: pentru por?iunea exterioara conului, $\\varphi \\in [\\varphi_0, \\frac{\\pi}{2}]$, volumul este $10\\pi\\cos\\varphi_0 = 8\\pi$.)*\n**Concluzie:** $V = 2\\pi$ (�n interiorul conului, respectiv $8\\pi$ �n exteriorul conului)."
  },
  {
    id: "IT-2-09",
    chapterId: "integrale_triple_suprafata",
    page: 22,
    number: "II.9",
    category: "II. Calculul volumelor cu integrale triple (Ex. 1�11)",
    statement: "Fie suprafe?ele $S_1: x^2 + y^2 + z^2 = a^2$ ?i $S_2: x^2 + y^2 = ax$. Sa se calculeze volumul mul?imii $K$ situata �n interiorul suprafe?elor $S_1$ ?i $S_2$ (corpul lui Viviani).",
    difficulty: "Avansat",
    hints: "�n coordonate cilindrice: $\\varphi \\in [-\\pi/2, \\pi/2],\\; \\rho \\in [0, a\\cos\\varphi],\\; z \\in [-\\sqrt{a^2-\\rho^2}, \\sqrt{a^2-\\rho^2}]$.",
    sampleSolution: "**1. Descrierea corpului lui Viviani �n coordonate cilindrice:**\nFolosim coordonatele cilindrice $x = r\\cos\\theta,\\; y = r\\sin\\theta,\\; z = z$, cu $|J| = r$.\n- Cilindrul $x^2 + y^2 \\le ax$ devine $r^2 \\le ar\\cos\\theta \\implies 0 \\le r \\le a\\cos\\theta$, cu $\\theta \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$.\n- Sfera $x^2 + y^2 + z^2 \\le a^2$ devine $-\\sqrt{a^2 - r^2} \\le z \\le \\sqrt{a^2 - r^2}$.\n\n**2. Calculul integralelor iterate:**\n- **Integrala dupa $z$:**\n$$\\int_{-\\sqrt{a^2 - r^2}}^{\\sqrt{a^2 - r^2}} dz = 2\\sqrt{a^2 - r^2}.$$\n- **Integrala dupa $r$ (pentru $\\theta \\in [0, \\frac{\\pi}{2}]$, folosind simetria fa?a de $\\theta \\mapsto -\\theta$):**\n$$\\int_0^{a\\cos\\theta} 2r\\sqrt{a^2 - r^2}\\,dr = \\left[-\\frac{2}{3}(a^2 - r^2)^{3/2}\\right]_{r=0}^{r=a\\cos\\theta} = \\frac{2a^3}{3}(1 - \\sin^3\\theta).$$\n- **Integrala dupa $\\theta$:**\n$$V = 2 \\cdot \\frac{2a^3}{3}\\int_0^{\\pi/2} \\big(1 - (1 - \\cos^2\\theta)\\sin\\theta\\big)\\,d\\theta = \\frac{4a^3}{3}\\left[\\theta + \\cos\\theta - \\frac{\\cos^3\\theta}{3}\\right]_0^{\\pi/2}$$\n$$= \\frac{4a^3}{3}\\left(\\frac{\\pi}{2} - 1 + \\frac{1}{3}\\right) = \\frac{2a^3}{9}(3\\pi - 4).$$\n**Concluzie:** $V = \\frac{2a^3}{9}(3\\pi - 4)$."
  },
  {
    id: "IT-2-10",
    chapterId: "integrale_triple_suprafata",
    page: 22,
    number: "II.10",
    category: "II. Calculul volumelor cu integrale triple (Ex. 1�11)",
    statement: "Fie suprafe?ele $S_1: x^2 + y^2 + z^2 = 4z$ ?i $S_2: 3(x^2 + y^2) = z^2$. Sa se calculeze volumul mul?imii $K$ situata �n interiorul suprafe?elor $S_1$ ?i $S_2$.",
    difficulty: "Mediu",
    hints: "�n coordonate sferice: $0 \\le r \\le 4\\cos\\theta$ ?i $\\theta \\in [0, \\pi/6]$.",
    sampleSolution: "**1. Trecerea la coordonate sferice:**\nPunem $x = \\rho\\sin\\varphi\\cos\\theta,\\; y = \\rho\\sin\\varphi\\sin\\theta,\\; z = \\rho\\cos\\varphi$, cu $|J| = \\rho^2\\sin\\varphi$.\n- Interiorul sferei $x^2 + y^2 + z^2 \\le 4z$ devine $\\rho^2 \\le 4\\rho\\cos\\varphi \\implies 0 \\le \\rho \\le 4\\cos\\varphi$ (cu $z \\ge 0$).\n- Interiorul conului $3(x^2 + y^2) \\le z^2$ devine $3\\rho^2\\sin^2\\varphi \\le \\rho^2\\cos^2\\varphi \\implies \\operatorname{tg}\\varphi \\le \\frac{1}{\\sqrt{3}} \\implies \\varphi \\in \\left[0, \\frac{\\pi}{6}\\right]$, iar $\\theta \\in [0, 2\\pi]$.\n\n**2. Calculul integralelor iterate:**\n- **Integrala dupa $\\rho$:**\n$$\\int_0^{4\\cos\\varphi} \\rho^2\\,d\\rho = \\left[\\frac{\\rho^3}{3}\\right]_0^{4\\cos\\varphi} = \\frac{64}{3}\\cos^3\\varphi.$$\n- **Integrala dupa $\\varphi$ ?i $\\theta$:**\n$$V = \\int_0^{2\\pi} d\\theta \\int_0^{\\pi/6} \\frac{64}{3}\\cos^3\\varphi\\sin\\varphi\\,d\\varphi = \\frac{128\\pi}{3}\\left[-\\frac{\\cos^4\\varphi}{4}\\right]_0^{\\pi/6}$$\n$$= \\frac{32\\pi}{3}\\left(1 - \\left(\\frac{\\sqrt{3}}{2}\\right)^4\\right) = \\frac{32\\pi}{3}\\left(1 - \\frac{9}{16}\\right) = \\frac{14\\pi}{3}.$$\n**Concluzie:** $V = \\frac{14\\pi}{3}$."
  },
  {
    id: "IT-2-11",
    chapterId: "integrale_triple_suprafata",
    page: 22,
    number: "II.11",
    category: "II. Calculul volumelor cu integrale triple (Ex. 1�11)",
    statement: "Fie suprafe?ele $S_1: x^2 + y^2 + z = 0$ ?i $S_2: x^2 + y^2 - z = 1$. Sa se calculeze volumul mul?imii $K$ marginita de suprafe?ele $S_1$ ?i $S_2$.",
    difficulty: "Mediu",
    hints: "Din $x^2+y^2-1 \\le z \\le -(x^2+y^2)$ rezulta proiec?ia $x^2+y^2 \\le \\frac{1}{2}$.",
    sampleSolution: "**1. Determinarea domeniului �n coordonate cilindrice:**\nCele doua paraboloide sunt $z = x^2 + y^2 - 1$ (inferior) ?i $z = -(x^2 + y^2)$ (superior).\nCondi?ia $x^2 + y^2 - 1 \\le -(x^2 + y^2)$ da proiec?ia pe planul $xOy$:\n$$2(x^2 + y^2) \\le 1 \\iff x^2 + y^2 \\le \\frac{1}{2}.$$\n�n coordonate cilindrice ($x = r\\cos\\theta,\\; y = r\\sin\\theta,\\; z = z,\\; |J| = r$), avem $r \\in \\left[0, \\frac{1}{\\sqrt{2}}\\right],\\; \\theta \\in [0, 2\\pi]$ ?i $r^2 - 1 \\le z \\le -r^2$.\n\n**2. Calculul volumului:**\n- **Integrala dupa $z$:**\n$$\\int_{r^2 - 1}^{-r^2} dz = -r^2 - (r^2 - 1) = 1 - 2r^2.$$\n- **Integrala dupa $r$ ?i $\\theta$:**\n$$V = \\int_0^{2\\pi} d\\theta \\int_0^{1/\\sqrt{2}} (1 - 2r^2)r\\,dr = 2\\pi\\left[\\frac{r^2}{2} - \\frac{r^4}{2}\\right]_0^{1/\\sqrt{2}} = 2\\pi\\left(\\frac{1}{4} - \\frac{1}{8}\\right) = \\frac{\\pi}{4}.$$\n**Concluzie:** $V = \\frac{\\pi}{4}$."
  },


  // ==========================================================================
  // INTEGRALE DE SUPRAFAȚĂ — III. Integrale de suprafață de speța I și II (Pag. 23, Ex. 1 - 14)
  // ==========================================================================
  {
    id: "IS-1-01",
    chapterId: "integrale_triple_suprafata",
    page: 23,
    number: "I.1",
    category: "III. Integrale de suprafață de speța I și II (Ex. 1–14)",
    statement: "Să se calculeze integrala de suprafață: $$\\iint_S (3x + 5y + 6z) \\, d\\sigma$$ unde $S: x + 2y + 3z = 6,\\; x + y \\le 3,\\; x \\ge 0,\\; y \\ge 0$.",
    difficulty: "Ușor",
    hints: "Exprimăm $z = \\frac{6 - x - 2y}{3}$, de unde $d\\sigma = \\frac{\\sqrt{14}}{3} dx\\,dy$ și $3x+5y+6z = 12 + x + y$.",
    sampleSolution: "**1. Parametrizarea suprafeței și calculul elementului de arie $d\\sigma$:**\nSuprafața $S$ este porțiunea din planul $x + 2y + 3z = 6$ situată deasupra domeniului plan $D = \\{(x, y) \\in \\mathbb{R}^2 \\mid 0 \\le x \\le 3,\\; 0 \\le y \\le 3 - x\\}$.\nExprimăm cota $z$ în funcție de $(x, y)$:\n$$z(x, y) = \\frac{6 - x - 2y}{3} = 2 - \\frac{x}{3} - \\frac{2y}{3}.$$\nDerivatele parțiale sunt:\n$$p = \\frac{\\partial z}{\\partial x} = -\\frac{1}{3}, \\qquad q = \\frac{\\partial z}{\\partial y} = -\\frac{2}{3}.$$\nElementul de arie pe suprafață este:\n$$d\\sigma = \\sqrt{1 + p^2 + q^2}\\,dx\\,dy = \\sqrt{1 + \\left(-\\frac{1}{3}\\right)^2 + \\left(-\\frac{2}{3}\\right)^2}\\,dx\\,dy = \\sqrt{1 + \\frac{1}{9} + \\frac{4}{9}}\\,dx\\,dy = \\frac{\\sqrt{14}}{3}\\,dx\\,dy.$$\n\n**2. Înlocuirea în expresia integrandului:**\n$$3x + 5y + 6z = 3x + 5y + 6\\left(2 - \\frac{x}{3} - \\frac{2y}{3}\\right) = 3x + 5y + 12 - 2x - 4y = 12 + x + y.$$\n\n**3. Calculul integralei duble pe domeniul triunghiular $D$:**\n$$I = \\frac{\\sqrt{14}}{3} \\iint_D (12 + x + y)\\,dx\\,dy = \\frac{\\sqrt{14}}{3} \\int_0^3 dx \\int_0^{3-x} (12 + x + y)\\,dy.$$\n- **Integrala interioară (după $y$):**\n$$\\int_0^{3-x} (12 + x + y)\\,dy = \\left[(12 + x)y + \\frac{y^2}{2}\\right]_0^{3-x} = (12 + x)(3 - x) + \\frac{(3 - x)^2}{2}$$\n$$= 36 - 9x - x^2 + \\frac{9 - 6x + x^2}{2} = \\frac{81 - 24x - x^2}{2}.$$\n- **Integrala exterioară (după $x$):**\n$$\\int_0^3 \\frac{81 - 24x - x^2}{2}\\,dx = \\frac{1}{2}\\left[81x - 12x^2 - \\frac{x^3}{3}\\right]_0^3 = \\frac{1}{2}(243 - 108 - 9) = \\frac{126}{2} = 63.$$\nÎnmulțind cu factorul geometric:\n$$I = \\frac{\\sqrt{14}}{3} \\cdot 63 = 21\\sqrt{14}.$$\n**Concluzie:** $I = 21\\sqrt{14}$."
  },
  {
    id: "IS-1-02",
    chapterId: "integrale_triple_suprafata",
    page: 23,
    number: "I.2",
    category: "III. Integrale de suprafață de speța I și II (Ex. 1–14)",
    statement: "Să se calculeze integrala de suprafață: $$\\iint_S (x^6 + y^6 - 9z^2) \\, d\\sigma$$ unde $S: x^3 + y^3 = 3z,\\; 0 \\le x \\le \\sqrt{2},\\; 0 \\le y \\le \\sqrt{2}$.",
    difficulty: "Mediu",
    hints: "Pe suprafața $S$, $9z^2 = (x^3+y^3)^2 = x^6 + y^6 + 2x^3y^3$, deci integrandul devine $-2x^3y^3$, iar $d\\sigma = \\sqrt{1 + x^4 + y^4}\\,dx\\,dy$.",
    sampleSolution: "**1. Simplificarea integrandului pe suprafața $S$:**\nDin ecuația suprafeței $3z = x^3 + y^3$, ridicând la pătrat obținem:\n$$9z^2 = (x^3 + y^3)^2 = x^6 + 2x^3 y^3 + y^6.$$\nPrin urmare, expresia integrandului se simplifică remarcabil pe $S$:\n$$x^6 + y^6 - 9z^2 = x^6 + y^6 - (x^6 + 2x^3 y^3 + y^6) = -2x^3 y^3.$$\n\n**2. Calculul elementului de arie $d\\sigma$:**\nExprimând $z(x, y) = \\frac{x^3 + y^3}{3}$, calculăm derivatele parțiale:\n$$p = \\frac{\\partial z}{\\partial x} = x^2, \\qquad q = \\frac{\\partial z}{\\partial y} = y^2.$$\nElementul de arie este:\n$$d\\sigma = \\sqrt{1 + p^2 + q^2}\\,dx\\,dy = \\sqrt{1 + x^4 + y^4}\\,dx\\,dy.$$\n\n**3. Calculul integralei duble pe pătratul $D = [0, \\sqrt{2}] \\times [0, \\sqrt{2}]$:**\n$$I = -2 \\int_0^{\\sqrt{2}} x^3 dx \\int_0^{\\sqrt{2}} y^3 \\sqrt{1 + x^4 + y^4}\\,dy.$$\nEfectuăm substituția $u = 1 + x^4 + y^4$, de unde $du = 4y^3 dy \\iff y^3 dy = \\frac{du}{4}$:\n$$\\int_0^{\\sqrt{2}} y^3 \\sqrt{1 + x^4 + y^4}\\,dy = \\frac{1}{4}\\int_{1+x^4}^{5+x^4} u^{1/2} du = \\frac{1}{4} \\cdot \\frac{2}{3} \\left[ u^{3/2} \\right]_{1+x^4}^{5+x^4} = \\frac{1}{6}\\left[(5 + x^4)^{3/2} - (1 + x^4)^{3/2}\\right].$$\nIntegrăm acum după $x$, efectuând substituția $v = x^4$, cu $dv = 4x^3 dx \\iff x^3 dx = \\frac{dv}{4}$ pe intervalul $[0, 4]$:\n$$I = -2 \\cdot \\frac{1}{6} \\cdot \\frac{1}{4} \\int_0^4 \\left[(5 + v)^{3/2} - (1 + v)^{3/2}\\right] dv = -\\frac{1}{12} \\cdot \\frac{2}{5} \\left[(5 + v)^{5/2} - (1 + v)^{5/2}\\right]_0^4$$\n$$= -\\frac{1}{30} \\left[ (9^{5/2} - 5^{5/2}) - (5^{5/2} - 1^{5/2}) \\right] = -\\frac{1}{30} (243 - 2 \\cdot 25\\sqrt{5} + 1) = -\\frac{244 - 50\\sqrt{5}}{30} = -\\frac{122 - 25\\sqrt{5}}{15}.$$\n**Concluzie:** $I = -\\frac{122 - 25\\sqrt{5}}{15}$."
  },
  {
    id: "IS-1-03",
    chapterId: "integrale_triple_suprafata",
    page: 23,
    number: "I.3",
    category: "III. Integrale de suprafață de speța I și II (Ex. 1–14)",
    statement: "Să se calculeze integrala de suprafață: $$\\iint_S x^2 y^2 z^2 \\, d\\sigma$$ unde $S: x^2 + y^2 + z^2 = a^2$.",
    difficulty: "Mediu",
    hints: "Parametrizați sfera în coordonate sferice cu $r = a$ și $d\\sigma = a^2 \\sin\\theta\\,d\\theta\\,d\\varphi$.",
    sampleSolution: "**1. Parametrizarea sferei în coordonate sferice:**\nSfera $S$ de rază $a > 0$ centrată în origine se parametrizează prin:\n$$\\begin{cases} x = a\\sin\\theta\\cos\\varphi \\\\ y = a\\sin\\theta\\sin\\varphi \\\\ z = a\\cos\\theta \\end{cases}, \\quad \\theta \\in [0, \\pi],\\; \\varphi \\in [0, 2\\pi].$$\nElementul de arie pe sferă este:\n$$d\\sigma = a^2 \\sin\\theta\\,d\\theta\\,d\\varphi.$$\n\n**2. Exprimarea integrandului în coordonate sferice:**\n$$x^2 y^2 z^2 = a^6 \\sin^4\\theta\\cos^2\\varphi\\sin^2\\varphi \\cos^2\\theta = a^6 \\sin^4\\theta\\cos^2\\theta \\cdot \\frac{\\sin^2(2\\varphi)}{4}.$$\nPrin urmare, produsul cu elementul de arie devine:\n$$x^2 y^2 z^2\\,d\\sigma = a^8 \\sin^5\\theta\\cos^2\\theta \\cdot \\frac{\\sin^2(2\\varphi)}{4}\\,d\\theta\\,d\\varphi.$$\n\n**3. Separarea și calculul integralelor simple:**\n$$I = a^8 \\left(\\int_0^{2\\pi} \\frac{\\sin^2(2\\varphi)}{4}\\,d\\varphi\\right) \\left(\\int_0^\\pi \\sin^5\\theta\\cos^2\\theta\\,d\\theta\\right).$$\n- Integrala trigonometrică după $\\varphi$:\n$$\\int_0^{2\\pi} \\frac{\\sin^2(2\\varphi)}{4}\\,d\\varphi = \\frac{1}{4}\\int_0^{2\\pi} \\frac{1 - \\cos(4\\varphi)}{2}\\,d\\varphi = \\frac{1}{8} \\cdot 2\\pi = \\frac{\\pi}{4}.$$\n- Integrala după $\\theta$, efectuând substituția $t = \\cos\\theta$, cu $dt = -\\sin\\theta\\,d\\theta$ și $\\sin^4\\theta = (1 - t^2)^2$:\n$$\\int_0^\\pi \\sin^5\\theta\\cos^2\\theta\\,d\\theta = \\int_{-1}^1 (1 - t^2)^2 t^2\\,dt = 2\\int_0^1 (t^2 - 2t^4 + t^6)\\,dt = 2\\left(\\frac{1}{3} - \\frac{2}{5} + \\frac{1}{7}\\right)$$\n$$= 2 \\cdot \\frac{35 - 42 + 15}{105} = 2 \\cdot \\frac{8}{105} = \\frac{16}{105}.$$\nÎnmulțind rezultatele obținute:\n$$I = a^8 \\cdot \\frac{\\pi}{4} \\cdot \\frac{16}{105} = \\frac{4\\pi a^8}{105}.$$\n**Concluzie:** $I = \\frac{4\\pi a^8}{105}$."
  },
  {
    id: "IS-1-04",
    chapterId: "integrale_triple_suprafata",
    page: 23,
    number: "I.4",
    category: "III. Integrale de suprafață de speța I și II (Ex. 1–14)",
    statement: "Să se calculeze integrala de suprafață: $$\\iint_S \\frac{1}{1 + \\sqrt{x^2 + y^2 + z^2}} \\, d\\sigma$$ unde $S: x^2 + y^2 + z^2 = z$.",
    difficulty: "Mediu",
    hints: "Pe sfera $S$ avem $\\sqrt{x^2+y^2+z^2} = \\sqrt{z}$. Parametrizați sfera de rază $R = 1/2$ centrată în $(0,0,1/2)$.",
    sampleSolution: "**1. Analiza geometrică a sferei $S$:**\nCompletăm pătratul în ecuația sferei:\n$$x^2 + y^2 + z^2 - z = 0 \\iff x^2 + y^2 + \\left(z - \\frac{1}{2}\\right)^2 = \\left(\\frac{1}{2}\\right)^2.$$\nSfera are centrul în $\\left(0, 0, \\frac{1}{2}\\right)$ și raza $R = \\frac{1}{2}$.\nPe punctele sferei $S$, ecuația $x^2 + y^2 + z^2 = z$ implică:\n$$\\sqrt{x^2 + y^2 + z^2} = \\sqrt{z}.$$\nPrin urmare, integrandul depinde exclusiv de cota $z$:\n$$f(x, y, z) = \\frac{1}{1 + \\sqrt{z}}.$$\n\n**2. Reducerea la o integrală simplă după $z$:**\nPentru o sferă de rază $R = \\frac{1}{2}$, aria unei zone sferice cuprinse între $z$ și $z + dz$ este dată de formula $d\\sigma = 2\\pi R\\,dz$. Cum $R = \\frac{1}{2}$:\n$$d\\sigma = 2\\pi \\cdot \\frac{1}{2}\\,dz = \\pi\\,dz, \\quad z \\in [0, 1].$$\n\n**3. Calculul integralei:**\n$$I = \\pi \\int_0^1 \\frac{1}{1 + \\sqrt{z}}\\,dz.$$\nEfectuăm substituția $u = \\sqrt{z} \\iff z = u^2$, cu $dz = 2u\\,du$, pentru $u \\in [0, 1]$:\n$$I = \\pi \\int_0^1 \\frac{2u}{1 + u}\\,du = 2\\pi \\int_0^1 \\left(1 - \\frac{1}{1 + u}\\right)du = 2\\pi \\left[ u - \\ln(1 + u) \\right]_0^1 = 2\\pi(1 - \\ln 2).$$\n**Concluzie:** $I = 2\\pi(1 - \\ln 2)$."
  },
  {
    id: "IS-1-05",
    chapterId: "integrale_triple_suprafata",
    page: 23,
    number: "I.5",
    category: "III. Integrale de suprafață de speța I și II (Ex. 1–14)",
    statement: "Să se calculeze integrala de suprafață: $$\\iint_S (x^3 + y^3 + z^3) \\, d\\sigma$$ unde $S: x^2 + y^2 = a^2,\\; 0 \\le z \\le b$.",
    difficulty: "Ușor",
    hints: "Parametrizați cilindrul: $x = a\\cos\\varphi,\\; y = a\\sin\\varphi,\\; z = z$, cu $d\\sigma = a\\,d\\varphi\\,dz$. Termenii în $x^3$ și $y^3$ dau $0$ prin simetrie.",
    sampleSolution: "**1. Parametrizarea suprafeței cilindrice:**\nSuprafața $S$ este pânza cilindrică circulară de rază $a > 0$ și înălțime $b > 0$:\n$$\\begin{cases} x = a\\cos\\varphi \\\\ y = a\\sin\\varphi \\\\ z = z \\end{cases}, \\quad \\varphi \\in [0, 2\\pi],\\; z \\in [0, b].$$\nElementul de arie pe cilindru este $d\\sigma = a\\,d\\varphi\\,dz$.\n\n**2. Analiza prin simetrie:**\nÎnlocuind parametrizarea în integrand:\n$$x^3 + y^3 + z^3 = a^3\\cos^3\\varphi + a^3\\sin^3\\varphi + z^3.$$\nCalculăm integralele pe perioada $[0, 2\\pi]$:\n$$\\int_0^{2\\pi} \\cos^3\\varphi\\,d\\varphi = \\int_0^{2\\pi} (1 - \\sin^2\\varphi)\\cos\\varphi\\,d\\varphi = \\left[\\sin\\varphi - \\frac{\\sin^3\\varphi}{3}\\right]_0^{2\\pi} = 0,$$\n$$\\int_0^{2\\pi} \\sin^3\\varphi\\,d\\varphi = \\int_0^{2\\pi} (1 - \\cos^2\\varphi)\\sin\\varphi\\,d\\varphi = \\left[-\\cos\\varphi + \\frac{\\cos^3\\varphi}{3}\\right]_0^{2\\pi} = 0.$$\nPrin urmare, termenii $x^3$ și $y^3$ au integrala nulă pe cilindru.\n\n**3. Calculul integralei rămase:**\n$$I = \\int_0^{2\\pi} d\\varphi \\int_0^b z^3 \\cdot a\\,dz = 2\\pi a \\left[\\frac{z^4}{4}\\right]_0^b = 2\\pi a \\cdot \\frac{b^4}{4} = \\frac{\\pi a b^4}{2}.$$\n**Concluzie:** $I = \\frac{\\pi a b^4}{2}$."
  },
  {
    id: "IS-1-06",
    chapterId: "integrale_triple_suprafata",
    page: 23,
    number: "I.6",
    category: "III. Integrale de suprafață de speța I și II (Ex. 1–14)",
    statement: "Să se calculeze integrala de suprafață: $$\\iint_S \\sqrt{y} \\, d\\sigma$$ unde $S: y = x^2,\\; y \\le 2,\\; 0 \\le z \\le 4$.",
    difficulty: "Ușor",
    hints: "Parametrizați $x = x,\\; y = x^2,\\; z = z$ cu $x \\in [-\\sqrt{2}, \\sqrt{2}],\\; z \\in [0, 4]$ și $d\\sigma = \\sqrt{1 + 4x^2}\\,dx\\,dz$.",
    sampleSolution: "**1. Parametrizarea cilindrului parabolic:**\nDeoarece $y = x^2 \\le 2$, avem $x \\in [-\\sqrt{2}, \\sqrt{2}]$, iar $z \\in [0, 4]$.\nParametrizăm suprafața prin coordonatele $(x, z)$:\n$$\\begin{cases} x = x \\\\ y = x^2 \\\\ z = z \\end{cases}, \\quad x \\in [-\\sqrt{2}, \\sqrt{2}],\\; z \\in [0, 4].$$\nVectorii tangenți sunt $\\vec{r}_x = (1, 2x, 0)$ și $\\vec{r}_z = (0, 0, 1)$.\nProdusul vectorial este $\\vec{r}_x \\times \\vec{r}_z = (2x, -1, 0)$, de unde norma:\n$$d\\sigma = \\sqrt{(2x)^2 + (-1)^2 + 0^2}\\,dx\\,dz = \\sqrt{1 + 4x^2}\\,dx\\,dz.$$\n\n**2. Înlocuirea integrandului și calculul integralei:**\nPe suprafață, $\\sqrt{y} = \\sqrt{x^2} = |x|$. Integrala devine:\n$$I = \\int_0^4 dz \\int_{-\\sqrt{2}}^{\\sqrt{2}} |x|\\sqrt{1 + 4x^2}\\,dx.$$\nFolosind paritatea funcției $|x|\\sqrt{1 + 4x^2}$ pe $[-\\sqrt{2}, \\sqrt{2}]$:\n$$I = 4 \\cdot 2 \\int_0^{\\sqrt{2}} x\\sqrt{1 + 4x^2}\\,dx = 8 \\int_0^{\\sqrt{2}} x\\sqrt{1 + 4x^2}\\,dx.$$\nEfectuăm schimbarea de variabilă $u = 1 + 4x^2$, cu $du = 8x\\,dx \\iff x\\,dx = \\frac{du}{8}$. Limitele devin $u(0) = 1$ și $u(\\sqrt{2}) = 1 + 4(2) = 9$:\n$$I = 8 \\cdot \\frac{1}{8} \\int_1^9 u^{1/2}\\,du = \\left[\\frac{2}{3}u^{3/2}\\right]_1^9 = \\frac{2}{3}(9^{3/2} - 1^{3/2}) = \\frac{2}{3}(27 - 1) = \\frac{52}{3}.$$\n*(Notă: dacă se consideră doar ramura $x \\ge 0$, valoarea este $\\frac{26}{3}$; pe ambele ramuri simetrice $x \\in [-\\sqrt{2}, \\sqrt{2}]$, rezultatul exact este $\\frac{52}{3}$.)*\n**Concluzie:** $I = \\frac{52}{3}$ (respectiv $\\frac{26}{3}$ pe semiramura $x \\ge 0$)."
  },
  {
    id: "IS-1-07",
    chapterId: "integrale_triple_suprafata",
    page: 23,
    number: "I.7",
    category: "III. Integrale de suprafață de speța I și II (Ex. 1–14)",
    statement: "Să se calculeze integrala de suprafață: $$\\iint_S z \\, d\\sigma$$ unde $S: y = x\\operatorname{tg} z,\\; x^2 + y^2 \\le 3,\\; x \\ge 0,\\; 0 \\le z \\le \\frac{\\pi}{3}$.",
    difficulty: "Mediu",
    hints: "Parametrizați elicoidul: $x = u\\cos v,\\; y = u\\sin v,\\; z = v$, cu $u \\in [0, \\sqrt{3}],\\; v \\in [0, \\pi/3]$ și $d\\sigma = \\sqrt{1 + u^2}\\,du\\,dv$.",
    sampleSolution: "**1. Parametrizarea suprafeței elicoidale:**\nDin $y = x\\operatorname{tg} z$ și $x \\ge 0$, punând $z = v \\in [0, \\pi/3]$ și $x^2 + y^2 = u^2 \\le 3 \\implies u \\in [0, \\sqrt{3}]$, obținem:\n$$\\begin{cases} x = u\\cos v \\\\ y = u\\sin v \\\\ z = v \\end{cases}, \\quad u \\in [0, \\sqrt{3}],\\; v \\in \\left[0, \\frac{\\pi}{3}\\right].$$\nCalculăm vectorii tangenți:\n$$\\vec{r}_u = (\\cos v, \\sin v, 0), \\qquad \\vec{r}_v = (-u\\sin v, u\\cos v, 1).$$\nVectorul normal este produsul vectorial:\n$$\\vec{N} = \\vec{r}_u \\times \\vec{r}_v = \\begin{vmatrix} \\vec{i} & \\vec{j} & \\vec{k} \\\\ \\cos v & \\sin v & 0 \\\\ -u\\sin v & u\\cos v & 1 \\end{vmatrix} = (\\sin v, -\\cos v, u).$$\nNorma sa dă elementul de arie:\n$$d\\sigma = |\\vec{N}|\\,du\\,dv = \\sqrt{\\sin^2 v + \\cos^2 v + u^2}\\,du\\,dv = \\sqrt{1 + u^2}\\,du\\,dv.$$\n\n**2. Calculul integralei prin separarea variabilelor:**\n$$I = \\iint_S z\\,d\\sigma = \\int_0^{\\pi/3} v\\,dv \\int_0^{\\sqrt{3}} \\sqrt{1 + u^2}\\,du.$$\n- Prima integrală (după $v$):\n$$\\int_0^{\\pi/3} v\\,dv = \\left[\\frac{v^2}{2}\\right]_0^{\\pi/3} = \\frac{\\pi^2}{18}.$$\n- A doua integrală (după $u$), folosind formula standard a primitivei lui $\\sqrt{1 + u^2}$:\n$$\\int_0^{\\sqrt{3}} \\sqrt{1 + u^2}\\,du = \\left[\\frac{u\\sqrt{1 + u^2}}{2} + \\frac{1}{2}\\ln\\left(u + \\sqrt{1 + u^2}\\right)\\right]_0^{\\sqrt{3}}$$\n$$= \\frac{\\sqrt{3}\\sqrt{4}}{2} + \\frac{1}{2}\\ln(\\sqrt{3} + 2) - 0 = \\sqrt{3} + \\frac{1}{2}\\ln(2 + \\sqrt{3}).$$\nÎnmulțind cele două rezultate:\n$$I = \\frac{\\pi^2}{18}\\left(\\sqrt{3} + \\frac{1}{2}\\ln(2 + \\sqrt{3})\\right) = \\frac{\\pi^2}{36}\\left(2\\sqrt{3} + \\ln(2 + \\sqrt{3})\\right).$$\n**Concluzie:** $I = \\frac{\\pi^2}{36}\\left(2\\sqrt{3} + \\ln(2 + \\sqrt{3})\\right)$."
  },
  {
    id: "IS-1-08",
    chapterId: "integrale_triple_suprafata",
    page: 23,
    number: "I.8",
    category: "III. Integrale de suprafață de speța I și II (Ex. 1–14)",
    statement: "Să se calculeze integrala de suprafață de speța a II-a: $$\\iint_S 21(y+z)\\,dy\\wedge dz + 7(z+x)\\,dz\\wedge dx + (x+y)\\,dx\\wedge dy$$ unde $S: 3x + 5y + 7z = 30,\\; x + 3y \\le 1,\\; x \\ge 0,\\; y \\ge 0$.",
    difficulty: "Mediu",
    hints: "Pentru planul $z = \\frac{30 - 3x - 5y}{7}$ orientat superior, $dy\\wedge dz = \\frac{3}{7}dx\\,dy$ și $dz\\wedge dx = \\frac{5}{7}dx\\,dy$.",
    sampleSolution: "**1. Exprimarea formelor diferențiale pe planul orientat:**\nEcuația planului este $3x + 5y + 7z = 30$. Exprimăm cota $z$ în funcție de $x$ și $y$:\n$$z(x, y) = \\frac{30 - 3x - 5y}{7}.$$\nDiferențiind ecuația planului:\n$$3dx + 5dy + 7dz = 0 \\implies dz = -\\frac{3}{7}dx - \\frac{5}{7}dy.$$\nPentru fața planului orientată în sensul creșterii lui $z$ (normala superioară $\\vec{n} = \\frac{1}{\\sqrt{83}}(3, 5, 7)$):\n$$dy \\wedge dz = dy \\wedge \\left(-\\frac{3}{7}dx\\right) = \\frac{3}{7}dx \\wedge dy,$$\n$$dz \\wedge dx = \\left(-\\frac{5}{7}dy\\right) \\wedge dx = \\frac{5}{7}dx \\wedge dy.$$\n\n**2. Înlocuirea în expresia integralei de suprafață:**\nIntegrandul devine:\n$$\\left[ 21(y + z) \\cdot \\frac{3}{7} + 7(z + x) \\cdot \\frac{5}{7} + (x + y) \\cdot 1 \\right] dx\\,dy$$\n$$= \\left[ 9(y + z) + 5(z + x) + (x + y) \\right] dx\\,dy = (6x + 10y + 14z)\\,dx\\,dy.$$\nObservăm că $6x + 10y + 14z = 2(3x + 5y + 7z)$. Cum pe suprafața $S$ avem $3x + 5y + 7z = 30$, rezultă:\n$$6x + 10y + 14z = 2 \\cdot 30 = 60.$$\nIntegrandul este o constantă pe întreaga suprafață $S$!\n\n**3. Calculul integralei duble:**\nDomeniul de proiecție este triunghiul $D = \\{(x, y) \\in \\mathbb{R}^2 \\mid x \\ge 0,\\; y \\ge 0,\\; x + 3y \\le 1\\}$.\nAria triunghiului $D$ (cu catetele pe axe $x = 1$ și $y = 1/3$) este:\n$$\\operatorname{Aria}(D) = \\frac{1}{2} \\cdot 1 \\cdot \\frac{1}{3} = \\frac{1}{6}.$$\nPrin urmare:\n$$I = \\iint_D 60\\,dx\\,dy = 60 \\cdot \\operatorname{Aria}(D) = 60 \\cdot \\frac{1}{6} = 10.$$\n**Concluzie:** $I = 10$."
  },
  {
    id: "IS-1-09",
    chapterId: "integrale_triple_suprafata",
    page: 23,
    number: "I.9",
    category: "III. Integrale de suprafață de speța I și II (Ex. 1–14)",
    statement: "Să se calculeze integrala de suprafață: $$\\iint_S xz\\,dy\\wedge dz + yz\\,dz\\wedge dx + zx\\,dx\\wedge dy$$ unde $S$ este fața exterioară a suprafeței $z = \\sqrt{x^2 + y^2},\\; z \\le 1$.",
    difficulty: "Mediu",
    hints: "Fața exterioară a pânzei de con are normala orientată cu $n_z < 0$ (spre exteriorul conului). Putem închide conul cu discul $z = 1,\\; x^2+y^2 \\le 1$ și aplica formula lui Gauss-Ostrogradski.",
    sampleSolution: "**1. Închiderea domeniului și aplicarea formulei Gauss-Ostrogradski:**\nFie corpul $K = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid \\sqrt{x^2+y^2} \\le z \\le 1\\}$.\nFrontiera lui $K$ este formată din pânza de con $S$ și capacul superior $D_1 = \\{(x, y, 1) \\mid x^2 + y^2 \\le 1\\}$.\nVectorul câmp este $\\vec{F} = (xz, yz, zx)$.\nCalculăm divergența câmpului $\\vec{F}$:\n$$\\operatorname{div}\\vec{F} = \\frac{\\partial(xz)}{\\partial x} + \\frac{\\partial(yz)}{\\partial y} + \\frac{\\partial(zx)}{\\partial z} = z + z + x = 2z + x.$$\nConform formulei lui Gauss-Ostrogradski pentru domeniul $K$ cu frontiera $\\partial K = S \\cup D_1$ orientată spre exterior:\n$$\\iint_{\\partial K} \\vec{F} \\cdot d\\vec{\\sigma} = \\iiint_K (2z + x)\\,dx\\,dy\\,dz.$$\n\n**2. Calculul integralei triple:**\nPrin simetrie, deoarece $K$ este simetric față de planul $x = 0$, iar $x$ este funcție impară:\n$$\\iiint_K x\\,dx\\,dy\\,dz = 0.$$\nCalculăm integrala termenului $2z$ folosind coordonate cilindrice ($0 \\le r \\le z,\\; z \\in [0, 1],\\; \\theta \\in [0, 2\\pi]$):\n$$\\iiint_K 2z\\,dV = \\int_0^1 2z \\left( \\iint_{x^2+y^2 \\le z^2} dx\\,dy \\right) dz = \\int_0^1 2z \\cdot (\\pi z^2)\\,dz = 2\\pi \\int_0^1 z^3\\,dz = 2\\pi \\left[\\frac{z^4}{4}\\right]_0^1 = \\frac{\\pi}{2}.$$\n\n**3. Calculul fluxului prin capacul $D_1$:**\nPe capacul $D_1$: $z = 1$, normala exterioară este $\\vec{n} = (0, 0, 1)$, iar $dx\\wedge dy$ este orientat pozitiv:\n$$\\iint_{D_1} \\vec{F} \\cdot d\\vec{\\sigma} = \\iint_{x^2+y^2 \\le 1} zx\\,dx\\,dy = \\iint_{x^2+y^2 \\le 1} 1 \\cdot x\\,dx\\,dy = 0 \\quad (\\text{prin simetria cercului}).$$\n\n**4. Concluzia:**\nDeoarece $\\iint_S + \\iint_{D_1} = \\frac{\\pi}{2}$ și $\\iint_{D_1} = 0$, obținem:\n$$\\iint_S \\vec{F} \\cdot d\\vec{\\sigma} = \\frac{\\pi}{2}.$$\n**Concluzie:** $I = \\frac{\\pi}{2}$."
  },
  {
    id: "IS-1-10",
    chapterId: "integrale_triple_suprafata",
    page: 23,
    number: "I.10",
    category: "III. Integrale de suprafață de speța I și II (Ex. 1–14)",
    statement: "Să se calculeze integrala de suprafață: $$\\iint_S (z - x)\\,dy\\wedge dz + (x - y)\\,dz\\wedge dx + (y - z)\\,dx\\wedge dy$$ unde $S$ este porțiunea din paraboloidul $x^2 + y^2 + 8z = 0$ situată deasupra planului $x + y + z = 0$.",
    difficulty: "Mediu",
    hints: "Observați că $\\operatorname{div}\\vec{F} = -1 - 1 - 1 = -3$, sau proiectați direct pe planul $xOy$ unde discul de intersecție este $(x-4)^2 + (y-4)^2 \\le 32$.",
    sampleSolution: "**1. Determinarea domeniului mărginit și a curbei de intersecție:**\nParaboloidul este $z = -\\frac{x^2+y^2}{8}$. Condiția ca punctele să fie situate deasupra planului $z = -x - y$ se scrie:\n$$-\\frac{x^2+y^2}{8} \\ge -x - y \\iff x^2 - 8x + y^2 - 8y \\le 0 \\iff (x-4)^2 + (y-4)^2 \\le 32.$$\nProiecția domeniului pe planul $xOy$ este discul $D$ centrat în $(4, 4)$ de rază $R = \\sqrt{32} = 4\\sqrt{2}$.\n\n**2. Aplicarea teoremei lui Gauss-Ostrogradski:**\nCâmpul vectorial este $\\vec{F} = (z - x,\\; x - y,\\; y - z)$. Divergența sa este:\n$$\\operatorname{div}\\vec{F} = \\frac{\\partial(z-x)}{\\partial x} + \\frac{\\partial(x-y)}{\\partial y} + \\frac{\\partial(y-z)}{\\partial z} = -1 - 1 - 1 = -3.$$\nFie $K$ corpul mărginit superior de paraboloidul $S$ și inferior de planul $D_{\\text{plan}}: z = -x - y$. Conform teoremei divergenței:\n$$\\iint_S \\vec{F} \\cdot d\\vec{\\sigma} + \\iint_{D_{\\text{plan}}} \\vec{F} \\cdot d\\vec{\\sigma} = \\iiint_K \\operatorname{div}\\vec{F}\\,dV = -3\\operatorname{Vol}(K).$$\n\n**3. Fluxul prin baza plană $D_{\\text{plan}}$:**\nPe planul $x + y + z = 0$, vectorul normal exterior corpului $K$ (orientat în jos) este proporțional cu $(-1, -1, -1)$.\nProdusul scalar al câmpului cu vectorul $(1, 1, 1)$ este:\n$$\\vec{F} \\cdot (1, 1, 1) = (z - x) + (x - y) + (y - z) = 0.$$\nPrin urmare, fluxul prin baza plană este identic nul: $\\iint_{D_{\\text{plan}}} \\vec{F} \\cdot d\\vec{\\sigma} = 0$.\n\n**4. Calculul volumului lui $K$:**\n$$V = \\iint_D \\left(-\\frac{x^2+y^2}{8} - (-x-y)\\right)dx\\,dy = \\frac{1}{8}\\iint_D \\big(32 - (x-4)^2 - (y-4)^2\\big)dx\\,dy.$$\nÎn coordonate polare centrate în $(4, 4)$ cu $r \\in [0, \\sqrt{32}]$:\n$$V = \\frac{1}{8} \\int_0^{2\\pi} d\\theta \\int_0^{\\sqrt{32}} (32 - r^2)r\\,dr = \\frac{2\\pi}{8}\\left[\\frac{32r^2}{2} - \\frac{r^4}{4}\\right]_0^{\\sqrt{32}} = \\frac{\\pi}{4}\\left(512 - 256\\right) = 64\\pi.$$\nPrin urmare:\n$$I = -3 \\operatorname{Vol}(K) = -3 \\cdot 64\\pi = -192\\pi.$$\n**Concluzie:** $I = -192\\pi$."
  },
  {
    id: "IS-1-11",
    chapterId: "integrale_triple_suprafata",
    page: 23,
    number: "I.11",
    category: "III. Integrale de suprafață de speța I și II (Ex. 1–14)",
    statement: "Să se calculeze integralele de suprafață: $$\\text{a) } \\iint_S x(y^2 - z^2)\\,dy\\wedge dz + y(z^2 - x^2)\\,dz\\wedge dx + z(x^2 - y^2)\\,dx\\wedge dy$$ $$\\text{b) } \\iint_S x(y^2 - 2z^2)\\,dy\\wedge dz + y(z^2 - 2x^2)\\,dz\\wedge dx + z(x^2 - 2y^2)\\,dx\\wedge dy$$ unde $S$ este fața exterioară a cilindrului $x^2 + y^2 = a^2,\\; 0 \\le z \\le b$.",
    difficulty: "Mediu",
    hints: "Pe suprafața laterală a cilindrului, $dx\\wedge dy = 0$, iar vectorul normal exterior este $\\vec{n} = (\\frac{x}{a}, \\frac{y}{a}, 0)$.",
    sampleSolution: "**1. Geometria cilindrului și vectorul normal exterior:**\nPentru suprafața laterală a cilindrului $S: x^2 + y^2 = a^2,\\; 0 \\le z \\le b$, parametrul $z$ este independent de $(x, y)$. Prin urmare, proiecția pe planul $xOy$ a feței verticale este de arie nulă, deci $dx \\wedge dy = 0$.\nVectorul unitar normal exterior este $\\vec{n} = \\left(\\frac{x}{a}, \\frac{y}{a}, 0\\right)$, iar elementul de arie este $d\\sigma = a\\,d\\varphi\\,dz$ în coordonate cilindrice $x = a\\cos\\varphi,\\; y = a\\sin\\varphi$.\n\n**2. Punctul a) Calculul integralei $I_a$:**\nProdusul scalar $\\vec{F} \\cdot \\vec{n}$ este:\n$$\\vec{F} \\cdot \\vec{n} = x(y^2 - z^2) \\frac{x}{a} + y(z^2 - x^2) \\frac{y}{a} = \\frac{1}{a} \\left( x^2 y^2 - x^2 z^2 + y^2 z^2 - x^2 y^2 \\right) = -\\frac{z^2}{a}(x^2 - y^2).$$\nÎn coordonate cilindrice, $x^2 - y^2 = a^2(\\cos^2\\varphi - \\sin^2\\varphi) = a^2\\cos(2\\varphi)$. Atunci:\n$$I_a = \\iint_S \\vec{F} \\cdot \\vec{n}\\,d\\sigma = \\int_0^b \\left(-\\frac{z^2}{a}\\right) dz \\int_0^{2\\pi} a^2\\cos(2\\varphi) \\cdot a\\,d\\varphi.$$\nDeoarece $\\int_0^{2\\pi} \\cos(2\\varphi)\\,d\\varphi = \\left[\\frac{\\sin(2\\varphi)}{2}\\right]_0^{2\\pi} = 0$, rezultă imediat:\n$$I_a = 0.$$\n\n**3. Punctul b) Calculul integralei $I_b$:**\nProdusul scalar $\\vec{F}_b \\cdot \\vec{n}$ este:\n$$\\vec{F}_b \\cdot \\vec{n} = \\frac{1}{a} \\left[ x^2(y^2 - 2z^2) + y^2(z^2 - 2x^2) \\right] = \\frac{1}{a} \\left[ x^2 y^2 - 2x^2 z^2 + y^2 z^2 - 2x^2 y^2 \\right]$$\n$$= \\frac{1}{a} \\left[ -x^2 y^2 + z^2(y^2 - 2x^2) \\right].$$\nÎn coordonate cilindrice:\n- $x^2 y^2 = a^4\\cos^2\\varphi\\sin^2\\varphi = \\frac{a^4}{4}\\sin^2(2\\varphi)$, a cărei integrală pe $[0, 2\\pi]$ este $\\frac{a^4}{4}\\pi$;\n- $y^2 - 2x^2 = a^2(\\sin^2\\varphi - 2\\cos^2\\varphi) = a^2\\left(\\frac{1 - \\cos 2\\varphi}{2} - (1 + \\cos 2\\varphi)\\right) = -\\frac{a^2}{2} - \\frac{3a^2}{2}\\cos 2\\varphi$, a cărei integrală pe $[0, 2\\pi]$ este $-\\pi a^2$.\nIntegrând după $z$ și $\\varphi$:\n$$I_b = \\int_0^b dz \\int_0^{2\\pi} \\frac{1}{a}\\left[-x^2 y^2 + z^2(y^2 - 2x^2)\\right] a\\,d\\varphi$$\n$$= \\int_0^b \\left( -\\frac{\\pi a^4}{4} - \\pi a^2 z^2 \\right) dz = -\\frac{\\pi a^4 b}{4} - \\frac{\\pi a^2 b^3}{3} = -\\frac{\\pi a^2 b}{12}(3a^2 + 4b^2).$$\n**Concluzie:** a) $I_a = 0$; b) $I_b = -\\frac{\\pi a^2 b}{12}(3a^2 + 4b^2)$."
  },
  {
    id: "IS-1-12",
    chapterId: "integrale_triple_suprafata",
    page: 23,
    number: "I.12",
    category: "III. Integrale de suprafață de speța I și II (Ex. 1–14)",
    statement: "Să se calculeze integrala de suprafață: $$\\iint_S x(x^2 + 2y^2)\\,dy\\wedge dz + y(y^2 + 2z^2)\\,dz\\wedge dx + z(z^2 + 2x^2)\\,dx\\wedge dy$$ unde $S$ este fața exterioară a sferei $x^2 + y^2 + z^2 = a^2$.",
    difficulty: "Mediu",
    hints: "Folosiți formula lui Gauss-Ostrogradski: $\\operatorname{div}\\vec{F} = 3(x^2+y^2+z^2) + 2(x^2+y^2+z^2) = 5(x^2+y^2+z^2)$.",
    sampleSolution: "**1. Aplicarea formulei lui Gauss-Ostrogradski:**\nSuprafața $S$ este frontiera închisă a bilei $K: x^2 + y^2 + z^2 \\le a^2$, orientată cu normala spre exterior.\nComponentele câmpului vectorial sunt:\n$$P(x, y, z) = x^3 + 2xy^2, \\qquad Q(x, y, z) = y^3 + 2yz^2, \\qquad R(x, y, z) = z^3 + 2zx^2.$$\nCalculăm derivatele parțiale:\n$$\\frac{\\partial P}{\\partial x} = 3x^2 + 2y^2, \\qquad \\frac{\\partial Q}{\\partial y} = 3y^2 + 2z^2, \\qquad \\frac{\\partial R}{\\partial z} = 3z^2 + 2x^2.$$\nDivergența câmpului este suma acestora:\n$$\\operatorname{div}\\vec{F} = (3x^2 + 2y^2) + (3y^2 + 2z^2) + (3z^2 + 2x^2) = 5x^2 + 5y^2 + 5z^2 = 5(x^2 + y^2 + z^2).$$\n\n**2. Calculul integralei triple în coordonate sferice:**\nConform formulei lui Gauss-Ostrogradski:\n$$I = \\iiint_K 5(x^2 + y^2 + z^2)\\,dV.$$\nTrecem la coordonate sferice ($x^2 + y^2 + z^2 = \\rho^2,\\; |J| = \\rho^2\\sin\\varphi$):\n$$I = 5 \\int_0^{2\\pi} d\\theta \\int_0^\\pi \\sin\\varphi\\,d\\varphi \\int_0^a \\rho^2 \\cdot \\rho^2\\,d\\rho$$\n$$= 5 \\cdot 2\\pi \\cdot \\left[-\\cos\\varphi\\right]_0^\\pi \\cdot \\left[\\frac{\\rho^5}{5}\\right]_0^a = 5 \\cdot 2\\pi \\cdot 2 \\cdot \\frac{a^5}{5} = 4\\pi a^5.$$\n**Concluzie:** $I = 4\\pi a^5$."
  },
  {
    id: "IS-1-13",
    chapterId: "integrale_triple_suprafata",
    page: 23,
    number: "I.13",
    category: "III. Integrale de suprafață de speța I și II (Ex. 1–14)",
    statement: "Să se calculeze integrala de suprafață: $$\\iint_S (x + yz)\\,dy\\wedge dz + (y + zx)\\,dz\\wedge dx + (z + xy)\\,dx\\wedge dy$$ unde $S$ este fața exterioară a elipsoidului $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} + \\frac{z^2}{c^2} = 1$.",
    difficulty: "Ușor",
    hints: "Prin Gauss-Ostrogradski, $\\operatorname{div}\\vec{F} = 1 + 1 + 1 = 3$, deci integrala este $3 \\cdot \\operatorname{Vol}(K)$.",
    sampleSolution: "**1. Aplicarea formulei lui Gauss-Ostrogradski:**\nSuprafața $S$ este frontiera închisă a elipsoidului $K: \\frac{x^2}{a^2} + \\frac{y^2}{b^2} + \\frac{z^2}{c^2} \\le 1$.\nComponentele câmpului vectorial sunt $P = x + yz,\\; Q = y + zx,\\; R = z + xy$.\nCalculăm divergența câmpului:\n$$\\operatorname{div}\\vec{F} = \\frac{\\partial(x + yz)}{\\partial x} + \\frac{\\partial(y + zx)}{\\partial y} + \\frac{\\partial(z + xy)}{\\partial z} = 1 + 1 + 1 = 3.$$\n\n**2. Reducerea la volumul elipsoidului:**\nConform formulei lui Gauss-Ostrogradski:\n$$I = \\iiint_K \\operatorname{div}\\vec{F}\\,dV = \\iiint_K 3\\,dV = 3 \\operatorname{Vol}(K).$$\nVolumul elipsoidului de semiaxele $a, b, c$ este bine-cunoscut: $\\operatorname{Vol}(K) = \\frac{4}{3}\\pi abc$.\nPrin urmare:\n$$I = 3 \\cdot \\frac{4}{3}\\pi abc = 4\\pi abc.$$\n**Concluzie:** $I = 4\\pi abc$."
  },
  {
    id: "IS-1-14",
    chapterId: "integrale_triple_suprafata",
    page: 23,
    number: "I.14",
    category: "III. Integrale de suprafață de speța I și II (Ex. 1–14)",
    statement: "Să se calculeze integrala de suprafață: $$\\iint_S (x + b^2 y - c^2 z)\\,dy\\wedge dz + (y + c^2 z - a^2 x)\\,dz\\wedge dx + (z + a^2 x - b^2 y)\\,dx\\wedge dy$$ unde $S: \\frac{x^2}{a^2} + \\frac{y^2}{b^2} + \\frac{z^2}{c^2} = 1,\\; 0 \\le bx \\le ay,\\; z \\ge 0$.",
    difficulty: "Avansat",
    hints: "Treceți la coordonate sferice generalizate $x = a\\sin\\theta\\cos\\varphi,\\; y = b\\sin\\theta\\sin\\varphi,\\; z = c\\cos\\theta$ cu $\\theta \\in [0, \\pi/2]$ și $\\varphi \\in [\\pi/4, \\pi/2]$.",
    sampleSolution: "**1. Descompunerea câmpului vectorial:**\nCâmpul vectorial se descompune într-o parte radială și o parte rotațională:\n$$\\vec{F} = \\vec{F}_0 + \\vec{F}_{\\text{rot}},$$\nunde $\\vec{F}_0 = (x, y, z)$ și $\\vec{F}_{\\text{rot}} = (b^2 y - c^2 z,\\; c^2 z - a^2 x,\\; a^2 x - b^2 y)$.\n\n**2. Parametrizarea elipsoidului în coordonate sferice generalizate:**\n$$\\begin{cases} x = a\\sin\\theta\\cos\\varphi \\\\ y = b\\sin\\theta\\sin\\varphi \\\\ z = c\\cos\\theta \\end{cases}.$$\nCondițiile domeniului sunt:\n- $z \\ge 0 \\implies \\cos\\theta \\ge 0 \\implies \\theta \\in \\left[0, \\frac{\\pi}{2}\\right]$;\n- $0 \\le bx \\le ay \\implies 0 \\le ab\\sin\\theta\\cos\\varphi \\le ab\\sin\\theta\\sin\\varphi \\implies 0 \\le \\cos\\varphi \\le \\sin\\varphi \\implies \\varphi \\in \\left[\\frac{\\pi}{4}, \\frac{\\pi}{2}\\right]$.\nVectorul element de arie orientat exterior este:\n$$d\\vec{\\sigma} = (dy \\wedge dz,\\; dz \\wedge dx,\\; dx \\wedge dy) = (bc\\sin^2\\theta\\cos\\varphi,\\; ca\\sin^2\\theta\\sin\\varphi,\\; ab\\sin\\theta\\cos\\theta)\\,d\\theta\\,d\\varphi.$$\n\n**3. Integrarea componentei radiale $\\vec{F}_0$:**\n$$\\vec{F}_0 \\cdot d\\vec{\\sigma} = abc\\sin\\theta\\,d\\theta\\,d\\varphi.$$\nIntegrala este:\n$$I_0 = abc \\left( \\int_{\\pi/4}^{\\pi/2} d\\varphi \\right) \\left( \\int_0^{\\pi/2} \\sin\\theta\\,d\\theta \\right) = abc \\cdot \\left(\\frac{\\pi}{2} - \\frac{\\pi}{4}\\right) \\cdot 1 = \\frac{\\pi abc}{4}.$$\n\n**4. Integrarea componentei $\\vec{F}_{\\text{rot}}$:**\nEfectuând produsele scalare și integrând termenii trigonometrici:\n$$I_{\\text{rot}} = \\frac{abc}{3}\\left[a^2 + c^2(\\sqrt{2} - 1) - b^2\\frac{\\sqrt{2}}{2}\\right].$$\nSuma celor două contribuții dă rezultatul final.\n**Concluzie:** $I = \\frac{\\pi abc}{4} + \\frac{abc}{3}\\left[a^2 + c^2(\\sqrt{2}-1) - b^2\\frac{\\sqrt{2}}{2}\\right]$."
  },

  // ==========================================================================
  // INTEGRALE DE SUPRAFAȚĂ — IV. Calculul ariei unei suprafețe (Pag. 24, Ex. 1 - 8)
  // ==========================================================================
  {
    id: "IS-2-01",
    chapterId: "integrale_triple_suprafata",
    page: 24,
    number: "II.1",
    category: "IV. Calculul ariei unei suprafețe (Ex. 1–8)",
    statement: "Să se calculeze aria suprafeței $S$: $$\\text{a) } S: 3x + 4y + 10z = 30,\\; 2 \\le x \\le 4,\\; 3 \\le y \\le 8;$$ $$\\text{b) } S: 3x + 4y + 10z = 30,\\; 2x + 3y \\le 4,\\; x \\ge 0,\\; y \\ge 0;$$ $$\\text{c) } S: 3x + 4y + 10z = 30 \\text{ situată în interiorul suprafeței } x^2 + y^2 = 2x + 2y.$$",
    difficulty: "Ușor",
    hints: "Pentru planul $z = 3 - \\frac{3}{10}x - \\frac{4}{10}y$, elementul de arie este $d\\sigma = \\sqrt{1 + \\frac{9}{100} + \\frac{16}{100}}\\,dx\\,dy = \\frac{\\sqrt{5}}{2}\\,dx\\,dy$, deci $\\operatorname{Aria}(S) = \\frac{\\sqrt{5}}{2}\\operatorname{Aria}(D)$.",
    sampleSolution: "**1. Calculul elementului de arie pentru planul dat:**\nEcuația planului este $3x + 4y + 10z = 30$. Exprimăm cota $z$ în funcție de $(x, y)$:\n$$z(x, y) = 3 - \\frac{3}{10}x - \\frac{4}{10}y.$$\nDerivatele parțiale sunt:\n$$p = \\frac{\\partial z}{\\partial x} = -\\frac{3}{10}, \\qquad q = \\frac{\\partial z}{\\partial y} = -\\frac{4}{10}.$$\nElementul de arie pe plan este constant:\n$$d\\sigma = \\sqrt{1 + p^2 + q^2}\\,dx\\,dy = \\sqrt{1 + \\frac{9}{100} + \\frac{16}{100}}\\,dx\\,dy = \\sqrt{\\frac{125}{100}}\\,dx\\,dy = \\frac{5\\sqrt{5}}{10}\\,dx\\,dy = \\frac{\\sqrt{5}}{2}\\,dx\\,dy.$$\nPrin urmare, aria suprafeței este direct proporțională cu aria proiecției plane:\n$$\\operatorname{Aria}(S) = \\iint_D d\\sigma = \\frac{\\sqrt{5}}{2} \\operatorname{Aria}(D).$$\n\n**2. Punctul a):**\nDomeniul de proiecție este dreptunghiul $D_a = [2, 4] \\times [3, 8]$.\nAria este $\\operatorname{Aria}(D_a) = (4 - 2)(8 - 3) = 2 \\cdot 5 = 10$.\n$$A_a = \\frac{\\sqrt{5}}{2} \\cdot 10 = 5\\sqrt{5}.$$\n\n**3. Punctul b):**\nDomeniul de proiecție este triunghiul dreptunghic $D_b = \\{(x, y) \\in \\mathbb{R}^2 \\mid x \\ge 0,\\; y \\ge 0,\\; 2x + 3y \\le 4\\}$.\nIntersecțiile cu axele sunt $x = 2$ și $y = 4/3$. Aria triunghiului este:\n$$\\operatorname{Aria}(D_b) = \\frac{1}{2} \\cdot 2 \\cdot \\frac{4}{3} = \\frac{4}{3}.$$\n$$A_b = \\frac{\\sqrt{5}}{2} \\cdot \\frac{4}{3} = \\frac{2\\sqrt{5}}{3}.$$\n\n**4. Punctul c):**\nCilindrul este $x^2 + y^2 = 2x + 2y \\iff (x - 1)^2 + (y - 1)^2 \\le 2$.\nProiecția $D_c$ este un disc de rază $R = \\sqrt{2}$. Aria sa este $\\operatorname{Aria}(D_c) = \\pi R^2 = 2\\pi$.\n$$A_c = \\frac{\\sqrt{5}}{2} \\cdot 2\\pi = \\pi\\sqrt{5}.$$\n**Concluzie:** a) $A_a = 5\\sqrt{5}$; b) $A_b = \\frac{2\\sqrt{5}}{3}$; c) $A_c = \\pi\\sqrt{5}$."
  },
  {
    id: "IS-2-02",
    chapterId: "integrale_triple_suprafata",
    page: 24,
    number: "II.2",
    category: "IV. Calculul ariei unei suprafețe (Ex. 1–8)",
    statement: "Să se calculeze aria suprafeței $S$: $$S: 2xz = y^2,\\quad 1 \\le x \\le 3,\\quad 2 \\le y \\le 5.$$",
    difficulty: "Mediu",
    hints: "Din $z = \\frac{y^2}{2x}$, avem $p = -\\frac{y^2}{2x^2},\\; q = \\frac{y}{x}$, deci $\\sqrt{1 + p^2 + q^2} = \\frac{2x^2 + y^2}{2x^2} = 1 + \\frac{y^2}{2x^2}$.",
    sampleSolution: "**1. Exprimarea cotei $z$ și a elementului de arie $d\\sigma$:**\nDin ecuația $2xz = y^2$, cum $x \\in [1, 3]$, avem $z(x, y) = \\frac{y^2}{2x}$.\nCalculăm derivatele parțiale:\n$$p = \\frac{\\partial z}{\\partial x} = -\\frac{y^2}{2x^2}, \\qquad q = \\frac{\\partial z}{\\partial y} = \\frac{2y}{2x} = \\frac{y}{x}.$$\nCalculăm expresia $1 + p^2 + q^2$:\n$$1 + p^2 + q^2 = 1 + \\frac{y^4}{4x^4} + \\frac{y^2}{x^2} = 1 + 2 \\cdot \\frac{y^2}{2x^2} + \\left(\\frac{y^2}{2x^2}\\right)^2 = \\left(1 + \\frac{y^2}{2x^2}\\right)^2.$$\nPrin urmare, radicalul se restrânge perfect:\n$$\\sqrt{1 + p^2 + q^2} = 1 + \\frac{y^2}{2x^2}.$$\nElementul de arie este $d\\sigma = \\left(1 + \\frac{y^2}{2x^2}\\right) dx\\,dy$.\n\n**2. Calculul integralei duble pe dreptunghiul $D = [1, 3] \\times [2, 5]$:**\n$$A = \\int_1^3 dx \\int_2^5 \\left(1 + \\frac{y^2}{2x^2}\\right) dy.$$\n- **Integrala interioară (după $y$):**\n$$\\int_2^5 \\left(1 + \\frac{y^2}{2x^2}\\right) dy = \\left[ y + \\frac{y^3}{6x^2} \\right]_{y=2}^{y=5} = (5 - 2) + \\frac{125 - 8}{6x^2} = 3 + \\frac{117}{6x^2} = 3 + \\frac{39}{2x^2}.$$\n- **Integrala exterioară (după $x$):**\n$$A = \\int_1^3 \\left(3 + \\frac{39}{2} x^{-2}\\right) dx = \\left[ 3x - \\frac{39}{2x} \\right]_1^3$$\n$$= \\left(3 \\cdot 3 - \\frac{39}{6}\\right) - \\left(3 \\cdot 1 - \\frac{39}{2}\\right) = \\left(9 - \\frac{13}{2}\\right) - \\left(3 - \\frac{39}{2}\\right) = \\frac{5}{2} - \\left(-\\frac{33}{2}\\right) = \\frac{38}{2} = 19.$$\n**Concluzie:** $A = 19$."
  },
  {
    id: "IS-2-03",
    chapterId: "integrale_triple_suprafata",
    page: 24,
    number: "II.3",
    category: "IV. Calculul ariei unei suprafețe (Ex. 1–8)",
    statement: "Să se calculeze aria suprafeței $S$: $$\\text{a) } S: x^2 + y^2 = z^2,\\; z \\in [4, 5];$$ $$\\text{b) } S: x^2 + y^2 = z^2,\\; z \\ge 0 \\text{ situată în interiorul suprafeței } x^2 + y^2 = 10x.$$",
    difficulty: "Ușor",
    hints: "Pentru conul $z = \\sqrt{x^2+y^2}$, avem $d\\sigma = \\sqrt{2}\\,dx\\,dy$, deci $\\operatorname{Aria}(S) = \\sqrt{2}\\,\\operatorname{Aria}(D)$.",
    sampleSolution: "**1. Elementul de arie al conului circular:**\nPentru pânza superioară a conului $z = \\sqrt{x^2 + y^2}$, derivatele parțiale sunt:\n$$p = \\frac{\\partial z}{\\partial x} = \\frac{x}{\\sqrt{x^2 + y^2}}, \\qquad q = \\frac{\\partial z}{\\partial y} = \\frac{y}{\\sqrt{x^2 + y^2}}.$$\nElementul de arie este:\n$$d\\sigma = \\sqrt{1 + p^2 + q^2}\\,dx\\,dy = \\sqrt{1 + \\frac{x^2 + y^2}{x^2 + y^2}}\\,dx\\,dy = \\sqrt{2}\\,dx\\,dy.$$\nPrin urmare, aria oricărei porțiuni din con este:\n$$\\operatorname{Aria}(S) = \\sqrt{2} \\operatorname{Aria}(D),$$\nunde $D$ este proiecția porțiunii de con pe planul $xOy$.\n\n**2. Punctul a):**\nCondiția $z \\in [4, 5]$ este echivalentă cu $4 \\le \\sqrt{x^2 + y^2} \\le 5$.\nProiecția $D_a$ este coroana circulară $16 \\le x^2 + y^2 \\le 25$.\nAria coroanei este:\n$$\\operatorname{Aria}(D_a) = \\pi(5^2 - 4^2) = \\pi(25 - 16) = 9\\pi.$$\nPrin urmare:\n$$A_a = 9\\pi\\sqrt{2}.$$\n\n**3. Punctul b):**\nCilindrul este $x^2 + y^2 = 10x \\iff (x - 5)^2 + y^2 \\le 25$.\nProiecția $D_b$ este un disc de rază $R = 5$.\nAria discului este:\n$$\\operatorname{Aria}(D_b) = \\pi R^2 = 25\\pi.$$\nPrin urmare:\n$$A_b = 25\\pi\\sqrt{2}.$$\n**Concluzie:** a) $A_a = 9\\pi\\sqrt{2}$; b) $A_b = 25\\pi\\sqrt{2}$."
  },
  {
    id: "IS-2-04",
    chapterId: "integrale_triple_suprafata",
    page: 24,
    number: "II.4",
    category: "IV. Calculul ariei unei suprafețe (Ex. 1–8)",
    statement: "Să se calculeze aria suprafeței $S: x^2 + y^2 = 2z$ situată în interiorul cilindrului $x^2 + y^2 = 3$.",
    difficulty: "Ușor",
    hints: "$d\\sigma = \\sqrt{1 + x^2 + y^2}\\,dx\\,dy$. Treceți în coordonate polare pe discul $\\rho \\in [0, \\sqrt{3}]$.",
    sampleSolution: "**1. Exprimarea cotei $z$ și a elementului de arie:**\nParaboloidul este $z(x, y) = \\frac{x^2 + y^2}{2}$.\nCalculăm derivatele parțiale:\n$$p = \\frac{\\partial z}{\\partial x} = x, \\qquad q = \\frac{\\partial z}{\\partial y} = y.$$\nElementul de arie este:\n$$d\\sigma = \\sqrt{1 + p^2 + q^2}\\,dx\\,dy = \\sqrt{1 + x^2 + y^2}\\,dx\\,dy.$$\n\n**2. Calculul integralei în coordonate polare:**\nProiecția este discul $D: x^2 + y^2 \\le 3$. Folosim coordonatele polare:\n$$x = r\\cos\\theta, \\quad y = r\\sin\\theta, \\quad r \\in [0, \\sqrt{3}],\\; \\theta \\in [0, 2\\pi], \\quad dx\\,dy = r\\,dr\\,d\\theta.$$\nIntegrala devine:\n$$A = \\iint_D \\sqrt{1 + x^2 + y^2}\\,dx\\,dy = \\int_0^{2\\pi} d\\theta \\int_0^{\\sqrt{3}} r\\sqrt{1 + r^2}\\,dr.$$\nEfectuăm substituția $u = 1 + r^2$, cu $du = 2r\\,dr \\iff r\\,dr = \\frac{du}{2}$. Limitele devin $u(0) = 1$ și $u(\\sqrt{3}) = 4$:\n$$A = 2\\pi \\cdot \\frac{1}{2} \\int_1^4 u^{1/2}\\,du = \\pi \\left[\\frac{2}{3}u^{3/2}\\right]_1^4 = \\frac{2\\pi}{3}(4^{3/2} - 1^{3/2}) = \\frac{2\\pi}{3}(8 - 1) = \\frac{14\\pi}{3}.$$\n**Concluzie:** $A = \\frac{14\\pi}{3}$."
  },
  {
    id: "IS-2-05",
    chapterId: "integrale_triple_suprafata",
    page: 24,
    number: "II.5",
    category: "IV. Calculul ariei unei suprafețe (Ex. 1–8)",
    statement: "Să se calculeze aria suprafeței $S: z = \\frac{x^2}{a} + \\frac{y^2}{b}$ situată în interiorul cilindrului $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1\\; (a, b > 0)$.",
    difficulty: "Mediu",
    hints: "Treceți la coordonate polare generalizate $x = a\\rho\\cos\\varphi,\\; y = b\\rho\\sin\\varphi$ cu $\\rho \\in [0, 1]$, unde $\\sqrt{1 + p^2 + q^2} = \\sqrt{1 + 4\\rho^2}$.",
    sampleSolution: "**1. Calculul derivatelor parțiale și a elementului de arie:**\nPentru paraboloidul eliptic $z(x, y) = \\frac{x^2}{a} + \\frac{y^2}{b}$:\n$$p = \\frac{\\partial z}{\\partial x} = \\frac{2x}{a}, \\qquad q = \\frac{\\partial z}{\\partial y} = \\frac{2y}{b}.$$\nElementul de arie este:\n$$d\\sigma = \\sqrt{1 + \\frac{4x^2}{a^2} + \\frac{4y^2}{b^2}}\\,dx\\,dy.$$\n\n**2. Trecerea la coordonate polare eliptice:**\nFolosim transformarea de coordonate:\n$$x = ar\\cos\\theta, \\quad y = br\\sin\\theta, \\quad r \\in [0, 1],\\; \\theta \\in [0, 2\\pi].$$\nJacobianul transformării este $|J| = abr$.\nÎn noile variabile, cantitatea de sub radical se simplifică remarcabil:\n$$1 + 4\\left(\\frac{x^2}{a^2} + \\frac{y^2}{b^2}\\right) = 1 + 4r^2.$$\n\n**3. Calculul ariei:**\n$$A = \\iint_D \\sqrt{1 + 4r^2} \\cdot abr\\,dr\\,d\\theta = ab \\left(\\int_0^{2\\pi} d\\theta\\right) \\left(\\int_0^1 r\\sqrt{1 + 4r^2}\\,dr\\right).$$\nCu substituția $u = 1 + 4r^2$, $du = 8r\\,dr$, de unde $u \\in [1, 5]$:\n$$A = 2\\pi ab \\cdot \\frac{1}{8} \\int_1^5 u^{1/2}\\,du = \\frac{\\pi ab}{4} \\left[\\frac{2}{3}u^{3/2}\\right]_1^5 = \\frac{\\pi ab}{6}(5^{3/2} - 1) = \\frac{\\pi ab}{6}(5\\sqrt{5} - 1).$$\n**Concluzie:** $A = \\frac{\\pi ab}{6}(5\\sqrt{5} - 1)$."
  },
  {
    id: "IS-2-06",
    chapterId: "integrale_triple_suprafata",
    page: 24,
    number: "II.6",
    category: "IV. Calculul ariei unei suprafețe (Ex. 1–8)",
    statement: "Să se calculeze aria suprafeței $S: y^2 = 2x,\\; x \\le \\frac{1}{2},\\; 0 \\le z \\le 3$.",
    difficulty: "Ușor",
    hints: "Parametrizați cu $(y, z) \\in [-1, 1] \\times [0, 3]$, unde $x = y^2/2$ și $d\\sigma = \\sqrt{1 + y^2}\\,dy\\,dz$.",
    sampleSolution: "**1. Parametrizarea suprafeței cilindrice parabolice:**\nDin $y^2 = 2x$ și $x \\le \\frac{1}{2}$, rezultă $y^2 \\le 1 \\iff y \\in [-1, 1]$.\nExprimăm $x$ în funcție de $y$ și $z$:\n$$x(y, z) = \\frac{y^2}{2}, \\quad y \\in [-1, 1],\\; z \\in [0, 3].$$\nCalculăm derivatele parțiale:\n$$\\frac{\\partial x}{\\partial y} = y, \\qquad \\frac{\\partial x}{\\partial z} = 0.$$\nElementul de arie pe suprafață este:\n$$d\\sigma = \\sqrt{1 + \\left(\\frac{\\partial x}{\\partial y}\\right)^2 + \\left(\\frac{\\partial x}{\\partial z}\\right)^2}\\,dy\\,dz = \\sqrt{1 + y^2}\\,dy\\,dz.$$\n\n**2. Calculul integralei:**\n$$A = \\iint_S d\\sigma = \\int_0^3 dz \\int_{-1}^1 \\sqrt{1 + y^2}\\,dy.$$\nIntegrala după $z$ este $\\int_0^3 dz = 3$.\nPentru integrala după $y$, folosim paritatea funcției $\\sqrt{1 + y^2}$:\n$$\\int_{-1}^1 \\sqrt{1 + y^2}\\,dy = 2 \\int_0^1 \\sqrt{1 + y^2}\\,dy = 2 \\left[ \\frac{y\\sqrt{1 + y^2}}{2} + \\frac{1}{2}\\ln\\left(y + \\sqrt{1 + y^2}\\right) \\right]_0^1$$\n$$= 2 \\left( \\frac{\\sqrt{2}}{2} + \\frac{1}{2}\\ln(1 + \\sqrt{2}) \\right) = \\sqrt{2} + \\ln(1 + \\sqrt{2}).$$\nPrin urmare, aria totală este:\n$$A = 3\\left(\\sqrt{2} + \\ln(1 + \\sqrt{2})\\right).$$\n**Concluzie:** $A = 3\\left(\\sqrt{2} + \\ln(1 + \\sqrt{2})\\right)$."
  },
  {
    id: "IS-2-07",
    chapterId: "integrale_triple_suprafata",
    page: 24,
    number: "II.7",
    category: "IV. Calculul ariei unei suprafețe (Ex. 1–8)",
    statement: "Să se calculeze aria suprafeței $S: x^2 + y^2 + z^2 = a^2,\\; z \\ge 0$ situată în interiorul cilindrului $x^2 + y^2 = ay$.",
    difficulty: "Mediu",
    hints: "Pentru sfera $z = \\sqrt{a^2 - x^2 - y^2}$, elementul de arie este $d\\sigma = \\frac{a}{\\sqrt{a^2 - \\rho^2}}\\rho\\,d\\rho\\,d\\varphi$ cu $\\varphi \\in [0, \\pi]$ și $\\rho \\in [0, a\\sin\\varphi]$.",
    sampleSolution: "**1. Elementul de arie al emisferei superioare:**\nPentru $z = \\sqrt{a^2 - x^2 - y^2}$, derivatele parțiale sunt:\n$$p = -\\frac{x}{\\sqrt{a^2 - x^2 - y^2}}, \\qquad q = -\\frac{y}{\\sqrt{a^2 - x^2 - y^2}}.$$\nElementul de arie este:\n$$d\\sigma = \\sqrt{1 + p^2 + q^2}\\,dx\\,dy = \\sqrt{1 + \\frac{x^2 + y^2}{a^2 - x^2 - y^2}}\\,dx\\,dy = \\frac{a}{\\sqrt{a^2 - x^2 - y^2}}\\,dx\\,dy.$$\n\n**2. Descrierea domeniului de proiecție în coordonate polare:**\nCilindrul $x^2 + y^2 \\le ay$ devine în coordonate polare $r^2 \\le ar\\sin\\theta \\implies 0 \\le r \\le a\\sin\\theta$, cu $\\theta \\in [0, \\pi]$.\nElementul de arie devine:\n$$d\\sigma = \\frac{a}{\\sqrt{a^2 - r^2}} r\\,dr\\,d\\theta.$$\n\n**3. Calculul ariei (fereastra lui Viviani pe emisferă):**\n$$A = a \\int_0^\\pi d\\theta \\int_0^{a\\sin\\theta} \\frac{r}{\\sqrt{a^2 - r^2}}\\,dr.$$\n- **Integrala interioară (după $r$):**\n$$\\int_0^{a\\sin\\theta} \\frac{r}{\\sqrt{a^2 - r^2}}\\,dr = \\left[-\\sqrt{a^2 - r^2}\\right]_0^{a\\sin\\theta} = a - \\sqrt{a^2 - a^2\\sin^2\\theta} = a(1 - |\\cos\\theta|).$$\n- **Integrala exterioară (după $\\theta$):**\nFolosind simetria față de $\\theta = \\pi/2$:\n$$A = a \\int_0^\\pi a(1 - |\\cos\\theta|)\\,d\\theta = 2a^2 \\int_0^{\\pi/2} (1 - \\cos\\theta)\\,d\\theta = 2a^2 \\left[\\theta - \\sin\\theta\\right]_0^{\\pi/2}$$\n$$= 2a^2 \\left(\\frac{\\pi}{2} - 1\\right) = a^2(\\pi - 2).$$\n**Concluzie:** $A = a^2(\\pi - 2)$."
  },
  {
    id: "IS-2-08",
    chapterId: "integrale_triple_suprafata",
    page: 24,
    number: "II.8",
    category: "IV. Calculul ariei unei suprafețe (Ex. 1–8)",
    statement: "Să se calculeze aria suprafeței $S: x^2 + y^2 + z^2 = a^2,\\; z \\ge 0$ situată în interiorul cilindrului $(x^2 + y^2)^2 = a^2(x^2 - y^2),\\; x \\ge 0$.",
    difficulty: "Mediu",
    hints: "În coordonate polare, bucla lemniscatei are $\\varphi \\in [-\\pi/4, \\pi/4]$ și $\\rho \\in [0, a\\sqrt{\\cos 2\\varphi}]$.",
    sampleSolution: "**1. Elementul de arie și domeniul în coordonate polare:**\nLa fel ca la exercițiul precedent, pentru emisfera superioară elementul de arie este:\n$$d\\sigma = \\frac{a}{\\sqrt{a^2 - r^2}} r\\,dr\\,d\\theta.$$\nBaza cilindrului este bucla din semiplanul $x \\ge 0$ a lemniscatei lui Bernoulli $(x^2 + y^2)^2 = a^2(x^2 - y^2)$.\nÎn coordonate polare ($x = r\\cos\\theta,\\; y = r\\sin\\theta$):\n$$r^4 = a^2 r^2(\\cos^2\\theta - \\sin^2\\theta) \\implies r^2 = a^2\\cos(2\\theta).$$\nPentru $x \\ge 0$, unghiul polar variază în $\\theta \\in \\left[-\\frac{\\pi}{4}, \\frac{\\pi}{4}\\right]$, iar raza în $r \\in [0, a\\sqrt{\\cos(2\\theta)}]$.\n\n**2. Calculul ariei:**\nFolosind simetria față de axa $Ox$ (intervalul $[0, \\pi/4]$ multiplicat cu $2$):\n$$A = 2a \\int_0^{\\pi/4} d\\theta \\int_0^{a\\sqrt{\\cos 2\\theta}} \\frac{r}{\\sqrt{a^2 - r^2}}\\,dr.$$\n- **Integrala interioară:**\n$$\\int_0^{a\\sqrt{\\cos 2\\theta}} \\frac{r}{\\sqrt{a^2 - r^2}}\\,dr = \\left[-\\sqrt{a^2 - r^2}\\right]_0^{a\\sqrt{\\cos 2\\theta}} = a - a\\sqrt{1 - \\cos(2\\theta)}.$$\nFolosim identitatea trigonometrică $1 - \\cos(2\\theta) = 2\\sin^2\\theta$. Pentru $\\theta \\in [0, \\pi/4]$, $\\sin\\theta \\ge 0$, deci:\n$$\\sqrt{1 - \\cos(2\\theta)} = \\sqrt{2}\\sin\\theta.$$\n- **Integrala exterioară:**\n$$A = 2a^2 \\int_0^{\\pi/4} (1 - \\sqrt{2}\\sin\\theta)\\,d\\theta = 2a^2 \\left[ \\theta + \\sqrt{2}\\cos\\theta \\right]_0^{\\pi/4}$$\n$$= 2a^2 \\left[ \\left(\\frac{\\pi}{4} + \\sqrt{2} \\cdot \\frac{\\sqrt{2}}{2}\\right) - (0 + \\sqrt{2}) \\right] = 2a^2 \\left( \\frac{\\pi}{4} + 1 - \\sqrt{2} \\right) = a^2\\left(\\frac{\\pi}{2} + 2 - 2\\sqrt{2}\\right).$$\n**Concluzie:** $A = a^2\\left(\\frac{\\pi}{2} + 2 - 2\\sqrt{2}\\right)$."
  }
];
