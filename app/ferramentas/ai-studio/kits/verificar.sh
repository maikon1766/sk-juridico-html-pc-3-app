# 🧰 Verificar e instalar o que falta (Termux) — feito pelo Mini SK / Laboratório
# Só instala o que FALTA. Não apaga nada. Registro completo em ~/instalar.log
export DEBIAN_FRONTEND=noninteractive
termux-wake-lock 2>/dev/null
LOG=~/instalar.log; : > "$LOG"
OK=""; FALTOU=""; ATUALIZOU=0
tem() { command -v "$1" >/dev/null 2>&1; }
atualizar() { [ "$ATUALIZOU" = 1 ] && return; echo "⏳ Atualizando a lista de programas do Termux (1ª vez demora)…"; yes | pkg update -y >>"$LOG" 2>&1; ATUALIZOU=1; }
programa() { # nome comando pacote
  if tem "$2"; then echo "✅ $1"; OK="$OK $1"; return; fi
  atualizar; echo "⏳ Instalando $1… (espere, pode levar alguns minutos)"
  pkg install -y -o Dpkg::Options::=--force-confold $3 >>"$LOG" 2>&1
  if tem "$2"; then echo "✅ $1 (instalei agora)"; OK="$OK $1"; else echo "❌ $1 não instalou (veja ~/instalar.log)"; FALTOU="$FALTOU $1"; fi
}
modulo() { # nome modulo_python pacote_pip
  tem python || { echo "❌ $1 (precisa do Python primeiro)"; FALTOU="$FALTOU $1"; return; }
  if python -c "import $2" 2>/dev/null; then echo "✅ $1"; OK="$OK $1"; return; fi
  echo "⏳ Instalando $1 no Python…"
  pip install $3 >>"$LOG" 2>&1
  if python -c "import $2" 2>/dev/null; then echo "✅ $1 (instalei agora)"; OK="$OK $1"; else echo "❌ $1 não instalou (veja ~/instalar.log)"; FALTOU="$FALTOU $1"; fi
}
echo ""
echo "🧰 Verificando o que falta no Termux…"
echo "-----------------------------------"
programa "Node.js (npm, npx)" node nodejs-lts
programa "Python" python python
programa "Git" git git
programa "Java 17" java openjdk-17
programa "curl" curl curl
programa "zip" zip zip
programa "unzip" unzip unzip
modulo "Flask (servidor Python)" flask flask
modulo "Voz Francisco (edge-tts)" edge_tts edge-tts
modulo "requests" requests requests
echo "-----------------------------------"
tem node && echo "Node $(node -v) · npm $(npm -v 2>/dev/null)"
tem python && python --version
tem java && java -version 2>&1 | grep -i version | head -1
if [ -z "$FALTOU" ]; then echo "✅ PRONTO: está tudo instalado."; else echo "❌ Ficou faltando:$FALTOU"; echo "   Mande para a IA as últimas linhas de: tail -40 ~/instalar.log"; fi
[ -d ~/storage/shared ] || echo "💡 Para o Termux ver as pastas do celular: termux-setup-storage (e toque em Permitir)."
