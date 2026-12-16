import "../App.css";
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import { PlayersContext } from "../PlayersContext";
import cereja from '../assets/gameshow_logo-02-01.png';

// localStorage pode estar bloqueado (navegação privada, páginas embutidas).
const storage = {
    get(key) {
        try {
            return localStorage.getItem(key);
        } catch {
            return null;
        }
    },
    set(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch {
            /* sem armazenamento: vale só nesta sessão */
        }
    },
    remove(key) {
        try {
            localStorage.removeItem(key);
        } catch {
            /* sem armazenamento */
        }
    },
};

export default function Categories() {
    const { clearPlayers } = useContext(PlayersContext);
    const questions = [1, 2, 3, 4, 5, 6, 7];

    const [visited, setVisited] = useState(() => {
        const storedData = storage.get("visitedQuestions");
        return storedData ? JSON.parse(storedData) : [];
    });

    const [fadeIn, setFadeIn] = useState(false);
    const location = useLocation();

    useEffect(() => {
        setFadeIn(false);
        const timer = setTimeout(() => setFadeIn(true), 10);
        return () => clearTimeout(timer);
    }, [location.pathname]);

    const handleClick = (category) => {
        const updatedVisited = [...new Set([...visited, category])];
        setVisited(updatedVisited);
        storage.set("visitedQuestions", JSON.stringify(updatedVisited));
    };

    return (
        <div className={`transition-opacity duration-2000 main-page categories-page ${fadeIn ? "opacity-100" : "opacity-0"}`}>
            <div className="tilting-h1">
                <img
                    src={cereja}
                    alt="Cereja"
                    style={{ width: '320px', height: 'auto', objectFit: 'contain', display: 'block', margin: '0 auto', marginBottom: '24px' }}
                />
            </div>
            <div className="categories-grid">
                <div className="category-column">
                    <h2 style={{fontFamily: "oldNewspaper"}}>Adivinhe o Título</h2>
                    {questions.map((category) => (
                        <Link
                            key={category}
                            to={`/categories/J${category}`}
                            onClick={() => handleClick(`J${category}`)}
                            className={
                            visited.includes(`J${category}`)
                                ? "pointer-events-none text-gray-400"
                                : ""
                            }
                        >
                            <button
                                className={`category-btn bg-red-500 text-red-500 px-4 py-2 rounded ${
                                    visited.includes(`J${category}`) ? "opacity-50" : ""
                                }`}
                            >
                                <span className="btn-label">{category}00</span>
                            </button>
                        </Link>
                    ))}
                </div>
                <div className="category-column">
                    <h2 style={{fontFamily: "oldNewspaper"}}>Coach ou lol?</h2>
                    {questions.map((category) => (
                        <Link
                            key={category}
                            to={`/categories/L${category}`}
                            onClick={() => handleClick(`L${category}`)}
                            className={
                            visited.includes(`L${category}`)
                                ? "pointer-events-none text-gray-400"
                                : "text-black"
                            }
                        >
                            <button
                                className={`category-btn bg-red-500 text-red-500 px-4 py-2 rounded ${
                                    visited.includes(`L${category}`) ? "opacity-50" : ""
                                }`}
                            >
                                <span className="btn-label">{category}00</span>
                            </button>
                        </Link>
                    ))}
                </div>
                <div className="category-column">
                    <h2 style={{fontFamily: "oldNewspaper"}}>Adivinhe o Filme (frame)</h2>
                    {questions.map((category) => (
                        <Link
                            key={category}
                            to={`/categories/F${category}`}
                            onClick={() => handleClick(`F${category}`)}
                            className={
                            visited.includes(`F${category}`)
                                ? "pointer-events-none text-gray-400"
                                : ""
                            }
                        >
                            <button
                                className={`category-btn bg-red-500 text-red-500 px-4 py-2 rounded ${
                                    visited.includes(`F${category}`) ? "opacity-50" : ""
                                }`}
                            >
                                <span className="btn-label">{category}00</span>
                            </button>
                        </Link>
                    ))}
                </div>
                <div className="category-column">
                    <h2 style={{fontFamily: "oldNewspaper"}}>Anime ou não?</h2>
                    {questions.map((category) => (
                        <Link
                            key={category}
                            to={`/categories/A${category}`}
                            onClick={() => handleClick(`A${category}`)}
                            className={
                            visited.includes(`A${category}`)
                                ? "pointer-events-none text-gray-400"
                                : ""
                            }
                        >
                            <button
                                className={`category-btn bg-red-500 text-red-500 px-4 py-2 rounded ${
                                    visited.includes(`A${category}`) ? "opacity-50" : ""
                                }`}
                            >
                                <span className="btn-label">{category}00</span>
                            </button>
                        </Link>
                    ))}
                </div>
                <div className="category-column">
                    <h2 style={{fontFamily: "oldNewspaper"}}>Franquias de terror</h2>
                    {questions.map((category) => (
                        <Link
                            key={category}
                            to={`/categories/S${category}`}
                            onClick={() => handleClick(`S${category}`)}
                            className={
                            visited.includes(`S${category}`)
                                ? "pointer-events-none text-gray-400"
                                : ""
                            }
                        >
                            <button
                                className={`category-btn bg-red-500 text-red-500 px-4 py-2 rounded ${
                                    visited.includes(`S${category}`) ? "opacity-50" : ""
                                }`}
                            >
                                <span className="btn-label">{category}00</span>
                            </button>
                        </Link>
                    ))}
                </div>
                <div className="category-column">
                    <h2 style={{fontFamily: "oldNewspaper"}}>Curiosidades Aleatórias</h2>
                    {questions.map((category) => (
                        <Link
                            key={category}
                            to={`/categories/C${category}`}
                            onClick={() => handleClick(`C${category}`)}
                            className={
                            visited.includes(`C${category}`)
                                ? "pointer-events-none text-gray-400"
                                : ""
                            }
                        >
                            <button
                                className={`category-btn bg-red-500 text-red-500 px-4 py-2 rounded ${
                                    visited.includes(`C${category}`) ? "opacity-50" : ""
                                }`}
                            >
                                <span className="btn-label">{category}00</span>
                            </button>
                        </Link>
                    ))}
                </div>
                <div className="category-column">
                    <h2 style={{fontFamily: "oldNewspaper"}}>Adivinhe o Filme</h2>
                    {questions.map((category) => (
                        <Link
                            key={category}
                            to={`/categories/D${category}`}
                            onClick={() => handleClick(`D${category}`)}
                            className={
                            visited.includes(`D${category}`)
                                ? "pointer-events-none text-gray-400"
                                : ""
                            }
                        >
                            <button
                                className={`category-btn bg-red-500 text-red-500 px-4 py-2 rounded ${
                                    visited.includes(`D${category}`) ? "opacity-50" : ""
                                }`}
                            >
                                <span className="btn-label">{category}00</span>
                            </button>
                        </Link>
                    ))}
                </div>
            </div>
            <button
                onClick={() => {
                    // clear visited categories
                    storage.remove("visitedQuestions");
                    setVisited([]);
                    // clear players as well via context
                    try {
                        if (typeof clearPlayers === "function") clearPlayers();
                        else storage.remove("kg_players");
                    } catch (e) {
                        console.error(e);
                        storage.remove("kg_players");
                    }
                }}
                className="fixed bottom-4 right-4 p-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition"
            ></button>
        </div>
    );
}
