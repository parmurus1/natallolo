/* ==========================================================================
   CONTEÚDO DO SITE
   Tudo o que aparece escrito no site está aqui. Pode editar à vontade:
   textos, legendas, perguntas do quiz, vales, a carta...
   Fotos ficam em assets/img e vídeos em assets/video.
   ========================================================================== */

window.CONFIG = {
  // Data em que vocês começaram (usada no contador ao vivo)
  inicio: "2025-11-22T00:00:00-03:00",
  // Primeira mensagem no Instagram
  primeiraMensagem: "2025-10-13T00:00:00-03:00",

  senha: {
    ativa: true,
    // A senha é comparada ignorando espaços, acentos e maiúsculas:
    // "Estrela melhor que Yoshi" também funciona.
    texto: "estrelamelhorqueyoshi",
    dica: "Quem é a melhor: a Estrela ou o Yoshi? Escreve a frase inteira, tudo junto."
  },

  // Trava o site até o Natal (mostra uma contagem regressiva). Deixe false pra testar.
  travarAteONatal: false,
  natal: "2026-12-24T00:00:00-03:00",

  musica: {
    // Se você colocar um arquivo de música em assets/audio/musica.mp3, escreva o caminho aqui:
    // arquivo: "assets/audio/musica.mp3",
    arquivo: "",
    // Sem arquivo, toca "Noite Feliz" numa caixinha de música feita no próprio site.
    titulo: "Noite Feliz, em caixinha de música"
  }
};

window.CONTEUDO = {
  para: "Lolô",
  de: "Mor",

  /* ---------------- CAPÍTULO 1: COMO TUDO COMEÇOU ---------------- */
  comeco: [
    {
      titulo: "A fila da cantina",
      texto: "Primeiro você me viu numa fila da cantina do Senac e me achou bonito. Eu, claro, não vi nada. Dias depois, suas amigas me encontraram e disseram que eu era \"um menino a sua cara\"."
    },
    {
      titulo: "A risada",
      texto: "Um dia, na volta do intervalo, uma menina num grupo de meninas virou pra trás, olhou pra mim, deu uma risada e voltou a olhar pra frente. Eu entrei na sala, fui encher a garrafa, e de repente suas amigas estavam pedindo o meu Instagram."
    }
  ],

  // A primeira conversa, do jeito que aconteceu (13/10/2025)
  chat1: {
    data: "13 de outubro de 2025, um dia depois do seu aniversário",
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
    {
      titulo: "Silêncio por uma semana",
      texto: "A gente conversou um pouco e parou. Uma semana depois, você me viu numa foto do grupo de RPG do Senac e arrumou a desculpa perfeita."
    }
  ],

  chat2: {
    data: "24 de outubro de 2025",
    msgs: [
      ["ela", "Oii tudo bem?"],
      ["ela", "Eu vi no grupo de RPG que vc jogou uma sessão com o sistema de ordem"],
      ["eu", "Opa tudo sim, e contigo??"],
      ["eu", "Ih caramba, tu joga rpg tb???"],
      ["ela", "Semana que vem eu vou jogar uma campanha de ordem pela primeira vez"],
      ["ela", "Sera que vc poderia me dar umas dicas de como jogar?"],
      ["eu", "Claro que sim, chegando em casa se quiser eu te ligo"],
      ["ela", "Pode ser"]
    ],
    depois: "A call durou umas 3 horas. Teve RPG, eu confessando que jogo LoL, você confessando que lê Dark Romance, e nenhum dos dois com moral pra julgar o outro."
  },

  fim: [
    {
      titulo: "A feirinha de artes",
      texto: "No dia seguinte, a gente se encontrou de manhã numa feirinha de artes da faculdade. Quando deu o horário da aula, eu soltei um \"nada ver a gente...\" e fiz um gesto de beijo. Você entendeu. Fomos de mão dada até a sua sala, e na despedida veio um selinho. Foi ali que eu perdi o BV. Voltei pra sala flutuando."
    },
    {
      titulo: "A biblioteca",
      texto: "No mesmo dia, eu tive que ficar até mais tarde, e você me levou até o segundo andar da biblioteca pra se despedir. Outro selinho. Aquilo foi mágico pra mim."
    },
    {
      titulo: "O caso do míope",
      texto: "Depois disso, você passava por mim nos corredores e eu simplesmente não te via. Você ficou com raiva, com razão, até descobrir que eu tenho 4 graus de miopia em cada olho. Pedi perdão. Você ficou com dó. Primeira briga boba resolvida."
    },
    {
      titulo: "O sofá",
      texto: "Uma semana depois, o primeiro encontro de verdade, na sua casa. Seus pais tinham ido pra igreja. Eu dei dois tapinhas na coxa, você sentou, e eu, com todo o charme do mundo, perguntei: \"nada a ver a gente se beijar?\". Você avisou: \"olha, vai ser bem estranho pra você no começo\". Eu não entendi nada. Você diz que foi ruim. Pra mim foi ótimo. E eu melhorei rápido."
    },
    {
      titulo: "22 de novembro de 2025",
      texto: "Não teve um pedido certinho, mas foi nesse dia que a gente decidiu que era namoro. Dias depois eu perguntei pra sua mãe e depois pra você: \"só pra oficializar, você quer namorar comigo?\". Meio que a gente já namorava."
    }
  ],

  /* ---------------- CAPÍTULO 2: O NOSSO ANO, MÊS A MÊS ---------------- */
  // Tipos de mídia: { foto: "arquivo.webp", legenda: "..." } ou { video: "nome" (sem extensão), legenda: "..." }
  meses: [
    {
      mes: "Novembro", ano: 2025,
      titulo: "O começo de tudo",
      texto: "22/11: o dia que a gente conta como o nosso. As fotos dessa época ficaram no meu celular antigo, mas eu lembro de tudo.",
      midias: []
    },
    {
      mes: "Dezembro", ano: 2025,
      titulo: "O primeiro Natal, cada um na sua casa",
      texto: "Natal e Ano Novo separados, cada um com a sua família. Teve os primeiros presentes também: duas cartas. A minha tinha duas páginas.",
      midias: []
    },
    {
      mes: "Janeiro", ano: 2026,
      titulo: "O celular novo",
      texto: "03/01: troquei de celular e perdi todas as fotos. Primeira mensagem no WhatsApp novo: \"Se puder mandar uma foto nossa aí pra eu botar de papel de parede\". Naquela mesma noite, às 22:56, veio o primeiro \"te amo\" que ficou salvo.",
      midias: []
    },
    {
      mes: "Fevereiro", ano: 2026,
      titulo: "Primeira viagem: casa do seu avô",
      texto: "A gente imitando bicho e dançando na frente do espelho. Ninguém precisava ver isso. Agora você vai ver de novo.",
      midias: [
        { video: "imitando-bichos", legenda: "a gente imitando bichos" },
        { video: "danca-espelho", legenda: "a dança do espelho" }
      ]
    },
    {
      mes: "Março", ano: 2026,
      titulo: "A aliança",
      texto: "07/03: dei a aliança, junto com \"A Rainha do Nada\", da saga do Povo do Ar que você ama, e um Lego de lírios que a gente montou junto.",
      midias: [
        { foto: "onibus-3.webp", legenda: "a aliança (foto de outubro, mas tá valendo)" }
      ]
    },
    {
      mes: "Abril", ano: 2026,
      titulo: "Museu da Imigração Japonesa",
      texto: "O nosso primeiro date daqueles de sair, se arrumar e passear.",
      midias: []
    },
    {
      mes: "Maio", ano: 2026,
      titulo: "Uma semana em Santos",
      texto: "Eu fui pra Santos e a gente ficou uma semaninha longe. Triste.",
      midias: []
    },
    {
      mes: "Junho", ano: 2026,
      titulo: "Festa junina, lírios e Pinacoteca",
      texto: "Festa junina na chácara da sua família. No Dia dos Namorados, eu te dei um buquê de lírios de limpador de cachimbo e você me deu um Lego de Fórmula 1. E ainda teve Pinacoteca.",
      midias: [
        { foto: "junina-beijo.webp", legenda: "festa junina na chácara" }
      ]
    },
    {
      mes: "Julho", ano: 2026,
      titulo: "Resident Evil",
      texto: "Jogamos Resident Evil juntos na sua casa. Num apocalipse zumbi, a gente sobreviveria. Você na frente, claro.",
      midias: []
    },
    {
      mes: "Agosto", ano: 2026,
      titulo: "OBAFOG",
      texto: "Fui pra Jornada de Foguetes e a gente ficou mais uma semana longe. O foguete subiu, a saudade também.",
      midias: []
    },
    {
      mes: "Setembro", ano: 2026,
      titulo: "Nada de mais",
      texto: "Só 4.965 mensagens no WhatsApp.",
      midias: []
    },
    {
      mes: "Outubro", ano: 2026,
      titulo: "Dois aniversários e uma eleição",
      texto: "07/10, meu aniversário. Dia 10, a segunda viagem pra casa do seu avô, no fim de semana do seu aniversário (12/10). Na sexta antes da eleição, fotos bobas esperando o seu ônibus. No domingo da eleição, Shopping Morumbi: a calça da Bershka e uma blusinha branca de bolinhas pretas. Guarda essa blusinha.",
      midias: [
        { foto: "piscina-1.webp", legenda: "casa do seu avô" },
        { foto: "piscina-2.webp", legenda: "a língua de sempre" },
        { foto: "piscina-4.webp", legenda: "" },
        { foto: "onibus-1.webp", legenda: "esperando o seu ônibus" },
        { foto: "onibus-2.webp", legenda: "fotos bobas" },
        { foto: "onibus-4.webp", legenda: "" },
        { foto: "onibus-7.webp", legenda: "" }
      ]
    },
    {
      mes: "Novembro", ano: 2026,
      titulo: "Um ano",
      texto: "22/11/2026: Outback no Market Place e passeio no Morumbi, com direito a foto com o Papai Noel que você, como boa fotógrafa, reprovou. E aquela blusinha de bolinhas apareceu na nossa foto favorita. No dia 28, aniversário do seu avô, com chuva e com a minha mãe.",
      midias: [
        { foto: "favorita.webp", legenda: "a nossa favorita", destaque: true },
        { foto: "noel-1.webp", legenda: "a foto reprovada pela fotógrafa" },
        { foto: "outback-1.webp", legenda: "Outback de um ano" },
        { foto: "bolinhas-1.webp", legenda: "" },
        { foto: "bolinhas-3.webp", legenda: "" },
        { foto: "bolinhas-2.webp", legenda: "" },
        { foto: "chuva-1.webp", legenda: "aniversário do seu avô" },
        { foto: "festa-1.webp", legenda: "com a minha mãe" },
        { foto: "chuva-2.webp", legenda: "" }
      ]
    },
    {
      mes: "Dezembro", ano: 2026,
      titulo: "O primeiro Natal juntos",
      texto: "Esse capítulo a gente escreve juntos, no dia 25.",
      midias: []
    }
  ],

  /* ---------------- GALERIA: SEM DATA, MAS COM A GENTE ---------------- */
  galeria: [
    { foto: "quarto-1.webp", legenda: "no espelho" },
    { video: "lonely-day", legenda: "um fone pra cada um, Lonely Day" },
    { foto: "senac-1.webp", legenda: "Senac, num dia gelado" },
    { foto: "stones-1.webp", legenda: "" },
    { foto: "dormindo-1.webp", legenda: "eu dormindo na biblioteca (foto da fotógrafa)" },
    { foto: "manhattan-2.webp", legenda: "" },
    { foto: "quarto-2.webp", legenda: "" },
    { video: "biblioteca", legenda: "biblioteca" },
    { foto: "oculos-2.webp", legenda: "" },
    { foto: "renda-1.webp", legenda: "" },
    { foto: "banheiro-1.webp", legenda: "banheiro da sua casa" },
    { foto: "senac-2.webp", legenda: "" },
    { foto: "manhattan-1.webp", legenda: "" },
    { video: "cachinhos", legenda: "" },
    { foto: "quarto-3.webp", legenda: "" },
    { foto: "deitados-1.webp", legenda: "" },
    { foto: "stones-2.webp", legenda: "" },
    { foto: "bolinhas-4.webp", legenda: "" },
    { foto: "oculos-1.webp", legenda: "" },
    { foto: "manhattan-3.webp", legenda: "" },
    { foto: "renda-2.webp", legenda: "" },
    { foto: "quarto-4.webp", legenda: "" },
    { foto: "senac-3.webp", legenda: "" },
    { foto: "bolinhas-6.webp", legenda: "" },
    { foto: "piscina-3.webp", legenda: "" },
    { foto: "dormindo-2.webp", legenda: "" },
    { foto: "oculos-4.webp", legenda: "" },
    { foto: "festa-2.webp", legenda: "" },
    { foto: "chuva-3.webp", legenda: "" },
    { foto: "banheiro-2.webp", legenda: "" },
    { foto: "extra-1.webp", legenda: "" },
    { foto: "bolinhas-8.webp", legenda: "" }
  ],

  /* ---------------- RETROSPECTIVA EM NÚMEROS ---------------- */
  numeros: [
    { grande: "", texto: "Desde que eu troquei de celular (e perdi tudo), o nosso WhatsApp guardou algumas coisas. Toca pra ver." , intro: true },
    { grande: "17.357", texto: "mensagens. E isso porque as mensagens temporárias apagaram meio ano." },
    { grande: "11.925", texto: "foram minhas. 5.432 foram suas. Sim, o grude sou eu.", barra: [11925, 5432] },
    { grande: "604", texto: "vezes \"amor\" ou \"mor\". 560 minhas, 44 suas. Eu contei cada uma das suas." },
    { grande: "85", texto: "\"te amo\" escritos. O primeiro que ficou salvo foi em 03/01/2026, às 22:56. Os falados não dá pra contar." },
    { grande: "381", texto: "mensagens com kkkk. A maior risada tinha 59 letras k:", extra: "kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk" },
    { grande: "mano", texto: "foi a palavra mais dita: 394 vezes. Muito romântico, eu sei. A sua palavra é \"oxi\": você mandou 41, eu só 24." },
    { grande: "22h", texto: "é o nosso horário favorito: 2.307 mensagens. E 785 mensagens entre meia-noite e 5 da manhã, quando a gente devia estar dormindo." },
    { grande: "03/12", texto: "foi o dia em que a gente mais conversou: 681 mensagens num dia só." },
    { grande: "5.241", texto: "fotos, áudios e figurinhas. A maioria são figurinhas bizarras, e você sabe quais." },
    { grande: "106", texto: "\"cheguei\", 94 \"ônibus\" e 70 \"trem\". Um namoro movido a transporte público." },
    { grande: "108", texto: "\"desculpa\". 96 são meus. Míope, mas educado." },
    { grande: "∞", texto: "Nenhum número conta direito o que foi esse ano. Mas foi lindo de contar.", fim: true }
  ],

  /* ---------------- ÁRVORE: COISAS QUE EU AMO EM VOCÊ ---------------- */
  amo: [
    "Seu cabelo. Cacheado, liso, trançado: todas as versões.",
    "Seu sorriso.",
    "Seu olhar.",
    "Sua boca.",
    "Seu nariz.",
    "Seu cheiro.",
    "O jeito que você dança. Muito bem, aliás.",
    "O seu estilo.",
    "As suas brincadeiras.",
    "O seu humor.",
    "O seu beijo. (Hoje eu já sei beijar, juro.)",
    "O seu abraço.",
    "O seu toque.",
    "O cheiro da sua boca enquanto a gente se beija.",
    "O jeito que você me ama.",
    "Os seus hobbies: dos doramas ao Slipknot.",
    "Você mexendo a língua de boca aberta.",
    "Você dormindo babando no travesseiro.",
    "O seu olho de fotógrafa (que reprova foto de Papai Noel).",
    "Você cantando \"a falsidade de hoje em dia não me surpreende\"."
  ],

  /* ---------------- CALENDÁRIO DO ADVENTO ---------------- */
  // tipo: "texto", "figurinha", "video", "foto"
  advento: [
    { tipo: "texto", titulo: "A primeira mensagem", texto: "Foi no dia 13/10/2025, um dia depois do seu aniversário. Você abriu com \"Oii, tudo bem??\". Com dois pontos de interrogação." },
    { tipo: "figurinha", img: "crianca", texto: "Eu quando você diz que o nosso primeiro beijo foi ruim." },
    { tipo: "texto", titulo: "Canta comigo", texto: "\"A falsidade de hoje em dia não me surpreende, vários fala mal mas nunca na minha frente.\"" },
    { tipo: "texto", titulo: "Fato oficial", texto: "4 graus de miopia em cada olho. Não era desprezo. Era falta de enxergar." },
    { tipo: "video", video: "lonely-day", texto: "Um fone pra cada um." },
    { tipo: "figurinha", img: "cachorro-touca", texto: "Você indo dormir (e babar no travesseiro)." },
    { tipo: "texto", titulo: "\"Olha, vai ser bem estranho pra você no começo\"", texto: "Você estava certa. Mas olha onde a gente chegou." },
    { tipo: "texto", titulo: "Lista de coisas que te deixam feliz", texto: "Nutella, cookies, brownie, pipoca, chicken duplo do BK, hambúrguer do Outback, comida japonesa e eu (nessa ordem? não quero saber)." },
    { tipo: "texto", titulo: "Um minuto de silêncio", texto: "Pelo Kumon." },
    { tipo: "figurinha", img: "dedos-nos-olhos", texto: "Eu tentando te achar no corredor do Senac." },
    { tipo: "texto", titulo: "Fato científico", texto: "Dependendo do sapato, eu sou um pouco menor que você. Dependendo do sapato." },
    { tipo: "texto", titulo: "Debate encerrado", texto: "A senha desse site diz que a Estrela é melhor que o Yoshi. Assinado sob pressão. O Yoshi está sabendo." },
    { tipo: "figurinha", img: "melody", texto: "Eu indo te encontrar com a cestinha cheia de saudade." },
    { tipo: "texto", titulo: "Crítica construtiva", texto: "\"Ai q bosta hein kkkkkkk. Com todo o respeito.\" Você, sobre o meu curso, na nossa primeira conversa." },
    { tipo: "texto", titulo: "Ninguém julga ninguém", texto: "Você lê Dark Romance. Eu jogo LoL. A gente se merece." },
    { tipo: "texto", titulo: "Lírios", texto: "Já foram de Lego e de limpador de cachimbo. Um dia vão ser de verdade, um buquê enorme." },
    { tipo: "foto", foto: "noel-1.webp", texto: "A foto que a fotógrafa reprovou. Eu acho ótima." },
    { tipo: "texto", titulo: "Primeiro cinema", texto: "O Drama, com Pedro, Madu, Rafaela, Gustavo, Beatriz e o Arthur. Romântico? Nem um pouco. Inesquecível? Muito." },
    { tipo: "figurinha", img: "princesas", texto: "A gente no karaokê. O vídeo que você editou continua sendo a coisa mais engraçada que já aconteceu com a gente." },
    { tipo: "texto", titulo: "Placar do WhatsApp", texto: "Eu mandei \"amor\" 302 vezes. Você mandou 1. Mas tudo bem, você me chama de mor." },
    { tipo: "video", video: "imitando-bichos", texto: "Fevereiro, casa do seu avô. A gente imitando bicho." },
    { tipo: "texto", titulo: "A Rainha do Nada", texto: "Veio junto com a aliança. Mas você é rainha de tudo." },
    { tipo: "texto", titulo: "Homenagem", texto: "Ao Murilo de 2025, que falou \"nada ver a gente...\" e fez um gesto de beijo. Deu certo, campeão." },
    { tipo: "texto", titulo: "Feliz Natal", texto: "A última porta é a carta. Ela está lá embaixo.", irPara: "carta" }
  ],

  /* ---------------- QUIZ ---------------- */
  quiz: [
    { p: "Onde a gente se conheceu?", o: ["No Senac", "Num show do Slipknot", "No Kumon", "Na fila do BK"], c: 0, r: "No Senac, numa fila de cantina." },
    { p: "Qual foi a desculpa pra puxar papo de novo?", o: ["Pedir cola de prova", "Dicas de RPG", "Perguntar sobre LoL", "Pedir carona"], c: 1, r: "Dicas de Ordem Paranormal. Muito suspeito." },
    { p: "Quanto tempo durou a nossa primeira call?", o: ["15 minutos", "Umas 3 horas", "1 hora", "Caiu na hora"], c: 1, r: "Umas 3 horas." },
    { p: "Por que eu passava por você e não falava nada?", o: ["Timidez", "Eu tava bravo", "4 graus de miopia em cada olho", "Fone de ouvido"], c: 2, r: "Eu literalmente não enxergava." },
    { p: "Qual livro veio junto com a aliança?", o: ["O Príncipe Cruel", "A Rainha do Nada", "O Rei Perverso", "As Vantagens de Ser Invisível"], c: 1, r: "A Rainha do Nada, da Holly Black." },
    { p: "Onde foi o nosso primeiro date?", o: ["Pinacoteca", "Outback", "Museu da Imigração Japonesa", "Shopping Morumbi"], c: 2, r: "Museu da Imigração Japonesa, em abril." },
    { p: "Do que era o buquê de lírios do Dia dos Namorados?", o: ["Papel crepom", "Limpador de cachimbo", "Lego", "Chocolate"], c: 1, r: "Limpador de cachimbo. O de Lego foi o da aliança." },
    { p: "Qual foi a palavra que mais apareceu no nosso WhatsApp?", o: ["Amor", "Mano", "Kkkk", "Oxi"], c: 1, r: "\"Mano\", 394 vezes. Romântico." },
    { p: "Qual Lego você me deu?", o: ["Fórmula 1", "Star Wars", "Lírios", "Harry Potter"], c: 0, r: "Fórmula 1." },
    { p: "Onde a gente comemorou um ano?", o: ["Outback", "BK", "Japonês", "Pizzaria"], c: 0, r: "Outback, no Market Place." }
  ],

  /* ---------------- TRILHA SONORA ---------------- */
  musicas: [
    { nome: "Join Me in Death", artista: "HIM" },
    { nome: "Go Away", artista: "Weezer" },
    { nome: "Lonely Day", artista: "System of a Down", nota: "a dos fones" },
    { nome: "Breakaway", artista: "Kelly Clarkson" },
    { nome: "Consume", artista: "Chase Atlantic" },
    { nome: "I Love You", artista: "Fontaines D.C." },
    { nome: "Mrs Magic", artista: "Strawberry Guy" },
    { nome: "Heaven", artista: "Bryan Adams" }
  ],
  artistas: ["Stray Kids", "CORTIS", "System of a Down", "Slipknot", "Korn", "Chase Atlantic"],

  /* ---------------- VALES ---------------- */
  vales: [
    { t: "Um abraço de 10 minutos", d: "Sem soltar. Nem pra pegar o celular." },
    { t: "Um brownie com Nutella", d: "Feito ou comprado por mim. Entregue em mãos." },
    { t: "Uma maratona de dorama", d: "Você escolhe. Eu assisto sem reclamar." },
    { t: "Um chicken duplo do BK", d: "Com batata. Na hora que você quiser." },
    { t: "Ganhar uma discussão", d: "Válido uma vez. Use com sabedoria." },
    { t: "Um ensaio de fotos", d: "Eu viro modelo, você dirige, e eu não reclamo de nenhuma pose." },
    { t: "Um date no Outback", d: "Porque um ano só não basta." },
    { t: "Cafuné até dormir", d: "Babar no travesseiro está liberado." }
  ],

  /* ---------------- A CARTA ---------------- */
  // Rascunho. Ajuste do seu jeito!
  carta: [
    "Lolô,",
    "Faz um ano e pouquinho que uma menina virou pra trás no corredor do Senac, olhou pra mim, deu uma risada e voltou a olhar pra frente. Eu não fazia ideia, mas ali começou a melhor coisa da minha vida. (E sim, depois eu passei por você um monte de vezes sem te ver. Quatro graus de miopia. Já fui perdoado, mas fica registrado de novo: eu não estava te ignorando, eu estava cego.)",
    "Esse ano teve de tudo. Dicas de RPG que viraram três horas de call. Um selinho antes da aula que me deixou sorrindo o dia inteiro. Um primeiro beijo que você diz que foi ruim e que pra mim foi ótimo. Uma aliança, um livro da Holly Black e lírios de Lego e de limpador de cachimbo. Museu, Pinacoteca, Resident Evil, duas viagens pra casa do seu avô, uma semana em Santos e outra lançando foguete, morrendo de saudade nas duas. Um Outback de um ano e uma foto com o Papai Noel que você reprovou.",
    "Nem tudo foi fácil, e a gente nem sempre acertou de primeira. Mas a gente sempre escolheu ficar, e eu tenho muito orgulho da gente por isso.",
    "Eu amo o seu sorriso, o seu cabelo em todas as versões, o seu humor, o jeito que você dança, a língua mexendo de boca aberta pra me provocar e até você dormindo babando no travesseiro. Amo o jeito que você me ama.",
    "No ano passado, cada um passou o Natal na sua casa. Esse é o primeiro que a gente passa junto, e eu quero que seja o primeiro de muitos. Não sei o que 2027 vai trazer, mas sei que eu quero descobrir do seu lado, de mão dada, igual naquele dia da feirinha, indo até a sua sala.",
    "Feliz Natal, meu bem. Te amo. Oficialmente 85 vezes no WhatsApp, e infinitas fora dele."
  ],
  assinatura: "Do seu Mor (e Nerd, e às vezes Viado),\nMurilo"
};
