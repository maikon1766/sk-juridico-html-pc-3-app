@echo off
chcp 65001 >nul
title Faxina - SK Juridico
rem 🧹 FAXINA — computador. Mostra o que ocupa espaço, acha repetidos e instaladores velhos. Só apaga se você digitar CONFIRMO.
powershell -NoProfile -ExecutionPolicy Bypass -Command "$s=[IO.File]::ReadAllText('%~f0'); $i=$s.LastIndexOf('#PS_COMECA'); iex $s.Substring($i)"
echo.
pause
exit /b
#PS_COMECA
$ErrorActionPreference = 'SilentlyContinue'
$U = $env:USERPROFILE
$rel = Join-Path $U 'Downloads\relatorio-faxina.txt'
"=== Faxina - $(Get-Date) ===" | Set-Content $rel -Encoding UTF8
function Log($t) { Write-Host $t; Add-Content $rel $t -Encoding UTF8 }
function Livre { [math]::Round((Get-PSDrive C).Free/1MB) }
$antes = Livre; Log "Espaco livre no C: $antes MB"

Log ''; Log '1) O QUE MAIS OCUPA ESPACO (pastas do seu usuario)'
Get-ChildItem $U -Directory -Force | ForEach-Object { $t = (Get-ChildItem $_.FullName -Recurse -File -Force -ErrorAction SilentlyContinue | Measure-Object Length -Sum).Sum; [pscustomobject]@{N=$_.FullName; M=[math]::Round($t/1MB)} } | Sort-Object M -Descending | Select-Object -First 12 | ForEach-Object { Log ("   {0} MB  {1}" -f $_.M, $_.N) }
if (Get-Command ollama) { Log '   Modelos do Ollama:'; ollama list | ForEach-Object { Log "   $_" } }

Log ''; Log '2) LIMPEZA SEGURA (cache e arquivos temporarios, que voltam sozinhos)'
$caches = @($env:TEMP, (Join-Path $env:LOCALAPPDATA 'npm-cache'), (Join-Path $env:LOCALAPPDATA 'pip\Cache'))
$mc = 0; foreach ($c in $caches) { if (Test-Path $c) { $mc += (Get-ChildItem $c -Recurse -File -Force | Measure-Object Length -Sum).Sum } }
Log ("   cache que pode sair: {0} MB" -f [math]::Round($mc/1MB))

Log ''; Log '3) ARQUIVOS REPETIDOS (mesmo conteudo, maiores que 100 KB) em Downloads, Documentos, Area de Trabalho, Imagens, Videos, Musicas'
$pastas = 'Downloads','Documents','Desktop','Pictures','Videos','Music' | ForEach-Object { Join-Path $U $_ } | Where-Object { Test-Path $_ }
$arqs = $pastas | ForEach-Object { Get-ChildItem $_ -Recurse -File -Force } | Where-Object { $_.Length -gt 100KB }
$apagar = New-Object System.Collections.ArrayList; $tot = 0
$arqs | Group-Object Length | Where-Object Count -gt 1 | ForEach-Object {
  $_.Group | ForEach-Object { [pscustomobject]@{F=$_; H=(Get-FileHash $_.FullName -Algorithm MD5).Hash} } | Group-Object H | Where-Object Count -gt 1 | ForEach-Object {
    $g = $_.Group | Sort-Object { $_.F.CreationTime }; $fica = $g[0].F.FullName
    $g | Select-Object -Skip 1 | ForEach-Object { [void]$apagar.Add($_.F.FullName); $tot += $_.F.Length; Log "   REPETIDO: $($_.F.FullName)  (copia de: $fica)" }
  }
}
Log ("   Repetidos: {0} arquivos, {1} MB" -f $apagar.Count, [math]::Round($tot/1MB))

Log ''; Log '4) INSTALADORES VELHOS em Downloads (fica so o mais novo de cada app)'
$vistos = @{}
Get-ChildItem (Join-Path $U 'Downloads') -Filter 'Instalador-*.html' -File | Sort-Object LastWriteTime -Descending | ForEach-Object {
  $b = $_.Name -replace '( ?\(\d+\))?\.html$','' -replace '-\d+(-\d+)*(-[A-Za-z])?$','' -replace '-[\d.]+$',''
  if ($vistos.ContainsKey($b)) { if (-not $apagar.Contains($_.FullName)) { [void]$apagar.Add($_.FullName); Log "   VELHO: $($_.Name)" } } else { $vistos[$b] = 1 }
}

Log ''; Log ("RESUMO: {0} MB de cache + {1} arquivos repetidos/velhos." -f [math]::Round($mc/1MB), $apagar.Count)
if ($apagar.Count -eq 0 -and $mc -lt 5MB) { Log 'Nada para limpar.'; return }
Write-Host ''; $r = Read-Host 'Para APAGAR o cache e esses arquivos (fica 1 copia de cada), digite CONFIRMO. Para sair sem apagar, so aperte Enter'
if ($r -ne 'CONFIRMO') { Log 'Sai sem apagar nada. A lista esta no relatorio.'; return }
foreach ($c in $caches) { if (Test-Path $c) { Get-ChildItem $c -Force | Remove-Item -Recurse -Force } }
foreach ($f in $apagar) { if (Test-Path -LiteralPath $f) { Remove-Item -LiteralPath $f -Force; Add-Content $rel "   apagado: $f" -Encoding UTF8 } }
$depois = Livre
Log ''; Log "PRONTO. Espaco livre: antes $antes MB -> agora $depois MB (ganhou $($depois-$antes) MB)."
Log "Relatorio com tudo o que saiu: $rel"
