import { Link } from "react-router-dom";
import "../css/Arcade.css";
import "../css/Books.css";

const books = [
    {
        title: "Clean Code",
        author: "Robert C. Martin",
        note: "A practical guide to writing readable, maintainable code: meaningful names, small functions, and a clean structure.",
        cover: "/cleancode.jpg",
        pdf: "/Books/clean-code.pdf",
    },
    {
        title: "JavaScript Design Patterns",
        author: "Addy Osmani",
        note: "Classic design patterns explained for JavaScript, with practical examples for building scalable, maintainable apps.",
        cover: "/designpattern.jpg",
        pdf: "/Books/design-patterns-developers-.pdf",
    },
    {
        title: "الفيل الأزرق",
        author: "Ahmed Mourad",
        note: "A mysterious journey into the world of psychology, secrets, and suspense, where reality and imagination collide.",
        cover: "/الفيل الازرق.jpg",
        pdf: "/Books/الفيل الازرق.pdf",
    },
];

const Books = () => {
    return (
        <main className="arcade position-relative min-vh-100 overflow-hidden px-3 pb-5">
            <div className="arcade-inner container position-relative z-1">
                <header className="arcade-header text-center mb-5">
                    <p className="arcade-eyebrow arcade-muted text-uppercase fw-semibold mb-4">Library</p>
                    <h1 className="arcade-title mb-3">
                        Books I'm <span className="arcade-accent">Reading</span>
                    </h1>
                    <p className="arcade-sub arcade-muted mx-auto mb-4">
                        A small shelf of the books I read.
                    </p>
                    <Link to="/" className="btn arcade-btn rounded-pill fw-semibold px-4 py-3">
                        <span aria-hidden="true">←</span> Back to home
                    </Link>
                </header>

                <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 justify-content-center">
                    {books.map((book, i) => (
                        <div className="col" key={book.title}>
                            <article
                                className="arcade-card is-playable d-flex flex-column align-items-center text-center h-100 p-4 rounded-4"
                                style={{ "--i": i }}
                            >
                                {book.cover ? (
                                    <img
                                        className="book-cover object-fit-cover rounded-3"
                                        src={book.cover}
                                        alt={`${book.title} cover`}
                                    />
                                ) : (
                                    <div className="book-cover book-cover--empty d-flex align-items-center justify-content-center rounded-3 text-white">
                                        Coming soon
                                    </div>
                                )}

                                <h2 className="arcade-card-title h5 fw-bold mt-3 mb-1">{book.title}</h2>
                                <p className="small arcade-muted mb-2">{book.author}</p>
                                {book.note && <p className="arcade-muted small mb-4">{book.note}</p>}

                                {book.pdf && (
                                    <a
                                        href={book.pdf}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="arcade-play mt-auto rounded-pill px-3 py-2 small fw-semibold text-white text-decoration-none"
                                    >
                                        Read book <span aria-hidden="true">↗</span>
                                    </a>
                                )}
                            </article>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
};

export default Books;