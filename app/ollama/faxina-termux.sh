#!/data/data/com.termux/files/usr/bin/bash
# 🧹 FAXINA — celular (Termux) — SK Jurídico
# 1) MOSTRA o que ocupa espaço  2) ACHA arquivos repetidos e instaladores velhos  3) SÓ APAGA se você digitar CONFIRMO
# Sempre fica 1 cópia de cada arquivo repetido. A lista do que saiu fica em Downloads/relatorio-faxina.txt
[ -d ~/storage/shared ] || termux-setup-storage; sleep 1
R=~/storage/shared
REL=$R/Download/relatorio-faxina.txt; [ -d $R/Download ] || REL=~/relatorio-faxina.txt
log(){ echo "$@" | tee -a "$REL"; }
echo "=== Faxina — $(date) ===" > "$REL"
antes=$(df -m "$R" | awk 'NR==2{print $4}')
log "Espaço livre agora: ${antes} MB"

log ""; log "1) O QUE MAIS OCUPA ESPAÇO"
du -sm $R/* $R/Android/media/* ~ ~/.ollama 2>/dev/null | sort -rn | head -15 | while read m p; do log "   ${m} MB  $p"; done
command -v ollama >/dev/null && { log "   Modelos do Ollama:"; ollama list 2>/dev/null | tee -a "$REL"; }

log ""; log "2) LIMPEZA SEGURA (só coisas que voltam sozinhas: cache e restos de instalação)"
CACHE=$( (du -sm ~/.cache ~/../usr/var/cache/apt 2>/dev/null; du -sm ~/.npm/_cacache 2>/dev/null) | awk '{s+=$1}END{print s+0}')
log "   cache que pode sair: ${CACHE} MB"

log ""; log "3) ARQUIVOS REPETIDOS (mesmo conteúdo, maiores que 100 KB)"
TMP=~/.faxina; mkdir -p $TMP; : > $TMP/apagar.txt
find $R -path "$R/Android" -prune -o -type f -size +100k -printf '%s\t%p\n' 2>/dev/null | sort -n > $TMP/todos.txt
awk -F'\t' '{c[$1]++; l[NR]=$0; s[NR]=$1} END{for(i=1;i<=NR;i++) if(c[s[i]]>1) print l[i]}' $TMP/todos.txt | cut -f2 > $TMP/mesmotam.txt
TOT=0
if [ -s $TMP/mesmotam.txt ]; then
  tr '\n' '\0' < $TMP/mesmotam.txt | xargs -0 md5sum 2>/dev/null | sort > $TMP/md5.txt
  awk '{h=substr($0,1,32); f=substr($0,35); if(h in visto){print f "\t(cópia de: " visto[h] ")"} else visto[h]=f}' $TMP/md5.txt > $TMP/rep.txt
  while IFS=$'\t' read -r f orig; do t=$(stat -c %s "$f" 2>/dev/null); TOT=$((TOT+t)); echo "$f" >> $TMP/apagar.txt; log "   🔁 $f  $orig"; done < $TMP/rep.txt
fi
log "   Repetidos: $(wc -l < $TMP/apagar.txt) arquivos, $((TOT/1048576)) MB"

log ""; log "4) INSTALADORES VELHOS (fica só o mais novo de cada app)"
ls -t $R/Download/Instalador-*.html 2>/dev/null | while read f; do
  b=$(basename "$f" | sed -E 's/( ?\([0-9]+\))?\.html$//; s/-[0-9]+(-[0-9]+)*(-[A-Za-z])?$//; s/-[0-9.]+$//')
  if grep -qxF "$b" $TMP/bases.txt 2>/dev/null; then grep -qxF "$f" $TMP/apagar.txt || { echo "$f" >> $TMP/apagar.txt; log "   🗂 velho: $(basename "$f")"; }; else echo "$b" >> $TMP/bases.txt; fi
done; rm -f $TMP/bases.txt

N=$(wc -l < $TMP/apagar.txt)
log ""; log "RESUMO: ${CACHE} MB de cache + ${N} arquivos repetidos/velhos."
if [ "$N" -eq 0 ] && [ "${CACHE:-0}" -lt 5 ]; then log "Nada para limpar. ✅"; exit 0; fi
echo; echo "Para APAGAR o cache e esses arquivos (fica 1 cópia de cada), digite CONFIRMO e aperte Enter."
echo "Para sair sem apagar nada, só aperte Enter."
read -r R1
if [ "$R1" != "CONFIRMO" ]; then log "Saí sem apagar nada. A lista está no relatório."; exit 0; fi
pkg clean >/dev/null 2>&1; rm -rf ~/.cache/* 2>/dev/null; npm cache clean --force >/dev/null 2>&1; pip cache purge >/dev/null 2>&1
: > ~/ollama-servidor.log 2>/dev/null
while read -r f; do [ -f "$f" ] && rm -f -- "$f" && echo "   apagado: $f" >> "$REL"; done < $TMP/apagar.txt
depois=$(df -m "$R" | awk 'NR==2{print $4}')
log ""; log "✅ PRONTO. Espaço livre: antes ${antes} MB → agora ${depois} MB (ganhou $((depois-antes)) MB)."
log "Relatório com tudo o que saiu: $REL"
