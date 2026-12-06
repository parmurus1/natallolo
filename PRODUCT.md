# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS with GSAP (ScrollTrigger, Draggable, SplitText) and Lenis smooth scroll, vendored in `vendor/`. No build step. Deployed on Vercel. Confirmed by the user ("use o GSAP").

## Users

One reader: Eloiza ("Lolô"), Murilo's girlfriend. She opens it on her phone on Christmas, from a link Murilo sends on WhatsApp, and he also shows it to her in person. Murilo tests it on a PC. She is an aspiring photographer with a sharp eye (she judges bad photos), reads dark romance (Holly Black's Folk of the Air saga), watches doramas, and listens to Stray Kids, CORTIS, System of a Down, Slipknot, Korn and Chase Atlantic. Her favorite color is blue and her favorite flower is the lily.

## Product Purpose

A Christmas gift: a retrospective of the couple's first year (together since 22/11/2025; first Instagram message on 13/10/2025). Success means she laughs, gets emotional and is impressed. It should feel made by hand for her, never like a template.

## Positioning

Only this couple's material: their real first Instagram DMs, real WhatsApp statistics, inside jokes, stickers she loves, and their photos and videos. Written in Murilo's own voice.

## Operating Context

Mainly mobile (portrait, touch), plus desktop. Opened once with excitement, then revisited. Murilo also shows it to her in person.

## Capabilities and Constraints

- Password gate: `estrelamelhorqueyoshi` (Estrela is her dog, Yoshi is his). Optional lock until Christmas (off while testing).
- Sections the user wants kept: the story of how they met plus the month-by-month timeline, the WhatsApp numbers in Spotify Wrapped style, the interactives (advent calendar, quiz, snow globe, things I love about you), the coupons and the final letter. The user asked to add more sections.
- Background music: the user will send an MP3. No generic or synthesized music. Until the file arrives, the music player waits for it.
- All copy lives in `js/content.js` so Murilo can edit it.
- Leave out fights, politics and family conflicts that appear in the chat export.
- The photo collection uses WhatsApp-compressed images (about 607x1080) and 5 short videos.

## Brand Commitments

- Voice: Murilo talking, young and funny, the way he texts (kkkk, "mano", "mor", "meu bem", lowercase allowed, caps for emphasis). Mixed with real tenderness. No formal or poetic register.
- Nicknames: he calls her Lolô, Mor or Meu bem. She calls him Mor, Nerd, and jokingly "Viado".
- The user asked for a classic, "aesthetic" Christmas look: modern, detailed, visually impressive, with many animations.

## Evidence on Hand

- Photos: `assets/img/*.webp` (favorite: `favorita.webp`, polka-dot top, 22/11/2026; `junina-beijo.webp`, June festa junina).
- Videos: `assets/video/` (danca-espelho, imitando-bichos, lonely-day, biblioteca, cachinhos).
- Stickers she loves: `assets/stickers/` (crianca, princesas, melody, cachorro-touca, dedos-nos-olhos).
- First Instagram DMs (13/10/2025 and 24/10/2025), transcribed in `js/content.js`.
- WhatsApp stats (only what survived a phone change and temporary messages): 17,357 messages; him 11,925 vs her 5,432; "amor"/"mor" 604; "te amo" 85; 381 messages with kkkk (longest: 59 k's); "mano" 394; she says "oxi" 41 vs his 24; peak hour 22h; 785 messages between midnight and 5am; busiest day 03/12/2026 (681); "desculpa" 108 (96 his).
- Missing (do not invent): photos of the ring and Lego lilies, the Japanese immigration museum, Pinacoteca, Resident Evil, first cinema; the karaoke video; photos of the dogs; December 2026 Christmas photos.

## Product Principles

1. Every section uses something only they have: their words, numbers, photos, jokes.
2. It should make her laugh first, then hit her in the heart.
3. Impress on a phone screen: touch-first interactions, smooth motion, fast loading.
4. Murilo can keep editing the content without touching the design.
