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
export function createBag(list) {
  let bag = [];
  const refill = () => {
    bag = [...list];
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
  };
  return {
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

export const randomPhoto = () => PHOTOS[Math.floor(Math.random() * PHOTOS.length)];
