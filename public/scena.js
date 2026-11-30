// La scena: quadri dell'Ottocento (pubblico dominio) come paesaggi della Terra di Mezzo, più la magia.
const QUADRI = {
  inizio: "Albert Bierstadt, Tramonto nella valle di Yosemite",
  frodo: "Thomas Cole, L'ansa del fiume, 1836",
  sam: "George Inness, La gola del Delaware",
  aragorn: "Albert Bierstadt, Tra le montagne della Sierra Nevada, 1868",
  legolas: "Ivan Šiškin, Bosco di querce, 1887",
  gimli: "Albert Bierstadt, Veduta della valle di Yosemite",
  gandalf: "Albert Bierstadt, Temporale sulle Montagne Rocciose",
  tom: "Ivan Šiškin, Mattino nella pineta, 1889",
};

let attuale, richiesto;
function mostraQuadro(nome) {
  if (!QUADRI[nome] || nome === richiesto) return;
  richiesto = nome;
  const img = new Image();
  img.src = `img/${nome}.jpg`;
  // dissolvenza solo a immagine pronta, e solo se nel frattempo non ne è stata chiesta un'altra
  img.onload = () => {
    if (nome !== richiesto) return;
    const [a, b] = document.querySelectorAll("#mondo div");
    const nuovo = attuale === a ? b : a;
    nuovo.style.backgroundImage = `url("${img.src}")`;
    attuale?.classList.remove("viva");
    nuovo.classList.add("viva");
    attuale = nuovo;
    document.getElementById("quadro").textContent = QUADRI[nome];
  };
}

// lucciole che salgono lente e scintille dalla punta del pennino
const scintille = (() => {
  const tela = document.getElementById("magia"), ctx = tela.getContext("2d");
  const calmo = matchMedia("(prefers-reduced-motion: reduce)");
  let W, H;
  const misura = () => {
    const d = devicePixelRatio || 1;
    [W, H] = [innerWidth, innerHeight];
    tela.width = W * d; tela.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
  };
  misura(); addEventListener("resize", misura);

  // un solo bagliore pre-disegnato, riusato per ogni particella
  const luce = document.createElement("canvas"); luce.width = luce.height = 64;
  const l = luce.getContext("2d"), g = l.createRadialGradient(32, 32, 0, 32, 32, 32);
  for (const [s, c] of [[0, "#fffdf0"], [.12, "#ffe08acc"], [.4, "#ff9d2e33"], [1, "#ff7a0000"]]) g.addColorStop(s, c);
  l.fillStyle = g; l.fillRect(0, 0, 64, 64);

  const lucciole = Array.from({ length: 14 }, () => ({ x: Math.random(), y: Math.random(), r: 2 + Math.random() ** 3 * 7, v: .008 + Math.random() * .022, f: Math.random() * 7 }));
  let faville = [], prima = 0;
  requestAnimationFrame(function giro(ora) {
    requestAnimationFrame(giro);
    const dt = Math.min(.05, (ora - prima) / 1000); prima = ora;
    ctx.clearRect(0, 0, W, H);
    if (calmo.matches) return;
    ctx.globalCompositeOperation = "lighter";
    for (const p of lucciole) {
      p.y = (p.y - p.v * dt + 1) % 1;
      ctx.globalAlpha = .35 + .35 * Math.sin(ora / 900 + p.f * 3);
      ctx.drawImage(luce, p.x * W + Math.sin(ora / 2600 + p.f) * 30 - p.r, p.y * H - p.r, p.r * 2, p.r * 2);
    }
    faville = faville.filter(p => (p.vita -= dt) > 0);
    for (const p of faville) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy -= 26 * dt;
      ctx.globalAlpha = Math.min(1, p.vita);
      ctx.drawImage(luce, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
    }
    ctx.globalAlpha = 1;
  });

  return (x, y) => {
    if (calmo.matches || Math.random() > .18) return;
    faville.push({ x, y, vx: (Math.random() - .5) * 70, vy: -10 - Math.random() * 45, r: 1.5 + Math.random() * 3.5, vita: .5 + Math.random() });
  };
})();

mostraQuadro("inizio");
