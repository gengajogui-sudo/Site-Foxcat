# Changelog

Todas as mudanças do site ficam registradas aqui, da mais nova para a mais antiga.
Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [Não lançado]

### Pendente
- Converter **MMV 01** e **MMV 02** (estão em HEVC/H.265) e **MMV 07** (`.mov` ProRes, 332 MB) para H.264 e colocar no site. Os originais não estão no repositório. Veja `docs/DADOS.md` → "Vídeos fora do site".
- Confirmar se o WhatsApp é `47 9624-0480` (8 dígitos) ou `47 9 9624-0480`. O link atual usa `554796240480`.
- Conferir o novo layout num navegador, no computador e no celular. Ele não foi aberto ao ser feito, porque o PC de quem fez não podia usar a placa de vídeo.
- **Assistente:** colar a chave `GEMINI_API_KEY` no Vercel e fazer um deploy novo (veja `docs/COMO-FAZER.md`). Sem ela, o assistente responde "Não consegui responder agora".
- **Fox:** conferir no celular de verdade (toque, arraste, placa, lápis nos campos). Foi testado no navegador do app, em 1280 × 800 e 390 × 844. O modo "reduzir movimento" foi conferido só no código.

### Corrigido (documentação)
- `docs/COMO-FAZER.md`: o passo de mudar textos apontava para `class="intro"`, que não existe mais; agora aponta para a capa (`id="inicio"`), os subtítulos das guias e a seção de pedido.
- `docs/COMO-FAZER.md`: para testar o assistente, o passo mandava clicar no "bonequinho"; o chat abre pela pílula "dúvidas? fala comigo".

### Corrigido (auditoria de 14/12/2026)
- **O Fox e a pílula não cobrem mais o pedido.** O resumo do pedido (total e botão "Enviar pedido no WhatsApp") ganhou `data-fox-evitar`. Parado ou jogando notas, o Fox sai de cima dele. No celular, a pílula "dúvidas? fala comigo" some enquanto estaria sobre o resumo e volta ao rolar. Testado em 390 × 844 em toda a rolagem do pedido e em 1280 × 800 ao entrar em Pedido: nenhuma sobreposição.
- **O Fox não cobre mais o campo vizinho ao escrever.** Ao escrever ou se pendurar num campo, ele escolhe acima, abaixo ou ao lado, onde cobrir menos os outros campos. Testado nos campos de Ilustração; resta uma sobreposição pequena no campo "Mais alguma coisa?", que ocupa a largura toda.
- **Assistente mais protegido contra abuso.** A função recusa chamadas sem `Origin` (scripts fora do navegador) e limita cada IP a 20 perguntas a cada 10 minutos (o limite vale por instância do Vercel). Testado localmente com a função simulada.
- **Assistente com menos erros.** Se o Gemini estiver sobrecarregado (503), a função tenta mais uma vez. Se o Gemini bloquear a resposta, o visitante recebe uma recusa educada no idioma dele, em vez de erro. O "erro 502" visto na auditoria foi um 503 do Gemini (log do Vercel).
- Pendente: um teto de gasto no Google Cloud, feito pelo dono (veja `docs/COMO-FAZER.md`).
- A pasta `auditoria/` (relatórios e capturas da auditoria) saiu do repositório e do site e ficou no `.gitignore`. Ela tinha subido por engano no commit anterior e continua no histórico do Git.

### Adicionado (inglês e espanhol)
- Seletor **PT / EN / ES** no topo. O site inteiro troca de idioma: guias, capa, vídeos, estéticas, preços, formulário de pedido, chat e os textos de acessibilidade.
- A escolha fica salva no navegador; na primeira visita vale o idioma do navegador. Links com `?lang=en` ou `?lang=es` já abrem no idioma.
- Os preços continuam em reais (R$) nos três idiomas; em inglês o decimal é com ponto.
- A mensagem do WhatsApp sai no idioma escolhido.
- O assistente responde no idioma escolhido (`api/assistente.js` recebe o idioma junto com a pergunta).
- As traduções ficam em `idioma/textos.js`. Sem JavaScript, o site aparece em português.
- **Atenção:** em celulares baixos (ex.: 390 × 844), em inglês e espanhol o texto da capa ocupa uma linha a mais. Os botões da capa descem e a borda de baixo de "Place an order" ou "Hacer un pedido" fica sob a área de arrastar do Fox, numa faixa de 12 px. O resto do botão funciona.
- Conferido depois do deploy: o assistente respondeu certo em português, inglês e espanhol.

### Mudado (Fox com movimentos novos)
- O gato do assistente virou o **Fox** do pacote "Fox - Novos movimentos": `fox/fox-arte.js` e `fox/fox.js` substituem `assistente/gato.js`. O desenho é o mesmo, com 10 movimentos a mais.
- Ao trocar de guia (pelas abas, "Ver vídeos" ou "Fazer pedido"), o Fox abre um portal, reaparece junto à aba e a toca com a pata; a guia troca nesse toque. Voltar e Avançar do navegador continuam funcionando.
- Ao entrar em Pedido, ele joga notas de dinheiro.
- Nos campos de detalhe do pedido, ele se pendura na caixa e escreve num bloquinho as últimas letras digitadas, com borracha ao apagar. Em Seu nome, Música e Personagem, o bloquinho só mostra rabiscos.
- Com o chat aberto por cima dele, ele escala a borda da janela e, depois de 6,5 s, perde a paciência.
- De vez em quando ele sai para um passeio curto e volta.
- A posição arrastada continua salva (agora em `flua-fox-posicao`; a do gato é aproveitada). No celular, sem posição salva, ele começa ao lado da pílula "fala comigo", sem cobrir os botões da capa.

### Adicionado (gato animado do assistente)
- O gato do dono (`assistente/gato.js`, animação em canvas) substitui o chibi provisório. Ele respira, pisca, mexe as orelhas e segue o cursor com os olhos.
- Pode ser arrastado pela tela (a posição fica salva), fica tonto se for balançado, se irrita com cliques e levanta a placa "para aí, filha da mãe" com 5 cliques em 2 s.
- Fala quando o cliente digita, enquanto a IA pensa e enquanto a resposta aparece (agora aos poucos, letra por letra).
- O chat abre pela pílula "dúvidas? fala comigo". Com o chat aberto, o gato sobe para cima da janela.
- Se o canvas falhar, aparece a pose parada `midia/assistente/repouso.png`.
- **Assistente:** a função `api/assistente.js` e a janelinha ainda não foram testadas (sem Node no PC e sem navegador aberto). Conferir depois do deploy.

### Corrigido
- Assistente: o modelo `gemini-2.5-flash` não aceita mais chaves novas (o Gemini respondia 404). O padrão agora é `gemini-3.5-flash-lite`, o modelo que o próprio erro do Google indica.

### Adicionado (assistente de IA)
- Assistente de conversa no canto de baixo à direita, aberto pelo botão "dúvidas? fala comigo".
- O assistente responde sobre serviços, preços e como pedir, usando o Gemini por meio de uma função do Vercel (`api/assistente.js`). A chave fica só no Vercel, nunca no site.
- Limites contra abuso: 12 mensagens de histórico, 600 caracteres por pergunta, respostas curtas, e só os endereços do site podem chamar a função.
- Aviso na janela de que as respostas são geradas por IA e o valor final é combinado no WhatsApp.

### Mudado
- Novo layout baseado no modelo "Grain Archive" que o dono mandou:
  - capa em tela cheia com a `estetica-05` em preto e branco, tingida de roxo e com granulado;
  - três blocos de cor no topo;
  - "Flua Fox" gigante cortado embaixo.
- Títulos agora em Inter Tight 800/900 (antes Space Grotesk).
- Granulado de filme leve na página inteira.
- Vídeos em 2 colunas, com a coluna do mascote à direita.
- Nova cor `--blue: #7d9cc9`.

### Adicionado (guias, Drive e animações)
- Guias fixas no topo: Início, Vídeos, Estéticas, Preços e Pedido. Cada uma mostra só a sua seção, com um marcador deslizante e o endereço mudando (`#videos` etc.).
- O link do Google Drive voltou ao site: botão "Drive ↗" nas guias e o cartão "Tem mais no Drive" no fim dos vídeos.
- Botão "Ver vídeos" na capa.
- Animações suaves:
  - entrada de cada guia;
  - itens surgindo em sequência;
  - título da capa subindo e foto com zoom lento;
  - blocos de cor caindo;
  - o Fox flutuando e os balões pulsando;
  - hover nos cartões, vídeos e estéticas;
  - opções do pedido surgindo ao trocar de setor e o total pulsando.
- Respeita `prefers-reduced-motion`.

### Adicionado (pedido pelo WhatsApp)
- A seção "Fazer pedido" substitui "Contato":
  - o cliente escolhe os serviços e as quantidades, e preenche nome, música, anime/mangá, prazo e observações;
  - pode marcar "primeira comissão" para ganhar 20% de desconto;
  - o total estimado aparece na hora;
  - o botão abre o WhatsApp com a mensagem personalizada pronta.
- O botão da capa virou "Fazer pedido", e o menu "Contato" virou "Pedido".
- O pedido agora é **por setor**:
  - **1)** o cliente escolhe o tipo (Edição, Ilustração ou Design);
  - **2)** aparecem só as opções daquele tipo;
  - **3)** aparecem os detalhes do tipo:
    - Edição: música e anime/mangá;
    - Ilustração: personagem e estilo/pose;
    - Design: tema/título e onde vai usar.
  - A mensagem diz qual é o tipo do pedido.

### Publicado
- Em 2026-12-14 o repositório ficou **público** e o GitHub Pages foi ativado (branch `main`, pasta `/`). Site no ar: https://gengajogui-sudo.github.io/Site-Foxcat/
- O Vercel (`sitefoxcat.vercel.app`) estava preso no deploy `ec69a69`. O deploy `c53e44a` foi promovido para produção manualmente.

### Adicionado
- O mascote **Fox** ao lado dos vídeos (`midia/personagem/`): três figurinhas com moldura e o chibi recortado, com balão para o WhatsApp.

## [0.4.0] - 2026-12-14
### Adicionado
- `AGENTS.md` (e `CLAUDE.md`, que aponta para ele) com o guia para IAs e pessoas que forem mexer no projeto.
- `docs/DADOS.md` com os dados do Flua Fox, os preços e o inventário dos vídeos.
- `docs/COMO-FAZER.md` com o passo a passo das tarefas comuns.
- `scripts/` com scripts para converter vídeo, gerar capa, checar os vídeos e publicar.
- O projeto ganhou pasta própria: `Documentos\Site-Foxcat`.

## [0.3.0] - 2026-12-14
### Mudado
- Cores menos neon: roxo acinzentado `#6e5a94`, lavanda `#b4a5cf` e sálvia `#8fb49a`, sobre fundo `#141218`.
- O site mostra só os vídeos que tocam no navegador: MMV 03, 04, 05, 06, 08 e 09 (exibidos como MMV 1–6) e o AMV.
- Os MMVs em H.264 ganharam `+faststart` (remux sem perda) para começarem a tocar antes de baixar tudo.
- O AMV foi reconvertido para H.264 CRF 22 (39,5 MB → 23,8 MB).
### Adicionado
- Uma capa (`midia/capas/*.jpg`) para cada vídeo, tirada do meio dele. O começo tem a vinheta "Ethan_M.".
### Removido
- MMV 01 e 02 saíram do repositório (HEVC não toca na maioria dos navegadores).

## [0.2.0] - 2026-12-14
### Mudado
- Site simplificado: intro, vídeos, estéticas, preços e contato, sem filtros nem modal.
- Textos reescritos em primeira pessoa, mais diretos e sem frases de efeito.
### Adicionado
- Contato por WhatsApp.

## [0.1.0] - 2026-12-13
### Adicionado
- Primeira versão em roxo e verde, publicada em `gengajogui-sudo/Site-Foxcat`.
- Arquivos de mídia renomeados para minúsculas (`mmv-01.mp4`, `estetica-01.png`...). O GitHub Pages diferencia maiúsculas de minúsculas.
- `.gitignore` para arquivos acima do limite de 100 MB do GitHub.

## [0.0.1] - 2026-12-13
### Adicionado
- Rascunho arco-íris. Não foi publicado e foi substituído pela 0.1.0.
