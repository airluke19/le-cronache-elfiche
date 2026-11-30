const SILENZIO = "Di questo le antiche cronache tacciono.";

const TEMI = {
  eta: /\b(eta|anni|anziano|vecchio|nato|nacque|nascita)\b/,
  armi: /\b(arma|armi|spada|arco|ascia|combatte)\b/,
  famiglia: /\b(famiglia|padre|madre|genitori|figli|figlio|figlia|moglie|sposa|sposo|sposato|marito)\b/,
  destino: /\b(fine|destino|muore|mori|morto|morte|dopo la guerra|accade|successo)\b/,
};

const normalizza = s => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
  .replace(/[^a-z0-9]+/g, " ").trim();

function rispondi(domanda) {
  const q = ` ${normalizza(domanda)} `;
  // il personaggio nominato per primo nella domanda
  let scelto, nome, posizione = Infinity;
  for (const p of PERSONAGGI) for (const n of p.nomi) {
    const i = q.indexOf(` ${n} `);
    if (i >= 0 && i < posizione) [scelto, nome, posizione] = [p, n, i];
  }
  if (!scelto) return SILENZIO + " Chiedimi di Frodo, Sam, Aragorn, Legolas, Gimli, Gandalf o Tom Bombadil.";
  const tema = Object.keys(TEMI).find(t => TEMI[t].test(q));
  if (tema) return scelto[tema] || SILENZIO;
  // senza un tema noto, la presentazione solo se è davvero ciò che viene chiesto
  const resto = q.replace(` ${nome} `, " ").replace(/\b(baggins|gamgee|chi|e|era|parlami|raccontami|dimmi|di|del|su|sul|il|la)\b/g, "").trim();
  return resto ? SILENZIO : scelto.chi;
}

if (typeof document !== "undefined") {
  const $ = id => document.getElementById(id);
  const foglio = $("foglio"), penna = $("penna"), input = $("q");
  const [asciutto, bagnato] = [$("inchiostro"), $("bagnato")].map(c => c.getContext("2d"));
  const calmo = matchMedia("(prefers-reduced-motion: reduce)");

  // Tracciato del font -> polilinee morbide (Catmull-Rom, gli spigoli veri restano spigoli)
  function tratti(d) {
    const grezzi = [];
    for (const [, cmd, args] of d.matchAll(/([MLC])([^MLC]*)/g)) {
      const n = args.trim().split(/[\s,]+/).map(Number);
      if (cmd === "M") grezzi.push([[n[0], n[1]]]);
      const t = grezzi.at(-1);
      if (cmd === "L" || cmd === "M") for (let i = cmd === "M" ? 2 : 0; i < n.length; i += 2) t.push([n[i], n[i + 1]]);
      if (cmd === "C") for (let i = 0; i < n.length; i += 6) {
        const a = t.at(-1);
        for (let k = 1; k <= 8; k++) {
          const u = k / 8, v = 1 - u;
          t.push([0, 1].map(j => v*v*v*a[j] + 3*v*v*u*n[i+j] + 3*v*u*u*n[i+2+j] + u*u*u*n[i+4+j]));
        }
      }
    }
    return grezzi;
  }

  function liscia(p, passo) {
    const fuori = [p[0]];
    // oltre ~65 gradi il punto è una cuspide: niente curva attraverso
    const spigolo = i => {
      const [a, b, c] = [p[i - 1], p[i], p[i + 1]];
      if (!a || !c) return true;
      const x = [b[0]-a[0], b[1]-a[1]], y = [c[0]-b[0], c[1]-b[1]];
      return (x[0]*y[0] + x[1]*y[1]) / (Math.hypot(...x) * Math.hypot(...y) || 1) < .42;
    };
    for (let i = 0; i < p.length - 1; i++) {
      const b = p[i], c = p[i + 1];
      const a = spigolo(i) ? b : p[i - 1], d = spigolo(i + 1) ? c : p[i + 2];
      const n = Math.max(1, Math.ceil(Math.hypot(c[0]-b[0], c[1]-b[1]) / passo));
      for (let k = 1; k <= n; k++) {
        const u = k / n;
        fuori.push([0, 1].map(j => .5 * (2*b[j] + (c[j]-a[j])*u + (2*a[j]-5*b[j]+4*c[j]-d[j])*u*u + (3*b[j]-a[j]-3*c[j]+d[j])*u*u*u)));
      }
    }
    return fuori;
  }

  // Impagina il testo e calcola, per ogni segmento d'inchiostro, spessore e istante in cui nasce
  function componi(testo, larga, corpo) {
    const k = corpo / 1000, riga = corpo * 1.2, velocita = corpo * 22; // px al secondo
    const glifo = c => FONT[c] || FONT["?"];
    const misura = w => [...w].reduce((s, c) => s + glifo(c)[0] * k, 0);
    const segmenti = [], salti = [];
    let x = 0, y = corpo * .8, t = 0, ultimo;
    for (const parola of testo.split(" ")) {
      if (x && x + misura(parola) > larga - corpo * .15) { x = 0; y += riga; }
      for (const c of parola) {
        const [avanza, d] = glifo(c);
        for (const grezzo of tratti(d)) {
          const punti = liscia(grezzo.map(([px, py]) => [corpo * .08 + x + px * k, y - py * k]), 1.6);
          if (ultimo) {
            const salto = Math.hypot(punti[0][0] - ultimo[0], punti[0][1] - ultimo[1]);
            if (salto > corpo * .07) { // penna sollevata
              const dura = .05 + salto / (velocita * 3.5);
              salti.push({ da: ultimo, a: punti[0], t0: t, t1: t + dura });
              t += dura;
            }
          }
          let spessore = corpo * .018, fatto = 0;
          const lungo = punti.slice(1).reduce((s, p, i) => s + Math.hypot(p[0]-punti[i][0], p[1]-punti[i][1]), 0);
          for (let i = 1; i < punti.length; i++) {
            const a = punti[i - 1], b = punti[i], l = Math.hypot(b[0]-a[0], b[1]-a[1]);
            if (!l) continue;
            // pennino flessibile: pieni in discesa, filetti in salita
            const giu = Math.max(0, ((b[1]-a[1]) * .94 - (b[0]-a[0]) * .34) / l);
            spessore += (corpo * (.017 + .05 * giu ** 2) - spessore) * Math.min(1, l / (corpo * .07));
            // la mano parte piano, accelera nel tratto e rallenta in fondo
            const passo = .45 + .55 * Math.min(1, Math.sin(Math.PI * (fatto + l / 2) / lungo) * 1.8);
            const dt = l / (velocita * passo * (1.15 - .35 * giu));
            segmenti.push({ a, b, w: spessore, t0: t, t1: t += dt });
            fatto += l;
          }
          ultimo = punti.at(-1);
        }
        x += avanza * k;
      }
      x += glifo(" ")[0] * k;
      if (/[.!?:]$/.test(parola)) t += .4; else if (/[,;]$/.test(parola)) t += .2; else t += .04;
    }
    return { segmenti, salti, durata: t, alta: y + corpo * .45 };
  }

  function tratto(ctx, a, b, w) {
    ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke();
  }

  let pagina, testo, frame, completa = () => {};

  function posa(punto, alzata) {
    const r = foglio.getBoundingClientRect(), scala = penna.clientWidth / 320;
    penna.style.setProperty("--ombra", `${4 + alzata * 16}px`);
    penna.style.transform = `translate(${r.left + punto[0] - 10 * scala + alzata * 3}px, ${r.top + punto[1] - 300 * scala - alzata * 9}px)`;
  }

  function scrivi(nuovo, subito) {
    cancelAnimationFrame(frame);
    testo = nuovo;
    foglio.style.minHeight = "";
    const larga = foglio.clientWidth;
    const corpo = Math.max(36, Math.min(58, larga / 10.5));
    pagina = componi(testo, larga, corpo);
    foglio.style.minHeight = `${Math.max(240, pagina.alta)}px`;
    const alta = foglio.clientHeight, dpr = devicePixelRatio || 1;
    for (const ctx of [asciutto, bagnato]) {
      Object.assign(ctx.canvas, { width: larga * dpr, height: alta * dpr });
      Object.assign(ctx.canvas.style, { width: `${larga}px`, height: `${alta}px` });
      ctx.scale(dpr, dpr);
      ctx.lineCap = ctx.lineJoin = "round";
    }
    asciutto.strokeStyle = "#fbf4e6";
    const { segmenti, salti, durata } = pagina;
    let i = 0, j = 0, coda = 0, inizio;

    completa = () => {
      cancelAnimationFrame(frame);
      for (; i < segmenti.length; i++) tratto(asciutto, segmenti[i].a, segmenti[i].b, segmenti[i].w);
      bagnato.clearRect(0, 0, larga, alta);
      penna.classList.remove("visibile");
    };
    if (subito || calmo.matches) return completa();

    frame = requestAnimationFrame(function passo(ora) {
      inizio ??= ora;
      const t = (ora - inizio) / 1000 - .35; // il tempo di intingere e appoggiare la punta
      let punta = segmenti[0]?.a, alzata = t < 0 ? -t / .35 : 0;
      for (; i < segmenti.length && segmenti[i].t0 <= t; i++) {
        const s = segmenti[i], u = Math.min(1, (t - s.t0) / (s.t1 - s.t0));
        punta = [s.a[0] + (s.b[0] - s.a[0]) * u, s.a[1] + (s.b[1] - s.a[1]) * u];
        tratto(asciutto, s.a, punta, s.w);
        if (u < 1) break; // segmento a metà: si finisce al prossimo fotogramma
      }
      if (i && i === segmenti.length) punta = segmenti[i - 1].b;
      else if (i && segmenti[i]?.t0 > t) punta = segmenti[i - 1].b;
      while (j < salti.length && salti[j].t1 < t) j++;
      const salto = salti[j];
      if (salto && t >= salto.t0) {
        const u = (t - salto.t0) / (salto.t1 - salto.t0), m = u * u * (3 - 2 * u);
        punta = [0, 1].map(n => salto.da[n] + (salto.a[n] - salto.da[n]) * m);
        alzata = Math.sin(Math.PI * u) * .6;
      }
      // inchiostro ancora fresco: dorato, poi si posa in avorio
      bagnato.clearRect(0, 0, larga, alta);
      while (coda < i && t - segmenti[coda].t1 > .9) coda++;
      for (let n = coda; n <= i && n < segmenti.length; n++) {
        const s = segmenti[n];
        if (s.t0 > t) break;
        const fresco = Math.max(0, Math.min(1, 1 - (t - s.t1) / .9));
        bagnato.strokeStyle = `rgba(255, 196, 110, ${fresco})`;
        tratto(bagnato, s.a, t < s.t1 ? punta : s.b, s.w * (1 + .25 * fresco));
      }
      if (punta) {
        posa(punta, alzata); penna.classList.add("visibile");
        if (!alzata && t < durata) { const r = foglio.getBoundingClientRect(); scintille(r.left + punta[0], r.top + punta[1]); }
      }
      if (t < durata + .9) {
        if (t > durata) penna.classList.remove("visibile");
        frame = requestAnimationFrame(passo);
      } else completa();
    });
  }

  // personaggi e temi: ogni tocco compone la domanda
  const TEMI_UI = { "Chi è": n => `Chi è ${n}?`, "Età": n => `Quanti anni ha ${n}?`, "Armi": n => `Quali armi usa ${n}?`,
    "Famiglia": n => `Qual è la famiglia di ${n}?`, "Destino": n => `Qual è il destino di ${n}?` };
  const maiuscole = s => s.replace(/\b\w/g, c => c.toUpperCase());
  let scelto;
  const premi = (gruppo, nome) => { for (const b of $(gruppo).children) b.setAttribute("aria-pressed", b.textContent === nome); };
  const bottone = (gruppo, nome, azione) => {
    const b = $(gruppo).appendChild(document.createElement("button"));
    b.type = "button"; b.textContent = nome; b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", azione);
  };
  for (const p of PERSONAGGI) {
    const nome = maiuscole(p.nomi[0]);
    bottone("nomi", nome, () => { scelto = nome; chiedi(TEMI_UI["Chi è"](nome)); premi("temi", "Chi è"); });
  }
  for (const tema in TEMI_UI) bottone("temi", tema, () => {
    scelto ??= maiuscole(PERSONAGGI[0].nomi[0]);
    chiedi(TEMI_UI[tema](scelto)); premi("temi", tema);
  });

  function chiedi(domanda) {
    const q = ` ${normalizza(domanda)} `;
    const p = PERSONAGGI.find(p => p.nomi.some(n => q.includes(` ${n} `)));
    if (p) scelto = maiuscole(p.nomi[0]);
    premi("nomi", p && scelto); premi("temi");
    if (p) mostraQuadro(p.nomi[0].split(" ")[0]);
    $("domanda").textContent = domanda;
    const risposta = rispondi(domanda);
    $("live").textContent = risposta;
    scrivi(risposta);
    $("portale").scrollIntoView({ block: matchMedia("(max-width: 860px)").matches ? "start" : "nearest", behavior: calmo.matches ? "auto" : "smooth" });
  }

  $("ask").addEventListener("submit", e => {
    e.preventDefault();
    const domanda = input.value.trim();
    if (!domanda) return;
    input.value = "";
    input.blur(); // su telefono chiude la tastiera mentre la penna scrive
    chiedi(domanda);
  });
  foglio.addEventListener("click", () => completa());
  let larghezza = innerWidth;
  addEventListener("resize", () => {
    if (innerWidth === larghezza) return;
    larghezza = innerWidth;
    scrivi(testo, true);
  });
  scrivi("Mae govannen, viandante. Che cosa vuoi sapere?");
}
