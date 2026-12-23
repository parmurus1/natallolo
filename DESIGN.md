# Design

<!-- impeccable:design-schema 1 -->

## World

A physical K-pop album, Christmas edition, made for one reader. The site behaves like the object: a sealed box with plastic wrap and a "lacrado" sticker, a password label, a tear strip, an unboxing where photocards burst out, then the booklet in order: tracklist, 13 tracks, credits. Rejected on purpose: cream Christmas cards with serif type, generic vertical timelines, glassy SaaS cards.

## Color

| Token | Value | Role |
|---|---|---|
| `--cereja` | `#a3001a` | Full-bleed cover red, primary field, CTAs on light |
| `--cereja-escuro` | `#5c000d` | Depth, scrollbar track, text on pink |
| `--cobalto` | `#1f3ae0` | Her color. Photocards, quiz, handwriting accents, focus ring on light |
| `--noite` | `#060a26` | Track 01 and 11 night fields |
| `--gelo` | `#eef0f4` | Photobook paper, tracklist, light fields |
| `--tinta` / `--tinta-2` | `#0d0f1a` / `#4a4f63` | Text on light |
| `--rosa`, `--menta`, `--ouro`, `--pinho` | `#ff8fc8`, `#8ff0c8`, `#f0c75e`, `#0b6b47` | Sticker sheet, stories, rare card |
| `--holo`, `--cromo` | gradients | Only on objects: CD, photocards, sticker sheet, seal, globe base |

Each track owns one field color (`.faixa--noite|gelo|cereja|cobalto|preto|prata|papel`). Holographic and chrome never touch text.

## Type

- **Archivo** variable (wdth 62–125, wght 100–900), self-hosted. Display at `font-stretch: 116–125%`, weight 850–900, tight negative tracking, capped at 6rem. Body at 100%, 1.0625rem, line-height 1.55.
- **Lolo Mao** (`fonts/lolo-mao.woff2`: Nanum Pen Script plus hand-drawn Portuguese accents, which the original lacks) for everything handwritten: feats, photocard backs, captions, the letter, error messages.
- Numbers use `tabular-nums` (durations, counters, running time).

## Grammar

Real album furniture carries the structure: track numbers in circles, durations, a "title" badge, catalog number `LM-2211`, generated barcodes, a "tocando agora" mini player (shows the current song name in pink while music plays, with a skip button), "thanks to" and credits. No eyebrows above headings.

## Motion

One orchestrated moment: the unboxing (plastic flies off, box spins 360°, five photocards burst and fall, confetti, running time appears). Everything else serves reading: title chars rise through line masks, statements light word by word on scroll, chats pinned to the scroll, a horizontal photobook pinned to the scroll, karaoke fill by clip-path per visual line, a blur-to-focus "myopia" scrub, the letter lighting word by word. Easing is `expo.out`/`power3.out`, with `back.out` only for playful objects (stickers, cards). `prefers-reduced-motion` drops scrubs, pins' decoration, snow and fireworks, and shows the karaoke and letter fully lit.

## Components

Gate (`.lacre`), 3D box (`.caixa` with front, both sides, top, back with a mini tracklist), CD (`.cd`), phone chat (`.tel`), photobook page (`.pagina`: polaroids in an adaptive grid set by `data-n` 2–6, each tilted by `--r` and cropped with object-fit cover, or a dashed empty slot with a drawn line icon; from 900px it opens as a two-page spread with a spine, text on the left, photos on the right), photocard (`.pc`, flip plus pointer-following holo) and binder (two 9-pocket pages, `.binder__pagina`, with a ringed spine), stories (`.stories` inside `.zap`: a 9:16 container-query card with an Instagram-style header and one drawing per slide (`vis`): WhatsApp bubbles with read ticks, a dot grid where each dot is 100 messages, a word cloud, a typing indicator, outlined marquee rows, a clock that spins to 22h, a tear-off calendar, flying stickers. The big number is fitted to the card width by JS. On desktop an index sits beside it and the active item takes the slide color. Tap and hold.), karaoke line (`.linha`), sticker sheet (`.adesivo`), quiz card, photo booth (`.cabine`: cereja machine with a lit cream sign and a cobalt pleated curtain that closes, four flashes, then a white four-frame strip feeds out of a metal slot in jerks and develops from washed grey to color; collected strips hang from a line by gold pegs), closing Christmas tree (`.arvore`: green five-tier silhouette, 15 tilted polaroids that drop in row by row, light strings and a gold star that lands last), time capsule (`.capsula`: cream envelope with a cereja wax seal, locked until the countdown date), metro map (`.mapa`: black line sign with cobalt badge, a cobalt track drawn by scroll scrub with a white train riding it, white station dots, gold-ringed interchange stations, accordion panels with a tilted polaroid), WhatsApp voice note (`.audiozap`: green bubble, avatar, seekable bar waveform, speed pill), countdown (`.contagem`: four tabular-number boxes), scratch card (canvas), snow globe (canvas physics), playlist rows with lazy Spotify embeds, ruled letter (`.carta`), lado B teaser (`.ladob`: next album on a night card, spinning cobalt CD, "coming soon" seal, 2027 plans as a tracklist with pre-save hearts), bottom sheets (`.folha`, `.gaveta`), lightbox (`.visor`), sticker pop (`.fig-pop`).

## Craft floor notes

Themed `::selection`, scrollbar, caret and focus rings per field. Grain overlay at 5.5%. Touch targets ≥ 44px. Every image and video sits inside its block at 360–1920px wide (checked with an overflow audit after clearing GSAP from-states). Closing a sheet and jumping to a track reopens scrolling first, then scrolls. All copy in `js/content.js`. No emoji as icons; month icons are authored 64×64 line SVGs drawn on scroll.
