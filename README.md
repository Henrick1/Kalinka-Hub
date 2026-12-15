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
Para voltar ao menu de dentro de um jogo, segure **Esc** por 4 segundos (não há botão nem aviso na tela).

Para gerar a versão final (pasta `dist/`, pode ser publicada no GitHub Pages):

```bash
npm run build
```

## Jogos

| Slot | Jogo | Pasta |
| ---- | ---- | ----- |
| 1 | Kalinka Game Show (Halloween) | `games/game-show/` |
| 2 | Court Kalinka | `games/tribunal/` |

## Court Kalinka

Jogo de debate presencial. O juiz (quem está no computador) bate o martelo no
meio da tela e duas fotos são sorteadas, uma para cada bancada. Cada lado tem que
defender a sua foto.

- **Fotos:** tudo o que estiver em `games/tribunal/fotos/` entra no sorteio
  (jpg, png, webp, gif). Apague as fotos de exemplo e coloque as do grupo.
  O nome do arquivo é o nome que aparece na plaquinha da foto: `Josef Stalin.png`
  aparece como "Josef Stalin" (hífens e sublinhados viram espaços).
  Nenhuma foto se repete até todas terem saído.
- **Primeira rodada:** depois da tela inicial, a primeira rodada sempre traz `Exemplo 1` (esquerda)
  e `Exemplo 2` (direita), se esses arquivos existirem. Da segunda em diante o sorteio é normal.
- **Martelo (Espaço):** sorteia os dois acusados (fotos) com animação de roleta. A fala do
  juiz aparece por cima da tela e some sozinha depois.
- **Objection! (Q / P):** atalho de teclado para o grande momento do jogo, com balão,
  flash, linhas de velocidade, tela tremendo e som.
- **Veredito (← / →):** condena o acusado da esquerda ou da direita, que cai pelo alçapão.
- **Comandos (↑):** abre e fecha a gaveta com a lista de comandos.
- Clique na foto para ampliar.
- **Logo:** `src/art/court-kalinka-logo.webp` (fundo transparente), usado no card e na capa.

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
