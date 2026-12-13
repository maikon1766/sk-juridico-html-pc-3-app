@echo off
chcp 65001 >nul
rem 🧰 Verificar e instalar o que falta (Windows) — feito pelo Mini SK / Laboratório
rem Só instala o que FALTA, pelo winget (o instalador oficial do Windows). Não apaga nada.
set FALTOU=
set INSTALOU=
echo.
echo 🧰 Verificando o que falta no computador...
echo -----------------------------------
call :programa "Node.js (npm, npx)" node OpenJS.NodeJS.LTS
call :programa "Python" python Python.Python.3.12
call :programa "Git" git Git.Git
call :programa "Java 17" java EclipseAdoptium.Temurin.17.JDK
python --version >nul 2>nul && (
  python -c "import flask, edge_tts, requests" >nul 2>nul && (echo ✅ Flask, voz Francisco ^(edge-tts^) e requests) || (
    echo ⏳ Instalando Flask, edge-tts e requests no Python...
    python -m pip install --user flask edge-tts requests >nul 2>nul
    python -c "import flask, edge_tts, requests" >nul 2>nul && (echo ✅ Flask, edge-tts e requests ^(instalei agora^)) || (echo ❌ Os módulos do Python não instalaram & set FALTOU=1)
  )
)
echo -----------------------------------
if defined INSTALOU echo 🔁 Instalei programas novos: FECHE e ABRA o Mini SK ^(ou o Laboratório^) para o computador enxergar.
if defined FALTOU (echo ❌ Ficou faltando alguma coisa. Toque em 🤖 Perguntar à IA.) else (echo ✅ PRONTO: está tudo instalado.)
exit /b

:programa
%2 --version >nul 2>nul && (echo ✅ %~1 & exit /b)
if /i "%2"=="java" (java -version >nul 2>nul && (echo ✅ %~1 & exit /b))
where winget >nul 2>nul || (echo ❌ %~1 falta, e este Windows não tem o winget. Instale o "Instalador de Aplicativo" pela Microsoft Store. & set FALTOU=1 & exit /b)
echo ⏳ Instalando %~1... ^(se o Windows perguntar "Permitir alterações?", toque em Sim^)
winget install -e --id %3 --accept-source-agreements --accept-package-agreements --silent
if errorlevel 1 (echo ❌ %~1 não instalou & set FALTOU=1) else (echo ✅ %~1 ^(instalei agora^) & set INSTALOU=1)
exit /b
