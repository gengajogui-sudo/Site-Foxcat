<#
.SYNOPSIS
  Confere se o site esta pronto para publicar:
  - todo video em midia\ e H.264 + AAC e tem menos de 100 MB
  - todo video tem capa em midia\capas\
  - todo arquivo citado no index.html existe (com maiusculas e minusculas iguais)
  Termina com codigo 1 se achar problema.
#>
$ErrorActionPreference = 'Stop'
. "$PSScriptRoot\_ferramentas.ps1"
$problemas = 0

"== Videos =="
$ignorados = @()
$gi = Join-Path $Raiz '.gitignore'
if (Test-Path $gi) { $ignorados = Get-Content $gi | Where-Object { $_ -match '^midia/.+\.mp4$' } }

Get-ChildItem (Join-Path $Raiz 'midia') -Recurse -File -Include *.mp4, *.mov, *.mkv, *.webm | ForEach-Object {
    $rel = $_.FullName.Substring($Raiz.Length + 1).Replace('\', '/')
    if ($_.Extension -eq '.mov' -or $ignorados -contains $rel) { "  [ignorado] $rel (fora do Git)"; return }
    $i = Get-VideoInfo $_.FullName
    $ok = $true; $msg = @()
    if ($i.Video -ne 'h264') { $ok = $false; $msg += "codec $($i.Video), precisa ser h264" }
    if ($i.Audio -ne 'aac' -and $i.Audio -ne '-') { $ok = $false; $msg += "audio $($i.Audio), precisa ser aac" }
    if ($i.MB -ge 100) { $ok = $false; $msg += "$($i.MB) MB, passa de 100 MB" }
    $capa = Join-Path $Raiz ("midia\capas\" + $_.BaseName + '.jpg')
    if (-not (Test-Path $capa)) { $ok = $false; $msg += 'sem capa' }
    if ($ok) { "  [ok] $rel ($($i.MB) MB, {0:N0} s)" -f $i.Duracao }
    else { "  [ERRO] $rel -> " + ($msg -join '; '); $problemas++ }
}

"== Arquivos citados no index.html =="
$html = Get-Content (Join-Path $Raiz 'index.html') -Raw
$refs = [regex]::Matches($html, '(?:src|poster|href)="(midia/[^"]+)"') | ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique
foreach ($r in $refs) {
    $p = Join-Path $Raiz $r
    $existe = Test-Path $p
    if ($existe) {
        $real = (Get-Item $p).Name
        if ($real -cne (Split-Path $r -Leaf)) { "  [ERRO] $r -> no disco o nome e $real (o GitHub Pages diferencia maiusculas)"; $problemas++; continue }
        "  [ok] $r"
    } else { "  [ERRO] $r nao existe"; $problemas++ }
}

if ($problemas) { Write-Host "`n$problemas problema(s) encontrado(s)." -ForegroundColor Red; exit 1 }
Write-Host "`nTudo certo." -ForegroundColor Green
