# Dados do projeto

Fonte da verdade para tudo o que aparece no site. Se algo mudar aqui, mude no `index.html` também, e vice-versa.

## Quem

- **Nome artístico:** Flua Fox
- **Também conhecido como:** Ethan M. (`Ethan_M.` na vinheta dos vídeos)
- **O que faz:** edição de vídeo (foco em MMV e AMV), estéticas de vídeo, ilustração, thumbnail e poster. Também edita vídeo fora do universo geek.

## Mascote: Fox

O personagem do Flua Fox: pelo azul, cabelo verde, olhos verdes, camiseta ou moletom roxo. As cores do site vêm dele. O esboço é assinado "Ethan" e tem escrito "fox".

| Arquivo | O que é | Tamanho | Fundo |
|---|---|---|---|
| `midia/personagem/fox-abraco.png` | braços abertos, olhos de coração, fundo de jornal | 322×282 | opaco |
| `midia/personagem/fox-retrato.png` | retrato com fogo azul | 327×434 | opaco |
| `midia/personagem/fox-sketch.png` | esboço de camiseta roxa, assinado | 722×642 | branco opaco |
| `midia/personagem/fox-chibi.png` | chibi sentado de moletom roxo | 602×642 | **transparente** |

## Contato

- **WhatsApp:** +55 47 9624-0480 → link `https://wa.me/554796240480`
  - Não está confirmado se o número tem o 9 na frente (47 9 9624-0480). Se tiver, o link vira `https://wa.me/5547996240480`.
- **Portfólio completo no Google Drive** (aparece na guia "Drive" e no cartão do fim dos vídeos): https://drive.google.com/drive/folders/1kwpbWrGybhAyMcZIsQZHupuuossqiZsX?usp=sharing

## Preços (tabela original do Flua Fox)

| Serviço | Preço | Observação |
|---|---|---|
| MMV | R$ 150/min | ou R$ 2,50 por segundo |
| AMV | R$ 90/min | ou R$ 1,50 por segundo |
| Estética de vídeo | R$ 15 | por estética |
| Edição de vídeo (não geek) | R$ 100 | até 8 min, ou R$ 12,50 por minuto |
| Ilustração: foto de perfil | R$ 25 | |
| Ilustração: personagem completo | R$ 45 | |
| Design: thumbnail | R$ 40 | |
| Design: poster | R$ 50 | |

**Promoção:** 20% de desconto em qualquer pedido na primeira comissão.

Esses preços aparecem em quatro lugares do código: a tabela `id="precos"` e os `data-preco` no `index.html`, o texto `INSTRUCOES` do assistente em `api/assistente.js` e as traduções em inglês e espanhol em `idioma/textos.js` (chaves `preco.*`, `item.*.preco` e `cada.*`). Nos três idiomas os preços são em reais (R$).

## Texto original de apresentação (escrito pelo Flua Fox)

> Fala meu mano, tudo bom com você? sou Flua Fox (ou Ethan_M.) e sou Editor, e estou interessado na sua vaga.

## Inventário de vídeos

Origem: o zip "Edição geek" do Google Drive. Os nomes originais estão entre parênteses.

| Arquivo no site | Nome no site | Duração | Codec | Situação |
|---|---|---|---|---|
| `midia/mmv/mmv-03.mp4` (Edit3) | MMV 1 | 0:36 | H.264, remux faststart | no site |
| `midia/mmv/mmv-04.mp4` (Edit4) | MMV 2 | 0:45 | H.264, remux faststart | no site, 79,8 MB |
| `midia/mmv/mmv-05.mp4` (edit5) | MMV 3 | 0:56 | H.264, remux faststart | no site |
| `midia/mmv/mmv-06.mp4` (Edit6) | MMV 4 | 0:21 | H.264, remux faststart | no site |
| `midia/mmv/mmv-08.mp4` (Edit8) | MMV 5 | 0:30 | H.264, remux faststart | no site |
| `midia/mmv/mmv-09.mp4` (Edit9) | MMV 6 | 0:09 | H.264, remux faststart | no site |
| `midia/amv/amv-01.mp4` (AMV/Edit) | AMV | 0:52 | H.264 CRF 22, reconvertido | no site |

### Vídeos fora do site

Esses arquivos não estão no Git. Pegue os originais no zip/Drive e converta com `scripts/converter-video.ps1`.

| Original | Duração | Codec | Problema |
|---|---|---|---|
| Edit1.mp4 → `mmv-01` | 0:27 | HEVC 1080p30 | não toca no Chrome/Firefox sem extensão |
| Edit2.mp4 → `mmv-02` | 0:21 | HEVC 1080p30 | idem |
| edit7.mov → `mmv-07` | 0:23 | ProRes 1080p25, 332 MB | não toca no navegador e passa de 100 MB |

Referência de tempo: com 2 threads, converter cerca de 1 minuto de vídeo 1080p levou uns 2,5 minutos neste PC.

## Capas

`midia/capas/<nome-do-video>.jpg`, com 960 px de largura, tiradas do meio do vídeo. Os primeiros ~2 s de todos os vídeos são a vinheta "Ethan_M." em fundo branco e não servem de capa.

| Vídeo | Segundo da capa |
|---|---|
| amv-01 | 20 |
| mmv-03 | 14 |
| mmv-04 | 18 |
| mmv-05 | 22 |
| mmv-06 | 9 |
| mmv-08 | 12 |
| mmv-09 | 4 |
