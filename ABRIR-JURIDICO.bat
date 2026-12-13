@echo off
title SK Juridico
rem Abre o juridico como aplicativo, sem instalar nada e sem gerar executavel.
set "PAG=%~dp0app\index.html"
if not exist "%PAG%" (echo Nao achei a pasta app ao lado deste arquivo. Descompacte o zip inteiro. & pause & exit /b)
set "EDGE=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not exist "%EDGE%" set "EDGE=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
if exist "%EDGE%" (start "" "%EDGE%" --app="file:///%PAG:\=/%" & exit /b)
set "CHR=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not exist "%CHR%" set "CHR=%LocalAppData%\Google\Chrome\Application\chrome.exe"
if exist "%CHR%" (start "" "%CHR%" --app="file:///%PAG:\=/%" & exit /b)
start "" "%PAG%"
