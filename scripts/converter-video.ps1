<#
.SYNOPSIS
  Converte um video para MP4 H.264 + AAC com faststart (formato que todo navegador toca).
  Usa so o processador (libx264), com 2 threads por padrao. Nao usa a placa de video.

.EXAMPLE
  .\scripts\converter-video.ps1 -Entrada "C:\videos\Edit10.mov" -Saida midia\mmv\mmv-10.mp4
.EXAMPLE
  .\scripts\converter-video.ps1 -Entrada bruto.mp4 -Saida midia\amv\amv-02.mp4 -Crf 24
#>
param(
    [Parameter(Mandatory)] [string]$Entrada,
    [Parameter(Mandatory)] [string]$Saida,
    [int]$Crf = 22,          # menor = mais qualidade e arquivo maior (18 a 28 e o normal)
    [int]$Threads = 2,       # o dono do PC pediu no maximo 2 a 4
    [string]$Preset = 'medium'
)
$ErrorActionPreference = 'Stop'
. "$PSScriptRoot\_ferramentas.ps1"
$ff = Find-Tool 'ffmpeg'

if (-not (Test-Path $Entrada)) { throw "Arquivo de entrada nao existe: $Entrada" }
$pasta = Split-Path -Parent $Saida
if ($pasta) { New-Item -ItemType Directory -Force $pasta | Out-Null }

$info = Get-VideoInfo $Entrada
"Entrada: {0} | {1}x{2} | {3} | {4:N0} s | {5} MB" -f $info.Video, $info.Largura, $info.Altura, $info.Audio, $info.Duracao, $info.MB
"Convertendo com CRF $Crf, preset $Preset, $Threads threads... (cerca de 2,5 min por minuto de video 1080p)"

$inicio = Get-Date
& $ff -hide_banner -loglevel error -stats -y -i $Entrada `
    -c:v libx264 -preset $Preset -crf $Crf -maxrate 8M -bufsize 16M -pix_fmt yuv420p -profile:v high `
    -vf "scale='min(1920,iw)':-2" -threads $Threads `
    -c:a aac -b:a 160k -ac 2 -movflags +faststart $Saida
if ($LASTEXITCODE -ne 0) { throw "FFmpeg falhou (codigo $LASTEXITCODE)" }

$mb = [math]::Round((Get-Item $Saida).Length / 1MB, 1)
"Pronto: $Saida ($mb MB) em {0:N0} s" -f ((Get-Date) - $inicio).TotalSeconds
if ($mb -gt 100) { Write-Warning "Passa de 100 MB e o GitHub vai recusar. Rode de novo com -Crf 26 ou maior." }
elseif ($mb -gt 50) { Write-Warning "Passa de 50 MB. O GitHub aceita, mas avisa." }
"Proximo passo: .\scripts\gerar-capa.ps1 -Video $Saida"
