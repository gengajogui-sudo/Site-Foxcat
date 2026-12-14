# site-foxcat

Portfólio de **Flua Fox (Ethan M.)**: MMV, AMV, estéticas, ilustração e design.

O site é estático, feito num único `index.html`, sem build. Para ver no computador, é só abrir o `index.html` no navegador.

## Estrutura

```
index.html
midia/
  mmv/        mmv-03, 04, 05, 06, 08 e 09 (.mp4)
  amv/        amv-01.mp4
  capas/      uma imagem .jpg por vídeo (aparece antes do play)
  estetica/   estetica-01.png ... estetica-07.png
```

## Formato dos vídeos

Todos os vídeos estão em **MP4 H.264 + AAC**, com `faststart`. É o formato que qualquer navegador toca e que começa a rodar antes de terminar de baixar. Vídeos em HEVC/H.265 ou em `.mov`/ProRes **não tocam** na maioria dos navegadores.

Para converter um vídeo novo com FFmpeg:

```powershell
ffmpeg -i entrada.mov -c:v libx264 -preset medium -crf 22 -maxrate 8M -bufsize 16M -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart midia/mmv/mmv-10.mp4
```

E a capa:

```powershell
ffmpeg -ss 1.5 -i midia/mmv/mmv-10.mp4 -frames:v 1 -vf scale=960:-2 -q:v 4 midia/capas/mmv-10.jpg
```

Depois é só copiar um bloco `<div class="vid">` no `index.html` e trocar os nomes.

O GitHub aceita arquivos de até 100 MB. Pelo upload do site, o limite é 25 MB por arquivo.

## Publicar com GitHub Pages

Settings → Pages → Source: **Deploy from a branch** → branch `main`, pasta `/ (root)`.
