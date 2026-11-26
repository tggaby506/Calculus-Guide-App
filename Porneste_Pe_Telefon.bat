@echo off
title Conectare Telefon - Ghid Analiza Matematica
cd /d "%~dp0"
echo ===============================================================================
echo     Pornire server local pentru conectarea telefonului (iOS / Android)
echo ===============================================================================
echo.
if exist "PhoneServer.exe" (
    "PhoneServer.exe"
) else (
    echo Compilare rapida modul server...
    C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe /target:exe /out:"PhoneServer.exe" "PhoneServer.cs" >nul 2>&1
    "PhoneServer.exe"
)
pause
