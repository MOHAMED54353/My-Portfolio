import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../css/Arcade.css";
import "../css/TicTacToe.css";

const LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
];

const getWinner = (board) => {
    for (const line of LINES) {
        const [a, b, c] = line;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return { player: board[a], line };
        }
    }
    return null;
};

const pickComputerMove = (board) => {
    const empty = board.map((v, i) => (v ? null : i)).filter((i) => i !== null);
    const findWinning = (p) =>
        empty.find((i) => getWinner(board.map((v, j) => (j === i ? p : v))));

    return (
        findWinning("O") ??
        findWinning("X") ??
        (board[4] ? null : 4) ??
        empty[Math.floor(Math.random() * empty.length)]
    );
};

const TicTacToe = () => {
    const [board, setBoard] = useState(Array(9).fill(null));
    const [xTurn, setXTurn] = useState(true);
    const [mode, setMode] = useState("cpu"); // "cpu" | "two"
    const [scores, setScores] = useState({ X: 0, O: 0, draw: 0 });

    const player = xTurn ? "X" : "O";
    const result = getWinner(board);
    const isDraw = !result && board.every(Boolean);
    const gameOver = Boolean(result) || isDraw;
    const cpuTurn = mode === "cpu" && !xTurn && !gameOver;

    const play = (i) => {
        if (board[i] || gameOver) return;

        const next = [...board];
        next[i] = player;
        setBoard(next);
        setXTurn(!xTurn);

        const win = getWinner(next);
        if (win) setScores((s) => ({ ...s, [win.player]: s[win.player] + 1 }));
        else if (next.every(Boolean)) setScores((s) => ({ ...s, draw: s.draw + 1 }));
    };

    const reset = () => {
        setBoard(Array(9).fill(null));
        setXTurn(true);
    };

    const changeMode = (m) => {
        setMode(m);
        setScores({ X: 0, O: 0, draw: 0 });
        reset();
    };

    useEffect(() => {
        if (!cpuTurn) return;
        const timer = setTimeout(() => play(pickComputerMove(board)), 500);
        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [cpuTurn, board]);

    const cpu = mode === "cpu";
    let status = `${player}'s turn`;
    if (cpu && !gameOver) status = xTurn ? "Your turn (X)" : "Computer is thinking…";
    if (isDraw) status = "It's a draw";
    if (result) {
        status = cpu
            ? result.player === "X" ? "You win!" : "Computer wins"
            : `${result.player} wins!`;
    }

    const labels = cpu
        ? ["You (X)", "Computer (O)", "Draws"]
        : ["Player X", "Player O", "Draws"];
    const values = [scores.X, scores.O, scores.draw];

    const modes = [
        { key: "cpu", label: "vs Computer" },
        { key: "two", label: "2 Players" },
    ];

    return (
        <main className="arcade position-relative min-vh-100 overflow-hidden px-3 pb-5">
            <div className="arcade-inner container position-relative z-1">
                <header className="arcade-header text-center mb-5">
                    <p className="arcade-eyebrow arcade-muted text-uppercase fw-semibold mb-4">Arcade</p>
                    <h1 className="arcade-title mb-3">
                        Tic Tac <span className="arcade-accent">Toe</span>
                    </h1>
                    <p className="arcade-sub arcade-muted mx-auto mb-4" dir="rtl">
                        الفوز بثلاثة رموز متتالية! العب ضد صديقك أو واجه الكمبيوتر، لكن خلي بالك… الكمبيوتر مش سهل!
                    </p>
                    <Link to="/arcade" className="btn arcade-btn rounded-pill fw-semibold px-4 py-3">
                        <span aria-hidden="true">←</span> Back to Arcade
                    </Link>
                </header>

                <div className="arcade-card ttt-card p-4 rounded-4 mx-auto">
                    <div className="d-flex justify-content-center gap-2 mb-4">
                        {modes.map((m) => (
                            <button
                                key={m.key}
                                type="button"
                                className={`btn ttt-mode rounded-pill btn-sm px-3 py-2 fw-semibold ${mode === m.key ? "active" : ""}`}
                                onClick={() => changeMode(m.key)}
                            >
                                {m.label}
                            </button>
                        ))}
                    </div>

                    <div className="d-flex justify-content-around text-center mb-3">
                        {labels.map((label, i) => (
                            <div key={label}>
                                <div className="small arcade-muted">{label}</div>
                                <div className="fs-4 fw-bold">{values[i]}</div>
                            </div>
                        ))}
                    </div>

                    <p className="text-center fw-bold fs-5 mb-3">{status}</p>

                    <div className="row row-cols-3 g-2">
                        {board.map((cell, i) => (
                            <div className="col" key={i}>
                                <button
                                    type="button"
                                    className={`ttt-cell ratio ratio-1x1 rounded-4 ${cell === "X" ? "x" : ""} ${result?.line.includes(i) ? "is-win" : ""}`}
                                    onClick={() => play(i)}
                                    disabled={Boolean(cell) || gameOver || cpuTurn}
                                    aria-label={`Cell ${i + 1}${cell ? `, ${cell}` : ""}`}
                                >
                                    <span className="d-flex align-items-center justify-content-center">{cell}</span>
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-4">
                        <button type="button" className="btn arcade-btn rounded-pill fw-semibold px-4 py-2" onClick={reset}>
                            Restart <span aria-hidden="true">↻</span>
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default TicTacToe;