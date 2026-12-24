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
    dica: "Dica: quem é melhor, a estrela ou o yoshi? Escreve a frase inteira"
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
    erro1: "Errou KKKKKK tenta de novo",
    erro2: "Mor...",
    erro3: "A dica tá aí embaixo meu bem",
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
    { id: "t09", titulo: "cabine de fotos", feat: "", dur: "0:04" },
    { id: "t10", titulo: "lucky draw", feat: "", dur: "0:08" },
    { id: "t11", titulo: "globo de neve", feat: "", dur: "0:25" },
    { id: "t12", titulo: "no repeat", feat: "feat. sua playlist", dur: "5:05" },
    { id: "t13", titulo: "thanks to", feat: "", dur: "3:00" }
  ],

  /* ---------------- 01 · oii, tudo bem?? ---------------- */
  t01: {
    antes: [
      "Tudo começou numa fila de cantina do senac",
      "Vc me viu e me achou bonito. Eu nem te vi",
      "Aí suas amigas me acharam e falaram q eu era \"um menino a sua cara\"",
      "Um dia voltando do intervalo vc virou pra trás, me olhou, riu e virou pra frente de novo. Eu fiquei tipo ???",
      "Depois fui encher a garrafinha e do nada suas amigas tavam pedindo meu insta"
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
      "Vc chamou meu curso de bosta na primeira conversa KKKKKK com todo o respeito né",
      "Aí a gnt parou de conversar. Uma semana depois vc me viu numa foto do grupo de rpg do senac e mandou isso:"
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
      "A dica de rpg virou uma call de 3 horas",
      "Eu descobri q vc lê dark romance e vc descobriu q eu jogo lol. Nenhum dos dois tinha moral pra julgar o outro KKKK"
    ]
  },

  /* ---------------- 02 · nada ver a gente... ---------------- */
  t02: {
    feirinha: "No dia seguinte teve uma feirinha de artes na faculdade. A gnt se encontrou de manhã e qnd deu a hora da aula eu juntei toda a coragem q eu tinha e falei:",
    frase: "nada ver a gente...",
    gesto: "*faz o gesto de beijo*",
    selinho: "Vc entendeu. Fomos de mão dada até a sua sala e rolou um selinho, eu era BV até ali. Voltei pra minha sala flutuando",
    biblioteca: "No fim do dia vc me levou até o segundo andar da biblioteca pra se despedir e rolou outro. Pra mim aquilo foi mágico e ainda é",
    miope: [
      "Aí nos dias seguintes vc passava por mim no corredor e eu nem dava oi",
      "Vc ficou brava, com razão, até descobrir q eu tenho 4 graus de miopia em cada olho"
    ],
    miopeFoco: "Eu n tava te ignorando, eu literalmente n tava te vendo",
    sofa: "Uma semana depois teve o primeiro date na sua casa. Seus pais foram pra igreja, eu dei dois tapinhas na perna, vc sentou e eu repeti a única fala q eu tinha: \"nada a ver a gente se beijar?\"",
    citacao: "Olha, vai ser bem estranho pra você no começo",
    citacaoDe: "você",
    beijo: "Eu n entendi NADA. Vc jura q foi ruim, pra mim foi o melhor beijo da história. E eu evoluí rápido KKKKK",
    pedido: "No dia 22 de novembro de 2025 a gnt decidiu q era namoro. Uns dias depois eu pedi pra sua mãe e depois pra você: \"só pra oficializar, quer namorar comigo?\" E vc disse sim"
  },

  /* ---------------- 03 · 22.11 (o ano) ---------------- */
  // midias: { foto: "arquivo.webp" } ou { video: "nome-sem-extensao" }
  meses: [
    { mes: "nov–jan", ano: "25/26", titulo: "as fotos q morreram", icone: "celular",
      texto: "22/11 é o dia q a gnt conta. Depois teve o primeiro natal e o primeiro ano novo, cada um na sua casa, e a carta q eu te dei tinha 2 páginas. Aí em janeiro eu troquei de celular e perdi TODAS as fotos. Mas às 22:56 desse dia ficou salvo o primeiro te amo",
      // polaroids vazias: [ícone, legenda]
      perdidas: [["celular", "rip celular"], ["coracao", "22/11"], ["carta", "natal separado"]],
      midias: [] },
    { mes: "fev", ano: "2026", titulo: "casa do seu vô, parte 1", icone: "casa",
      texto: "Primeira viagem juntos. Resultado: a gnt imitando bicho e dançando na frente do espelho KKKKK",
      midias: [{ video: "imitando-bichos" }, { video: "danca-espelho" }] },
    { mes: "mar", ano: "2026", titulo: "a aliança", icone: "anel",
      texto: "07/03, dei a aliança, o livro \"a rainha do nada\" pq vc AMA o povo do ar, e um lego de lírios q a gnt montou junto",
      midias: [{ foto: "lego-flor.webp", leg: "eu e os lírios de lego, montados" }] },
    { mes: "abr", ano: "2026", titulo: "museu da imigração japonesa", icone: "museu",
      texto: "Nosso primeiro date de sair arrumadinho pra passear. Eu virei samurai e fiz amizade com uma capivara",
      midias: [{ foto: "museu-japones.webp", leg: "samurai de verdade e samurai de mentira" }, { foto: "capivara.webp", leg: "eu e a capivara" }, { foto: "museu-tunel.webp", leg: "tour guiado por mim" }, { foto: "elevador.webp", leg: "selfie no elevador do museu" }] },
    { mes: "jun", ano: "2026", titulo: "festa junina e lírios", icone: "lirio",
      texto: "Festa junina na chácara da sua família, os dois de jaqueta de couro. No dia dos namorados te dei um buquê de lírios de limpador de cachimbo e vc me deu um lego de f1. E ainda teve pinacoteca e jardim da luz",
      midias: [{ foto: "junina-beijo.webp", leg: "jaqueta combinando sem combinar" }, { foto: "pinacoteca-quadro.webp", leg: "eu, muito culto" }, { foto: "parque-foto.webp", leg: "a fotógrafa trabalhando no jardim da luz" }, { video: "lego-f1", leg: "o lego de f1" }, { foto: "pinacoteca-1.webp", leg: "pinacoteca" }, { foto: "fotografa.webp", leg: "fotógrafa profissional" }] },
    { mes: "jul", ano: "2026", titulo: "resident evil", icone: "controle",
      texto: "Jogamos resident evil 3 juntos na sua casa. Se tiver apocalipse zumbi a gnt sobrevive, vc na frente e eu atrás gritando",
      midias: [{ video: "resident-evil", leg: "date: resident evil 3" }] },
    { mes: "set", ano: "2026", titulo: "nada de mais", icone: "balao",
      texto: "N aconteceu nada de mais. Só 4.965 mensagens no zap KKKK",
      midias: [] },
    { mes: "out", ano: "2026", titulo: "dois aniversários e uma eleição", icone: "bolo",
      texto: "07/10 meu niver. Dia 10 fomos pra casa do seu vô de novo, no fds do seu aniversário (12/10), e teve o karaokê. Na sexta antes da eleição a gnt tirou mil fotos bobas esperando seu ônibus. E no domingo shopping morumbi: calça da bershka e a blusinha de bolinha",
      midias: [{ foto: "onibus-1.webp" }, { foto: "piscina-1.webp" }, { foto: "onibus-2.webp" }, { foto: "niver-story.webp", leg: "o story do seu niver" }, { foto: "piscina-2.webp" }, { video: "karaoke", leg: "o karaokê de milhões" }] },
    { mes: "nov", ano: "2026", titulo: "um ano", icone: "estrela",
      texto: "22/11/2026, outback e passeio no morumbi, com foto do papai noel q a fotógrafa (você) REPROVOU. A blusinha de bolinha apareceu de novo na nossa foto favorita. E dia 28 ainda teve o niver do seu vô, com chuva e com a minha mãe",
      midias: [{ foto: "favorita.webp" }, { foto: "noel-1.webp", leg: "reprovada" }, { foto: "outback-1.webp" }, { foto: "bolinhas-1.webp" }, { foto: "chuva-1.webp" }, { foto: "festa-1.webp" }] },
    { mes: "dez", ano: "2026", titulo: "natal juntos", icone: "arvore",
      texto: "Nosso primeiro natal juntos. Essa página a gnt preenche dia 25",
      midias: [] }
  ],

  // recado da última página do photobook
  fimPhotobook: "O resto das páginas tá em branco, a gnt preenche junto. A tracklist do lado B tá lá no final",

  /* ---------------- mapa (linha lolô) ---------------- */
  // cada estação é um lugar nosso. foto é opcional
  mapa: {
    linha: "linha 22",
    nome: "lolô",
    sentido: "sentido: 2027",
    estacoes: [
      { nome: "senac", quando: "out/2025", foto: "dormindo-2.webp", texto: "Onde tudo começou. Fila da cantina, vc virando pra trás e rindo da minha cara. E eu dormindo na biblioteca" },
      { nome: "casa dela", quando: "nov/2025", foto: "banheiro-2.webp", texto: "Primeiro date. Depois ainda teve a trend, o corte de cabelo e mil fotos no espelho" },
      { nome: "cinema", quando: "primeiro cinema", foto: "espelho-oculos.webp", texto: "O Drama, com a galera toda. Romântico n foi, mas foi o primeiro" },
      { nome: "casa do seu vô", quando: "fev e out/2026", foto: "piscina-4.webp", texto: "A gente imitando bicho, piscina e o karaokê de milhões", baldeacao: true },
      { nome: "museu da imigração japonesa", quando: "abr/2026", foto: "museu-japones.webp", texto: "Primeiro date arrumadinho. Virei samurai e fiz amizade com uma capivara" },
      { nome: "chácara", quando: "jun/2026", foto: "junina-beijo.webp", texto: "Festa junina, os dois de jaqueta de couro" },
      { nome: "pinacoteca e jardim da luz", quando: "jun/2026", foto: "pinacoteca-quadro.webp", texto: "Eu fingindo q entendo de arte e vc tirando foto de tudo" },
      { nome: "terminal santo amaro", quando: "todo dia", texto: "Nosso ponto de encontro. A palavra terminal apareceu 44 vezes no zap", baldeacao: true },
      { nome: "shopping morumbi", quando: "out e nov/2026", foto: "noel-1.webp", texto: "A blusinha de bolinha e o papai noel q vc reprovou. O outback de um ano foi no market place" }
    ]
  },

  /* ---------------- 04 · photocards ---------------- */
  photocards: [
    { foto: "favorita.webp", verso: "A nossa favorita, 22.11.26", raro: true },
    { foto: "onibus-1.webp", verso: "Esperando seu ônibus, sexta antes da eleição" },
    { foto: "junina-beijo.webp", verso: "Festa junina, jaqueta combinando sem combinar" },
    { foto: "noel-1.webp", verso: "A foto q a fotógrafa reprovou" },
    { foto: "quarto-1.webp", verso: "A gnt é muito bonito né" },
    { foto: "dormindo-1.webp", verso: "Eu dormindo na biblioteca, tirada sem autorização" },
    { foto: "piscina-1.webp", verso: "Casa do seu vô, out/26" },
    { foto: "senac-1.webp", verso: "Senac, dia gelado" },
    { foto: "manhattan-2.webp", verso: "Vc de capuz e eu grudado" },
    { foto: "chuva-1.webp", verso: "Niver do seu vô, chovendo" },
    { foto: "bolinhas-3.webp", verso: "A blusinha de bolinha de novo" },
    { foto: "stones-1.webp", verso: "Eu de rolling stones e vc linda" },
    { foto: "jaquetas.webp", verso: "Festa junina, os dois de jaqueta de couro" },
    { foto: "espelho-oculos.webp", verso: "Dia do primeiro cinema, de óculos escuros no espelho" },
    { foto: "camera-espelho.webp", verso: "Na sua casa, no dia q eu fui cortar o cabelo" },
    { foto: "elevador.webp", verso: "Elevador do museu da imigração japonesa" },
    { foto: "selfie-predio.webp", verso: "Senac, eu deitado no seu colo" },
    { foto: "onibus-4.webp", verso: "Mais uma foto boba esperando seu ônibus" }
  ],

  /* ---------------- 05 · 17.357 (números do zap) ---------------- */
  numeros: [
    // vis: o desenho de cada story · rotulo: o nome no índice (aparece no pc)
    { rotulo: "o zap", vis: "zap", grande: "", texto: "Desde q eu troquei de celular e perdi tudo, o zap guardou umas coisas", intro: true,
      bolhas: [["ela", "Oii, tudo bem??"], ["eu", "Opa, tudo sim"], ["eu", "E contigo?"]] },
    { rotulo: "mensagens", vis: "pontos", grande: "17.357", conta: 17357, texto: "mensagens. E olha q as temporárias comeram meio ano", legenda: "cada bolinha = 100 mensagens" },
    { rotulo: "quem fala mais", grande: "11.925", conta: 11925, texto: "minhas e 5.432 suas. O grude sou eu msm KKKK", barra: [11925, 5432] },
    { rotulo: "amor / mor", vis: "nuvem", palavras: ["amor", "mor"], grande: "604", conta: 604, texto: "vezes \"amor\" ou \"mor\". 560 minhas e 44 suas" },
    { rotulo: "te amo", vis: "bolha", bolha: "te amo", hora: "22:56", dia: "3 de janeiro de 2026", grande: "85", conta: 85, texto: "\"te amo\" escritos. O primeiro q sobreviveu foi esse aí, os falados n dá pra contar" },
    { rotulo: "kkkk", vis: "kkk", grande: "381", conta: 381, texto: "mensagens com kkkk. A maior risada teve 59 k's:", extra: "kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk" },
    { rotulo: "palavra do ano", vis: "letreiro", palavra: "mano", grande: "mano", texto: "A palavra q mais apareceu no namoro, 394 vezes. A sua é \"oxi\": vc mandou 41 e eu só 24" },
    { rotulo: "horário nobre", vis: "relogio", hora: 22, grande: "22h", texto: "Nosso horário nobre, 2.307 mensagens. E 785 entre meia-noite e 5 da manhã, qnd a gnt devia tá dormindo" },
    { rotulo: "o dia recorde", vis: "calendario", dia: "03", mes: "dez", grande: "681", conta: 681, texto: "mensagens num dia só. 03/12 foi o dia q a gnt mais conversou e eu n faço ideia do assunto KKKK" },
    { rotulo: "figurinhas", vis: "figurinhas", grande: "5.241", conta: 5241, texto: "fotos, áudios e figurinhas. Uns 90% figurinha bizarra" },
    { rotulo: "sptrans", vis: "bolhas", bolhas: [["eu", "cheguei", "106"], ["eu", "ônibus", "94"], ["eu", "trem", "70"]], grande: "106", conta: 106, texto: "\"cheguei\", 94 \"ônibus\" e 70 \"trem\". Namoro patrocinado pela sptrans" },
    { rotulo: "desculpa", vis: "bolhas", bolhas: [["eu", "desculpa"], ["eu", "desculpaaa"], ["ela", "desculpa"], ["eu", "desculpa mor"]], grande: "108", conta: 108, texto: "\"desculpa\". 96 são meus KKKKK" },
    { rotulo: "fim", vis: "fim", grande: "∞", texto: "Nenhum número explica esse ano, mas foi legal contar", fim: true }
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
    { tipo: "texto", titulo: "a primeira mensagem", texto: "13/10/2025, um dia depois do seu niver. Vc abriu com \"Oii, tudo bem??\" com dois pontos de interrogação" },
    { tipo: "figurinha", img: "crianca", texto: "Eu qnd vc fala q nosso primeiro beijo foi ruim" },
    { tipo: "texto", titulo: "ai meu deus", texto: "\"Ai meu deus, acerola, goiaba, morango, abacaxi, laranja...\" Impossível falar sem fazer a voz" },
    { tipo: "texto", titulo: "co-me-ço é to-do dia", texto: "Palavras da malévola. A gnt repete sílaba por sílaba igualzinho" },
    { tipo: "video", video: "lonely-day", texto: "Um fone pra cada um, lonely day" },
    { tipo: "figurinha", img: "cachorro-touca", texto: "Vc indo dormir e babar no travesseiro" },
    { tipo: "video", video: "caretas", texto: "33 segundos de careta e vc continua linda" },
    { tipo: "texto", titulo: "coisas que te deixam feliz", texto: "Nutella, cookie, brownie, pipoca, chicken duplo do bk, hambúrguer do outback, comida japonesa e eu. Espero q n seja nessa ordem KKKK" },
    { tipo: "texto", titulo: "um minuto de silêncio", texto: "Pelo kumon" },
    { tipo: "figurinha", img: "dedos-nos-olhos", texto: "Eu tentando te achar no corredor do senac" },
    { tipo: "texto", titulo: "fato científico", texto: "Dependendo do sapato eu sou um pouco menor q vc. DEPENDENDO do sapato" },
    { tipo: "texto", titulo: "debate encerrado", texto: "A senha desse site diz q a estrela é melhor q o yoshi. Assinado sob pressão" },
    { tipo: "figurinha", img: "melody", texto: "Eu indo te buscar com a cestinha cheia de saudade" },
    { tipo: "video", video: "lingua", texto: "Quem provoca quem? Dessa vez fui eu" },
    { tipo: "video", video: "jogando", texto: "Vc jogando overcooked 2. A gnt é muito pro nisso" },
    { tipo: "foto", foto: "lego-flor.webp", texto: "Já foram de lego e de limpador de cachimbo, um dia vai ser um buquê de verdade" },
    { tipo: "foto", foto: "noel-1.webp", texto: "A foto q a fotógrafa reprovou. Eu acho ótima" },
    { tipo: "texto", titulo: "primeiro cinema", texto: "O Drama, com Pedro, Madu, Rafaela, Gustavo, Beatriz e Arthur. N foi romântico mas foi nosso primeiro cinema" },
    { tipo: "video", video: "karaoke", texto: "Karaokê na casa do seu vô, na semana do seu niver. Teve skyfall, slipknot, in the end, numb, bring me to life e join me in death" },
    { tipo: "video", video: "sem-voce", texto: "Avião sem asa, piu-piu sem frajola... sou eu assim sem você" },
    { tipo: "texto", titulo: "no é no", texto: "\"No é no, no é no\". Veio de um meme e a gnt n parou mais de falar" },
    { tipo: "texto", titulo: "a rainha do nada", texto: "Veio junto com a aliança. Mas vc é rainha de tudo né" },
    { tipo: "texto", titulo: "homenagem", texto: "Pro murilo de 2025, q falou \"nada ver a gente...\" e fez o gesto de beijo. Deu certo" },
    { tipo: "texto", titulo: "feliz natal", texto: "O último sticker é a carta, ela tá lá no final", irPara: "t13" }
  ],

  /* ---------------- 08 · teste de fã ---------------- */
  quiz: [
    { p: "onde a gente se conheceu?", o: ["no senac", "num show do slipknot", "no kumon", "na fila do bk"], c: 0, r: "Senac, numa fila de cantina" },
    { p: "qual foi a desculpa pra puxar papo de novo?", o: ["pedir cola", "dicas de rpg", "perguntar de lol", "pedir carona"], c: 1, r: "Dicas de ordem paranormal KKKK super suspeito" },
    { p: "quanto tempo durou nossa primeira call?", o: ["15 min", "umas 3 horas", "1 hora", "caiu na hora"], c: 1, r: "Umas 3 horas" },
    { p: "por que eu passava por você e não falava nada?", o: ["timidez", "tava bravo", "4 graus de miopia", "fone de ouvido"], c: 2, r: "Eu literalmente n enxergava" },
    { p: "qual livro veio junto com a aliança?", o: ["o príncipe cruel", "a rainha do nada", "o rei perverso", "as vantagens de ser invisível"], c: 1, r: "A rainha do nada" },
    { p: "onde foi nosso primeiro date de sair arrumadinho?", o: ["pinacoteca", "outback", "museu da imigração japonesa", "shopping morumbi"], c: 2, r: "Museu da imigração japonesa, em abril" },
    { p: "o buquê do dia dos namorados era de quê?", o: ["papel crepom", "limpador de cachimbo", "lego", "chocolate"], c: 1, r: "Limpador de cachimbo. O de lego veio junto com a aliança" },
    { p: "qual palavra mais apareceu no nosso zap?", o: ["amor", "mano", "kkkk", "oxi"], c: 1, r: "Mano, 394 vezes" },
    { p: "qual lego você me deu?", o: ["fórmula 1", "star wars", "lírios", "harry potter"], c: 0, r: "Fórmula 1" },
    { p: "complete: \"co-me-ço é...\"", o: ["to-do dia", "a-ma-nhã", "de-pois", "na se-gun-da"], c: 0, r: "CO-ME-ÇO É TO-DO DIA" },
    { p: "onde a gente comemorou um ano?", o: ["outback", "bk", "japonês", "pizzaria"], c: 0, r: "Outback" }
  ],

  /* ---------------- 09 · cabine de fotos ---------------- */
  // cada tira tem 4 fotos (assets/img) e uma legenda. elas saem nessa ordem
  cabine: [
    { fotos: ["onibus-8.webp", "onibus-3.webp", "onibus-6.webp", "onibus-7.webp"], leg: "Esperando seu ônibus, sexta antes da eleição" },
    { fotos: ["bolinhas-7.webp", "bolinhas-8.webp", "bolinhas-6.webp", "bolinhas-5.webp"], leg: "22/11, indo pro outback" },
    { fotos: ["senac-1.webp", "senac-2.webp", "senac-3.webp", "senac-4.webp"], leg: "Senac, num dia mt frio" },
    { fotos: ["quarto-5.webp", "quarto-4.webp", "quarto-3.webp", "quarto-6.webp"], leg: "Na sua casa. Eu ataquei KKKK" },
    { fotos: ["stones-3.webp", "stones-1.webp", "stones-4.webp", "stones-2.webp"], leg: "Começou bonitinho e foi piorando KKKKK" },
    { fotos: ["piscina-1.webp", "piscina-3.webp", "piscina-2.webp", "piscina-5.webp"], leg: "Casa do seu vô, out/26" },
    { fotos: ["oculos-2.webp", "oculos-3.webp", "oculos-1.webp", "oculos-4.webp"], leg: "Os dois de óculos fazendo pose" },
    { fotos: ["manhattan-1.webp", "manhattan-2.webp", "manhattan-3.webp", "manhattan-4.webp"], leg: "Na sua casa, um grudado no outro" },
    { fotos: ["chuva-2.webp", "chuva-3.webp", "festa-3.webp", "festa-2.webp"], leg: "Niver do seu vô, com a minha mãe" },
    { fotos: ["renda-2.webp", "renda-1.webp", "banheiro-1.webp", "quarto-2.webp"], leg: "Mais umas na sua casa" },
    { fotos: ["extra-1.webp", "extra-3.webp", "deitados-1.webp", "extra-2.webp"], leg: "As q n cabiam em nenhuma tira" }
  ],

  /* ---------------- 10 · lucky draw (vales) ---------------- */
  vales: [
    { t: "um abraço de 10 minutos", d: "Sem soltar, nem pra pegar o celular" },
    { t: "um brownie com nutella", d: "Feito por mim (se der certo) ou comprado, entregue em mãos" },
    { t: "maratona de dorama", d: "Vc escolhe e eu assisto sem reclamar" },
    { t: "um chicken duplo do bk", d: "Com batata, na hora q vc quiser" },
    { t: "ganhar uma discussão", d: "Vale uma vez, usa com sabedoria" },
    { t: "um ensaio de fotos", d: "Eu viro modelo e faço TODAS as poses q vc pedir" },
    { t: "um date no outback", d: "Pq um ano só n basta" },
    { t: "cafuné até dormir", d: "Pode babar no travesseiro" }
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
    "Lolô,",
    "Oi amor, já faz um ano e um pouquinho que uma menina olhou pra trás no corredor do SENAC, riu da minha cara e virou pra frente de novo. Eu não tinha ideia, mas foi ali que começou a melhor coisa que já me aconteceu na vida, você.",
    "Como resumir o nosso primeiro ano né? Acho que mesmo se eu escrevesse mil cartas não conseguiria contar tudo de novo que você me fez sentir e continua fazendo. Acredito que 2026 foi o melhor ano da minha vida, tipo, O MELHOR MESMO. Cara olha tudo isso que você acabou de ver ai, a gente comemorou o nosso primeiro dia dos namorados, fomos juntos na nossa primeira viagem, te dei as nossas alianças, visitamos dois museus, montamos legos juntos, nos beijamos muitas vezes e nos encontramos DIVERSAS vezes. Além de todos os nossos momentos na escola que acho que é bem ali que nosso amor se prova, nos encontrando todos os dias, mesmos nos momentos difíceis, de cansaço, de tristeza, sempre estamos ali um para o outro, tanto pra fazer companhia, rir, ou até mesmo confortar.",
    "Agora chega a parte que você já sabe de toda carta que eu escrevo, sei que você odeia que eu peça desculpas, mas sempre preciso fazer isso. Desculpas por tudo Lolô, esse ano foi incrível, mas sei sim que errei contigo em diversos momentos, porém o mais importante é o que ficou, o nosso aprendizado. Se posso levar algo de bom em meio a isso, é o tanto que aprendi sobre você e seu jeito. E, com isso, sinto que hoje consigo lidar muito mais tanto com o que sinto, quanto com o que você sente.",
    "Sei que temos muito o que aprender sobre um ao outro. E sei que ainda estamos crescendo e que vamos, inevitavelmente, mudar. Mas sinceramente meu bem, eu quero passar isso junto com você, ao seu lado. Quero ver toda a sua evolução como pessoa, como estudante, como adulta...",
    "Ano passado nós passamos o natal separados, cada um com a sua família. Hoje fico feliz em poder passar o natal com você meu amor. E mano, deve estar um calor dos infernos ai agora KKKKKKK, mas espero que você tenha curtido a surpresa que fiz com tanto amor (e espero que não tenha ficado brava pq eu comprei um monte de presentes).",
    "Você me faz feliz, me faz sentir amado e sempre está comigo independente da coisa. Você é leal, responsável e me ajuda a me guiar nessa fase da vida de tantas dúvidas e incertezas que é a adolescência. Muito obrigado por absolutamente tudo Eloiza, você faz parte da minha vida e sempre será parte dela. Em apenas um ano você mudou e transformou meu jeito de ver o mundo, jamais vou me esquecer disso.",
    "Agora a parte bem mais emocionada da carta:",
    "TE AMO MUITO ELOIZA PELO AMOR DE DEUS VAMO FICAR JUNTO, SE CASAR, TER FILHOS MUITO FOFOS E SE AMAR MUITO",
    "Te amo muito meu amor, muito mesmo. Tipo, muito.",
    "Você tá entendendo que eu te amo MUITO né?"
  ],
  assinatura: "Com amor,\nMurilo, o SEU nerd (e as vezes viado).",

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
    dica: "Dá pre-save nas faixas q vc quer",
    completo: "Pre-save em tudo, agora é só esperar 2027"
  },

  /* ---------------- contagem (no final) ---------------- */
  contagem: {
    alvo: "2027-11-22T00:00:00-03:00",
    antes: "faltam",
    depois: "pros nossos 2 anos",
    chegou: "hoje faz 2 anos"
  },

  /* ---------------- cápsula do tempo (embaixo da contagem) ---------------- */
  // escreve o recado em "texto", um parágrafo por linha. enquanto tiver vazio, a cápsula não aparece
  // ela fica fechada até a data de contagem.alvo
  capsula: {
    texto: [
      "Oi amor, se você tá lendo isso aqui, é por que eu morri...",
      "KKKKKKK brincadeira. Tô escrevendo isso aqui no dia 24/12/2026, as 02:37 da manhã. Sim, eu já devia estar dormindo, amanhã vai ser o nosso primeiro natal juntos, tô bem ansioso, sério.",
      "Eu não faço a menor IDEIA de como a gente está agora, mas eu imagino que seu brownie AINDA é melhor que o meu (palhaçada hein)",
      "Vamos lá pra minha checklist ai do futuro, será que eu cumpri tudo que eu falei?",
      "A gente abriu várias cartas pokemon?\nMeu brownie deu certo? (pf diz q sim)\nComprei uma aliança nova pra gente?\nE o vestibular, como você foi? Conseguiu passar na facul de arquitetura?\nEu ainda tô sendo muito chato com você?\nTô te ligando mais frequentemente?\nEu parei de ficar te incomodando enquanto você dorme?\nA gnt viajou muito esse ano?\nComo ta sendo o namoro?",
      "Enfim, se faltou alguma pergunta, eu faço ai na hora que a gnt estiver lendo.",
      "Obrigado por mais um ano, amor da minha vida, provável que eu também tenha te dado um outro presentão nesse natal, aproveita viu.",
      "Eu te amava muito qnd escrevi esse bilhete aqui, aposto que agora eu te amo ainda mias.",
      "Do seu querido amor e viajante do tempo de 2026,\nMurilo"
    ],
    titulo: "cápsula do tempo",
    fechada: "Tem um recado meu aqui dentro, só abre qnd a contagem zerar",
    aberta: "Já pode abrir"
  },

  /* ---------------- árvore do final ---------------- */
  // 15 fotos, da estrela pra base: 1, 2, 3, 4 e 5 por fileira
  arvore: {
    fotos: [
      "favorita.webp",
      "noel-1.webp", "chuva-1.webp",
      "onibus-1.webp", "piscina-1.webp", "bolinhas-3.webp",
      "senac-1.webp", "bolinhas-1.webp", "dormindo-1.webp", "stones-1.webp",
      "lego-flor.webp", "museu-japones.webp", "junina-beijo.webp", "pinacoteca-quadro.webp", "capivara.webp"
    ],
    estrela: "É melhor q o yoshi msm"
  },

  /* ---------------- créditos ---------------- */
  creditos: [
    ["produção executiva", "murilo"],
    ["direção de fotografia", "eloiza (q reprovou o papai noel)"],
    ["roteiro", "a gente"],
    ["cupidas oficiais", "as amigas dela"],
    ["figurinhas", "a criança banguela, as princesas dançando, a my melody com cestinha, o cachorro de touca e a mulher com os dedos no olho"],
    ["patrocínio", "sptrans, outback e bk (chicken duplo)"],
    ["agradecimento especial", "estrela e yoshi (a estrela é melhor, segundo a senha)"],
    ["trilha sonora", "kelly clarkson, strawberry guy e bryan adams"],
    ["consultoria motivacional", "malévola (co-me-ço é to-do dia)"],
    ["revisão", "um míope de 4 graus"]
  ],
  copyright: "© 2026 mor entertainment · todos os direitos reservados pra você"
};
