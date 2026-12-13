@echo off
chcp 65001 >nul
set REL=%USERPROFILE%\Downloads\relatorio-ollama.txt
echo === Relatorio do Ollama - %DATE% %TIME% === > "%REL%"
echo --- versao >> "%REL%" & ollama --version >> "%REL%" 2>&1
echo --- modelos >> "%REL%" & ollama list >> "%REL%" 2>&1
echo --- carregados >> "%REL%" & ollama ps >> "%REL%" 2>&1
echo --- memoria >> "%REL%" & powershell -NoProfile -Command "Get-CimInstance Win32_OperatingSystem | ForEach-Object { \"Livre: {0:N0} MB de {1:N0} MB\" -f ($_.FreePhysicalMemory/1KB), ($_.TotalVisibleMemorySize/1KB) }" >> "%REL%" 2>&1
type "%REL%"
echo.
echo ^>^>^> Fechando o Ollama travado...
taskkill /f /im "ollama app.exe" >nul 2>&1
taskkill /f /im ollama.exe >nul 2>&1
timeout /t 2 >nul
echo ^>^>^> Configurando memoria pequena (4096) e um modelo por vez...
setx OLLAMA_CONTEXT_LENGTH 4096 >nul
setx OLLAMA_MAX_LOADED_MODELS 1 >nul
setx OLLAMA_NUM_PARALLEL 1 >nul
set OLLAMA_CONTEXT_LENGTH=4096
set OLLAMA_MAX_LOADED_MODELS=1
set OLLAMA_NUM_PARALLEL=1
echo ^>^>^> Ligando o Ollama de novo...
start "" /min ollama serve
timeout /t 5 >nul
for /f "skip=1 tokens=1" %%m in ('ollama list') do (set MOD=%%m& goto :achou)
:achou
if "%MOD%"=="" (echo Nenhum modelo. Baixando qwen2.5:1.5b... & ollama pull qwen2.5:1.5b & set MOD=qwen2.5:1.5b)
echo ^>^>^> Testando %MOD% (a 1a vez demora)...
echo --- teste com %MOD% >> "%REL%"
ollama run %MOD% "Responda so: ok" >> "%REL%" 2>&1
echo --- ultimas linhas do servidor >> "%REL%"
powershell -NoProfile -Command "Get-Content \"$env:LOCALAPPDATA\Ollama\server.log\" -Tail 30 -ErrorAction SilentlyContinue" >> "%REL%" 2>&1
type "%REL%"
echo.
echo Relatorio salvo em %REL% (mande para o Claude se continuar com erro).
pause
