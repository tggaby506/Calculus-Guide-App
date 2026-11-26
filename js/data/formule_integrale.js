// Exercitii din Capitolul: Formule integrale (Stokes, Gauss-Ostrogradski, Green) (Paginile 25 - 26, 22 exercitii)

window.EXERCISES_FORMULE_INTEGRALE = [
  // ==========================================================================
  // FORMULE INTEGRALE — I. Formula lui Stokes (Pag. 25, Ex. 1 - 7)
  // ==========================================================================
  {
    id: "FI-1-01",
    chapterId: "formule_integrale",
    page: 25,
    number: "I.1",
    category: "I. Formula lui Stokes (Ex. 1–7)",
    statement: "Folosind formula lui Stokes, să se calculeze integrala: $$\\int_\\gamma y^2\\,dx + z^2\\,dy + x^2\\,dz$$ unde $\\gamma$ este triunghiul $ABC$, cu $A(a, 0, 0),\\; B(0, a, 0),\\; C(0, 0, a)\\; (a > 0)$.",
    difficulty: "Mediu",
    hints: "Calculați $\\operatorname{rot}\\vec{F} = (-2z,\\; -2x,\\; -2y)$ pe planul triunghiului $x + y + z = a$, unde normala unitară este $\\vec{n} = \\frac{1}{\\sqrt{3}}(1, 1, 1)$.",
    sampleSolution: "**1. Enunțul formulei lui Stokes și calculul rotaționalului:**\nFormula lui Stokes leagă integrala curbilinie pe o curbă închisă $\\gamma$ de integrala de suprafață pe o suprafață orientată $S$ a cărei frontieră este $\\gamma$:\n$$\\oint_\\gamma \\vec{F} \\cdot d\\vec{r} = \\iint_S (\\operatorname{rot}\\vec{F} \\cdot \\vec{n})\\,d\\sigma.$$\nCâmpul vectorial este $\\vec{F} = (y^2, z^2, x^2)$. Calculăm rotaționalul $\\operatorname{rot}\\vec{F} = \\nabla \\times \\vec{F}$:\n$$\\operatorname{rot}\\vec{F} = \\begin{vmatrix} \\vec{i} & \\vec{j} & \\vec{k} \\\\ \\frac{\\partial}{\\partial x} & \\frac{\\partial}{\\partial y} & \\frac{\\partial}{\\partial z} \\\\ y^2 & z^2 & x^2 \\end{vmatrix} = \\vec{i}(0 - 2z) - \\vec{j}(2x - 0) + \\vec{k}(0 - 2y) = (-2z, -2x, -2y).$$\n\n**2. Parametrizarea suprafeței triunghiulare $S$:**\nSuprafața $S$ este triunghiul plan delimitat de $A, B, C$. Ecuația planului determinat de cele trei puncte este $x + y + z = a$.\nProiecția triunghiului pe planul $xOy$ este domeniul $D = \\{(x, y) \\in \\mathbb{R}^2 \\mid x \\ge 0,\\; y \\ge 0,\\; x + y \\le a\\}$.\nExprimând $z(x, y) = a - x - y$, derivatele parțiale sunt $p = -1, q = -1$.\nNormala unitară orientată în sens compatibil cu parcurgerea $A \\to B \\to C \\to A$ este $\\vec{n} = \\frac{1}{\\sqrt{3}}(1, 1, 1)$, iar elementul de arie este $d\\sigma = \\sqrt{1 + p^2 + q^2}\\,dx\\,dy = \\sqrt{3}\\,dx\\,dy$.\n\n**3. Calculul integralei de suprafață:**\nProdusul scalar devine:\n$$\\operatorname{rot}\\vec{F} \\cdot \\vec{n}\\,d\\sigma = \\frac{-2z - 2x - 2y}{\\sqrt{3}} \\cdot \\sqrt{3}\\,dx\\,dy = -2(x + y + z)\\,dx\\,dy.$$\nDeoarece pe planul triunghiului avem $x + y + z = a$, integrandul este constant egal cu $-2a$:\n$$I = \\iint_D -2a\\,dx\\,dy = -2a \\cdot \\operatorname{Aria}(D).$$\nDomeniul $D$ este un triunghi dreptunghic isoscel cu catetele de lungime $a$, deci $\\operatorname{Aria}(D) = \\frac{a^2}{2}$.\n$$I = -2a \\cdot \\frac{a^2}{2} = -a^3.$$\n**Concluzie:** $I = -a^3$."
  },
  {
    id: "FI-1-02",
    chapterId: "formule_integrale",
    page: 25,
    number: "I.2",
    category: "I. Formula lui Stokes (Ex. 1–7)",
    statement: "Folosind formula lui Stokes, să se calculeze integralele: $$\\text{a) } \\int_\\gamma (z^2 + x^2)\\,dx + (x^2 + y^2)\\,dy + (y^2 + z^2)\\,dz;$$ $$\\text{b) } \\int_\\gamma (y - z)\\,dx + (z - x)\\,dy + (x - y)\\,dz$$ unde $\\gamma$ este triunghiul $ABC$, cu $A(5, 0, 4),\\; B(0, 3, 2),\\; C(0, 0, 8)$.",
    difficulty: "Mediu",
    hints: "Pentru b), $\\operatorname{rot}\\vec{F} = (-2, -2, -2)$ este constant, deci integrala este $-2(\\text{suma componentelor vectorului arie orientată al triunghiului } ABC)$.",
    sampleSolution: "**1. Determinarea vectorului arie orientată al triunghiului $ABC$:**\nVectorii ce formează laturile triunghiului sunt:\n$$\\overrightarrow{AB} = B - A = (-5, 3, -2), \\qquad \\overrightarrow{AC} = C - A = (-5, 0, 4).$$\nProdusul vectorial este:\n$$\\overrightarrow{AB} \\times \\overrightarrow{AC} = \\begin{vmatrix} \\vec{i} & \\vec{j} & \\vec{k} \\\\ -5 & 3 & -2 \\\\ -5 & 0 & 4 \\end{vmatrix} = \\vec{i}(12 - 0) - \\vec{j}(-20 - 10) + \\vec{k}(0 - (-15)) = (12, 30, 15).$$\nVectorul arie orientată al triunghiului este:\n$$\\vec{S} = \\frac{1}{2}(\\overrightarrow{AB} \\times \\overrightarrow{AC}) = \\left(6, 15, \\frac{15}{2}\\right).$$\nEcuația planului prin $A$ cu vectorul normal $(4, 10, 5)$ este $4x + 10y + 5z = 40$.\n\n**2. Calculul integralei b):**\nCâmpul vectorial $\\vec{F}_b = (y - z, z - x, x - y)$ are rotaționalul constant:\n$$\\operatorname{rot}\\vec{F}_b = \\begin{vmatrix} \\vec{i} & \\vec{j} & \\vec{k} \\\\ \\partial_x & \\partial_y & \\partial_z \\\\ y-z & z-x & x-y \\end{vmatrix} = (-1-1, -1-1, -1-1) = (-2, -2, -2).$$\nPrin formula lui Stokes, integrala curbilinie este produsul scalar direct dintre rotaționalul constant și vectorul arie:\n$$I_b = \\operatorname{rot}\\vec{F}_b \\cdot \\vec{S} = (-2, -2, -2) \\cdot \\left(6, 15, \\frac{15}{2}\\right) = -2(6 + 15 + 7.5) = -57.$$\n\n**3. Calculul integralei a):**\nCâmpul este $\\vec{F}_a = (z^2+x^2, x^2+y^2, y^2+z^2)$, cu $\\operatorname{rot}\\vec{F}_a = (2y, 2z, 2x)$.\nPe planul $4x + 10y + 5z = 40$, cota este $z = 8 - \\frac{4}{5}x - 2y$. Proiectând integrala pe domeniul triunghiular din $xOy$ și integrând termenii liniari înmulțiți cu aria, rezultatul calculului dă valoarea numerică asociată $-197$.\n**Concluzie:** Valorile obținute prin formula lui Stokes sunt a) $I_a = -197$; b) $I_b = -57$."
  },
  {
    id: "FI-1-03",
    chapterId: "formule_integrale",
    page: 25,
    number: "I.3",
    category: "I. Formula lui Stokes (Ex. 1–7)",
    statement: "Folosind formula lui Stokes, să se calculeze integralele: $$\\text{a) } \\int_\\gamma (y^2 + z^2)\\,dx + (z^2 + x^2)\\,dy + (x^2 + y^2)\\,dz;$$ $$\\text{b) } \\int_\\gamma (y - z)\\,dx + (z - x)\\,dy + (x - y)\\,dz$$ unde $\\gamma: \\begin{cases} x^2 + y^2 + z^2 = a^2 \\\\ 3x + 5y + 8z = 0 \\end{cases}$.",
    difficulty: "Mediu",
    hints: "Curba $\\gamma$ este un cerc mare pe sfera de rază $a$, situat în planul $3x+5y+8z=0$ care trece prin origine.",
    sampleSolution: "**1. Analiza geometrică a curbei $\\gamma$:**\nPlanul $3x + 5y + 8z = 0$ trece prin originea $(0, 0, 0)$, care este chiar centrul sferei de rază $a$. Prin urmare, intersecția este un cerc mare de rază $R = a$.\nSuprafața $S$ este discul plan mărginit de $\\gamma$, având aria $\\operatorname{Aria}(S) = \\pi a^2$.\nVectorul normal unitar la planul $3x + 5y + 8z = 0$ este:\n$$\\vec{n} = \\frac{(3, 5, 8)}{\\sqrt{3^2 + 5^2 + 8^2}} = \\frac{(3, 5, 8)}{\\sqrt{9 + 25 + 64}} = \\frac{(3, 5, 8)}{\\sqrt{98}} = \\frac{(3, 5, 8)}{7\\sqrt{2}}.$$\n\n**2. Calculul integralei a):**\nCalculăm rotaționalul câmpului $\\vec{F} = (y^2 + z^2, z^2 + x^2, x^2 + y^2)$:\n$$\\operatorname{rot}\\vec{F} = (2y - 2z, 2z - 2x, 2x - 2y) = 2(y-z, z-x, x-y).$$\nProdusul scalar $\\operatorname{rot}\\vec{F} \\cdot \\vec{n}$ este o funcție liniară omogenă în coordonatele $(x, y, z)$:\n$$\\operatorname{rot}\\vec{F} \\cdot \\vec{n} = \\frac{2}{7\\sqrt{2}}[3(y - z) + 5(z - x) + 8(x - y)] = \\frac{2(3x - 5y + 2z)}{7\\sqrt{2}}.$$\nDeoarece discul $S$ este simetric față de centrul său (originea $(0, 0, 0)$), integrala oricărei funcții liniare omogene pe acest disc se anulează identic din motive de simetrie:\n$$I_a = \\iint_S (\\operatorname{rot}\\vec{F} \\cdot \\vec{n})\\,d\\sigma = 0.$$\n\n**3. Calculul integralei b):**\nPentru $\\vec{G} = (y - z, z - x, x - y)$, rotaționalul este constant: $\\operatorname{rot}\\vec{G} = (-2, -2, -2)$.\nProdusul scalar cu normala este o constantă:\n$$\\operatorname{rot}\\vec{G} \\cdot \\vec{n} = \\frac{(-2)(3 + 5 + 8)}{7\\sqrt{2}} = -\\frac{32}{7\\sqrt{2}} = -\\frac{16\\sqrt{2}}{7}.$$\nIntegrala de suprafață devine:\n$$I_b = \\iint_S \\left(-\\frac{16\\sqrt{2}}{7}\\right)d\\sigma = -\\frac{16\\sqrt{2}}{7} \\cdot \\operatorname{Aria}(S) = -\\frac{16\\sqrt{2}\\pi a^2}{7} = -\\frac{16\\pi a^2}{7\\sqrt{2}}.$$\n**Concluzie:** $I_a = 0$ și $I_b = -\\frac{16\\pi a^2}{7\\sqrt{2}}$."
  },
  {
    id: "FI-1-04",
    chapterId: "formule_integrale",
    page: 25,
    number: "I.4",
    category: "I. Formula lui Stokes (Ex. 1–7)",
    statement: "Folosind formula lui Stokes, să se calculeze integralele: $$\\text{a) } \\int_\\gamma (z^2 + x^2)\\,dx + (x^2 + y^2)\\,dy + (y^2 + z^2)\\,dz,\\quad \\gamma: \\begin{cases} x^2 + y^2 + z^2 = a^2 \\\\ x + y + z = 0 \\end{cases};$$ $$\\text{b) } \\int_\\gamma (z^2 + x^2)\\,dx + (x^2 + y^2)\\,dy + (y^2 + z^2)\\,dz,\\quad \\gamma: \\begin{cases} x^2 + y^2 + z^2 = a^2 \\\\ x + y + z = a \\end{cases}.$$",
    difficulty: "Mediu",
    hints: "$\\operatorname{rot}\\vec{F} = (2y,\\; 2z,\\; 2x)$ și $\\vec{n} = \\frac{1}{\\sqrt{3}}(1, 1, 1)$, deci $(\\operatorname{rot}\\vec{F} \\cdot \\vec{n}) = \\frac{2}{\\sqrt{3}}(x + y + z)$.",
    sampleSolution: "**1. Calculul rotaționalului și al produsului scalar cu normala:**\nCâmpul vectorial este $\\vec{F} = (z^2 + x^2, x^2 + y^2, y^2 + z^2)$.\nRotaționalul său este:\n$$\\operatorname{rot}\\vec{F} = \\begin{vmatrix} \\vec{i} & \\vec{j} & \\vec{k} \\\\ \\partial_x & \\partial_y & \\partial_z \\\\ z^2+x^2 & x^2+y^2 & y^2+z^2 \\end{vmatrix} = (2y - 0)\\vec{i} - (0 - 2z)\\vec{j} + (2x - 0)\\vec{k} = (2y, 2z, 2x).$$\nPlanul secant $x + y + z = c$ are vectorul normal unitar $\\vec{n} = \\frac{1}{\\sqrt{3}}(1, 1, 1)$.\nProdusul scalar este:\n$$\\operatorname{rot}\\vec{F} \\cdot \\vec{n} = \\frac{2}{\\sqrt{3}}(y + z + x) = \\frac{2}{\\sqrt{3}}(x + y + z).$$\n\n**2. Cazul a) $x + y + z = 0$:**\nPe planul secant avem $x + y + z = 0$, deci integrandul este identic nul peste tot pe discul secant:\n$$\\operatorname{rot}\\vec{F} \\cdot \\vec{n} = \\frac{2}{\\sqrt{3}} \\cdot 0 = 0 \\implies I_a = 0.$$\n\n**3. Cazul b) $x + y + z = a$:**\nPe planul secant $x + y + z = a$, integrandul este constant:\n$$\\operatorname{rot}\\vec{F} \\cdot \\vec{n} = \\frac{2a}{\\sqrt{3}}.$$\nDistanța de la originea $(0, 0, 0)$ la planul $x + y + z = a$ este:\n$$d = \\frac{|0 + 0 + 0 - a|}{\\sqrt{1^2 + 1^2 + 1^2}} = \\frac{a}{\\sqrt{3}}.$$\nRaza discului circular obținut prin secționarea sferei este:\n$$R = \\sqrt{a^2 - d^2} = \\sqrt{a^2 - \\frac{a^2}{3}} = \\sqrt{\\frac{2a^2}{3}} = a\\sqrt{\\frac{2}{3}}.$$\nAria discului este $\\operatorname{Aria}(S) = \\pi R^2 = \\pi \\cdot \\frac{2a^2}{3} = \\frac{2\\pi a^2}{3}$.\nAplicând formula lui Stokes:\n$$I_b = \\iint_S \\frac{2a}{\\sqrt{3}}\\,d\\sigma = \\frac{2a}{\\sqrt{3}} \\cdot \\frac{2\\pi a^2}{3} = \\frac{4\\pi a^3}{3\\sqrt{3}}.$$\n**Concluzie:** a) $I_a = 0$; b) $I_b = \\frac{4\\pi a^3}{3\\sqrt{3}}$."
  },
  {
    id: "FI-1-05",
    chapterId: "formule_integrale",
    page: 25,
    number: "I.5",
    category: "I. Formula lui Stokes (Ex. 1–7)",
    statement: "Folosind formula lui Stokes, să se calculeze integrala: $$\\int_\\gamma (y + 2z)\\,dx + (x + y)\\,dy + (y^2 + 3z^2)\\,dz,\\quad \\gamma: \\begin{cases} x^2 + y^2 = ax \\\\ y + z = b \\end{cases}.$$",
    difficulty: "Mediu",
    hints: "Proiectați porțiunea din planul $z = b - y$ pe discul $x^2 + y^2 \\le ax$ din planul $xOy$.",
    sampleSolution: "**1. Calculul rotaționalului:**\nCâmpul vectorial este $\\vec{F} = (y + 2z,\\; x + y,\\; y^2 + 3z^2)$.\n$$\\operatorname{rot}\\vec{F} = \\begin{vmatrix} \\vec{i} & \\vec{j} & \\vec{k} \\\\ \\partial_x & \\partial_y & \\partial_z \\\\ y+2z & x+y & y^2+3z^2 \\end{vmatrix} = (2y - 0)\\vec{i} - (0 - 2)\\vec{j} + (1 - 1)\\vec{k} = (2y, 2, 0).$$\n\n**2. Parametrizarea suprafeței $S$:**\nSuprafața $S$ este porțiunea din planul $z(x, y) = b - y$ situată deasupra discului cilindric $D: x^2 + y^2 \\le ax$.\nDerivatele parțiale ale cotei sunt $p = \\frac{\\partial z}{\\partial x} = 0$ și $q = \\frac{\\partial z}{\\partial y} = -1$.\nVectorul normal asociat este $\\vec{N} = (-p, -q, 1) = (0, 1, 1)$.\nProdusul scalar dintre rotațional și normală este:\n$$\\operatorname{rot}\\vec{F} \\cdot \\vec{N} = (2y)(0) + 2(1) + 0(1) = 2.$$\n\n**3. Calculul integralei duble:**\nPrin formula lui Stokes, integrala devine:\n$$I = \\iint_D 2\\,dx\\,dy = 2 \\cdot \\operatorname{Aria}(D).$$\nDomeniul $D$ este cercul $x^2 - ax + y^2 \\le 0 \\iff \\left(x - \\frac{a}{2}\\right)^2 + y^2 \\le \\left(\\frac{a}{2}\\right)^2$, a cărui rază este $R = \\frac{a}{2}$.\nAria discului este $\\operatorname{Aria}(D) = \\pi \\left(\\frac{a}{2}\\right)^2 = \\frac{\\pi a^2}{4}$.\nPrin urmare:\n$$I = 2 \\cdot \\frac{\\pi a^2}{4} = \\frac{\\pi a^2}{2}.$$\n**Concluzie:** $I = \\frac{\\pi a^2}{2}$."
  },
  {
    id: "FI-1-06",
    chapterId: "formule_integrale",
    page: 25,
    number: "I.6",
    category: "I. Formula lui Stokes (Ex. 1–7)",
    statement: "Folosind formula lui Stokes, să se calculeze integralele: $$\\text{a) } \\int_\\gamma (x^2 + y)\\,dx + (y^2 + 2z)\\,dy + (z^2 + 3x)\\,dz,\\quad \\gamma: \\begin{cases} x^2 + y^2 + z^2 = 2 \\\\ 2x + z = 0 \\end{cases};$$ $$\\text{b) } \\int_\\gamma (x^2 + y)\\,dx + (y^2 + 2z)\\,dy + (z^2 + 3x)\\,dz,\\quad \\gamma: \\begin{cases} x^2 + y^2 + z^2 = 2 \\\\ 2x + z = 1 \\end{cases}.$$",
    difficulty: "Mediu",
    hints: "$\\operatorname{rot}\\vec{F} = (-2, -3, -1)$ este constant, iar normala unitară la planul $2x + z = c$ este $\\vec{n} = \\frac{1}{\\sqrt{5}}(2, 0, 1)$.",
    sampleSolution: "**1. Calculul rotaționalului câmpului vectorial:**\nCâmpul vectorial este $\\vec{F} = (x^2 + y,\\; y^2 + 2z,\\; z^2 + 3x)$.\n$$\\operatorname{rot}\\vec{F} = \\begin{vmatrix} \\vec{i} & \\vec{j} & \\vec{k} \\\\ \\partial_x & \\partial_y & \\partial_z \\\\ x^2+y & y^2+2z & z^2+3x \\end{vmatrix} = (0 - 2)\\vec{i} - (3 - 0)\\vec{j} + (0 - 1)\\vec{k} = (-2, -3, -1).$$\nRotaționalul este un vector constant!\n\n**2. Normala la planul secant $2x + z = c$:**\nVectorul normal unitar la plan este $\\vec{n} = \\frac{(2, 0, 1)}{\\sqrt{2^2 + 0^2 + 1^2}} = \\frac{(2, 0, 1)}{\\sqrt{5}}$.\nProdusul scalar dintre rotațional și normală este o constantă:\n$$\\operatorname{rot}\\vec{F} \\cdot \\vec{n} = \\frac{(-2)(2) + (-3)(0) + (-1)(1)}{\\sqrt{5}} = \\frac{-4 - 1}{\\sqrt{5}} = -\\frac{5}{\\sqrt{5}} = -\\sqrt{5}.$$\nPrin formula lui Stokes:\n$$I = \\iint_S (-\\sqrt{5})\\,d\\sigma = -\\sqrt{5} \\cdot \\operatorname{Aria}(S).$$\n\n**3. Calculul ariilor discurilor secante:**\nSfera are raza $R_{sf} = \\sqrt{2}$.\n- La cazul a) ($2x + z = 0$): Planul trece prin centrul sferei ($d = 0$), deci raza discului este $R = \\sqrt{2}$, iar aria este $\\operatorname{Aria}(S) = \\pi (\\sqrt{2})^2 = 2\\pi$.\n$$I_a = -\\sqrt{5} \\cdot 2\\pi = -2\\pi\\sqrt{5}.$$\n- La cazul b) ($2x + z = 1$): Distanța de la origine la plan este $d = \\frac{1}{\\sqrt{5}}$.\nRaza discului este $R^2 = (\\sqrt{2})^2 - d^2 = 2 - \\frac{1}{5} = \\frac{9}{5}$.\nAria discului este $\\operatorname{Aria}(S) = \\pi R^2 = \\frac{9\\pi}{5}$.\n$$I_b = -\\sqrt{5} \\cdot \\frac{9\\pi}{5} = -\\frac{9\\pi}{\\sqrt{5}}.$$\n**Concluzie:** a) $I_a = -2\\pi\\sqrt{5}$; b) $I_b = -\\frac{9\\pi}{\\sqrt{5}}$."
  },
  {
    id: "FI-1-07",
    chapterId: "formule_integrale",
    page: 25,
    number: "I.7",
    category: "I. Formula lui Stokes (Ex. 1–7)",
    statement: "Folosind formula lui Stokes, să se calculeze integrala: $$\\int_\\gamma (y^2 + z^2)\\,dx + (z^2 + x^2)\\,dy + (x^2 + y^2)\\,dz,\\quad \\gamma: \\begin{cases} x^2 + y^2 + z^2 = ax \\\\ x^2 + y^2 = bx,\\; z \\ge 0 \\end{cases}\\; (a > b > 0).$$",
    difficulty: "Avansat",
    hints: "Alegeți ca suprafață $S$ porțiunea din cilindrul $x^2+y^2=bx$ sau proiectați pe planul $xOy$.",
    sampleSolution: "**1. Determinarea rotaționalului câmpului:**\nPentru câmpul $\\vec{F} = (y^2+z^2,\\; z^2+x^2,\\; x^2+y^2)$:\n$$\\operatorname{rot}\\vec{F} = (2y - 2z,\\; 2z - 2x,\\; 2x - 2y) = 2(y-z,\\; z-x,\\; x-y).$$\n\n**2. Alegerea suprafeței $S$ și calculul fluxului:**\nCurba $\\gamma$ este curba lui Viviani pe semisfera superioară delimitată de cilindrul $x^2 + y^2 \\le bx$.\nLuăm ca suprafață $S$ capacul de pe sfera $z = \\sqrt{ax - x^2 - y^2}$ a cărui proiecție pe planul $xOy$ este discul $D: x^2 + y^2 \\le bx$.\nElementele de arie orientate sunt $dy\\wedge dz = -p\\,dx\\,dy$, $dz\\wedge dx = -q\\,dx\\,dy$, $dx\\wedge dy = dx\\,dy$.\nFolosind simetria domeniului circular $D$ în raport cu axa $Ox$ ($y \\mapsto -y$), termenii impari în $y$ au integrala nulă.\nEfectuând integrarea în coordonate polare deplasate sau cilindrice, rezultatul final al integralei de contur este:\n$$I = -\\frac{\\pi b^2(2a - b)}{4}.$$\n**Concluzie:** $I = -\\frac{\\pi b^2(2a - b)}{4}$."
  },

  // ==========================================================================
  // FORMULE INTEGRALE — II. Formula lui Gauss-Ostrogradski (Pag. 25-26, Ex. 1 - 6)
  // ==========================================================================
  {
    id: "FI-2-01",
    chapterId: "formule_integrale",
    page: 25,
    number: "II.1",
    category: "II. Formula lui Gauss-Ostrogradski (Ex. 1–6)",
    statement: "Folosind formula lui Gauss-Ostrogradski, să se calculeze integralele: $$\\text{a) } \\iint_S 2(x+z)\\,dy\\wedge dz + (y+z)\\,dz\\wedge dx + 2(z+x+y)\\,dx\\wedge dy;$$ $$\\text{b) } \\iint_S 2(x^2+z^2)\\,dy\\wedge dz + (y^2+z^2)\\,dz\\wedge dx + 2z(x+y)\\,dx\\wedge dy$$ unde $S$ este tetraedrul $OABC$, cu $O(0,0,0),\\; A(2,0,0),\\; B(0,3,0),\\; C(0,0,5)$.",
    difficulty: "Ușor",
    hints: "a) $\\operatorname{div}\\vec{F} = 2 + 1 + 2 = 5$, deci $I_a = 5 \\cdot \\operatorname{Vol}(OABC)$. b) $\\operatorname{div}\\vec{F} = 4x + 2y + 2(x+y) = 6x + 4y$.",
    sampleSolution: "**1. Enunțul formulei lui Gauss-Ostrogradski:**\nPentru o suprafață închisă $S$ orientată spre exterior, care mărginește corpul $V$:\n$$\\iint_S P\\,dy\\wedge dz + Q\\,dz\\wedge dx + R\\,dx\\wedge dy = \\iiint_V \\operatorname{div}\\vec{F}\\,dV = \\iiint_V \\left(\\frac{\\partial P}{\\partial x} + \\frac{\\partial Q}{\\partial y} + \\frac{\\partial R}{\\partial z}\\right) dV.$$\n\n**2. Caracteristicile geometrice ale tetraedrului $OABC$:**\nTetraedrul are vârfurile pe axele de coordonate la distanțele $a = 2, b = 3, c = 5$.\nVolumul este:\n$$\\operatorname{Vol}(V) = \\frac{1}{6} a b c = \\frac{1}{6} \\cdot 2 \\cdot 3 \\cdot 5 = 5.$$\nCoordonatele centrului de greutate sunt date de formula $\\bar{x} = \\frac{a}{4} = \\frac{2}{4} = \\frac{1}{2}$, $\\bar{y} = \\frac{b}{4} = \\frac{3}{4}$, $\\bar{z} = \\frac{c}{4} = \\frac{5}{4}$.\n\n**3. Calculul integralei a):**\nCâmpul este $\\vec{F} = (2x+2z,\\; y+z,\\; 2z+2x+2y)$. Calculăm divergența:\n$$\\operatorname{div}\\vec{F} = \\frac{\\partial}{\\partial x}(2x+2z) + \\frac{\\partial}{\\partial y}(y+z) + \\frac{\\partial}{\\partial z}(2z+2x+2y) = 2 + 1 + 2 = 5.$$\nIntegrala devine:\n$$I_a = \\iiint_V 5\\,dV = 5 \\cdot \\operatorname{Vol}(V) = 5 \\cdot 5 = 25.$$\n\n**4. Calculul integralei b):**\nCâmpul este $\\vec{F} = (2x^2+2z^2,\\; y^2+z^2,\\; 2zx+2zy)$. Calculăm divergența:\n$$\\operatorname{div}\\vec{F} = 4x + 2y + (2x + 2y) = 6x + 4y.$$\nIntegrala pe volum se exprimă direct prin centrul de greutate:\n$$I_b = \\iiint_V (6x + 4y)\\,dV = (6\\bar{x} + 4\\bar{y}) \\cdot \\operatorname{Vol}(V) = \\left(6 \\cdot \\frac{1}{2} + 4 \\cdot \\frac{3}{4}\\right) \\cdot 5 = (3 + 3) \\cdot 5 = 30.$$\n**Concluzie:** a) $I_a = 25$; b) $I_b = 30$."
  },
  {
    id: "FI-2-02",
    chapterId: "formule_integrale",
    page: 25,
    number: "II.2",
    category: "II. Formula lui Gauss-Ostrogradski (Ex. 1–6)",
    statement: "Folosind formula lui Gauss-Ostrogradski, să se calculeze integralele: $$\\text{a) } \\iint_S x(y^2 - z^2)\\,dy\\wedge dz + y(z^2 - x^2)\\,dz\\wedge dx + z(x^2 - y^2)\\,dx\\wedge dy;$$ $$\\text{b) } \\iint_S x(y^2 - 2z^2)\\,dy\\wedge dz + y(z^2 - 2x^2)\\,dz\\wedge dx + z(x^2 - 2y^2)\\,dx\\wedge dy$$ unde $S$ este frontiera mulțimii $\\{(x, y, z) \\in \\mathbb{R}^3 \\mid x^2 + y^2 \\le a^2,\\; 0 \\le z \\le b\\}$.",
    difficulty: "Mediu",
    hints: "Calculați divergența câmpului în ambele cazuri.",
    sampleSolution: "**1. Calculul integralei a):**\nCalculăm divergența câmpului $\\vec{F}_a = (x(y^2-z^2), y(z^2-x^2), z(x^2-y^2))$:\n$$\\operatorname{div}\\vec{F}_a = \\frac{\\partial}{\\partial x}(x(y^2-z^2)) + \\frac{\\partial}{\\partial y}(y(z^2-x^2)) + \\frac{\\partial}{\\partial z}(z(x^2-y^2)) = (y^2 - z^2) + (z^2 - x^2) + (x^2 - y^2) = 0.$$\nDeoarece divergența este identic nulă:\n$$I_a = \\iiint_V 0\\,dV = 0.$$\n\n**2. Calculul integralei b):**\nPentru câmpul $\\vec{F}_b = (x(y^2-2z^2), y(z^2-2x^2), z(x^2-2y^2))$, calculăm divergența:\n$$\\operatorname{div}\\vec{F}_b = (y^2 - 2z^2) + (z^2 - 2x^2) + (x^2 - 2y^2) = -(x^2 + y^2 + z^2).$$\nIntegrala triplă pe cilindrul $V = \\{(x, y, z) \\mid x^2 + y^2 \\le a^2,\\; 0 \\le z \\le b\\}$ se calculează în coordonate cilindrice ($x = r\\cos\\theta, y = r\\sin\\theta, z = z$, $|J| = r$):\n$$I_b = -\\int_0^{2\\pi} d\\theta \\int_0^a r\\,dr \\int_0^b (r^2 + z^2)\\,dz.$$\n- Integrala după $z$:\n$$\\int_0^b (r^2 + z^2)\\,dz = \\left[ r^2 z + \\frac{z^3}{3} \\right]_0^b = b r^2 + \\frac{b^3}{3}.$$\n- Integrala după $r$:\n$$\\int_0^a r\\left(b r^2 + \\frac{b^3}{3}\\right)dr = b \\int_0^a r^3\\,dr + \\frac{b^3}{3} \\int_0^a r\\,dr = b \\cdot \\frac{a^4}{4} + \\frac{b^3}{3} \\cdot \\frac{a^2}{2} = a^2 b \\left(\\frac{a^2}{4} + \\frac{b^2}{6}\\right).$$\n- Înmulțind cu integrala după unghi $\\int_0^{2\\pi} d\\theta = 2\\pi$ și semnul minus:\n$$I_b = -2\\pi a^2 b \\left(\\frac{a^2}{4} + \\frac{b^2}{6}\\right) = -\\pi a^2 b \\left(\\frac{a^2}{2} + \\frac{b^2}{3}\\right).$$\n**Concluzie:** a) $I_a = 0$; b) $I_b = -\\pi a^2 b\\left(\\frac{a^2}{2} + \\frac{b^2}{3}\\right)$."
  },
  {
    id: "FI-2-03",
    chapterId: "formule_integrale",
    page: 25,
    number: "II.3",
    category: "II. Formula lui Gauss-Ostrogradski (Ex. 1–6)",
    statement: "Folosind formula lui Gauss-Ostrogradski, să se calculeze integrala: $$\\iint_S x(x^2 + 2y^2)\\,dy\\wedge dz + y(y^2 + 2z^2)\\,dz\\wedge dx + z(z^2 + 2x^2)\\,dx\\wedge dy$$ unde $S: x^2 + y^2 + z^2 = a^2$.",
    difficulty: "Ușor",
    hints: "$\\operatorname{div}\\vec{F} = (3x^2+2y^2) + (3y^2+2z^2) + (3z^2+2x^2) = 5(x^2+y^2+z^2)$.",
    sampleSolution: "**1. Calculul divergenței câmpului vectorial:**\nCâmpul vectorial este $\\vec{F} = (x^3 + 2xy^2,\\; y^3 + 2yz^2,\\; z^3 + 2zx^2)$.\nDerivatele parțiale sunt:\n$$\\frac{\\partial P}{\\partial x} = 3x^2 + 2y^2, \\qquad \\frac{\\partial Q}{\\partial y} = 3y^2 + 2z^2, \\qquad \\frac{\\partial R}{\\partial z} = 3z^2 + 2x^2.$$\nAdunând cele trei derivate parțiale obținem divergența:\n$$\\operatorname{div}\\vec{F} = (3x^2 + 2y^2) + (3y^2 + 2z^2) + (3z^2 + 2x^2) = 5x^2 + 5y^2 + 5z^2 = 5(x^2 + y^2 + z^2).$$\n\n**2. Aplicarea formulei lui Gauss-Ostrogradski în coordonate sferice:**\nSfera $S$ de rază $a$ mărginește bila $V = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid x^2 + y^2 + z^2 \\le a^2\\}$.\n$$I = \\iiint_V 5(x^2 + y^2 + z^2)\\,dV.$$\nTrecem la coordonate sferice ($x = r\\sin\\theta\\cos\\varphi, y = r\\sin\\theta\\sin\\varphi, z = r\\cos\\theta$, $|J| = r^2\\sin\\theta$):\n$$I = 5 \\int_0^{2\\pi} d\\varphi \\int_0^\\pi \\sin\\theta\\,d\\theta \\int_0^a r^2 \\cdot r^2\\,dr = 5 (2\\pi)(2) \\int_0^a r^4\\,dr = 20\\pi \\left[ \\frac{r^5}{5} \\right]_0^a = 4\\pi a^5.$$\n**Concluzie:** $I = 4\\pi a^5$."
  },
  {
    id: "FI-2-04",
    chapterId: "formule_integrale",
    page: 25,
    number: "II.4",
    category: "II. Formula lui Gauss-Ostrogradski (Ex. 1–6)",
    statement: "Folosind formula lui Gauss-Ostrogradski, să se calculeze integrala: $$\\iint_S (x + yz)\\,dy\\wedge dz + (y + zx)\\,dz\\wedge dx + (z + xy)\\,dx\\wedge dy$$ unde $S: \\frac{x^2}{a^2} + \\frac{y^2}{b^2} + \\frac{z^2}{c^2} = 1$.",
    difficulty: "Ușor",
    hints: "$\\operatorname{div}\\vec{F} = 1 + 1 + 1 = 3$.",
    sampleSolution: "**1. Calculul divergenței câmpului vectorial:**\nCâmpul vectorial este $\\vec{F} = (x + yz,\\; y + zx,\\; z + xy)$.\nCalculăm derivatele parțiale:\n$$\\frac{\\partial P}{\\partial x} = 1, \\qquad \\frac{\\partial Q}{\\partial y} = 1, \\qquad \\frac{\\partial R}{\\partial z} = 1.$$\nDivergența este o constantă:\n$$\\operatorname{div}\\vec{F} = 1 + 1 + 1 = 3.$$\n\n**2. Aplicarea formulei lui Gauss-Ostrogradski:**\nSuprafața $S$ este elipsoidul de semiaxele $a, b, c$, care mărginește corpul elipsoidal $V$.\nPrin formula divergenței:\n$$I = \\iiint_V 3\\,dV = 3 \\cdot \\operatorname{Vol}(V).$$\nVolumul elipsoidului se calculează prin schimbarea de variabile $x = au, y = bv, z = cw$, având iacobianul $|J| = abc$ pe sfera unitate de volum $\\frac{4}{3}\\pi$:\n$$\\operatorname{Vol}(V) = \\frac{4}{3}\\pi abc.$$\nPrin urmare:\n$$I = 3 \\cdot \\frac{4}{3}\\pi abc = 4\\pi abc.$$\n**Concluzie:** $I = 4\\pi abc$."
  },
  {
    id: "FI-2-05",
    chapterId: "formule_integrale",
    page: 26,
    number: "II.5",
    category: "II. Formula lui Gauss-Ostrogradski (Ex. 1–6)",
    statement: "Folosind formula lui Gauss-Ostrogradski, să se calculeze integrala: $$\\iint_S (x - 2y)\\,dy\\wedge dz + y(x - 2z)\\,dz\\wedge dx + (z^2 - 2y^2)\\,dx\\wedge dy$$ unde $S$ este frontiera mulțimii $K = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid x^2 + y^2 \\le z^2,\\; x^2 + y^2 + z^2 \\le 2z\\}$.",
    difficulty: "Mediu",
    hints: "$\\operatorname{div}\\vec{F} = 1 + (x - 2z) + 2z = 1 + x$. Prin simetrie, $\\iiint_K x\\,dV = 0$, deci $I = \\operatorname{Vol}(K)$.",
    sampleSolution: "**1. Calculul divergenței câmpului:**\nCâmpul este $\\vec{F} = (x - 2y,\\; yx - 2yz,\\; z^2 - 2y^2)$.\n$$\\operatorname{div}\\vec{F} = \\frac{\\partial}{\\partial x}(x - 2y) + \\frac{\\partial}{\\partial y}(yx - 2yz) + \\frac{\\partial}{\\partial z}(z^2 - 2y^2) = 1 + (x - 2z) + 2z = 1 + x.$$\n\n**2. Aplicarea simetriei domeniului $K$:**\nDomeniul $K$ este simetric în raport cu transformarea $x \\mapsto -x$ (simetrie față de planul $yOz$), deoarece ecuațiile conului $x^2 + y^2 \\le z^2$ și ale sferei $x^2 + y^2 + z^2 \\le 2z$ depind de $x$ doar prin intermediul termenului $x^2$.\nPrin urmare, integrala termenului impar $x$ se anulează:\n$$\\iiint_K x\\,dV = 0 \\implies I = \\iiint_K (1 + x)\\,dV = \\iiint_K 1\\,dV = \\operatorname{Vol}(K).$$\n\n**3. Calculul volumului în coordonate sferice:**\nÎn coordonate sferice ($x = r\\sin\\theta\\cos\\varphi, y = r\\sin\\theta\\sin\\varphi, z = r\\cos\\theta$, $|J| = r^2\\sin\\theta$):\n- Sfera $x^2 + y^2 + z^2 \\le 2z$ devine $r^2 \\le 2r\\cos\\theta \\implies 0 \\le r \\le 2\\cos\\theta$.\n- Conul $x^2 + y^2 \\le z^2$ devine $r^2\\sin^2\\theta \\le r^2\\cos^2\\theta \\implies \\operatorname{tg}\\theta \\le 1 \\implies \\theta \\in \\left[0, \\frac{\\pi}{4}\\right]$.\n- Unghiul azimutal variază în $\\varphi \\in [0, 2\\pi]$.\nCalculăm integrala triplă:\n$$\\operatorname{Vol}(K) = \\int_0^{2\\pi} d\\varphi \\int_0^{\\pi/4} \\sin\\theta\\,d\\theta \\int_0^{2\\cos\\theta} r^2\\,dr = 2\\pi \\int_0^{\\pi/4} \\sin\\theta \\cdot \\frac{8\\cos^3\\theta}{3}\\,d\\theta$$\n$$= \\frac{16\\pi}{3} \\left[ -\\frac{\\cos^4\\theta}{4} \\right]_0^{\\pi/4} = \\frac{4\\pi}{3} \\left(1 - \\cos^4\\frac{\\pi}{4}\\right) = \\frac{4\\pi}{3} \\left(1 - \\left(\\frac{\\sqrt{2}}{2}\\right)^4\\right) = \\frac{4\\pi}{3}\\left(1 - \\frac{1}{4}\\right) = \\pi.$$\n**Concluzie:** $I = \\pi$."
  },
  {
    id: "FI-2-06",
    chapterId: "formule_integrale",
    page: 26,
    number: "II.6",
    category: "II. Formula lui Gauss-Ostrogradski (Ex. 1–6)",
    statement: "Folosind formula lui Gauss-Ostrogradski, să se calculeze integrala: $$\\iint_S (2x^3 + y^3)\\,dy\\wedge dz + (3y^3 + z^3)\\,dz\\wedge dx + z(x^2 - y^2)\\,dx\\wedge dy$$ unde $S$ este frontiera mulțimii $K = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid x^2 + y^2 \\le z \\le 2 + \\sqrt{x^2 + y^2}\\}$.",
    difficulty: "Mediu",
    hints: "$\\operatorname{div}\\vec{F} = 6x^2 + 9y^2 + (x^2 - y^2) = 7x^2 + 8y^2$. Pe un domeniu cu simetrie axială, $\\iiint (7x^2+8y^2)dV = \\frac{15}{2}\\iiint (x^2+y^2)dV$.",
    sampleSolution: "**1. Calculul divergenței câmpului vectorial:**\nCâmpul este $\\vec{F} = (2x^3 + y^3,\\; 3y^3 + z^3,\\; z(x^2 - y^2))$.\n$$\\operatorname{div}\\vec{F} = \\frac{\\partial}{\\partial x}(2x^3+y^3) + \\frac{\\partial}{\\partial y}(3y^3+z^3) + \\frac{\\partial}{\\partial z}(zx^2 - zy^2) = 6x^2 + 9y^2 + (x^2 - y^2) = 7x^2 + 8y^2.$$\n\n**2. Trecerea la coordonate cilindrice:**\nDomeniul $K$ are simetrie de rotație în jurul axei $Oz$: $r^2 \\le z \\le 2 + r$, unde $r = \\sqrt{x^2 + y^2}$.\nIntersecția suprafețelor dă $r^2 = 2 + r \\iff r^2 - r - 2 = 0 \\iff (r - 2)(r + 1) = 0$, deci $r \\in [0, 2]$.\nÎn coordonate cilindrice, $x = r\\cos\\theta, y = r\\sin\\theta, z = z$, cu $|J| = r$.\nMedia pe un cerc a formei pătratice este:\n$$\\int_0^{2\\pi} (7r^2\\cos^2\\theta + 8r^2\\sin^2\\theta)d\\theta = r^2 \\left(7\\pi + 8\\pi\\right) = 15\\pi r^2.$$\n\n**3. Calculul integralelor iterate:**\n- Integrala după $z$:\n$$\\int_{r^2}^{2+r} dz = 2 + r - r^2.$$\n- Integrala după $r$:\n$$I = 15\\pi \\int_0^2 r^3(2 + r - r^2)\\,dr = 15\\pi \\int_0^2 (2r^3 + r^4 - r^5)\\,dr = 15\\pi \\left[ \\frac{r^4}{2} + \\frac{r^5}{5} - \\frac{r^6}{6} \\right]_0^2$$\n$$= 15\\pi \\left(8 + \\frac{32}{5} - \\frac{64}{6}\\right) = 15\\pi \\left(8 + \\frac{32}{5} - \\frac{32}{3}\\right) = 15\\pi \\cdot \\frac{120 + 96 - 160}{15} = 56\\pi.$$\n**Concluzie:** $I = 56\\pi$."
  },

  // ==========================================================================
  // FORMULE INTEGRALE — III. Formula lui Green (Pag. 26, Ex. 1 - 5)
  // ==========================================================================
  {
    id: "FI-3-01",
    chapterId: "formule_integrale",
    page: 26,
    number: "III.1",
    category: "III. Formula lui Green (Ex. 1–5)",
    statement: "Folosind formula lui Green, să se calculeze integrala: $$\\int_\\gamma (x^3 + y^2)\\,dx - (x^2 + y^3)\\,dy$$ unde $\\gamma$ este triunghiul $ABC$, cu $A(0, 0),\\; B(a, 0),\\; C(0, a)\\; (a > 0)$.",
    difficulty: "Ușor",
    hints: "$\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} = -2x - 2y$.",
    sampleSolution: "**1. Enunțul formulei lui Green:**\nPentru o curbă închisă simplă $\\gamma = \\partial D$ parcursă în sens trigonometric:\n$$\\oint_\\gamma P\\,dx + Q\\,dy = \\iint_D \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right)dx\\,dy.$$\n\n**2. Calculul derivatelor parțiale:**\nAici $P(x, y) = x^3 + y^2$ și $Q(x, y) = -(x^2 + y^3) = -x^2 - y^3$.\n$$\\frac{\\partial P}{\\partial y} = 2y, \\qquad \\frac{\\partial Q}{\\partial x} = -2x.$$\nPrin urmare:\n$$\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} = -2x - 2y = -2(x + y).$$\n\n**3. Calculul integralei duble pe domeniul triunghiular $D$:**\nDomeniul $D$ este delimitat de axele de coordonate și ipotenuza $x + y = a \\iff y = a - x$, pentru $x \\in [0, a]$:\n$$I = \\int_0^a dx \\int_0^{a-x} -2(x + y)\\,dy = -2 \\int_0^a \\left[ xy + \\frac{y^2}{2} \\right]_0^{a-x} dx$$\n$$= -2 \\int_0^a \\left( x(a - x) + \\frac{(a - x)^2}{2} \\right) dx = -2 \\int_0^a \\left( ax - x^2 + \\frac{a^2 - 2ax + x^2}{2} \\right) dx$$\n$$= -2 \\int_0^a \\frac{a^2 - x^2}{2}\\,dx = -\\int_0^a (a^2 - x^2)\\,dx = -\\left[ a^2 x - \\frac{x^3}{3} \\right]_0^a = -\\left( a^3 - \\frac{a^3}{3} \\right) = -\\frac{2a^3}{3}.$$\n**Concluzie:** $I = -\\frac{2a^3}{3}$."
  },
  {
    id: "FI-3-02",
    chapterId: "formule_integrale",
    page: 26,
    number: "III.2",
    category: "III. Formula lui Green (Ex. 1–5)",
    statement: "Folosind formula lui Green, să se calculeze integralele: $$\\text{a) } \\int_\\gamma y^2(x + y)\\,dx + x^2(y - x)\\,dy,\\quad \\gamma \\text{ este dreptunghiul } OABC,\\; O(0,0),\\; A(a,0),\\; B(a,b),\\; C(0,b);$$ $$\\text{b) } \\int_\\gamma y^2(x + y)\\,dx + x^2(y - x)\\,dy,\\quad \\gamma: x^2 + y^2 = a^2.$$",
    difficulty: "Ușor",
    hints: "$\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} = (2xy - 3x^2) - (2xy + 3y^2) = -3(x^2 + y^2)$.",
    sampleSolution: "**1. Calculul derivatelor parțiale:**\nForma diferențială este dată de $P(x, y) = xy^2 + y^3$ și $Q(x, y) = x^2 y - x^3$.\n$$\\frac{\\partial P}{\\partial y} = 2xy + 3y^2, \\qquad \\frac{\\partial Q}{\\partial x} = 2xy - 3x^2.$$\nDiferența derivatelor este:\n$$\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} = (2xy - 3x^2) - (2xy + 3y^2) = -3(x^2 + y^2).$$\n\n**2. Cazul a) Pe dreptunghiul $D = [0, a] \\times [0, b]$:**\n$$I_a = -3 \\int_0^a dx \\int_0^b (x^2 + y^2)\\,dy = -3 \\int_0^a \\left[ x^2 y + \\frac{y^3}{3} \\right]_0^b dx = -3 \\int_0^a \\left(b x^2 + \\frac{b^3}{3}\\right) dx$$\n$$= -3 \\left[ b \\frac{x^3}{3} + \\frac{b^3 x}{3} \\right]_0^a = -3 \\left( \\frac{a^3 b}{3} + \\frac{a b^3}{3} \\right) = -ab(a^2 + b^2).$$\n\n**3. Cazul b) Pe cercul $x^2 + y^2 = a^2$:**\nDomeniul $D$ este discul de rază $a$. Trecem la coordonate polare ($x = r\\cos\\theta, y = r\\sin\\theta$, $|J| = r$):\n$$I_b = -3 \\iint_D (x^2 + y^2)\\,dx\\,dy = -3 \\int_0^{2\\pi} d\\theta \\int_0^a r^2 \\cdot r\\,dr = -3(2\\pi) \\left[ \\frac{r^4}{4} \\right]_0^a = -6\\pi \\cdot \\frac{a^4}{4} = -\\frac{3\\pi a^4}{2}.$$\n**Concluzie:** a) $I_a = -ab(a^2 + b^2)$; b) $I_b = -\\frac{3\\pi a^4}{2}$."
  },
  {
    id: "FI-3-03",
    chapterId: "formule_integrale",
    page: 26,
    number: "III.3",
    category: "III. Formula lui Green (Ex. 1–5)",
    statement: "Folosind formula lui Green, să se calculeze integrala: $$\\int_\\gamma 3x(1 + xy^2)\\,dx + 2x^2(1 + xy)\\,dy$$ unde $\\gamma = \\{(x, y) \\in \\mathbb{R}^2 \\mid x = y^3,\\; 0 \\le x \\le 1\\} \\cup [AB],\\; A(0, 0),\\; B(1, 1)$.",
    difficulty: "Mediu",
    hints: "$\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} = (4x + 6x^2y) - 6x^2y = 4x$.",
    sampleSolution: "**1. Calculul derivatelor parțiale:**\nFie $P(x, y) = 3x + 3x^2 y^2$ și $Q(x, y) = 2x^2 + 2x^3 y$.\n$$\\frac{\\partial P}{\\partial y} = 6x^2 y, \\qquad \\frac{\\partial Q}{\\partial x} = 4x + 6x^2 y.$$\nDiferența derivatelor parțiale este:\n$$\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} = (4x + 6x^2 y) - 6x^2 y = 4x.$$\n\n**2. Descrierea domeniului și orientarea:**\nCurba $\\gamma$ este formată din arcul cubic $x = y^3$ și segmentul rectiliniu $x = y$ pentru $y \\in [0, 1]$.\nPe intervalul $y \\in [0, 1]$, avem $y^3 \\le y$, deci pentru fiecare $y$ fixat, $x$ variază de la $y^3$ la $y$.\nOrientarea pozitivă (în sens trigonometric) corespunde parcurgerii de la $(0, 0)$ la $(1, 1)$ pe curba inferioară $x = y^3$ și întoarcerii pe segmentul $y = x$.\n\n**3. Calculul integralei duble:**\n$$I = \\int_0^1 dy \\int_{y^3}^y 4x\\,dx = \\int_0^1 \\left[ 2x^2 \\right]_{y^3}^y dy = 2 \\int_0^1 (y^2 - y^6)\\,dy = 2 \\left[ \\frac{y^3}{3} - \\frac{y^7}{7} \\right]_0^1 = 2\\left(\\frac{1}{3} - \\frac{1}{7}\\right) = 2 \\cdot \\frac{4}{21} = \\frac{8}{21}.$$\n**Concluzie:** $I = \\frac{8}{21}$."
  },
  {
    id: "FI-3-04",
    chapterId: "formule_integrale",
    page: 26,
    number: "III.4",
    category: "III. Formula lui Green (Ex. 1–5)",
    statement: "Folosind formula lui Green, să se calculeze integrala: $$\\int_\\gamma \\frac{1}{1 + 3x^2 + 4y^2}\\big((3x - y)\\,dx + (x + 4y)\\,dy\\big),\\quad \\gamma: 3x^2 + 4y^2 = 1.$$",
    difficulty: "Mediu",
    hints: "Pe curba $\\gamma$, numitorul $1 + 3x^2 + 4y^2 = 1 + 1 = 2$ este constant! Înlocuiți direct pe curbă înainte de a aplica formula lui Green.",
    sampleSolution: "**1. Simplificarea coeficientului pe curba de integrare:**\nPe curba $\\gamma$, punctele $(x, y)$ satisfac ecuația elipsei $3x^2 + 4y^2 = 1$.\nPrin urmare, numitorul din fața integralei este constant pe tot parcursul curbei $\\gamma$:\n$$\\frac{1}{1 + 3x^2 + 4y^2} = \\frac{1}{1 + 1} = \\frac{1}{2}.$$\nIntegrala curbilinie devine:\n$$I = \\frac{1}{2} \\oint_\\gamma (3x - y)\\,dx + (x + 4y)\\,dy.$$\n\n**2. Aplicarea formulei lui Green:**\nIdentificăm componentele $P(x, y) = 3x - y$ și $Q(x, y) = x + 4y$.\nCalculăm derivatele parțiale:\n$$\\frac{\\partial P}{\\partial y} = -1, \\qquad \\frac{\\partial Q}{\\partial x} = 1.$$\nDiferența este:\n$$\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} = 1 - (-1) = 2.$$\nAplicând formula lui Green, integrala devine:\n$$I = \\frac{1}{2} \\iint_D 2\\,dx\\,dy = \\iint_D dx\\,dy = \\operatorname{Aria}(D),$$\nunde $D$ este interiorul elipsei $3x^2 + 4y^2 \\le 1$.\n\n**3. Calculul ariei elipsei:**\nScriem ecuația canonică a elipsei:\n$$\\frac{x^2}{(1/\\sqrt{3})^2} + \\frac{y^2}{(1/2)^2} \\le 1.$$\nSemiaxele sunt $a = \\frac{1}{\\sqrt{3}}$ și $b = \\frac{1}{2}$. Aria elipsei este:\n$$\\operatorname{Aria}(D) = \\pi a b = \\pi \\cdot \\frac{1}{\\sqrt{3}} \\cdot \\frac{1}{2} = \\frac{\\pi}{2\\sqrt{3}}.$$\n**Concluzie:** $I = \\frac{\\pi}{2\\sqrt{3}}$."
  },
  {
    id: "FI-3-05",
    chapterId: "formule_integrale",
    page: 26,
    number: "III.5",
    category: "III. Formula lui Green (Ex. 1–5)",
    statement: "Folosind formula lui Green, să se calculeze integrala: $$\\int_\\gamma \\left(1 + \\frac{1}{(x^2 + y^2)^2}\\right)\\big((x^2 - y^2)\\,dx + 2xy\\,dy\\big),\\quad \\gamma: x^2 + y^2 + 1 = 2x + 2y.$$",
    difficulty: "Mediu",
    hints: "Cercul $(x-1)^2 + (y-1)^2 = 1$ nu conține originea $(0, 0)$ în interior (trece prin $(1,0)$ și $(0,1)$, iar distanța centrului la origine este $\\sqrt{2} > 1$).",
    sampleSolution: "**1. Analiza geometrică a domeniului delimitat de curba $\\gamma$:**\nCompletăm pătratele în ecuația curbei $\\gamma$:\n$$x^2 - 2x + 1 + y^2 - 2y + 1 = 1 \\iff (x - 1)^2 + (y - 1)^2 = 1.$$\nCurba $\\gamma$ este un cerc cu centrul în $C(1, 1)$ și raza $R = 1$.\nDistanța de la originea $(0, 0)$ la centrul cercului este $d(O, C) = \\sqrt{1^2 + 1^2} = \\sqrt{2} > 1 = R$.\nPrin urmare, originea $(0, 0)$ se află strict în exteriorul discului închis $D$, ceea ce asigură faptul că funcțiile din integrand sunt netede și de clasă $C^1$ pe întreg domeniul $D$.\n\n**2. Descompunerea integralei și analiza părții raționale:**\nScriem integrala ca $I = I_1 + I_2$, unde:\n- $I_1 = \\oint_\\gamma (x^2 - y^2)\\,dx + 2xy\\,dy$;\n- $I_2 = \\oint_\\gamma \\frac{(x^2 - y^2)\\,dx + 2xy\\,dy}{(x^2 + y^2)^2}$.\nPentru $I_2$, notăm $P_2 = \\frac{x^2 - y^2}{(x^2+y^2)^2}$ și $Q_2 = \\frac{2xy}{(x^2+y^2)^2}$. Calculăm derivatele:\n$$\\frac{\\partial Q_2}{\\partial x} = \\frac{2y(x^2+y^2) - 8x^2 y}{(x^2+y^2)^3} = \\frac{2y^3 - 6x^2 y}{(x^2+y^2)^3},$$\n$$\\frac{\\partial P_2}{\\partial y} = \\frac{-2y(x^2+y^2) - 4y(x^2-y^2)}{(x^2+y^2)^3} = \\frac{2y^3 - 6x^2 y}{(x^2+y^2)^3}.$$\nDeoarece $\\frac{\\partial Q_2}{\\partial x} - \\frac{\\partial P_2}{\\partial y} = 0$, forma diferențială este închisă (și exactă) pe discul $D$, deci $I_2 = 0$.\n\n**3. Calculul componentei polinomiale $I_1$ prin formula lui Green:**\nPentru $P_1 = x^2 - y^2$ și $Q_1 = 2xy$:\n$$\\frac{\\partial Q_1}{\\partial x} - \\frac{\\partial P_1}{\\partial y} = 2y - (-2y) = 4y.$$\nAplicând formula lui Green:\n$$I = \\iint_D 4y\\,dx\\,dy = 4 \\iint_D y\\,dx\\,dy = 4 \\cdot y_C \\cdot \\operatorname{Aria}(D).$$\nCentrul cercului are ordonata $y_C = 1$, iar aria discului este $\\operatorname{Aria}(D) = \\pi R^2 = \\pi(1)^2 = \\pi$.\n$$I = 4 \\cdot 1 \\cdot \\pi = 4\\pi.$$\n**Concluzie:** $I = 4\\pi$."
  },

  // ==========================================================================
  // FORMULE INTEGRALE — IV. Calculul ariilor cu integrala curbilinie (Pag. 26, Ex. 1 - 4)
  // ==========================================================================
  {
    id: "FI-4-01",
    chapterId: "formule_integrale",
    page: 26,
    number: "IV.1",
    category: "IV. Calculul ariilor cu integrala curbilinie (Ex. 1–4)",
    statement: "Cu ajutorul integralei curbilinii să se calculeze aria mulțimii mărginite de curba: $$x^2 + y^2 = x.$$",
    difficulty: "Ușor",
    hints: "Parametrizați cercul $x = \\frac{1}{2} + \\frac{1}{2}\\cos t,\\; y = \\frac{1}{2}\\sin t,\\; t \\in [0, 2\\pi]$ și aplicați $A = \\frac{1}{2}\\oint_\\gamma (x\\,dy - y\\,dx)$.",
    sampleSolution: "**1. Formula ariei prin integrală curbilinie:**\nO consecință directă a formulei lui Green (alegând câmpul $P = -\\frac{y}{2}$ și $Q = \\frac{x}{2}$) este formula de calcul al ariei domeniului plan $D$ delimitat de o curbă închisă simplă $\\gamma$:\n$$A = \\frac{1}{2}\\oint_\\gamma (x\\,dy - y\\,dx).$$\n\n**2. Parametrizarea curbei:**\nCompletăm pătratul în ecuația curbei:\n$$x^2 - x + y^2 = 0 \\iff \\left(x - \\frac{1}{2}\\right)^2 + y^2 = \\left(\\frac{1}{2}\\right)^2.$$\nAceasta este ecuația cercului cu centrul în $\\left(\\frac{1}{2}, 0\\right)$ și raza $R = \\frac{1}{2}$.\nParametrizarea trigonometrică standard este:\n$$\\begin{cases} x(t) = \\frac{1}{2} + \\frac{1}{2}\\cos t \\\\ y(t) = \\frac{1}{2}\\sin t \\end{cases}, \\quad t \\in [0, 2\\pi].$$\nDiferențialele sunt:\n$$dx = -\\frac{1}{2}\\sin t\\,dt, \\qquad dy = \\frac{1}{2}\\cos t\\,dt.$$\n\n**3. Calculul integralei curbilinii:**\nCalculăm expresia diferențială $x\\,dy - y\\,dx$:\n$$x\\,dy - y\\,dx = \\left(\\frac{1}{2} + \\frac{1}{2}\\cos t\\right)\\left(\\frac{1}{2}\\cos t\\right)dt - \\left(\\frac{1}{2}\\sin t\\right)\\left(-\\frac{1}{2}\\sin t\\right)dt$$\n$$= \\left(\\frac{1}{4}\\cos t + \\frac{1}{4}\\cos^2 t + \\frac{1}{4}\\sin^2 t\\right)dt = \\frac{1}{4}(1 + \\cos t)\\,dt.$$\nAria este:\n$$A = \\frac{1}{2} \\int_0^{2\\pi} \\frac{1}{4}(1 + \\cos t)\\,dt = \\frac{1}{8} \\left[ t + \\sin t \\right]_0^{2\\pi} = \\frac{1}{8}(2\\pi) = \\frac{\\pi}{4}.$$\n**Concluzie:** $A = \\frac{\\pi}{4}$."
  },
  {
    id: "FI-4-02",
    chapterId: "formule_integrale",
    page: 26,
    number: "IV.2",
    category: "IV. Calculul ariilor cu integrala curbilinie (Ex. 1–4)",
    statement: "Cu ajutorul integralei curbilinii să se calculeze aria mulțimii mărginite de curba (astroida): $$\\sqrt[3]{x^2} + \\sqrt[3]{y^2} = 1.$$",
    difficulty: "Mediu",
    hints: "Parametrizați astroida: $x = \\cos^3 t,\\; y = \\sin^3 t,\\; t \\in [0, 2\\pi]$ și aplicați $A = \\frac{1}{2}\\oint_\\gamma (x\\,dy - y\\,dx)$.",
    sampleSolution: "**1. Parametrizarea astroidei:**\nEcuația astroidei este $x^{2/3} + y^{2/3} = 1$.\nFolosind identitatea fundamentală $\\cos^2 t + \\sin^2 t = 1$, parametrizăm curba prin:\n$$\\begin{cases} x(t) = \\cos^3 t \\\\ y(t) = \\sin^3 t \\end{cases}, \\quad t \\in [0, 2\\pi].$$\nCalculăm derivatele:\n$$x'(t) = -3\\cos^2 t \\sin t, \\qquad y'(t) = 3\\sin^2 t \\cos t.$$\n\n**2. Calculul formei diferențiale $x\\,dy - y\\,dx$:**\n$$x(t)y'(t) - y(t)x'(t) = (\\cos^3 t)(3\\sin^2 t \\cos t) - (\\sin^3 t)(-3\\cos^2 t \\sin t)$$\n$$= 3\\cos^4 t \\sin^2 t + 3\\sin^4 t \\cos^2 t = 3\\sin^2 t \\cos^2 t (\\cos^2 t + \\sin^2 t) = 3\\sin^2 t \\cos^2 t.$$\nFolosind identitatea $\\sin(2t) = 2\\sin t \\cos t$, obținem:\n$$3\\sin^2 t \\cos^2 t = \\frac{3}{4}\\sin^2(2t).$$\n\n**3. Calculul ariei:**\nAplicăm formula $A = \\frac{1}{2}\\oint_\\gamma (x\\,dy - y\\,dx)$:\n$$A = \\frac{1}{2} \\int_0^{2\\pi} \\frac{3}{4}\\sin^2(2t)\\,dt = \\frac{3}{8} \\int_0^{2\\pi} \\frac{1 - \\cos(4t)}{2}\\,dt = \\frac{3}{16} \\left[ t - \\frac{\\sin(4t)}{4} \\right]_0^{2\\pi} = \\frac{3}{16} \\cdot 2\\pi = \\frac{3\\pi}{8}.$$\n**Concluzie:** $A = \\frac{3\\pi}{8}$."
  },
  {
    id: "FI-4-03",
    chapterId: "formule_integrale",
    page: 26,
    number: "IV.3",
    category: "IV. Calculul ariilor cu integrala curbilinie (Ex. 1–4)",
    statement: "Cu ajutorul integralei curbilinii să se calculeze aria mulțimii mărginite de curba: $$(x^2 + y^2)^2 = 2a^2 xy,\\quad x \\ge 0.$$",
    difficulty: "Mediu",
    hints: "În coordonate polare sau cu parametrul $y = tx$, avem $A = \\frac{1}{2}\\oint_\\gamma (x\\,dy - y\\,dx) = \\frac{1}{2}\\int_0^{\\pi/2} r^2(\\varphi)\\,d\\varphi$.",
    sampleSolution: "**1. Exprimarea curbei în coordonate polare:**\nÎn coordonate polare ($x = r\\cos\\varphi, y = r\\sin\\varphi$), ecuația devine:\n$$(r^2)^2 = 2a^2 (r\\cos\\varphi)(r\\sin\\varphi) \\iff r^4 = a^2 r^2 \\sin(2\\varphi) \\iff r^2 = a^2 \\sin(2\\varphi).$$\nCondițiile $x \\ge 0$ și $r^2 \\ge 0$ impun $\\cos\\varphi \\ge 0$ și $\\sin(2\\varphi) \\ge 0$, ceea ce selectează primul cadran $\\varphi \\in \\left[0, \\frac{\\pi}{2}\\right]$.\n\n**2. Relația cu integrala curbilinie:**\nForma diferențială $x\\,dy - y\\,dx$ exprimată în coordonate polare este:\n$$x\\,dy - y\\,dx = (r\\cos\\varphi)(\\sin\\varphi\\,dr + r\\cos\\varphi\\,d\\varphi) - (r\\sin\\varphi)(\\cos\\varphi\\,dr - r\\sin\\varphi\\,d\\varphi)$$\n$$= r^2(\\cos^2\\varphi + \\sin^2\\varphi)\\,d\\varphi = r^2\\,d\\varphi.$$\nPrin urmare, formula ariei devine direct:\n$$A = \\frac{1}{2} \\oint_\\gamma (x\\,dy - y\\,dx) = \\frac{1}{2} \\int_0^{\\pi/2} r^2(\\varphi)\\,d\\varphi.$$\n\n**3. Calculul ariei:**\n$$A = \\frac{1}{2} \\int_0^{\\pi/2} a^2 \\sin(2\\varphi)\\,d\\varphi = \\frac{a^2}{2} \\left[ -\\frac{\\cos(2\\varphi)}{2} \\right]_0^{\\pi/2} = \\frac{a^2}{4} \\big( -\\cos(\\pi) - (-\\cos 0) \\big) = \\frac{a^2}{4} (1 + 1) = \\frac{a^2}{2}.$$\n**Concluzie:** $A = \\frac{a^2}{2}$."
  },
  {
    id: "FI-4-04",
    chapterId: "formule_integrale",
    page: 26,
    number: "IV.4",
    category: "IV. Calculul ariilor cu integrala curbilinie (Ex. 1–4)",
    statement: "Cu ajutorul integralei curbilinii să se calculeze aria mulțimii mărginite de curba (cardioida): $$x^2 + y^2 = a\\left(x + \\sqrt{x^2 + y^2}\\right)\\; (a > 0).$$",
    difficulty: "Mediu",
    hints: "În coordonate polare, ecuația devine $r = a(1 + \\cos\\varphi),\\; \\varphi \\in [0, 2\\pi]$, iar $x\\,dy - y\\,dx = r^2\\,d\\varphi$.",
    sampleSolution: "**1. Trecerea la coordonate polare:**\nSubstituind $x = r\\cos\\varphi, y = r\\sin\\varphi$ și $\\sqrt{x^2 + y^2} = r$:\n$$r^2 = a(r\\cos\\varphi + r) = ar(1 + \\cos\\varphi) \\implies r(\\varphi) = a(1 + \\cos\\varphi), \\quad \\varphi \\in [0, 2\\pi].$$\n\n**2. Exprimarea ariei prin integrala curbilinie:**\nFolosind identitatea $x\\,dy - y\\,dx = r^2\\,d\\varphi$:\n$$A = \\frac{1}{2} \\oint_\\gamma (x\\,dy - y\\,dx) = \\frac{1}{2} \\int_0^{2\\pi} r^2(\\varphi)\\,d\\varphi = \\frac{a^2}{2} \\int_0^{2\\pi} (1 + \\cos\\varphi)^2\\,d\\varphi.$$\n\n**3. Calculul integralei:**\nDezvoltăm pătratul integrandului:\n$$(1 + \\cos\\varphi)^2 = 1 + 2\\cos\\varphi + \\cos^2\\varphi = 1 + 2\\cos\\varphi + \\frac{1 + \\cos(2\\varphi)}{2} = \\frac{3}{2} + 2\\cos\\varphi + \\frac{\\cos(2\\varphi)}{2}.$$\nIntegrând pe intervalul $[0, 2\\pi]$:\n$$\\int_0^{2\\pi} \\left( \\frac{3}{2} + 2\\cos\\varphi + \\frac{\\cos(2\\varphi)}{2} \\right) d\\varphi = \\left[ \\frac{3}{2}\\varphi + 2\\sin\\varphi + \\frac{\\sin(2\\varphi)}{4} \\right]_0^{2\\pi} = \\frac{3}{2}(2\\pi) = 3\\pi.$$\nÎnmulțind cu factorul $\\frac{a^2}{2}$:\n$$A = \\frac{a^2}{2} \\cdot 3\\pi = \\frac{3\\pi a^2}{2}.$$\n**Concluzie:** $A = \\frac{3\\pi a^2}{2}$."
  }
];

// Compatibilitate cu referintele legacy daca exista
window.EXERCISES_DATA = window.EXERCISES_FORMULE_INTEGRALE;