# Como fazer

Rode todos os comandos no PowerShell, de dentro da pasta `Site-Foxcat`.

Se o PowerShell bloquear os scripts, libere só para a janela atual:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
```

## Ver o site no computador

Abra o `index.html` com dois cliques.

## Adicionar um vídeo novo

1. **Converter** para o formato de web (H.264, só no processador, 2 threads):
   ```powershell
   .\scripts\converter-video.ps1 -Entrada "C:\caminho\Edit10.mov" -Saida midia\mmv\mmv-10.mp4
   ```
2. **Gerar a capa.** Por padrão ela é tirada do meio do vídeo. Para escolher o segundo, use `-Segundo`:
   ```powershell
   .\scripts\gerar-capa.ps1 -Video midia\mmv\mmv-10.mp4
   ```
3. **Colocar no site.** No `index.html`, na seção `id="videos"`, copie uma linha `<div class="vid">` e troque o `poster`, o `src`, o nome e a duração.
4. **Atualizar** o inventário em `docs/DADOS.md` e a seção `[Não lançado]` do `CHANGELOG.md`.
5. **Checar e publicar:**
   ```powershell
   .\scripts\checar-videos.ps1
   .\scripts\publicar.ps1 -Mensagem "Adiciona MMV 10"
   ```

## Adicionar uma estética (imagem)

1. Salve a imagem como `midia/estetica/estetica-08.png` (ou `.webp`). Use nome em minúsculas e sem espaço.
2. No `index.html`, na seção `id="esteticas"`, copie uma linha `<a>…<img>…</a>` e troque o nome do arquivo nos dois lugares.

## Mudar preço, texto ou contato

1. Mude em `docs/DADOS.md`.
2. Mude no `index.html`:
   - Preços: seção `id="precos"`.
   - Textos: a apresentação da capa (`header id="inicio"`, no `<p>` dentro de `.meio`), o `<p class="sub">` de cada guia e a seção `id="contato"`.
   - WhatsApp: busque `554796240480`. Aparece nos links `wa.me`, na variável `ZAP` do `<script>` e no número escrito na seção de pedido.
   - Preço: mude na tabela (`id="precos"`) **e** no `data-preco` do campo correspondente do formulário de pedido.
   - Assistente: mude também o texto `INSTRUCOES` em `api/assistente.js`, senão ele vai responder com o preço antigo.
   - Mensagem automática do WhatsApp: está na função `atualizar()` do `<script>` no fim do `index.html`.
3. Mude também em inglês e espanhol, em `idioma/textos.js` (veja "Mudar ou adicionar uma tradução").
4. Anote no `CHANGELOG.md`.

## Mudar ou adicionar uma tradução

O site tem três idiomas: português (o próprio `index.html`), inglês e espanhol (`idioma/textos.js`). O visitante escolhe no seletor **PT / EN / ES** do topo; a escolha fica salva no navegador. Na primeira visita vale o idioma do navegador. Para mandar um link já em inglês, use `https://sitefoxcat.vercel.app/?lang=en` (ou `?lang=es`).

- **Mudar um texto que já existe:** mude o português no `index.html` e, com a mesma chave (o valor de `data-t`), mude em `en` e `es` no `idioma/textos.js`.
- **Texto novo no HTML:** ponha `data-t="uma.chave"` no elemento e crie `'uma.chave'` em `en` e em `es`. Para placeholder use `data-t-ph`, para `aria-label` use `data-t-aria` e para `alt` use `data-t-alt`. O texto pode ter `<b>` e links.
- **Frase montada pelo script** (mensagem do WhatsApp, chat, total): escreva `t('Frase em português {v}', { v: valor })` no script e crie a mesma frase como chave em `en` e `es`.
- **Esqueceu uma chave?** O site mostra o português naquele ponto, sem erro.
- **Preços** continuam em reais (R$) nos três idiomas. Em inglês o decimal é com ponto (`R$ 2.50`).
- **Assistente:** o site manda o idioma junto com a pergunta e `api/assistente.js` pede ao Gemini para responder nele (lista `IDIOMAS`).
- **Para testar:** troque o idioma no seletor e passe por todas as guias e pelo pedido (os campos de detalhe só aparecem depois de escolher o tipo de comissão).

## Ligar o assistente de IA (uma vez só)

O assistente usa o Gemini por uma função do Vercel (`api/assistente.js`). A chave fica escondida no Vercel. **Nunca coloque a chave no `index.html`, no Git nem num chat**: o repositório é público e qualquer um poderia usá-la.

1. Crie a chave em https://aistudio.google.com/apikey (conta Google do dono).
2. No Vercel: projeto `sitefoxcat` → **Settings → Environment Variables** → **Add**:
   - Name: `GEMINI_API_KEY`
   - Value: a chave
   - Environments: Production (e Preview, se quiser testar)
3. Opcional: `GEMINI_MODEL` com outro modelo. Sem ela, vale o `MODELO_PADRAO` do arquivo.
4. Publique de novo (ou Vercel → Deployments → ⋯ → **Redeploy**). Variável nova só vale num deploy novo.
5. Abra https://sitefoxcat.vercel.app, clique na pílula "dúvidas? fala comigo" (no canto de baixo à direita) e pergunte algo. Clicar no Fox não abre o chat: só o deixa irritado.

Se aparecer "Não consegui responder agora", veja Vercel → projeto → **Logs**. O erro do Gemini aparece lá.

Cuidado com gastos: qualquer pessoa no site pode fazer perguntas. A função já recusa chamadas sem `Origin` (scripts fora do navegador) e limita cada IP a 20 perguntas a cada 10 minutos (`LIMITE_PEDIDOS` e `JANELA_MS`). Esse limite fica na memória de cada instância do Vercel, então não segura um ataque grande: use a camada gratuita do Gemini ou ponha um **teto de gasto** no Google Cloud (Billing → Budgets & alerts) e um limite de cota na API.

Quem passa do limite vê "Não consegui responder agora". Se o Gemini estiver sobrecarregado (erro 503), a função tenta mais uma vez antes de desistir.

## Mexer no Fox do assistente

- **Tamanho e tempos:** em `FoxFlua.montar({...})`, no primeiro `<script>` do fim do `index.html`. `tamanho` é 152 px (no celular o motor usa 116 px), `bravoApos` são os segundos coberto pelo chat até ficar bravo e `intervalo` os segundos entre os passeios.
- **Lugar inicial:** quem já arrastou o Fox vê a posição salva. Para testar o padrão, apague `flua-fox-posicao` (e `flua-gato-posicao`, se existir) no `localStorage` (F12 → Application).
- **Áreas que ele não cobre:** marque com `data-fox-evitar` (hoje: o resumo do pedido, com o total e o botão do WhatsApp). Parado ou jogando notas, o Fox sai de cima delas, e a pílula "fala comigo" some enquanto estaria em cima delas.
- **Campos em que ele escreve:** marque o campo com `data-fox-escrita`. Para campos com nome ou link, use `data-fox-escrita="tracos"` (só rabiscos). Para esconder uma área dele, use `data-fox-privado`.
- **Ver os movimentos:** abra o site, aperte F12 e, no Console, rode `mascote.andar()`, `mascote.comprar()` ou `mascote.falar(1500)`. Troque de guia para ver o portal; clique num campo do pedido para ver o lápis.
- **Animações e desenho:** ficam em `fox/fox-arte.js` e `fox/fox.js`, que vieram prontos do dono. Não redesenhe; se precisar mudar, peça a versão nova a ele.

## Mudar cores

Só nas variáveis `:root`, no topo do `<style>` do `index.html`. Mantenha roxo e verde sóbrios, sem neon (veja `AGENTS.md`). Atualize o `AGENTS.md` se a paleta mudar.

## Publicar

```powershell
.\scripts\publicar.ps1 -Mensagem "O que mudou"
```

O script checa os vídeos, mostra o que vai subir, faz o commit e o push. Se o GitHub pedir login, abre uma janela no navegador.

## Ativar o site no ar (uma vez só)

No GitHub, em Site-Foxcat → **Settings → Pages**: Source **Deploy from a branch**, branch **main**, pasta **/ (root)**, e **Save**. Em alguns minutos o site fica em https://gengajogui-sudo.github.io/Site-Foxcat/.

Repositório privado só tem Pages no plano pago. No grátis, o repositório precisa ser público.

## Problemas comuns

| Problema | Causa e solução |
|---|---|
| O vídeo fica preto ou não toca | O codec não é H.264. Rode `checar-videos.ps1` e reconverta. |
| O push é recusado por arquivo grande | Algum arquivo passa de 100 MB. Reconverta com CRF maior (`-Crf 26`). |
| O push é recusado com "fetch first" | O GitHub tem commits que a cópia local não tem. Rode `git pull --no-rebase` e depois publique de novo. |
| Imagem ou vídeo some só no site publicado | Diferença de maiúsculas no nome. O Pages diferencia `Edit.mp4` de `edit.mp4`. |
| `ffmpeg` não é reconhecido | Rode `winget install Gyan.FFmpeg` ou abra um PowerShell novo. Os scripts também procuram na pasta do winget. |
