import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "../App.css";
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
import scottPiça from "../assets/posters/scott_pilgrim.jpg";
import madMax from "../assets/posters/max_maluco.jpg";
import bladeRunner from "../assets/posters/blade_runner.jpg";

import movie300Frame from "../assets/frames/300.png";
import faunoFrame from "../assets/frames/labirinto_fauno.png";
import chihiroFrame from "../assets/frames/chihiro.png";
import ilhaDoMedoFrame from "../assets/frames/ilha_do_medo.png";
import scottPiçaFrame from "../assets/frames/scott_pilgrim.png";
import madMaxFrame from "../assets/frames/mad_max.png";
import bladeRunnerFrame from "../assets/frames/blade_runner.png";

export default function Question() {
    const params = useParams();
    const [showAnswer, setShowAnswer] = useState(false);

    const handleClick = () => {
        setShowAnswer(true);
    };

    useEffect(() => {
        const handleSpace = (e) => {
            if (e.code === "Space" || e.key === " ") {
                setShowAnswer(true);
            }
        };
        window.addEventListener("keydown", handleSpace);
        return () => window.removeEventListener("keydown", handleSpace);
    }, []);

    return (
    <div className="flex flex-col gap-2">
            {params.questionId === "J1" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Adivinhe o Título.</h1>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
                        <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                            <h3>Taxi Driver</h3>
                        </div>
                        {showAnswer && (
                            <div className="answer"></div>
                        )}
                        {showAnswer &&
                            <div className="answer">
                                <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                                    <h3>
                                        Taxi Driver: Motorista de Táxi
                                    </h3>
                                    <img src={taxiDriver} alt="Internet o filme" style={{ width: '300px', height: '300px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                                </div>
                            </div>
                        }
                    </div>
                </div>
            )}
            {params.questionId === "J2" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Adivinhe o Título.</h1>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
                        <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                            <h3>Moonrise Kingdom</h3>
                        </div>
                        {showAnswer && (
                            <div className="answer"></div>
                        )}
                        {showAnswer &&
                            <div className="answer">
                                <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                                    <h3>
                                        Moonrise Kingdom
                                    </h3>
                                    <img src={moonriseKingdom} alt="Internet o filme" style={{ width: '300px', height: '300px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                                </div>
                            </div>
                        }
                    </div>
                </div>
            )}
            {params.questionId === "J3" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Adivinhe o Título.</h1>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
                        <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                            <h3>Airplane</h3>
                        </div>
                        {showAnswer &&
                            <div className="answer">
                                <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                                    <h3>
                                        Apertem os Cintos, o Piloto Sumiu
                                    </h3>
                                    <img src={airplane} alt="Internet o filme" style={{ width: '300px', height: '300px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                                </div>
                            </div>
                        }
                    </div>
                </div>
            )}
            {params.questionId === "J4" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Adivinhe o Título.</h1>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
                        <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                            <h3>From Dusk Till Dawn</h3>
                        </div>
                        {showAnswer &&
                            <div className="answer">
                                <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                                    <h3>
                                        Um drink no inferno
                                    </h3>
                                    <img src={fromDuskTillDawn} alt="Internet o filme" style={{ width: '300px', height: '300px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                                </div>
                            </div>
                        }
                    </div>
                </div>
            )}
            {params.questionId === "J5" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Adivinhe o Título.</h1>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
                        <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                            <h3>Barbarian</h3>
                        </div>
                        {showAnswer &&
                            <div className="answer">
                                <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                                    <h3>
                                        Noites Brutais
                                    </h3>
                                    <img src={barbarian} alt="Internet o filme" style={{ width: '300px', height: '300px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                                </div>
                            </div>
                        }
                    </div>
                </div>
            )}
            {params.questionId === "J6" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Adivinhe o Título.</h1>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
                        <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                            <h3>Punch-Drunk Love</h3>
                        </div>
                        {showAnswer &&
                            <div className="answer">
                                <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                                    <h3>
                                        Embriagado de Amor
                                    </h3>
                                    <img src={punchDrunkLove} alt="Internet o filme" style={{ width: '300px', height: '300px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                                </div>
                            </div>
                        }
                    </div>
                </div>
            )}
            {params.questionId === "J7" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Adivinhe o Título.</h1>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
                        <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                            <h3>The Smashing Machine</h3>
                        </div>
                        {showAnswer &&
                            <div className="answer">
                                <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                                    <h3>
                                        Coração de Lutador: The Smashing Machine
                                    </h3>
                                    <img src={smashingMachine} alt="Internet o filme" style={{ width: '300px', height: '300px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                                </div>
                            </div>
                        }
                    </div>
                </div>
            )}
            {params.questionId === "L1" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Coach ou League of Legends?</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>
                            Eles me dizem que eu não sei quando desistir, como se isso fosse uma
                            fraqueza
                        </h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    Xayah - League of Legends
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "L2" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Coach ou League of Legends?</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>
                            As vezes a vida vai te acertar um tijolo na cabeça. Não desista.
                        </h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    Steve Jobs
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "L3" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Coach ou League of Legends?</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>
                            Somos os únicos mestres do nosso próprio destino, por isso viva hoje como se fosse morrer amanhã. Dê o seu melhor, prometo que não será em vão.
                        </h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    Irelia - League of Legends
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "L4" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Coach ou League of Legends?</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>
                            Algumas coisas são importantes demais para desistir.
                        </h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    Poppy - League of Legends
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "L5" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Coach ou League of Legends?</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>
                            O único verdadeiro pecado, é negar um desejo.
                        </h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    Tahm Kench - League of Legends
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "L6" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Coach ou League of Legends?</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>
                            Não são os grandes planos que dão certo. São os pequenos detalhes.
                        </h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    Stephen Kanitz
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "L7" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Coach ou League of Legends?</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>
                            O que não provoca minha morte faz com que eu fique mais forte.
                        </h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    Friedrich Nietzsche
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "A1" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Anime ou não?</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>
                            Um senhor de 58 anos descobre que morrerá de câncer, até que um
                            meteoro o transforma num robô e ele se torna um herói
                        </h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    Inuyashiki
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "A2" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Anime ou não?</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>
                            Três irmão da Yakuza são obrigados a se tornar membros de uma banda de IDOLS para pagar uma dívida de drogas que eles possuíam, assim conseguindo milhares de fãs.
                        </h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    Back Street Girls
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "A3" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Anime ou não?</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>
                            Um garoto pobre vai ao supermercado e escobre um bentô a venda pela metade do preço, quando chega para pegá-lo sofre um golpe e descobre que para conseguir comidas com desconto ele teria que lutar.
                        </h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    Ben-to
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "A4" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Anime ou não?</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>
                            Uma garota é amaldiçoada e vira um porco que iria para o abate, porém ela por seu olhar humanizado, e a partir de agora, tenta conquistar um amor verdadeiro para quebrar a maldição e voltar a ser humana.
                        </h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    Falso
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "A5" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Anime ou não?</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>
                            Um garoto feio é teletransportado para outro mundo, e neste mundo ele encontra uma fruta que o deixa bonito e então ele começa um romance com uma gorila que se transforma em humana.
                        </h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    Shinka no mi
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "A6" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Anime ou não?</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>
                            Um jovem hacker ganha superpoderes toda vez que se conecta a uma rede Wi-Fi pública. Seu poder é diretamente proporcional à qualidade da conexão. Em sua luta contra o mal, ele deve resolver mistérios envolvendo Wi-Fi instável, senhas perdidas e provedores de internet em queda.
                        </h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    Falso
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "A7" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Anime ou não?</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>
                            Um grupo de avós aposentados ganha superpoderes acidentalmente quando seus óculos de leitura se tornam objetos mágicos.
                        </h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    Falso
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "S1" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Franquias de terror</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>Em qual filme o assassino Jason teve sua primeira aparição?</h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    Sexta feira 13 parte 2 (1981)
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "S2" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Franquias de terror</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>Qual é a primeira regra dos filmes de terror?</h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    Nunca fazer sexo.
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "S3" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Franquias de terror</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>Qual é o nome da menina possuída pelo demônio em O Exorcista (1973)?</h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    Regan MacNeil
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "S4" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Franquias de terror</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>O assassino Michael Myers usa uma máscara baseada em que ator?</h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    William Shatner
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "S5" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Franquias de terror</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>Qual o nome do assassino que teve a alma presa ao boneco Chucky?</h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    Charles Lee Ray
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "S6" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Franquias de terror</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>Quantos filmes a franquia Sexta feira 13 tem?</h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    12 filmes
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "S7" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Franquias de terror</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>Quantos pinos existem na cabeça do cenobita pinhead?</h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    137 pinos
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "C1" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Curiosidades Aleatórias</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>Qual é a série com mais temporadas existentes?</h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    Simpsons - 35 Temporadas
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "C2" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Curiosidades Aleatórias</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>Em que ano nasceu Selton Melo?</h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    1972
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "C3" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Curiosidades Aleatórias</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>Quanto pesa a internet?</h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    50 gramas
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "C4" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Curiosidades Aleatórias</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>Quantas espécies de pinguim existem?</h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    18 espécies
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "C5" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Curiosidades Aleatórias</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>Quantas pessoas chamadas Oscar já ganharam um Oscar?</h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    1 Oscar Hammerstein II
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "C6" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Curiosidades Aleatórias</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>Quantas medalhas de ouro o Brasil já ganhou em Olimpíadas?</h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    40
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "C7" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Curiosidades Aleatórias</h1>
                    <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                        <h3>Quantos papas João existiram?</h3>
                    </div>
                    {showAnswer &&
                        <div className="answer">
                            <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-simple">
                                <h3>
                                    23
                                </h3>
                            </div>
                        </div>
                    }
                </div>
            )}
            {params.questionId === "D1" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Adivinhe o filme</h1>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
                        <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                            <h3>
                                Um assassino de aluguel, seu parceiro filosófico, a namorada viciada
                                de um gângster e um boxeador decadente se cruzam nesta ampla e
                                cômica trama criminal.
                            </h3>
                        </div>
                        {showAnswer &&
                            <div className="answer">
                                <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                                    <h3>
                                        Pulp Fiction
                                    </h3>
                                    <img src={pulpFiction} alt="Pulp Fiction" style={{ width: '300px', height: '300px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                                </div>
                            </div>
                        }
                    </div>
                </div>
            )}
            {params.questionId === "D2" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Adivinhe o filme</h1>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
                        <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                            <h3>
                                Um jovem brilhante e talentoso, nascido para um grande destino além de sua compreensão, precisa viajar para o planeta mais perigoso do universo para garantir o futuro de sua família e de seu povo.
                            </h3>
                        </div>
                        {showAnswer &&
                            <div className="answer">
                                <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                                    <h3>
                                        Duna
                                    </h3>
                                    <img src={duna} alt="Duna" style={{ width: '300px', height: '300px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                                </div>
                            </div>
                        }
                    </div>
                </div>
            )}
            {params.questionId === "D3" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Adivinhe o filme</h1>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
                        <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                            <h3>
                                Um viciado em trabalho e casado, não tem tempo para sua esposa e filhos, não se ele quiser impressionar seu chefe ingrato e conquistar a promoção merecida. Então, quando ele conhece um atendente excêntrico, ele recebe a resposta para suas preces.
                            </h3>
                        </div>
                        {showAnswer &&
                            <div className="answer">
                                <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                                    <h3>
                                        Click
                                    </h3>
                                    <img src={click} alt="Click" style={{ width: '300px', height: '300px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                                </div>
                            </div>
                        }
                    </div>
                </div>
            )}
            {params.questionId === "D4" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Adivinhe o filme</h1>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
                        <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                            <h3>
                                Após a morte de seu treinador de basquete do colégio, cinco bons amigos e ex-companheiros de equipe se reencontram para um fim de semana de feriado
                            </h3>
                        </div>
                        {showAnswer &&
                            <div className="answer">
                                <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                                    <h3>
                                        Gente Grande
                                    </h3>
                                    <img src={genteGrande} alt="Gente Grande" style={{ width: '300px', height: '300px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                                </div>
                            </div>
                        }
                    </div>
                </div>
            )}
            {params.questionId === "D5" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Adivinhe o filme</h1>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
                        <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                            <h3>
                                Um grupo de soldados de elite em uma missão secreta em uma selva da América Central acaba sendo caçado por um guerreiro.
                            </h3>
                        </div>
                        {showAnswer &&
                            <div className="answer">
                                <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                                    <h3>
                                        Predador
                                    </h3>
                                    <img src={predator} alt="Predador" style={{ width: '300px', height: '300px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                                </div>
                            </div>
                        }
                    </div>
                </div>
            )}
            {params.questionId === "D6" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Adivinhe o filme</h1>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
                        <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                            <h3>
                                Um jovem príncipe é ansioso para um dia se tornar rei. Em meio a traição de um de seus parentes, ele deve enfrentar seu passado e encontrar seu lugar de direito.
                            </h3>
                        </div>
                        {showAnswer && 
                            <div className="answer">
                                <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                                    <h3>
                                        O rei leão
                                    </h3>
                                    <img src={reiLeao} alt="O rei leão" style={{ width: '300px', height: '300px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                                </div>
                            </div>
                        }
                    </div>
                </div>
            )}
            {params.questionId === "D7" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Adivinhe o filme</h1>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
                        <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                            <h3>
                                Em uma convenção, os personagens entram em diversos conflitos, pois todos estão em busca da fama a qualquer custo.
                            </h3>
                        </div>
                        {showAnswer && 
                            <div className="answer">
                                <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                                    <h3>
                                        Internet o filme
                                    </h3>
                                    <img src={internetFilme} alt="Internet o filme" style={{ width: '300px', height: '300px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                                </div>
                            </div>
                        }
                    </div>
                </div>
            )}
            {params.questionId === "F1" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Adivinhe o filme</h1>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
                        <div className="w-[600px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-frame">
                            <img src={chihiroFrame} alt="Frame" style={{ width: '800px', height: '350px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                        </div>
                        {showAnswer && 
                            <div className="answer">
                                <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                                    <h3>
                                        A Viagem de Chihiro
                                    </h3>
                                    <img src={chihiro} alt="Poster" style={{ width: '300px', height: '300px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                                </div>
                            </div>
                        }
                    </div>
                </div>
            )}
            {params.questionId === "F2" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Adivinhe o filme</h1>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
                        <div className="w-[600px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-frame">
                            <img src={scottPiçaFrame} alt="Frame" style={{ width: '800px', height: '350px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                        </div>
                        {showAnswer && 
                            <div className="answer">
                                <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                                    <h3>
                                        Scott Pilgrim Contra o Mundo
                                    </h3>
                                    <img src={scottPiça} alt="Poster" style={{ width: '300px', height: '300px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                                </div>
                            </div>
                        }
                    </div>
                </div>
            )}
            {params.questionId === "F3" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Adivinhe o filme</h1>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
                        <div className="w-[600px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-frame">
                            <img src={movie300Frame} alt="Frame" style={{ width: '800px', height: '350px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                        </div>
                        {showAnswer && 
                            <div className="answer">
                                <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                                    <h3>
                                        300
                                    </h3>
                                    <img src={movie300} alt="Poster" style={{ width: '300px', height: '300px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                                </div>
                            </div>
                        }
                    </div>
                </div>
            )}
            {params.questionId === "F4" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Adivinhe o filme</h1>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
                        <div className="w-[600px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-frame">
                            <img src={bladeRunnerFrame} alt="Frame" style={{ width: '800px', height: '350px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                        </div>
                        {showAnswer && 
                            <div className="answer">
                                <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                                    <h3>
                                        Blade Runner
                                    </h3>
                                    <img src={bladeRunner} alt="Poster" style={{ width: '300px', height: '300px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                                </div>
                            </div>
                        }
                    </div>
                </div>
            )}
            {params.questionId === "F5" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Adivinhe o filme</h1>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
                        <div className="w-[600px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-frame">
                            <img src={faunoFrame} alt="Frame" style={{ width: '800px', height: '350px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                        </div>
                        {showAnswer && 
                            <div className="answer">
                                <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                                    <h3>
                                        O Labirinto do Fauno
                                    </h3>
                                    <img src={fauno} alt="Poster" style={{ width: '300px', height: '300px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                                </div>
                            </div>
                        }
                    </div>
                </div>
            )}
            {params.questionId === "F6" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Adivinhe o filme</h1>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
                        <div className="w-[600px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-frame">
                            <img src={madMaxFrame} alt="Frame" style={{ width: '800px', height: '350px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                        </div>
                        {showAnswer && 
                            <div className="answer">
                                <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                                    <h3>
                                        Mad Max: Fury Road
                                    </h3>
                                    <img src={madMax} alt="Poster" style={{ width: '300px', height: '300px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                                </div>
                            </div>
                        }
                    </div>
                </div>
            )}
            {params.questionId === "F7" && (
                <div>
                    <h1 style={{fontFamily: "oldNewspaper"}}>Adivinhe o filme</h1>
                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
                        <div className="w-[600px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards-frame">
                            <img src={ilhaDoMedoFrame} alt="Frame" style={{ width: '800px', height: '350px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                        </div>
                        {showAnswer && 
                            <div className="answer">
                                <div className="w-[150px] h-[200px] bg-black text-white flex items-center justify-center mx-auto mb-4 question-cards">
                                    <h3>
                                        Ilha do Medo
                                    </h3>
                                    <img src={ilhaDoMedo} alt="Poster" style={{ width: '300px', height: '300px', objectFit: 'contain', display: 'block', margin: '0 auto' }} />
                                </div>
                            </div>
                        }
                    </div>
                </div>
            )}
        </div>
    );
}
