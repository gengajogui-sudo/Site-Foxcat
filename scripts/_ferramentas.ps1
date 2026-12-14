# Funcoes compartilhadas pelos scripts. Nao rode direto: os outros scripts carregam este.

function Find-Tool {
    param([string]$Nome)
    $cmd = Get-Command $Nome -ErrorAction SilentlyContinue
    if ($cmd) { return $cmd.Source }

    $candidatos = @()
    if ($Nome -eq 'git') {
        $candidatos += 'C:\Program Files\Git\cmd\git.exe'
    } else {
        $pkgs = Join-Path $env:LOCALAPPDATA 'Microsoft\WinGet\Packages'
        if (Test-Path $pkgs) {
            $candidatos += Get-ChildItem $pkgs -Recurse -Filter "$Nome.exe" -ErrorAction SilentlyContinue |
                Select-Object -ExpandProperty FullName
        }
    }
    foreach ($c in $candidatos) { if ($c -and (Test-Path $c)) { return $c } }

    $dica = @{ ffmpeg = 'winget install Gyan.FFmpeg'; ffprobe = 'winget install Gyan.FFmpeg'; git = 'winget install Git.Git' }[$Nome]
    throw "Nao encontrei '$Nome'. Instale com: $dica"
}

function Get-VideoInfo {
    param([string]$Arquivo)
    $probe = Find-Tool 'ffprobe'
    $json = & $probe -v error -print_format json -show_format -show_streams $Arquivo | Out-String | ConvertFrom-Json
    $v = $json.streams | Where-Object { $_.codec_type -eq 'video' } | Select-Object -First 1
    $a = $json.streams | Where-Object { $_.codec_type -eq 'audio' } | Select-Object -First 1
    [pscustomobject]@{
        Arquivo  = $Arquivo
        Video    = $v.codec_name
        Audio    = if ($a) { $a.codec_name } else { '-' }
        Largura  = $v.width
        Altura   = $v.height
        Duracao  = [double]$json.format.duration
        MB       = [math]::Round((Get-Item $Arquivo).Length / 1MB, 1)
    }
}

# Raiz do projeto (pasta acima de scripts/)
$Raiz = Split-Path -Parent $PSScriptRoot
