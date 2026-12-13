#!/data/data/com.termux/files/usr/bin/bash
# 🦙 Diagnóstico e conserto do Ollama no celular (Termux) — SK Jurídico
# Como usar:  bash ~/storage/downloads/consertar-ollama-termux.sh
# Ele: 1) mostra versão, modelos, memória e espaço; 2) desliga o Ollama travado;
#      3) liga de novo com memória de conversa pequena (cabe no celular); 4) testa; 5) guarda tudo num relatório.
REL=~/storage/downloads/relatorio-ollama.txt
[ -d ~/storage/downloads ] || REL=~/relatorio-ollama.txt
{
echo "=== Relatório do Ollama — $(date) ==="
echo "--- versão";  ollama --version 2>&1
echo "--- modelos"; ollama list 2>&1
echo "--- memória (MB)"; free -m 2>/dev/null || head -3 /proc/meminfo
echo "--- espaço";  df -h "$HOME" | tail -1
} > "$REL"
cat "$REL"
echo; echo ">>> Desligando o Ollama que estiver aberto…"
pkill -f "ollama serve" 2>/dev/null; sleep 2
echo ">>> Ligando de novo com memória pequena (4096) e um modelo por vez…"
export OLLAMA_ORIGINS='*' OLLAMA_CONTEXT_LENGTH=4096 OLLAMA_NUM_PARALLEL=1 OLLAMA_MAX_LOADED_MODELS=1
nohup ollama serve > ~/ollama-servidor.log 2>&1 &
sleep 4
MOD=$(ollama list 2>/dev/null | awk 'NR>1{print $1}' | head -1)
if [ -z "$MOD" ]; then
  echo ">>> Nenhum modelo instalado. Baixando um leve (qwen2.5:1.5b)…"; ollama pull qwen2.5:1.5b; MOD=qwen2.5:1.5b
fi
echo ">>> Testando o modelo $MOD (a 1ª vez demora)…"
{ echo "--- teste com $MOD"; timeout 180 ollama run "$MOD" "Responda só: ok" 2>&1 | tail -5
  echo "--- últimas linhas do servidor"; tail -25 ~/ollama-servidor.log; } | tee -a "$REL"
echo; echo "✅ Relatório salvo em: $REL  (mande para o Claude se continuar com erro)"
echo "O Ollama ficou LIGADO por trás. Pode voltar para o app."
