# Lolô & Mor 🎄

Retrospectiva de Natal: um site estático (HTML, CSS e JavaScript puros, sem build).

## Publicar na Vercel

1. Entre em [vercel.com](https://vercel.com) com a sua conta do GitHub.
2. **Add New → Project** e escolha o repositório `natallolo`.
3. Framework Preset: **Other**. Não precisa de build command nem de output directory.
4. **Deploy**. Pronto, a Vercel te dá um link tipo `natallolo.vercel.app`.

Cada vez que você der push no GitHub, a Vercel atualiza o site sozinha.

> Depois de publicar, troque no `index.html` a linha
> `<meta property="og:image" content="assets/og.jpg">`
> pelo link completo (ex.: `https://natallolo.vercel.app/assets/og.jpg`).
> Assim a prévia do presente aparece certinho quando você mandar o link no WhatsApp.

## Onde mexer

| O quê | Onde |
|---|---|
| Todos os textos, legendas, quiz, vales, advento, carta | `js/content.js` |
| Senha, data de início, trava até o Natal, música | `CONFIG`, no topo de `js/content.js` |
| Fotos | `assets/img/` (WebP, até 1080px) |
| Vídeos | `assets/video/` (MP4 + uma imagem `.webp` de capa com o mesmo nome) |
| Figurinhas | `assets/stickers/` |
| Visual | `css/style.css` |

### Trancar até o Natal
Em `js/content.js`, mude `travarAteONatal: false` para `true`. Ela vai ver uma contagem regressiva até 24/12 à meia-noite.

### Música de verdade
Coloque um MP3 em `assets/audio/musica.mp3` e, em `js/content.js`, preencha `arquivo: "assets/audio/musica.mp3"`.
Sem arquivo, toca "Noite Feliz" numa caixinha de música gerada pelo próprio site.

### Fotos do Natal (dezembro)
No mês de dezembro em `js/content.js`, adicione itens em `midias`, por exemplo:
```js
midias: [
  { foto: "natal-1.webp", legenda: "nosso primeiro Natal juntos" }
]
```

### Testar de novo do zero
O site lembra a senha, os enfeites, as portas e os vales que ela já abriu (no próprio navegador).
Para zerar, abra o site numa aba anônima.

## Aviso
A senha só impede que alguém abra o site sem querer. Quem souber o endereço exato de uma foto consegue abri-la.
