@echo off
chcp 65001 >nul
echo === Voz clonada do Estudio de Historias ===
where python >nul 2>nul
if errorlevel 1 (
  echo.
  echo Falta o Python. Abrindo a pagina para baixar: instale o Python 3.11 e MARQUE "Add python.exe to PATH".
  start https://www.python.org/downloads/release/python-3119/
  pause
  exit /b
)
echo Conferindo o motor de clonagem (da primeira vez instala, demora alguns minutos)...
python -c "import chatterbox" 2>nul || python -m pip install chatterbox-tts
echo.
echo Ligando a voz clonada... deixe esta janela aberta.
cd /d "%~dp0"
python voz-clonada.py
pause
