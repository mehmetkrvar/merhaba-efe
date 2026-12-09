const cevaplar = {
  harika: "Süper Efe! Bu enerji bulaşıcı, böyle devam! 🚀",
  iyi: "Ne güzel! Günün daha da iyi geçsin. ✨",
  eh: "Olur öyle Efe. Bir çay koy, biraz mola ver. ☕",
  yorgun: "Dinlenmeyi hak ettin. Kendine iyi bak. 🌙",
};

const cevap = document.getElementById("cevap");
const dugmeler = document.querySelectorAll("button");
const canvas = document.getElementById("gokyuzu");
const ctx = canvas.getContext("2d");
let yildizlar = [];
let konfeti = [];

function boyutla() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  yildizlar = Array.from({ length: 140 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5 + 0.3,
    faz: Math.random() * Math.PI * 2,
  }));
}

function ciz(t) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const y of yildizlar) {
    ctx.globalAlpha = 0.3 + 0.5 * Math.abs(Math.sin(t / 900 + y.faz));
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(y.x, y.y, y.r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const k of konfeti) {
    k.x += k.vx;
    k.y += k.vy;
    k.vy += 0.15;
    k.omur -= 0.012;
    ctx.globalAlpha = Math.max(k.omur, 0);
    ctx.fillStyle = k.renk;
    ctx.fillRect(k.x, k.y, 8, 8);
  }
  konfeti = konfeti.filter((k) => k.omur > 0);

  requestAnimationFrame(ciz);
}

function patlat(x, y) {
  const renkler = ["#a78bfa", "#22d3ee", "#f472b6", "#fde047"];
  for (let i = 0; i < 90; i++) {
    konfeti.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 12,
      vy: Math.random() * -10,
      omur: 1,
      renk: renkler[i % renkler.length],
    });
  }
}

dugmeler.forEach((dugme) => {
  dugme.addEventListener("click", (e) => {
    dugmeler.forEach((d) => d.classList.remove("secili"));
    dugme.classList.add("secili");
    cevap.textContent = cevaplar[dugme.dataset.ruh];
    const kutu = e.currentTarget.getBoundingClientRect();
    patlat(kutu.left + kutu.width / 2, kutu.top);
  });
});

function saatiGuncelle() {
  const simdi = new Date();
  const s = simdi.getHours();
  document.getElementById("selamlama").textContent =
    s < 6 ? "İyi geceler" : s < 12 ? "Günaydın" : s < 18 ? "İyi günler" : "İyi akşamlar";
  document.getElementById("saat").textContent = simdi.toLocaleTimeString("tr-TR");
}

addEventListener("resize", boyutla);
boyutla();
saatiGuncelle();
setInterval(saatiGuncelle, 1000);
requestAnimationFrame(ciz);
