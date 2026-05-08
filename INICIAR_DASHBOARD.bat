@echo off
title Lanzador NinjaTerminal
echo Iniciando Servidor de Analisis Trading (Antigravity)...
cd /d "%~dp0"
powershell -ExecutionPolicy Bypass -Command "npm run dev"
pause
