@echo off
setlocal enabledelayedexpansion
title Ghid Analiza Matematica - Instalare & Actualizare Automata
chcp 65001 >nul

echo ===============================================================================
echo     GHID ANALIZĂ MATEMATICĂ — INSTALARE & ACTUALIZARE AUTOMATĂ
echo ===============================================================================
echo.

:: 1. Inchidere instanta curenta daca aplicatia este deschisa
echo [*] Se verifica daca aplicatia ruleaza...
taskkill /F /IM "Ghid Analiza Matematica.exe" >nul 2>&1
timeout /t 1 /nobreak >nul

:: 2. Directorul canonic de instalare fixa pe calculator
set "TARGET_DIR=%LOCALAPPDATA%\Programs\GhidAnalizaMatematica"
set "SOURCE_DIR=%~dp0"

:: Eliminam backslash-ul final din SOURCE_DIR daca exista
if "%SOURCE_DIR:~-1%"=="\" set "SOURCE_DIR=%SOURCE_DIR:~0,-1%"

if exist "%TARGET_DIR%\Ghid Analiza Matematica.exe" (
    echo [+] Versiune existenta detectata in:
    echo     "%TARGET_DIR%"
    echo [*] Se efectueaza actualizarea in-place (fara duplicate)...
) else (
    echo [*] Se instaleaza aplicatia pentru prima data in:
    echo     "%TARGET_DIR%"
    mkdir "%TARGET_DIR%" >nul 2>&1
)

:: 3. Copiere fisiere noi (pastrand datele personale din .app_profile intacte)
echo [*] Se copiaza fisierele aplicatiei noi...
robocopy "%SOURCE_DIR%" "%TARGET_DIR%" /E /XD ".app_profile" /XF "*.zip" "Instaleaza_sau_Actualizeaza.bat" /NJH /NJS /NDL /NC /NS >nul

:: 4. Creare sau actualizare scurtatura unica pe Desktop
echo [*] Se actualizeaza scurtatura de pe Desktop...
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$ws = New-Object -ComObject WScript.Shell; " ^
  "$desktop = [Environment]::GetFolderPath('Desktop'); " ^
  "$s = $ws.CreateShortcut((Join-Path $desktop 'Ghid Analiză Matematică.lnk')); " ^
  "$s.TargetPath = (Join-Path $env:LOCALAPPDATA 'Programs\GhidAnalizaMatematica\Ghid Analiza Matematica.exe'); " ^
  "$s.WorkingDirectory = (Join-Path $env:LOCALAPPDATA 'Programs\GhidAnalizaMatematica'); " ^
  "$s.IconLocation = (Join-Path $env:LOCALAPPDATA 'Programs\GhidAnalizaMatematica\app.ico'); " ^
  "$s.Description = 'Ghid Analiză Matematică - Culegere Interactivă & Caiet de Rezolvări'; " ^
  "$s.Save()" >nul 2>&1

:: 5. Creare scurtatura in Meniul Start
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$ws = New-Object -ComObject WScript.Shell; " ^
  "$startMenu = [Environment]::GetFolderPath('Programs'); " ^
  "$s = $ws.CreateShortcut((Join-Path $startMenu 'Ghid Analiză Matematică.lnk')); " ^
  "$s.TargetPath = (Join-Path $env:LOCALAPPDATA 'Programs\GhidAnalizaMatematica\Ghid Analiza Matematica.exe'); " ^
  "$s.WorkingDirectory = (Join-Path $env:LOCALAPPDATA 'Programs\GhidAnalizaMatematica'); " ^
  "$s.IconLocation = (Join-Path $env:LOCALAPPDATA 'Programs\GhidAnalizaMatematica\app.ico'); " ^
  "$s.Save()" >nul 2>&1

echo.
echo ===============================================================================
echo  [V] ACTUALIZARE EFECTUATĂ CU SUCCES!
echo.
echo  • Toate rezolvările, desenele și progresul tău au fost păstrate intacte!
echo  • Aplicația a fost actualizată la cea mai recentă versiune.
echo  • O singură pictogramă există acum pe Desktop și în Meniul Start.
echo ===============================================================================
echo.
echo Se porneste aplicatia actualizata...
timeout /t 1 /nobreak >nul
start "" "%TARGET_DIR%\Ghid Analiza Matematica.exe"
exit /b 0
