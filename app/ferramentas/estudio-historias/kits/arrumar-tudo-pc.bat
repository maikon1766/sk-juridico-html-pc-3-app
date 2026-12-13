@echo off
chcp 65001 >nul
title Arrumar tudo - SK Juridico
rem 🧰 ARRUMAR TUDO — computador — SK Jurídico. Dê dois cliques. NÃO APAGA NADA.
powershell -NoProfile -ExecutionPolicy Bypass -Command "$s=[IO.File]::ReadAllText('%~f0'); $i=$s.LastIndexOf('#PS_COMECA'); iex $s.Substring($i)"
echo.
pause
exit /b
#PS_COMECA
$ErrorActionPreference = 'Continue'
$rel = Join-Path $env:USERPROFILE 'Downloads\relatorio-arrumar-tudo.txt'
"=== Arrumar tudo - $(Get-Date) ===" | Set-Content $rel -Encoding UTF8
function Log($t) { Write-Host $t; Add-Content $rel $t -Encoding UTF8 }
function Tem($c) { [bool](Get-Command $c -ErrorAction SilentlyContinue) }
function Recarregar { $env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User') }

Log ''; Log '1) ESPACO E MEMORIA'
$d = Get-PSDrive C; Log ("   Espaco livre no C: {0:N1} GB" -f ($d.Free/1GB))
$os = Get-CimInstance Win32_OperatingSystem; Log ("   Memoria livre: {0:N1} GB de {1:N1} GB" -f ($os.FreePhysicalMemory/1MB), ($os.TotalVisibleMemorySize/1MB))
if ($d.Free -lt 5GB) { Log '   AVISO: pouco espaco no C (menos de 5 GB). O Ollama pode falhar por isso.' }

Log ''; Log '2) PROGRAMAS (instala so o que falta)'
$wg = Tem 'winget'
function Precisa($cmd, $id, $nome) {
  if (Tem $cmd) { Log "   OK  $nome ja esta instalado"; return }
  if (-not $wg) { Log "   X   $nome falta e o winget nao existe: instale $nome pelo site"; return }
  Log "   ... instalando $nome"
  winget install -e --id $id --accept-package-agreements --accept-source-agreements --silent | Out-Null
  Recarregar
  if (Tem $cmd) { Log "   OK  $nome instalado" } else { Log "   X   nao consegui instalar $nome (feche e abra de novo este programa)" }
}
Precisa 'ollama' 'Ollama.Ollama' 'Ollama'
Precisa 'python' 'Python.Python.3.12' 'Python'
Precisa 'node' 'OpenJS.NodeJS.LTS' 'Node.js'
if (Tem 'python') {
  python -c "import edge_tts" 2>$null; if ($LASTEXITCODE -eq 0) { Log '   OK  edge-tts (voz Francisco) ja esta instalado' } else { Log '   ... instalando edge-tts'; python -m pip install -U edge-tts *>> $rel; Log '   edge-tts: feito' }
  if (Tem 'uv') { Log '   OK  uv ja esta instalado' } else { Log '   ... instalando uv'; python -m pip install -U uv *>> $rel; Log '   uv: feito' }
}
if (Tem 'npm') { if (Tem 'pnpm') { Log '   OK  pnpm ja esta instalado' } else { Log '   ... instalando pnpm'; npm install -g pnpm *>> $rel; Log '   pnpm: feito' } }

Log ''; Log '3) PROGRAMINHA DA VOZ FRANCISCO'
$voz = Join-Path $env:USERPROFILE 'voz-francisco.py'
if (Test-Path $voz) { Log "   OK  $voz existe" } else {
$conteudo = @'
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
🗣 Voz Francisco — servidorzinho de voz GRÁTIS (a mesma voz do jurídico antigo).

Usa o leitor de voz do Microsoft Edge (pacote edge-tts), que é grátis e não pede chave.
Os seus apps (Assistente Jurídico, Meu Chat…) mandam o texto para cá e recebem o áudio.

COMO LIGAR
  No celular (Termux), uma vez só:
      pkg install python
      pip install edge-tts
  Depois, sempre que quiser a voz:
      python voz-francisco.py

  No computador (Windows), uma vez só: instale o Python (python.org, marque "Add to PATH") e rode
      pip install edge-tts
  Depois:
      python voz-francisco.py

  Deixe a janela aberta. No app: ⚙️ Config → Voz → "Francisco (grátis)" → 🧪 Testar.

Precisa de internet (a voz é feita no servidor da Microsoft). Só aceita pedidos deste aparelho.
"""
import asyncio, json, sys, threading
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs

PORTA = 7790
VOZ_PADRAO = "pt-BR-FranciscoNeural"
RESERVAS = ["pt-BR-AntonioNeural", "pt-BR-FranciscaNeural", "pt-BR-ThalitaNeural"]

try:
    import edge_tts
except ImportError:
    print("\n⚠ Falta o pacote da voz. Rode antes:\n    pip install edge-tts\n")
    sys.exit(1)

_vozes = None


async def _listar():
    global _vozes
    if _vozes is None:
        todas = await edge_tts.list_voices()
        _vozes = [v["ShortName"] for v in todas if v.get("Locale", "").startswith("pt-")]
    return _vozes


async def _falar(texto, voz, velocidade, tom):
    tentativas = [voz] + [v for v in RESERVAS if v != voz]
    ultimo = None
    for v in tentativas:
        try:
            com = edge_tts.Communicate(texto, v, rate=velocidade, pitch=tom)
            partes = []
            async for pedaco in com.stream():
                if pedaco["type"] == "audio":
                    partes.append(pedaco["data"])
            if partes:
                return b"".join(partes), v
        except Exception as e:  # voz que não existe, internet caiu…
            ultimo = e
    raise RuntimeError("não consegui gerar a voz: %s" % ultimo)


class Voz(BaseHTTPRequestHandler):
    def _cabecalhos(self, codigo, tipo):
        self.send_response(codigo)
        self.send_header("Content-Type", tipo)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()

    def do_OPTIONS(self):
        self._cabecalhos(204, "text/plain")

    def _json(self, codigo, obj):
        self._cabecalhos(codigo, "application/json; charset=utf-8")
        self.wfile.write(json.dumps(obj, ensure_ascii=False).encode("utf-8"))

    def _pedido(self):
        u = urlparse(self.path)
        q = {k: v[0] for k, v in parse_qs(u.query).items()}
        if self.command == "POST":
            n = int(self.headers.get("Content-Length") or 0)
            if n:
                try:
                    q.update(json.loads(self.rfile.read(n).decode("utf-8")))
                except Exception:
                    pass
        return u.path, q

    def do_GET(self):
        self._tratar()

    def do_POST(self):
        self._tratar()

    def _tratar(self):
        caminho, q = self._pedido()
        try:
            if caminho in ("/", "/ping"):
                return self._json(200, {"ok": True, "app": "voz-francisco", "versao": 1, "voz": VOZ_PADRAO})
            if caminho == "/vozes":
                return self._json(200, {"vozes": asyncio.run(_listar())})
            if caminho == "/falar":
                texto = (q.get("texto") or "").strip()[:3000]
                if not texto:
                    return self._json(400, {"erro": "sem texto"})
                audio, usada = asyncio.run(_falar(texto, q.get("voz") or VOZ_PADRAO, q.get("velocidade") or "+15%", q.get("tom") or "-5Hz"))
                self._cabecalhos(200, "audio/mpeg")
                self.wfile.write(audio)
                return
            self._json(404, {"erro": "não existe"})
        except Exception as e:
            self._json(500, {"erro": str(e)})

    def log_message(self, *a):
        pass  # sem poluir a tela


if __name__ == "__main__":
    srv = ThreadingHTTPServer(("127.0.0.1", PORTA), Voz)
    print("🗣 Voz Francisco ligada em http://127.0.0.1:%d" % PORTA)
    print("   Deixe esta janela aberta. Para desligar: Ctrl+C.")
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        print("\nDesligada.")
'@
[IO.File]::WriteAllText($voz, $conteudo); Log "   OK  $voz foi recriado (tinha sido apagado)" }

Log ''; Log '4) OLLAMA'
if (Tem 'ollama') {
  Log ("   versao: " + (ollama --version 2>&1 | Select-Object -Last 1))
  Get-Process ollama*, 'ollama app' -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
  Start-Sleep 2
  $env:OLLAMA_ORIGINS='*'; $env:OLLAMA_NUM_PARALLEL='1'; $env:OLLAMA_MAX_LOADED_MODELS='1'
  [Environment]::SetEnvironmentVariable('OLLAMA_ORIGINS','*','User')
  Start-Process ollama -ArgumentList 'serve' -WindowStyle Minimized
  Start-Sleep 5
  $mods = @(ollama list 2>$null | Select-Object -Skip 1 | ForEach-Object { ($_ -split '\s+')[0] } | Where-Object { $_ })
  if ($mods.Count -eq 0) { Log '   Nenhum modelo. Baixando um leve (qwen2.5:1.5b)...'; ollama pull qwen2.5:1.5b *>> $rel; $mods = @('qwen2.5:1.5b') }
  $bom = ''
  foreach ($m in $mods) {
    Log "   ... testando $m"
    $r = (ollama run $m 'Responda so: ok' 2>&1 | Out-String).Trim()
    if ($r -match 'error|terminated|failed') { Log "   X   $m : $r" } else { Log "   OK  $m FUNCIONA"; if (-not $bom) { $bom = $m } }
    ollama stop $m 2>$null | Out-Null
  }
  if ($bom) { Log "   >>> Use no juridico o modelo: $bom  (Config -> Ollama)" } else { Log '   X   Nenhum modelo funcionou. Reinstale o Ollama (ollama.com) - os modelos nao se perdem.' }
  $lg = Join-Path $env:LOCALAPPDATA 'Ollama\server.log'
  if (Test-Path $lg) { Add-Content $rel '--- ultimas linhas do servidor:'; Get-Content $lg -Tail 20 | Add-Content $rel }
}

Log ''; Log '5) VOZ FRANCISCO'
if (Tem 'python') {
  Start-Process python -ArgumentList "`"$voz`"" -WindowStyle Minimized
  Start-Sleep 4
  try { Invoke-WebRequest 'http://127.0.0.1:7790/ping' -UseBasicParsing -TimeoutSec 5 | Out-Null; Log '   OK  Voz Francisco ligada' } catch { Log '   X   Voz Francisco nao ligou' }
}
Log ''; Log 'PRONTO. Ollama e voz ficaram ligados (janelas minimizadas). Pode voltar para o app.'
Log "Relatorio: $rel  (mande para o Claude se algo deu X)"
