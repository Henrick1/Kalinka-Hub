// Todas as fotos da pasta games/tribunal/fotos/ entram no sorteio.
// Para trocar as fotos, é só colocar ou apagar arquivos nessa pasta.
// Cada foto deve ter como nome do arquivo o nome da pessoa.
const files = import.meta.glob(
  "../fotos/*.{jpg,jpeg,png,webp,gif,avif,JPG,JPEG,PNG,WEBP,GIF}",
  { eager: true, query: "?url", import: "default" }
);

// O nome da pessoa vem do nome do arquivo: "Josef Stalin.png" vira "Josef Stalin".
// Hífens e sublinhados viram espaços ("maria_clara.jpg" vira "maria clara").
const nameFromPath = (path) =>
  decodeURIComponent(path.split("/").pop())
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const PHOTOS = Object.entries(files)
  .map(([path, url]) => ({ url, name: nameFromPath(path) }))
  .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

// "Saco" embaralhado: nenhuma foto se repete até todas terem saído.
// remove() tira uma foto do jogo de vez (quem é condenado não volta a ser sorteado).
export function createBag(list) {
  let pool = [...list];
  let bag = [];
  const refill = () => {
    bag = [...pool];
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
  };
  return {
    // quantas fotos ainda estão no jogo
    size: () => pool.length,
    // as fotos que ainda estão no jogo
    alive: () => pool,
    // tira a foto do jogo para sempre
    remove(photo) {
      pool = pool.filter((p) => p !== photo);
      bag = bag.filter((p) => p !== photo);
    },
    // tira estas fotos do saco atual (para não repetirem logo em seguida)
    skip(...photos) {
      if (bag.length === 0) refill();
      bag = bag.filter((p) => !photos.includes(p));
    },
    draw(exclude) {
      if (bag.length === 0) refill();
      let idx = bag.findIndex((p) => p !== exclude);
      if (idx === -1) {
        refill();
        idx = bag.findIndex((p) => p !== exclude);
      }
      return bag.splice(idx, 1)[0];
    },
  };
}

// Foto pelo nome da pessoa (sem diferenciar maiúsculas), ou undefined se não existir.
export const findPhoto = (name) => PHOTOS.find((p) => p.name.toLowerCase() === name.toLowerCase());

export const randomPhoto = (list = PHOTOS) => list[Math.floor(Math.random() * list.length)];

// Prepara versões leves de cada foto para o sorteio não travar:
// - show: a foto reduzida ao tamanho do quadro (fotos grandes demoram para decodificar)
// - bg: uma miniatura já desfocada para o fundo do quadro (sem filtro de blur pesado no CSS)
// A foto original continua sendo usada na hora de ampliar.
const SHOW_W = 1000;
const SHOW_H = 1228;
const toUrl = (canvas, type) =>
  new Promise((ok) => canvas.toBlob((b) => ok(b ? URL.createObjectURL(b) : null), type, 0.9));

async function prepare(photo) {
  const img = new Image();
  img.src = photo.url;
  await img.decode();
  const w = img.naturalWidth;
  const h = img.naturalHeight;

  const k = Math.min(1, SHOW_W / w, SHOW_H / h);
  if (k < 1) {
    const c = document.createElement("canvas");
    c.width = Math.round(w * k);
    c.height = Math.round(h * k);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    photo.show = await toUrl(c, "image/webp");
  }

  const t = document.createElement("canvas");
  t.width = 52;
  t.height = 64;
  const ctx = t.getContext("2d");
  if ("filter" in ctx) ctx.filter = "blur(2px)";
  const cover = Math.max(t.width / w, t.height / h);
  const dw = w * cover;
  const dh = h * cover;
  ctx.drawImage(img, (t.width - dw) / 2, (t.height - dh) / 2, dw, dh);
  ctx.filter = "none";
  ctx.fillStyle = "rgba(0, 0, 0, .5)";
  ctx.fillRect(0, 0, t.width, t.height);
  photo.bg = await toUrl(t, "image/png");

  // mantém a versão de exibição já decodificada na memória
  if (photo.show) {
    const s = new Image();
    s.src = photo.show;
    await s.decode().catch(() => {});
    photo.keep = s;
  } else {
    photo.keep = img;
  }
}

let started = false;
export async function preparePhotos() {
  if (started) return;
  started = true;
  for (const p of PHOTOS) {
    try {
      await prepare(p);
    } catch {
      /* se falhar, a foto original é usada */
    }
  }
}
