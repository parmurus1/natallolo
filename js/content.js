/* ==========================================================================
   CONTEÚDO DO ÁLBUM
   Tudo que aparece escrito no site tá aqui. Pode mexer à vontade.
   Fotos: assets/img · vídeos: assets/video · figurinhas: assets/stickers
   ========================================================================== */

window.CONFIG = {
  inicio: "2025-11-22T00:00:00-03:00",          // dia que a gente conta como o nosso
  primeiraMensagem: "2025-10-13T00:00:00-03:00", // primeiro "oii, tudo bem??"

  senha: {
    ativa: true,
    // ignora espaço, acento e maiúscula: "Estrela melhor que Yoshi" também vale
    texto: "estrelamelhorqueyoshi",
    dica: "dica: quem é melhor, a estrela ou o yoshi? escreve a frase inteira."
  },

  // true = o site só abre dia 24/12 à meia-noite (mostra contagem regressiva)
  travarAteONatal: false,
  natal: "2026-12-24T00:00:00-03:00",

  // tocam em sequência a partir do momento que ela rasga o plástico (e voltam pro começo no fim)
  musica: [
    { arquivo: "assets/audio/breakaway.mp3", titulo: "Breakaway", artista: "Kelly Clarkson" },
    { arquivo: "assets/audio/mrs-magic.mp3", titulo: "Mrs Magic", artista: "Strawberry Guy" },
    { arquivo: "assets/audio/heaven.mp3", titulo: "Heaven", artista: "Bryan Adams" }
  ],
  // quando ela chega na carta com o som ligado, troca pra essa
  musicaDaCarta: "Heaven"
};

window.ALBUM = {
  nome: "LOLÔ & MOR",
  subtitulo: "the 1st anniversary album",
  titulo: "ano um",
  versao: "ver. natal",
  catalogo: "LM-2211",
  contem: "13 faixas · 18 photocards aleatórios · 1 lucky draw · 1 carta escrita à mão (tentei)",

  /* ---------------- LACRE (senha) ---------------- */
  lacre: {
    selo: "lacrado",
    tiragem: "edição única · 1 de 1",
    pedido: "digita a senha pra abrir o lacre",
    erro1: "errou kkkkk tenta de novo",
    erro2: "mor...",
    erro3: "a dica tá aí embaixo, meu bem",
    rasgar: "agora rasga o plástico",
    rasgarDica: "arrasta pro lado"
  },

  /* ---------------- TRACKLIST ---------------- */
  faixas: [
    { id: "t01", titulo: "oii, tudo bem??", feat: "feat. as amigas dela", dur: "3:07" },
    { id: "t02", titulo: "nada ver a gente...", feat: "", dur: "2:22" },
    { id: "t03", titulo: "22.11", feat: "", dur: "4:12", title: true },
    { id: "t04", titulo: "photocards", feat: "", dur: "1:12" },
    { id: "t05", titulo: "17.357", feat: "feat. o whatsapp", dur: "3:03" },
    { id: "t06", titulo: "coisas que eu amo em você", feat: "", dur: "∞" },
    { id: "t07", titulo: "deco stickers", feat: "", dur: "2:24" },
    { id: "t08", titulo: "teste de fã (nível hard)", feat: "", dur: "1:10" },
    { id: "t09", titulo: "lolô awards 2026", feat: "", dur: "2:08" },
    { id: "t10", titulo: "lucky draw", feat: "", dur: "0:08" },
    { id: "t11", titulo: "globo de neve", feat: "", dur: "0:25" },
    { id: "t12", titulo: "no repeat", feat: "feat. sua playlist", dur: "5:05" },
    { id: "t13", titulo: "thanks to", feat: "", dur: "3:00" }
  ],

  /* ---------------- 01 · oii, tudo bem?? ---------------- */
  t01: {
    antes: [
      "tudo começou numa fila de cantina do senac.",
      "você me viu, me achou bonito (óbvio) e eu... nem te vi.",
      "aí suas amigas me acharam e falaram que eu era \"um menino a sua cara\". elas não erraram.",
      "um dia, voltando do intervalo, você virou pra trás, me olhou, riu e virou pra frente de novo. eu fiquei tipo: ???",
      "depois fui encher a garrafinha e do nada suas amigas tavam pedindo meu insta."
    ],
    chat1: {
      data: "13 de out. de 2025 · um dia depois do seu aniversário",
      msgs: [
        ["ela", "Oii, tudo bem??"],
        ["eu", "Opa, tudo sim"],
        ["eu", "E contigo?"],
        ["ela", "Estou bem"],
        ["ela", "Seu nome é Murilo né?"],
        ["eu", "Sim sim, o teu é eloiza?"],
        ["ela", "Isso"],
        ["ela", "Vc é de q curso?"],
        ["eu", "Faço T.I, tô no primeiro ano"],
        ["eu", "Enquanto eles já montaram pc a gnt tá mexendo com word"],
        ["ela", "Ai q bosta hein kkkkkkk"],
        ["ela", "Com todo o respeito"]
      ]
    },
    meio: [
      "você chamou meu curso de bosta na primeira conversa. com todo o respeito, né.",
      "aí a gente parou de conversar. MAS uma semana depois você me viu numa foto do grupo de rpg do senac e inventou a desculpa perfeita:"
    ],
    chat2: {
      data: "24 de out. de 2025",
      msgs: [
        ["ela", "Oii tudo bem?"],
        ["ela", "Eu vi no grupo de RPG que vc jogou uma sessão com o sistema de ordem"],
        ["eu", "Opa tudo sim, e contigo??"],
        ["eu", "Ih caramba, tu joga rpg tb???"],
        ["ela", "Semana que vem eu vou jogar uma campanha de ordem pela primeira vez"],
        ["ela", "Sera que vc poderia me dar umas dicas de como jogar?"],
        ["eu", "Claro que sim, chegando em casa se quiser eu te ligo"],
        ["ela", "Pode ser"]
      ]
    },
    depois: [
      "a \"dica de rpg\" virou uma call de 3 horas.",
      "descobri que você lê dark romance. você descobriu que eu jogo lol. ninguém ali tinha moral pra julgar ninguém."
    ]
  },

  /* ---------------- 02 · nada ver a gente... ---------------- */
  t02: {
    feirinha: "no dia seguinte teve uma feirinha de artes na faculdade. a gente se encontrou de manhã e, quando deu a hora da aula, eu juntei toda a coragem do mundo e soltei:",
    frase: "nada ver a gente...",
    gesto: "*faz o gesto de beijo*",
    selinho: "você entendeu. fomos de mão dada até a sua sala e rolou um selinho. tchau, BV. voltei pra sala flutuando.",
    biblioteca: "no fim do dia você me levou até o segundo andar da biblioteca pra se despedir. outro selinho. pra mim aquilo foi mágico (e ainda é).",
    miope: [
      "aí, nos dias seguintes, você passava por mim no corredor e eu... nada. nem um oi.",
      "você ficou brava, com razão. até descobrir que eu tenho 4 graus de miopia em cada olho."
    ],
    miopeFoco: "eu não tava te ignorando. eu literalmente não tava te vendo.",
    sofa: "uma semana depois, primeiro date na sua casa. seus pais foram pra igreja, eu dei dois tapinhas na perna, você sentou e eu repeti a única fala que eu tinha: \"nada a ver a gente se beijar?\"",
    citacao: "olha, vai ser bem estranho pra você no começo.",
    citacaoDe: "você, com toda a razão",
    beijo: "eu não entendi NADA. você jura que foi ruim. pra mim foi o melhor beijo da história. e eu evoluí rápido, tá?",
    pedido: "no dia 22 de novembro de 2025 a gente decidiu que era namoro. uns dias depois eu pedi pra sua mãe e depois pra você: \"só pra oficializar, quer namorar comigo?\" spoiler: você disse sim."
  },

  /* ---------------- 03 · 22.11 (o ano) ---------------- */
  // midias: { foto: "arquivo.webp" } ou { video: "nome-sem-extensao" }
  meses: [
    { mes: "nov", ano: "2025", titulo: "o começo", icone: "coracao",
      texto: "22/11. o dia que a gente conta. as fotos dessa época morreram junto com meu celular antigo, mas tá tudo salvo aqui na cabeça.",
      midias: [] },
    { mes: "dez", ano: "2025", titulo: "natal separado", icone: "carta",
      texto: "primeiro natal e primeiro ano novo, cada um na sua casa. teve troca de carta: a minha tinha 2 páginas (você sabe que eu escrevo muito).",
      midias: [] },
    { mes: "jan", ano: "2026", titulo: "rip celular", icone: "celular",
      texto: "troquei de celular e perdi TODAS as fotos. primeira mensagem no zap novo: \"se puder mandar uma foto nossa aí pra eu botar de papel de parede\". e às 22:56 desse dia ficou salvo o primeiro \"te amo\".",
      midias: [] },
    { mes: "fev", ano: "2026", titulo: "casa do seu vô, parte 1", icone: "casa",
      texto: "primeira viagem juntos. resultado: a gente imitando bicho e dançando na frente do espelho. ninguém pediu, mas tá aqui.",
      midias: [{ video: "imitando-bichos" }, { video: "danca-espelho" }] },
    { mes: "mar", ano: "2026", titulo: "a aliança", icone: "anel",
      texto: "07/03. dei a aliança, \"a rainha do nada\" (porque você AMA o povo do ar) e um lego de lírios que a gente montou junto.",
      midias: [{ foto: "lego-flor.webp", leg: "eu e os lírios de lego, montados" }] },
    { mes: "abr", ano: "2026", titulo: "museu da imigração japonesa", icone: "museu",
      texto: "nosso primeiro date de sair arrumadinho e passear. muito culto, muito chique. eu virei samurai e fiz amizade com uma capivara.",
      midias: [{ foto: "museu-japones.webp", leg: "samurai de verdade e samurai de mentira" }, { foto: "capivara.webp", leg: "eu e a capivara" }, { foto: "museu-tunel.webp", leg: "tour guiado por mim" }, { foto: "elevador.webp", leg: "selfie no elevador do museu" }] },
    { mes: "jun", ano: "2026", titulo: "festa junina e lírios", icone: "lirio",
      texto: "festa junina na chácara da sua família, os dois de jaqueta de couro. no dia dos namorados te dei um buquê de lírios de limpador de cachimbo e você me deu um lego de f1. e ainda teve pinacoteca e jardim da luz.",
      midias: [{ foto: "junina-beijo.webp", leg: "jaqueta combinando sem combinar" }, { foto: "pinacoteca-quadro.webp", leg: "eu, muito culto" }, { foto: "parque-foto.webp", leg: "a fotógrafa trabalhando no jardim da luz" }, { video: "lego-f1", leg: "o lego de f1" }, { foto: "pinacoteca-1.webp", leg: "pinacoteca" }, { foto: "fotografa.webp", leg: "fotógrafa profissional" }] },
    { mes: "jul", ano: "2026", titulo: "resident evil", icone: "controle",
      texto: "jogamos resident evil 3 juntos na sua casa. num apocalipse zumbi a gente sobrevive: você na frente, eu atrás gritando.",
      midias: [{ video: "resident-evil", leg: "date: resident evil 3" }] },
    { mes: "set", ano: "2026", titulo: "nada de mais", icone: "balao",
      texto: "não aconteceu nada de mais. só 4.965 mensagens no zap.",
      midias: [] },
    { mes: "out", ano: "2026", titulo: "dois aniversários e uma eleição", icone: "bolo",
      texto: "07/10, meu niver. dia 10, casa do seu vô de novo, no fds do seu aniversário (12/10), com direito ao karaokê de milhões. na sexta antes da eleição, mil fotos bobas esperando o seu ônibus. no domingo, shopping morumbi: calça da bershka e a blusinha de bolinha. guarda essa blusinha.",
      midias: [{ foto: "onibus-1.webp" }, { foto: "piscina-1.webp" }, { foto: "onibus-2.webp" }, { foto: "niver-story.webp", leg: "o story do seu niver" }, { foto: "piscina-2.webp" }, { video: "karaoke", leg: "o karaokê de milhões" }] },
    { mes: "nov", ano: "2026", titulo: "um ano", icone: "estrela",
      texto: "22/11/2026: outback e passeio no morumbi, com foto do papai noel que a fotógrafa (você) REPROVOU. e a blusinha de bolinha apareceu na nossa foto favorita. dia 28 ainda teve o niver do seu vô, com chuva e com a minha mãe.",
      midias: [{ foto: "favorita.webp" }, { foto: "noel-1.webp", leg: "reprovada" }, { foto: "outback-1.webp" }, { foto: "bolinhas-1.webp" }, { foto: "chuva-1.webp" }, { foto: "festa-1.webp" }] },
    { mes: "dez", ano: "2026", titulo: "natal juntos", icone: "arvore",
      texto: "o primeiro natal juntos. essa página a gente preenche no dia 25.",
      midias: [] }
  ],

  // recado da última página do photobook
  fimPhotobook: "o resto das páginas tá em branco. a gente preenche junto. (a tracklist do lado B tá lá no final.)",

  /* ---------------- 04 · photocards ---------------- */
  photocards: [
    { foto: "favorita.webp", verso: "a nossa favorita. 22.11.26", raro: true },
    { foto: "onibus-1.webp", verso: "esperando seu ônibus, sexta antes da eleição" },
    { foto: "junina-beijo.webp", verso: "festa junina. jaqueta combinando sem combinar" },
    { foto: "noel-1.webp", verso: "a foto que a fotógrafa reprovou" },
    { foto: "quarto-1.webp", verso: "a gente é muito bonito né" },
    { foto: "dormindo-1.webp", verso: "eu dormindo na biblioteca. foto tirada sem autorização" },
    { foto: "piscina-1.webp", verso: "casa do seu vô, out/26" },
    { foto: "senac-1.webp", verso: "senac, dia gelado" },
    { foto: "manhattan-2.webp", verso: "você de capuz, eu de grude" },
    { foto: "chuva-1.webp", verso: "niver do seu vô, chovendo" },
    { foto: "bolinhas-3.webp", verso: "a blusinha de bolinha, de novo" },
    { foto: "stones-1.webp", verso: "eu de rolling stones, você linda" },
    { foto: "jaquetas.webp", verso: "festa junina. jaqueta de couro, os dois. dupla perigosa" },
    { foto: "espelho-oculos.webp", verso: "dia do primeiro cinema. óculos escuros e zero vergonha" },
    { foto: "camera-espelho.webp", verso: "na sua casa, dia do corte de cabelo. a fotógrafa e o modelo exclusivo dela" },
    { foto: "elevador.webp", verso: "elevador do museu japonês. foto no espelho: obrigatória" },
    { foto: "selfie-predio.webp", verso: "senac. eu deitado no seu colo, zero vergonha" },
    { foto: "onibus-4.webp", verso: "mais uma foto boba esperando seu ônibus" }
  ],

  /* ---------------- 05 · 17.357 (números do zap) ---------------- */
  numeros: [
    // vis: o desenho de cada story · rotulo: o nome no índice (aparece no pc)
    { rotulo: "o zap", vis: "zap", grande: "", texto: "desde que eu troquei de celular (e perdi tudo), o zap guardou umas coisas.", intro: true,
      bolhas: [["ela", "Oii, tudo bem??"], ["eu", "Opa, tudo sim"], ["eu", "E contigo?"]] },
    { rotulo: "mensagens", vis: "pontos", grande: "17.357", conta: 17357, texto: "mensagens. e olha que as mensagens temporárias comeram meio ano.", legenda: "cada bolinha = 100 mensagens" },
    { rotulo: "quem fala mais", grande: "11.925", conta: 11925, texto: "minhas. 5.432 suas. sim, o grude sou eu. culpado.", barra: [11925, 5432] },
    { rotulo: "amor / mor", vis: "nuvem", palavras: ["amor", "mor"], grande: "604", conta: 604, texto: "vezes \"amor\" ou \"mor\". 560 minhas, 44 suas. eu contei cada uma das suas, tá." },
    { rotulo: "te amo", vis: "bolha", bolha: "te amo", hora: "22:56", dia: "3 de janeiro de 2026", grande: "85", conta: 85, texto: "\"te amo\" escritos. o primeiro que sobreviveu foi esse aí. os falados não dá pra contar." },
    { rotulo: "kkkk", vis: "kkk", grande: "381", conta: 381, texto: "mensagens com kkkk. a maior risada teve 59 k's:", extra: "kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk" },
    { rotulo: "palavra do ano", vis: "letreiro", palavra: "mano", grande: "mano", texto: "a palavra mais dita do namoro: 394 vezes. muito romântico. a sua é \"oxi\": você mandou 41, eu só 24." },
    { rotulo: "horário nobre", vis: "relogio", hora: 22, grande: "22h", texto: "nosso horário nobre: 2.307 mensagens. e 785 entre meia-noite e 5 da manhã, quando a gente devia tá dormindo." },
    { rotulo: "o dia recorde", vis: "calendario", dia: "03", mes: "dez", grande: "681", conta: 681, texto: "mensagens num dia só: 03/12, o dia que a gente mais falou. assunto? não faço ideia." },
    { rotulo: "figurinhas", vis: "figurinhas", grande: "5.241", conta: 5241, texto: "fotos, áudios e figurinhas. 90% figurinha bizarra." },
    { rotulo: "sptrans", vis: "bolhas", bolhas: [["eu", "cheguei", "106"], ["eu", "ônibus", "94"], ["eu", "trem", "70"]], grande: "106", conta: 106, texto: "\"cheguei\", 94 \"ônibus\" e 70 \"trem\". um namoro patrocinado pela sptrans." },
    { rotulo: "desculpa", vis: "bolhas", bolhas: [["eu", "desculpa"], ["eu", "desculpaaa"], ["ela", "desculpa"], ["eu", "desculpa mor"]], grande: "108", conta: 108, texto: "\"desculpa\". 96 são meus. míope, mas educado." },
    { rotulo: "fim", vis: "fim", grande: "∞", texto: "nenhum número explica esse ano. mas foi legal contar.", fim: true }
  ],


  /* ---------------- 06 · coisas que eu amo em você (letra) ---------------- */
  letra: [
    { parte: "verso 1", linhas: [
      "eu amo o seu cabelo",
      "cacheado, liso, trançado, todas as versões",
      "o seu sorriso, o seu olhar",
      "a sua boca, o seu nariz, o seu cheiro"
    ] },
    { parte: "pré-refrão", linhas: [
      "o jeito que você dança (muito bem, inclusive)",
      "o seu estilo, as suas brincadeiras",
      "o seu humor que me faz chorar de rir"
    ] },
    { parte: "refrão", refrao: true, linhas: [
      "o seu beijo, o seu abraço, o seu toque",
      "o cheiro da sua boca quando a gente se beija",
      "e o jeito que você me ama"
    ] },
    { parte: "verso 2", linhas: [
      "seus hobbies, do dorama ao slipknot",
      "você mexendo a língua de boca aberta pra me provocar",
      "você dormindo babando no travesseiro",
      "seu olho de fotógrafa que reprova até o papai noel"
    ] },
    { parte: "ponte", linhas: [
      "\"a falsidade de hoje em dia não me surpreende\"",
      "(você cantando isso é a coisa mais linda do mundo)"
    ] },
    { parte: "refrão final", refrao: true, linhas: [
      "eu amo você, lolô",
      "em todas as versões"
    ] }
  ],
  // figurinhas do lado da letra: número da linha (contando do 0) → [figurinha, legenda]
  letraFigurinhas: {
    4: ["princesas", "a gente dançando, aparentemente"],
    6: ["crianca", "eu rindo das suas piadas"],
    7: ["melody", "eu indo buscar meu abraço"],
    12: ["cachorro-touca", "você indo babar no travesseiro"],
    13: ["dedos-nos-olhos", "eu depois que você reprova a foto"]
  },

  /* ---------------- 07 · deco stickers (advento) ---------------- */
  // tipo: texto · figurinha · video · foto
  stickers: [
    { tipo: "texto", titulo: "a primeira mensagem", texto: "13/10/2025, um dia depois do seu niver. você abriu com \"Oii, tudo bem??\". com DOIS pontos de interrogação." },
    { tipo: "figurinha", img: "crianca", texto: "eu quando você fala que nosso primeiro beijo foi ruim" },
    { tipo: "texto", titulo: "ai meu deus", texto: "\"ai meu deus, acerola, goiaba, morango, abacaxi, laranja...\" impossível falar isso sem fazer a voz." },
    { tipo: "texto", titulo: "co-me-ço é to-do dia", texto: "palavras da malévola, a maior filósofa da internet. a gente repete com a entonação certinha, sílaba por sílaba." },
    { tipo: "video", video: "lonely-day", texto: "um fone pra cada um. lonely day." },
    { tipo: "figurinha", img: "cachorro-touca", texto: "você indo dormir (e babar no travesseiro)" },
    { tipo: "video", video: "caretas", texto: "33 segundos de careta e você continua linda. como assim?" },
    { tipo: "texto", titulo: "coisas que te deixam feliz", texto: "nutella, cookie, brownie, pipoca, chicken duplo do bk, hambúrguer do outback, comida japonesa e eu. (nessa ordem? nem quero saber)" },
    { tipo: "texto", titulo: "um minuto de silêncio", texto: "pelo kumon." },
    { tipo: "figurinha", img: "dedos-nos-olhos", texto: "eu tentando te achar no corredor do senac" },
    { tipo: "texto", titulo: "fato científico", texto: "dependendo do sapato, eu sou um pouco menor que você. DEPENDENDO do sapato." },
    { tipo: "texto", titulo: "debate encerrado", texto: "a senha desse site diz que a estrela é melhor que o yoshi. assinado sob pressão. o yoshi tá sabendo." },
    { tipo: "figurinha", img: "melody", texto: "eu indo te buscar com a cestinha cheia de saudade" },
    { tipo: "video", video: "lingua", texto: "quem provoca quem? (dessa vez fui eu)" },
    { tipo: "video", video: "jogando", texto: "gameplay oficial da lolô no overcooked 2. narração: eu." },
    { tipo: "foto", foto: "lego-flor.webp", texto: "já foram de lego e de limpador de cachimbo. um dia vai ser um buquê de verdade, gigante." },
    { tipo: "foto", foto: "noel-1.webp", texto: "a foto que a fotógrafa reprovou. eu acho ótima." },
    { tipo: "texto", titulo: "primeiro cinema", texto: "o drama, com pedro, madu, rafaela, gustavo, beatriz e o arthur. romântico? zero. inesquecível? muito." },
    { tipo: "video", video: "karaoke", texto: "o karaokê de milhões, na casa do seu vô, semana do seu niver. setlist: skyfall, slipknot, in the end, numb, bring me to life e join me in death. ninguém saiu ileso." },
    { tipo: "video", video: "sem-voce", texto: "avião sem asa, piu-piu sem frajola... sou eu assim sem você." },
    { tipo: "texto", titulo: "no é no", texto: "\"no é no, no é no.\" veio de um meme e virou lei aqui dentro." },
    { tipo: "texto", titulo: "a rainha do nada", texto: "veio junto com a aliança. mas você é rainha de tudo, né." },
    { tipo: "texto", titulo: "homenagem", texto: "ao murilo de 2025, que falou \"nada ver a gente...\" e fez o gesto de beijo. deu certo, campeão." },
    { tipo: "texto", titulo: "feliz natal", texto: "o último sticker é a carta. ela tá lá no final, na faixa 13.", irPara: "t13" }
  ],

  /* ---------------- 08 · teste de fã ---------------- */
  quiz: [
    { p: "onde a gente se conheceu?", o: ["no senac", "num show do slipknot", "no kumon", "na fila do bk"], c: 0, r: "senac, numa fila de cantina." },
    { p: "qual foi a desculpa pra puxar papo de novo?", o: ["pedir cola", "dicas de rpg", "perguntar de lol", "pedir carona"], c: 1, r: "\"dicas de ordem paranormal\". super suspeito." },
    { p: "quanto tempo durou nossa primeira call?", o: ["15 min", "umas 3 horas", "1 hora", "caiu na hora"], c: 1, r: "umas 3 horas." },
    { p: "por que eu passava por você e não falava nada?", o: ["timidez", "tava bravo", "4 graus de miopia", "fone de ouvido"], c: 2, r: "eu literalmente não enxergava." },
    { p: "qual livro veio junto com a aliança?", o: ["o príncipe cruel", "a rainha do nada", "o rei perverso", "as vantagens de ser invisível"], c: 1, r: "a rainha do nada." },
    { p: "onde foi nosso primeiro date?", o: ["pinacoteca", "outback", "museu da imigração japonesa", "shopping morumbi"], c: 2, r: "museu da imigração japonesa, em abril." },
    { p: "o buquê do dia dos namorados era de quê?", o: ["papel crepom", "limpador de cachimbo", "lego", "chocolate"], c: 1, r: "limpador de cachimbo. o de lego foi o da aliança." },
    { p: "qual palavra mais apareceu no nosso zap?", o: ["amor", "mano", "kkkk", "oxi"], c: 1, r: "\"mano\", 394 vezes. romântico." },
    { p: "qual lego você me deu?", o: ["fórmula 1", "star wars", "lírios", "harry potter"], c: 0, r: "fórmula 1." },
    { p: "complete: \"co-me-ço é...\"", o: ["to-do dia", "a-ma-nhã", "de-pois", "na se-gun-da"], c: 0, r: "\"CO-ME-ÇO É TO-DO DIA.\" palavras da malévola." },
    { p: "onde a gente comemorou um ano?", o: ["outback", "bk", "japonês", "pizzaria"], c: 0, r: "outback." }
  ],

  /* ---------------- 09 · lolô awards 2026 ---------------- */
  awards: [
    { cat: "figurinha do ano", ganha: "a criança banguela", img: "crianca", obs: "unanimidade do júri (eu)" },
    { cat: "foto mais reprovada", ganha: "papai noel do morumbi", foto: "noel-1.webp", obs: "reprovada pela fotógrafa oficial" },
    { cat: "palavra do ano", ganha: "mano", obs: "394 vezes. vergonha" },
    { cat: "maior risada", ganha: "kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk", obs: "59 k's. recorde mundial" },
    { cat: "revelação do ano", ganha: "o murilo aprendendo a beijar", obs: "evolução histórica" },
    { cat: "música do ano", ganha: "lonely day", video: "lonely-day", obs: "um fone pra cada um" },
    { cat: "date do ano", ganha: "outback de um ano", foto: "outback-1.webp", obs: "aniversário de namoro, 22.11" },
    { cat: "show do ano", ganha: "o karaokê de milhões", video: "karaoke", obs: "skyfall, slipknot e linkin park. ingressos esgotados" },
    { cat: "coreografia do ano", ganha: "a trend da cozinha", video: "trend", obs: "gravada no dia do corte de cabelo. ensaiamos zero vezes" },
    { cat: "melhor date cultural", ganha: "pinacoteca", foto: "pinacoteca-quadro.webp", obs: "eu fingindo que entendo de arte" },
    { cat: "dupla do apocalipse", ganha: "resident evil 3", video: "resident-evil", obs: "você atirando, eu gritando" },
    { cat: "bordão do ano", ganha: "no é no, no é no", obs: "fonte: um meme. frequência: diária" },
    { cat: "presente do ano", ganha: "o lego de f1", foto: "lego-f1.webp", obs: "montado com todo o respeito" },
    { cat: "melhor pessoa do mundo", ganha: "você, lolô", foto: "favorita.webp", obs: "não teve nem concorrência", final: true }
  ],

  /* ---------------- 10 · lucky draw (vales) ---------------- */
  vales: [
    { t: "um abraço de 10 minutos", d: "sem soltar. nem pra pegar o celular." },
    { t: "um brownie com nutella", d: "feito ou comprado por mim. entregue em mãos." },
    { t: "maratona de dorama", d: "você escolhe, eu assisto sem reclamar (vou tentar)." },
    { t: "um chicken duplo do bk", d: "com batata. na hora que você quiser." },
    { t: "ganhar uma discussão", d: "válido uma vez. usa com sabedoria." },
    { t: "um ensaio de fotos", d: "eu viro modelo, você dirige, e eu faço TODAS as poses." },
    { t: "um date no outback", d: "porque um ano só não basta." },
    { t: "cafuné até dormir", d: "babar no travesseiro está liberado." }
  ],

  /* ---------------- 12 · no repeat (playlist) ---------------- */
  // spotify: id da faixa no spotify (o que vem depois de /track/ no link)
  playlist: [
    { nome: "I Love You", artista: "Fontaines D.C.", spotify: "5XhMgAWzou6EjDmQtoyoZE" },
    { nome: "Mrs Magic", artista: "Strawberry Guy", spotify: "0TZejo18HlJ86OrWNsXKnw", nota: "a versão com cordas" },
    { nome: "Join Me in Death", artista: "HIM", spotify: "089jl361OtZ6VpYvhgPiTS" },
    { nome: "Lonely Day", artista: "System of a Down", spotify: "4xBHZ2Mr0gCdFYXrPZuYXO", nota: "a dos fones" },
    { nome: "Consume", artista: "Chase Atlantic", spotify: "0X2bh8NVQ8svDQIn2AdCbW" },
    { nome: "Go Away", artista: "Weezer", spotify: "1O9D7P7Z1wMJXW19zTXrXi" },
    { nome: "Breakaway", artista: "Kelly Clarkson", spotify: "" },
    { nome: "Heaven", artista: "Bryan Adams", spotify: "" }
  ],
  artistas: ["Stray Kids", "CORTIS", "System of a Down", "Slipknot", "Korn", "Chase Atlantic"],

  /* ---------------- 13 · thanks to (carta) ---------------- */
  carta: [
    "lolô,",
    "mano. faz um ano e pouco que uma menina virou pra trás no corredor do senac, riu da minha cara e virou pra frente de novo. eu não fazia ideia, mas ali começou a melhor coisa que já me aconteceu.",
    "(e sim, depois eu passei por você mil vezes sem te ver. 4 graus em cada olho. já fui perdoado, mas fica registrado: eu não tava te ignorando, eu tava cego.)",
    "esse ano teve de tudo. \"dica de rpg\" que virou 3 horas de call. um selinho antes da aula que me deixou bobo o dia inteiro. um primeiro beijo que você jura que foi ruim (pra mim foi ótimo, obrigado). aliança, livro da holly black, lírio de lego e de limpador de cachimbo. museu, pinacoteca, resident evil, overcooked, duas viagens pro seu vô (uma delas com o karaokê de milhões). outback de um ano e uma foto com o papai noel que você reprovou.",
    "nem tudo foi fácil, e a gente nem sempre acertou de primeira. mas a gente sempre escolheu ficar, e eu tenho muito orgulho da gente por isso.",
    "eu amo seu sorriso, seu cabelo em todas as versões, seu humor, o jeito que você dança, a língua mexendo pra me provocar e até você babando no travesseiro. amo o jeito que você me ama.",
    "ano passado cada um passou o natal na sua casa. esse é o primeiro que a gente passa junto, e eu quero que seja o primeiro de muitos. não sei o que 2027 vai trazer, mas quero descobrir do seu lado. de mão dada, igual naquele dia da feirinha, indo até a sua sala.",
    "feliz natal, meu bem. te amo. oficialmente 85 vezes no zap e infinitas fora dele."
  ],
  assinatura: "seu mor (e nerd, e às vezes viado kkkkk)\nmurilo",

  /* ---------------- lado B (planos de 2027) ---------------- */
  // dur é opcional. title: true marca a faixa-título
  ladoB: {
    chamada: "próximo álbum",
    titulo: "ano dois",
    lancamento: "lançamento: 2027 · tracklist provisória",
    faixas: [
      { t: "comprar uma caixa de pacotes de carta pokémon e abrir juntos" },
      { t: "meu brownie dar certo" },
      { t: "comprar uma aliança nova", title: true },
      { t: "focar no vestibular juntos" },
      { t: "acompanhar o seu crescimento" },
      { t: "dar apoio em qualquer momento" },
      { t: "continuar te amando MUITO", dur: "∞" },
      { t: "uns 10.000 beijos", dur: "10.000x" },
      { t: "uns 50.000 abraços", dur: "50.000x" }
    ],
    dica: "dá pre-save nas faixas que você quer",
    completo: "pre-save em tudo. agora é só esperar 2027."
  },

  /* ---------------- créditos ---------------- */
  creditos: [
    ["produção executiva", "murilo"],
    ["direção de fotografia", "eloiza (reprovou o papai noel)"],
    ["roteiro", "a vida"],
    ["cupidas oficiais", "as amigas dela"],
    ["figurinhas", "a criança banguela, as princesas dançando, a my melody com cestinha, o cachorro de touca e a mulher com os dedos no olho"],
    ["patrocínio", "sptrans, outback e bk (chicken duplo)"],
    ["agradecimento especial", "estrela e yoshi (a estrela é melhor, segundo a senha)"],
    ["trilha sonora", "kelly clarkson, strawberry guy e bryan adams"],
    ["consultoria motivacional", "malévola (co-me-ço é to-do dia)"],
    ["revisão", "um míope de 4 graus"],
    ["aviso", "nenhum míope foi ferido na produção deste álbum"]
  ],
  copyright: "© 2026 mor entertainment · todos os direitos reservados pra você"
};
