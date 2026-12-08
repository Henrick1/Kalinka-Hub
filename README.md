# Kalinka Hub

O hub com todos os jogos que fizemos para o grupo **Kalinka**, num menu de canais
inspirado nos consoles da sala.

## Como rodar

```bash
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente http://localhost:5173).
Clique no jogo, depois em **Jogar**: ele abre em tela cheia, já pronto.
Para voltar ao menu, use o botão da cereja no canto da tela ou a tecla **Esc**.

Para gerar a versão final (pasta `dist/`, pode ser publicada no GitHub Pages):

```bash
npm run build
```

## Jogos

| Slot | Jogo | Pasta |
| ---- | ---- | ----- |
| 1 | Kalinka Game Show (Halloween) | `games/game-show/` |
| 2 | Protesto! Tribunal Kalinka | `games/tribunal/` |

## Protesto! Tribunal Kalinka

Jogo de debate presencial. O juiz (quem está no computador) bate o martelo no
meio da tela e duas fotos são sorteadas, uma para cada bancada. Cada lado tem que
defender a sua foto.

- **Fotos:** tudo o que estiver em `games/tribunal/fotos/` entra no sorteio
  (jpg, png, webp, gif). Apague as fotos de exemplo e coloque as do grupo.
  Nenhuma foto se repete até todas terem saído.
- **Martelo (Espaço):** sorteia as duas fotos com animação de roleta.
- **PROTESTO! (Q / P):** balão na tela com tremida e som, um para cada bancada.
- **Cronômetro:** 30, 60 ou 90 segundos de fala, com alarme no fim.
- **Veredito:** o juiz escolhe a bancada vencedora, que ganha 1 ponto.
- Clique no nome da bancada para trocar pelo nome dos jogadores; clique na foto para ampliar.

## Adicionar um jogo novo

1. Coloque o código do jogo em `games/<slug>/` (com um `index.html` próprio).
2. Adicione a página em `vite.config.js`, em `build.rollupOptions.input`.
3. Registre o jogo em `src/games.js` (nome, edição, tags, arte do slot e do banner).
   Ele ocupa o próximo slot vazio sozinho.

Use rotas com hash (`createHashRouter`) no jogo, para ele funcionar dentro da pasta
`games/<slug>/`.

## Estrutura

```
index.html            página do hub
src/                  código do hub (menu, tela do jogo, player, ajustes)
src/games.js          lista de jogos
src/art/              arte de cada jogo no menu
games/game-show/      código do Kalinka Game Show
public/               ícone da cereja
```
