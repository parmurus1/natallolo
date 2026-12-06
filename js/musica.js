/* Música de fundo.
   - Se CONFIG.musica.arquivo tiver um caminho (ex.: assets/audio/musica.mp3), toca esse arquivo em loop.
   - Se não, toca "Noite Feliz" (Franz Gruber, 1818, domínio público) numa caixinha de música sintetizada. */
(function () {
  const cfg = (window.CONFIG && window.CONFIG.musica) || {};
  let tocando = false;

  /* ---------- arquivo de áudio ---------- */
  let audio = null;
  if (cfg.arquivo) {
    audio = new Audio(cfg.arquivo);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.6;
  }

  /* ---------- caixinha de música ---------- */
  // [nota MIDI, duração em colcheias]. Um compasso de 6/8 = 6 colcheias.
  const G4 = 67, A4 = 69, B4 = 71, C5 = 72, D5 = 74, E5 = 76, F5 = 77, D4 = 62, E4 = 64, F4 = 65, C4 = 60, G5 = 79;
  const T = 12; // transposição: uma oitava acima, som de caixinha
  const melodia = [
    [G4,3],[A4,1],[G4,2],[E4,6],
    [G4,3],[A4,1],[G4,2],[E4,6],
    [D5,4],[D5,2],[B4,6],
    [C5,4],[C5,2],[G4,6],
    [A4,4],[A4,2],[C5,3],[B4,1],[A4,2],
    [G4,3],[A4,1],[G4,2],[E4,6],
    [A4,4],[A4,2],[C5,3],[B4,1],[A4,2],
    [G4,3],[A4,1],[G4,2],[E4,6],
    [D5,4],[D5,2],[F5,3],[D5,1],[B4,2],
    [C5,6],[E5,6],
    [C5,3],[G4,1],[E4,2],[G4,3],[F4,1],[D4,2],
    [C4,12],
    [null,6]
  ];
  // baixo: uma nota por compasso (6 colcheias)
  const baixo = [48,48, 48,48, 43,43, 48,48, 41,41, 48,48, 41,41, 48,48, 43,43, 48,48, 48,43, 48,48, null];

  const COLCHEIA = 0.3; // segundos
  let ctx = null, saida = null, timer = null;
  let proxTempo = 0, idx = 0, colcheiaAtual = 0;

  function freq(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  function criarContexto() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    saida = ctx.createGain();
    saida.gain.value = 0.0;
    // eco leve, pra parecer que a caixinha está numa sala
    const eco = ctx.createDelay();
    eco.delayTime.value = 0.23;
    const realim = ctx.createGain();
    realim.gain.value = 0.28;
    const filtro = ctx.createBiquadFilter();
    filtro.type = "lowpass";
    filtro.frequency.value = 2600;
    saida.connect(ctx.destination);
    saida.connect(eco);
    eco.connect(filtro);
    filtro.connect(realim);
    realim.connect(eco);
    filtro.connect(ctx.destination);
    return true;
  }

  function sino(m, t, vol, dur) {
    const f = freq(m);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g.connect(saida);
    // fundamental + parciais metálicos de caixinha de música
    [[1, 1], [2.0, 0.35], [3.01, 0.12], [5.4, 0.05]].forEach(([mult, amp]) => {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = f * mult;
      const ga = ctx.createGain();
      ga.gain.value = amp;
      o.connect(ga); ga.connect(g);
      o.start(t); o.stop(t + dur + 0.05);
    });
  }

  function agendar() {
    while (proxTempo < ctx.currentTime + 0.4) {
      const [nota, dur] = melodia[idx];
      if (colcheiaAtual % 6 === 0) {
        const b = baixo[(colcheiaAtual / 6) % baixo.length];
        if (b) sino(b + T, proxTempo, 0.08, 2.2);
      }
      if (nota) sino(nota + T, proxTempo, 0.18, Math.min(2.6, 0.9 + dur * 0.35));
      proxTempo += dur * COLCHEIA;
      colcheiaAtual += dur;
      idx++;
      if (idx >= melodia.length) { idx = 0; colcheiaAtual = 0; }
    }
  }

  function tocarCaixinha() {
    if (!ctx && !criarContexto()) return false;
    if (ctx.state === "suspended") ctx.resume();
    proxTempo = ctx.currentTime + 0.1;
    saida.gain.cancelScheduledValues(ctx.currentTime);
    saida.gain.setValueAtTime(saida.gain.value, ctx.currentTime);
    saida.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 1.5);
    clearInterval(timer);
    timer = setInterval(agendar, 100);
    agendar();
    return true;
  }

  function pararCaixinha() {
    if (!ctx) return;
    saida.gain.cancelScheduledValues(ctx.currentTime);
    saida.gain.setValueAtTime(saida.gain.value, ctx.currentTime);
    saida.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
    setTimeout(() => { if (!tocando) clearInterval(timer); }, 650);
  }

  window.Musica = {
    get tocando() { return tocando; },
    tocar() {
      if (audio) {
        const p = audio.play();
        if (p && p.catch) p.catch(() => { audio = null; tocarCaixinha(); });
      } else {
        tocarCaixinha();
      }
      tocando = true;
    },
    parar() {
      if (audio) audio.pause(); else pararCaixinha();
      tocando = false;
    },
    alternar() { tocando ? this.parar() : this.tocar(); return tocando; }
  };

  // pausa quando o celular troca de aba / bloqueia a tela
  document.addEventListener("visibilitychange", () => {
    if (!tocando) return;
    if (document.hidden) { if (audio) audio.pause(); else if (ctx) ctx.suspend(); }
    else { if (audio) audio.play().catch(() => {}); else if (ctx) ctx.resume(); }
  });
})();
