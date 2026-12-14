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
   - Textos: `class="intro"` e a seção `id="contato"`.
   - WhatsApp: busque `554796240480`. Aparece nos links `wa.me`, na variável `ZAP` do `<script>` e no número escrito na seção de pedido.
   - Preço: mude na tabela (`id="precos"`) **e** no `data-preco` do campo correspondente do formulário de pedido.
   - Mensagem automática do WhatsApp: está na função `atualizar()` do `<script>` no fim do `index.html`.
3. Anote no `CHANGELOG.md`.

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
