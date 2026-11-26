# 📐 Ghid Analiză Matematică
> **Culegere Completă de Analiză Matematică, Caiet Interactiv de Rezolvări & Laborator Grafic 2D/3D**

O aplicație educațională modernă, offline-first și complet bilingvă (Română / Engleză), concepută pentru studenții facultăților tehnice și de matematică.

---

## 🚀 Funcționalități Principale

* **443 de Exerciții Rezolvate & Structurate**:
  * Serii numerice (criterii de comparație, raport, rădăcină, Raabe-Duhamel, logaritm, Dirichlet, Abel, Leibniz)
  * Șiruri și serii de funcții (convergență punctuală și uniformă)
  * Serii de puteri și dezvoltări Taylor / Maclaurin
  * Calcul diferențial pentru funcții de mai multe variabile (continuitate, derivate parțiale, diferențiabilitate)
  * Puncte de extrem local și extreme condiționate (multiplicatori Lagrange)
  * Funcții definite implicit
  * Integrale improprii și funcțiile speciale Euler ($\Gamma$ și $\mathrm{B}$)
  * Integrale curbilinii (speța I și speța a II-a)
  * Integrale triple și de suprafață
  * Formulele fundamentale de calcul integral (Green, Stokes, Gauss-Ostrogradski)

* **🌐 100% Bilingv (Română 🇷🇴 / Engleză 🇬🇧)**:
  * Comutare instantanee cu un singur click între limba română și engleza matematică.
  * Toate cele 443 de enunțuri, capitolele, teoriile și filtrele sunt traduse complet.

* **✍️ Caiet Interactiv de Rezolvări**:
  * **Editor vizual de formule matematice**: scriere directă de fracții, radicali, puteri, indici, sume și integrale fără a fi nevoie de cunoștințe de cod LaTeX.
  * **Pânză de schițe / desen**: creion, radieră proporțională, mod ecran complet.
  * **Atașare poze/scanări de caiet**: încărcare fișiere sau lipire directă din clipboard (`Ctrl + V`).

* **🎓 Laborator Grafic Interactiv 2D & 3D**:
  * Reprezentări grafice dinamice pentru convergența seriilor, polinoame Taylor și aproximări.
  * Suprafețe 3D interactive cu rotire liberă în spațiu (drag cu mouse-ul sau touch pe telefon).

* **🎯 Generator de Test / Simulare Bilet de Examen**:
  * Generare automată de bilete de examen cu număr configurabil de subiecte și capitole selectabile.
  * Buton de imprimare directă pentru simulare pe hârtie.

* **📱 Compatibilitate Universală & Mod Telefon**:
  * Interfață adaptivă pentru orice rezoluție: telefoane mobile (320px–480px), tablete/iPad, laptopuri (1366x768), monitoare Full HD, 2K și 4K.
  * Server local încorporat pentru utilizare direct de pe telefon prin rețeaua Wi-Fi (`Porneste_Pe_Telefon.bat`).
  * Suport PWA (Progressive Web App) pentru instalare pe ecranul principal.

---

## 💻 Cum se pornește aplicația

### Pe Windows:
* **Pornire directă**: Dublu-click pe `Ghid Analiza Matematica.exe` sau `start.bat`.
* **Instalare cu scurtătură unică pe Desktop**: Dublu-click pe `Instaleaza_sau_Actualizeaza.bat`.
* **Pornire pe telefon**: Dublu-click pe `Porneste_Pe_Telefon.bat` și scanează codul QR afișat sau introdu adresa în browserul telefonului.

### Pe macOS:
* Deschide terminalul sau dă dublu-click pe `run-mac.command`.

### Pe Linux:
* Rulează în terminal:
  ```bash
  chmod +x run-linux.sh
  ./run-linux.sh
  ```

---

## 🛠️ Tehnologii Utilizate

* **Frontend**: HTML5, CSS3, JavaScript modern (ES6+), Tailwind CSS
* **Redare Matematică**: [KaTeX](https://katex.org/) (redare vectorială ultra-rapidă și clară)
* **Desktop Wrapper**: C# .NET cu Microsoft WebView2 (performanță Chromium nativă)
* **Telefon / Rețea Locală**: Mini-server HTTP multi-threaded scris în C#
* **Stocare date**: LocalStorage / IndexedDB (100% offline, fără date transmise pe servere externe)
