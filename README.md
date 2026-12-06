# LOLÔ & MOR · ano um (ver. natal)

Retrospectiva de Natal em formato de álbum de K-pop. Site estático (HTML, CSS e JS puros, sem build), com GSAP e Lenis na pasta `vendor/`.

## Publicar na Vercel

1. Entra em [vercel.com](https://vercel.com) com a conta do GitHub.
2. **Add New → Project** e escolhe o repositório `natallolo`.
3. Framework Preset: **Other**. Não precisa de build command nem de output directory.
4. **Deploy**. A Vercel te dá um link tipo `natallolo.vercel.app`.

Todo push na `main` atualiza o site sozinho (em Settings → Git, a Production Branch tem que ser `main`).

> O `og:image` no `index.html` já aponta pra `https://natallolo.vercel.app/assets/og.jpg`,
> então a capa do álbum aparece na prévia quando você mandar o link no WhatsApp.
> Se o endereço do site mudar, troca esse link também.

## Onde mexer

| O quê | Onde |
|---|---|
| Todos os textos (história, meses, photocards, números, letra, adesivos, quiz, awards, vales, playlist, carta, créditos) | `js/content.js` |
| Senha, data de início, trava até o Natal, música | `CONFIG`, no topo de `js/content.js` |
| Fotos | `assets/img/` (WebP, até 1080px) |
| Vídeos | `assets/video/` (MP4 + uma capa `.webp` com o mesmo nome) |
| Figurinhas | `assets/stickers/` |
| Visual | `css/style.css` |
| Animações e interações | `js/app.js` |

### Música de fundo (MP3)
1. Cria a pasta `assets/audio/` e coloca o arquivo lá, ex.: `assets/audio/musica.mp3`.
2. Em `js/content.js`, preenche:
   ```js
   musica: { arquivo: "assets/audio/musica.mp3", titulo: "nome da música", artista: "quem canta" }
   ```
A música começa quando ela rasga o plástico e dá pra pausar no player de baixo. Ela pausa sozinha quando toca um vídeo ou o Spotify. Sem arquivo, o botão de som nem aparece.

### Fotos que faltam
Cada mês do photobook (`meses`) tem uma lista `midias`. Pra colocar foto, salva em `assets/img/` e adiciona:
```js
midias: [{ foto: "natal-1.webp", leg: "nosso primeiro natal" }]
```
Vídeo: `{ video: "nome-sem-extensao" }` (precisa do `.mp4` e do `.webp` em `assets/video/`).
Mês sem foto mostra o ícone desenhado e um recadinho. Pra trocar o recado, adiciona `vazio: "seu texto"` no mês.
Cada página mostra até 6 fotos/vídeos e o layout se ajusta sozinho à quantidade.

Extras opcionais em `js/content.js`:
- `capaPhotobook: "arquivo.webp"`: foto da capa do photobook (padrão: `jaquetas.webp`).
- `fimPhotobook: "texto"`: recado da última página (a do lado B de 2027).

### Photocards, adesivos e awards
- `photocards`: 16 cartas. Cada uma tem `foto`, a frase da frente e o verso escrito à mão.
- `stickers`: cada adesivo abre uma foto (`foto`) ou um vídeo (`video`) com um texto.
- `awards`: cada prêmio aceita `foto` ou `video`.
- O botão "ver o making of", no final, toca o vídeo `momentos`.

### Trancar até o Natal
Em `js/content.js`, muda `travarAteONatal: false` para `true`. Aí aparece uma contagem regressiva até 24/12 à meia-noite.

### Testar de novo do zero
O site lembra a senha, os photocards, os adesivos e os vales (no navegador dela). Pra zerar, abre numa aba anônima.

## Aviso
A senha só impede que alguém abra o site sem querer. Quem souber o endereço exato de uma foto consegue abrir ela.
