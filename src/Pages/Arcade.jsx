import { Link } from "react-router-dom";
import "../css/Arcade.css";

const games = [
    {
        icon: "📜",
        title: "Programming Proverbs",
        description: "Developer proverbs on flip cards. Tap to reveal what each one means.",
        to: "/arcade/proverbs",
    },
    {
        icon: "⭕",
        title: "Tic Tac Toe",
        description: "Three in a row wins. Play against the computer or a friend.",
        to: "/arcade/tic-tac-toe",
    },
    {
        icon: "{ }",
        title: "JSON Formatter",
        description: "Format, validate, and minify JSON on the fly.",
        to: "/arcade/json-formatter",
        badge: "Tool",
        cta: "Open",
    },
    {
        icon: "⌨️",
        title: "Typing Speed",
        description: "Test your words per minute.",
    },
];

const Arcade = () => {
    return (
        <main className="arcade position-relative min-vh-100 overflow-hidden px-3 pb-5">
            <div className="arcade-inner container position-relative z-1">
                <header className="arcade-header text-center mb-5">
                    <p className="arcade-eyebrow arcade-muted text-uppercase fw-semibold mb-4">Arcade</p>
                    <h1 className="arcade-title mb-3">
                        Take a break, <span className="arcade-accent">play a game</span>
                    </h1>
                    <p className="arcade-sub arcade-muted mx-auto mb-4">
                        A fun collection of mini-games to challenge yourself,
                        test your skills, and enjoy. Pick a game and let the fun begin!
                    </p>

                    <div className="d-flex flex-column flex-sm-row justify-content-center align-items-center gap-3">
                        <Link to="/" className="btn arcade-btn rounded-pill fw-semibold px-4 py-3">
                            <span aria-hidden="true">←</span> Back to home
                        </Link>
                        <a href="#games" className="btn arcade-btn rounded-pill fw-semibold px-4 py-3">
                            Browse games <span aria-hidden="true">↓</span>
                        </a>
                    </div>
                </header>

                <section id="games" className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3">
                    {games.map((game, index) => {
                        const playable = Boolean(game.to);
                        const Tag = playable ? Link : "article";

                        return (
                            <div className="col" key={game.title}>
                                <Tag
                                    {...(playable ? { to: game.to } : {})}
                                    className={`arcade-card d-flex flex-column h-100 p-4 rounded-4 text-decoration-none text-reset ${playable ? "is-playable" : ""}`}
                                    style={{ "--i": index }}
                                >
                                    <div className="d-flex align-items-center justify-content-between">
                                        <span className="arcade-icon d-flex align-items-center justify-content-center rounded-4 fs-4" aria-hidden="true">
                                            {game.icon}
                                        </span>
                                        <span className={`badge rounded-pill arcade-badge ${playable ? "" : "arcade-badge--soon"}`}>
                                            {game.badge ?? (playable ? "Playable" : "Coming soon")}
                                        </span>
                                    </div>

                                    <h2 className="arcade-card-title h5 fw-bold mt-3 mb-2">{game.title}</h2>
                                    <p className="arcade-muted small mb-4">{game.description}</p>

                                    {playable && (
                                        <span className="arcade-play align-self-start mt-auto rounded-pill px-3 py-2 small fw-semibold text-white">
                                            {game.cta ?? "Play"} <span aria-hidden="true">→</span>
                                        </span>
                                    )}
                                </Tag>
                            </div>
                        );
                    })}
                </section>

                <p className="arcade-muted text-center fw-medium mt-5 mb-0">
                    A little fun between lines of code.
                </p>
            </div>
        </main>
    );
};

export default Arcade;