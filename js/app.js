/* ==========================================================================
   LOLÔ & MOR · the 1st anniversary album · ver. natal
   GSAP + ScrollTrigger + Draggable + SplitText + Lenis
   ========================================================================== */
(() => {
  "use strict";

  const C = window.CONFIG, A = window.ALBUM;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const IMG = "assets/img/", VID = "assets/video/", FIG = "assets/stickers/";
  const num = new Intl.NumberFormat("pt-BR");
  const pad = n => String(n).padStart(2, "0");
  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const guarda = {
    get(k, d) { try { const v = localStorage.getItem("lolo:" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("lolo:" + k, JSON.stringify(v)); } catch (e) { /* modo anônimo */ } }
  };

  gsap.registerPlugin(ScrollTrigger, Draggable, SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });

  /* ---------------- ícones desenhados (64x64, traço) ---------------- */
  const ICONES = {
    coracao: '<path d="M32 54S8 40 8 23a12 12 0 0 1 24-4 12 12 0 0 1 24 4c0 17-24 31-24 31Z"/>',
    carta: '<rect x="8" y="16" width="48" height="34" rx="3"/><path d="m8 19 24 18 24-18"/><path d="M32 47s-6-3.5-6-7a3 3 0 0 1 6-1 3 3 0 0 1 6 1c0 3.5-6 7-6 7Z"/>',
    celular: '<rect x="19" y="6" width="26" height="52" rx="5"/><path d="M28 12h8"/><path d="m27 22 6 7-5 4 7 9"/>',
    casa: '<path d="M10 30 32 12l22 18"/><path d="M16 26v28h32V26"/><path d="M27 54V40h10v14"/>',
    anel: '<circle cx="32" cy="42" r="15"/><path d="M24 18l4-6h8l4 6-8 8Z"/><path d="M24 18h16"/>',
    museu: '<path d="M8 14c8 3 40 3 48 0"/><path d="M12 22h40"/><path d="M18 15v41M46 15v41"/><path d="M32 16v6"/>',
    onda: '<path d="M6 24c5-5 9-5 13 0s8 5 13 0 8-5 13 0 8 5 13 0"/><path d="M6 36c5-5 9-5 13 0s8 5 13 0 8-5 13 0 8 5 13 0"/><path d="M6 48c5-5 9-5 13 0s8 5 13 0 8-5 13 0 8 5 13 0"/>',
    lirio: '<path d="M32 58V30"/><path d="M32 30c-4-10-2-18 0-22 2 4 4 12 0 22Z"/><path d="M32 30C24 26 16 26 10 30c6 4 14 6 22 0Z"/><path d="M32 30c8-4 16-4 22 0-6 4-14 6-22 0Z"/><path d="M32 46c-6-2-10 0-12 4M32 50c6-4 10-2 12 0"/>',
    controle: '<path d="M18 22h28a10 10 0 0 1 9.6 7.2l3.6 13A6 6 0 0 1 49 47l-6-7H21l-6 7a6 6 0 0 1-10.2-4.8l3.6-13A10 10 0 0 1 18 22Z"/><path d="M20 30v8M16 34h8"/><circle cx="42" cy="32" r="1.5"/><circle cx="47" cy="36" r="1.5"/>',
    foguete: '<path d="M32 6c9 7 12 18 10 32H22C20 24 23 13 32 6Z"/><circle cx="32" cy="22" r="4"/><path d="M22 34l-8 8v6l9-4M42 34l8 8v6l-9-4"/><path d="M27 44c0 6 2 10 5 14 3-4 5-8 5-14"/>',
    balao: '<path d="M12 12h40a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H28L16 54V44h-4a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4Z"/><path d="M20 24h24M20 32h16"/>',
    bolo: '<path d="M10 56h44"/><rect x="14" y="36" width="36" height="20" rx="2"/><path d="M14 44c4 3 8 3 12 0s8-3 12 0 8 3 12 0"/><path d="M24 36v-8M32 36v-8M40 36v-8"/><path d="M24 22c-2-2 0-5 0-6 0 1 2 4 0 6ZM32 22c-2-2 0-5 0-6 0 1 2 4 0 6ZM40 22c-2-2 0-5 0-6 0 1 2 4 0 6Z"/>',
    estrela: '<path d="m32 6 7.6 16.4L58 24.8 44.6 37.4 48 56 32 47 16 56l3.4-18.6L6 24.8l18.4-2.4Z"/>',
    arvore: '<path d="M32 6 18 26h7L14 42h9L10 54h44L41 42h9L39 26h7Z"/><path d="M32 54v6"/>'
  };
  const icone = (nome, cls) => `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true">${ICONES[nome] || ICONES.estrela}</svg>`;
  const SVG_CORACAO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S3 14.5 3 8.4a4.6 4.6 0 0 1 9-1.5 4.6 4.6 0 0 1 9 1.5C21 14.5 12 20 12 20Z" fill="currentColor"/></svg>';
  const SVG_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  const SVG_SETA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------------- código de barras ---------------- */
  function barras(svg, semente) {
    let h = 2166136261;
    for (const c of semente) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
    let x = 2, out = '<rect x="0" y="0" width="2" height="50"/>';
    while (x < 194) {
      h = (Math.imul(h, 1103515245) + 12345) >>> 0;
      const w = 1 + ((h >>> 16) % 3);
      if ((h >>> 9) & 1) out += `<rect x="${x}" y="0" width="${w}" height="42"/>`;
      x += w + 1;
    }
    out += '<rect x="198" y="0" width="2" height="50"/>';
    svg.innerHTML = out;
  }

  /* ---------------- confete ---------------- */
  function confete(x, y, n = 36) {
    if (reduz) return;
    const cores = ["#a3001a", "#1f3ae0", "#ff8fc8", "#8ff0c8", "#f0c75e", "#ffffff"];
    for (let k = 0; k < n; k++) {
      const d = document.createElement("i");
      d.className = "confete";
      d.style.background = cores[k % cores.length];
      document.body.appendChild(d);
      const ang = rand(-Math.PI * .92, -Math.PI * .08), v = rand(110, 320);
      gsap.set(d, { x, y, rotation: rand(0, 360), scale: rand(.6, 1.2) });
      gsap.timeline({ onComplete: () => d.remove() })
        .to(d, { x: x + Math.cos(ang) * v, y: y + Math.sin(ang) * v, rotation: "+=" + rand(180, 540), duration: .6, ease: "power2.out" })
        .to(d, { y: "+=" + rand(320, 620), x: "+=" + rand(-70, 70), rotation: "+=" + rand(180, 540), autoAlpha: 0, duration: rand(1.2, 2), ease: "power1.in" });
    }
  }
  const centro = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

  /* ---------------- figurinha surpresa ---------------- */
  let figTl = null;
  function figPop(nome, txt) {
    const pop = $("#fig-pop");
    $("#fig-pop-img").src = FIG + nome + ".webp";
    $("#fig-pop-txt").textContent = txt;
    pop.hidden = false;
    if (figTl) figTl.kill();
    figTl = gsap.timeline({ onComplete: () => { pop.hidden = true; } })
      .fromTo(pop, { xPercent: -50, y: 70, scale: .4, rotation: -14, autoAlpha: 0 }, { y: 0, scale: 1, rotation: -3, autoAlpha: 1, duration: .6, ease: "back.out(2)" })
      .to(pop, { y: 50, autoAlpha: 0, scale: .85, duration: .35, ease: "power2.in" }, "+=2.6");
  }

  /* ==========================================================================
     MÚSICA (só se tiver mp3)
     ========================================================================== */
  const musica = (() => {
    const btn = $("#player-som"), prox = $("#player-prox"), rotulo = $("#player-rotulo");
    const lista = (Array.isArray(C.musica) ? C.musica : [C.musica]).filter(m => m && m.arquivo);
    const ouvintes = [];
    if (!lista.length) {
      btn.hidden = true; prox.hidden = true;
      const nada = () => {};
      return { tem: false, lista, tocar: nada, segurar: nada, soltar: nada, ir: nada, atual: () => -1, tocando: () => false, ouvir: nada };
    }
    if (lista.length < 2) prox.hidden = true;
    const audio = new Audio();
    audio.preload = "auto";
    let k = 0, quer = false, presa = 0, troca = null;
    const nomeDe = m => [m.titulo, m.artista].filter(Boolean).join(" · ");
    const carrega = n => { k = (n + lista.length) % lista.length; audio.src = lista[k].arquivo; audio.loop = lista.length === 1; };
    carrega(0);
    const avisa = () => ouvintes.forEach(f => f(k, !audio.paused));
    const pinta = () => {
      const on = !audio.paused, nome = nomeDe(lista[k]);
      btn.setAttribute("aria-pressed", String(on));
      btn.setAttribute("aria-label", (on ? "Pausar " : "Tocar ") + (nome || "música"));
      btn.title = nome;
      document.documentElement.classList.toggle("com-som", on);
      if (rotulo) rotulo.textContent = on && nome ? nome.toLowerCase() : "tocando agora";
      avisa();
    };
    audio.addEventListener("play", pinta);
    audio.addEventListener("pause", pinta);
    audio.addEventListener("ended", () => { carrega(k + 1); if (quer && !presa) sobe(); pinta(); });
    const sobe = () => { audio.volume = 0; audio.play().then(() => gsap.to(audio, { volume: .7, duration: 1.2, overwrite: true })).catch(() => {}); };
    const tocar = () => { quer = true; if (!presa) sobe(); };
    const pausar = () => gsap.to(audio, { volume: 0, duration: .35, overwrite: true, onComplete: () => audio.pause() });
    /* troca de faixa com fade */
    const ir = (n, tocarDepois = true) => {
      if (troca) troca.kill();
      const vai = () => { carrega(n); pinta(); if (tocarDepois) tocar(); };
      if (audio.paused) { vai(); return; }
      troca = gsap.to(audio, { volume: 0, duration: .6, overwrite: true, onComplete: () => { audio.pause(); vai(); } });
    };
    btn.addEventListener("click", () => { if (audio.paused) tocar(); else { quer = false; pausar(); } });
    prox.addEventListener("click", () => ir(k + 1));
    return {
      tem: true, lista, tocar, ir,
      atual: () => k,
      tocando: () => !audio.paused,
      quer: () => quer,
      ouvir: f => ouvintes.push(f),
      segurar() { presa++; if (!audio.paused) pausar(); },
      soltar() { presa = Math.max(0, presa - 1); if (!presa && quer && audio.paused) tocar(); }
    };
  })();

  /* ==========================================================================
     DIÁLOGOS (gaveta, folha, visor)
     ========================================================================== */
  let lenis = null;
  const pilha = [];
  function abrirDlg(el, origem) {
    el.hidden = false;
    pilha.push({ el, origem });
    if (lenis) lenis.stop();
    document.documentElement.style.overflow = "hidden";
    const painel = el.querySelector(".folha__painel, .gaveta__painel");
    const fundo = el.querySelector(".folha__fundo, .gaveta__fundo");
    if (painel) gsap.fromTo(painel, { yPercent: 100 }, { yPercent: 0, duration: .55, ease: "expo.out" });
    if (fundo) gsap.fromTo(fundo, { autoAlpha: 0 }, { autoAlpha: 1, duration: .3 });
    if (!painel) gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: .25 });
    const foco = el.querySelector(".folha__fechar, .visor__fechar, a, button");
    if (foco) foco.focus({ preventScroll: true });
  }
  function fecharDlg(el, semFoco) {
    const i = pilha.findIndex(p => p.el === el);
    if (i < 0) return;
    const { origem } = pilha.splice(i, 1)[0];
    const painel = el.querySelector(".folha__painel, .gaveta__painel");
    const fundo = el.querySelector(".folha__fundo, .gaveta__fundo");
    const fim = () => {
      el.hidden = true;
      if (!pilha.length) { document.documentElement.style.overflow = ""; if (lenis) lenis.start(); }
      el.dispatchEvent(new CustomEvent("fechou"));
      if (!semFoco && origem && origem.focus) origem.focus({ preventScroll: true });
    };
    if (painel) {
      gsap.to(fundo, { autoAlpha: 0, duration: .25 });
      gsap.to(painel, { yPercent: 100, duration: .35, ease: "power2.in", onComplete: fim });
    } else gsap.to(el, { autoAlpha: 0, duration: .2, onComplete: fim });
  }
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && pilha.length) fecharDlg(pilha[pilha.length - 1].el);
  });
  $$("#gaveta [data-fechar], #folha [data-fechar]").forEach(b => b.addEventListener("click", () => fecharDlg(b.closest(".gaveta, .folha"))));

  /* folha */
  const folha = {
    el: $("#folha"),
    abrir(num, html, origem) {
      $("#folha-num").textContent = num;
      $("#folha-corpo").innerHTML = html;
      const v = $("#folha-corpo video");
      if (v) { v.addEventListener("play", () => musica.segurar(), { once: true }); this.video = true; } else this.video = false;
      abrirDlg(this.el, origem);
    }
  };
  folha.el.addEventListener("fechou", () => {
    const v = $("#folha-corpo video");
    if (v) { v.pause(); if (!v.paused || v.currentTime > 0) musica.soltar(); }
    $("#folha-corpo").innerHTML = "";
  });

  /* visor */
  const visor = (() => {
    const el = $("#visor"), midia = $("#visor-midia");
    let lista = [], i = 0, segurou = false;
    function render() {
      const m = lista[i];
      midia.innerHTML = m.video
        ? `<video src="${VID + m.video}.mp4" poster="${VID + m.video}.webp" controls playsinline autoplay></video>`
        : `<img src="${IMG + m.foto}" alt="${esc(m.leg || "Foto nossa")}">`;
      if (m.leg || lista.length > 1) midia.insertAdjacentHTML("beforeend", `<p class="visor__leg">${esc(m.leg || "")}${lista.length > 1 ? `<span>${i + 1}/${lista.length}</span>` : ""}</p>`);
      $("#visor-ant").hidden = $("#visor-prox").hidden = lista.length < 2;
      if (m.video && !segurou) { musica.segurar(); segurou = true; }
      if (!m.video && segurou) { musica.soltar(); segurou = false; }
      gsap.fromTo(midia.firstElementChild, { scale: .94, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: .4, ease: "power3.out" });
    }
    const vai = d => { i = (i + d + lista.length) % lista.length; render(); };
    $("#visor-fechar").addEventListener("click", () => fecharDlg(el));
    $("#visor-ant").addEventListener("click", () => vai(-1));
    $("#visor-prox").addEventListener("click", () => vai(1));
    el.addEventListener("click", e => { if (e.target === midia) fecharDlg(el); });
    el.addEventListener("fechou", () => { midia.innerHTML = ""; if (segurou) { musica.soltar(); segurou = false; } });
    document.addEventListener("keydown", e => {
      if (el.hidden) return;
      if (e.key === "ArrowRight") vai(1);
      if (e.key === "ArrowLeft") vai(-1);
    });
    let x0 = null;
    midia.addEventListener("pointerdown", e => { x0 = e.clientX; });
    midia.addEventListener("pointerup", e => { if (x0 !== null && Math.abs(e.clientX - x0) > 50 && lista.length > 1) vai(e.clientX < x0 ? 1 : -1); x0 = null; });
    return { abrir(l, k, origem) { lista = l; i = k; abrirDlg(el, origem); render(); } };
  })();

  /* rolar até */
  function rolarPara(alvo, depois) {
    if (lenis) lenis.scrollTo(alvo, { duration: 1.8, easing: t => 1 - Math.pow(1 - t, 4), onComplete: depois });
    else {
      const y = typeof alvo === "number" ? alvo : alvo.getBoundingClientRect().top + scrollY;
      scrollTo({ top: y, behavior: reduz ? "auto" : "smooth" });
      if (depois) setTimeout(depois, 900);
    }
  }
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const alvo = document.getElementById(a.getAttribute("href").slice(1));
    if (!alvo) return;
    e.preventDefault();
    if (pilha.length) {
      const abertos = pilha.map(p => p.el);
      let falta = abertos.length;
      abertos.forEach(el => { el.addEventListener("fechou", () => { if (!--falta) rolarPara(alvo); }, { once: true }); fecharDlg(el, true); });
    } else rolarPara(alvo);
  });

  /* ==========================================================================
     CAPA: caixa 3D, tempo, lacre
     ========================================================================== */
  const caixa = $("#caixa");
  let tiltLivre = false, balanco = null;

  function montarCaixa() {
    const lado = $(".caixa__lado");
    const esq = lado.cloneNode(true);
    esq.classList.add("caixa__lado--esq");
    lado.after(esq);
    $(".caixa__verso").innerHTML =
      `<div class="verso"><b>${esc(A.nome)}</b><span>${esc(A.titulo)} · ${esc(A.versao)}</span>` +
      `<ol>${A.faixas.map(f => `<li>${esc(f.titulo)}</li>`).join("")}</ol>` +
      `<svg class="codigo-barras" viewBox="0 0 200 50" aria-hidden="true"></svg><small>${esc(A.catalogo)} · edição única · 1 de 1</small></div>`;
    barras($(".caixa__verso svg"), A.catalogo + "verso");
    $("#etiqueta-conteudo").textContent = A.contem;
    gsap.set(caixa, { rotationX: -10, rotationY: -24 });
  }

  function iniciarTilt() {
    const rx = gsap.quickTo(caixa, "rotationX", { duration: .9, ease: "power3" });
    const ry = gsap.quickTo(caixa, "rotationY", { duration: .9, ease: "power3" });
    tiltLivre = true;
    if (mouse) {
      addEventListener("pointermove", e => {
        if (!tiltLivre || e.pointerType !== "mouse" || scrollY > innerHeight) return;
        ry(-24 + (e.clientX / innerWidth - .5) * 34);
        rx(-10 - (e.clientY / innerHeight - .5) * 18);
      });
    } else {
      balancar();
      if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission !== "function") {
        addEventListener("deviceorientation", e => {
          if (!tiltLivre || e.gamma == null) return;
          if (balanco) { balanco.kill(); balanco = null; }
          ry(-24 + clamp(e.gamma, -35, 35) * .7);
          rx(-10 + clamp(e.beta - 50, -30, 30) * .35);
        });
      }
    }
    if (!reduz) gsap.to(caixa, { y: -12, duration: 2.6, yoyo: true, repeat: -1, ease: "sine.inOut" });
  }
  function balancar() {
    if (reduz || mouse) return;
    balanco = gsap.to(caixa, { rotationY: -8, duration: 3.4, yoyo: true, repeat: -1, ease: "sine.inOut" });
  }
  function girar(depois) {
    tiltLivre = false;
    if (balanco) { balanco.kill(); balanco = null; }
    return gsap.to(caixa, {
      rotationY: "+=360", rotationX: -10, duration: 1.5, ease: "power3.inOut",
      onComplete: () => { gsap.set(caixa, { rotationY: "-=360" }); tiltLivre = true; balancar(); if (depois) depois(); }
    });
  }

  function tempo() {
    const el = $("#tempo"), ini = new Date(C.inicio);
    const tick = () => {
      const agora = new Date();
      let anos = agora.getFullYear() - ini.getFullYear();
      const marco = new Date(ini);
      marco.setFullYear(ini.getFullYear() + anos);
      if (marco > agora) { anos--; marco.setFullYear(marco.getFullYear() - 1); }
      let s = Math.floor((agora - marco) / 1000);
      const d = Math.floor(s / 86400); s %= 86400;
      el.textContent = `${anos} ano${anos === 1 ? "" : "s"}, ${d} dia${d === 1 ? "" : "s"} e ${pad(Math.floor(s / 3600))}:${pad(Math.floor(s % 3600 / 60))}:${pad(s % 60)}`;
    };
    tick();
    setInterval(tick, 1000);
  }

  function lacre() {
    const L = A.lacre, form = $("#form-senha"), input = $("#senha"), erro = $("#senha-erro"), linha = $(".lacre__linha");
    $("#senha-rotulo").textContent = L.pedido;
    $("#rasgar-texto").textContent = L.rasgar;
    $(".rasgar__texto").textContent = L.rasgarDica;
    const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
    let erros = 0;

    const dicaBtn = $("#dica");
    dicaBtn.addEventListener("click", () => mostrarDica());
    function mostrarDica() {
      if ($(".lacre__dica-texto")) return;
      const p = document.createElement("p");
      p.className = "lacre__dica-texto";
      p.textContent = C.senha.dica;
      dicaBtn.after(p);
      dicaBtn.hidden = true;
      gsap.from(p, { y: 8, autoAlpha: 0, duration: .4 });
    }

    form.addEventListener("submit", e => {
      e.preventDefault();
      if (norm(input.value) === norm(C.senha.texto)) {
        guarda.set("aberto", true);
        input.blur();
        erro.textContent = "";
        gsap.to("#palco", { scale: 1.05, duration: .16, yoyo: true, repeat: 1 });
        gsap.to(form, { autoAlpha: 0, y: -10, duration: .3, onComplete: () => { form.hidden = true; rasgar(); } });
        return;
      }
      erros++;
      erro.textContent = erros === 1 ? L.erro1 : erros === 2 ? L.erro2 : L.erro3;
      gsap.fromTo(linha, { x: -12 }, { x: 0, duration: .7, ease: "elastic.out(1, .25)" });
      gsap.fromTo("#palco", { rotation: -3 }, { rotation: 0, duration: .7, ease: "elastic.out(1, .25)" });
      if (erros >= 3) mostrarDica();
      input.select();
    });

    const comecar = () => {
      if (!C.senha.ativa || guarda.get("aberto", false)) { form.hidden = true; rasgar(); }
    };
    const natal = new Date(C.natal).getTime();
    if (C.travarAteONatal && Date.now() < natal) esperar(natal, comecar);
    else comecar();
  }

  function esperar(alvo, depois) {
    const form = $("#form-senha"), box = $("#espera"), t = $("#espera-tempo");
    form.hidden = true;
    box.hidden = false;
    const tick = () => {
      let s = Math.max(0, Math.floor((alvo - Date.now()) / 1000));
      if (!s) { clearInterval(id); box.hidden = true; form.hidden = false; depois(); return; }
      const d = Math.floor(s / 86400); s %= 86400;
      t.textContent = `${d}d ${pad(Math.floor(s / 3600))}h ${pad(Math.floor(s % 3600 / 60))}m ${pad(s % 60)}s`;
    };
    const id = setInterval(tick, 1000);
    tick();
  }

  function rasgar() {
    const box = $("#rasgar"), trilho = $("#rasgar-trilho"), puxador = $("#rasgar-puxador"), rastro = $("#rasgar-rastro"), plast = $("#plastico");
    box.hidden = false;
    gsap.from(box, { autoAlpha: 0, y: 12, duration: .45 });
    let feito = false;
    const aplica = p => {
      rastro.style.width = `calc(${p * 100}% + ${3.6 * (1 - p)}rem)`;
      plast.style.clipPath = `inset(0 0 0 ${p * 100}%)`;
    };
    const completa = () => {
      if (feito) return;
      feito = true;
      musica.tocar();
      const max = trilho.clientWidth - puxador.offsetWidth - 8;
      gsap.to(puxador, { x: max, duration: .3, ease: "power2.out", onUpdate: () => aplica(clamp(gsap.getProperty(puxador, "x") / max, 0, 1)) });
      abrir();
    };
    const [arrasto] = Draggable.create(puxador, {
      type: "x", bounds: trilho, minimumMovement: 3,
      onDrag() { aplica(clamp(this.x / this.maxX, 0, 1)); },
      onRelease() {
        if (feito) return;
        if (this.x / this.maxX > .7) completa();
        else gsap.to(puxador, { x: 0, duration: .5, ease: "back.out(2)", onUpdate: () => aplica(clamp(gsap.getProperty(puxador, "x") / this.maxX, 0, 1)) });
      },
      onClick() { completa(); }
    });
    puxador.addEventListener("click", e => { if (e.detail === 0) completa(); });
    if (!reduz) gsap.fromTo(puxador, { x: 0 }, { x: 26, duration: .5, yoyo: true, repeat: 3, ease: "power1.inOut", delay: .8, onUpdate() { if (!arrasto.isDragging && !feito) aplica(clamp(gsap.getProperty(puxador, "x") / Math.max(1, trilho.clientWidth - puxador.offsetWidth - 8), 0, 1)); } });
  }

  /* O momento: o unboxing */
  function abrir() {
    const palco = $("#palco"), voando = $("#cards-voando");
    const W = palco.clientWidth;
    const fotos = [1, 2, 4, 8, 6].map(i => A.photocards[i % A.photocards.length].foto);
    const imgs = fotos.map(f => { const im = new Image(); im.src = IMG + f; im.alt = ""; voando.appendChild(im); return im; });
    gsap.set(imgs, { xPercent: -50, yPercent: -50, scale: .5, autoAlpha: 0 });

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.to("#lacre", { autoAlpha: 0, y: 24, duration: .4 }, .15)
      .to("#plastico", { xPercent: 115, rotation: 16, autoAlpha: 0, duration: .7, ease: "power2.in" }, .1)
      .add(girar(), .35)
      .fromTo(palco, { scale: 1 }, { scale: 1.07, duration: .75, yoyo: true, repeat: 1, ease: "sine.inOut" }, .35)
      .fromTo(".capa__fundo", { scale: .9 }, { scale: 1, duration: 2, ease: "expo.out" }, .3);
    imgs.forEach((im, i) => {
      const k = i - 2;
      tl.to(im, { autoAlpha: 1, scale: 1, x: k * W * .52, y: -W * .78 + Math.abs(k) * W * .18, rotation: k * 13, duration: .85, ease: "back.out(1.5)" }, 1 + i * .06)
        .to(im, { y: "+=" + innerHeight, rotation: k * 40, autoAlpha: 0, duration: 1.3, ease: "power2.in" }, 2.15 + i * .06);
    });
    tl.add(() => confete(...centro(palco), 60), 1.05)
      .to("#capa-info", { autoAlpha: 1, duration: .6 }, 1.7)
      .from("#capa-info > *", { y: 24, stagger: .12, duration: .7 }, 1.7)
      .add(liberar, 1.8)
      .add(() => { voando.innerHTML = ""; $("#plastico").hidden = true; }, 3.8);
  }

  function liberar() {
    document.body.classList.remove("travado");
    const album = $("#album");
    album.inert = false;
    album.removeAttribute("inert");
    if (!reduz && window.Lenis) {
      lenis = new Lenis({ lerp: .09 });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    const player = $("#player");
    player.hidden = false;
    gsap.from(player, { y: 120, duration: .9, ease: "expo.out", delay: .3 });
    document.fonts.ready.then(() => { animar(); ScrollTrigger.refresh(); });
  }

  /* ==========================================================================
     RENDERIZAÇÃO DO CONTEÚDO
     ========================================================================== */
  const faixaLi = (f, i) =>
    `<li><a href="#${f.id}"><span class="faixas__n">${pad(i + 1)}</span><span class="faixas__nome">${esc(f.titulo)}${f.title ? '<span class="faixas__title">title</span>' : ""}${f.feat ? `<span class="faixas__feat">${esc(f.feat)}</span>` : ""}</span><span class="faixas__dur">${esc(f.dur)}</span></a></li>`;

  function tracklist() {
    $("#faixas").innerHTML = A.faixas.map(faixaLi).join("");
    $("#faixas-gaveta").innerHTML = A.faixas.map(faixaLi).join("");
    $("#tracklist-ficha").innerHTML = `${esc(A.catalogo)} · made with love in são paulo<br>${A.faixas.length} faixas · ${A.photocards.length} photocards · 1 lucky draw`;
    $("#pc-intro").textContent = `${A.photocards.length} photocards aleatórios. Puxa um, vira e tenta pegar todos, tem um raro`;
    barras($("#codigo-barras"), A.catalogo);
    barras($("#codigo-barras-2"), A.catalogo + "fim");
  }

  /* 01 */
  const tel = c =>
    `<div class="chat-palco"><div class="tel"><div class="tel__tela">` +
    `<div class="tel__topo"><span class="tel__avatar"></span><span class="tel__nome">eloiza<small>instagram</small></span></div>` +
    `<p class="tel__data">${esc(c.data)}</p>` +
    `<div class="tel__msgs"><div class="tel__lista">${c.msgs.map(([q, t]) => `<p class="bolha bolha--${q}">${esc(t)}</p>`).join("")}</div></div>` +
    `<p class="tel__barra">mensagem...</p></div></div></div>`;
  const frases = arr => arr.map(t => `<p class="frase">${esc(t)}</p>`).join("");
  function t01() {
    const d = A.t01;
    $("#historia-1").innerHTML =
      frases(d.antes) + tel(d.chat1) + frases(d.meio) + tel(d.chat2) + frases(d.depois.slice(0, 1)) +
      `<div class="call"><span class="call__icone"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg></span><div><b>chamada de voz · 24/10</b><span class="call__tempo" id="call-tempo">00:00:00</span></div></div>` +
      frases(d.depois.slice(1));
  }

  /* 02 */
  function t02() {
    const d = A.t02;
    const p = t => `<p class="revela">${esc(t)}</p>`;
    $("#t02-corpo").innerHTML =
      `<div class="bloco">${p(d.feirinha)}<span class="grito">${esc(d.frase)}</span><span class="gesto">${esc(d.gesto)}</span></div>` +
      `<div class="bloco">${p(d.selinho)}${p(d.biblioteca)}</div>` +
      `<div class="bloco miope">${d.miope.map(p).join("")}<p class="miope__foco">${esc(d.miopeFoco)}</p>` +
      `<svg class="oculos" viewBox="0 0 120 50" aria-hidden="true"><circle cx="30" cy="28" r="18"/><circle cx="90" cy="28" r="18"/><path d="M48 26c4-4 20-4 24 0M12 24 2 16M108 24l10-8"/></svg></div>` +
      `<div class="bloco">${p(d.sofa)}<p class="citacao">${esc(d.citacao)}</p><p class="citacao__de">${esc(d.citacaoDe)}</p>${p(d.beijo)}</div>` +
      `<div class="bloco"><span class="data-grande">22.11.25</span>${p(d.pedido)}</div>`;
  }

  /* 03 · photobook */
  const GIROS = [-2.5, 2, -1.5, 3, -3, 1.5];
  function polaroid(m, j, mes) {
    const src = m.video ? VID + m.video + ".webp" : IMG + m.foto;
    return `<button type="button" class="pagina__foto" data-mes="${mes}" data-j="${j}" style="--r:${GIROS[((j + mes) % 6 + 6) % 6]}deg" aria-label="${m.video ? "Ver vídeo" : "Ver foto"}${m.leg ? ": " + esc(m.leg) : ""}">` +
      `<span class="pagina__img"><img src="${src}" alt="" loading="lazy">${m.video ? `<span class="play"><span>${SVG_PLAY}</span></span>` : ""}</span>` +
      (m.leg ? `<span class="leg">${esc(m.leg)}</span>` : "") + `</button>`;
  }
  const vaga = (ic, txt) => `<div class="pagina__vaga">${icone(ic, "pagina__icone")}<p class="pagina__vazio">${esc(txt)}</p></div>`;
  const perdida = ([ic, leg], j) => `<div class="pagina__perdida" style="--r:${GIROS[(j + 1) % 6]}deg"><span class="pagina__img">${icone(ic, "pagina__icone")}</span><span class="leg">${esc(leg)}</span></div>`;
  function photobook() {
    const M = A.meses;
    const vazio = m => m.vazio || (m.mes === "dez" ? "A foto de natal entra aqui" : "Essa foto tá no seu celular, me manda q eu coloco aqui");
    const total = M.length + 2;
    const rod = n => `<div class="pagina__rodape"><span>p. ${pad(n)}/${pad(total)}</span><span>${esc(A.catalogo)}</span></div>`;
    const capa = A.capaPhotobook || "jaquetas.webp";
    let html =
      `<article class="pagina pagina--capa"><div class="pagina__mes"><b>ano<br>um</b><span>25 → 26</span></div>` +
      `<h3 class="pagina__titulo">photobook oficial</h3><p class="pagina__texto">14 meses, 1 celular perdido no caminho e mt foto boba esperando ônibus. Vai descendo q as páginas passam sozinhas</p>` +
      `<div class="pagina__fotos" data-n="1">${polaroid({ foto: capa }, 0, -1)}</div>${rod(1)}</article>`;
    html += M.map((m, i) => {
      const md = (m.midias || []).slice(0, 6);
      return `<article class="pagina"><div class="pagina__mes"><b${m.mes.length > 4 ? ' class="longo"' : ""}>${esc(m.mes)}</b><span>${esc(m.ano)}</span></div>` +
        `<h3 class="pagina__titulo">${esc(m.titulo)}</h3><p class="pagina__texto">${esc(m.texto)}</p>` +
        `<div class="pagina__fotos" data-n="${md.length || (m.perdidas || []).length || 1}">${md.length ? md.map((x, j) => polaroid(x, j, i)).join("") : m.perdidas ? m.perdidas.map(perdida).join("") : vaga(m.icone, vazio(m))}</div>` +
        rod(i + 2) + `</article>`;
    }).join("");
    html += `<article class="pagina pagina--fim"><div class="pagina__mes"><b>2027</b><span>lado B</span></div>` +
      `<h3 class="pagina__titulo">continua...</h3><p class="pagina__texto">${esc(A.fimPhotobook || "O resto das páginas tá em branco, a gnt preenche junto")}</p>` +
      `<div class="pagina__fotos" data-n="1">${vaga("coracao", "foto de 2027")}</div>${rod(total)}</article>`;
    const trilho = $("#photobook-trilho");
    trilho.innerHTML = html;
    trilho.addEventListener("click", e => {
      const b = e.target.closest(".pagina__foto");
      if (!b) return;
      const mes = +b.dataset.mes;
      visor.abrir(mes < 0 ? [{ foto: capa }] : M[mes].midias, +b.dataset.j, b);
    });
  }

  /* legenda cortada: tira da miniatura, ela continua na foto aberta */
  function legendas() {
    $$(".pagina__fotos").forEach(g => {
      g.classList.remove("sem-leg");
      const corta = $$(".pagina__foto .leg", g).some(l => l.scrollWidth > l.clientWidth + 1);
      g.classList.toggle("sem-leg", corta);
    });
  }
  ScrollTrigger.addEventListener("refreshInit", legendas);

  /* 03 · mapa (linha de metrô) */
  function mapa() {
    const M = A.mapa, el = $("#mapa");
    if (!M || !M.estacoes || !M.estacoes.length) { el.hidden = true; return; }
    $("#mapa-badge").textContent = (M.linha || "").replace(/\D/g, "") || "22";
    $("#mapa-nome").innerHTML = `${esc(M.linha || "")} <b>${esc(M.nome || "")}</b>`;
    $("#mapa-sentido").textContent = M.sentido || "";
    $("#mapa-linha").innerHTML = `<span class="mapa__trilho" aria-hidden="true"><i></i></span><span class="mapa__trem" aria-hidden="true">${esc($("#mapa-badge").textContent)}</span>` +
      M.estacoes.map((e, k) =>
        `<li class="estacao${e.baldeacao ? " estacao--baldeacao" : ""}">` +
        `<button type="button" class="estacao__botao" aria-expanded="false" aria-controls="estacao-${k}"><span class="estacao__ponto" aria-hidden="true"></span>` +
        `<span class="estacao__nome">${esc(e.nome)}</span><span class="estacao__quando">${esc(e.quando || "")}</span></button>` +
        `<div class="estacao__painel" id="estacao-${k}" hidden>${e.foto ? `<button type="button" class="estacao__foto" data-k="${k}" aria-label="Ver foto: ${esc(e.nome)}"><img src="${IMG + e.foto}" alt="" loading="lazy"></button>` : ""}<p>${esc(e.texto || "")}</p></div></li>`
      ).join("");
    el.addEventListener("click", ev => {
      const f = ev.target.closest(".estacao__foto");
      if (f) { const e = M.estacoes[+f.dataset.k]; visor.abrir([{ foto: e.foto, leg: e.nome }], 0, f); return; }
      const b = ev.target.closest(".estacao__botao");
      if (!b) return;
      const painel = b.nextElementSibling, abrir = painel.hidden;
      painel.hidden = !abrir;
      b.setAttribute("aria-expanded", String(abrir));
      b.parentElement.classList.toggle("aberta", abrir);
      if (abrir && !reduz) gsap.from(painel.children, { y: 16, autoAlpha: 0, stagger: .08, duration: .5, ease: "power3.out" });
      ScrollTrigger.refresh();
    });
  }

  /* 04 · photocards */
  function photocards() {
    const P = A.photocards, n = P.length, raroI = P.findIndex(c => c.raro);
    let tenho = guarda.get("pcs", []).filter(i => i < n);
    const binder = $("#binder"), conta = $("#binder-conta"), baralho = $("#baralho"), ativo = $("#pc-ativo"), dica = $("#gacha-dica");
    const slotHtml = (c, i) => `<button type="button" class="slot${c.raro ? " raro" : ""}" data-i="${i}"></button>`;
    let paginas = "";
    for (let p = 0; p < n; p += 9) paginas += `<div class="binder__pagina">${P.slice(p, p + 9).map((c, j) => slotHtml(c, p + j)).join("")}</div>`;
    binder.innerHTML = paginas;
    const pinta = () => {
      $$(".slot", binder).forEach(s => {
        const i = +s.dataset.i, tem = tenho.includes(i);
        s.classList.toggle("cheio", tem);
        s.disabled = !tem;
        s.setAttribute("aria-label", tem ? `Photocard ${i + 1}: ${P[i].verso}` : `Photocard ${i + 1}, ainda não coletado`);
        s.innerHTML = tem ? `<img src="${IMG + P[i].foto}" alt="" loading="lazy">` : pad(i + 1);
      });
      conta.textContent = tenho.length === n ? `coleção completa, ${n}/${n}. fã nº 1 oficial` : `${tenho.length}/${n} na coleção`;
    };
    pinta();

    function sorteia() {
      const todos = P.map((_, i) => i);
      const faltam = todos.filter(i => !tenho.includes(i));
      let pool = faltam.length && Math.random() < .85 ? faltam : todos;
      if (pool.length > 1 && pool.includes(raroI) && Math.random() > .1) pool = pool.filter(i => i !== raroI);
      return pool[Math.floor(Math.random() * pool.length)];
    }

    let atual = null;
    function mostra(i, puxado) {
      const c = P[i];
      ativo.innerHTML =
        `<div class="pc${c.raro ? " pc--raro" : ""}" tabindex="0" role="button" aria-label="Photocard ${i + 1}. Toca pra virar.">` +
        `<div class="pc__lados"><div class="pc__frente"><img src="${IMG + c.foto}" alt=""><span class="pc__marca">${esc(A.nome)}</span>${c.raro ? '<span class="pc__raro">raro</span>' : ""}</div>` +
        `<div class="pc__verso"><p>${esc(c.verso)}</p><small><span>${esc(A.nome)} · ${esc(A.titulo)}<br>photocard ${pad(i + 1)}/${pad(n)}</span><span class="pc__assina">mor</span></small></div></div></div>` +
        `<button type="button" class="botao botao--branco pc__guardar">${puxado && !tenho.includes(i) ? "guardar no binder" : "devolver pro binder"}</button>`;
      const pc = $(".pc", ativo);
      atual = { i, puxado, pc };
      gsap.to(baralho, { autoAlpha: 0, scale: .85, duration: .3 });
      let pronto = false;
      gsap.fromTo(pc, { y: 90, scale: .45, rotationY: puxado ? -540 : 0, autoAlpha: 0 }, { y: 0, scale: 1, rotationY: 0, autoAlpha: 1, duration: puxado ? 1.3 : .6, ease: "expo.out", onComplete: () => { pronto = true; } });
      gsap.from(".pc__guardar", { y: 16, autoAlpha: 0, duration: .4, delay: .6 });
      dica.textContent = c.raro && puxado ? "VOCÊ TIROU O RARO. toca nele pra virar" : "toca no card pra virar";
      if (c.raro && puxado) setTimeout(() => confete(...centro(pc), 80), 700);

      const rx = gsap.quickTo(pc, "rotationX", { duration: .5, ease: "power3" });
      const ry = gsap.quickTo(pc, "rotationY", { duration: .5, ease: "power3" });
      const holo = (x, y) => { pc.style.setProperty("--mx", x * 100 + "%"); pc.style.setProperty("--my", y * 100 + "%"); };
      pc.addEventListener("pointermove", e => {
        const r = pc.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        holo(x, y);
        if (!pronto) return;
        rx((.5 - y) * 22);
        ry((x - .5) * 22);
      });
      pc.addEventListener("pointerleave", () => { if (pronto) { rx(0); ry(0); } });
      if (!reduz) {
        const o = { x: .2, y: .1 };
        gsap.to(o, { x: .85, y: .9, duration: 2.6, yoyo: true, repeat: -1, ease: "sine.inOut", onUpdate: () => { if (!pc.matches(":hover")) holo(o.x, o.y); } });
      }
      const vira = () => pc.classList.toggle("virado");
      pc.addEventListener("click", vira);
      pc.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); vira(); } });
      $(".pc__guardar", ativo).addEventListener("click", guardar);
    }

    function guardar() {
      if (!atual) return;
      const { i, pc } = atual;
      const novo = !tenho.includes(i);
      if (novo) { tenho.push(i); guarda.set("pcs", tenho); }
      const slot = $(`.slot[data-i="${i}"]`, binder);
      const a = pc.getBoundingClientRect(), b = slot.getBoundingClientRect();
      gsap.to(".pc__guardar", { autoAlpha: 0, duration: .2 });
      gsap.to(pc, {
        x: b.left + b.width / 2 - (a.left + a.width / 2), y: b.top + b.height / 2 - (a.top + a.height / 2),
        scale: b.width / a.width, rotationX: 0, rotationY: 0, duration: .8, ease: "power3.inOut",
        onComplete: () => {
          ativo.innerHTML = "";
          atual = null;
          pinta();
          if (novo) gsap.from($("img", slot), { scale: 1.5, duration: .6, ease: "back.out(2)" });
          gsap.to(baralho, { autoAlpha: 1, scale: 1, duration: .4 });
          dica.textContent = tenho.length === n ? "Completou! Mas pode continuar puxando" : "toca no monte pra puxar";
          if (novo && tenho.length === n) confete(...centro(binder), 90);
        }
      });
    }

    baralho.addEventListener("click", () => {
      if (atual) return;
      gsap.fromTo(baralho, { rotation: -4 }, { rotation: 0, duration: .5, ease: "elastic.out(1, .3)" });
      mostra(sorteia(), true);
    });
    binder.addEventListener("click", e => {
      const s = e.target.closest(".slot.cheio");
      if (!s || atual) return;
      mostra(+s.dataset.i, false);
      rolarPara($("#gacha-mesa"));
    });
  }

  /* 05 · stories (retrospectiva do zap) */
  let storiesVisivel = null;
  const SVG_CHECK = '<svg class="checks" viewBox="0 0 18 11" aria-hidden="true"><path d="M1 6l3 3 6-8M7 8l1 1 6-8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const FIGS = ["crianca", "princesas", "melody", "cachorro-touca", "dedos-nos-olhos"];
  function semente(n) { let x = n * 9301 + 49297; return () => (x = (x * 9301 + 49297) % 233280) / 233280; }
  function stDeco(s, i) {
    const bolha = (quem, txt, extra = "") => `<p class="zb zb--${quem}"><span>${esc(txt)}</span>${extra}</p>`;
    switch (s.vis) {
      case "zap":
        return `<div class="st__deco st__deco--chat">${s.bolhas.map(([q, t]) => bolha(q, t, q === "eu" ? `<small>${SVG_CHECK}</small>` : "")).join("")}</div>`;
      case "pontos": {
        const n = Math.round(s.conta / 100);
        return `<div class="st__deco st__deco--pontos"><div class="pontos">${"<i></i>".repeat(n)}</div><p class="st__legenda">${esc(s.legenda || "")}</p></div>`;
      }
      case "nuvem": {
        const r = semente(i + 3);
        let h = "";
        for (let k = 0; k < 20; k++) {
          const w = s.palavras[k % s.palavras.length];
          h += `<span style="left:${(r() * 80 - 4).toFixed(1)}%;top:${(15 + r() * 42).toFixed(1)}%;font-size:${(5 + r() * 9).toFixed(1)}cqw;rotate:${((r() - .5) * 30).toFixed(0)}deg;opacity:${(.12 + r() * .28).toFixed(2)}">${esc(w)}</span>`;
        }
        return `<div class="st__deco st__deco--nuvem" aria-hidden="true">${h}</div>`;
      }
      case "bolha":
        return `<div class="st__deco st__deco--chat st__deco--centro"><p class="zb__dia">${esc(s.dia)}</p>${bolha("eu", s.bolha, `<small>${esc(s.hora)}${SVG_CHECK}</small>`)}</div>`;
      case "kkk":
        return `<div class="st__deco st__deco--chat st__deco--centro"><p class="zb zb--ela zb--kkk"><span class="digitando"><i></i><i></i><i></i></span><span class="kkk" data-txt="${esc(s.extra)}"></span></p></div>`;
      case "letreiro": {
        const linha = (`${s.palavra} `).repeat(8);
        return `<div class="st__deco st__deco--letreiro" aria-hidden="true">${[0, 1, 2, 3, 4].map(k => `<p data-dir="${k % 2 ? 1 : -1}"><span>${esc(linha)}</span><span>${esc(linha)}</span></p>`).join("")}</div>`;
      }
      case "relogio": {
        let marcas = "";
        for (let k = 0; k < 12; k++) marcas += `<line x1="50" y1="${k % 3 ? 9 : 7}" x2="50" y2="${k % 3 ? 13 : 16}" transform="rotate(${k * 30} 50 50)"/>`;
        return `<div class="st__deco st__deco--centro"><svg class="relogio" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"/>${marcas}<line class="relogio__h" x1="50" y1="50" x2="50" y2="27"/><line class="relogio__m" x1="50" y1="50" x2="50" y2="17"/><circle class="relogio__eixo" cx="50" cy="50" r="3.2"/></svg></div>`;
      }
      case "calendario":
        return `<div class="st__deco st__deco--centro"><div class="calend" aria-hidden="true">` +
          `<div class="calend__folha"><b>${esc(s.mes)}</b><span>${esc(s.dia)}</span></div>` +
          `<div class="calend__folha calend__folha--antes"><b>${esc(s.mes)}</b><span>${pad(+s.dia - 1)}</span></div>` +
          `<span class="calend__argolas"></span></div></div>`;
      case "figurinhas": {
        const pos = [[4, 14, -14], [60, 11, 10], [31, 27, -4], [-2, 44, 8], [64, 41, -10]];
        return `<div class="st__deco st__deco--figs" aria-hidden="true">${FIGS.map((f, k) => `<img src="assets/stickers/${f}.webp" alt="" style="left:${pos[k][0]}%;top:${pos[k][1]}%;--r:${pos[k][2]}deg">`).join("")}</div>`;
      }
      case "bolhas":
        return `<div class="st__deco st__deco--chat">${s.bolhas.map(([q, t, n]) => bolha(q, t, n ? `<b class="zb__n">×${esc(n)}</b>` : `<small>${q === "eu" ? SVG_CHECK : ""}</small>`)).join("")}</div>`;
      default:
        return "";
    }
  }
  function stAnima(s, palco) {
    if (reduz) {
      const k = $(".kkk", palco); if (k) { k.textContent = k.dataset.txt; $(".digitando", palco).remove(); }
      $$(".relogio__h", palco).forEach(h => h.setAttribute("transform", `rotate(${s.hora * 30} 50 50)`));
      return;
    }
    const d = $(".st__deco", palco);
    if (!d) return;
    switch (s.vis) {
      case "zap": case "bolhas":
        gsap.from($$(".zb", d), { y: 26, scale: .8, autoAlpha: 0, transformOrigin: "50% 100%", stagger: .38, duration: .55, ease: "back.out(1.8)", delay: .15 });
        gsap.to($$(".checks", d), { color: "#53bdeb", stagger: .38, delay: 1.2, duration: .2 });
        break;
      case "pontos":
        gsap.from($$(".pontos i", d), { scale: 0, duration: .35, ease: "back.out(3)", stagger: { amount: 1.4, from: "start" }, delay: .2 });
        break;
      case "nuvem":
        $$("span", d).forEach((w, k) => gsap.fromTo(w, { y: 30, autoAlpha: 0 }, { y: -8, autoAlpha: 1, duration: 2.6 + (k % 5) * .4, delay: k * .05, ease: "sine.out" }));
        break;
      case "bolha":
        gsap.timeline()
          .from($(".zb__dia", d), { y: -10, autoAlpha: 0, duration: .4 })
          .from($(".zb", d), { scale: .3, autoAlpha: 0, transformOrigin: "90% 100%", duration: .7, ease: "back.out(2.2)" }, .2)
          .to($(".checks", d), { color: "#53bdeb", duration: .25 }, 1.4)
          .fromTo($(".zb span", d), { scale: 1 }, { scale: 1.08, yoyo: true, repeat: 1, duration: .25, ease: "power2.out" }, 1.4);
        break;
      case "kkk": {
        const k = $(".kkk", d), dig = $(".digitando", d), txt = k.dataset.txt, o = { n: 0 };
        gsap.timeline()
          .from(dig.children, { y: -4, yoyo: true, repeat: 3, stagger: .12, duration: .22, ease: "sine.inOut" })
          .add(() => dig.remove())
          .to(o, { n: txt.length, duration: 1.6, ease: "none", onUpdate: () => { k.textContent = txt.slice(0, Math.round(o.n)); } });
        break;
      }
      case "letreiro":
        $$("p", d).forEach((p, k) => {
          const dir = +p.dataset.dir;
          gsap.fromTo(p, { xPercent: dir < 0 ? 0 : -50 }, { xPercent: dir < 0 ? -50 : 0, duration: 16 + k * 3, ease: "none", repeat: -1 });
        });
        gsap.from($$("p", d), { autoAlpha: 0, stagger: .1, duration: .8 });
        break;
      case "relogio": {
        const H = s.hora;
        gsap.fromTo($(".relogio__h", d), { rotation: 0, svgOrigin: "50 50" }, { rotation: H * 30, svgOrigin: "50 50", duration: 2, ease: "power3.inOut" });
        gsap.fromTo($(".relogio__m", d), { rotation: 0, svgOrigin: "50 50" }, { rotation: H * 360, svgOrigin: "50 50", duration: 2, ease: "power3.inOut" });
        gsap.from($(".relogio", d), { scale: .6, rotation: -30, autoAlpha: 0, duration: .8, ease: "back.out(1.8)" });
        break;
      }
      case "calendario":
        gsap.timeline({ delay: .5 })
          .to($(".calend__folha--antes", d), { rotationX: 75, y: -30, rotation: -12, x: -40, autoAlpha: 0, transformOrigin: "50% 0%", duration: .9, ease: "power2.in" })
          .from($(".calend__folha:not(.calend__folha--antes) span", d), { scale: .6, duration: .5, ease: "back.out(3)" }, "-=.2");
        break;
      case "figurinhas":
        $$("img", d).forEach((im, k) => {
          gsap.from(im, { scale: 0, rotation: (k % 2 ? 40 : -40), duration: .7, delay: .15 + k * .14, ease: "back.out(2)" });
          gsap.to(im, { y: -8, rotation: `+=${k % 2 ? 4 : -4}`, duration: 1.8 + k * .2, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 1 + k * .14 });
        });
        break;
    }
  }
  function stories() {
    const S = A.numeros, box = $("#stories"), barrasEl = $("#stories-barras"), palco = $("#stories-palco"), indice = $("#zap-indice"), posEl = $("#stories-pos");
    barrasEl.innerHTML = S.map(() => "<span><i></i></span>").join("");
    const bars = $$("i", barrasEl);
    indice.innerHTML = S.map((s, k) => `<li><button type="button" data-i="${k}"><span>${pad(k + 1)}</span>${esc(s.rotulo || s.grande || "")}</button></li>`).join("");
    const itens = $$("button", indice);
    let i = 0, prog = null, visivel = false;

    function render() {
      const s = S[i];
      gsap.killTweensOf($$("*", palco));
      box.parentElement.dataset.cor = s.fim ? 0 : i % 6;
      box.dataset.vis = s.vis || "";
      posEl.textContent = `${i + 1}/${S.length}`;
      palco.className = "stories__palco" + (s.intro ? " st--intro" : "") + (s.fim ? " st--fim" : "") + (s.vis ? " st--" + s.vis : "");
      let barraHtml = "";
      if (s.barra) {
        const m = Math.max(...s.barra);
        barraHtml = `<div class="st__barra"><div><b>eu</b><span data-w="${s.barra[0] / m * 100}"><em>${num.format(s.barra[0])}</em></span></div><div><b>ela</b><span data-w="${s.barra[1] / m * 100}"><em>${num.format(s.barra[1])}</em></span></div></div>`;
      }
      palco.innerHTML = stDeco(s, i) +
        `<div class="st__conteudo">` +
        (s.grande ? `<p class="st__grande" style="--len:${Math.max(3, s.grande.length)}">${esc(s.conta ? "0" : s.grande)}</p>` : "") +
        `<p class="st__texto">${esc(s.texto)}</p>` + barraHtml +
        (s.extra && s.vis !== "kkk" ? `<p class="st__extra">${esc(s.extra)}</p>` : "") +
        (s.intro ? '<p class="st__toque">toca pra passar →</p>' : "") +
        (s.fim ? '<p class="st__toque">toca pra ver de novo</p>' : "") + `</div>`;
      itens.forEach((b, k) => { b.classList.toggle("atual", k === i); b.classList.toggle("visto", k < i); if (k === i) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
      bars.forEach((b, k) => { gsap.killTweensOf(b); gsap.set(b, { width: k < i ? "100%" : "0%" }); });
      if (!reduz) gsap.from($$(".st__conteudo > *", palco), { y: 34, autoAlpha: 0, stagger: .09, duration: .6, ease: "power3.out", delay: s.vis && !/nuvem|letreiro|figurinhas/.test(s.vis) ? .25 : 0 });
      stAnima(s, palco);
      const g = $(".st__grande", palco);
      if (g) {
        /* encaixa o número na largura do card */
        const antes = g.textContent;
        g.textContent = s.conta ? num.format(s.conta) : s.grande;
        g.style.fontSize = "";
        const larg = g.parentElement.clientWidth, fs = parseFloat(getComputedStyle(g).fontSize);
        if (g.scrollWidth > larg) g.style.fontSize = Math.floor(fs * larg / g.scrollWidth * .97) + "px";
        g.textContent = antes;
      }
      if (s.conta && g) {
        if (reduz) g.textContent = num.format(s.conta);
        else { const o = { v: 0 }; gsap.to(o, { v: s.conta, duration: 1.5, delay: .2, ease: "power3.out", onUpdate: () => { g.textContent = num.format(Math.round(o.v)); } }); }
      }
      $$(".st__barra span", palco).forEach(sp => gsap.to(sp, { width: sp.dataset.w + "%", duration: 1.2, delay: .35, ease: "power3.out" }));
      if (prog) prog.kill();
      prog = gsap.fromTo(bars[i], { width: "0%" }, { width: "100%", duration: s.intro ? 5 : 7.5, ease: "none", onComplete: () => proximo(true) });
      if (!visivel) prog.pause();
    }
    function proximo(auto) {
      if (i < S.length - 1) { i++; render(); }
      else if (!auto) { i = 0; render(); }
    }
    function anterior() { i = Math.max(0, i - 1); render(); }
    const ir = k => { i = k; render(); };

    let segurouEm = 0, segurou = false;
    [$("#stories-voltar"), $("#stories-avancar")].forEach((b, lado) => {
      b.addEventListener("pointerdown", () => { segurouEm = performance.now(); segurou = false; if (prog) prog.pause(); });
      const solta = () => {
        if (!segurouEm) return;
        segurou = performance.now() - segurouEm > 300;
        segurouEm = 0;
        if (visivel && prog) prog.resume();
      };
      ["pointerup", "pointercancel", "pointerleave"].forEach(ev => b.addEventListener(ev, solta));
      b.addEventListener("click", () => { if (segurou) { segurou = false; return; } if (lado) proximo(false); else anterior(); });
    });
    indice.addEventListener("click", e => { const b = e.target.closest("button"); if (b) ir(+b.dataset.i); });
    box.addEventListener("keydown", e => {
      if (e.key === "ArrowRight") { e.preventDefault(); proximo(false); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); anterior(); }
    });
    render();
    storiesVisivel = v => { visivel = v; if (prog) v ? prog.resume() : prog.pause(); };
  }

  /* 06 · letra */
  function letra() {
    let k = 0, lado = 0;
    const F = A.letraFigurinhas || {};
    const linha = l => {
      const n = k++, fig = F[n];
      if (!fig) return `<p class="linha" data-k="${n}">${esc(l)}</p>`;
      const ld = lado++ % 2 ? "esq" : "dir";
      return `<div class="linha-com-fig"><p class="linha" data-k="${n}">${esc(l)}</p>` +
        `<figure class="letra__fig letra__fig--${ld}" aria-hidden="true"><img src="assets/stickers/${esc(fig[0])}.webp" alt="" loading="lazy"><figcaption>${esc(fig[1])}</figcaption></figure></div>`;
    };
    $("#letra").innerHTML = A.letra.map(p =>
      `<div class="letra__parte${p.refrao ? " letra__parte--refrao" : ""}"><span class="letra__rotulo">[${esc(p.parte)}]</span>` +
      p.linhas.map(linha).join("") + `</div>`
    ).join("");
    if (reduz) $$(".linha").forEach(l => { l.style.color = "#fff"; });
  }

  /* 07 · deco stickers */
  const FORMAS = [
    '<circle cx="50" cy="50" r="44"/>',
    '<path d="M50 90S8 64 8 34a21 21 0 0 1 42-6 21 21 0 0 1 42 6c0 30-42 56-42 56Z"/>',
    '<path d="m50 4 12 30 32 2-25 20 9 32-28-18-28 18 9-32L6 36l32-2Z"/>',
    (() => { let d = ""; const N = 12; for (let k = 0; k <= N; k++) { const a = k / N * Math.PI * 2 - Math.PI / 2, x = 50 + Math.cos(a) * 38, y = 50 + Math.sin(a) * 38; d += k ? `A10.5 10.5 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)}` : `M${x.toFixed(2)} ${y.toFixed(2)}`; } return `<path d="${d}Z"/>`; })(),
    '<rect x="8" y="8" width="84" height="84" rx="22"/>',
    '<path d="M14 18h72a6 6 0 0 1 6 6v14a12 12 0 0 0 0 24v14a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6V62a12 12 0 0 0 0-24V24a6 6 0 0 1 6-6Z"/>'
  ];
  const CORES = [["#a3001a", "#fff"], ["#1f3ae0", "#fff"], ["#ff8fc8", "#5c000d"], ["#8ff0c8", "#003a24"], ["#f0c75e", "#3a2600"], ["#0b6b47", "#fff"]];
  function cartela() {
    const S = A.stickers, el = $("#cartela"), conta = $("#cartela-conta");
    let feitos = guarda.get("adesivos", []);
    el.innerHTML = S.map((s, i) => {
      const cor = CORES[i % 6], forma = FORMAS[(i * 5 + 2) % 6];
      return `<button type="button" class="adesivo${feitos.includes(i) ? " descolado" : ""}" data-i="${i}" aria-label="Adesivo ${i + 1}" style="color:${cor[1]};--r:${((i * 37) % 15) - 7}deg">` +
        `<svg viewBox="0 0 100 100" aria-hidden="true"><g class="forma" fill="${cor[0]}">${forma}</g></svg><span class="num">${i + 1}</span></button>`;
    }).join("");
    const pinta = () => { conta.textContent = feitos.length === S.length ? "Cartela completa, agora sim é natal" : `${feitos.length} de ${S.length} descolados`; };
    pinta();

    const rotuloTipo = { figurinha: "figurinha rara", video: "replay", foto: "arquivo secreto" };
    function abre(i, b) {
      const s = S[i];
      let corpo = `<h3 id="folha-titulo">${esc(s.titulo || rotuloTipo[s.tipo] || "surpresa")}</h3>`;
      if (s.tipo === "figurinha") corpo += `<img class="fig" src="${FIG + s.img}.webp" alt="">`;
      if (s.tipo === "video") corpo += `<video src="${VID + s.video}.mp4" poster="${VID + s.video}.webp" controls playsinline preload="metadata"></video>`;
      if (s.tipo === "foto") corpo += `<img class="foto" src="${IMG + s.foto}" alt="">`;
      corpo += `<p>${esc(s.texto)}</p>`;
      if (s.irPara) corpo += `<a class="botao botao--cereja" href="#${s.irPara}">ir pra carta</a>`;
      folha.abrir(`adesivo ${pad(i + 1)} de ${S.length}`, corpo, b);
    }
    el.addEventListener("click", e => {
      const b = e.target.closest(".adesivo");
      if (!b) return;
      const i = +b.dataset.i;
      if (b.classList.contains("descolado")) { abre(i, b); return; }
      feitos.push(i);
      guarda.set("adesivos", feitos);
      pinta();
      gsap.timeline()
        .to(b, { rotation: -12, scale: 1.14, y: -8, duration: .16, ease: "power2.out" })
        .to(b, { rotation: 28, x: 46, y: -70, scale: .6, autoAlpha: 0, duration: .34, ease: "power2.in" })
        .add(() => {
          b.classList.add("descolado");
          gsap.set(b, { clearProps: "transform,opacity,visibility" });
          gsap.from(b, { autoAlpha: 0, duration: .3 });
          abre(i, b);
        });
    });
  }

  /* 08 · quiz */
  function quiz() {
    const Q = A.quiz, box = $("#quiz");
    let i = 0, pts = 0;
    const topo = () => `<div class="quiz__topo"><span>${pad(i + 1)}/${pad(Q.length)}</span><span class="quiz__barra"><i style="transform:scaleX(${i / Q.length})"></i></span><span class="quiz__pts">${pts} pts</span></div>`;
    function pergunta() {
      const q = Q[i];
      box.innerHTML = topo() + `<p class="quiz__p">${esc(q.p)}</p><div class="quiz__ops">${q.o.map((o, k) => `<button type="button" class="quiz__op" data-k="${k}">${esc(o)}</button>`).join("")}</div><div class="quiz__retorno" aria-live="polite"></div><div class="quiz__acoes"></div>`;
      gsap.from($$(".quiz__p, .quiz__op", box), { y: 18, autoAlpha: 0, stagger: .05, duration: .45, ease: "power2.out" });
    }
    function responde(k, op) {
      const q = Q[i], certo = k === q.c;
      if (certo) pts++;
      $$(".quiz__op", box).forEach((b, j) => { b.disabled = true; if (j === q.c) b.classList.add("certa"); else if (j === k) b.classList.add("errada"); });
      $(".quiz__pts", box).textContent = pts + " pts";
      $(".quiz__barra i", box).style.transform = `scaleX(${(i + 1) / Q.length})`;
      $(".quiz__retorno", box).innerHTML = `<img src="${FIG + (certo ? "princesas" : "crianca")}.webp" alt=""><p>${certo ? "acertou! " : "errou kkkk "}${esc(q.r)}</p>`;
      $(".quiz__acoes", box).innerHTML = `<button type="button" class="botao botao--cereja" data-prox>${i + 1 < Q.length ? "próxima" : "ver resultado"}</button>`;
      gsap.from($$(".quiz__retorno > *, .quiz__acoes > *", box), { y: 14, autoAlpha: 0, stagger: .08, duration: .4 });
      if (certo) confete(...centro(op), 22);
      else gsap.fromTo(op, { x: -8 }, { x: 0, duration: .6, ease: "elastic.out(1, .25)" });
    }
    function fim() {
      const msg = pts === Q.length ? "Fã nº 1, pode subir no palco" :
        pts >= 7 ? "Aprovada, mas tem q estudar mais a nossa história" :
        pts >= 4 ? "Mor... a gnt vai ter uma conversa" : "Vc namora comigo msm?? KKKKKK";
      box.innerHTML = `<div class="quiz__fim"><p class="quiz__p">${pts}/${Q.length}</p><p>${msg}</p><button type="button" class="botao botao--cereja" data-refaz>fazer de novo</button></div>`;
      gsap.from($$(".quiz__fim > *", box), { y: 24, autoAlpha: 0, stagger: .1, duration: .6, ease: "back.out(1.6)" });
      if (pts >= 7) confete(...centro(box), 90);
    }
    box.addEventListener("click", e => {
      const op = e.target.closest(".quiz__op");
      if (op && !op.disabled) { responde(+op.dataset.k, op); return; }
      if (e.target.closest("[data-prox]")) { i++; if (i < Q.length) pergunta(); else fim(); }
      if (e.target.closest("[data-refaz]")) { i = 0; pts = 0; pergunta(); }
    });
    pergunta();
  }

  /* 09 · cabine de fotos */
  function cabine() {
    const T = A.cabine || [], n = T.length;
    if (!n) { $("#t09").hidden = true; return; }
    const maq = $("#cabine-maquina"), botao = $("#cabine-botao"), saida = $("#cabine-tira"), leg = $("#cabine-leg"), fio = $("#cabine-fio"), conta = $("#cabine-conta"), todas = $("#cabine-todas"), luzes = $$("#cabine-visor i");
    let tenho = guarda.get("cabine", []).filter(i => i < n), ocupada = false;
    const quadros = (t, tag) => t.fotos.map((f, j) => tag === "button"
      ? `<button type="button" data-j="${j}" aria-label="Ver foto ${j + 1} de ${t.fotos.length}"><img src="${IMG + f}" alt=""></button>`
      : `<span><img src="${IMG + f}" alt="" loading="lazy"></span>`).join("");
    const pinta = () => {
      fio.innerHTML = tenho.map((i, k) => `<li style="--r:${GIROS[k % 6]}deg"><button type="button" class="tira tira--mini" data-i="${i}" aria-label="Ver tira: ${esc(T[i].leg)}">${quadros(T[i])}</button></li>`).join("");
      conta.textContent = !tenho.length ? "As tiras ficam penduradas aqui" : tenho.length === n ? `Todas as ${n} tiras, acabou o papel` : `${tenho.length} de ${n} tiras`;
      $("span", botao).textContent = tenho.length === n ? "tirar de novo" : tenho.length ? "tirar outra" : "tirar fotos";
      todas.hidden = tenho.length < 2 || tenho.length === n;
    };
    const guardaTira = i => {
      if (tenho.includes(i)) return;
      tenho.push(i); guarda.set("cabine", tenho); pinta();
      const li = fio.lastElementChild;
      fio.scrollTo({ left: fio.scrollWidth, behavior: reduz ? "auto" : "smooth" });
      if (!reduz) gsap.from(li, { y: -40, rotation: 25, autoAlpha: 0, duration: 1, ease: "elastic.out(1, .5)" });
    };
    function monta(i) {
      saida.innerHTML = `<div class="tira" data-i="${i}">${quadros(T[i], "button")}<small>${esc(A.nome)}</small></div>`;
      leg.textContent = "";
      return $(".tira", saida);
    }
    function mostra(i) {
      const t = monta(i);
      leg.textContent = T[i].leg;
      if (!reduz) gsap.from(t, { y: -30, autoAlpha: 0, duration: .5, ease: "power3.out" });
    }
    /* a tira sai aos trancos, uma pose de cada vez, e a cor aparece depois */
    function imprime(i) {
      const t = monta(i), imgs = $$("img", t);
      const tl = gsap.timeline();
      gsap.set(t, { yPercent: -102 });
      gsap.set(imgs, { filter: "grayscale(1) brightness(1.9) contrast(.55)" });
      [-76, -51, -26, 0].forEach(y => tl.to(t, { yPercent: y, duration: .34, ease: "power2.out" }, "+=.05"));
      tl.to(imgs, { filter: "grayscale(0) brightness(1) contrast(1)", duration: 1.1, stagger: .12, ease: "power1.inOut" }, "-=.35")
        .call(() => { leg.textContent = T[i].leg; if (!reduz) gsap.from(leg, { y: 12, autoAlpha: 0, duration: .5 }); }, null, "-=.7");
      return tl;
    }
    const carrega = i => Promise.race([
      Promise.all(T[i].fotos.map(f => { const im = new Image(); im.src = IMG + f; return im.decode().catch(() => {}); })),
      new Promise(ok => setTimeout(ok, 6000))
    ]);
    async function tira() {
      if (ocupada) return;
      ocupada = true; botao.setAttribute("aria-disabled", "true"); maq.classList.add("ligada");
      const falta = T.findIndex((_, k) => !tenho.includes(k)), ultima = $(".tira", saida);
      const i = falta >= 0 ? falta : ultima ? (+ultima.dataset.i + 1) % n : 0;
      const fotos = carrega(i);
      if (reduz) { await fotos; mostra(i); }
      else {
        const velha = $(".tira, .cabine__vazia", saida);
        if (velha) gsap.to(velha, { y: 60, autoAlpha: 0, duration: .35, ease: "power2.in" });
        gsap.to(leg, { autoAlpha: 0, duration: .25, onComplete: () => { leg.textContent = ""; gsap.set(leg, { clearProps: "all" }); } });
        const tl = gsap.timeline()
          .fromTo(".cabine__pernas", { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: .4, ease: "power3.out" })
          .to(".cabine__cortina", { scaleX: 1, duration: .55, ease: "power3.inOut" }, .1);
        luzes.forEach((l, k) => tl
          .call(() => l.classList.add("acesa"), null, .85 + k * .5)
          .fromTo(".cabine__luz", { opacity: 1 }, { opacity: 0, duration: .4, ease: "power2.out" }, .85 + k * .5)
          .to(".cabine__pernas", { x: k % 2 ? 4 : -4, duration: .18, ease: "power1.inOut" }, .95 + k * .5));
        await tl; await fotos;
        gsap.to(".cabine__cortina", { scaleX: .34, duration: .7, ease: "power3.inOut" });
        gsap.to(".cabine__pernas", { yPercent: 40, autoAlpha: 0, duration: .4, ease: "power2.in" });
        const alvo = saida.getBoundingClientRect();
        if (alvo.top + alvo.height * .7 > innerHeight) rolarPara(scrollY + alvo.top + alvo.height / 2 - innerHeight / 2);
        await imprime(i);
      }
      guardaTira(i);
      if (tenho.length === n && falta >= 0) confete(...centro(saida), 80);
      luzes.forEach(l => l.classList.remove("acesa"));
      maq.classList.remove("ligada"); botao.removeAttribute("aria-disabled"); ocupada = false;
    }
    $("#cabine-amostra").innerHTML = quadros({ fotos: ["onibus-1.webp", "bolinhas-3.webp", "onibus-4.webp"] });
    pinta();
    botao.addEventListener("click", tira);
    todas.addEventListener("click", () => { if (ocupada) return; T.forEach((_, i) => guardaTira(i)); confete(...centro(todas), 60); });
    saida.addEventListener("click", e => {
      const b = e.target.closest("button[data-j]");
      if (!b) return;
      const t = T[+b.closest(".tira").dataset.i];
      visor.abrir(t.fotos.map(f => ({ foto: f, leg: t.leg })), +b.dataset.j, b);
    });
    fio.addEventListener("click", e => {
      const b = e.target.closest(".tira");
      if (!b || ocupada) return;
      mostra(+b.dataset.i);
      const r = saida.getBoundingClientRect();
      if (r.top < 0 || r.bottom > innerHeight) rolarPara(scrollY + r.top + r.height / 2 - innerHeight / 2);
    });
  }

  /* 10 · lucky draw */
  function sorteio() {
    const V = A.vales, box = $("#raspadinha"), premio = $("#raspadinha-premio"), cv = $("#raspadinha-tinta"), ctx = cv.getContext("2d"), outro = $("#raspar-outro"), cart = $("#carteira");
    let ganhos = guarda.get("vales", []).filter(i => i < V.length), usados = guarda.get("usados", {});
    let atual = -1, raspando = false, ultimo = null, revelado = false, mov = 0, riscou = false;

    function carteira() {
      if (!ganhos.length) { cart.innerHTML = ""; return; }
      cart.innerHTML = `<p class="carteira__titulo">sua carteira de vales (${ganhos.length}/${V.length})</p>` + ganhos.map(i =>
        `<div class="vale${usados[i] ? " usado" : ""}"><div><b>${esc(V[i].t)}</b><span>${esc(V[i].d)}</span></div>` +
        `<button type="button" class="vale__usar" data-i="${i}"${usados[i] ? " disabled" : ""}>${usados[i] ? "usado em " + usados[i] : "usar"}</button></div>`).join("");
    }
    cart.addEventListener("click", e => {
      const b = e.target.closest(".vale__usar");
      if (!b || b.disabled) return;
      const d = new Date();
      usados[+b.dataset.i] = `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`;
      guarda.set("usados", usados);
      carteira();
      figPop("melody", "Vale aceito, agora é só me mostrar e cobrar");
    });

    function pinta() {
      const r = box.getBoundingClientRect();
      if (!r.width) return;
      const dpr = Math.min(devicePixelRatio || 1, 2), w = r.width, h = r.height;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      const g = ctx.createLinearGradient(0, 0, w, h);
      [["0", "#cfd4dd"], [".22", "#f6f7fa"], [".45", "#aeb6c4"], [".7", "#eef0f4"], ["1", "#bcc3cf"]].forEach(([o, c]) => g.addColorStop(+o, c));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      for (let k = 0; k < 160; k++) {
        ctx.fillStyle = `rgba(255,255,255,${rand(.3, .9)})`;
        ctx.beginPath(); ctx.arc(rand(0, w), rand(0, h), rand(.4, 1.4), 0, 7); ctx.fill();
      }
      ctx.fillStyle = "rgba(30,34,52,.62)";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `${Math.round(w * .13)}px "Lolo Mao", cursive`;
      ctx.fillText("raspa aqui", w / 2, h / 2);
      ctx.font = `800 ${Math.round(w * .035)}px "Archivo", sans-serif`;
      ctx.fillText(`LUCKY DRAW · ${A.catalogo}`, w / 2, h * .82);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    }
    function prepara() {
      const faltam = V.map((_, i) => i).filter(i => !ganhos.includes(i));
      revelado = false; riscou = false; mov = 0;
      outro.hidden = true;
      if (!faltam.length) {
        atual = -1;
        premio.innerHTML = `<small>acabou</small><b>você raspou todos os vales</b><span>agora é só cobrar. o murilo tá ciente.</span>`;
        cv.hidden = true;
        return;
      }
      atual = faltam[Math.floor(Math.random() * faltam.length)];
      premio.innerHTML = `<small>você ganhou</small><b>${esc(V[atual].t)}</b><span>${esc(V[atual].d)}</span>`;
      cv.hidden = false;
      gsap.set(cv, { autoAlpha: 1 });
      pinta();
    }
    const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    function risca(a, b) {
      riscou = true;
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = Math.max(34, cv.clientWidth * .13);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    }
    function confere() {
      if (revelado) return;
      const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
      let vazio = 0, total = 0;
      for (let k = 3; k < d.length; k += 4 * 29) { total++; if (d[k] < 128) vazio++; }
      if (vazio / total > .5) revela();
    }
    function revela() {
      if (revelado || atual < 0) return;
      revelado = true;
      gsap.to(cv, { autoAlpha: 0, duration: .5 });
      ganhos.push(atual);
      guarda.set("vales", ganhos);
      carteira();
      gsap.from($(".vale:last-child", cart), { y: 20, autoAlpha: 0, duration: .5, delay: .2 });
      gsap.fromTo(premio.children, { scale: .9 }, { scale: 1, duration: .6, stagger: .06, ease: "back.out(2)" });
      confete(...centro(box), 50);
      if (ganhos.length < V.length) { outro.hidden = false; gsap.from(outro, { y: 10, autoAlpha: 0, duration: .4, delay: .4 }); }
    }
    cv.tabIndex = 0;
    cv.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); revela(); } });
    cv.addEventListener("pointerdown", e => { if (revelado) return; raspando = true; cv.setPointerCapture(e.pointerId); ultimo = pos(e); risca(ultimo, ultimo); });
    cv.addEventListener("pointermove", e => { if (!raspando) return; const p = pos(e); risca(ultimo, p); ultimo = p; if (++mov % 10 === 0) confere(); });
    const para = () => { if (!raspando) return; raspando = false; confere(); };
    cv.addEventListener("pointerup", para);
    cv.addEventListener("pointercancel", para);
    outro.addEventListener("click", prepara);
    addEventListener("resize", () => { if (!revelado && !riscou && atual >= 0) pinta(); });
    carteira();
    document.fonts.ready.then(prepara);
  }

  /* 11 · globo de neve */
  let globoVisivel = null;
  function globo() {
    const bola = $("#globo-bola"), cv = $("#globo-neve"), ctx = cv.getContext("2d");
    let R = 0, ps = [], raf = 0, visivel = false, primeira = true;
    function tam() {
      const dpr = Math.min(devicePixelRatio || 1, 2), s = bola.clientWidth;
      if (!s) return;
      const antigo = R;
      R = s / 2;
      cv.width = s * dpr; cv.height = s * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!antigo) cria(); else ps.forEach(p => { p.x *= R / antigo; p.y *= R / antigo; });
      desenha();
    }
    function cria() {
      ps = Array.from({ length: 150 }, () => {
        const a = rand(.18 * Math.PI, .82 * Math.PI), d = rand(R * .62, R * .93);
        return { x: R + Math.cos(a) * d, y: R + Math.sin(a) * d, vx: 0, vy: 0, r: rand(1, 2.8), parado: true, f: rand(0, 6.28) };
      });
    }
    function desenha() {
      ctx.clearRect(0, 0, R * 2, R * 2);
      ctx.fillStyle = "#fff";
      ps.forEach(p => { ctx.globalAlpha = .92; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); });
    }
    function passo(t) {
      let mexendo = 0;
      for (const p of ps) {
        if (p.parado) continue;
        p.vy = p.vy * .94 + .045;
        p.vx = p.vx * .94 + Math.sin(t / 700 + p.f) * .02;
        p.x += p.vx; p.y += p.vy;
        const dx = p.x - R, dy = p.y - R, dist = Math.hypot(dx, dy), lim = R - p.r - 3;
        if (dist > lim) {
          const nx = dx / dist, ny = dy / dist;
          p.x = R + nx * lim; p.y = R + ny * lim;
          const vn = p.vx * nx + p.vy * ny;
          if (vn > 0) { p.vx -= vn * nx; p.vy -= vn * ny; }
          p.vx *= .5; p.vy *= .5;
          if (ny > .25 && Math.abs(p.vx) + Math.abs(p.vy) < .12) p.parado = true;
        }
        mexendo++;
      }
      desenha();
      raf = mexendo && visivel ? requestAnimationFrame(passo) : 0;
    }
    const acorda = () => { if (!raf && visivel) raf = requestAnimationFrame(passo); };
    function chacoalha(forca = 1) {
      ps.forEach(p => { p.parado = false; p.vx += rand(-3.2, 3.2) * forca; p.vy += rand(-9, -2.5) * forca; });
      bola.classList.remove("chacoalha");
      void bola.offsetWidth;
      bola.classList.add("chacoalha");
      acorda();
    }
    let pediu = false, ouvindo = false, ultimoShake = 0, ant = null;
    function ouvirMovimento() {
      if (ouvindo) return;
      ouvindo = true;
      addEventListener("devicemotion", e => {
        const a = e.accelerationIncludingGravity;
        if (!a || a.x == null) return;
        if (ant) {
          const d = Math.abs(a.x - ant.x) + Math.abs(a.y - ant.y) + Math.abs(a.z - ant.z);
          const t = performance.now();
          if (d > 16 && visivel && t - ultimoShake > 500) { ultimoShake = t; chacoalha(clamp(d / 30, .5, 1.3)); }
        }
        ant = { x: a.x, y: a.y, z: a.z };
      });
    }
    $("#chacoalhar").addEventListener("click", () => {
      chacoalha(1);
      if (!pediu && window.DeviceMotionEvent) {
        pediu = true;
        if (typeof DeviceMotionEvent.requestPermission === "function") DeviceMotionEvent.requestPermission().then(r => { if (r === "granted") ouvirMovimento(); }).catch(() => {});
        else ouvirMovimento();
      }
    });
    let px = null, ultimoArrasto = 0;
    bola.addEventListener("pointerdown", e => { px = [e.clientX, e.clientY]; });
    bola.addEventListener("pointermove", e => {
      if (!px) return;
      const d = Math.hypot(e.clientX - px[0], e.clientY - px[1]), t = performance.now();
      if (d > 40 && t - ultimoArrasto > 180) { ultimoArrasto = t; chacoalha(.55); px = [e.clientX, e.clientY]; }
    });
    ["pointerup", "pointercancel", "pointerleave"].forEach(ev => bola.addEventListener(ev, () => { px = null; }));
    addEventListener("resize", tam);
    tam();
    globoVisivel = v => {
      visivel = v;
      if (!R) tam();
      if (v && primeira) { primeira = false; setTimeout(() => chacoalha(1.1), 350); }
      else if (v) acorda();
    };
  }

  /* 12 · playlist */
  function playlist() {
    const L = A.playlist, el = $("#playlist");
    const meio = m => `<span><span class="playlist__nome">${esc(m.nome)}${m.nota ? `<span class="playlist__nota">${esc(m.nota)}</span>` : ""}</span><span class="playlist__artista">${esc(m.artista)}</span></span>`;
    const local = m => musica.tem ? musica.lista.findIndex(x => x.titulo && x.titulo.toLowerCase() === m.nome.toLowerCase()) : -1;
    el.innerHTML = L.map((m, i) => local(m) >= 0
      ? `<li><button type="button" class="playlist__linha playlist__linha--aqui" data-mp3="${local(m)}" aria-pressed="false">${meio(m)}<span class="playlist__icone"><span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>${SVG_PLAY}</span></button></li>`
      : m.spotify
      ? `<li><button type="button" class="playlist__linha" data-i="${i}" aria-expanded="false">${meio(m)}<span class="playlist__icone">${SVG_PLAY}</span></button><div class="playlist__embed" hidden></div></li>`
      : `<li><a class="playlist__linha" href="https://open.spotify.com/search/${encodeURIComponent(m.nome + " " + m.artista)}" target="_blank" rel="noopener">${meio(m)}<span class="playlist__icone">${SVG_SETA}</span></a></li>`
    ).join("");
    const giro = gsap.to("#cd-playlist", { rotation: "+=360", duration: 3, repeat: -1, ease: "none", paused: true });
    let abertos = 0;
    const aqui = $$(".playlist__linha--aqui", el);
    musica.ouvir((k, on) => aqui.forEach(b => {
      const esta = on && +b.dataset.mp3 === k;
      b.setAttribute("aria-pressed", String(esta));
      b.classList.toggle("tocando", esta);
    }));
    el.addEventListener("click", e => {
      const l = e.target.closest(".playlist__linha--aqui");
      if (l) {
        const n = +l.dataset.mp3;
        if (musica.atual() === n && musica.tocando()) $("#player-som").click();
        else if (musica.atual() === n) musica.tocar();
        else musica.ir(n);
        return;
      }
      const b = e.target.closest("button.playlist__linha");
      if (!b) return;
      const emb = b.nextElementSibling, m = L[+b.dataset.i], abrir = emb.hidden;
      emb.hidden = !abrir;
      b.setAttribute("aria-expanded", String(abrir));
      if (abrir) {
        emb.innerHTML = `<iframe title="${esc(m.nome)} no Spotify" src="https://open.spotify.com/embed/track/${encodeURIComponent(m.spotify)}?utm_source=generator&theme=0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
        gsap.from(emb, { height: 0, autoAlpha: 0, duration: .4, ease: "power2.out" });
        if (!abertos++) { musica.segurar(); giro.play(); }
      } else {
        emb.innerHTML = "";
        if (!--abertos) { musica.soltar(); giro.pause(); }
      }
    });
    const ar = A.artistas.map(a => a.toLowerCase());
    $("#artistas").textContent = `E o resto do seu fone: ${ar.slice(0, -1).join(", ")} e ${ar[ar.length - 1]}`;
  }

  /* 13 · carta */
  function carta() {
    const palavras = t => t.split(/\s+/).filter(Boolean).map(w => `<span class="w">${esc(w)}</span>`).join(" ");
    $("#carta").innerHTML =
      `<figure class="carta__foto"><img src="${IMG}bolinhas-4.webp" alt="Lolô com a blusinha de bolinha" loading="lazy"></figure>` +
      A.carta.map(p => `<p>${palavras(p)}</p>`).join("") +
      `<p class="assina">${A.assinatura.split("\n").map(palavras).join("<br>")}</p>`;
  }

  /* áudio do zap no fim da carta */
  function audioCarta() {
    const cfg = A.audioCarta;
    if (!cfg || !cfg.arquivo) return;
    const N = 42, r = semente(7);
    const barras = Array.from({ length: N }, (_, k) => 22 + Math.round(Math.abs(Math.sin(k * .7)) * 40 + r() * 38));
    const box = document.createElement("div");
    box.className = "audiozap";
    box.hidden = true;
    box.innerHTML =
      `<p class="audiozap__rotulo">${esc(cfg.rotulo || "")}</p>` +
      `<div class="audiozap__bolha"><span class="audiozap__foto"><img src="${IMG}stones-1.webp" alt=""></span>` +
      `<button type="button" class="audiozap__play" aria-label="Tocar áudio"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-play" d="M8 5v14l11-7z"/><path class="i-pausa" d="M7 5h3v14H7zM14 5h3v14h-3z"/></svg></button>` +
      `<div class="audiozap__meio"><div class="audiozap__onda" role="slider" tabindex="0" aria-label="Posição do áudio" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">${barras.map(h => `<i style="height:${h}%"></i>`).join("")}</div>` +
      `<div class="audiozap__info"><span class="audiozap__tempo">0:00</span><span class="audiozap__hora">22:11 ${SVG_CHECK}</span></div></div>` +
      `<button type="button" class="audiozap__vel" aria-label="Velocidade">1x</button></div>`;
    $("#t13").appendChild(box);
    const au = new Audio(), play = $(".audiozap__play", box), onda = $(".audiozap__onda", box), bs = $$("i", onda), tempo = $(".audiozap__tempo", box), vel = $(".audiozap__vel", box);
    au.preload = "metadata";
    const mmss = t => `${Math.floor(t / 60)}:${pad(Math.floor(t % 60))}`;
    au.addEventListener("loadedmetadata", () => { box.hidden = false; tempo.textContent = mmss(au.duration); ScrollTrigger.refresh(); });
    au.addEventListener("error", () => box.remove());
    au.src = cfg.arquivo;
    let segurando = false;
    const pinta = () => {
      const f = au.duration ? au.currentTime / au.duration : 0, ate = Math.round(f * N);
      bs.forEach((b, k) => b.classList.toggle("ouvida", k < ate));
      onda.setAttribute("aria-valuenow", String(Math.round(f * 100)));
      tempo.textContent = mmss(au.currentTime > 0 && !au.ended ? au.currentTime : au.duration || 0);
    };
    au.addEventListener("timeupdate", pinta);
    au.addEventListener("play", () => { box.classList.add("tocando"); if (!segurando) { musica.segurar(); segurando = true; } });
    au.addEventListener("pause", () => { box.classList.remove("tocando"); if (segurando) { musica.soltar(); segurando = false; } });
    au.addEventListener("ended", () => { $$(".checks", box).forEach(c => c.style.color = "#53bdeb"); pinta(); });
    play.addEventListener("click", () => { if (au.paused) au.play().catch(() => {}); else au.pause(); });
    const pular = x => { const rr = onda.getBoundingClientRect(); if (au.duration) { au.currentTime = clamp((x - rr.left) / rr.width, 0, 1) * au.duration; pinta(); } };
    onda.addEventListener("click", e => pular(e.clientX));
    onda.addEventListener("keydown", e => { if (!au.duration) return; if (e.key === "ArrowRight") au.currentTime = Math.min(au.duration, au.currentTime + 5); if (e.key === "ArrowLeft") au.currentTime = Math.max(0, au.currentTime - 5); pinta(); });
    const VELS = [1, 1.5, 2];
    vel.addEventListener("click", () => { const v = VELS[(VELS.indexOf(au.playbackRate) + 1) % VELS.length]; au.playbackRate = v; vel.textContent = v + "x"; });
  }

  /* contagem pros 2 anos */
  function contagem() {
    const c = A.contagem, el = $("#contagem");
    if (!c || !c.alvo) { el.hidden = true; return; }
    const alvo = new Date(c.alvo).getTime();
    const UN = [["dias", 86400], ["horas", 3600], ["min", 60], ["seg", 1]];
    el.innerHTML = `<p class="contagem__antes">${esc(c.antes)}</p><div class="contagem__nums">${UN.map(([u]) => `<div><b data-u="${u}">00</b><span>${u}</span></div>`).join("")}</div><p class="contagem__depois">${esc(c.depois)}</p>`;
    const bs = $$("b", el);
    let relogio = 0;
    const tick = () => {
      let falta = Math.max(0, Math.floor((alvo - Date.now()) / 1000));
      if (!falta) { el.innerHTML = `<p class="contagem__depois">${esc(c.chegou)}</p>`; clearInterval(relogio); capsula(); return false; }
      UN.forEach(([, seg], k) => {
        const v = Math.floor(falta / seg); falta -= v * seg;
        const txt = k ? pad(v) : String(v);
        if (bs[k].textContent !== txt) bs[k].textContent = txt;
      });
      return true;
    };
    if (tick()) relogio = setInterval(tick, 1000);
  }

  /* árvore de natal com as fotos (final) */
  const ARVORE = { n: [1, 2, 3, 4, 5], y: [17.5, 31.5, 46, 60.5, 75.5], luz: [[26, 15], [40, 25], [54.5, 34], [69, 43], [84.5, 49]] };
  function arvore() {
    const c = A.arvore, el = $("#arvore");
    if (!c || !c.fotos || c.fotos.length < 15) { el.hidden = true; return; }
    const F = c.fotos.slice(0, 15), r = semente(12);
    const legenda = f => (A.photocards.find(p => p.foto === f) || {}).verso || "";
    /* silhueta: cinco camadas de pinheiro */
    const L = ARVORE.luz, dir = L.map(([y, w], k) => `L${50 + w} ${y}Q${50 + w * .8} ${y + 3.5} ${50 + (k < 4 ? w * .62 : 0)} ${y + 1.5}`).join("");
    const esq = L.map(([y, w], k) => `${k < 4 ? `L${50 - w * .62} ${y + 1.5}` : ""}Q${50 - w * .8} ${y + 3.5} ${50 - w} ${y}`).reverse().join("L" + 0 + " 0").replace(/L0 0L/g, "L").replace(/L0 0/g, "");
    let k = 0, fotos = "", luzes = "";
    const CORES = ["#f0c75e", "#ff8fc8", "#ffffff", "#8ff0c8"];
    ARVORE.n.forEach((n, linha) => {
      for (let j = 0; j < n; j++, k++) {
        const x = 50 + (j - (n - 1) / 2) * 17.6 + (r() - .5) * 1.4, y = ARVORE.y[linha] + (r() - .5) * 1.6;
        fotos += `<button type="button" class="arvore__foto" data-k="${k}" data-linha="${linha}" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;--r:${((r() - .5) * 15).toFixed(1)}deg" aria-label="Ver foto${legenda(F[k]) ? ": " + esc(legenda(F[k])) : ""}"><img src="${IMG + F[k]}" alt="" loading="lazy"></button>`;
      }
      const [y, w] = L[linha], q = 3 + linha * 2;
      for (let j = 0; j < q; j++) {
        const t = (j + .5) / q;
        luzes += `<i style="left:${(50 - w * .94 + w * 1.88 * t).toFixed(1)}%;top:${(y - 1 + 4 * 4 * t * (1 - t) * .55).toFixed(1)}%;--c:${CORES[(j + linha) % 4]};--d:${(r() * 2.4).toFixed(2)}s"></i>`;
      }
    });
    const fios = L.map(([y, w]) => `<path d="M${50 - w * .97} ${y - 1.4}Q50 ${y + 3.4} ${50 + w * .97} ${y - 1.4}" vector-effect="non-scaling-stroke"/>`).join("");
    el.innerHTML =
      `<svg class="arvore__pinheiro" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="tronco" d="M43.5 84h13l1.5 14h-16z"/><path class="copa" d="M50 3${dir}${esq}Z"/></svg>` +
      `<div class="arvore__fotos">${fotos}</div>` +
      `<svg class="arvore__fios" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${fios}</svg><div class="arvore__luzes" aria-hidden="true">${luzes}</div>` +
      `<button type="button" class="arvore__estrela" aria-label="Estrela"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="m32 5 8 17.2 18.6 2.5-13.7 13 3.5 18.8L32 47.300l-16.400 9.200 3.500-18.800-13.700-13L24 22.200Z"/></svg></button><p class="arvore__fala" aria-live="polite"></p>`;
    el.addEventListener("click", e => {
      const f = e.target.closest(".arvore__foto");
      if (f) { visor.abrir(F.map(x => ({ foto: x, leg: legenda(x) })), +f.dataset.k, f); return; }
      const s = e.target.closest(".arvore__estrela");
      if (!s) return;
      const fala = $(".arvore__fala", el);
      fala.textContent = c.estrela || "";
      confete(...centro(s), 50);
      if (reduz) return;
      gsap.fromTo($("svg", s), { rotation: -72, scale: 1.35 }, { rotation: 0, scale: 1, duration: 1.1, ease: "elastic.out(1, .4)" });
      gsap.fromTo(fala, { scale: .4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: .5, ease: "back.out(2)" });
    });
  }
  /* a árvore se monta: pinheiro, fotos de baixo pra cima, fio, luzes e a estrela por último */
  function montaArvore() {
    const el = $("#arvore");
    if (el.hidden) { ScrollTrigger.create({ trigger: ".outro__fim", start: "top 60%", onEnter: () => fogos.comecar() }); return; }
    const linhas = [4, 3, 2, 1, 0].flatMap(l => $$(`.arvore__foto[data-linha="${l}"]`, el)), luzes = $$(".arvore__luzes i", el).reverse();
    if (reduz) { el.classList.add("acesa"); return; }
    gsap.timeline({ scrollTrigger: { trigger: el, start: "top 62%", once: true } })
      .from(".arvore__pinheiro", { scaleY: 0, scaleX: .5, transformOrigin: "50% 98%", duration: .9, ease: "back.out(1.3)" })
      .from(linhas, { y: () => -innerHeight * .7, rotation: () => rand(-70, 70), autoAlpha: 0, duration: .85, stagger: .11, ease: "bounce.out" }, .45)
      .fromTo(".arvore__fios", { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1, ease: "power1.inOut" }, "-=.35")
      .from(luzes, { scale: 0, duration: .3, stagger: .03, ease: "back.out(3)" }, "<")
      .from(".arvore__estrela", { y: () => -innerHeight * .5, rotation: -400, scale: 2.4, autoAlpha: 0, duration: 1.1, ease: "power3.in" }, "-=.45")
      .call(() => { el.classList.add("acesa"); const s = $(".arvore__estrela", el); confete(...centro(s), 60); fogos.comecar(); })
      .fromTo(".arvore__estrela svg", { scale: 1.6 }, { scale: 1, duration: .9, ease: "elastic.out(1, .4)" })
      .fromTo(el, { y: 7 }, { y: 0, duration: .7, ease: "elastic.out(1.2, .3)", clearProps: "transform" }, "<");
  }

  /* cápsula do tempo: fica lacrada até a contagem zerar */
  function capsula() {
    const c = A.capsula, el = $("#capsula"), txt = c ? [].concat(c.texto || []).filter(Boolean) : [];
    if (!txt.length) return;
    const alvo = new Date(A.contagem.alvo).getTime(), abre = Date.now() >= alvo;
    el.hidden = false;
    el.classList.toggle("capsula--aberta", abre);
    el.innerHTML = `<button type="button" class="envelope" aria-describedby="capsula-txt" aria-label="${abre ? "Abrir a cápsula do tempo" : "Cápsula do tempo, ainda lacrada"}"><span class="envelope__aba"></span><span class="envelope__selo">${abre ? SVG_CORACAO : "22.11"}</span></button><p id="capsula-txt" aria-live="polite">${esc(abre ? c.aberta : c.fechada)}</p>`;
    const env = $(".envelope", el), p = $("#capsula-txt");
    env.addEventListener("click", () => {
      if (Date.now() < alvo) {
        const d = Math.floor((alvo - Date.now()) / 864e5);
        p.textContent = d > 1 ? `Ainda n, faltam ${d} dias KKKK` : d === 1 ? "Ainda n, falta 1 dia" : "Ainda n, falta menos de 1 dia";
        if (!reduz) gsap.fromTo(env, { rotation: -5 }, { rotation: 0, duration: .8, ease: "elastic.out(1, .25)" });
        return;
      }
      confete(...centro(env), 70);
      folha.abrir(c.titulo || "", `<div class="capsula__carta">${txt.map(t => `<p>${esc(t)}</p>`).join("")}</div>`, env);
    });
  }

  /* lado B · planos de 2027 */
  function ladoB() {
    const L = A.ladoB, el = $("#ladob");
    if (!L || !L.faixas || !L.faixas.length) { el.hidden = true; return; }
    const n = L.faixas.length;
    let salvos = guarda.get("presave", []).filter(i => i < n);
    const SVG_CORACAO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.4C1.4 7.6 3.6 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4c3.6 0 5.8 3.6 4.5 7.1-1.8 4.8-9.3 9.4-9.3 9.4z"/></svg>';
    el.innerHTML =
      `<div class="ladob__capa" aria-hidden="true"><div class="cd ladob__cd" id="cd-ladob"><span class="cd__miolo"></span></div><span class="ladob__selo">coming<br>soon</span></div>` +
      `<p class="ladob__chamada">${esc(L.chamada)}</p>` +
      `<h2 class="ladob__titulo" id="ladob-h"><span>${esc(A.nome)}</span>${esc(L.titulo)}</h2>` +
      `<p class="ladob__lanca">${esc(L.lancamento)}</p>` +
      `<ol class="ladob__faixas">${L.faixas.map((f, i) =>
        `<li class="revela"><span class="ladob__n">${pad(i + 1)}</span>` +
        `<span class="ladob__nome">${esc(f.t)}${f.title ? '<span class="faixas__title">title</span>' : ""}</span>` +
        `<span class="ladob__dur">${esc(f.dur || "em breve")}</span>` +
        `<button type="button" class="ladob__save" data-i="${i}" aria-pressed="false" aria-label="Pre-save: ${esc(f.t)}">${SVG_CORACAO}</button></li>`).join("")}</ol>` +
      `<p class="ladob__conta" id="ladob-conta" aria-live="polite"></p>`;
    const conta = $("#ladob-conta");
    const pinta = () => {
      $$(".ladob__save", el).forEach(b => b.setAttribute("aria-pressed", String(salvos.includes(+b.dataset.i))));
      conta.textContent = salvos.length === n ? L.completo : `${L.dica} (${salvos.length}/${n})`;
    };
    pinta();
    el.addEventListener("click", e => {
      const b = e.target.closest(".ladob__save");
      if (!b) return;
      const i = +b.dataset.i, tinha = salvos.includes(i);
      salvos = tinha ? salvos.filter(x => x !== i) : [...salvos, i];
      guarda.set("presave", salvos);
      pinta();
      if (!tinha && !reduz) {
        gsap.fromTo($("svg", b), { scale: .4 }, { scale: 1, duration: .5, ease: "back.out(3)" });
        if (salvos.length === n) confete(...centro(conta), 80);
      }
    });
  }

  /* outro */
  function outro() {
    $("#creditos").innerHTML = A.creditos.map(([a, b]) => `<div class="revela"><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("");
    $("#copyright").textContent = A.copyright;
    $("#replay").addEventListener("click", () => rolarPara(0, () => girar()));
    $("#making-of").addEventListener("click", e => visor.abrir([{ video: "momentos" }], 0, e.currentTarget));
    $("#miope").addEventListener("click", () => {
      figPop("dedos-nos-olhos", "Revisão feita assim, sem óculos");
      if (!reduz) gsap.fromTo("#album", { filter: "blur(0px)" }, { filter: "blur(7px)", duration: .7, yoyo: true, repeat: 1, repeatDelay: 1.1, ease: "sine.inOut", onComplete: () => gsap.set("#album", { clearProps: "filter" }) });
    });
  }

  /* ---------------- neve da página ---------------- */
  function neve() {
    if (reduz) return;
    const cv = $("#neve"), ctx = cv.getContext("2d");
    let W = 0, H = 0, raf = 0;
    const tam = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    tam();
    addEventListener("resize", tam);
    const N = innerWidth < 700 ? 50 : 100;
    const fl = Array.from({ length: N }, () => ({ x: rand(0, W), y: rand(0, H), r: rand(.7, 2.4), v: rand(.25, .9), o: rand(.25, .75), f: rand(0, 6.28) }));
    const loop = t => {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#fff";
      for (const f of fl) {
        f.y += f.v;
        f.x += Math.sin(t / 1700 + f.f) * .3;
        if (f.y > H + 4) { f.y = -4; f.x = rand(0, W); }
        ctx.globalAlpha = f.o;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else if (!raf) raf = requestAnimationFrame(loop);
    });
  }

  /* ---------------- fogos ---------------- */
  const fogos = (() => {
    const cv = $("#fogos"), ctx = cv.getContext("2d");
    let W = 0, H = 0, ps = [], raf = 0, ate = 0, proxima = 0;
    const cores = ["#ffffff", "#f0c75e", "#ff8fc8", "#8ff0c8", "#b4dcff"];
    const tam = () => { const dpr = Math.min(devicePixelRatio || 1, 1.5); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    function estoura(x, y) {
      const c = cores[Math.floor(Math.random() * cores.length)], n = 70;
      for (let k = 0; k < n; k++) {
        const a = k / n * Math.PI * 2, s = rand(1.2, 4.2);
        ps.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, vida: 1, c, r: rand(1, 2.4) });
      }
    }
    function loop(t) {
      ctx.clearRect(0, 0, W, H);
      if (t < ate && t > proxima) { estoura(rand(W * .15, W * .85), rand(H * .04, Math.min(H, innerHeight) * .42)); proxima = t + rand(450, 1000); }
      ps = ps.filter(p => p.vida > 0);
      for (const p of ps) {
        p.vx *= .982; p.vy = p.vy * .982 + .035;
        p.x += p.vx; p.y += p.vy; p.vida -= .011;
        ctx.globalAlpha = Math.max(0, p.vida);
        ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
      }
      raf = (t < ate || ps.length) ? requestAnimationFrame(loop) : 0;
    }
    const roda = () => { if (!raf) raf = requestAnimationFrame(loop); };
    $(".outro__fim").addEventListener("click", e => {
      if (reduz || e.target.closest("button")) return;
      tam();
      const r = cv.getBoundingClientRect();
      estoura(e.clientX - r.left, e.clientY - r.top);
      roda();
    });
    return { comecar() { if (reduz) return; tam(); ate = performance.now() + 9000; proxima = 0; roda(); } };
  })();

  /* ==========================================================================
     ANIMAÇÕES DE SCROLL (depois de abrir o lacre)
     ========================================================================== */
  function animar() {
    /* capa sai com parallax */
    gsap.to("#palco", { yPercent: 28, scale: .82, autoAlpha: .2, ease: "none", scrollTrigger: { trigger: "#capa", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".capa__fundo", { yPercent: -18, ease: "none", scrollTrigger: { trigger: "#capa", start: "top top", end: "bottom top", scrub: true } });


    if (reduz) {
      $$(".carta .w").forEach(w => { w.style.opacity = 1; });
      player();
      return;
    }

    /* tracklist */
    SplitText.create(".tracklist__titulo", { type: "chars", autoSplit: true, onSplit: s => gsap.from(s.chars, { yPercent: 100, autoAlpha: 0, stagger: .04, duration: .8, ease: "expo.out", scrollTrigger: { trigger: "#tracklist", start: "top 75%", once: true } }) });
    gsap.from("#faixas li", { x: -30, autoAlpha: 0, stagger: .05, duration: .7, ease: "power3.out", scrollTrigger: { trigger: "#faixas", start: "top 85%", once: true } });
    gsap.to("#cd-tracklist", { rotation: 720, ease: "none", scrollTrigger: { trigger: "#tracklist", start: "top bottom", end: "bottom top", scrub: .5 } });
    gsap.from("#cd-tracklist", { xPercent: 40, autoAlpha: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: "#tracklist", start: "top 70%", once: true } });

    /* títulos das faixas */
    $$(".faixa__titulo").forEach(t => {
      const nome = $(".faixa__nome", t);
      SplitText.create(nome, {
        type: "lines,words,chars", mask: "lines", linesClass: "tl", autoSplit: true,
        onSplit: s => gsap.from(s.chars, { yPercent: 145, stagger: .016, duration: .9, ease: "expo.out", scrollTrigger: { trigger: t, start: "top 85%", once: true } })
      });
      gsap.from($(".faixa__n", t), { scale: 0, rotation: -120, duration: .8, ease: "back.out(2)", scrollTrigger: { trigger: t, start: "top 85%", once: true } });
      const extra = $$(".faixa__feat, .selo-title", t);
      if (extra.length) gsap.from(extra, { y: 16, autoAlpha: 0, duration: .6, delay: .35, scrollTrigger: { trigger: t, start: "top 85%", once: true } });
    });
    $$(".faixa__intro").forEach(p => gsap.from(p, { y: 24, autoAlpha: 0, duration: .8, ease: "power3.out", scrollTrigger: { trigger: p, start: "top 88%", once: true } }));

    /* texto que acende palavra por palavra */
    $$(".frase").forEach(p => {
      const s = SplitText.create(p, { type: "words" });
      gsap.fromTo(s.words, { opacity: .14 }, { opacity: 1, stagger: .1, ease: "none", scrollTrigger: { trigger: p, start: "top 85%", end: "bottom 55%", scrub: true } });
    });

    /* blocos que sobem */
    gsap.set(".revela", { autoAlpha: 0, y: 40 });
    ScrollTrigger.batch(".revela", { start: "top 90%", once: true, onEnter: els => gsap.to(els, { autoAlpha: 1, y: 0, stagger: .1, duration: .9, ease: "power3.out" }) });

    /* 01 · chats fixados no scroll */
    $$(".chat-palco").forEach(palco => {
      const bolhas = $$(".bolha", palco), lista = $(".tel__lista", palco), caixaMsgs = $(".tel__msgs", palco);
      bolhas.forEach(b => gsap.set(b, { transformOrigin: b.classList.contains("bolha--eu") ? "100% 100%" : "0% 100%" }));
      gsap.set(bolhas, { autoAlpha: 0, y: 18, scale: .85 });
      const tl = gsap.timeline({ scrollTrigger: { trigger: palco, start: "center center", end: () => "+=" + bolhas.length * innerHeight * .14, pin: true, refreshPriority: 1, scrub: .6, anticipatePin: 1, invalidateOnRefresh: true } });
      bolhas.forEach((b, i) => {
        tl.to(lista, { y: () => -Math.max(0, b.offsetTop + b.offsetHeight - caixaMsgs.clientHeight + 10), duration: .5, ease: "power2.out" }, i)
          .to(b, { autoAlpha: 1, y: 0, scale: 1, duration: .5, ease: "back.out(2)" }, i);
      });
      tl.to({}, { duration: .8 });
      gsap.from($(".tel", palco), { y: 80, rotation: -4, autoAlpha: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: palco, start: "top 90%", once: true } });
    });
    const call = $("#call-tempo");
    if (call) {
      const o = { s: 0 };
      gsap.to(o, { s: 11262, duration: 2.6, ease: "power2.out", scrollTrigger: { trigger: call, start: "top 85%", once: true },
        onUpdate: () => { const s = Math.round(o.s); call.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s % 3600 / 60))}:${pad(s % 60)}`; } });
      gsap.from(".call", { scale: .8, autoAlpha: 0, duration: .8, ease: "back.out(1.7)", scrollTrigger: { trigger: call, start: "top 90%", once: true } });
    }

    /* 02 */
    SplitText.create(".grito", {
      type: "words,chars", autoSplit: true,
      onSplit: s => gsap.from(s.chars, { yPercent: 120, rotation: 12, autoAlpha: 0, stagger: .05, ease: "back.out(1.8)", scrollTrigger: { trigger: ".grito", start: "top 88%", end: "top 45%", scrub: .5 } })
    });
    gsap.from(".gesto", { scale: 0, rotation: -25, duration: .8, ease: "back.out(2.2)", scrollTrigger: { trigger: ".gesto", start: "top 85%", once: true } });
    gsap.fromTo(".miope__foco", { filter: "blur(14px)", opacity: .35 }, { filter: "blur(0px)", opacity: 1, ease: "none", scrollTrigger: { trigger: ".miope__foco", start: "top 88%", end: "top 40%", scrub: true } });
    gsap.from(".oculos", { y: -50, rotation: -25, autoAlpha: 0, duration: .9, ease: "back.out(2)", scrollTrigger: { trigger: ".oculos", start: "top 92%", once: true } });
    gsap.fromTo(".citacao", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", ease: "none", scrollTrigger: { trigger: ".citacao", start: "top 85%", end: "bottom 50%", scrub: true } });
    SplitText.create(".data-grande", { type: "words,chars", onSplit: s => gsap.from(s.chars, { yPercent: 100, autoAlpha: 0, rotationX: -90, stagger: .06, duration: .8, ease: "back.out(2)", scrollTrigger: { trigger: ".data-grande", start: "top 85%", once: true } }) });

    /* 03 · photobook horizontal */
    const trilho = $("#photobook-trilho");
    const dist = () => Math.max(0, trilho.scrollWidth - innerWidth);
    const mover = gsap.to(trilho, {
      x: () => -dist(), ease: "none",
      scrollTrigger: { trigger: "#photobook", start: "top top", end: () => "+=" + dist(), pin: true, refreshPriority: 1, scrub: .8, anticipatePin: 1, invalidateOnRefresh: true }
    });
    $$(".pagina", trilho).forEach(pg => {
      const fotos = $$(".pagina__foto", pg);
      if (fotos.length) gsap.from(fotos, { y: -50, autoAlpha: 0, rotation: () => rand(-14, 14), stagger: .08, duration: .8, ease: "back.out(1.5)", scrollTrigger: { trigger: pg, containerAnimation: mover, start: "left 82%", toggleActions: "play none none reverse" } });
      $$(".pagina__icone", pg).forEach(ic => {
        const tracos = $$("path, circle, rect", ic);
        tracos.forEach(el => { const L = el.getTotalLength ? el.getTotalLength() : 200; gsap.set(el, { strokeDasharray: L, strokeDashoffset: L }); });
        gsap.to(tracos, { strokeDashoffset: 0, duration: 1, stagger: .1, ease: "power2.inOut", scrollTrigger: { trigger: pg, containerAnimation: mover, start: "left 80%", toggleActions: "play none none reverse" } });
      });
      gsap.from($(".pagina__mes b", pg), { yPercent: 60, autoAlpha: 0, duration: .7, ease: "expo.out", scrollTrigger: { trigger: pg, containerAnimation: mover, start: "left 85%", toggleActions: "play none none reverse" } });
    });

    /* 04 · monte e binder */
    gsap.from("#baralho", { y: 60, rotation: 10, autoAlpha: 0, duration: 1, ease: "back.out(1.6)", scrollTrigger: { trigger: "#gacha-mesa", start: "top 80%", once: true } });
    gsap.from(".slot", { scale: .6, autoAlpha: 0, stagger: .03, duration: .5, ease: "back.out(2)", scrollTrigger: { trigger: "#binder", start: "top 88%", once: true } });

    /* 05 */
    gsap.from("#stories", { y: 80, rotation: 3, autoAlpha: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: "#stories", start: "top 90%", once: true } });

    /* 06 · karaokê */
    $$(".linha").forEach(p => {
      SplitText.create(p, {
        type: "lines", linesClass: "linha__l", autoSplit: true,
        onSplit(s) {
          s.lines.forEach(l => { const c = document.createElement("span"); c.className = "linha__cheia"; c.setAttribute("aria-hidden", "true"); c.textContent = l.textContent; l.appendChild(c); });
          const tl = gsap.timeline({ scrollTrigger: { trigger: p, start: "top 78%", end: "bottom 50%", scrub: .4 } });
          s.lines.forEach(l => tl.fromTo($(".linha__cheia", l), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", ease: "none" }));
          return tl;
        }
      });
      const fig = p.nextElementSibling;
      if (fig && fig.classList.contains("letra__fig")) {
        const esq = fig.classList.contains("letra__fig--esq");
        gsap.from(fig, { scale: .3, rotation: esq ? -30 : 30, y: 30, autoAlpha: 0, duration: .8, ease: "back.out(2)", scrollTrigger: { trigger: p, start: "top 70%", once: true } });
      }
    });

    /* 07 · cartela */
    gsap.from(".adesivo", { scale: 0, rotation: () => rand(-40, 40), stagger: { each: .025, from: "random" }, duration: .6, ease: "back.out(2.2)", scrollTrigger: { trigger: "#cartela", start: "top 82%", once: true } });

    /* 08, 10, 11 */
    gsap.from("#quiz", { y: 60, rotation: -2, autoAlpha: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: "#quiz", start: "top 88%", once: true } });
    gsap.from("#cabine-maquina", { y: 70, rotation: -2, autoAlpha: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: "#cabine", start: "top 82%", once: true } });
    gsap.from(".cabine__cortina", { scaleX: 1, duration: 1.2, delay: .5, ease: "power3.inOut", scrollTrigger: { trigger: "#cabine", start: "top 70%", once: true } });
    gsap.from("#raspadinha", { rotation: -6, y: 50, autoAlpha: 0, duration: 1, ease: "back.out(1.5)", scrollTrigger: { trigger: "#raspadinha", start: "top 88%", once: true } });
    gsap.from("#globo-bola, .globo__base", { y: 60, autoAlpha: 0, stagger: .12, duration: 1, ease: "expo.out", scrollTrigger: { trigger: "#globo-bola", start: "top 90%", once: true } });

    /* 12 */
    gsap.to(".vitrola__cd", { rotation: 540, ease: "none", scrollTrigger: { trigger: "#t12", start: "top bottom", end: "bottom top", scrub: .5 } });
    gsap.from("#playlist li", { y: 24, autoAlpha: 0, stagger: .06, duration: .6, ease: "power3.out", scrollTrigger: { trigger: "#playlist", start: "top 85%", once: true } });

    /* 13 · carta acende palavra por palavra */
    gsap.from(".carta", { y: 80, rotation: -2, autoAlpha: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".carta", start: "top 90%", once: true } });
    gsap.from(".carta__foto", { y: -60, rotation: 30, autoAlpha: 0, duration: 1, ease: "back.out(1.6)", scrollTrigger: { trigger: ".carta", start: "top 70%", once: true } });
    gsap.to(".carta .w", { opacity: 1, stagger: .02, ease: "none", scrollTrigger: { trigger: ".carta", start: "top 65%", end: "bottom 70%", scrub: .5 } });

    /* outro */
    SplitText.create(".outro__titulo", { type: "words,chars", autoSplit: true, onSplit: s => gsap.from(s.chars, { yPercent: 110, rotation: () => rand(-20, 20), autoAlpha: 0, stagger: .035, duration: .9, ease: "back.out(2)", scrollTrigger: { trigger: ".outro__titulo", start: "top 88%", once: true } }) });
    gsap.from(".outro__sub", { y: 20, autoAlpha: 0, duration: .8, delay: .7, scrollTrigger: { trigger: ".outro__titulo", start: "top 88%", once: true } });

    player();
  }

  /* criado por último: os pins acima mudam a posição de tudo */
  function player() {
    /* 03 · mapa: a linha desenha e o trem anda com a rolagem */
    if ($("#mapa-linha .estacao") && !reduz) {
      const linha = $("#mapa-linha"), trem = $(".mapa__trem", linha);
      gsap.fromTo(".mapa__trilho i", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: linha, start: "top 70%", end: "bottom 70%", scrub: .4 } });
      gsap.fromTo(trem, { y: 0 }, { y: () => linha.offsetHeight - trem.offsetHeight, ease: "none", scrollTrigger: { trigger: linha, start: "top 70%", end: "bottom 70%", scrub: .4, invalidateOnRefresh: true } });
      $$(".estacao", linha).forEach(e => ScrollTrigger.create({ trigger: e, start: "top 72%", onEnter: () => e.classList.add("passou"), onLeaveBack: () => e.classList.remove("passou") }));
      gsap.from(".mapa__placa", { y: 30, autoAlpha: 0, duration: .8, ease: "power3.out", scrollTrigger: { trigger: "#mapa", start: "top 85%", once: true } });
    }

    /* stories, globo: só rodam visíveis */
    ScrollTrigger.create({ trigger: "#stories", start: "top 75%", end: "bottom 25%", onToggle: s => storiesVisivel && storiesVisivel(s.isActive) });
    ScrollTrigger.create({ trigger: "#globo-bola", start: "top 90%", end: "bottom 10%", onToggle: s => globoVisivel && globoVisivel(s.isActive) });
    montaArvore();
    if (!reduz && $("#cd-ladob")) {
      const giroB = gsap.to("#cd-ladob", { rotation: "+=360", duration: 7, repeat: -1, ease: "none", paused: true });
      ScrollTrigger.create({ trigger: "#ladob", start: "top bottom", end: "bottom top", onToggle: s => s.isActive ? giroB.play() : giroB.pause() });
    }

    /* player: faixa atual + progresso */
    const faixaEl = $("#player-faixa"), barra = $("#player-barra");
    let rotuloAtual = "";
    const setFaixa = txt => {
      if (txt === rotuloAtual) return;
      rotuloAtual = txt;
      faixaEl.textContent = txt;
      gsap.fromTo(faixaEl, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: .45, ease: "power3.out" });
    };
    const padrao = `${A.nome} · ${A.titulo}`;
    setFaixa(padrao);
    A.faixas.forEach((f, i) => ScrollTrigger.create({
      trigger: "#" + f.id, start: "top 55%", end: "bottom 55%",
      onToggle: s => { if (s.isActive) setFaixa(`${pad(i + 1)} · ${f.titulo}`); }
    }));
    ScrollTrigger.create({ trigger: "#tracklist", start: "top bottom", end: "bottom 55%", onToggle: s => { if (s.isActive) setFaixa(padrao); } });
    ScrollTrigger.create({ trigger: "#outro", start: "top 55%", end: "max", onEnter: () => setFaixa("fim do lado A"), onLeaveBack: () => setFaixa(`${pad(A.faixas.length)} · ${A.faixas[A.faixas.length - 1].titulo}`) });
    ScrollTrigger.create({ start: 0, end: "max", onUpdate: s => { barra.style.width = s.progress * 100 + "%"; } });
    gsap.to("#player-disco", { rotation: 1800, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: .6 } });
    /* chegou na carta com o som ligado: entra a música da carta */
    const daCarta = musica.lista.findIndex(m => C.musicaDaCarta && m.titulo && m.titulo.toLowerCase() === C.musicaDaCarta.toLowerCase());
    if (daCarta >= 0) ScrollTrigger.create({
      trigger: "#t13", start: "top 60%", once: false,
      onEnter: () => { if (musica.quer() && musica.atual() !== daCarta) musica.ir(daCarta); }
    });
    $("#player-faixas").addEventListener("click", e => {
      const g = $("#gaveta");
      e.currentTarget.setAttribute("aria-expanded", "true");
      abrirDlg(g, e.currentTarget);
      g.addEventListener("fechou", () => $("#player-faixas").setAttribute("aria-expanded", "false"), { once: true });
    });

  }

  /* ==========================================================================
     START
     ========================================================================== */
  montarCaixa();
  tempo();
  tracklist();
  t01();
  t02();
  photobook();
  mapa();
  photocards();
  stories();
  letra();
  cartela();
  quiz();
  cabine();
  sorteio();
  globo();
  playlist();
  carta();
  audioCarta();
  contagem();
  capsula();
  arvore();
  ladoB();
  outro();
  neve();
  lacre();

  if (reduz) iniciarTilt();
  else {
    gsap.timeline({ delay: .1, onComplete: iniciarTilt })
      .from(".capa__fundo span", { yPercent: 40, autoAlpha: 0, stagger: .12, duration: 1.3, ease: "expo.out" })
      .from("#palco", { y: 90, autoAlpha: 0, duration: 1.3, ease: "expo.out" }, .15)
      .from(caixa, { rotationY: -120, duration: 1.8, ease: "expo.out" }, .15)
      .from("#lacre", { y: 24, autoAlpha: 0, duration: .8, ease: "power3.out" }, .7);
  }
})();
