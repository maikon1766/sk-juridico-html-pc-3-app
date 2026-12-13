#!/data/data/com.termux/files/usr/bin/bash
# 🧰 ARRUMAR TUDO — celular (Termux) — SK Jurídico
# Como usar:  bash ~/storage/downloads/arrumar-tudo-termux.sh
# Verifica o que falta, instala só o que falta, testa o Ollama modelo por modelo,
# liga o Ollama e a voz Francisco, e salva um relatório na pasta Downloads.
# NÃO APAGA NADA (nem modelos, nem arquivos).
[ -d ~/storage/downloads ] || termux-setup-storage
sleep 1
REL=~/storage/downloads/relatorio-arrumar-tudo.txt
[ -d ~/storage/downloads ] || REL=~/relatorio-arrumar-tudo.txt
log(){ echo "$@" | tee -a "$REL"; }
echo "=== Arrumar tudo — $(date) ===" > "$REL"

log ""; log "1) ESPAÇO E MEMÓRIA"
LIVRE_MB=$(df -m "$HOME" | awk 'NR==2{print $4}')
log "   Espaço livre: ${LIVRE_MB} MB"
free -m 2>/dev/null | tee -a "$REL"
if [ "${LIVRE_MB:-0}" -lt 1500 ]; then
  log "   ⚠️ POUCO ESPAÇO (menos de 1,5 GB). O Ollama pode 'morrer' por isso."
  log "   👉 Libere espaço no celular (fotos/vídeos/apps) antes de usar modelos."
fi

log ""; log "2) PROGRAMAS (instala só o que falta)"
pkg update -y >/dev/null 2>&1
precisa(){ command -v "$1" >/dev/null 2>&1 && log "   ✅ $1 já está instalado" || { log "   ⬇ instalando $2…"; pkg install -y "$2" >>"$REL" 2>&1 && log "   ✅ $2 instalado" || log "   ❌ não consegui instalar $2"; }; }
precisa python python
precisa ollama ollama
precisa node nodejs
precisa ttyd ttyd
precisa uv uv
command -v pnpm >/dev/null 2>&1 && log "   ✅ pnpm já está instalado" || { log "   ⬇ instalando pnpm…"; npm install -g pnpm >>"$REL" 2>&1 && log "   ✅ pnpm instalado" || log "   ❌ não consegui instalar pnpm"; }
python -c "import edge_tts" 2>/dev/null && log "   ✅ edge-tts (voz Francisco) já está instalado" || { log "   ⬇ instalando edge-tts…"; pip install edge-tts >>"$REL" 2>&1 || pip install --break-system-packages edge-tts >>"$REL" 2>&1; python -c "import edge_tts" 2>/dev/null && log "   ✅ edge-tts instalado" || log "   ❌ não consegui instalar edge-tts"; }

log ""; log "3) PROGRAMINHA DA VOZ FRANCISCO"
if [ -f ~/voz-francisco.py ]; then log "   ✅ ~/voz-francisco.py existe"; else
cat > ~/voz-francisco.py <<'EOF_VOZ'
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
EOF_VOZ
log "   ✅ ~/voz-francisco.py foi recriado (tinha sido apagado)"; fi

log ""; log "4) OLLAMA"
log "   versão: $(ollama --version 2>&1 | tail -1)"
pkill -f "ollama serve" 2>/dev/null; sleep 2
ligar(){ OLLAMA_ORIGINS='*' OLLAMA_NUM_PARALLEL=1 OLLAMA_MAX_LOADED_MODELS=1 nohup ollama serve > ~/ollama-servidor.log 2>&1 & sleep 5; }
ligar
MODS=$(ollama list 2>/dev/null | awk 'NR>1{print $1}')
if [ -z "$MODS" ]; then
  log "   Nenhum modelo instalado."
  if [ "${LIVRE_MB:-0}" -gt 1500 ]; then log "   ⬇ baixando um leve (qwen2.5:1.5b)…"; ollama pull qwen2.5:1.5b >>"$REL" 2>&1; MODS=qwen2.5:1.5b
  else log "   ❌ Sem espaço para baixar um modelo. Libere espaço e rode de novo."; fi
fi
testar(){ BOM=""; for M in $MODS; do
  log "   ⏳ testando $M…"
  R=$(timeout 180 ollama run "$M" "Responda só: ok" 2>&1 | tail -2)
  if echo "$R" | grep -qi "error\|terminated\|failed"; then log "   ❌ $M: $R"; else log "   ✅ $M FUNCIONA"; [ -z "$BOM" ] && BOM=$M; fi
  ollama stop "$M" >/dev/null 2>&1
done; }
testar
if [ -z "$BOM" ] && [ -n "$MODS" ]; then
  log "   Nenhum modelo funcionou. Reinstalando o Ollama (os modelos NÃO são apagados)…"
  pkill -f "ollama serve"; sleep 2
  pkg reinstall -y ollama >>"$REL" 2>&1
  ligar; testar
fi
if [ -n "$BOM" ]; then log "   👉 Use no jurídico o modelo: $BOM  (⚙️ Config → Ollama)"; else log "   ❌ Ainda sem modelo funcionando. Veja o fim do relatório."; fi
log "   --- últimas linhas do servidor:"; tail -20 ~/ollama-servidor.log >> "$REL"

log ""; log "5) VOZ FRANCISCO"
pkill -f voz-francisco.py 2>/dev/null
nohup python ~/voz-francisco.py > ~/voz-francisco.log 2>&1 & sleep 3
curl -s http://127.0.0.1:7790/ping >/dev/null 2>&1 && log "   ✅ Voz Francisco ligada" || log "   ❌ Voz Francisco não ligou (veja ~/voz-francisco.log)"

log ""; log "✅ PRONTO. Ollama e voz ficaram LIGADOS por trás. Pode voltar para o app."
log "Relatório: $REL  (mande para o Claude se algo deu ❌)"
