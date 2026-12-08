// Todas as fotos da pasta games/tribunal/fotos/ entram no sorteio.
// Para trocar as fotos, é só colocar ou apagar arquivos nessa pasta.
const files = import.meta.glob(
  "../fotos/*.{jpg,jpeg,png,webp,gif,avif,JPG,JPEG,PNG,WEBP,GIF}",
  { eager: true, query: "?url", import: "default" }
);

export const PHOTOS = Object.values(files);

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
