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
| Todos os textos (história, meses, photocards, números, letra, adesivos, quiz, cabine, vales, playlist, carta, créditos) | `js/content.js` |
| Senha, data de início, trava até o Natal, música | `CONFIG`, no topo de `js/content.js` |
| Fotos | `assets/img/` (WebP, até 1080px) |
| Vídeos | `assets/video/` (MP4 + uma capa `.webp` com o mesmo nome) |
| Figurinhas | `assets/stickers/` |
| Visual | `css/style.css` |
| Animações e interações | `js/app.js` |

### Músicas (MP3)
Ficam em `assets/audio/` e são listadas em `musica`, no `CONFIG` de `js/content.js`:
```js
musica: [
  { arquivo: "assets/audio/breakaway.mp3", titulo: "Breakaway", artista: "Kelly Clarkson" },
  ...
],
musicaDaCarta: "Heaven"
```
- Começam quando ela rasga o plástico e tocam em sequência. O player de baixo tem pausar e próxima.
- Quando ela chega na carta com o som ligado, troca pra `musicaDaCarta`.
- Na playlist (faixa 12), as músicas com o mesmo nome de uma dessas tocam direto no site.
- Pausam sozinhas quando toca um vídeo ou o Spotify.

Pra colocar uma música nova: converte pra MP3 de 128 kbps (fica uns 4 MB) e adiciona na lista.

### Áudio no fim da carta
Grava um áudio (pode ser no próprio zap), converte pra MP3 e salva como `assets/audio/carta.mp3`. Ele aparece embaixo da carta como um áudio do zap, com a sua foto, a onda e o botão de 1x/1.5x/2x. A música do site pausa enquanto ele toca. Sem o arquivo, o áudio não aparece. O texto em cima fica em `audioCarta.rotulo`.

Pra converter um áudio do zap (`.opus`) com ffmpeg:
```bash
ffmpeg -i audio.opus -af loudnorm=I=-16 -c:a libmp3lame -b:a 128k assets/audio/carta.mp3
```

### Cabine de fotos (faixa 09)
`cabine` em `js/content.js`. Cada tira tem 4 fotos de `assets/img/` e uma legenda, e elas saem na ordem da lista. Pra tirar uma foto do ar, é só trocar o nome do arquivo.

### Árvore do final
`arvore.fotos` em `js/content.js`: 15 fotos, da estrela pra base (1, 2, 3, 4 e 5 por fileira). `arvore.estrela` é o q aparece qnd ela toca na estrela.

### Cápsula do tempo
`capsula.texto` em `js/content.js`, um parágrafo por item:
```js
texto: ["Oi mor, se vc tá lendo isso já faz 2 anos", "Te amo"]
```
Enquanto tiver vazio (`[]`), ela não aparece. Com texto, vira um envelope lacrado embaixo da contagem, que só abre na data de `contagem.alvo`. O recado fica escrito no código, então quem abrir o arquivo consegue ler antes.

### Mapa (linha 22 · lolô)
`mapa` em `js/content.js`, dentro da faixa 03, depois do photobook. Cada estação tem `nome`, `quando`, `texto` e, se quiser, `foto`. `baldeacao: true` desenha o anel dourado (lugar que a gnt foi mais de uma vez). A linha vai se desenhando e o trem anda conforme ela desce a página.

### Contagem pros 2 anos
`contagem` em `js/content.js`. `alvo` é a data (22/11/2027). Quando chegar, mostra o texto de `chegou`.

### Lado B (planos de 2027)
`ladoB` em `js/content.js`. Cada faixa é um plano. `dur` é opcional e `title: true` marca a faixa-título. Ela pode dar "pre-save" (coração) em cada uma.

### Retrospectiva do zap (faixa 05)
`numeros` em `js/content.js`. Cada story tem um `vis` que escolhe o desenho: `zap`, `pontos`, `nuvem`, `bolha`, `kkk`, `letreiro`, `relogio`, `calendario`, `figurinhas`, `bolhas` ou `fim`. Sem `vis`, fica só número e texto. `rotulo` é o nome no índice do lado (no PC).

### Fotos que faltam
Cada mês do photobook (`meses`) tem uma lista `midias`. Pra colocar foto, salva em `assets/img/` e adiciona:
```js
midias: [{ foto: "natal-1.webp", leg: "nosso primeiro natal" }]
```
Vídeo: `{ video: "nome-sem-extensao" }` (precisa do `.mp4` e do `.webp` em `assets/video/`).
`perdidas: [["icone", "legenda"]]` faz polaroids vazias (a página de nov a jan usa).
Mês sem foto mostra o ícone desenhado e um recadinho. Pra trocar o recado, adiciona `vazio: "seu texto"` no mês.
Cada página mostra até 6 fotos/vídeos e o layout se ajusta sozinho à quantidade.

Extras opcionais em `js/content.js`:
- `capaPhotobook: "arquivo.webp"`: foto da capa do photobook (padrão: `jaquetas.webp`).
- `fimPhotobook: "texto"`: recado da última página (a do lado B de 2027).

### Photocards e adesivos
- `photocards`: 18 cartas (o fichário tem duas páginas de 9). Cada uma tem `foto`, a frase da frente e o verso escrito à mão.
- `stickers`: cada adesivo abre uma foto (`foto`) ou um vídeo (`video`) com um texto.
- O botão "ver o making of", no final, toca o vídeo `momentos`.

### Trancar até o Natal
Em `js/content.js`, muda `travarAteONatal: false` para `true`. Aí aparece uma contagem regressiva até 24/12 à meia-noite.

### Testar de novo do zero
O site lembra a senha, os photocards, os adesivos, as tiras da cabine, os vales e os pre-saves (no navegador dela). Pra zerar, abre numa aba anônima.

## Aviso
A senha só impede que alguém abra o site sem querer. Quem souber o endereço exato de uma foto consegue abrir ela.
