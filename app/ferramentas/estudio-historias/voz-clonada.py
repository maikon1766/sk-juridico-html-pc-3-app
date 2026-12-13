# -*- coding: utf-8 -*-
"""
🧬 VOZ CLONADA — a SUA voz falando qualquer texto (no computador).

Você grava uma amostra de ~40 segundos no Estúdio de Histórias (aba 🎙️ Voz → 🧬 Minha voz clonada),
o app manda a amostra para cá e, depois, qualquer texto sai com a sua voz, em PORTUGUÊS.

Motor: Chatterbox Multilingual (licença MIT: pode usar no YouTube, inclusive canal monetizado).
Se ele não estiver instalado e o XTTS-v2 (Coqui) estiver, usa o XTTS — atenção: a licença do XTTS
NÃO permite uso comercial (canal monetizado).

COMO INSTALAR (uma vez só, no Windows) — ou use o instalar-voz-clonada.bat que faz isso sozinho:
  1) Instale o Python 3.11 (python.org) marcando "Add python.exe to PATH".
  2) No Prompt de Comando:   pip install chatterbox-tts
COMO USAR:
  python voz-clonada.py      (deixe a janela aberta; a primeira vez baixa o modelo, ~2 GB, e demora)

Só aceita pedidos deste computador. A amostra fica nesta pasta (amostra.wav) — não vai para a internet.
É lento sem placa de vídeo: conte ~1 a 3 minutos por cena curta no processador.
"""
import io, json, os, re, sys, threading, wave
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler

PORTA = 7791
PASTA = os.path.dirname(os.path.abspath(__file__))
AMOSTRA = os.path.join(PASTA, "amostra.wav")
_trava = threading.Lock()
_motor = {"nome": None, "modelo": None, "erro": None}

def carregar():
    if _motor["modelo"] is not None:
        return
    erros = []
    try:
        import torch  # noqa
        from chatterbox.mtl_tts import ChatterboxMultilingualTTS
        disp = "cuda" if torch.cuda.is_available() else "cpu"
        print("Carregando o Chatterbox (" + disp + ")… da primeira vez baixa ~2 GB, aguarde.")
        _motor["modelo"] = ChatterboxMultilingualTTS.from_pretrained(device=disp)
        _motor["nome"] = "chatterbox"
        return
    except Exception as e:
        erros.append("Chatterbox: " + str(e))
    try:
        os.environ.setdefault("COQUI_TOS_AGREED", "1")
        from TTS.api import TTS
        print("Carregando o XTTS-v2… (uso NÃO comercial)")
        _motor["modelo"] = TTS("tts_models/multilingual/multi-dataset/xtts_v2")
        _motor["nome"] = "xtts"
        return
    except Exception as e:
        erros.append("XTTS: " + str(e))
    _motor["erro"] = " | ".join(erros)
    raise RuntimeError("Nenhum motor de clonagem instalado. Rode: pip install chatterbox-tts  (" + _motor["erro"][:300] + ")")

def partes(texto):
    # frases de até ~240 letras (o motor fica melhor com pedaços curtos)
    frases = re.split(r"(?<=[.!?…])\s+", texto.strip())
    out, cur = [], ""
    for f in frases:
        if len(cur) + len(f) < 240:
            cur = (cur + " " + f).strip()
        else:
            if cur: out.append(cur)
            cur = f
    if cur: out.append(cur)
    return out or [texto]

def falar(texto):
    if not os.path.exists(AMOSTRA):
        raise RuntimeError("Ainda não tem amostra da sua voz. No Estúdio: 🎙️ Voz → 🧬 Minha voz clonada → gravar a amostra.")
    with _trava:
        carregar()
        import numpy as np
        pedacos, taxa = [], 24000
        for p in partes(texto):
            if _motor["nome"] == "chatterbox":
                wav = _motor["modelo"].generate(p, language_id="pt", audio_prompt_path=AMOSTRA)
                taxa = _motor["modelo"].sr
                a = wav.squeeze().detach().cpu().numpy()
            else:
                a = np.array(_motor["modelo"].tts(text=p, speaker_wav=AMOSTRA, language="pt"), dtype="float32")
                taxa = 24000
            pedacos.append(a); pedacos.append(np.zeros(int(taxa * 0.25), dtype="float32"))
        tudo = np.concatenate(pedacos)
        tudo = np.clip(tudo, -1, 1)
        buf = io.BytesIO()
        with wave.open(buf, "wb") as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(int(taxa))
            w.writeframes((tudo * 32767).astype("<i2").tobytes())
        return buf.getvalue()

class Voz(BaseHTTPRequestHandler):
    def cab(self, codigo, tipo="application/json; charset=utf-8"):
        self.send_response(codigo)
        self.send_header("Content-Type", tipo)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.end_headers()
    def json(self, codigo, obj):
        self.cab(codigo); self.wfile.write(json.dumps(obj, ensure_ascii=False).encode("utf-8"))
    def do_OPTIONS(self):
        self.cab(204)
    def do_GET(self):
        if self.path.startswith("/ping") or self.path == "/":
            return self.json(200, {"ok": True, "app": "voz-clonada", "amostra": os.path.exists(AMOSTRA), "motor": _motor["nome"], "erro": _motor["erro"]})
        if self.path.startswith("/amostra") and os.path.exists(AMOSTRA):
            self.cab(200, "audio/wav"); self.wfile.write(open(AMOSTRA, "rb").read()); return
        self.json(404, {"erro": "não existe"})
    def do_POST(self):
        try:
            n = int(self.headers.get("Content-Length", "0"))
            if n > 30_000_000: return self.json(413, {"erro": "arquivo grande demais"})
            corpo = self.rfile.read(n)
            if self.path.startswith("/amostra"):
                if corpo[:4] != b"RIFF": return self.json(400, {"erro": "mande um WAV"})
                open(AMOSTRA, "wb").write(corpo)
                print("  amostra da voz guardada (" + str(len(corpo) // 1024) + " KB)")
                return self.json(200, {"ok": True})
            if self.path.startswith("/falar"):
                d = json.loads(corpo.decode("utf-8") or "{}")
                texto = str(d.get("texto", "")).strip()[:4000]
                if not texto: return self.json(400, {"erro": "sem texto"})
                print("  falando:", texto[:60])
                audio = falar(texto)
                self.cab(200, "audio/wav"); self.wfile.write(audio); return
            self.json(404, {"erro": "não existe"})
        except Exception as e:
            print("  ERRO:", e)
            self.json(500, {"erro": str(e)})
    def log_message(self, *a):
        pass

if __name__ == "__main__":
    print("🧬 Voz clonada LIGADA em http://127.0.0.1:%d — deixe esta janela aberta." % PORTA)
    print("   Amostra da voz: " + ("ok" if os.path.exists(AMOSTRA) else "ainda não gravada (grave no Estúdio)"))
    ThreadingHTTPServer(("127.0.0.1", PORTA), Voz).serve_forever()
