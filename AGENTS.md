# Guia do projeto: Site-Foxcat

Leia este arquivo antes de mexer em qualquer coisa. Ele vale para IAs (Claude, Codex, Cursor etc.) e para pessoas.

## O que é

O portfólio do **Flua Fox (Ethan M.)**, editor de MMV/AMV, ilustrador e designer. É um site estático, num único `index.html`, sem framework e sem build.

- Repositório: https://github.com/gengajogui-sudo/Site-Foxcat (branch `main`)
- Site no ar (GitHub Pages, branch `main`, pasta `/`): https://gengajogui-sudo.github.io/Site-Foxcat/. O repositório é **público**, então tudo que subir fica visível. Cada push atualiza o site em 1 a 2 minutos.
- **Também no Vercel:** projeto `sitefoxcat`, no time `gengajogui-5782`, ligado ao mesmo repositório. Endereço: https://sitefoxcat.vercel.app/. Cada push em `main` gera um deploy de produção.
  - Em 2026-12-14 o domínio ficou preso num deploy antigo e foi preciso **promover** o último deploy (Vercel → Deployments → ⋯ → Promote).
  - Depois de publicar, confira se `sitefoxcat.vercel.app` mostra a versão nova.
- Pasta local: `Documentos\Site-Foxcat`

## Mapa dos arquivos

| Caminho | O que é |
|---|---|
| `index.html` | O site inteiro, com HTML, CSS e um `<script>` no fim (guias, pedido e assistente) |
| `assistente/gato.js` | O gato animado do assistente (motor de animação em canvas, feito pelo dono) |
| `midia/assistente/repouso.png` | Pose parada do gato, usada só se o canvas falhar |
| `api/assistente.js` | Função do Vercel que leva as perguntas do assistente ao Gemini. A chave fica só no Vercel. |
| `midia/mmv/`, `midia/amv/` | Vídeos em MP4 H.264, já prontos para web |
| `midia/capas/` | Uma capa `.jpg` por vídeo, com o mesmo nome do vídeo |
| `midia/estetica/` | Imagens das estéticas |
| `midia/personagem/` | O mascote Fox (`fox-abraco`, `fox-retrato`, `fox-sketch` e `fox-chibi`, este com fundo transparente) |
| `docs/DADOS.md` | Preços, contato, textos e inventário dos vídeos. **Fonte da verdade.** |
| `docs/COMO-FAZER.md` | Passo a passo das tarefas comuns |
| `scripts/` | Scripts PowerShell para converter vídeo, gerar capa, checar e publicar |
| `CHANGELOG.md` | Histórico de mudanças e pendências |

## Regras

1. **Toda mudança entra no `CHANGELOG.md`**, em `[Não lançado]` ou numa versão nova com data.
2. **Preços, contato e textos vêm de `docs/DADOS.md`.** Se mudar no site, mude lá também. Não invente números, clientes, anos de experiência nem depoimentos.
3. **Vídeo no site precisa ser MP4 H.264 + AAC com `faststart`.** HEVC, ProRes e `.mov` não tocam na maioria dos navegadores. Rode `scripts/checar-videos.ps1` antes de publicar.
4. **Nenhum arquivo pode passar de 100 MB** (é o limite do GitHub). Acima de 50 MB o GitHub só avisa.
5. **Conversão de vídeo só no processador**, com `-threads 2`. O dono do PC pediu para não usar a placa de vídeo, então nada de `h264_nvenc`, `qsv` ou `amf`. A conversão é pesada: avise antes de converter vários vídeos.
6. **Peça aprovação** antes de instalar programas, publicar (push) ou apagar arquivos.
7. **Não coloque dados pessoais** além dos que já estão em `docs/DADOS.md`.
8. **Nenhuma chave de API no repositório nem no `index.html`.** O repositório e o site são públicos. A chave do Gemini fica só em `GEMINI_API_KEY`, nas variáveis de ambiente do Vercel, e quem cola é o dono. Não peça a chave no chat.

## Estilo (pedidos do dono)

- **Layout editorial**, inspirado num modelo que o dono mandou (capa estilo "Grain Archive"):
  - capa em tela cheia com foto em preto e branco tingida de roxo e granulado de filme;
  - três blocos de cor no topo, centralizados (roxo, verde e azul: as cores do Fox);
  - o nome "Flua Fox" gigante, cortado na borda de baixo.
  - Na capa **não vai pessoa real**. A foto de fundo é uma estética (`estetica-05.webp`).
- **Mascote "Fox"** (o personagem do Flua Fox), em `midia/personagem/`. Ele aparece **só ao lado dos vídeos**, na coluna `.mascote`:
  - três figurinhas com moldura branca e leve rotação, mais o chibi recortado embaixo, com balão "me chama!" que leva ao WhatsApp;
  - no celular, a coluna vira uma faixa horizontal acima dos vídeos;
  - só o `fox-chibi.png` tem fundo transparente. Os outros precisam de moldura.
- **Navegação por guias** fixas no topo (`nav.guias`): Início, Vídeos, Estéticas, Preços e Pedido, mais o botão "Drive ↗".
  - Cada guia mostra um painel (`.painel`, com o `id` igual ao `#` do endereço) e esconde os outros.
  - Um marcador claro desliza até a guia ativa.
  - Links internos como `href="#contato"` trocam de guia sozinhos.
  - Sem JavaScript, todas as seções aparecem em sequência.
- **Google Drive:** o portfólio completo fica em `https://drive.google.com/drive/folders/1kwpbWrGybhAyMcZIsQZHupuuossqiZsX?usp=sharing`. O link aparece na guia "Drive" e no cartão "Tem mais no Drive", no fim da grade de vídeos.
- **Animações suaves e fluidas**, pedidas pelo dono:
  - troca de guia com fade e subida;
  - itens entrando em sequência (`.surge` com `--i`);
  - o "Flua Fox" da capa subindo e a foto da capa com zoom lento;
  - o Fox flutuando;
  - hover que levanta os cartões;
  - o total do pedido pulsando quando muda.
  - Use curvas `cubic-bezier(.2,.7,.2,1)` e durações entre 0,3 e 0,8 s. Nada piscando nem girando.
  - Tudo é desligado com `prefers-reduced-motion`.
- **Visual simples.** Poucas seções, sem modal e sem filtros. A única janela flutuante é a do assistente.
- **Assistente de IA** (`#assist`, no canto de baixo à direita, pedido pelo dono em 2026-12-14):
  - o personagem é o **gato animado do dono** (`assistente/gato.js`, desenhado em canvas). **Não redesenhe o gato nem troque por imagem, emoji ou CSS.** O pacote original ("Gato Assistente", com galeria, APNGs e quadros) ficou fora do repositório;
  - `gato.js` é o motor original com dois acréscimos marcados no topo de `Gato.montar` (`aoSoltar`, `mover`, `posicao`). Ele cuida de tudo: repouso, fala, arraste nas 4 direções, tontura (4 inversões em 1,3 s), irritação (clique curto) e placa "para aí, filha da mãe" (5 cliques em 2 s), nessa ordem de prioridade;
  - o gato anda pela tela inteira (`#gato-area`, fixa, `z-index` 79: fica atrás das guias e da janela do chat). Pode ser arrastado; a posição fica no `localStorage` (`flua-gato-posicao`). Começa no canto de baixo à direita, acima do botão "fala comigo" (no celular, ao lado dele);
  - clicar no gato o irrita; quem abre o chat é a pílula **"dúvidas? fala comigo"**. Com o chat aberto, se o gato estiver atrás da janela ele sobe para cima dela, e volta ao fechar;
  - ligação com o chat (no `<script>` do fim): digitar no campo faz o gato falar; enquanto a IA responde, `falar(750)` é renovado a cada 0,4 s; a resposta aparece aos poucos com `falar(750)` a cada trecho;
  - se o canvas não funcionar, aparece a pose parada `midia/assistente/repouso.png`;
  - no console do navegador, `mascote.mostrar('placa')` (ou repouso, fala, esquerda, direita, cima, baixo, tonto, irritado) mostra cada animação por 3 s;
  - as perguntas vão para `api/assistente.js` no Vercel, que chama o Gemini. No GitHub Pages o site chama o endereço do Vercel;
  - o assistente só sabe o que está em `INSTRUCOES`, dentro de `api/assistente.js` (serviços, preços, como pedir). Ele não inventa dados e manda para o WhatsApp o que não souber;
  - sem JavaScript, o assistente some.
- **JavaScript** só nas guias, no formulário de pedido e no assistente, tudo no `<script>` do fim do `index.html`.
- **Formulário de pedido** (seção `id="contato"`):
  - funciona **por setor**: primeiro o cliente escolhe Edição, Ilustração ou Design (`name="setor"`), e só então aparecem as opções e os campos de detalhe daquele setor. Os elementos com `data-setor="..."` só aparecem no setor correspondente;
  - o cliente preenche a quantidade de cada serviço (segundos para MMV e AMV, minutos para vídeo comum, unidades para o resto);
  - o script soma os valores, aplica 20% de desconto se marcar "primeira comissão" e monta o link `wa.me/554796240480?text=...` com a mensagem pronta;
  - **os preços do formulário ficam no `data-preco` de cada campo.** Se um preço mudar, mude na tabela de preços, no `data-preco`, em `INSTRUCOES` (`api/assistente.js`) e em `docs/DADOS.md`.
- **Cores sóbrias**, roxo e verde **sem neon**. Use só as variáveis de `:root` no `index.html`:
  - fundo `#141218`, cartão `#1c1a22`, borda `#2e2a36`
  - texto `#ebe7ee`, texto secundário `#a29cab`
  - roxo `#6e5a94`, lavanda `#b4a5cf`, sálvia `#8fb49a`, azul `#7d9cc9`
- **Texto humano**, em primeira pessoa e direto. Nada de frase inspiracional genérica ("transformando ideias em arte"...).
- Fontes: Inter Tight (800/900) nos títulos e Inter no texto, pelo Google Fonts.

## Ferramentas

- **Git**: `C:\Program Files\Git\cmd\git.exe`. Instalado via `winget install Git.Git`. O login do GitHub fica salvo no Git Credential Manager.
- **FFmpeg**: `winget install Gyan.FFmpeg`. Os scripts acham o FFmpeg sozinhos, pelo PATH ou pela pasta do winget.

## Tarefas comuns

Veja `docs/COMO-FAZER.md`. Em resumo:

```powershell
.\scripts\converter-video.ps1 -Entrada "C:\caminho\video.mov" -Saida midia\mmv\mmv-10.mp4
.\scripts\gerar-capa.ps1 -Video midia\mmv\mmv-10.mp4
.\scripts\checar-videos.ps1
.\scripts\publicar.ps1 -Mensagem "Adiciona MMV 10"
```

## Estado atual

Veja a seção `[Não lançado]` do `CHANGELOG.md`.
