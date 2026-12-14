# site-foxcat

Portfólio de **Flua Fox (Ethan M.)**: editor de vídeo (MMV / AMV), ilustrador e designer.

Site estático em um único `index.html`, sem build. Para ver localmente, abra o `index.html` no navegador.

## Estrutura

```
index.html
midia/
  estetica/  estetica-01.png ... estetica-07.png
  mmv/       mmv-01.mp4 ... mmv-09.mp4
  amv/       amv-01.mp4
```

## Adicionar ou trocar trabalhos

No fim do `index.html` existe a lista `TRABALHOS`. Cada linha é um card:

```js
{ tipo:"mmv", titulo:"MMV 10", video:"midia/mmv/mmv-10.mp4" }     // vídeo do repositório
{ tipo:"amv", titulo:"AMV 02", youtube:"dQw4w9WgXcQ" }             // vídeo no YouTube (só o ID)
{ tipo:"estetica", titulo:"Estética 08", img:"midia/estetica/estetica-08.png" }
```

Se o arquivo de um card não carregar, o card some sozinho e os contadores do topo se ajustam.

## Limites do GitHub para vídeos

- O **upload pelo site** do GitHub aceita no máximo **25 MB por arquivo**. Por isso a maioria dos vídeos falha por ali. Envie pelo Git ou pelo GitHub Desktop.
- Pelo Git, o limite é **100 MB por arquivo**. Acima de 50 MB o GitHub só avisa.
- `mmv-07.mov` tem 332 MB e **não cabe no GitHub**. Para usar esse vídeo, comprima para `.mp4` com menos de 100 MB ou suba no YouTube (pode ser como "não listado") e troque a linha por `youtube:"ID"`.
- O GitHub Pages recomenda até 1 GB por site. Para vídeos grandes, o YouTube é o caminho mais leve.

## Publicar com GitHub Pages

Settings → Pages → Source: **Deploy from a branch** → branch `main`, pasta `/ (root)`.
