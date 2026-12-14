<#
.SYNOPSIS
  Checa os videos, mostra o que mudou, faz o commit e envia para o GitHub (branch main).
  Lembre de anotar a mudanca no CHANGELOG.md antes.

.EXAMPLE
  .\scripts\publicar.ps1 -Mensagem "Adiciona MMV 10"
#>
param(
    [Parameter(Mandatory)] [string]$Mensagem,
    [switch]$Sim   # pula a pergunta de confirmacao (para uso por IA, so depois de aprovado pelo dono)
)
$ErrorActionPreference = 'Stop'
. "$PSScriptRoot\_ferramentas.ps1"
$git = Find-Tool 'git'

& "$PSScriptRoot\checar-videos.ps1"
if ($LASTEXITCODE -ne 0) { throw 'Corrija os problemas acima antes de publicar.' }

Push-Location $Raiz
try {
    & $git add -A
    $mud = & $git status --short
    if (-not $mud) { 'Nada para publicar.'; return }
    "`n== Vai subir =="; $mud
    if (-not ($mud -match 'CHANGELOG.md')) { Write-Warning 'O CHANGELOG.md nao mudou. Anote a mudanca la antes.' }

    $resp = if ($Sim) { 's' } else { Read-Host "`nPublicar no GitHub? (s/n)" }
    if ($resp -ne 's') { & $git reset -q; 'Cancelado. Nada foi enviado.'; return }

    & $git commit -q -m $Mensagem
    & $git push
    if ($LASTEXITCODE -ne 0) { throw 'O push falhou. Veja "Problemas comuns" em docs\COMO-FAZER.md.' }
    'Publicado.'
} finally { Pop-Location }
