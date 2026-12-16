import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import logo from '../assets/gameshow_logo-01.png';
import bg from '../assets/bg.png';
import thunder from '../assets/thunder.mp3';
import "../App.css";

function App() {
    const [count, setCount] = useState(0);
    const [fadeIn, setFadeIn] = useState(false);
    const [contentFade, setContentFade] = useState(true);
    const [bgRevealDone, setBgRevealDone] = useState(false);
    const audioRef = useRef(null);
    const audioPlayedRef = useRef(false);
    const audioCtxRef = useRef(null);
    const audioBufferRef = useRef(null);
    const gainRef = useRef(null);
    const navigate = useNavigate();

    // preload and decode audio via Web Audio API to minimize latency
    useEffect(() => {
        let cancelled = false;
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            const ctx = new AudioContext();
            audioCtxRef.current = ctx;
            // create a gain node for volume control
            const g = ctx.createGain();
            g.gain.value = 0.35;
            g.connect(ctx.destination);
            gainRef.current = g;

            // fetch and decode the audio file
            fetch(thunder)
                .then((r) => r.arrayBuffer())
                .then((arr) => ctx.decodeAudioData(arr))
                .then((decoded) => {
                    if (!cancelled) audioBufferRef.current = decoded;
                })
                .catch(() => {
                    audioBufferRef.current = null;
                });
        } catch (e) {
            audioCtxRef.current = null;
        }

        return () => {
            cancelled = true;
            try {
                if (audioCtxRef.current) {
                    audioCtxRef.current.close().catch(() => {});
                    audioCtxRef.current = null;
                }
            } catch (e) {}
        };
    }, []);

    useEffect(() => {
        const handleSpace = async (e) => {
            if (e.code === "Space" || e.key === " ") {
                try {
                    const ctx = audioCtxRef.current;
                    const buf = audioBufferRef.current;
                    if (ctx && buf && !audioPlayedRef.current) {
                        if (ctx.state === 'suspended') {
                            try { await ctx.resume(); } catch (er) {}
                        }
                        const src = ctx.createBufferSource();
                        src.buffer = buf;
                        src.connect(gainRef.current || ctx.destination);
                        src.start(0);
                        audioPlayedRef.current = true;
                    } else if (audioRef.current && !audioPlayedRef.current) {
                        try {
                            audioRef.current.currentTime = 0;
                            const p = audioRef.current.play();
                            if (p && typeof p.then === 'function') p.catch(() => {});
                            audioPlayedRef.current = true;
                        } catch (err) {}
                    }
                } catch (err) {
                    // swallow errors
                }
                setCount((count) => count + 1);
            }
        };
        window.addEventListener("keydown", handleSpace);
        return () => window.removeEventListener("keydown", handleSpace);
    }, []);

    useEffect(() => {
        if (count === 10) {
            navigate("/categories");
        }
    }, [count, navigate]);

    useEffect(() => {
        if (count >= 1) {
            setFadeIn(false);
            setTimeout(() => setFadeIn(true), 10);
        }
    }, [count]);

    useEffect(() => {
        try {
            if (count >= 1) {
                localStorage.setItem("kg_started", "1");
                if (bgRevealDone) {
                    document.body.style.backgroundImage = `url(${bg})`;
                    document.body.style.backgroundSize = 'cover';
                    document.body.style.backgroundRepeat = 'no-repeat';
                    document.body.style.backgroundPosition = 'center top';
                    document.body.style.backgroundAttachment = 'fixed';
                }
            } else {
                localStorage.removeItem("kg_started");
                document.body.style.backgroundImage = '';
                document.body.style.backgroundSize = '';
                document.body.style.backgroundRepeat = '';
                document.body.style.backgroundPosition = '';
                document.body.style.backgroundAttachment = '';
            }
        } catch (e) {}
    }, [count, bgRevealDone]);

    // cleanup audio on unmount
    useEffect(() => {
        return () => {
            if (audioRef.current) {
                try {
                    audioRef.current.pause();
                    audioRef.current.currentTime = 0;
                } catch (e) {}
                audioRef.current = null;
            }
            if (audioCtxRef.current) {
                try {
                    audioCtxRef.current.close().catch(() => {});
                } catch (e) {}
                audioCtxRef.current = null;
            }
        };
    }, []);

    useEffect(() => {
        if (count >= 2) {
            setContentFade(false);
            const t = setTimeout(() => {
                setContentFade(true);
            }, 180);
            return () => clearTimeout(t);
        } else {
            setContentFade(true);
        }
    }, [count]);

    return (
        <div className="relative">
            {count >= 1 && !bgRevealDone && (
                <div
                    className="bg-reveal start"
                    style={{ backgroundImage: `url(${bg})` }}
                    onAnimationEnd={() => setBgRevealDone(true)}
                />
            )}
            <div className="flex flex-col gap-2 app-root">
            <div className={`fade-in ${fadeIn ? "show" : ""} flex flex-col items-center justify-center`}>
                <div className="tilting-h1 flex items-center justify-center">
                    <img src={logo} alt="logo" className="w-[600px] h-[500px] object-contain mx-auto block"/>
                </div>

                <div className={`answers ${count >= 2 && fadeIn ? 'show' : ''} mt-4`}> 
                    <div className={`answer-inner ${contentFade ? 'show' : ''}`}>
                        {count == 2 && (
                            <div className="answer w-[150px] h-[200px] bg-black text-white flex items-center justify-center present-cards">Categorias</div>
                        )}
                        {count == 3 && (
                            <div className="answer w-[150px] h-[200px] bg-black text-white flex items-center justify-center present-cards">Adivinhe o título</div>
                        )}
                        {count == 4 && (
                            <div className="answer w-[150px] h-[200px] bg-black text-white flex items-center justify-center present-cards">Coach ou lol?</div>
                        )}
                        {count == 5 && (
                            <div className="answer w-[150px] h-[200px] bg-black text-white flex items-center justify-center present-cards">Adivinhe o filme (frame)</div>
                        )}
                        {count == 6 && (
                            <div className="answer w-[150px] h-[200px] bg-black text-white flex items-center justify-center present-cards">Anime ou não?</div>
                        )}
                        {count == 7 && (
                            <div className="answer w-[150px] h-[200px] bg-black text-white flex items-center justify-center present-cards">Franquias de terror</div>
                        )}
                        {count == 8 && (
                            <div className="answer w-[150px] h-[200px] bg-black text-white flex items-center justify-center present-cards">Curiosidades Aleatórias</div>
                        )}
                        {count == 9 && (
                            <div className="answer w-[150px] h-[200px] bg-black text-white flex items-center justify-center present-cards">Adivinhe o Filme</div>
                        )}
                        {count == 10 && (
                            <div className="answer w-[150px] h-[200px] bg-black text-white flex items-center justify-center present-cards">Adivinhe o Filme</div>
                        )}
                    </div>
                </div>
            </div>
            </div>
        </div>
    );
}

export default App;
