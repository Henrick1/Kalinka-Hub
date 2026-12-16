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
- **Veredito (← / →):** condena o acusado da esquerda ou da direita, que cai para fora da tela.
- **Comandos (↑):** abre e fecha a gaveta com a lista de comandos.
- **Jogadores (J):** abre o painel de jogadores: pontos (+ / −), quem está debatendo,
  quem já votou, remover jogador e zerar pontos.

### Celulares: jogadores, pontos e votação

A TV mostra um QR code na tela inicial (e no painel J). Quem escanear abre
`games/tribunal/celular.html?sala=XXXX`, digita o nome e entra no jogo. Depois de entrar na sala, o nome não pode mais ser trocado. No celular:

- aparece o nome e os pontos da própria pessoa (sem placar geral);
- durante o debate, quem **não** está debatendo vota em quem é o culpado
  (Acusado 1 ou 2); o voto pode mudar até sair o veredito;
- na TV aparece só o total de votos (embaixo do martelo), para não estragar o suspense.

**Revelar as acusações (Espaço ou martelo durante o debate):** a votação fecha, a sala
escurece, rufam os tambores e os dois contadores sobem juntos. No empate, o coração bate;
depois o lado mais acusado dispara e ganha o carimbo "MAIS ACUSADO". Os celulares mostram o
resultado. O próximo Espaço começa a nova rodada (as setas ← / → ainda condenam alguém).

Na TV, aperte **J**, marque **Debate** nos dois jogadores que estão debatendo
(eles não votam naquela rodada) e use **+ / −** para dar ou tirar pontos.
Debatedores e votos zeram a cada nova rodada; jogadores e pontos ficam salvos na TV.

A conexão usa só o tempo real (Realtime) do Supabase, sem tabelas: a TV é quem
guarda tudo e manda o estado para os celulares. O endereço e a chave pública do
projeto ficam em `games/tribunal/src/net/room.js`.

### Publicar (GitHub Pages)

Os celulares precisam de um link público. O workflow `.github/workflows/deploy.yml`
publica o site no GitHub Pages a cada push na `main`. Com o repositório público,
vá em **Settings > Pages** e escolha **Source: GitHub Actions** (uma vez só).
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
