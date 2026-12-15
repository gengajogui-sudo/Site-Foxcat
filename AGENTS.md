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
| `idioma/textos.js` | Traduções do site em inglês e espanhol (o português é o próprio `index.html`) |
| `fox/fox-arte.js`, `fox/fox.js` | O Fox animado do assistente (desenho e motor de animação em canvas, feitos pelo dono) |
| `midia/assistente/repouso.png` | Pose parada do Fox, usada só se o canvas falhar |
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
  - o personagem é o **Fox animado do dono** (`fox/fox-arte.js` desenha, `fox/fox.js` anima, em canvas). **Não redesenhe o Fox nem troque por imagem, emoji ou CSS.** Os pacotes originais ("Gato Assistente" e "Fox - Novos movimentos", com galeria, APNGs e quadros) ficaram fora do repositório;
  - `fox.js` é o motor original com acréscimos marcados no topo (opções `posicao` e `aoSoltar`, para guardar a posição; opção `evitar` e a escolha do lado nos campos, para não cobrir o pedido). Ele cria o próprio canvas e a área de arrastar, fixos no `body` e por cima de tudo. A área de arrastar é desligada quando o centro do Fox está sobre um link, botão, campo ou vídeo (a borda dela ainda pode cobrir um pedaço de botão). Só pode existir **um** Fox: `FoxFlua.montar` é chamado uma vez, no primeiro `<script>` do fim;
  - movimentos: repouso, fala, arraste nas 4 direções, tontura (4 inversões em 1,3 s), irritação (clique curto), placa "para aí, filha da mãe" (5 cliques em 2 s), andar sozinho de vez em quando, abrir o portal e tocar na aba, jogar notas, pendurar, escalar, perder a paciência, escrever e apagar;
  - **troca de guia:** um clique simples num link interno (`href="#videos"` etc.: as guias, "Ver vídeos", "Fazer pedido") passa por `mascote.trocar(aba, confirmar, {pedido})`. O Fox abre o portal, reaparece junto à aba e a toca; o `#` do endereço só muda nesse toque (cerca de 0,5 s depois). Ctrl/Cmd+clique, Drive, WhatsApp e links externos seguem normais. Voltar e Avançar do navegador cancelam uma troca pendente;
  - ao entrar em **Pedido** (`#contato`), o Fox joga notas de dinheiro. É só efeito visual e não mexe em valores;
  - **campos do pedido** com `data-fox-escrita`: o Fox se pendura na caixa e escreve num bloquinho as últimas 4 letras. Os campos que podem ter nome ou link (Seu nome, Música, Personagem) usam `data-fox-escrita="tracos"`, e o bloquinho só mostra rabiscos. Para esconder uma área do Fox, marque `data-fox-privado`. Nada do que é digitado é guardado;
  - **chat:** a janela tem `data-fox-painel` (se ela cobrir o Fox, ele escala a borda e, depois de 6,5 s, fica bravo) e o campo tem `data-fox-chat` (digitar o faz falar). Enquanto a IA responde, `falar(750)` é renovado a cada 0,4 s; a resposta aparece aos poucos com `falar(750)` a cada trecho;
  - pode ser arrastado; a posição fica no `localStorage` (`flua-fox-posicao`; a antiga `flua-gato-posicao` também é lida). Sem posição salva, começa no canto de baixo à direita; no celular, ao lado da pílula "fala comigo";
  - clicar no Fox o irrita; quem abre o chat é a pílula **"dúvidas? fala comigo"**;
  - com "reduzir movimento", ele não anda, não joga notas, não se pendura nos campos, e a guia troca na hora;
  - se o canvas não funcionar, aparece a pose parada `midia/assistente/repouso.png`;
  - no console do navegador: `mascote.andar()`, `mascote.comprar()`, `mascote.falar(1500)`, `mascote.voltar()` e `mascote.estado`;
  - **áreas que o Fox não cobre:** `data-fox-evitar` (o resumo do pedido, com o total e o botão do WhatsApp). Parado ou jogando notas, ele vai para cima, para baixo ou para o lado, onde cobrir menos; ao escrever ou se pendurar num campo, escolhe o lado que cobre menos os outros campos. A pílula "fala comigo" some enquanto estaria em cima dessas áreas;
  - as perguntas vão para `api/assistente.js` no Vercel, que chama o Gemini. No GitHub Pages o site chama o endereço do Vercel. A função só aceita chamadas com `Origin` do próprio site (Vercel ou GitHub Pages), limita 20 perguntas por IP a cada 10 minutos, tenta de novo uma vez se o Gemini der 503 e, se o Gemini bloquear a resposta, devolve uma recusa educada no idioma do visitante;
  - o assistente só sabe o que está em `INSTRUCOES`, dentro de `api/assistente.js` (serviços, preços, como pedir). Ele não inventa dados e manda para o WhatsApp o que não souber;
  - sem JavaScript, o assistente some.
- **Idiomas** (pedido pelo dono em 2026-12-14): português do Brasil, inglês e espanhol, no seletor **PT / EN / ES** do topo.
  - O `index.html` continua em português (é o que aparece sem JavaScript). As traduções ficam em `idioma/textos.js`, ligadas pelos atributos `data-t`, `data-t-ph`, `data-t-aria` e `data-t-alt`; as frases dos scripts passam por `t('frase em português')`.
  - A escolha fica no `localStorage` (`flua-idioma`). Na primeira visita vale o idioma do navegador; `?lang=en` ou `?lang=es` no endereço também escolhe.
  - **Preços sempre em reais (R$)**, sem conversão. A mensagem do WhatsApp sai no idioma escolhido, para o cliente entender o que envia. O assistente responde no idioma escolhido.
  - A placa do Fox ("para aí, filha da mãe") faz parte do desenho e fica em português.
  - Todo texto novo precisa das três versões. Veja `docs/COMO-FAZER.md` → "Mudar ou adicionar uma tradução".
- **JavaScript** só nas guias, no formulário de pedido, no assistente e na troca de idioma, tudo no `<script>` do fim do `index.html`, mais o Fox em `fox/` e as traduções em `idioma/`.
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
