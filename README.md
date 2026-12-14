# Site-Foxcat

Portfólio de **Flua Fox (Ethan M.)**: MMV, AMV, estéticas, ilustração e design.

O site é estático, num único `index.html`, sem build. Para ver no computador, abra o `index.html` no navegador.

## Por onde começar

| Arquivo | Para quê |
|---|---|
| [AGENTS.md](AGENTS.md) | Guia do projeto: regras, estilo, ferramentas. **Leia primeiro** (vale para IAs e pessoas). |
| [docs/COMO-FAZER.md](docs/COMO-FAZER.md) | Passo a passo: adicionar vídeo, mudar preço, publicar, resolver problemas |
| [docs/DADOS.md](docs/DADOS.md) | Preços, contato e inventário dos vídeos (fonte da verdade) |
| [CHANGELOG.md](CHANGELOG.md) | O que mudou e o que está pendente |

## Atalhos

```powershell
.\scripts\converter-video.ps1 -Entrada "C:\caminho\video.mov" -Saida midia\mmv\mmv-10.mp4
.\scripts\gerar-capa.ps1 -Video midia\mmv\mmv-10.mp4
.\scripts\checar-videos.ps1
.\scripts\publicar.ps1 -Mensagem "Adiciona MMV 10"
```

Precisa de Git (`winget install Git.Git`) e FFmpeg (`winget install Gyan.FFmpeg`).

## Publicar com GitHub Pages

Settings → Pages → Source: **Deploy from a branch** → branch `main`, pasta `/ (root)`.
