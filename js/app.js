/* Lolô & Mor · lógica do site */
(function () {
  "use strict";

  const C = window.CONTEUDO;
  const CFG = window.CONFIG;
  const $ = (s, r = document) => r.querySelector(s);
  const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const IMG = "assets/img/";
  const VID = "assets/video/";
  const FIG = "assets/stickers/";

  const guarda = {
    get(k, d) { try { const v = localStorage.getItem("lolo:" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("lolo:" + k, JSON.stringify(v)); } catch (e) {} }
  };

  function el(tag, attrs, ...filhos) {
    const n = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      if (k === "class") n.className = attrs[k];
      else if (k === "text") n.textContent = attrs[k];
      else if (k === "html") n.innerHTML = attrs[k];
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] != null) n.setAttribute(k, attrs[k]);
    }
    filhos.flat().forEach(f => f != null && n.append(f));
    return n;
  }

  // aleatório com semente, pra as rotações das fotos serem sempre iguais
  function aleatorio(semente) {
    let s = semente >>> 0;
    return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }

  function quandoVisivel(alvo, fn, opcoes) {
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach(e => { if (e.isIntersecting) { fn(e.target); io.unobserve(e.target); } });
    }, opcoes || { threshold: 0.35 });
    io.observe(alvo);
  }

  /* =========================================================
     NEVE
     ========================================================= */
  const neve = (function () {
    const cv = $("#neve"), cx = cv.getContext("2d");
    let W, H, flocos = [], rodando = true, dpr = Math.min(window.devicePixelRatio || 1, 2);
    function tamanho() {
      W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr;
      cv.style.width = innerWidth + "px"; cv.style.height = innerHeight + "px";
      const n = reduzido ? 25 : Math.round(Math.min(150, innerWidth / 6));
      flocos = Array.from({ length: n }, () => novo(true));
    }
    function novo(qualquerAltura) {
      const r = (Math.random() ** 2) * 2.6 + 0.6;
      return { x: Math.random() * W, y: qualquerAltura ? Math.random() * H : -10, r: r * dpr, v: (0.25 + r * 0.22) * dpr, f: Math.random() * 6.28, a: 0.35 + Math.random() * 0.55 };
    }
    let ult = performance.now();
    function quadro(t) {
      const dt = Math.min(50, t - ult) / 16.67; ult = t;
      cx.clearRect(0, 0, W, H);
      for (const p of flocos) {
        p.f += 0.012 * dt;
        p.y += p.v * dt * (reduzido ? 0.4 : 1);
        p.x += Math.sin(p.f) * 0.35 * dpr * dt;
        if (p.y > H + 10) Object.assign(p, novo(false));
        cx.globalAlpha = p.a;
        cx.fillStyle = "#fff";
        cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
      }
      if (rodando) requestAnimationFrame(quadro);
    }
    addEventListener("resize", () => { dpr = Math.min(window.devicePixelRatio || 1, 2); tamanho(); });
    document.addEventListener("visibilitychange", () => {
      rodando = !document.hidden;
      if (rodando) { ult = performance.now(); requestAnimationFrame(quadro); }
    });
    tamanho(); requestAnimationFrame(quadro);
  })();

  /* =========================================================
     FIGURINHA SURPRESA
     ========================================================= */
  let figTimer;
  function figurinha(nome, texto) {
    const box = $("#figurinha-pop");
    $("#figurinha-img").src = FIG + nome + ".webp";
    $("#figurinha-txt").textContent = texto;
    box.hidden = true; void box.offsetWidth; box.hidden = false;
    clearTimeout(figTimer);
    figTimer = setTimeout(() => (box.hidden = true), 3700);
  }

  /* =========================================================
     SENHA → (espera) → PRESENTE → SITE
     ========================================================= */
  const normaliza = s => (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
  let erros = 0;

  function iniciar() {
    if (CFG.senha.ativa && !guarda.get("entrou", false)) {
      $("#portao").hidden = false;
      setTimeout(() => $("#senha").focus({ preventScroll: true }), 400);
    } else {
      $("#portao").hidden = true;
      depoisDaSenha();
    }
  }

  $("#form-senha").addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = normaliza($("#senha").value) === normaliza(CFG.senha.texto);
    if (ok) {
      guarda.set("entrou", true);
      sair($("#portao"), depoisDaSenha);
    } else {
      erros++;
      const cartao = $(".portao__cartao");
      cartao.classList.remove("treme"); void cartao.offsetWidth; cartao.classList.add("treme");
      $("#senha-erro").textContent = erros < 3 ? "Não é essa. Tenta de novo." : "Ainda não. A dica tá ali embaixo.";
      if (erros === 2) figurinha("crianca", "Senha errada, meu bem");
    }
  });
  $("#dica").addEventListener("click", () => {
    const d = $("#dica-texto"); d.textContent = CFG.senha.dica; d.hidden = false;
  });

  function sair(tela, depois) {
    tela.classList.add("saindo");
    setTimeout(() => { tela.hidden = true; tela.classList.remove("saindo"); depois && depois(); }, reduzido ? 50 : 800);
  }

  function depoisDaSenha() {
    const natal = new Date(CFG.natal);
    if (CFG.travarAteONatal && Date.now() < natal) {
      const t = $("#espera"); t.hidden = false;
      const atualiza = () => {
        const ms = natal - Date.now();
        if (ms <= 0) { location.reload(); return; }
        const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
        $("#espera-tempo").textContent = `${d} dias, ${h}h ${String(m).padStart(2, "0")}min ${String(s).padStart(2, "0")}s`;
      };
      atualiza(); setInterval(atualiza, 1000);
      return;
    }
    $("#presente").hidden = false;
  }

  $("#caixa").addEventListener("click", function () {
    if (this.classList.contains("aberta")) return;
    this.classList.add("aberta");
    window.Musica.tocar();
    $("#som").setAttribute("aria-pressed", "true");
    $("#som").setAttribute("aria-label", "Desligar música");
    const f = $("#faiscas");
    const r = this.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height * 0.35;
    f.append(el("span", { class: "clarao", style: `left:${cx}px;top:${cy}px` }));
    if (!reduzido) for (let i = 0; i < 46; i++) {
      const ang = Math.random() * Math.PI * 2, dist = 80 + Math.random() * 260;
      f.append(el("span", {
        class: "faisca",
        style: `left:${cx}px;top:${cy}px;--dx:${Math.cos(ang) * dist}px;--dy:${Math.sin(ang) * dist - 60}px;animation-delay:${Math.random() * 0.25}s;background:${["#ead49a", "#fff", "#e0344d", "#f2c14e"][i % 4]}`
      }));
    }
    setTimeout(() => {
      sair($("#presente"), null);
      abrirSite();
    }, reduzido ? 100 : 1500);
  });

  function abrirSite() {
    document.body.classList.remove("is-locked");
    $("#site").hidden = false;
    $("#controles").hidden = false;
    window.scrollTo(0, 0);
    montarVaral();
  }

  /* =========================================================
     HERO: varal de luzes + contador
     ========================================================= */
  function lampadaSVG(x, y, cls, ang) {
    return `<g class="lamp ${cls}" transform="translate(${x} ${y}) rotate(${ang})" style="--d:${(Math.random() * 3).toFixed(2)}s;--t:${(2.4 + Math.random() * 2).toFixed(2)}s">
      <rect x="-3.2" y="0" width="6.4" height="6" rx="1" fill="#8a6a2a"/>
      <path class="lamp__vidro" d="M0 5 C 7 9, 8 19, 0 26 C -8 19, -7 9, 0 5 Z"/>
    </g>`;
  }

  function montarVaral() {
    const box = $("#varal-topo");
    const W = Math.max(320, innerWidth), H = 90;
    const ondas = W < 700 ? 2 : 3;
    const seg = W / ondas;
    let d = `M -10 8`;
    for (let i = 0; i < ondas; i++) d += ` Q ${seg * i + seg / 2} 60 ${seg * (i + 1) + (i === ondas - 1 ? 10 : 0)} 8`;
    let lamps = "";
    const porOnda = W < 700 ? 5 : 6;
    let n = 0;
    for (let i = 0; i < ondas; i++) {
      for (let k = 1; k <= porOnda; k++) {
        const t = k / (porOnda + 1);
        const x0 = seg * i, x1 = seg * (i + 1), xc = x0 + seg / 2;
        const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * xc + t * t * x1;
        const y = (1 - t) ** 2 * 8 + 2 * (1 - t) * t * 60 + t * t * 8;
        const ang = (t - 0.5) * -40;
        lamps += lampadaSVG(x, y, "lamp--" + ((n++ % 4) + 1) + " acesa", ang);
      }
    }
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMin slice"><path d="${d}" fill="none" stroke="#1a3a2b" stroke-width="2"/>${lamps}</svg>`;
  }
  let larguraVaral = innerWidth;
  addEventListener("resize", () => { if (!$("#site").hidden && Math.abs(innerWidth - larguraVaral) > 40) { larguraVaral = innerWidth; montarVaral(); } });

  const inicio = new Date(CFG.inicio);
  const primeira = new Date(CFG.primeiraMensagem);
  const plural = (n, s, p) => `${n} ${n === 1 ? s : p}`;
  function contador() {
    const agora = new Date();
    let anos = agora.getFullYear() - inicio.getFullYear();
    let aniv = new Date(inicio); aniv.setFullYear(inicio.getFullYear() + anos);
    if (aniv > agora) { anos--; aniv = new Date(inicio); aniv.setFullYear(inicio.getFullYear() + anos); }
    let ms = agora - aniv;
    const dias = Math.floor(ms / 864e5); ms -= dias * 864e5;
    const h = Math.floor(ms / 36e5); ms -= h * 36e5;
    const m = Math.floor(ms / 6e4); ms -= m * 6e4;
    const s = Math.floor(ms / 1e3);
    const partes = [];
    if (anos > 0) partes.push(`<b>${plural(anos, "ano", "anos")}</b>`);
    partes.push(`<b>${plural(dias, "dia", "dias")}</b>`, `<b>${plural(h, "hora", "horas")}</b>`, `<b>${plural(m, "minuto", "minutos")}</b>`);
    $("#contador").innerHTML = `Juntos há ${partes.join(", ")} e <b>${plural(s, "segundo", "segundos")}</b>.`;
    const totalNam = Math.floor((agora - inicio) / 864e5);
    const totalMsg = Math.floor((agora - primeira) / 864e5);
    $("#contador-sub").textContent = `São ${totalNam} dias de namoro e ${totalMsg} desde o primeiro "Oii, tudo bem??".`;
  }
  contador(); setInterval(contador, 1000);

  // easter eggs do hero
  let toquesTitulo = 0, tTitulo;
  $("#titulo-easter").addEventListener("click", () => {
    toquesTitulo++; clearTimeout(tTitulo); tTitulo = setTimeout(() => (toquesTitulo = 0), 1500);
    if (toquesTitulo === 5) { toquesTitulo = 0; figurinha("princesas", "Nós dois no karaokê"); }
  });
  let toquesCont = 0, tCont;
  $("#contador").addEventListener("click", () => {
    toquesCont++; clearTimeout(tCont); tCont = setTimeout(() => (toquesCont = 0), 1500);
    if (toquesCont === 4) { toquesCont = 0; figurinha("cachorro-touca", "Eu esperando dar dia 22 de novo"); }
  });

  /* =========================================================
     POLAROIDES + VISOR
     ========================================================= */
  function polaroide(m, grupo, i, rnd, opts = {}) {
    const r = ((rnd() - 0.5) * 6).toFixed(2);
    const ehVideo = !!m.video;
    const src = ehVideo ? VID + m.video + ".webp" : IMG + m.foto;
    const b = el("button", {
      type: "button",
      class: "polaroide" + (m.destaque ? " polaroide--destaque" : ""),
      style: `--r:${r}deg`,
      "aria-label": (ehVideo ? "Ver vídeo" : "Ver foto") + (m.legenda ? ": " + m.legenda : ""),
      onclick: () => abrirVisor(grupo, i)
    },
      opts.fita ? el("span", { class: "fita-adesiva", "aria-hidden": "true" }) : null,
      el("span", { class: "polaroide__img" },
        el("img", { src, alt: "", loading: "lazy", decoding: "async" }),
        ehVideo ? el("span", { class: "polaroide__play", "aria-hidden": "true" }, el("span")) : null
      ),
      el("span", { class: "polaroide__leg", text: m.legenda || "" })
    );
    return b;
  }

  let visorGrupo = [], visorIdx = 0, musicaAntes = false;
  function abrirVisor(grupo, i) {
    visorGrupo = grupo; visorIdx = i;
    $("#visor").hidden = false;
    document.body.style.overflow = "hidden";
    mostrarVisor();
    $("#visor-fechar").focus();
  }
  function mostrarVisor() {
    const m = visorGrupo[visorIdx];
    const box = $("#visor-midia");
    box.innerHTML = "";
    if (m.video) {
      musicaAntes = musicaAntes || window.Musica.tocando;
      if (window.Musica.tocando) window.Musica.parar();
      box.append(el("video", { src: VID + m.video + ".mp4", poster: VID + m.video + ".webp", controls: "", autoplay: "", playsinline: "", loop: "" }));
    } else {
      box.append(el("img", { src: IMG + m.foto, alt: m.legenda || "Foto nossa" }));
    }
    $("#visor-legenda").textContent = m.legenda || "";
    const varios = visorGrupo.length > 1;
    $("#visor-ant").hidden = !varios; $("#visor-prox").hidden = !varios;
  }
  function moverVisor(d) { visorIdx = (visorIdx + d + visorGrupo.length) % visorGrupo.length; mostrarVisor(); }
  function fecharVisor() {
    $("#visor").hidden = true;
    $("#visor-midia").innerHTML = "";
    document.body.style.overflow = "";
    if (musicaAntes) { window.Musica.tocar(); musicaAntes = false; }
  }
  $("#visor-fechar").addEventListener("click", fecharVisor);
  $("#visor-ant").addEventListener("click", () => moverVisor(-1));
  $("#visor-prox").addEventListener("click", () => moverVisor(1));
  $("#visor").addEventListener("click", (e) => { if (e.target.id === "visor" || e.target.classList.contains("visor__midia")) fecharVisor(); });
  let toqueX = null;
  $("#visor").addEventListener("touchstart", e => { toqueX = e.touches[0].clientX; }, { passive: true });
  $("#visor").addEventListener("touchend", e => {
    if (toqueX == null) return;
    const dx = e.changedTouches[0].clientX - toqueX; toqueX = null;
    if (Math.abs(dx) > 50 && visorGrupo.length > 1) moverVisor(dx < 0 ? 1 : -1);
  });
  document.addEventListener("keydown", (e) => {
    if (!$("#visor").hidden) {
      if (e.key === "Escape") fecharVisor();
      if (e.key === "ArrowRight") moverVisor(1);
      if (e.key === "ArrowLeft") moverVisor(-1);
    } else if (!$("#modal").hidden && e.key === "Escape") fecharModal();
  });

  /* =========================================================
     CAPÍTULO 1: HISTÓRIA
     ========================================================= */
  function cenas(lista) {
    return lista.map(c => el("div", { class: "cena" }, el("h3", { text: c.titulo }), el("p", { text: c.texto })));
  }
  function chat(dados) {
    const lista = el("div", { class: "chat__lista" });
    const digitando = el("div", { class: "digitando", "aria-hidden": "true" }, el("i"), el("i"), el("i"));
    const bolhas = dados.msgs.map(([quem, txt]) => el("div", { class: "bolha bolha--" + quem, text: txt }));
    bolhas.forEach(b => lista.append(b));
    lista.append(digitando);
    const box = el("div", { class: "chat", role: "img", "aria-label": "Conversa no Instagram em " + dados.data },
      el("div", { class: "chat__topo" }, el("span", { class: "chat__avatar" }), el("span", { class: "chat__nome", html: "Eloiza<small>lolobdias</small>" })),
      el("p", { class: "chat__data", text: dados.data }),
      lista
    );
    quandoVisivel(box, () => {
      if (reduzido) { bolhas.forEach(b => b.classList.add("ok")); return; }
      let i = 0;
      const prox = () => {
        if (i >= bolhas.length) { digitando.classList.remove("ok"); return; }
        const b = bolhas[i];
        const ehEla = b.classList.contains("bolha--ela");
        if (ehEla) { lista.insertBefore(digitando, b); digitando.classList.add("ok"); }
        setTimeout(() => {
          digitando.classList.remove("ok");
          b.classList.add("ok"); i++;
          setTimeout(prox, 350);
        }, ehEla ? 900 : 550);
      };
      prox();
    }, { threshold: 0.4 });
    return box;
  }
  const hist = $("#historia");
  hist.append(...cenas(C.comeco), chat(C.chat1), ...cenas(C.meio), chat(C.chat2));
  if (C.chat2.depois) hist.append(el("p", { class: "chat__depois", text: C.chat2.depois }));
  hist.append(...cenas(C.fim));

  /* =========================================================
     CAPÍTULO 2: LINHA DO TEMPO
     ========================================================= */
  const linha = $("#linha");
  const rndLinha = aleatorio(22112025);
  C.meses.forEach((m, k) => {
    const li = el("li", { class: "mes" + (m.midias.length ? "" : " mes--vazio") });
    const lamp = `<svg class="mes__lamp" viewBox="-14 -2 28 34" aria-hidden="true">${lampadaSVG(0, 0, "lamp--" + ((k % 4) + 1), 0)}</svg>`;
    li.insertAdjacentHTML("beforeend", lamp);
    li.append(
      el("div", { class: "mes__cabeca" },
        el("p", { class: "mes__quando", text: `${m.mes} de ${m.ano}` }),
        el("h3", { text: m.titulo })
      ),
      el("p", { class: "mes__texto", text: m.texto })
    );
    if (m.midias.length) {
      const tira = el("div", { class: "tira" });
      m.midias.forEach((md, i) => tira.append(polaroide(md, m.midias, i, rndLinha)));
      li.append(tira);
    }
    linha.append(li);
  });
  const ioLuz = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.querySelector(".lamp").classList.add("acesa"); ioLuz.unobserve(e.target); }
  }), { rootMargin: "0px 0px -45% 0px" });
  linha.querySelectorAll(".mes").forEach(li => ioLuz.observe(li));

  /* =========================================================
     CAPÍTULO 3: MURAL
     ========================================================= */
  const mural = $("#mural");
  const rndMural = aleatorio(7032026);
  C.galeria.forEach((m, i) => mural.append(polaroide(m, C.galeria, i, rndMural, { fita: i % 3 === 1 })));

  /* =========================================================
     CAPÍTULO 4: NÚMEROS (stories)
     ========================================================= */
  (function () {
    const slides = C.numeros;
    const barras = $("#historias-barras"), palco = $("#historias-palco"), box = $("#historias");
    const DUR = 7000;
    let atual = 0, timer = null, visivel = false;
    barras.innerHTML = slides.map(() => "<span><i></i></span>").join("");
    box.style.setProperty("--dur", DUR + "ms");

    function render() {
      const s = slides[atual];
      [...barras.children].forEach((b, i) => {
        b.className = i < atual ? "feita" : i === atual ? "" : "";
        const novo = b.cloneNode(true); // reinicia a animação
        novo.className = i < atual ? "feita" : i === atual ? "atual" : "";
        barras.replaceChild(novo, b);
      });
      const filhos = [];
      if (s.grande) filhos.push(el("p", { class: "slide__grande", text: s.grande }));
      filhos.push(el("p", { class: "slide__texto", text: s.texto }));
      if (s.extra) filhos.push(el("p", { class: "slide__extra", text: s.extra, "aria-hidden": "true" }));
      if (s.barra) {
        const max = Math.max(...s.barra);
        const bar = el("div", { class: "slide__barra" },
          el("div", null, el("b", { text: "Eu" }), el("span", { "data-w": (s.barra[0] / max * 100) + "%" })),
          el("div", null, el("b", { text: "Você" }), el("span", { "data-w": (s.barra[1] / max * 100) + "%" }))
        );
        filhos.push(bar);
        requestAnimationFrame(() => requestAnimationFrame(() => bar.querySelectorAll("span").forEach(sp => (sp.style.width = sp.dataset.w))));
      }
      if (s.intro) filhos.push(el("p", { class: "slide__toque", text: "Toca do lado direito pra avançar e do esquerdo pra voltar." }));
      if (s.fim) filhos.push(el("p", { class: "slide__toque", text: "Toca pra ver de novo." }));
      palco.innerHTML = "";
      palco.append(el("div", { class: "slide" + (s.intro ? " slide--intro" : "") }, filhos));
      agenda();
    }
    function agenda() {
      clearTimeout(timer);
      if (!visivel || reduzido) { box.classList.add("pausada"); return; }
      box.classList.remove("pausada");
      if (atual < slides.length - 1) timer = setTimeout(() => ir(1), DUR);
    }
    function ir(d) {
      if (d > 0 && atual === slides.length - 1) atual = 0;
      else atual = Math.max(0, Math.min(slides.length - 1, atual + d));
      render();
    }
    $("#hist-avancar").addEventListener("click", () => ir(1));
    $("#hist-voltar").addEventListener("click", () => ir(-1));
    new IntersectionObserver(es => es.forEach(e => {
      const antes = visivel; visivel = e.isIntersecting;
      if (visivel !== antes) render();
    }), { threshold: 0.6 }).observe(box);
    render();
  })();

  /* =========================================================
     CAPÍTULO 5: ÁRVORE
     ========================================================= */
  (function () {
    const pos = [
      [150, 82], [128, 114], [172, 110],
      [114, 152], [151, 168], [187, 150], [94, 196], [140, 202], [205, 192],
      [84, 236], [128, 250], [172, 240], [217, 238], [58, 282], [102, 290], [148, 274], [194, 292], [241, 284], [76, 306], [222, 306]
    ];
    const cores = ["#b3263f", "#d9b04f", "#3e6fc0", "#efe6d2", "#b3263f", "#3e6fc0", "#d9b04f"];
    const extras = { 6: ["princesas", "Você dançando (versão figurinha)"], 17: ["cachorro-touca", "Você indo dormir"] };
    const box = $("#enfeites");
    const vistos = new Set(guarda.get("enfeites", []));
    const conta = () => {
      $("#bilhete-conta").textContent = vistos.size === C.amo.length
        ? "Você achou todos. Mas a lista de verdade não acaba."
        : `${vistos.size} de ${C.amo.length} enfeites abertos`;
    };
    C.amo.forEach((txt, i) => {
      const [x, y] = pos[i % pos.length];
      const b = el("button", {
        type: "button",
        class: "enfeite" + (vistos.has(i) ? " visto" : ""),
        style: `left:${(x / 300 * 100).toFixed(2)}%;top:${(y / 380 * 100).toFixed(2)}%;--c:${cores[i % cores.length]}`,
        "aria-label": `Enfeite ${i + 1}`,
        onclick: () => {
          const t = $("#bilhete-texto");
          t.textContent = txt;
          t.classList.remove("troca"); void t.offsetWidth; t.classList.add("troca");
          b.classList.remove("balanca"); void b.offsetWidth; b.classList.add("balanca", "visto");
          vistos.add(i); guarda.set("enfeites", [...vistos]); conta();
          if (extras[i]) setTimeout(() => figurinha(...extras[i]), 500);
        }
      });
      box.append(b);
    });
    conta();
  })();

  /* =========================================================
     CAPÍTULO 6: ADVENTO
     ========================================================= */
  (function () {
    const cal = $("#calendario");
    const abertos = new Set(guarda.get("advento", []));
    // números embaralhados, como nos calendários de verdade
    const ordem = [7, 18, 3, 22, 12, 1, 15, 9, 20, 5, 24, 14, 2, 11, 17, 6, 23, 10, 4, 19, 13, 8, 21, 16];
    const contaEl = el("p", { class: "calendario__conta" });
    cal.after(contaEl);
    const conta = () => {
      contaEl.textContent = abertos.size === 24 ? "Todas abertas. Olha a foto que estava atrás." : `${abertos.size} de 24 portas abertas`;
    };
    ordem.forEach(n => {
      const d = el("button", { type: "button", class: "dia" + (abertos.has(n) ? " aberto" : ""), "aria-label": `Porta ${n}` },
        el("span", { class: "porta", "aria-hidden": "true", text: n }),
        el("span", { class: "dia__marca", "aria-hidden": "true", text: n })
      );
      d.addEventListener("click", () => {
        if (!abertos.has(n)) {
          abertos.add(n); guarda.set("advento", [...abertos]);
          d.classList.add("aberto"); conta();
          setTimeout(() => abrirModal(n), reduzido ? 0 : 700);
        } else abrirModal(n);
      });
      cal.append(d);
    });
    conta();
  })();

  let modalOrigem = null;
  function abrirModal(n) {
    const item = C.advento[n - 1];
    modalOrigem = document.activeElement;
    $("#modal-num").textContent = `Porta ${n}`;
    const corpo = $("#modal-corpo");
    corpo.innerHTML = "";
    if (item.tipo === "figurinha") corpo.append(el("img", { class: "figurinha", src: FIG + item.img + ".webp", alt: "Figurinha" }));
    if (item.tipo === "foto") corpo.append(el("img", { class: "foto", src: IMG + item.foto, alt: "" }));
    if (item.tipo === "video") {
      if (window.Musica.tocando) { musicaAntes = true; window.Musica.parar(); }
      corpo.append(el("video", { src: VID + item.video + ".mp4", poster: VID + item.video + ".webp", controls: "", autoplay: "", playsinline: "", loop: "" }));
    }
    if (item.titulo) corpo.append(el("h3", { text: item.titulo }));
    corpo.append(el("p", { text: item.texto }));
    if (item.irPara) corpo.append(el("button", {
      type: "button", class: "botao", text: "Ir pra carta",
      onclick: () => { fecharModal(); $("#" + item.irPara).scrollIntoView({ behavior: reduzido ? "auto" : "smooth" }); }
    }));
    $("#modal").hidden = false;
    $("#modal-fechar").focus();
  }
  function fecharModal() {
    $("#modal").hidden = true;
    $("#modal-corpo").innerHTML = "";
    if (musicaAntes) { window.Musica.tocar(); musicaAntes = false; }
    if (modalOrigem) modalOrigem.focus({ preventScroll: true });
  }
  $("#modal-fechar").addEventListener("click", fecharModal);
  $("#modal").addEventListener("click", e => { if (e.target.id === "modal") fecharModal(); });

  /* =========================================================
     CAPÍTULO 7: QUIZ
     ========================================================= */
  (function () {
    const box = $("#quiz-caixa");
    let i = 0, acertos = 0;
    function pergunta() {
      const q = C.quiz[i];
      box.innerHTML = "";
      const retorno = el("div", { class: "quiz__retorno", "aria-live": "polite" });
      const rodape = el("div", { class: "quiz__rodape" });
      const opcoes = q.o.map((txt, k) => el("button", {
        type: "button", class: "quiz__opcao", text: txt,
        onclick: () => {
          opcoes.forEach(o => (o.disabled = true));
          const certo = k === q.c;
          if (certo) acertos++;
          opcoes[q.c].classList.add("certa");
          if (!certo) opcoes[k].classList.add("errada");
          retorno.append(
            el("img", { src: FIG + (certo ? "princesas" : "crianca") + ".webp", alt: "" }),
            el("p", { text: (certo ? "Isso! " : "Não... ") + q.r })
          );
          const ult = i === C.quiz.length - 1;
          rodape.append(el("button", { type: "button", class: "botao", text: ult ? "Ver resultado" : "Próxima", onclick: () => { i++; ult ? fim() : pergunta(); } }));
          rodape.querySelector("button").focus({ preventScroll: true });
        }
      }));
      box.append(
        el("p", { class: "quiz__progresso", text: `Pergunta ${i + 1} de ${C.quiz.length}` }),
        el("p", { class: "quiz__pergunta", text: q.p }),
        el("div", { class: "quiz__opcoes" }, opcoes),
        retorno, rodape
      );
    }
    function fim() {
      const n = C.quiz.length;
      const msg = acertos === n ? "Gabaritou. Você é a maior especialista em nós dois do mundo."
        : acertos >= n - 3 ? "Quase perfeito. Vou fingir que não vi os erros."
        : "Hmm. Acho que alguém vai ter que rolar esse site de novo.";
      box.innerHTML = "";
      box.append(el("div", { class: "quiz__fim" },
        el("p", { class: "quiz__progresso", text: "Resultado" }),
        el("p", { class: "quiz__pergunta", text: `${acertos} de ${n}` }),
        el("p", { text: msg }),
        el("button", { type: "button", class: "botao", text: "Jogar de novo", onclick: () => { i = 0; acertos = 0; pergunta(); } })
      ));
      if (acertos === n) figurinha("princesas", "Comemoração oficial");
    }
    pergunta();
  })();

  /* =========================================================
     CAPÍTULO 8: GLOBO DE NEVE
     ========================================================= */
  (function () {
    const bola = $("#globo-bola"), cv = $("#globo-neve"), cx = cv.getContext("2d");
    let W, H, R, parts = [], ativo = false, raf;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    function tamanho() {
      const r = bola.getBoundingClientRect();
      W = cv.width = r.width * dpr; H = cv.height = r.height * dpr; R = W / 2;
      if (!parts.length) parts = Array.from({ length: 110 }, () => ({
        x: R + (Math.random() - 0.5) * R * 1.4, y: H * (0.7 + Math.random() * 0.25),
        vx: 0, vy: 0, r: (0.8 + Math.random() * 2.2) * dpr, a: 0.6 + Math.random() * 0.4, f: Math.random() * 6
      }));
    }
    function chacoalhar(forca = 1) {
      bola.classList.remove("chacoalhando"); void bola.offsetWidth; bola.classList.add("chacoalhando");
      parts.forEach(p => {
        p.vx += (Math.random() - 0.5) * 9 * dpr * forca;
        p.vy -= (4 + Math.random() * 9) * dpr * forca;
      });
      if (!ativo) iniciar();
    }
    function passo() {
      cx.clearRect(0, 0, W, H);
      let mexendo = false;
      for (const p of parts) {
        p.f += 0.03;
        p.vy += 0.035 * dpr;            // gravidade
        p.vx *= 0.97; p.vy *= 0.97;      // água do globo
        p.x += p.vx + Math.sin(p.f) * 0.15 * dpr;
        p.y += Math.min(p.vy, 0.7 * dpr);
        const dx = p.x - R, dy = p.y - R, dist = Math.hypot(dx, dy), lim = R - 6 * dpr;
        if (dist > lim) { p.x = R + dx / dist * lim; p.y = R + dy / dist * lim; p.vx *= -0.4; p.vy *= -0.2; }
        if (Math.abs(p.vy) > 0.05 || Math.abs(p.vx) > 0.05) mexendo = true;
        cx.globalAlpha = p.a; cx.fillStyle = "#fff";
        cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
      }
      if (mexendo || ativo === "sempre") raf = requestAnimationFrame(passo);
      else ativo = false;
    }
    function iniciar() { ativo = true; cancelAnimationFrame(raf); raf = requestAnimationFrame(passo); }
    tamanho();
    addEventListener("resize", () => { parts = []; tamanho(); passo(); });
    quandoVisivel(bola, () => { tamanho(); setTimeout(() => chacoalhar(0.8), 300); }, { threshold: 0.5 });

    let pedido = false;
    $("#chacoalhar").addEventListener("click", () => {
      chacoalhar(1);
      if (!pedido && typeof DeviceMotionEvent !== "undefined" && typeof DeviceMotionEvent.requestPermission === "function") {
        pedido = true;
        DeviceMotionEvent.requestPermission().then(r => r === "granted" && ouvirMovimento()).catch(() => {});
      }
    });
    function ouvirMovimento() {
      let ult = 0;
      addEventListener("devicemotion", e => {
        const a = e.accelerationIncludingGravity || e.acceleration;
        if (!a) return;
        const forca = Math.abs(a.x || 0) + Math.abs(a.y || 0) + Math.abs(a.z || 0);
        const agora = Date.now();
        if (forca > 32 && agora - ult > 500) { ult = agora; chacoalhar(1.2); }
      });
    }
    if (typeof DeviceMotionEvent !== "undefined" && typeof DeviceMotionEvent.requestPermission !== "function") ouvirMovimento();

    // arrastar o globo com o mouse/dedo também chacoalha
    let px = null, acum = 0;
    bola.addEventListener("pointerdown", e => { px = e.clientX; acum = 0; });
    bola.addEventListener("pointermove", e => {
      if (px == null) return;
      acum += Math.abs(e.clientX - px); px = e.clientX;
      if (acum > 120) { acum = 0; chacoalhar(0.7); }
    });
    addEventListener("pointerup", () => (px = null));
  })();

  /* =========================================================
     CAPÍTULO 9: TRILHA
     ========================================================= */
  $("#disco").append(...C.musicas.map(m => el("li", null,
    el("a", { href: "https://open.spotify.com/search/" + encodeURIComponent(m.nome + " " + m.artista), target: "_blank", rel: "noopener" },
      el("span", null, el("span", { class: "disco__nome", text: m.nome }), el("span", { class: "disco__artista", text: m.artista + (m.nota ? `, ${m.nota}` : "") })),
      el("span", { class: "disco__vinil", "aria-hidden": "true" })
    )
  )));
  $("#artistas").textContent = "E no repeat: " + C.artistas.slice(0, -1).join(", ") + " e " + C.artistas.slice(-1) + ".";

  /* =========================================================
     CAPÍTULO 10: VALES
     ========================================================= */
  (function () {
    const usados = guarda.get("vales", {});
    const lista = $("#lista-vales");
    C.vales.forEach((v, i) => {
      const carimbo = el("span", { class: "vale__carimbo", "aria-hidden": "true", text: usados[i] ? "usado em " + usados[i] : "" });
      const botao = el("button", { type: "button", class: "vale__usar", text: "Usar este vale" });
      const card = el("div", { class: "vale" + (usados[i] ? " usado" : "") },
        el("div", { class: "vale__corpo" },
          el("p", { class: "vale__pre", text: "Vale" }),
          el("p", { class: "vale__titulo", text: v.t }),
          el("p", { class: "vale__desc", text: v.d })
        ),
        el("div", { class: "vale__lado" }, botao),
        carimbo
      );
      let confirmando = false;
      botao.addEventListener("click", () => {
        if (!confirmando) { confirmando = true; botao.textContent = "Tem certeza?"; setTimeout(() => { confirmando = false; if (!card.classList.contains("usado")) botao.textContent = "Usar este vale"; }, 3500); return; }
        const d = new Date(), data = `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
        usados[i] = data; guarda.set("vales", usados);
        carimbo.textContent = "usado em " + data;
        card.classList.add("usado");
        figurinha("melody", "Vale usado! Agora me manda print");
      });
      lista.append(card);
    });
  })();

  /* =========================================================
     CAPÍTULO 11: CARTA
     ========================================================= */
  (function () {
    const env = $("#envelope"), papel = $("#papel"), alvo = $("#papel-texto");
    let pular = false;
    $("#abrir-carta").addEventListener("click", () => {
      env.classList.add("aberto");
      setTimeout(() => env.classList.add("sumindo"), reduzido ? 0 : 700);
      setTimeout(() => {
        env.hidden = true;
        papel.hidden = false;
        papel.scrollIntoView({ behavior: reduzido ? "auto" : "smooth", block: "start" });
        escrever();
      }, reduzido ? 0 : 1400);
    });
    $("#pular-carta").addEventListener("click", () => (pular = true));

    function escrever() {
      const paras = [...C.carta.map(t => ({ t, cls: "" })), { t: C.assinatura, cls: "assinatura" }];
      if (reduzido) { paras.forEach(p => alvo.append(el("p", { class: p.cls, text: p.t }))); $("#pular-carta").hidden = true; return; }
      const cursor = el("span", { class: "cursor", "aria-hidden": "true" });
      let pi = 0, ci = 0, p = null, ult = performance.now(), acumulado = 0;
      function quadro(t) {
        acumulado += t - ult; ult = t;
        if (pular) {
          if (p) p.textContent = paras[pi].t;
          for (pi = pi + (p ? 1 : 0); pi < paras.length; pi++) alvo.append(el("p", { class: paras[pi].cls, text: paras[pi].t }));
          cursor.remove(); $("#pular-carta").hidden = true; return;
        }
        while (acumulado > 0) {
          if (!p) { p = el("p", { class: paras[pi].cls }); alvo.append(p); ci = 0; }
          const txt = paras[pi].t;
          ci++;
          p.textContent = txt.slice(0, ci); p.append(cursor);
          const ch = txt[ci - 1];
          acumulado -= ch === "." || ch === "?" || ch === "!" ? 320 : ch === "," ? 140 : 26;
          if (ci >= txt.length) {
            pi++; p = null; acumulado -= 500;
            if (pi >= paras.length) { cursor.remove(); $("#pular-carta").hidden = true; return; }
          }
        }
        requestAnimationFrame(quadro);
      }
      requestAnimationFrame(quadro);
    }
  })();

  /* =========================================================
     FINAL: FOGOS
     ========================================================= */
  (function () {
    const cv = $("#fogos"), cx = cv.getContext("2d"), sec = $("#final");
    let W, H, parts = [], rodando = false, fim = 0, proximo = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cores = ["#ead49a", "#e0344d", "#f2c14e", "#fbf6ec", "#4fb37a", "#5d8fe0"];
    function tamanho() { const r = sec.getBoundingClientRect(); W = cv.width = r.width * dpr; H = cv.height = r.height * dpr; }
    function explodir() {
      const x = W * (0.15 + Math.random() * 0.7), y = H * (0.12 + Math.random() * 0.35);
      const cor = cores[Math.floor(Math.random() * cores.length)];
      const n = 60 + Math.floor(Math.random() * 30);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2, v = (1.5 + Math.random() * 2.8) * dpr;
        parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 1, cor, r: (1.2 + Math.random()) * dpr });
      }
    }
    function quadro(t) {
      cx.globalCompositeOperation = "destination-out";
      cx.fillStyle = "rgba(0,0,0,.18)"; cx.fillRect(0, 0, W, H);
      cx.globalCompositeOperation = "lighter";
      if (t < fim && t > proximo) { explodir(); proximo = t + 500 + Math.random() * 900; }
      parts = parts.filter(p => p.vida > 0);
      for (const p of parts) {
        p.vy += 0.03 * dpr; p.vx *= 0.985; p.vy *= 0.985;
        p.x += p.vx; p.y += p.vy; p.vida -= 0.011;
        cx.globalAlpha = Math.max(0, p.vida); cx.fillStyle = p.cor;
        cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
      }
      if (t < fim || parts.length) requestAnimationFrame(quadro);
      else { rodando = false; cx.clearRect(0, 0, W, H); }
    }
    function soltar(segundos) {
      if (reduzido) return;
      tamanho();
      fim = performance.now() + segundos * 1000;
      if (!rodando) { rodando = true; requestAnimationFrame(quadro); }
    }
    new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) soltar(12); }), { threshold: 0.5 }).observe(sec);
    $("#de-novo").addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduzido ? "auto" : "smooth" }));
    $("#miope").addEventListener("click", () => figurinha("dedos-nos-olhos", "Revisado com 4 graus de miopia. Qualquer erro, culpa dos olhos."));
  })();

  /* =========================================================
     CONTROLES
     ========================================================= */
  $("#som").addEventListener("click", function () {
    const on = window.Musica.alternar();
    this.setAttribute("aria-pressed", String(on));
    this.setAttribute("aria-label", on ? "Desligar música" : "Ligar música");
  });
  const indice = $("#indice"), botIndice = $("#abrir-indice");
  botIndice.addEventListener("click", () => {
    const abrir = indice.hidden;
    indice.hidden = !abrir; botIndice.setAttribute("aria-expanded", String(abrir));
  });
  indice.addEventListener("click", e => { if (e.target.tagName === "A") { indice.hidden = true; botIndice.setAttribute("aria-expanded", "false"); } });
  document.addEventListener("click", e => {
    if (!indice.hidden && !indice.contains(e.target) && !botIndice.contains(e.target)) { indice.hidden = true; botIndice.setAttribute("aria-expanded", "false"); }
  });

  // easter egg no teclado: digitar "kumon"
  let digitado = "";
  document.addEventListener("keydown", e => {
    if (e.target.tagName === "INPUT") return;
    digitado = (digitado + (e.key || "")).slice(-5).toLowerCase();
    if (digitado === "kumon") figurinha("dedos-nos-olhos", "Um minuto de silêncio pelo Kumon");
  });

  iniciar();
})();
