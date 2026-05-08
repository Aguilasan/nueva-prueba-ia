@echo off
title Lanzador Dashboard ESAL
echo Iniciando Servidor Next.js (Antigravity)...
cd /d "%~dp0"
powershell -ExecutionPolicy Bypass -Command "npm run dev"
pause
