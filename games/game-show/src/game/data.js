// Perguntas do Kalinka Game Show: 7 categorias com 7 perguntas cada (100 a 700).
// kind diz como a pergunta aparece na tela:
//   title  - título original do filme; a resposta é o título no Brasil + pôster
//   quote  - frase; a resposta é quem disse
//   text   - pergunta em texto; a resposta em texto (com pôster, se tiver)
//   frame  - imagem de uma cena; a resposta é o filme + pôster
import internetFilme from "../assets/posters/Internet_O_Filme.jpg";
import reiLeao from "../assets/posters/Rei_Leao.jpg";
import predator from "../assets/posters/Predador.jpg";
import pulpFiction from "../assets/posters/Pulp-Fiction.jpg";
import genteGrande from "../assets/posters/Gente_Grande.jpg";
import duna from "../assets/posters/Duna.jpg";
import click from "../assets/posters/Click.jpg";
import taxiDriver from "../assets/posters/Taxi_driver.jpg";
import moonriseKingdom from "../assets/posters/Moonrise_Kingdom.jpg";
import airplane from "../assets/posters/airplane.jpg";
import fromDuskTillDawn from "../assets/posters/Drink_no_Inferno.jpg";
import barbarian from "../assets/posters/Barbarian.jpg";
import punchDrunkLove from "../assets/posters/embriagado-de-amor.jpg";
import smashingMachine from "../assets/posters/Smashing_Machine.jpg";
import movie300 from "../assets/posters/300.jpg";
import fauno from "../assets/posters/fauno.jpg";
import chihiro from "../assets/posters/chihiro.jpg";
import ilhaDoMedo from "../assets/posters/ilha_medo.jpg";
import scottPilgrim from "../assets/posters/scott_pilgrim.jpg";
import madMax from "../assets/posters/max_maluco.jpg";
import bladeRunner from "../assets/posters/blade_runner.jpg";
import movie300Frame from "../assets/frames/300.png";
import faunoFrame from "../assets/frames/labirinto_fauno.png";
import chihiroFrame from "../assets/frames/chihiro.png";
import ilhaDoMedoFrame from "../assets/frames/ilha_do_medo.png";
import scottPilgrimFrame from "../assets/frames/scott_pilgrim.png";
import madMaxFrame from "../assets/frames/mad_max.png";
import bladeRunnerFrame from "../assets/frames/blade_runner.png";

export const CATEGORIES = [
  {
    code: "J",
    title: "Adivinhe o Título",
    kind: "title",
    hint: "Qual é o nome desse filme no Brasil?",
    questions: [
      { clue: "Taxi Driver", answer: "Taxi Driver: Motorista de Táxi", poster: taxiDriver },
      { clue: "Moonrise Kingdom", answer: "Moonrise Kingdom", poster: moonriseKingdom },
      { clue: "Airplane!", answer: "Apertem os Cintos, o Piloto Sumiu", poster: airplane },
      { clue: "From Dusk Till Dawn", answer: "Um Drink no Inferno", poster: fromDuskTillDawn },
      { clue: "Barbarian", answer: "Noites Brutais", poster: barbarian },
      { clue: "Punch-Drunk Love", answer: "Embriagado de Amor", poster: punchDrunkLove },
      { clue: "The Smashing Machine", answer: "Coração de Lutador: The Smashing Machine", poster: smashingMachine },
    ],
  },
  {
    code: "L",
    title: "Coach ou LoL?",
    kind: "quote",
    hint: "Quem disse isso: um coach ou um campeão de League of Legends?",
    questions: [
      { clue: "Eles me dizem que eu não sei quando desistir, como se isso fosse uma fraqueza.", answer: "Xayah", detail: "League of Legends" },
      { clue: "Às vezes a vida vai te acertar um tijolo na cabeça. Não desista.", answer: "Steve Jobs" },
      {
        clue: "Somos os únicos mestres do nosso próprio destino, por isso viva hoje como se fosse morrer amanhã. Dê o seu melhor, prometo que não será em vão.",
        answer: "Irelia",
        detail: "League of Legends",
      },
      { clue: "Algumas coisas são importantes demais para desistir.", answer: "Poppy", detail: "League of Legends" },
      { clue: "O único verdadeiro pecado é negar um desejo.", answer: "Tahm Kench", detail: "League of Legends" },
      { clue: "Não são os grandes planos que dão certo. São os pequenos detalhes.", answer: "Stephen Kanitz" },
      { clue: "O que não provoca minha morte faz com que eu fique mais forte.", answer: "Friedrich Nietzsche" },
    ],
  },
  {
    code: "F",
    title: "Adivinhe o Filme (frame)",
    kind: "frame",
    hint: "De que filme é essa cena?",
    questions: [
      { frame: chihiroFrame, answer: "A Viagem de Chihiro", poster: chihiro },
      { frame: scottPilgrimFrame, answer: "Scott Pilgrim Contra o Mundo", poster: scottPilgrim },
      { frame: movie300Frame, answer: "300", poster: movie300 },
      { frame: bladeRunnerFrame, answer: "Blade Runner", poster: bladeRunner },
      { frame: faunoFrame, answer: "O Labirinto do Fauno", poster: fauno },
      { frame: madMaxFrame, answer: "Mad Max: Fury Road", poster: madMax },
      { frame: ilhaDoMedoFrame, answer: "Ilha do Medo", poster: ilhaDoMedo },
    ],
  },
  {
    code: "A",
    title: "Anime ou não?",
    kind: "text",
    hint: "Esse anime existe ou é inventado?",
    questions: [
      {
        clue: "Um senhor de 58 anos descobre que morrerá de câncer, até que um meteoro o transforma num robô e ele se torna um herói.",
        answer: "Existe: Inuyashiki",
      },
      {
        clue: "Três irmãos da Yakuza são obrigados a virar uma banda de idols para pagar uma dívida, e acabam conquistando milhares de fãs.",
        answer: "Existe: Back Street Girls",
      },
      {
        clue: "Um garoto pobre descobre um bentô pela metade do preço no supermercado, mas, para conseguir comida com desconto, ele teria que lutar.",
        answer: "Existe: Ben-to",
      },
      {
        clue: "Uma garota é amaldiçoada e vira um porco que iria para o abate. Com seu olhar humanizado, tenta conquistar um amor verdadeiro para quebrar a maldição e voltar a ser humana.",
        answer: "Inventado",
      },
      {
        clue: "Um garoto feio é teletransportado para outro mundo, encontra uma fruta que o deixa bonito e começa um romance com uma gorila que se transforma em humana.",
        answer: "Existe: Shinka no Mi",
      },
      {
        clue: "Um jovem hacker ganha superpoderes toda vez que se conecta a uma rede Wi-Fi pública. Seu poder é proporcional à qualidade da conexão, e ele luta contra Wi-Fi instável, senhas perdidas e provedores em queda.",
        answer: "Inventado",
      },
      {
        clue: "Um grupo de avós aposentados ganha superpoderes acidentalmente quando seus óculos de leitura se tornam objetos mágicos.",
        answer: "Inventado",
      },
    ],
  },
  {
    code: "S",
    title: "Franquias de Terror",
    kind: "text",
    questions: [
      { clue: "Em qual filme o assassino Jason teve sua primeira aparição?", answer: "Sexta-Feira 13 Parte 2 (1981)" },
      { clue: "Qual é a primeira regra dos filmes de terror?", answer: "Nunca fazer sexo." },
      { clue: "Qual é o nome da menina possuída pelo demônio em O Exorcista (1973)?", answer: "Regan MacNeil" },
      { clue: "O assassino Michael Myers usa uma máscara baseada em que ator?", answer: "William Shatner" },
      { clue: "Qual o nome do assassino que teve a alma presa ao boneco Chucky?", answer: "Charles Lee Ray" },
      { clue: "Quantos filmes a franquia Sexta-Feira 13 tem?", answer: "12 filmes" },
      { clue: "Quantos pinos existem na cabeça do cenobita Pinhead?", answer: "137 pinos" },
    ],
  },
  {
    code: "C",
    title: "Curiosidades Aleatórias",
    kind: "text",
    questions: [
      { clue: "Qual é a série com mais temporadas existentes?", answer: "Os Simpsons: 35 temporadas" },
      { clue: "Em que ano nasceu Selton Mello?", answer: "1972" },
      { clue: "Quanto pesa a internet?", answer: "50 gramas" },
      { clue: "Quantas espécies de pinguim existem?", answer: "18 espécies" },
      { clue: "Quantas pessoas chamadas Oscar já ganharam um Oscar?", answer: "1: Oscar Hammerstein II" },
      { clue: "Quantas medalhas de ouro o Brasil já ganhou em Olimpíadas?", answer: "40" },
      { clue: "Quantos papas João existiram?", answer: "23" },
    ],
  },
  {
    code: "D",
    title: "Adivinhe o Filme",
    kind: "text",
    hint: "Que filme é esse?",
    questions: [
      {
        clue: "Um assassino de aluguel, seu parceiro filosófico, a namorada viciada de um gângster e um boxeador decadente se cruzam nesta ampla e cômica trama criminal.",
        answer: "Pulp Fiction",
        poster: pulpFiction,
      },
      {
        clue: "Um jovem brilhante e talentoso, nascido para um grande destino além de sua compreensão, precisa viajar para o planeta mais perigoso do universo para garantir o futuro de sua família e de seu povo.",
        answer: "Duna",
        poster: duna,
      },
      {
        clue: "Um viciado em trabalho não tem tempo para a esposa e os filhos se quiser impressionar o chefe e conquistar a promoção. Até que conhece um atendente excêntrico que tem a resposta para suas preces.",
        answer: "Click",
        poster: click,
      },
      {
        clue: "Após a morte de seu treinador de basquete do colégio, cinco bons amigos e ex-companheiros de equipe se reencontram para um fim de semana de feriado.",
        answer: "Gente Grande",
        poster: genteGrande,
      },
      {
        clue: "Um grupo de soldados de elite em uma missão secreta numa selva da América Central acaba sendo caçado por um guerreiro.",
        answer: "Predador",
        poster: predator,
      },
      {
        clue: "Um jovem príncipe é ansioso para um dia se tornar rei. Em meio à traição de um de seus parentes, ele deve enfrentar seu passado e encontrar seu lugar de direito.",
        answer: "O Rei Leão",
        poster: reiLeao,
      },
      {
        clue: "Em uma convenção, os personagens entram em diversos conflitos, pois todos estão em busca da fama a qualquer custo.",
        answer: "Internet: O Filme",
        poster: internetFilme,
      },
    ],
  },
];

// "F3" -> { category, question, number: 3, points: 300 }
export function findQuestion(id) {
  const m = /^([A-Z])(\d)$/.exec(String(id || ""));
  if (!m) return null;
  const category = CATEGORIES.find((c) => c.code === m[1]);
  const number = Number(m[2]);
  const question = category?.questions[number - 1];
  return question ? { category, question, number, points: number * 100 } : null;
}
