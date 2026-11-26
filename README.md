# Ghid Analiza Matematica
> **Culegere Completa de Analiza Matematica, Caiet Interactiv de Rezolvari & Laborator Grafic 2D/3D**

O aplicatie educationala moderna, offline-first si complet bilingva (Romana / Engleza), conceputa pentru studentii facultatilor tehnice si de matematica.

---

## Functionalitati Principale

* **443 de Exercitii Rezolvate & Structurate**:
  * Serii numerice (criterii de comparatie, raport, radacina, Raabe-Duhamel, logaritm, Dirichlet, Abel, Leibniz)
  * Siruri si serii de functii (convergenta punctuala si uniforma)
  * Serii de puteri si dezvoltari Taylor / Maclaurin
  * Calcul diferential pentru functii de mai multe variabile (continuitate, derivate partiale, diferentiabilitate)
  * Puncte de extrem local si extreme conditionate (multiplicatori Lagrange)
  * Functii definite implicit
  * Integrale improprii si functiile speciale Euler ($\Gamma$ si $\mathrm{B}$)
  * Integrale curbilinii (speta I si speta a II-a)
  * Integrale triple si de suprafata
  * Formulele fundamentale de calcul integral (Green, Stokes, Gauss-Ostrogradski)

* **100% Bilingv (Romana / Engleza)**:
  * Comutare instantanee cu un singur click intre limba romana si engleza matematica.
  * Toate cele 443 de enunturi, capitolele, teoriile si filtrele sunt traduse complet.

* **Caiet Interactiv de Rezolvari**:
  * **Editor vizual de formule matematice**: scriere directa de fractii, radicali, puteri, indici, sume si integrale fara a fi nevoie de cunostinte de cod LaTeX.
  * **Panza de schite / desen**: creion, radiera proportionala, mod ecran complet.
  * **Atasare poze/scanari de caiet**: incarcare fisiere sau lipire directa din clipboard (`Ctrl + V`).

* **Laborator Grafic Interactiv 2D & 3D**:
  * Reprezentari grafice dinamice pentru convergenta seriilor, polinoame Taylor si aproximari.
  * Suprafete 3D interactive cu rotire libera in spatiu (drag cu mouse-ul sau touch pe telefon).

* **Generator de Test / Simulare Bilet de Examen**:
  * Generare automata de bilete de examen cu numar configurabil de subiecte si capitole selectabile.
  * Buton de imprimare directa pentru simulare pe hartie.

* **Compatibilitate Universala & Mod Telefon**:
  * Interfata adaptiva pentru orice rezolutie: telefoane mobile (320px-480px), tablete/iPad, laptopuri (1366x768), monitoare Full HD, 2K si 4K.
  * Server local incorporat pentru utilizare direct de pe telefon prin reteaua Wi-Fi (`Porneste_Pe_Telefon.bat`).
  * Suport PWA (Progressive Web App) pentru instalare pe ecranul principal.

---

## Cum se porneste aplicatia

### Pe Windows:
* **Pornire directa**: Dublu-click pe `Ghid Analiza Matematica.exe` sau `start.bat`.
* **Instalare cu scurtatura unica pe Desktop**: Dublu-click pe `Instaleaza_sau_Actualizeaza.bat`.
* **Pornire pe telefon**: Dublu-click pe `Porneste_Pe_Telefon.bat` si scaneaza codul QR afisat sau introdu adresa in browserul telefonului.

### Pe macOS:
* Deschide terminalul sau da dublu-click pe `run-mac.command`.

### Pe Linux:
* Ruleaza in terminal:
  ```bash
  chmod +x run-linux.sh
  ./run-linux.sh
  ```

---

## Tehnologii Utilizate

* **Frontend**: HTML5, CSS3, JavaScript modern (ES6+), Tailwind CSS
* **Redare Matematica**: [KaTeX](https://katex.org/) (redare vectoriala ultra-rapida si clara)
* **Desktop Wrapper**: C# .NET cu Microsoft WebView2 (performanta Chromium nativa)
* **Telefon / Retea Locala**: Mini-server HTTP multi-threaded scris in C#
* **Stocare date**: LocalStorage / IndexedDB (100% offline, fara date transmise pe servere externe)
