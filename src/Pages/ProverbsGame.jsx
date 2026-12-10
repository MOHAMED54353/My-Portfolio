import { Link } from "react-router-dom";
import "../css/Arcade.css";
import "../css/ProverbsGame.css";

const steps = [
    { icon: "1", title: "اقرا المثل", text: "كل كارت فيه مثل شعبي معروف بنسخة برمجية." },
    { icon: "2", title: "افهم المعنى", text: "شرح بسيط لفكرة المثل وهو عايز يقول إيه." },
    { icon: "3", title: "شوفه في الشغل", text: "موقف حقيقي من يوميات أي مطوّر بيوضّح المثل." },
];

const proverbs = [
    {
        text: "الباج اللي يجيلك منه الريح، اعمله Debug واستريح.",
        meaning: "ما تسيبش الباج يعذّبك. اتعامل معاه أول ما يظهر وهتريّح نفسك وتريّح اللي بعدك.",
        example: "باج صغير في الـ validation سبته أسبوع، وفي يوم التسليم بقى هو سبب تأخير المشروع كله.",
        origin: "الباب اللي يجيلك منه الريح، سدّه واستريح",
    },
    {
        text: "إدّي الواجهة لمطوّرها.",
        meaning: "اللي بيفهم تفاصيل المسافات والألوان والـ responsive هو أحق بالـ UI، لأن الواجهة أول حاجة المستخدم بيشوفها.",
        example: "الصفحة اتعملت بسرعة من غير اهتمام بالتفاصيل، وأول ما اتفتحت على الموبايل اتكسرت.",
        origin: "إدّي العيش لخبّازه",
    },
    {
        text: "الوقاية خير من العلاج، والـ Backup خير من الندم.",
        meaning: "قبل أي تعديل كبير أو عملية خطيرة على Git، اتأكد إن عندك نسخة احتياطية أو Branch ترجعله لو حصلت مشكلة.",
        example: "عملت تغييرات كبيرة على المشروع وعملت Reset من غير ما تحفظ شغلك، واكتشفت إن مفيش طريقة ترجّع بيها الكود.",
        origin: "الوقاية خير من العلاج",
    },
    {
        text: "جت الحزينة تفرح، لقت الـ Build بيقع.",
        meaning: "مفيش فرحة بتكمل للمطور، خصوصًا لما تخلص شغل المشروع وتكتشف إن الـ Build فيه Errors.",
        example: "خلصت كل الـ Features وكنت مستعد تعمل Deploy، لكن الـ Build فشل بسبب Error في ملف مكنتش لمسته.",
        origin: "جت الحزينة تفرح، ما لقتش مطرح",
    },
    {
        text: "اللي يزرع Bug يحصد Errors.",
        meaning: "أي خطأ صغير تسيبه في الكود ممكن يسبب مشاكل أكبر بعدين، فالأفضل تصلحه بدري.",
        example: "تجاهلت Warning في البداية، وبعد شوية بقى سبب في سلسلة Errors عطلت المشروع كله.",
        origin: "اللي يزرع يحصد",
    },
    {
        text: "اسأل مجرّب ولا تسأل ChatGPT.",
        meaning: "الـ AI مفيد، بس خبرة اللي اشتغل على المشكلة فعلاً بتفرق. راجع أي إجابة قبل ما تنسخها.",
        example: "ChatGPT اقترح مكتبة قديمة، وزميلك اللي جرّبها قالك تبعد عنها قبل ما تضيّع يوم كامل.",
        origin: "اسأل مجرّب ولا تسأل طبيب",
    },
    {
        text: "امشي عدل يحتار الـ Bug فيك.",
        meaning: "كود نضيف ومنظّم بخطوات واضحة، والباج بيلاقي صعوبة يلاقي مكان يستخبّى فيه.",
        example: "أسماء متغيرات واضحة ودوال صغيرة خلّت زميلك يلاقي المشكلة في دقايق مش ساعات.",
        origin: "امشي عدل يحتار عدوّك فيك",
    },
    {
        text: "الـ Backup قبل الـ Push، والندامة بعد الـ Crash.",
        meaning: "خد نسخة احتياطية قبل أي تغيير كبير، لأن الندم بعد ما كل حاجة تقع مش بيفيد.",
        example: "عملت force push على الـ main من غير فرع احتياطي، وشغل يومين راح.",
        origin: "العجلة من الندامة وفي التأني السلامة",
    },
];

const ProverbsGame = () => {
    return (
        <main className="arcade pp-page position-relative min-vh-100 overflow-hidden px-3 pb-5" dir="rtl">
            <div className="arcade-inner container position-relative z-1">
                <header className="arcade-header text-center mb-5">
                    <p className="arcade-eyebrow arcade-muted text-uppercase fw-semibold mb-4">Arcade</p>
                    <h1 className="arcade-title mb-3">
                        أمثال <span className="arcade-accent">برمجية</span>
                    </h1>
                    <p className="arcade-sub arcade-muted mx-auto mb-4">
                        مجموعة من الأمثال الشعبية المصرية اتعملها نسخة برمجية، بنكهة اللي
                        بيشتغل على الكود كل يوم. اقرا المثل، افهم معناه، وشوف بيحصل في
                        شغلنا إزاي.
                    </p>
                    <Link to="/arcade" className="btn arcade-btn rounded-pill fw-semibold px-4 py-3">
                        <span aria-hidden="true">→</span> الرجوع للـ Arcade
                    </Link>
                </header>

                <ul className="row row-cols-1 row-cols-md-3 g-3 list-unstyled mb-5 p-0">
                    {steps.map((s) => (
                        <li className="col" key={s.title}>
                            <div className="pp-panel d-flex gap-3 h-100 p-3 rounded-4">
                                <span className="pp-step-icon d-flex align-items-center justify-content-center flex-shrink-0 rounded-3" aria-hidden="true">
                                    {s.icon}
                                </span>
                                <div>
                                    <strong className="pp-heading d-block">{s.title}</strong>
                                    <span className="small arcade-muted">{s.text}</span>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>

                <section className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3">
                    {proverbs.map((p, index) => (
                        <div className="col" key={p.text}>
                            <article
                                className="arcade-card is-playable d-flex flex-column gap-3 h-100 p-4 rounded-4"
                                style={{ "--i": index }}
                            >
                                <div>
                                    <span className="pp-label d-block small fw-bold mb-1">المثل</span>
                                    <p className="pp-heading fs-5 fw-bold lh-lg mb-0">{p.text}</p>
                                </div>

                                <hr className="pp-divider m-0" />

                                <div>
                                    <span className="pp-label d-block small fw-bold mb-1">المعنى</span>
                                    <p className="arcade-muted fw-semibold lh-lg mb-0">{p.meaning}</p>
                                </div>

                                <div className="pp-example mt-auto p-3 rounded-4">
                                    <span className="pp-label d-block small fw-bold mb-1">في الشغل</span>
                                    <p className="small fw-semibold lh-lg mb-0">{p.example}</p>
                                </div>

                                {p.origin && (
                                    <p className="small arcade-muted mb-0">مستوحى من: {p.origin}</p>
                                )}
                            </article>
                        </div>
                    ))}
                </section>

                <section className="pp-suggest text-center rounded-4 mt-5 px-4 py-4">
                    <h2 className="pp-heading h5 fw-bold">عندك مثل برمجي؟</h2>
                    <p className="arcade-muted">ابعتهولي وممكن يتضاف للمجموعة.</p>
                    <a href="mailto:medooomodey78@gmail.com" className="btn arcade-btn rounded-pill fw-semibold px-4 py-2">
                        اقترح مثل
                    </a>
                </section>
            </div>
        </main>
    );
};

export default ProverbsGame;