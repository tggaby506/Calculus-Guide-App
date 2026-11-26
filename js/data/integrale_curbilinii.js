// Exercitii din Capitolul: Integrale curbilinii (Paginile 20 - 21, 32 exerciții)
window.EXERCISES_INTEGRALE_CURBILINII = [
  // === SECTIUNEA I: LUNGIMILE CURBELOR (1 - 7) ===
  {
    id: "IC-I-01",
    chapterId: "integrale_curbilinii",
    page: 20,
    number: "I. 1",
    category: "Lungimea curbelor (Cicloida)",
    statement: "Calculați lungimea curbei ($a > 0$):\n$$\\gamma: \\begin{cases} x = a(t - \\sin t) \\\\ y = a(1 - \\cos t) \\end{cases}, \\quad t \\in [0, 2\\pi]$$",
    difficulty: "Ușor",
    hints: "$ds = \\sqrt{x'(t)^2 + y'(t)^2} dt = 2a\\sin\\frac{t}{2} dt$.",
    sampleSolution: "Curba $\\gamma$ este dată parametric prin $x(t) = a(t - \\sin t),\\; y(t) = a(1 - \\cos t),\\; t \\in [0, 2\\pi]$.\n\n**1. Calculul derivatelor și al elementului de arc $ds$:**\n$$x'(t) = a(1 - \\cos t), \\qquad y'(t) = a\\sin t.$$\nRidicând la pătrat și adunând:\n$$(x'(t))^2 + (y'(t))^2 = a^2(1 - \\cos t)^2 + a^2\\sin^2 t = a^2(1 - 2\\cos t + \\cos^2 t + \\sin^2 t)$$\n$$= 2a^2(1 - \\cos t) = 4a^2\\sin^2\\frac{t}{2}.$$\nDeoarece $t \\in [0, 2\\pi]$, avem $\\frac{t}{2} \\in [0, \\pi]$, deci $\\sin\\frac{t}{2} \\ge 0$. Elementul de arc este:\n$$ds = \\sqrt{(x'(t))^2 + (y'(t))^2}\\,dt = 2a\\sin\\frac{t}{2}\\,dt.$$\n\n**2. Calculul lungimii curbei:**\n$$L = \\int_\\gamma ds = \\int_0^{2\\pi} 2a\\sin\\frac{t}{2}\\,dt = \\left[-4a\\cos\\frac{t}{2}\\right]_0^{2\\pi} = -4a(\\cos\\pi - \\cos 0) = -4a(-1 - 1) = 8a.$$\n**Concluzie:** $L = 8a$."
  },
  {
    id: "IC-I-02",
    chapterId: "integrale_curbilinii",
    page: 20,
    number: "I. 2",
    category: "Lungimea curbelor (Cardioida)",
    statement: "Calculați lungimea curbei ($a > 0$):\n$$\\gamma: \\begin{cases} x = a(2\\cos t - \\cos 2t) \\\\ y = a(2\\sin t - \\sin 2t) \\end{cases}, \\quad t \\in [0, 2\\pi]$$",
    difficulty: "Mediu",
    hints: "$x'(t)^2 + y'(t)^2 = 4a^2[2 - 2(\\cos t \\cos 2t + \\sin t \\sin 2t)] = 8a^2(1 - \\cos t) = 16a^2 \\sin^2\\frac{t}{2}$.",
    sampleSolution: "Curba $\\gamma$ este parametrizată prin $x(t) = a(2\\cos t - \\cos 2t),\\; y(t) = a(2\\sin t - \\sin 2t),\\; t \\in [0, 2\\pi]$.\n\n**1. Calculul derivatelor:**\n$$x'(t) = 2a(\\sin 2t - \\sin t), \\qquad y'(t) = 2a(\\cos t - \\cos 2t).$$\n\n**2. Calculul elementului de arc $ds$:**\n$$(x'(t))^2 + (y'(t))^2 = 4a^2\\big[(\\sin 2t - \\sin t)^2 + (\\cos t - \\cos 2t)^2\\big]$$\n$$= 4a^2\\big[(\\sin^2 2t + \\cos^2 2t) + (\\sin^2 t + \\cos^2 t) - 2(\\cos 2t\\cos t + \\sin 2t\\sin t)\\big]$$\n$$= 4a^2\\big[2 - 2\\cos(2t - t)\\big] = 8a^2(1 - \\cos t) = 16a^2\\sin^2\\frac{t}{2}.$$\nPentru $t \\in [0, 2\\pi]$ avem $\\sin\\frac{t}{2} \\ge 0$, deci:\n$$ds = \\sqrt{(x'(t))^2 + (y'(t))^2}\\,dt = 4a\\sin\\frac{t}{2}\\,dt.$$\n\n**3. Calculul lungimii curbei:**\n$$L = \\int_0^{2\\pi} 4a\\sin\\frac{t}{2}\\,dt = \\left[-8a\\cos\\frac{t}{2}\\right]_0^{2\\pi} = -8a(\\cos\\pi - \\cos 0) = -8a(-1 - 1) = 16a.$$\n**Concluzie:** $L = 16a$."
  },
  {
    id: "IC-I-03",
    chapterId: "integrale_curbilinii",
    page: 20,
    number: "I. 3",
    category: "Lungimea curbelor (Spirala lui Arhimede)",
    statement: "Calculați lungimea curbei ($a > 0$):\n$$\\gamma: \\begin{cases} x = t \\cos t \\\\ y = t \\sin t \\end{cases}, \\quad t \\in [0, a]$$",
    difficulty: "Mediu",
    hints: "$x'(t)^2 + y'(t)^2 = (\\cos t - t\\sin t)^2 + (\\sin t + t\\cos t)^2 = 1 + t^2$.",
    sampleSolution: "Avem parametrizarea $x(t) = t\\cos t,\\; y(t) = t\\sin t,\\; t \\in [0, a]$.\n\n**1. Calculul derivatelor și al elementului de arc $ds$:**\n$$x'(t) = \\cos t - t\\sin t, \\qquad y'(t) = \\sin t + t\\cos t.$$\n$$(x'(t))^2 + (y'(t))^2 = (\\cos^2 t - 2t\\sin t\\cos t + t^2\\sin^2 t) + (\\sin^2 t + 2t\\sin t\\cos t + t^2\\cos^2 t)$$\n$$= (\\cos^2 t + \\sin^2 t) + t^2(\\sin^2 t + \\cos^2 t) = 1 + t^2.$$\nPrin urmare, elementul de arc este $ds = \\sqrt{1 + t^2}\\,dt$.\n\n**2. Calculul integralei:**\nFolosind primitiva standard $\\int \\sqrt{1 + t^2}\\,dt = \\frac{1}{2}\\left(t\\sqrt{1 + t^2} + \\ln\\left(t + \\sqrt{1 + t^2}\\right)\\right) + C$ (obținută prin integrare prin părți), aplicăm formula lui Barrow pe $[0, a]$:\n$$L = \\int_0^a \\sqrt{1 + t^2}\\,dt = \\left[\\frac{t\\sqrt{1 + t^2} + \\ln\\left(t + \\sqrt{1 + t^2}\\right)}{2}\\right]_0^a = \\frac{a\\sqrt{1 + a^2} + \\ln\\left(a + \\sqrt{1 + a^2}\\right)}{2}.$$\n**Concluzie:** $L = \\frac{1}{2}\\left(a\\sqrt{1 + a^2} + \\ln\\left(a + \\sqrt{1 + a^2}\\right)\\right)$."
  },
  {
    id: "IC-I-04",
    chapterId: "integrale_curbilinii",
    page: 20,
    number: "I. 4",
    category: "Lungimea curbelor (Astroida)",
    statement: "Calculați lungimea curbei:\n$$\\gamma: \\sqrt[3]{x^2} + \\sqrt[3]{y^2} = 1$$",
    difficulty: "Mediu",
    hints: "Parametrizarea $x = \\cos^3 t, y = \\sin^3 t, t \\in [0, 2\\pi]$ dă $ds = 3|\\sin t \\cos t| dt$.",
    sampleSolution: "**1. Parametrizarea curbei:**\nDeoarece $(x^{1/3})^2 + (y^{1/3})^2 = 1$, parametrizăm astroida punând $x^{1/3} = \\cos t$ și $y^{1/3} = \\sin t$, adică:\n$$\\gamma: \\begin{cases} x(t) = \\cos^3 t \\\\ y(t) = \\sin^3 t \\end{cases}, \\quad t \\in [0, 2\\pi].$$\n\n**2. Calculul derivatelor și al elementului de arc $ds$:**\n$$x'(t) = -3\\cos^2 t\\sin t, \\qquad y'(t) = 3\\sin^2 t\\cos t.$$\n$$ds = \\sqrt{(x'(t))^2 + (y'(t))^2}\\,dt = \\sqrt{9\\cos^4 t\\sin^2 t + 9\\sin^4 t\\cos^2 t}\\,dt$$\n$$= \\sqrt{9\\sin^2 t\\cos^2 t(\\cos^2 t + \\sin^2 t)}\\,dt = 3|\\sin t\\cos t|\\,dt.$$\n\n**3. Calculul integralei:**\nPrin simetria astroidei în cele $4$ cadrane (pe $[0, \\pi/2]$ avem $\\sin t \\ge 0,\\; \\cos t \\ge 0$):\n$$L = \\int_0^{2\\pi} 3|\\sin t\\cos t|\\,dt = 4\\int_0^{\\pi/2} 3\\sin t\\cos t\\,dt = 12\\left[\\frac{\\sin^2 t}{2}\\right]_0^{\\pi/2} = 6(1 - 0) = 6.$$\n**Concluzie:** $L = 6$."
  },
  {
    id: "IC-I-05",
    chapterId: "integrale_curbilinii",
    page: 20,
    number: "I. 5",
    category: "Lungimea curbelor în coordonate polare",
    statement: "Calculați lungimea curbei ($a > 0$):\n$$\\gamma: x^2 + y^2 = a\\left(x + \\sqrt{x^2 + y^2}\\right)$$",
    difficulty: "Mediu",
    hints: "În coordonate polare $r = a(1 + \\cos\\theta), \\theta \\in [-\\pi, \\pi]$, cu $ds = \\sqrt{r^2 + r'^2} d\\theta = 2a\\cos\\frac{\\theta}{2} d\\theta$.",
    sampleSolution: "**1. Trecerea în coordonate polare:**\nPunând $x = r\\cos\\theta,\\; y = r\\sin\\theta$ (cu $r = \\sqrt{x^2 + y^2} \\ge 0$ și $\\theta \\in [-\\pi, \\pi]$), ecuația curbei devine:\n$$r^2 = a(r\\cos\\theta + r) \\implies r(\\theta) = a(1 + \\cos\\theta), \\quad \\theta \\in [-\\pi, \\pi].$$\n\n**2. Calculul elementului de arc în coordonate polare:**\nDerivata razei polare este $r'(\\theta) = -a\\sin\\theta$. Atunci:\n$$ds = \\sqrt{(r(\\theta))^2 + (r'(\\theta))^2}\\,d\\theta = \\sqrt{a^2(1 + \\cos\\theta)^2 + a^2\\sin^2\\theta}\\,d\\theta$$\n$$= a\\sqrt{1 + 2\\cos\\theta + \\cos^2\\theta + \\sin^2\\theta}\\,d\\theta = a\\sqrt{2(1 + \\cos\\theta)}\\,d\\theta = a\\sqrt{4\\cos^2\\frac{\\theta}{2}}\\,d\\theta = 2a\\left|\\cos\\frac{\\theta}{2}\\right|\\,d\\theta.$$\nDeoarece $\\theta \\in [-\\pi, \\pi]$, avem $\\frac{\\theta}{2} \\in [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$, unde $\\cos\\frac{\\theta}{2} \\ge 0$.\n\n**3. Calculul lungimii curbei:**\n$$L = \\int_{-\\pi}^\\pi 2a\\cos\\frac{\\theta}{2}\\,d\\theta = \\left[4a\\sin\\frac{\\theta}{2}\\right]_{-\\pi}^\\pi = 4a\\left(\\sin\\frac{\\pi}{2} - \\sin\\left(-\\frac{\\pi}{2}\\right)\\right) = 4a(1 - (-1)) = 8a.$$\n**Concluzie:** $L = 8a$."
  },
  {
    id: "IC-I-06",
    chapterId: "integrale_curbilinii",
    page: 20,
    number: "I. 6",
    category: "Lungimea unei curbe în spațiu (Semicerc mare pe sferă)",
    statement: "Calculați lungimea curbei ($\\gamma \\subseteq \\mathbb{R}^3$):\n$$\\gamma: \\begin{cases} x^2 + y^2 + z^2 = 25 \\\\ x + 3y = 0 \\end{cases}, \\quad x \\ge 0$$",
    difficulty: "Ușor",
    hints: "Planul $x + 3y = 0$ trece prin centrul sferei $(0, 0, 0)$ de rază $R = 5$, deci intersecția cu $x \\ge 0$ este exact un semicerc de rază $5$!",
    sampleSolution: "**1. Parametrizarea curbei:**\nDin $x + 3y = 0$ avem $x = -3y$. Înlocuind în ecuația sferei $x^2 + y^2 + z^2 = 25$, obținem:\n$$(-3y)^2 + y^2 + z^2 = 25 \\iff 10y^2 + z^2 = 25.$$\nAlegem parametrizarea (ținând cont că $x \\ge 0 \\iff y \\le 0$):\n$$x(t) = \\frac{15}{\\sqrt{10}}\\cos t, \\quad y(t) = -\\frac{5}{\\sqrt{10}}\\cos t, \\quad z(t) = 5\\sin t, \\quad t \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right].$$\n\n**2. Calculul derivatelor și al elementului de arc $ds$:**\n$$x'(t) = -\\frac{15}{\\sqrt{10}}\\sin t, \\quad y'(t) = \\frac{5}{\\sqrt{10}}\\sin t, \\quad z'(t) = 5\\cos t.$$\n$$ds = \\sqrt{(x'(t))^2 + (y'(t))^2 + (z'(t))^2}\\,dt = \\sqrt{\\frac{225}{10}\\sin^2 t + \\frac{25}{10}\\sin^2 t + 25\\cos^2 t}\\,dt$$\n$$= \\sqrt{25(\\sin^2 t + \\cos^2 t)}\\,dt = 5\\,dt.$$\n\n**3. Calculul lungimii:**\n$$L = \\int_{-\\pi/2}^{\\pi/2} 5\\,dt = \\left[5t\\right]_{-\\pi/2}^{\\pi/2} = 5\\left(\\frac{\\pi}{2} - \\left(-\\frac{\\pi}{2}\\right)\\right) = 5\\pi.$$\n*(Observație geometrică: planul $x + 3y = 0$ trece prin centrul sferei $O(0,0,0)$ de rază $R = 5$, deci intersecția cu $x \\ge 0$ este un semicerc mare de lungime $L = \\pi R = 5\\pi$.)*\n**Concluzie:** $L = 5\\pi$."
  },
  {
    id: "IC-I-07",
    chapterId: "integrale_curbilinii",
    page: 20,
    number: "I. 7",
    category: "Lungimea unei elice în ℝ³",
    statement: "Calculați lungimea curbei ($\\gamma \\subseteq \\mathbb{R}^3$):\n$$\\gamma: \\begin{cases} 2x + \\sin z = 0 \\\\ 2y + \\cos z = 0 \\end{cases}, \\quad 0 \\le z \\le \\pi$$",
    difficulty: "Ușor",
    hints: "Luați $z = t \\in [0, \\pi]$ ca parametru: $x = -\\frac{1}{2}\\sin t, y = -\\frac{1}{2}\\cos t, z = t$.",
    sampleSolution: "**1. Parametrizarea curbei:**\nAlegem $z = t$ ca parametru și obținem reprezentarea parametrică a elicei cilindrice:\n$$\\gamma: \\begin{cases} x(t) = -\\frac{1}{2}\\sin t \\\\ y(t) = -\\frac{1}{2}\\cos t \\\\ z(t) = t \\end{cases}, \\quad t \\in [0, \\pi].$$\n\n**2. Calculul derivatelor și al elementului de arc $ds$:**\n$$x'(t) = -\\frac{1}{2}\\cos t, \\quad y'(t) = \\frac{1}{2}\\sin t, \\quad z'(t) = 1.$$\n$$ds = \\sqrt{(x'(t))^2 + (y'(t))^2 + (z'(t))^2}\\,dt = \\sqrt{\\frac{1}{4}\\cos^2 t + \\frac{1}{4}\\sin^2 t + 1}\\,dt = \\sqrt{\\frac{1}{4} + 1}\\,dt = \\frac{\\sqrt{5}}{2}\\,dt.$$\n\n**3. Calculul lungimii:**\n$$L = \\int_0^\\pi \\frac{\\sqrt{5}}{2}\\,dt = \\left[\\frac{\\sqrt{5}}{2}t\\right]_0^\\pi = \\frac{\\pi\\sqrt{5}}{2}.$$\n**Concluzie:** $L = \\frac{\\pi\\sqrt{5}}{2}$."
  },

  // === SECTIUNEA II: INTEGRALE CURBILINII DE PRIMA SPETA (1 - 10) ===
  {
    id: "IC-II-01",
    chapterId: "integrale_curbilinii",
    page: 20,
    number: "II. 1",
    category: "Integrale curbilinii de prima speță",
    statement: "Calculați ($a > 0$): $$\\int_\\gamma y ds, \\quad \\gamma: y^2 = ax, \\; x \\le a$$",
    difficulty: "Ușor",
    hints: "Parabola $y^2 = ax, x \\le a$ este simetrică față de axa $Ox$, iar $y$ este funcție impară față de $y$.",
    sampleSolution: "**1. Parametrizarea curbei:**\nAlegem $y = t$ ca parametru. Din $x = \\frac{y^2}{a} \\le a$ rezultă $t^2 \\le a^2 \\iff t \\in [-a, a]$.\n$$\\gamma: \\begin{cases} x(t) = \\frac{t^2}{a} \\\\ y(t) = t \\end{cases}, \\quad t \\in [-a, a].$$\n\n**2. Calculul derivatelor și al elementului de arc $ds$:**\n$$x'(t) = \\frac{2t}{a}, \\qquad y'(t) = 1 \\implies ds = \\sqrt{\\left(\\frac{2t}{a}\\right)^2 + 1^2}\\,dt = \\frac{1}{a}\\sqrt{4t^2 + a^2}\\,dt.$$\n\n**3. Calculul integralei:**\nÎnlocuind în integrală (cu primitiva $\\int t\\sqrt{4t^2+a^2}\\,dt = \\frac{1}{12}(4t^2+a^2)^{3/2}$):\n$$I = \\int_{-a}^a \\frac{t}{a}\\sqrt{4t^2 + a^2}\\,dt = \\left[\\frac{1}{12a}(4t^2 + a^2)^{3/2}\\right]_{-a}^a = \\frac{1}{12a}\\big((5a^2)^{3/2} - (5a^2)^{3/2}\\big) = 0,$$\ndeoarece integrandul este o funcție impară pe intervalul simetric $[-a, a]$.\n*(Notă: pe ramura superioară $y \\ge 0$, adică $t \\in [0, a]$, integrala este $I_+ = \\left[\\frac{1}{12a}(4t^2 + a^2)^{3/2}\\right]_0^a = \\frac{a^2}{12}(5\\sqrt{5} - 1)$.)*\n**Concluzie:** $I = 0$ pe întreaga parabolă (respectiv $I = \\frac{a^2}{12}(5\\sqrt{5} - 1)$ pe arcul $y \\ge 0$)."
  },
  {
    id: "IC-II-02",
    chapterId: "integrale_curbilinii",
    page: 20,
    number: "II. 2",
    category: "Integrale curbilinii de prima speță",
    statement: "Calculați ($a > 0$): $$\\int_\\gamma (x^4 + y^4) ds, \\quad \\gamma: x^2 + y^2 = a^2$$",
    difficulty: "Ușor",
    hints: "Parametrizați cercul $x = a\\cos t, y = a\\sin t, ds = a dt$ și folosiți $\\cos^4 t + \\sin^4 t = 1 - \\frac{1}{2}\\sin^2 2t$.",
    sampleSolution: "**1. Parametrizarea cercului și elementul de arc:**\n$$\\gamma: \\begin{cases} x(t) = a\\cos t \\\\ y(t) = a\\sin t \\end{cases}, \\quad t \\in [0, 2\\pi].$$\nDerivatele sunt $x'(t) = -a\\sin t,\\; y'(t) = a\\cos t$, de unde:\n$$ds = \\sqrt{(-a\\sin t)^2 + (a\\cos t)^2}\\,dt = a\\sqrt{\\sin^2 t + \\cos^2 t}\\,dt = a\\,dt.$$\n\n**2. Exprimarea integrandului și calculul integralei:**\nFolosind identitatea $\\cos^4 t + \\sin^4 t = (\\cos^2 t + \\sin^2 t)^2 - 2\\sin^2 t\\cos^2 t = 1 - \\frac{1}{2}\\sin^2(2t) = 1 - \\frac{1 - \\cos(4t)}{4} = \\frac{3}{4} + \\frac{1}{4}\\cos(4t)$, obținem:\n$$I = \\int_0^{2\\pi} a^4(\\cos^4 t + \\sin^4 t) \\cdot a\\,dt = a^5 \\int_0^{2\\pi} \\left(\\frac{3}{4} + \\frac{1}{4}\\cos(4t)\\right)dt$$\n$$= a^5\\left[\\frac{3}{4}t + \\frac{\\sin(4t)}{16}\\right]_0^{2\\pi} = a^5\\left(\\frac{3}{4} \\cdot 2\\pi + 0\\right) = \\frac{3\\pi a^5}{2}.$$\n**Concluzie:** $I = \\frac{3\\pi a^5}{2}$."
  },
  {
    id: "IC-II-03",
    chapterId: "integrale_curbilinii",
    page: 20,
    number: "II. 3",
    category: "Integrale curbilinii de prima speță",
    statement: "Calculați ($a > 0$): $$\\int_\\gamma (x^2 + y^2) ds, \\quad \\gamma: x^2 + y^2 = ay$$",
    difficulty: "Ușor",
    hints: "Pe cerc avem $x^2 + y^2 = ay$ și $x = \\frac{a}{2}\\cos t, y = \\frac{a}{2} + \\frac{a}{2}\\sin t, ds = \\frac{a}{2} dt$.",
    sampleSolution: "**1. Parametrizarea cercului și elementul de arc:**\nRescriem ecuația cercului sub forma canonică: $x^2 + \\left(y - \\frac{a}{2}\\right)^2 = \\left(\\frac{a}{2}\\right)^2$.\nParametrizăm cercul cu $t \\in [0, 2\\pi]$:\n$$x(t) = \\frac{a}{2}\\cos t, \\qquad y(t) = \\frac{a}{2} + \\frac{a}{2}\\sin t.$$\nDerivatele sunt $x'(t) = -\\frac{a}{2}\\sin t,\\; y'(t) = \\frac{a}{2}\\cos t$, deci:\n$$ds = \\sqrt{(x'(t))^2 + (y'(t))^2}\\,dt = \\sqrt{\\frac{a^2}{4}(\\sin^2 t + \\cos^2 t)}\\,dt = \\frac{a}{2}\\,dt.$$\n\n**2. Calculul integralei:**\nPe curba $\\gamma$, avem $x^2 + y^2 = ay = \\frac{a^2}{2}(1 + \\sin t)$. Înlocuind în integrală:\n$$I = \\int_0^{2\\pi} \\frac{a^2}{2}(1 + \\sin t) \\cdot \\frac{a}{2}\\,dt = \\frac{a^3}{4}\\left[t - \\cos t\\right]_0^{2\\pi} = \\frac{a^3}{4}\\big((2\\pi - 1) - (0 - 1)\\big) = \\frac{\\pi a^3}{2}.$$\n**Concluzie:** $I = \\frac{\\pi a^3}{2}$."
  },
  {
    id: "IC-II-04",
    chapterId: "integrale_curbilinii",
    page: 20,
    number: "II. 4",
    category: "Integrale curbilinii pe sfertul de elipsă",
    statement: "Calculați ($a > 0, b > 0$): $$\\int_\\gamma x y ds, \\quad \\gamma: \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1, \\; x \\ge 0, \\; y \\ge 0$$",
    difficulty: "Mediu",
    hints: "Parametrizarea $x = a\\cos t, y = b\\sin t, t \\in [0, \\pi/2]$ dă o integrală cu schimbarea $u = a^2\\sin^2 t + b^2\\cos^2 t$.",
    sampleSolution: "**1. Parametrizarea arcului de elipsă și elementul de arc:**\nPentru sfertul de elipsă din primul cadran ($x \\ge 0,\\; y \\ge 0$):\n$$x(t) = a\\cos t, \\quad y(t) = b\\sin t, \\quad t \\in \\left[0, \\frac{\\pi}{2}\\right].$$\nDerivatele sunt $x'(t) = -a\\sin t,\\; y'(t) = b\\cos t$, iar elementul de arc este:\n$$ds = \\sqrt{(x'(t))^2 + (y'(t))^2}\\,dt = \\sqrt{a^2\\sin^2 t + b^2\\cos^2 t}\\,dt.$$\n\n**2. Calculul integralei:**\n$$I = \\int_0^{\\pi/2} ab\\cos t\\sin t\\sqrt{a^2\\sin^2 t + b^2\\cos^2 t}\\,dt.$$\nPentru $a \\neq b$, facem schimbarea de variabilă $u = a^2\\sin^2 t + b^2\\cos^2 t$. Atunci:\n$$du = 2(a^2 - b^2)\\sin t\\cos t\\,dt \\implies \\sin t\\cos t\\,dt = \\frac{du}{2(a^2 - b^2)}.$$\nNoile limite sunt $u(0) = b^2$ și $u(\\pi/2) = a^2$. Obținem:\n$$I = \\frac{ab}{2(a^2 - b^2)} \\int_{b^2}^{a^2} u^{1/2}\\,du = \\frac{ab}{2(a^2 - b^2)}\\left[\\frac{2}{3}u^{3/2}\\right]_{b^2}^{a^2} = \\frac{ab(a^3 - b^3)}{3(a^2 - b^2)} = \\frac{ab(a^2 + ab + b^2)}{3(a + b)}.$$\n(Pentru $a = b$, formula dă prin trecere la limită $I = \\frac{a^3}{2}$.)\n**Concluzie:** $I = \\frac{ab(a^2 + ab + b^2)}{3(a + b)}$."
  },
  {
    id: "IC-II-05",
    chapterId: "integrale_curbilinii",
    page: 20,
    number: "II. 5",
    category: "Integrale pe Lemniscata lui Bernoulli",
    statement: "Calculați ($a > 0$): $$\\int_\\gamma (x + |y|) ds, \\quad \\gamma: (x^2 + y^2)^2 = a^2(x^2 - y^2), \\; x \\ge 0$$",
    difficulty: "Avansat",
    hints: "În coordonate polare $r^2 = a^2 \\cos 2\\theta, \\theta \\in [-\\pi/4, \\pi/4]$, elementul de arc este $ds = \\frac{a}{\\sqrt{\\cos 2\\theta}} d\\theta = \\frac{a^2}{r} d\\theta$!",
    sampleSolution: "**1. Parametrizarea în coordonate polare:**\nPunând $x = r\\cos\\theta,\\; y = r\\sin\\theta$, condiția $x \\ge 0$ și ecuația lemniscatei $r^4 = a^2 r^2(\\cos^2\\theta - \\sin^2\\theta) = a^2 r^2\\cos(2\\theta)$ dau:\n$$r(\\theta) = a\\sqrt{\\cos(2\\theta)}, \\quad \\theta \\in \\left[-\\frac{\\pi}{4}, \\frac{\\pi}{4}\\right].$$\n\n**2. Calculul elementului de arc $ds$:**\nDerivăm $r(\\theta)$ în raport cu $\\theta$:\n$$r'(\\theta) = -\\frac{a\\sin(2\\theta)}{\\sqrt{\\cos(2\\theta)}}.$$\nAtunci elementul de arc în coordonate polare este:\n$$ds = \\sqrt{(r(\\theta))^2 + (r'(\\theta))^2}\\,d\\theta = \\sqrt{a^2\\cos(2\\theta) + \\frac{a^2\\sin^2(2\\theta)}{\\cos(2\\theta)}}\\,d\\theta = a\\sqrt{\\frac{\\cos^2(2\\theta) + \\sin^2(2\\theta)}{\\cos(2\\theta)}}\\,d\\theta = \\frac{a}{\\sqrt{\\cos(2\\theta)}}\\,d\\theta = \\frac{a^2}{r(\\theta)}\\,d\\theta.$$\n\n**3. Calculul integralei:**\nÎnlocuind $x + |y| = r(\\theta)(\\cos\\theta + |\\sin\\theta|)$ și folosind paritatea funcției pe $[-\\frac{\\pi}{4}, \\frac{\\pi}{4}]$:\n$$I = \\int_{-\\pi/4}^{\\pi/4} r(\\theta)(\\cos\\theta + |\\sin\\theta|) \\frac{a^2}{r(\\theta)}\\,d\\theta = 2a^2 \\int_0^{\\pi/4} (\\cos\\theta + \\sin\\theta)\\,d\\theta$$\n$$= 2a^2\\left[\\sin\\theta - \\cos\\theta\\right]_0^{\\pi/4} = 2a^2\\left[\\left(\\frac{\\sqrt{2}}{2} - \\frac{\\sqrt{2}}{2}\\right) - (0 - 1)\\right] = 2a^2.$$\n**Concluzie:** $I = 2a^2$."
  },
  {
    id: "IC-II-06",
    chapterId: "integrale_curbilinii",
    page: 20,
    number: "II. 6",
    category: "Integrale curbilinii în spațiu",
    statement: "Calculați: $$\\int_\\gamma x y z ds, \\quad \\gamma: \\begin{cases} x + \\cos z = 0 \\\\ y + \\sin z = 0 \\end{cases}, \\quad 0 \\le z \\le \\frac{\\pi}{2}$$",
    difficulty: "Ușor",
    hints: "$x = -\\cos z, y = -\\sin z, ds = \\sqrt{\\sin^2 z + \\cos^2 z + 1} dz = \\sqrt{2} dz$.",
    sampleSolution: "**1. Parametrizarea curbei și elementul de arc:**\nAlegem $z = t \\in [0, \\frac{\\pi}{2}]$ ca parametru:\n$$x(t) = -\\cos t, \\quad y(t) = -\\sin t, \\quad z(t) = t, \\quad t \\in \\left[0, \\frac{\\pi}{2}\\right].$$\nDerivatele sunt $x'(t) = \\sin t,\\; y'(t) = -\\cos t,\\; z'(t) = 1$, deci:\n$$ds = \\sqrt{(x'(t))^2 + (y'(t))^2 + (z'(t))^2}\\,dt = \\sqrt{\\sin^2 t + \\cos^2 t + 1}\\,dt = \\sqrt{2}\\,dt.$$\n\n**2. Calculul integralei:**\nÎnlocuind în integrală și integrând prin părți ($u = t,\\; dv = \\sin(2t)\\,dt \\implies du = dt,\\; v = -\\frac{1}{2}\\cos(2t)$):\n$$I = \\int_0^{\\pi/2} (-\\cos t)(-\\sin t)t \\cdot \\sqrt{2}\\,dt = \\frac{\\sqrt{2}}{2} \\int_0^{\\pi/2} t\\sin(2t)\\,dt$$\n$$= \\frac{\\sqrt{2}}{2}\\left(\\left[-\\frac{t\\cos(2t)}{2}\\right]_0^{\\pi/2} + \\frac{1}{2}\\int_0^{\\pi/2} \\cos(2t)\\,dt\\right) = \\frac{\\sqrt{2}}{2}\\left(-\\frac{\\pi/2 \\cdot (-1)}{2} + \\left[\\frac{\\sin(2t)}{4}\\right]_0^{\\pi/2}\\right) = \\frac{\\pi\\sqrt{2}}{8}.$$\n**Concluzie:** $I = \\frac{\\pi\\sqrt{2}}{8}$."
  },
  {
    id: "IC-II-07",
    chapterId: "integrale_curbilinii",
    page: 20,
    number: "II. 7",
    category: "Integrale pe conturul unui triunghi în ℝ³",
    statement: "Calculați: $$\\int_\\gamma (2x + y + z) ds$$\nunde $\\gamma$ este triunghiul $ABC$, cu $A(1, 0, 0), B(0, 2, 0), C(0, 0, 4)$.",
    difficulty: "Mediu",
    hints: "Descompuneți integrala pe cele 3 segmente $[AB], [BC], [CA]$ și folosiți că valoarea medie a unei funcții afine pe un segment este media în capete!",
    sampleSolution: "Descompunem integrala pe cele trei laturi ale triunghiului $\\gamma = [AB] \\cup [BC] \\cup [CA]$, parametrizând fiecare segment cu $t \\in [0, 1]$:\n\n**1. Pe segmentul $[AB]$:** $x(t) = 1 - t,\\; y(t) = 2t,\\; z(t) = 0,\\; t \\in [0, 1]$.\nDerivatele: $x'(t) = -1,\\; y'(t) = 2,\\; z'(t) = 0 \\implies ds = \\sqrt{(-1)^2 + 2^2 + 0^2}\\,dt = \\sqrt{5}\\,dt$.\n$$I_{AB} = \\int_0^1 \\big(2(1 - t) + 2t + 0\\big)\\sqrt{5}\\,dt = 2\\sqrt{5}\\int_0^1 dt = 2\\sqrt{5}.$$\n\n**2. Pe segmentul $[BC]$:** $x(t) = 0,\\; y(t) = 2(1 - t),\\; z(t) = 4t,\\; t \\in [0, 1]$.\nDerivatele: $x'(t) = 0,\\; y'(t) = -2,\\; z'(t) = 4 \\implies ds = \\sqrt{0^2 + (-2)^2 + 4^2}\\,dt = 2\\sqrt{5}\\,dt$.\n$$I_{BC} = \\int_0^1 (2 - 2t + 4t) \\cdot 2\\sqrt{5}\\,dt = 2\\sqrt{5}\\left[2t + t^2\\right]_0^1 = 6\\sqrt{5}.$$\n\n**3. Pe segmentul $[CA]$:** $x(t) = t,\\; y(t) = 0,\\; z(t) = 4(1 - t),\\; t \\in [0, 1]$.\nDerivatele: $x'(t) = 1,\\; y'(t) = 0,\\; z'(t) = -4 \\implies ds = \\sqrt{1^2 + 0^2 + (-4)^2}\\,dt = \\sqrt{17}\\,dt$.\n$$I_{CA} = \\int_0^1 (2t + 4 - 4t)\\sqrt{17}\\,dt = \\sqrt{17}\\left[4t - t^2\\right]_0^1 = 3\\sqrt{17}.$$\n\nAdunând rezultatele:\n$$I = I_{AB} + I_{BC} + I_{CA} = 2\\sqrt{5} + 6\\sqrt{5} + 3\\sqrt{17} = 8\\sqrt{5} + 3\\sqrt{17}.$$\n**Concluzie:** $I = 8\\sqrt{5} + 3\\sqrt{17}$."
  },
  {
    id: "IC-II-08",
    chapterId: "integrale_curbilinii",
    page: 20,
    number: "II. 8",
    category: "Integrale pe un semicerc în spațiu",
    statement: "Calculați ($a > 0$): $$\\int_\\gamma (x^3 - y^3) ds, \\quad \\gamma: \\begin{cases} x^2 + y^2 + z^2 = a^2 \\\\ x + y = 0 \\end{cases}, \\quad x \\ge 0$$",
    difficulty: "Mediu",
    hints: "Pe $\\gamma$ avem $y = -x$, deci $x^3 - y^3 = 2x^3$ și $2x^2 + z^2 = a^2$. Parametrizați: $x = \\frac{a}{\\sqrt{2}}\\cos t, y = -\\frac{a}{\\sqrt{2}}\\cos t, z = a\\sin t, t \\in [-\\pi/2, \\pi/2]$, cu $ds = a dt$.",
    sampleSolution: "**1. Parametrizarea curbei și elementul de arc:**\nDin $x + y = 0$ avem $y = -x$. Înlocuind în ecuația sferei obținem $2x^2 + z^2 = a^2$.\nȚinând cont de condiția $x \\ge 0$, parametrizăm semicercul prin:\n$$x(t) = \\frac{a}{\\sqrt{2}}\\cos t, \\quad y(t) = -\\frac{a}{\\sqrt{2}}\\cos t, \\quad z(t) = a\\sin t, \\quad t \\in \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right].$$\nDerivatele sunt:\n$$x'(t) = -\\frac{a}{\\sqrt{2}}\\sin t, \\quad y'(t) = \\frac{a}{\\sqrt{2}}\\sin t, \\quad z'(t) = a\\cos t,$$\nde unde elementul de arc este:\n$$ds = \\sqrt{\\frac{a^2}{2}\\sin^2 t + \\frac{a^2}{2}\\sin^2 t + a^2\\cos^2 t}\\,dt = a\\sqrt{\\sin^2 t + \\cos^2 t}\\,dt = a\\,dt.$$\n\n**2. Calculul integralei:**\nPe $\\gamma$, avem $x^3 - y^3 = 2x^3 = 2\\left(\\frac{a}{\\sqrt{2}}\\cos t\\right)^3 = \\frac{a^3}{\\sqrt{2}}\\cos^3 t$. Atunci:\n$$I = \\int_{-\\pi/2}^{\\pi/2} \\frac{a^3}{\\sqrt{2}}\\cos^3 t \\cdot a\\,dt = \\frac{a^4}{\\sqrt{2}}\\int_{-\\pi/2}^{\\pi/2} (1 - \\sin^2 t)\\cos t\\,dt$$\n$$= \\frac{a^4}{\\sqrt{2}}\\left[\\sin t - \\frac{\\sin^3 t}{3}\\right]_{-\\pi/2}^{\\pi/2} = \\frac{a^4}{\\sqrt{2}}\\left(\\frac{2}{3} - \\left(-\\frac{2}{3}\\right)\\right) = \\frac{2\\sqrt{2}}{3}a^4.$$\n**Concluzie:** $I = \\frac{2\\sqrt{2}}{3}a^4$."
  },
  {
    id: "IC-II-09",
    chapterId: "integrale_curbilinii",
    page: 20,
    number: "II. 9",
    category: "Simetrie pe curba de intersecție",
    statement: "Calculați ($a > 0$): $$\\int_\\gamma (x^2 - y^2) ds, \\quad \\gamma: \\begin{cases} x^2 + y^2 = a^2 \\\\ x + y + z = 0 \\end{cases} \\quad (\\gamma \\subseteq \\mathbb{R}^3)$$",
    difficulty: "Ușor",
    hints: "Curba $\\gamma$ este invariantă la permutarea $(x, y, z) \\mapsto (y, x, z)$, în timp ce integrandul $x^2 - y^2$ își schimbă semnul!",
    sampleSolution: "**1. Parametrizarea curbei și elementul de arc:**\nDin $x^2 + y^2 = a^2$ și $z = -(x + y)$, parametrizăm elipsa de intersecție cu $t \\in [0, 2\\pi]$:\n$$x(t) = a\\cos t, \\quad y(t) = a\\sin t, \\quad z(t) = -a(\\cos t + \\sin t).$$\nDerivatele sunt $x'(t) = -a\\sin t,\\; y'(t) = a\\cos t,\\; z'(t) = a(\\sin t - \\cos t)$, iar elementul de arc este:\n$$ds = \\sqrt{a^2\\sin^2 t + a^2\\cos^2 t + a^2(\\sin t - \\cos t)^2}\\,dt = a\\sqrt{2 - \\sin(2t)}\\,dt.$$\n\n**2. Calculul integralei:**\nÎnlocuind $x^2 - y^2 = a^2(\\cos^2 t - \\sin^2 t) = a^2\\cos(2t)$:\n$$I = \\int_0^{2\\pi} a^2\\cos(2t) \\cdot a\\sqrt{2 - \\sin(2t)}\\,dt = a^3\\left[-\\frac{1}{3}\\big(2 - \\sin(2t)\\big)^{3/2}\\right]_0^{2\\pi} = -\\frac{a^3}{3}(2\\sqrt{2} - 2\\sqrt{2}) = 0.$$\n*(Alternativ, prin simetria $(x, y, z) \\leftrightarrow (y, x, z)$, curba $\\gamma$ și elementul $ds$ rămân invariante, iar integrandul $x^2 - y^2$ își schimbă semnul, deci $I = 0$.)*\n**Concluzie:** $I = 0$."
  },
  {
    id: "IC-II-10",
    chapterId: "integrale_curbilinii",
    page: 20,
    number: "II. 10",
    category: "Integrale pe Curba lui Viviani",
    statement: "Calculați ($a > 0$): $$\\int_\\gamma |y| ds, \\quad \\gamma: \\begin{cases} x^2 + y^2 + z^2 = a^2 \\\\ x^2 + y^2 = ax \\end{cases}, \\quad z \\ge 0$$",
    difficulty: "Avansat",
    hints: "Parametrizarea curbei lui Viviani este $x = a\\cos^2 t, y = a\\cos t \\sin t, z = a\\sin t$, $t \\in [-\\pi/2, \\pi/2]$ (sau $2 \\int_0^{\\pi/2}$), unde $ds = a\\sqrt{1 + \\cos^2 t} dt$.",
    sampleSolution: "**1. Parametrizarea curbei lui Viviani și elementul de arc:**\nDin $x^2 + y^2 = ax$ și $z = \\sqrt{a^2 - (x^2 + y^2)} \\ge 0$, parametrizăm ramura $y \\ge 0$ a curbei lui Viviani cu $t \\in [0, \\frac{\\pi}{2}]$:\n$$x(t) = a\\cos^2 t, \\quad y(t) = a\\cos t\\sin t, \\quad z(t) = a\\sin t.$$\nDerivatele sunt:\n$$x'(t) = -2a\\cos t\\sin t, \\quad y'(t) = a(\\cos^2 t - \\sin^2 t), \\quad z'(t) = a\\cos t.$$\nRidicând la pătrat și adunând:\n$$(x'(t))^2 + (y'(t))^2 + (z'(t))^2 = a^2\\big[4\\cos^2 t\\sin^2 t + (\\cos^2 t - \\sin^2 t)^2 + \\cos^2 t\\big]$$\n$$= a^2\\big[(\\cos^2 t + \\sin^2 t)^2 + \\cos^2 t\\big] = a^2(1 + \\cos^2 t) \\implies ds = a\\sqrt{1 + \\cos^2 t}\\,dt.$$\n\n**2. Calculul integralei:**\nPrin simetria curbei față de planul $y = 0$, integrala pe toată curba ($z \\ge 0$) este de două ori integrala pe $t \\in [0, \\frac{\\pi}{2}]$:\n$$I = 2\\int_0^{\\pi/2} a\\cos t\\sin t \\cdot a\\sqrt{1 + \\cos^2 t}\\,dt.$$\nCu substituția $u = 1 + \\cos^2 t$ ($du = -2\\cos t\\sin t\\,dt,\\; u(0) = 2,\\; u(\\pi/2) = 1$):\n$$I = a^2 \\int_1^2 u^{1/2}\\,du = a^2\\left[\\frac{2}{3}u^{3/2}\\right]_1^2 = \\frac{2a^2}{3}(2\\sqrt{2} - 1).$$\n**Concluzie:** $I = \\frac{2a^2}{3}(2\\sqrt{2} - 1)$."
  },

  // === SECTIUNEA III: INTEGRALE DE SPETA A DOUA (1 - 11) ===
  {
    id: "IC-III-01",
    chapterId: "integrale_curbilinii",
    page: 20,
    number: "III. 1",
    category: "Integrale curbilinii de speța a doua",
    statement: "Calculați următoarea integrală curbilinie (sensul pe $\\gamma$ la alegere):\n$$\\int_\\gamma (x^3 - y^3) dx + (x^3 + y^3) dy$$\n- a) $\\gamma: x^2 + y^2 = 2$;\n- b) $\\gamma: x^2 + y^2 = 2, \\; y \\ge 0$.",
    difficulty: "Mediu",
    hints: "Părțile $x^3 dx$ și $y^3 dy$ provin din diferențiale exacte! Rămâne $\\int_\\gamma -y^3 dx + x^3 dy$.",
    sampleSolution: "**1. Parametrizarea și diferențialele:**\nParametrizăm cercul în sens trigonometric: $x(t) = \\sqrt{2}\\cos t,\\; y(t) = \\sqrt{2}\\sin t$, cu diferențialele:\n$$dx = -\\sqrt{2}\\sin t\\,dt, \\qquad dy = \\sqrt{2}\\cos t\\,dt.$$\nDescompunem forma diferențială:\n$$(x^3 - y^3)\\,dx + (x^3 + y^3)\\,dy = (x^3\\,dx + y^3\\,dy) + (x^3\\,dy - y^3\\,dx)$$\n$$= d\\left(\\frac{x^4 + y^4}{4}\\right) + 4(\\cos^4 t + \\sin^4 t)\\,dt = d\\left(\\frac{x^4 + y^4}{4}\\right) + \\big(3 + \\cos(4t)\\big)\\,dt.$$\n\n**2. Calculul integralelor:**\n- **a) Pe cercul complet** ($t \\in [0, 2\\pi]$): integrala diferențialei exacte pe o curbă închisă este $0$, deci:\n$$I_a = 0 + \\int_0^{2\\pi} \\big(3 + \\cos(4t)\\big)\\,dt = \\left[3t + \\frac{\\sin(4t)}{4}\\right]_0^{2\\pi} = 6\\pi.$$\n- **b) Pe semicercul superior** $y \\ge 0$ ($t \\in [0, \\pi]$, de la $A(\\sqrt{2}, 0)$ la $B(-\\sqrt{2}, 0)$):\n$$I_b = \\left[\\frac{x^4 + y^4}{4}\\right]_{(\\sqrt{2}, 0)}^{(-\\sqrt{2}, 0)} + \\int_0^\\pi \\big(3 + \\cos(4t)\\big)\\,dt = (1 - 1) + \\left[3t + \\frac{\\sin(4t)}{4}\\right]_0^\\pi = 3\\pi.$$\n*(În sensul opus de parcurgere, rezultatele își schimbă semnul.)*\n**Concluzie:** a) $I = \\pm 6\\pi$; b) $I = \\pm 3\\pi$."
  },
  {
    id: "IC-III-02",
    chapterId: "integrale_curbilinii",
    page: 20,
    number: "III. 2",
    category: "Integrale de speța a doua pe elipsă",
    statement: "Calculați ($a > 0, b > 0$):\n$$\\int_\\gamma (x^2 - y) dx + (x - y^2) dy$$\n- a) $\\gamma: \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$;\n- b) $\\gamma: \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1, \\; x \\ge 0$.",
    difficulty: "Ușor",
    hints: "Despărțiți în $d\\left(\\frac{x^3-y^3}{3}\\right) + (x dy - y dx)$.",
    sampleSolution: "**1. Parametrizarea elipsei și diferențialele:**\nAlegem parametrizarea în sens pozitiv: $x(t) = a\\cos t,\\; y(t) = b\\sin t$, cu diferențialele:\n$$dx = -a\\sin t\\,dt, \\qquad dy = b\\cos t\\,dt.$$\nSeparăm forma diferențială în partea exactă și partea de arie:\n$$(x^2 - y)\\,dx + (x - y^2)\\,dy = (x^2\\,dx - y^2\\,dy) + (x\\,dy - y\\,dx)$$\n$$= d\\left(\\frac{x^3 - y^3}{3}\\right) + \\big(ab\\cos^2 t + ab\\sin^2 t\\big)\\,dt = d\\left(\\frac{x^3 - y^3}{3}\\right) + ab\\,dt.$$\n\n**2. Calculul integralelor:**\n- **a) Pe întreaga elipsă** ($t \\in [0, 2\\pi]$): integrala diferențialei exacte pe curba închisă este $0$, deci:\n$$I_a = 0 + \\int_0^{2\\pi} ab\\,dt = \\left[abt\\right]_0^{2\\pi} = 2\\pi ab.$$\n- **b) Pe semielipsa dreaptă** $x \\ge 0$ ($t \\in [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$, de la $A(0, -b)$ la $B(0, b)$):\n$$I_b = \\left[\\frac{x^3 - y^3}{3}\\right]_{(0, -b)}^{(0, b)} + \\int_{-\\pi/2}^{\\pi/2} ab\\,dt = \\left(-\\frac{b^3}{3} - \\frac{b^3}{3}\\right) + ab\\left[t\\right]_{-\\pi/2}^{\\pi/2} = \\pi ab - \\frac{2b^3}{3}.$$\n**Concluzie:** a) $I = \\pm 2\\pi ab$; b) $I = \\pm\\left(\\pi ab - \\frac{2b^3}{3}\\right)$."
  },
  {
    id: "IC-III-03",
    chapterId: "integrale_curbilinii",
    page: 20,
    number: "III. 3",
    category: "Integrale de speța a doua pe un triunghi",
    statement: "Calculați:\n$$\\int_\\gamma \\frac{x + y}{x^2 + 1} dx + \\frac{x + y}{y^2 + 1} dy$$\nunde $\\gamma$ este triunghiul $OAB$, cu $O(0, 0), A(1, 0), B(0, 1)$.",
    difficulty: "Ușor",
    hints: "Cu formula lui Green pe triunghiul $OAB$: $\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} = \\frac{1}{y^2+1} - \\frac{1}{x^2+1}$, a cărei integrală dublă pe triunghiul simetric în $x$ și $y$ este $0$!",
    sampleSolution: "Parcurgem triunghiul în sens trigonometric $O(0,0) \\to A(1,0) \\to B(0,1) \\to O(0,0)$ și calculăm pe fiecare latură:\n\n**1. Pe segmentul $[OA]$:** $x(t) = t,\\; y(t) = 0,\\; t \\in [0, 1]$, cu $dx = dt,\\; dy = 0$:\n$$I_{OA} = \\int_0^1 \\frac{t}{t^2 + 1}\\,dt = \\left[\\frac{1}{2}\\ln(t^2 + 1)\\right]_0^1 = \\frac{1}{2}\\ln 2.$$\n\n**2. Pe segmentul $[AB]$:** $x(t) = 1 - t,\\; y(t) = t,\\; t \\in [0, 1]$, cu $dx = -dt,\\; dy = dt$ și $x + y = 1$:\n$$I_{AB} = \\int_0^1 \\left(-\\frac{1}{(1 - t)^2 + 1} + \\frac{1}{t^2 + 1}\\right)dt = \\left[\\operatorname{arctg}(1 - t) + \\operatorname{arctg} t\\right]_0^1 = \\left(0 + \\frac{\\pi}{4}\\right) - \\left(\\frac{\\pi}{4} + 0\\right) = 0.$$\n\n**3. Pe segmentul $[BO]$:** $x(t) = 0,\\; y(t) = 1 - t,\\; t \\in [0, 1]$ (sau $y$ de la $1$ la $0$), cu $dx = 0,\\; dy = dt$:\n$$I_{BO} = \\int_1^0 \\frac{y}{y^2 + 1}\\,dy = \\left[\\frac{1}{2}\\ln(y^2 + 1)\\right]_1^0 = -\\frac{1}{2}\\ln 2.$$\n\nAdunând cele trei integrale (sau aplicând formula lui Green $\\iint_{OAB} \\left(\\frac{1}{y^2+1} - \\frac{1}{x^2+1}\\right)dx\\,dy = 0$ prin antisimetrie față de $y = x$):\n$$I = I_{OA} + I_{AB} + I_{BO} = \\frac{1}{2}\\ln 2 + 0 - \\frac{1}{2}\\ln 2 = 0.$$\n**Concluzie:** $I = 0$."
  },
  {
    id: "IC-III-04",
    chapterId: "integrale_curbilinii",
    page: 20,
    number: "III. 4",
    category: "Integrale pe contur compus",
    statement: "Calculați ($a > 0$):\n$$\\int_\\gamma (x^2 + y^2)^2 dx + (y^4 + 2a^2 xy) dy,$$\n$$\\gamma = \\{(x, y) \\in \\mathbb{R}^2 \\mid x^2 + y^2 = a^2, \\; x \\ge 0, \\; y \\ge 0\\} \\cup \\{(x, y) \\in \\mathbb{R}^2 \\mid x^2 + y^2 = ay, \\; x \\le 0\\}.$$",
    difficulty: "Mediu",
    hints: "Cele două arce unesc punctele $(a, 0) \\to (0, a) \\to (0, 0)$. Închideți conturul cu segmentul $[0, a]$ de pe axa $Ox$ și aplicați Green sau calculați pe cele două arce.",
    sampleSolution: "Curba $\\gamma = \\gamma_1 \\cup \\gamma_2$ unește punctul $A(a, 0)$ cu $B(0, a)$ pe sfertul de cerc $\\gamma_1: x^2 + y^2 = a^2,\\; x, y \\ge 0$, și apoi $B(0, a)$ cu $O(0, 0)$ pe semicercul $\\gamma_2: x^2 + y^2 = ay,\\; x \\le 0$.\n\n**1. Calculul pe arcul $\\gamma_1$ (de la $A(a, 0)$ la $B(0, a)$):**\nParametrizăm: $x(t) = a\\cos t,\\; y(t) = a\\sin t,\\; t \\in [0, \\frac{\\pi}{2}]$, cu $dx = -a\\sin t\\,dt,\\; dy = a\\cos t\\,dt$.\nPe $\\gamma_1$ avem $(x^2 + y^2)^2 = a^4$, deci:\n$$I_{\\gamma_1} = \\int_a^0 a^4\\,dx + \\int_0^a y^4\\,dy + 2a^2 \\int_0^{\\pi/2} (a\\cos t)(a\\sin t)(a\\cos t)\\,dt$$\n$$= \\left[a^4 x\\right]_a^0 + \\left[\\frac{y^5}{5}\\right]_0^a + 2a^5\\left[-\\frac{\\cos^3 t}{3}\\right]_0^{\\pi/2} = -a^5 + \\frac{a^5}{5} + \\frac{2a^5}{3} = -\\frac{2}{15}a^5.$$\n\n**2. Calculul pe arcul $\\gamma_2$ (de la $B(0, a)$ la $O(0, 0)$):**\nÎn coordonate polare $r = a\\sin\\theta$ cu $\\theta \\in [\\frac{\\pi}{2}, \\pi]$, avem:\n$$x(\\theta) = \\frac{a}{2}\\sin(2\\theta), \\quad y(\\theta) = a\\sin^2\\theta, \\quad x^2 + y^2 = a^2\\sin^2\\theta,$$\n$$dx = a\\cos(2\\theta)\\,d\\theta = a(\\cos^2\\theta - \\sin^2\\theta)\\,d\\theta, \\quad dy = a\\sin(2\\theta)\\,d\\theta = 2a\\sin\\theta\\cos\\theta\\,d\\theta.$$\nÎnsumăm termenii $(x^2 + y^2)^2\\,dx + 2a^2 xy\\,dy$ pe $\\gamma_2$:\n$$(x^2 + y^2)^2\\,dx + 2a^2 xy\\,dy = a^5\\sin^4\\theta(\\cos^2\\theta - \\sin^2\\theta)\\,d\\theta + 4a^5\\sin^4\\theta\\cos^2\\theta\\,d\\theta = a^5(5\\sin^4\\theta\\cos^2\\theta - \\sin^6\\theta)\\,d\\theta.$$\nFolosind $\\int_{\\pi/2}^\\pi \\sin^6\\theta\\,d\\theta = \\frac{5\\pi}{32}$ și $\\int_{\\pi/2}^\\pi \\sin^4\\theta\\cos^2\\theta\\,d\\theta = \\frac{\\pi}{32}$, această parte este $a^5\\left(\\frac{5\\pi}{32} - \\frac{5\\pi}{32}\\right) = 0$. Rămâne doar termenul exact $\\int_a^0 y^4\\,dy = -\\frac{a^5}{5}$, deci $I_{\\gamma_2} = -\\frac{a^5}{5}$.\n\n**3. Total pe $\\gamma$:**\n$$I = I_{\\gamma_1} + I_{\\gamma_2} = -\\frac{2}{15}a^5 - \\frac{1}{5}a^5 = -\\frac{a^5}{3}.$$\n**Concluzie:** $I = \\pm\\frac{a^5}{3}$."
  },
  {
    id: "IC-III-05",
    chapterId: "integrale_curbilinii",
    page: 21,
    number: "III. 5",
    category: "Integrale pe contur compus",
    statement: "Calculați ($a > 0$):\n$$\\int_\\gamma (2x - y) dx + (x - 2y) dy, \\quad A(0, a), B(0, 0),$$\n$$\\gamma = \\{(x, y) \\in \\mathbb{R}^2 \\mid x^2 + y^2 = a^2, \\; x \\ge 0, \\; y \\ge 0\\} \\cup [AB] \\cup \\{(x, y) \\in \\mathbb{R}^2 \\mid x^2 + y^2 = 2ax, \\; y \\le 0\\}.$$",
    difficulty: "Mediu",
    hints: "Forma este $d(x^2 - y^2) + (x dy - y dx)$, deci depinde doar de extremități și de ariile sectoarelor măturate!",
    sampleSolution: "Conturul $\\gamma$ parcurs continuu unește punctele $C(a, 0) \\to A(0, a)$ pe sfertul de cerc $\\gamma_1: x^2 + y^2 = a^2,\\; x, y \\ge 0$, apoi $A(0, a) \\to B(0, 0)$ pe segmentul $[AB]$, și $B(0, 0) \\to D(2a, 0)$ pe semicercul inferior $\\gamma_2: (x - a)^2 + y^2 = a^2,\\; y \\le 0$.\n\n**1. Descompunerea formei diferențiale:**\n$$(2x - y)\\,dx + (x - 2y)\\,dy = (2x\\,dx - 2y\\,dy) + (x\\,dy - y\\,dx) = d(x^2 - y^2) + (x\\,dy - y\\,dx).$$\n\n**2. Calculul părții exacte între capetele $C(a, 0)$ și $D(2a, 0)$:**\n$$I_1 = \\int_{C(a, 0)}^{D(2a, 0)} d(x^2 - y^2) = \\left[x^2 - y^2\\right]_{(a, 0)}^{(2a, 0)} = 4a^2 - a^2 = 3a^2.$$\n\n**3. Calculul părții $\\int_\\gamma (x\\,dy - y\\,dx)$ pe cele trei porțiuni:**\n- Pe $\\gamma_1$ ($x = a\\cos t,\\; y = a\\sin t,\\; t \\in [0, \\frac{\\pi}{2}]$): $x\\,dy - y\\,dx = a^2\\,dt \\implies \\int_0^{\\pi/2} a^2\\,dt = \\frac{\\pi a^2}{2}$.\n- Pe $[AB]$ ($x = 0,\\; dx = 0$): $x\\,dy - y\\,dx = 0 \\implies \\int_{[AB]} (x\\,dy - y\\,dx) = 0$.\n- Pe $\\gamma_2$ ($x = a + a\\cos t,\\; y = a\\sin t,\\; t \\in [\\pi, 2\\pi]$): $dx = -a\\sin t\\,dt,\\; dy = a\\cos t\\,dt$, deci $x\\,dy - y\\,dx = a^2(1 + \\cos t)\\,dt$, iar:\n$$\\int_\\pi^{2\\pi} a^2(1 + \\cos t)\\,dt = a^2\\left[t + \\sin t\\right]_\\pi^{2\\pi} = \\pi a^2.$$\n\nÎnsumând contribuțiile:\n$$I = 3a^2 + \\frac{\\pi a^2}{2} + 0 + \\pi a^2 = \\frac{3a^2(\\pi + 2)}{2}.$$\n**Concluzie:** $I = \\pm\\frac{3a^2(\\pi + 2)}{2}$."
  },
  {
    id: "IC-III-06",
    chapterId: "integrale_curbilinii",
    page: 21,
    number: "III. 6",
    category: "Integrale de speța a doua în spațiu",
    statement: "Calculați:\n$$\\int_\\gamma (2x^2 + 3yz) dx + 4xy dy + (y^3 + 2z) dz, \\quad \\gamma: \\begin{cases} x + y^2 - 1 = 0 \\\\ y^3 - z + 1 = 0 \\end{cases}, \\quad 1 \\le z \\le 2.$$",
    difficulty: "Mediu",
    hints: "Luați $y = t \\in [0, 1]$ ca parametru: $x = 1 - t^2, y = t, z = 1 + t^3$.",
    sampleSolution: "**1. Parametrizarea curbei și diferențialele:**\nDin $z = y^3 + 1$ și $1 \\le z \\le 2$, obținem $0 \\le y^3 \\le 1 \\iff y \\in [0, 1]$. Alegem $y = t \\in [0, 1]$ ca parametru:\n$$x(t) = 1 - t^2, \\quad y(t) = t, \\quad z(t) = 1 + t^3, \\quad t \\in [0, 1].$$\nCalculăm diferențialele:\n$$dx = -2t\\,dt, \\quad dy = dt, \\quad dz = 3t^2\\,dt.$$\n\n**2. Înlocuirea în forma diferențială:**\n- $(2x^2 + 3yz)\\,dx = \\big[2(1 - t^2)^2 + 3t(1 + t^3)\\big](-2t)\\,dt = (5t^4 - 4t^2 + 3t + 2)(-2t)\\,dt = (-10t^5 + 8t^3 - 6t^2 - 4t)\\,dt$;\n- $4xy\\,dy = 4(1 - t^2)t\\,dt = (-4t^3 + 4t)\\,dt$;\n- $(y^3 + 2z)\\,dz = (3t^3 + 2)(3t^2)\\,dt = (9t^5 + 6t^2)\\,dt$.\n\nAdunând cei trei termeni sub integrală, termenii în $t^2$ și $t$ se reduc:\n$$I = \\int_0^1 (-t^5 + 4t^3)\\,dt = \\left[-\\frac{t^6}{6} + t^4\\right]_0^1 = -\\frac{1}{6} + 1 = \\frac{5}{6}.$$\n**Concluzie:** $I = \\pm\\frac{5}{6}$."
  },
  {
    id: "IC-III-07",
    chapterId: "integrale_curbilinii",
    page: 21,
    number: "III. 7",
    category: "Integrale pe triunghi în spațiu",
    statement: "Calculați ($a > 0$):\n$$\\int_\\gamma y^2 dx + z^2 dy + x^2 dz$$\nunde $\\gamma$ este triunghiul $ABC$, cu $A(a, 0, 0), B(0, a, 0), C(0, 0, a)$.",
    difficulty: "Ușor",
    hints: "În sensul $A \\to B \\to C \\to A$, prin permutare ciclică cele 3 laturi dau aceeași valoare: pe $AB$, $z=0, y=a-x \\implies \\int_a^0 (a-x)^2 dx = -\\frac{a^3}{3}$.",
    sampleSolution: "Parcurgem conturul triunghiului în sensul $A(a,0,0) \\to B(0,a,0) \\to C(0,0,a) \\to A(a,0,0)$ și parametrizăm fiecare latură cu $t \\in [0, 1]$:\n\n**1. Pe segmentul $[AB]$:** $x(t) = a(1 - t),\\; y(t) = at,\\; z(t) = 0,\\; t \\in [0, 1]$, cu $dx = -a\\,dt,\\; dy = a\\,dt,\\; dz = 0$:\n$$I_{AB} = \\int_0^1 (at)^2(-a\\,dt) + 0 + 0 = -a^3 \\int_0^1 t^2\\,dt = -a^3\\left[\\frac{t^3}{3}\\right]_0^1 = -\\frac{a^3}{3}.$$\n\n**2. Pe segmentul $[BC]$:** $x(t) = 0,\\; y(t) = a(1 - t),\\; z(t) = at,\\; t \\in [0, 1]$, cu $dx = 0,\\; dy = -a\\,dt,\\; dz = a\\,dt$:\n$$I_{BC} = \\int_0^1 0 + (at)^2(-a\\,dt) + 0 = -a^3 \\int_0^1 t^2\\,dt = -\\frac{a^3}{3}.$$\n\n**3. Pe segmentul $[CA]$:** $x(t) = at,\\; y(t) = 0,\\; z(t) = a(1 - t),\\; t \\in [0, 1]$, cu $dx = a\\,dt,\\; dy = 0,\\; dz = -a\\,dt$:\n$$I_{CA} = \\int_0^1 0 + 0 + (at)^2(-a\\,dt) = -a^3 \\int_0^1 t^2\\,dt = -\\frac{a^3}{3}.$$\n\nÎnsumând pe cele trei laturi:\n$$I = I_{AB} + I_{BC} + I_{CA} = -\\frac{a^3}{3} - \\frac{a^3}{3} - \\frac{a^3}{3} = -a^3.$$\n**Concluzie:** $I = -a^3$ (pentru orientarea $A \\to B \\to C \\to A$, sau $+a^3$ în sens invers)."
  },
  {
    id: "IC-III-08",
    chapterId: "integrale_curbilinii",
    page: 21,
    number: "III. 8",
    category: "Integrale pe elipsă în spațiu",
    statement: "Calculați ($a > 0, b > 0$):\n$$\\int_\\gamma (y + 2z) dx + (x + y) dy + (y^2 + 3z^2) dz, \\quad \\gamma: \\begin{cases} x^2 + y^2 = ax \\\\ y + z = b \\end{cases}.$$",
    difficulty: "Mediu",
    hints: "Curba este închisă! Părțile exacte $d(xy), d(y^2/2), d(z^3)$ dau $0$. Rămâne $\\int_\\gamma 2z dx + y^2 dz = \\int_\\gamma -2y dx - y^2 dy = -2 \\int_\\gamma y dx = 2 \\operatorname{Aria}(\\text{cercului})$!",
    sampleSolution: "**1. Parametrizarea curbei și diferențialele:**\nDin $x^2 + y^2 = ax \\iff \\left(x - \\frac{a}{2}\\right)^2 + y^2 = \\left(\\frac{a}{2}\\right)^2$ și $z = b - y$, parametrizăm curba închisă $\\gamma$ cu $t \\in [0, 2\\pi]$:\n$$x(t) = \\frac{a}{2} + \\frac{a}{2}\\cos t, \\quad y(t) = \\frac{a}{2}\\sin t, \\quad z(t) = b - \\frac{a}{2}\\sin t.$$\nDiferențialele sunt:\n$$dx = -\\frac{a}{2}\\sin t\\,dt, \\quad dy = \\frac{a}{2}\\cos t\\,dt, \\quad dz = -dy = -\\frac{a}{2}\\cos t\\,dt.$$\n\n**2. Reducerea diferențialelor exacte și calculul integralei:**\nFolosind $z = b - y$ și $dz = -dy$ pe $\\gamma$, rescriem forma diferențială:\n$$\\omega = (y\\,dx + x\\,dy) + y\\,dy + 3z^2\\,dz + 2(b - y)\\,dx - y^2\\,dy = d\\left(xy + \\frac{y^2}{2} + z^3 + 2bx - \\frac{y^3}{3}\\right) - 2y\\,dx.$$\nDeoarece integrala unei diferențiale totale exacte pe curba închisă $\\gamma$ este $0$, rămâne:\n$$I = \\oint_\\gamma -2y\\,dx = \\int_0^{2\\pi} -2\\left(\\frac{a}{2}\\sin t\\right)\\left(-\\frac{a}{2}\\sin t\\right)dt = \\frac{a^2}{2}\\int_0^{2\\pi} \\sin^2 t\\,dt$$\n$$= \\frac{a^2}{4}\\int_0^{2\\pi} \\big(1 - \\cos(2t)\\big)\\,dt = \\frac{a^2}{4}\\left[t - \\frac{\\sin(2t)}{2}\\right]_0^{2\\pi} = \\frac{\\pi a^2}{2}.$$\n**Concluzie:** $I = \\pm\\frac{\\pi a^2}{2}$."
  },
  {
    id: "IC-III-09",
    chapterId: "integrale_curbilinii",
    page: 21,
    number: "III. 9",
    category: "Integrale pe curba lui Viviani",
    statement: "Calculați ($a > 0$):\n$$\\int_\\gamma (y - z) dx + (z - x) dy + (x - y) dz, \\quad \\gamma: \\begin{cases} x^2 + y^2 + z^2 = a^2 \\\\ x^2 + y^2 = ax \\end{cases}, \\quad z \\ge 0.$$",
    difficulty: "Avansat",
    hints: "Parametrizați curba lui Viviani: $x = \\frac{a}{2}(1 + \\cos 2t), y = \\frac{a}{2}\\sin 2t, z = a\\sin t, t \\in [0, \\pi]$.",
    sampleSolution: "**1. Parametrizarea curbei lui Viviani ($z \\ge 0$) și diferențialele:**\nPe $t \\in [0, \\pi]$, avem $\\sin t \\ge 0$, iar $2t \\in [0, 2\\pi]$ parcurge întregul cerc $x^2 + y^2 = ax$. Astfel:\n$$x(t) = a\\cos^2 t = \\frac{a}{2}\\big(1 + \\cos(2t)\\big), \\quad y(t) = a\\cos t\\sin t = \\frac{a}{2}\\sin(2t), \\quad z(t) = a\\sin t, \\quad t \\in [0, \\pi].$$\nDiferențialele sunt:\n$$dx = -a\\sin(2t)\\,dt, \\quad dy = a\\cos(2t)\\,dt, \\quad dz = a\\cos t\\,dt.$$\n\n**2. Calculul integralei pe componente:**\nDescompunem integrala pe curba închisă $\\gamma$ în trei părți (folosind că $\\oint_\\gamma d(xz) = 0 \\implies \\oint_\\gamma -z\\,dx = \\oint_\\gamma x\\,dz$ și $\\oint_\\gamma d(yz) = 0 \\implies \\oint_\\gamma z\\,dy = -\\oint_\\gamma y\\,dz$):\n- **Partea 1:**\n$$I_1 = \\oint_\\gamma (y\\,dx - x\\,dy) = \\int_0^\\pi \\left[-\\frac{a^2}{2}\\sin^2(2t) - \\frac{a^2}{2}\\big(1 + \\cos(2t)\\big)\\cos(2t)\\right]dt = -\\frac{a^2}{2}\\int_0^\\pi \\big(1 + \\cos(2t)\\big)\\,dt = -\\frac{\\pi a^2}{2}.$$\n- **Partea 2:**\n$$I_2 = \\oint_\\gamma (x\\,dz - z\\,dx) = 2\\oint_\\gamma x\\,dz = 2a^2\\int_0^\\pi \\cos^3 t\\,dt = 2a^2\\left[\\sin t - \\frac{\\sin^3 t}{3}\\right]_0^\\pi = 0.$$\n- **Partea 3:**\n$$I_3 = \\oint_\\gamma (z\\,dy - y\\,dz) = -2\\oint_\\gamma y\\,dz = -2a^2\\int_0^\\pi \\cos^2 t\\sin t\\,dt = -2a^2\\left[-\\frac{\\cos^3 t}{3}\\right]_0^\\pi = -\\frac{4a^2}{3}.$$\n\nAdunând rezultatele:\n$$I = I_1 + I_2 + I_3 = -a^2\\left(\\frac{\\pi}{2} + \\frac{4}{3}\\right).$$\n**Concluzie:** $I = \\pm a^2\\left(\\frac{\\pi}{2} + \\frac{4}{3}\\right)$."
  },
  {
    id: "IC-III-10",
    chapterId: "integrale_curbilinii",
    page: 21,
    number: "III. 10",
    category: "Integrale de speța a doua în spațiu",
    statement: "Calculați ($a > b > 0$):\n$$\\int_\\gamma (y^2 + z^2) dx + (z^2 + x^2) dy + (x^2 + y^2) dz, \\quad \\gamma: \\begin{cases} x^2 + y^2 + z^2 = ax \\\\ x^2 + y^2 = bx \\end{cases}, \\quad z \\ge 0.$$",
    difficulty: "Avansat",
    hints: "Observați că pe $\\gamma$ avem $z^2 = (a-b)x$ și $x^2 + y^2 = bx$!",
    sampleSolution: "**1. Simplificarea formei diferențiale pe curba închisă $\\gamma$:**\nPe curba $\\gamma$, avem $x^2 + y^2 = bx$ și $z^2 = ax - (x^2 + y^2) = (a - b)x$. Înlocuind aceste relații:\n- Primul termen este $(y^2 + z^2)\\,dx = (bx - x^2 + ax - bx)\\,dx = (ax - x^2)\\,dx = d\\left(\\frac{ax^2}{2} - \\frac{x^3}{3}\\right)$, a cărui integrală pe curba închisă $\\gamma$ este $0$.\n- Al treilea termen este $(x^2 + y^2)\\,dz = bx\\,dz = \\frac{b}{a - b}z^2\\,dz = d\\left(\\frac{b z^3}{3(a - b)}\\right)$, a cărui integrală pe curba închisă $\\gamma$ este de asemenea $0$.\n- Al doilea termen devine $(z^2 + x^2)\\,dy = \\big((a - b)x + x^2\\big)\\,dy$.\n\n**2. Parametrizarea și calculul integralei rămase:**\nProiecția curbei $\\gamma$ pe planul $xOy$ este cercul $\\left(x - \\frac{b}{2}\\right)^2 + y^2 = \\left(\\frac{b}{2}\\right)^2$, pe care îl parametrizăm cu $u \\in [0, 2\\pi]$:\n$$x(u) = \\frac{b}{2}(1 + \\cos u), \\quad y(u) = \\frac{b}{2}\\sin u, \\quad dy = \\frac{b}{2}\\cos u\\,du.$$\nÎnlocuind în integrală:\n$$I = \\int_0^{2\\pi} \\left[(a - b)\\frac{b}{2}(1 + \\cos u) + \\frac{b^2}{4}(1 + 2\\cos u + \\cos^2 u)\\right]\\frac{b}{2}\\cos u\\,du.$$\nDeoarece $\\int_0^{2\\pi} \\cos u\\,du = 0$ și $\\int_0^{2\\pi} \\cos^3 u\\,du = 0$, rămâne doar termenul în $\\cos^2 u$:\n$$I = \\frac{b}{2}\\left[(a - b)\\frac{b}{2} + \\frac{b^2}{2}\\right]\\int_0^{2\\pi} \\cos^2 u\\,du = \\frac{ab^2}{4}\\left[\\frac{u}{2} + \\frac{\\sin(2u)}{4}\\right]_0^{2\\pi} = \\frac{\\pi a b^2}{4}.$$\n**Concluzie:** $I = \\pm\\frac{\\pi a b^2}{4}$."
  },
  {
    id: "IC-III-11",
    chapterId: "integrale_curbilinii",
    page: 21,
    number: "III. 11",
    category: "Integrale de speța a doua în spațiu",
    statement: "Calculați:\n$$\\int_\\gamma (x^2 + y) dx + (y^2 + 2z) dy + (z^2 + 3x) dz$$\na) $\\gamma$ este segmentul $[AB]$, cu $A(0, 0, 0), B(2, 3, 4)$;\nb) $\\gamma: \\begin{cases} x^2 + y^2 + z^2 = 2 \\\\ 2x + z = 1 \\end{cases}$.",
    difficulty: "Mediu",
    hints: "Pentru a) parametrizați segmentul: $x = 2t, y = 3t, z = 4t, t \\in [0, 1]$. Pentru b) curba este un cerc închis, deci $x^2 dx + y^2 dy + z^2 dz$ dă $0$ și puteți aplica Stokes!",
    sampleSolution: "**a) Pe segmentul $[AB]$ de la $A(0,0,0)$ la $B(2,3,4)$:**\nParametrizăm segmentul prin $x(t) = 2t,\\; y(t) = 3t,\\; z(t) = 4t,\\; t \\in [0, 1]$, cu diferențialele $dx = 2\\,dt,\\; dy = 3\\,dt,\\; dz = 4\\,dt$.\nÎnlocuind în integrală:\n$$I_a = \\int_0^1 \\big[(4t^2 + 3t)\\cdot 2 + (9t^2 + 8t)\\cdot 3 + (16t^2 + 6t)\\cdot 4\\big]\\,dt$$\n$$= \\int_0^1 (99t^2 + 54t)\\,dt = \\left[33t^3 + 27t^2\\right]_0^1 = 33 + 27 = 60.$$\n\n**b) Pe cercul $\\gamma: x^2 + y^2 + z^2 = 2,\\; 2x + z = 1$:**\nDeoarece $\\gamma$ este închisă, partea exactă $\\oint_\\gamma (x^2\\,dx + y^2\\,dy + z^2\\,dz) = \\oint_\\gamma d\\left(\\frac{x^3+y^3+z^3}{3}\\right) = 0$.\nDin $z = 1 - 2x \\implies dz = -2\\,dx$, înlocuim în ecuația sferei:\n$$x^2 + y^2 + (1 - 2x)^2 = 2 \\iff 5\\left(x - \\frac{2}{5}\\right)^2 + y^2 = \\frac{9}{5}.$$\nParametrizăm cu $t \\in [0, 2\\pi]$: $x(t) = \\frac{2}{5} + \\frac{3}{5}\\cos t,\\; y(t) = \\frac{3}{\\sqrt{5}}\\sin t,\\; z(t) = \\frac{1}{5} - \\frac{6}{5}\\cos t$, cu $dx = -\\frac{3}{5}\\sin t\\,dt,\\; dy = \\frac{3}{\\sqrt{5}}\\cos t\\,dt,\\; dz = -2\\,dx$.\nDeoarece $\\oint_\\gamma 3x\\,dz = -6\\oint_\\gamma x\\,dx = 0$ și $\\oint_\\gamma 2z\\,dy = 2\\oint_\\gamma (1 - 2x)\\,dy = -4\\oint_\\gamma x\\,dy = 4\\oint_\\gamma y\\,dx$, obținem:\n$$I_b = \\oint_\\gamma (y\\,dx + 2z\\,dy + 3x\\,dz) = 5\\oint_\\gamma y\\,dx = 5\\int_0^{2\\pi} \\left(\\frac{3}{\\sqrt{5}}\\sin t\\right)\\left(-\\frac{3}{5}\\sin t\\right)dt = -\\frac{9}{\\sqrt{5}}\\int_0^{2\\pi} \\sin^2 t\\,dt = -\\frac{9\\pi}{\\sqrt{5}}.$$\n**Concluzie:** a) $I = 60$; b) $I = \\pm\\frac{9\\pi}{\\sqrt{5}}$."
  },

  // === SECTIUNEA IV: INDEPENDENTĂ DE DRUM (1 - 4) ===
  {
    id: "IC-IV-01",
    chapterId: "integrale_curbilinii",
    page: 21,
    number: "IV. 1",
    category: "Independența de drum / Diferențiale totale exacte",
    statement: "Fie $\\gamma$ o curbă de clasă $C^1$ pe porțiuni, care unește punctele $A(1, 0)$ și $B(3, 1)$, parcursă de la $A$ la $B$. Calculați:\n$$\\int_\\gamma 2(x^5 - 3y) dx + 3(y^8 - 2x) dy$$",
    difficulty: "Ușor",
    hints: "Potențialul este $U(x, y) = \\frac{x^6 + y^9}{3} - 6xy$.",
    sampleSolution: "**1. Verificarea condiției de independență de drum:**\nIdentificăm coeficienții formei diferențiale pe domeniul simplu conex $\\mathbb{R}^2$:\n$$P(x, y) = 2x^5 - 6y, \\qquad Q(x, y) = 3y^8 - 6x.$$\nCalculăm derivatele parțiale mixte:\n$$\\frac{\\partial P}{\\partial y} = -6, \\qquad \\frac{\\partial Q}{\\partial x} = -6 \\implies \\frac{\\partial P}{\\partial y} = \\frac{\\partial Q}{\\partial x}.$$\nRezultă că forma $P\\,dx + Q\\,dy$ este o diferențială totală exactă $dU$.\n\n**2. Determinarea potențialului scalar $U(x, y)$:**\nIntegrăm $\\frac{\\partial U}{\\partial x} = 2x^5 - 6y$ în raport cu $x$:\n$$U(x, y) = \\int (2x^5 - 6y)\\,dx = \\frac{x^6}{3} - 6xy + \\varphi(y).$$\nDerivăm în raport cu $y$ și egalăm cu $Q(x, y)$:\n$$\\frac{\\partial U}{\\partial y} = -6x + \\varphi'(y) = 3y^8 - 6x \\implies \\varphi'(y) = 3y^8 \\implies \\varphi(y) = \\frac{y^9}{3} + C.$$\nAstfel, $U(x, y) = \\frac{x^6 + y^9}{3} - 6xy$.\n\n**3. Aplicarea formulei Leibniz-Newton între $A(1, 0)$ și $B(3, 1)$:**\n$$I = U(3, 1) - U(1, 0) = \\left(\\frac{3^6 + 1^9}{3} - 6\\cdot 3\\cdot 1\\right) - \\left(\\frac{1^6 + 0}{3} - 0\\right) = \\frac{730 - 1}{3} - 18 = 243 - 18 = 225.$$\n**Concluzie:** $I = 225$."
  },
  {
    id: "IC-IV-02",
    chapterId: "integrale_curbilinii",
    page: 21,
    number: "IV. 2",
    category: "Independența de drum",
    statement: "Fie $\\gamma$ o curbă de clasă $C^1$ pe porțiuni de la $A(2, 2)$ la $B(-3, 3)$. Calculați:\n$$\\int_\\gamma e^{x+y} ((1 + x - xy) dx + (1 + y - xy) dy)$$",
    difficulty: "Mediu",
    hints: "Observați că diferențiala funcției $U(x, y) = (x + y - xy) e^{x+y}$ este exact forma dată!",
    sampleSolution: "**1. Verificarea condiției de independență de drum:**\nFie $P(x, y) = (1 + x - xy)e^{x+y}$ și $Q(x, y) = (1 + y - xy)e^{x+y}$ pe $\\mathbb{R}^2$. Calculăm derivatele parțiale:\n$$\\frac{\\partial P}{\\partial y} = (-x)e^{x+y} + (1 + x - xy)e^{x+y} = (1 - xy)e^{x+y},$$\n$$\\frac{\\partial Q}{\\partial x} = (-y)e^{x+y} + (1 + y - xy)e^{x+y} = (1 - xy)e^{x+y}.$$\nDeoarece $\\frac{\\partial P}{\\partial y} = \\frac{\\partial Q}{\\partial x}$ pe $\\mathbb{R}^2$, forma diferențială este exactă.\n\n**2. Determinarea potențialului scalar $U(x, y)$:**\nIntegrăm $\\frac{\\partial U}{\\partial x} = e^{x+y} + (1 - y)x e^{x+y}$ în raport cu $x$ (folosind $\\int x e^x\\,dx = (x - 1)e^x$):\n$$U(x, y) = e^{x+y} + (1 - y)(x - 1)e^{x+y} + \\varphi(y) = (x + y - xy)e^{x+y} + \\varphi(y).$$\nDerivând în raport cu $y$:\n$$\\frac{\\partial U}{\\partial y} = (1 - x)e^{x+y} + (x + y - xy)e^{x+y} + \\varphi'(y) = (1 + y - xy)e^{x+y} + \\varphi'(y) = Q(x, y) \\implies \\varphi'(y) = 0,$$\ndeci alegem $U(x, y) = (x + y - xy)e^{x+y}$.\n\n**3. Calculul integralei între $A(2, 2)$ și $B(-3, 3)$:**\n$$U(-3, 3) = \\big(-3 + 3 - (-3)\\cdot 3\\big)e^{-3+3} = 9e^0 = 9, \\qquad U(2, 2) = (2 + 2 - 2\\cdot 2)e^4 = 0,$$\n$$I = U(-3, 3) - U(2, 2) = 9 - 0 = 9.$$\n**Concluzie:** $I = 9$."
  },
  {
    id: "IC-IV-03",
    chapterId: "integrale_curbilinii",
    page: 21,
    number: "IV. 3",
    category: "Independența de drum în ℝ³",
    statement: "Fie $\\gamma$ o curbă de clasă $C^1$ pe porțiuni de la $A(0, 1, 2)$ la $B(2, 3, -4)$. Calculați:\n$$\\int_\\gamma (1 + 2xy + z^2) dx + (1 + 2yz + x^2) dy + (1 + 2zx + y^2) dz$$",
    difficulty: "Ușor",
    hints: "$\\operatorname{rot}\\vec{V} = \\vec{0}$, iar potențialul este $U(x, y, z) = x + y + z + x^2 y + y^2 z + z^2 x$.",
    sampleSolution: "**1. Verificarea condiției $\\operatorname{rot}\\vec{F} = \\vec{0}$:**\nAvem $P = 1 + 2xy + z^2,\\; Q = 1 + 2yz + x^2,\\; R = 1 + 2zx + y^2$ pe $\\mathbb{R}^3$. Calculăm derivatele parțiale mixte:\n$$\\frac{\\partial R}{\\partial y} = 2y = \\frac{\\partial Q}{\\partial z}, \\qquad \\frac{\\partial P}{\\partial z} = 2z = \\frac{\\partial R}{\\partial x}, \\qquad \\frac{\\partial Q}{\\partial x} = 2x = \\frac{\\partial P}{\\partial y}.$$\nPrin urmare, $\\operatorname{rot}\\vec{F} = \\vec{0}$ și forma diferențială admite un potențial scalar $U(x, y, z)$.\n\n**2. Determinarea potențialului scalar $U(x, y, z)$:**\n- Integrăm $\\frac{\\partial U}{\\partial x} = 1 + 2xy + z^2$ după $x$: $U(x, y, z) = x + x^2 y + z^2 x + \\varphi(y, z)$.\n- Derivăm după $y$: $\\frac{\\partial U}{\\partial y} = x^2 + \\frac{\\partial\\varphi}{\\partial y} = 1 + 2yz + x^2 \\implies \\frac{\\partial\\varphi}{\\partial y} = 1 + 2yz \\implies \\varphi(y, z) = y + y^2 z + \\psi(z)$.\n- Derivăm după $z$: $\\frac{\\partial U}{\\partial z} = 2zx + y^2 + \\psi'(z) = 1 + 2zx + y^2 \\implies \\psi'(z) = 1 \\implies \\psi(z) = z$.\nAstfel, $U(x, y, z) = x + y + z + x^2 y + y^2 z + z^2 x$.\n\n**3. Evaluarea între $A(0, 1, 2)$ și $B(2, 3, -4)$:**\n- $U(2, 3, -4) = (2 + 3 - 4) + 2^2\\cdot 3 + 3^2\\cdot(-4) + (-4)^2\\cdot 2 = 1 + 12 - 36 + 32 = 9$;\n- $U(0, 1, 2) = (0 + 1 + 2) + 0 + 1^2\\cdot 2 + 0 = 5$;\n$$I = U(B) - U(A) = 9 - 5 = 4.$$\n**Concluzie:** $I = 4$."
  },
  {
    id: "IC-IV-04",
    chapterId: "integrale_curbilinii",
    page: 21,
    number: "IV. 4",
    category: "Independența de drum în ℝ³",
    statement: "Fie $\\gamma$ o curbă de clasă $C^1$ pe porțiuni de la $A(1, 2, -1)$ la $B(3, 4, 1)$. Calculați:\n$$\\int_\\gamma x(y^2 + z^2) dx + y(z^2 + x^2) dy + z(x^2 + y^2 + 2z^2) dz$$",
    difficulty: "Ușor",
    hints: "Forma este exact $d\\left(\\frac{x^2 y^2 + y^2 z^2 + z^2 x^2 + z^4}{2}\\right)$.",
    sampleSolution: "**1. Verificarea condiției $\\operatorname{rot}\\vec{F} = \\vec{0}$:**\nFie $P = x(y^2 + z^2),\\; Q = y(z^2 + x^2),\\; R = z(x^2 + y^2 + 2z^2)$ pe $\\mathbb{R}^3$. Calculăm derivatele parțiale:\n$$\\frac{\\partial R}{\\partial y} = 2yz = \\frac{\\partial Q}{\\partial z}, \\qquad \\frac{\\partial P}{\\partial z} = 2xz = \\frac{\\partial R}{\\partial x}, \\qquad \\frac{\\partial Q}{\\partial x} = 2xy = \\frac{\\partial P}{\\partial y}.$$\nRezultă $\\operatorname{rot}\\vec{F} = \\vec{0}$, deci integrala nu depinde de drumul care unește $A$ și $B$.\n\n**2. Determinarea potențialului scalar $U(x, y, z)$:**\n- Integrăm $\\frac{\\partial U}{\\partial x} = xy^2 + xz^2$ după $x$: $U(x, y, z) = \\frac{1}{2}x^2 y^2 + \\frac{1}{2}x^2 z^2 + \\varphi(y, z)$.\n- Derivăm după $y$: $\\frac{\\partial U}{\\partial y} = x^2 y + \\frac{\\partial\\varphi}{\\partial y} = yz^2 + x^2 y \\implies \\frac{\\partial\\varphi}{\\partial y} = yz^2 \\implies \\varphi(y, z) = \\frac{1}{2}y^2 z^2 + \\psi(z)$.\n- Derivăm după $z$: $\\frac{\\partial U}{\\partial z} = x^2 z + y^2 z + \\psi'(z) = x^2 z + y^2 z + 2z^3 \\implies \\psi'(z) = 2z^3 \\implies \\psi(z) = \\frac{1}{2}z^4$.\nDeci $U(x, y, z) = \\frac{1}{2}\\left(x^2 y^2 + y^2 z^2 + z^2 x^2 + z^4\\right)$.\n\n**3. Evaluarea între $A(1, 2, -1)$ și $B(3, 4, 1)$:**\n- $U(3, 4, 1) = \\frac{1}{2}(9\\cdot 16 + 16\\cdot 1 + 1\\cdot 9 + 1) = \\frac{1}{2}(144 + 16 + 9 + 1) = 85$;\n- $U(1, 2, -1) = \\frac{1}{2}(1\\cdot 4 + 4\\cdot 1 + 1\\cdot 1 + 1) = \\frac{1}{2}(4 + 4 + 1 + 1) = 5$;\n$$I = U(B) - U(A) = 85 - 5 = 80.$$\n**Concluzie:** $I = 80$."
  }
];
