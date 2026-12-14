<#
.SYNOPSIS
  Gera a capa (poster) de um video em midia\capas\<nome>.jpg, com 960 px de largura.
  Por padrao tira o quadro do meio do video. O comeco de todos os videos e a vinheta "Ethan_M.".

.EXAMPLE
  .\scripts\gerar-capa.ps1 -Video midia\mmv\mmv-10.mp4
.EXAMPLE
  .\scripts\gerar-capa.ps1 -Video midia\mmv\mmv-10.mp4 -Segundo 12
#>
param(
    [Parameter(Mandatory)] [string]$Video,
    [double]$Segundo = -1
)
$ErrorActionPreference = 'Stop'
. "$PSScriptRoot\_ferramentas.ps1"
$ff = Find-Tool 'ffmpeg'

if (-not (Test-Path $Video)) { throw "Video nao existe: $Video" }
if ($Segundo -lt 0) { $Segundo = [math]::Floor((Get-VideoInfo $Video).Duracao * 0.4) }

$capas = Join-Path $Raiz 'midia\capas'
New-Item -ItemType Directory -Force $capas | Out-Null
$saida = Join-Path $capas ([IO.Path]::GetFileNameWithoutExtension($Video) + '.jpg')

& $ff -hide_banner -loglevel error -y -ss $Segundo -i $Video -frames:v 1 -vf "scale=960:-2" -q:v 4 -threads 2 $saida
if ($LASTEXITCODE -ne 0) { throw "FFmpeg falhou (codigo $LASTEXITCODE)" }
"Capa salva: $saida (segundo $Segundo). Abra para conferir; se nao gostar, rode de novo com -Segundo N."
