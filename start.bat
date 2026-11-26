@echo off
title Ghid Analiza Matematica Launcher
cd /d "%~dp0"
if exist "Ghid Analiza Matematica.exe" (
    start "" "Ghid Analiza Matematica.exe"
) else (
    call "Instaleaza_sau_Actualizeaza.bat"
)
exit
