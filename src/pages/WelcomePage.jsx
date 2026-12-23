import { useEffect, useMemo, useState } from "react";
import OceanBackground from "../components/OceanBackground";
import ThemeToggle from "../components/ThemeToggle";
import styles from "./WelcomePage.module.css";

const TITLE = "Здесь видно движение рынка";
const TYPE_MS = 92;
const CARD_STAGGER_S = 0.28;

const HIGHLIGHTS = [
  {
    title: "Топ-50 монет",
    text: "Цена, изменение за 24 часа и капитализация в одном списке.",
  },
  {
    title: "Поиск и избранное",
    text: "Быстро находи нужную монету и сохраняй её в избранное.",
  },
  {
    title: "Удобно везде",
    text: "Список читается и на компьютере, и на телефоне без лишнего свайпа.",
  },
];

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function WelcomePage({ theme, onToggleTheme, onOpenMarket }) {
  const reduceMotion = useMemo(() => prefersReducedMotion(), []);
  const [typedCount, setTypedCount] = useState(reduceMotion ? TITLE.length : 0);
  const [phase, setPhase] = useState(reduceMotion ? "ready" : "title");

  useEffect(() => {
    if (reduceMotion || phase !== "title") return undefined;

    let frameId = 0;
    let lastTs = 0;
    let count = 0;

    const step = (timestamp) => {
      if (lastTs === 0) {
        lastTs = timestamp;
      }

      if (timestamp - lastTs >= TYPE_MS) {
        lastTs = timestamp;
        count += 1;
        setTypedCount(count);
        if (count >= TITLE.length) {
          return;
        }
      }

      frameId = window.requestAnimationFrame(step);
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [phase, reduceMotion]);

  useEffect(() => {
    if (reduceMotion) return undefined;

    if (phase === "title" && typedCount >= TITLE.length) {
      const timer = window.setTimeout(() => setPhase("lead"), 360);
      return () => window.clearTimeout(timer);
    }

    if (phase === "lead") {
      const timer = window.setTimeout(() => setPhase("cta"), 780);
      return () => window.clearTimeout(timer);
    }

    if (phase === "cta") {
      const timer = window.setTimeout(() => setPhase("cards"), 860);
      return () => window.clearTimeout(timer);
    }

    if (phase === "cards") {
      const timer = window.setTimeout(() => setPhase("ready"), 1700);
      return () => window.clearTimeout(timer);
    }

    return undefined;
  }, [phase, reduceMotion, typedCount]);

  const showLead = phase !== "title";
  const showCta = phase === "cta" || phase === "cards" || phase === "ready";
  const showCards = phase === "cards" || phase === "ready";
  const isTyping = phase === "title" && typedCount < TITLE.length;

  return (
    <div className={styles.page}>
      <OceanBackground variant="welcome" />
      <header className={styles.topbar}>
        <p className={styles.brand}>Crypto Watchlist</p>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </header>

      <main className={styles.hero}>
        <p className={styles.kicker}>Живые котировки</p>
        <h1 className={styles.title} aria-label={TITLE}>
          <span className={styles.titleGhost} aria-hidden="true">
            {TITLE}
          </span>
          <span className={styles.titleLive} aria-hidden="true">
            {TITLE.slice(0, typedCount)
              .split("")
              .map((char, index) => (
                <span className={styles.typedChar} key={`${index}-${char}`}>
                  {char}
                </span>
              ))}
            {isTyping ? <span className={styles.caret} /> : null}
          </span>
        </h1>
        <p className={`${styles.lead} ${showLead ? styles.leadIn : styles.wait}`}>
          Спокойный обзор топ-50 криптовалют: цены, рост за сутки и капитализация
          без лишнего шума.
        </p>
        <button
          className={`${styles.cta} ${showCta ? styles.ctaIn : styles.wait}`}
          type="button"
          onClick={onOpenMarket}
          disabled={!showCta}
        >
          Просмотр
        </button>
        <p className={`${styles.note} ${showCta ? styles.leadIn : styles.wait}`}>
          Данные обновляются каждую минуту
        </p>

        <ul className={styles.highlights}>
          {HIGHLIGHTS.map((item, index) => (
            <li
              key={item.title}
              className={`${styles.card} ${showCards ? styles.cardIn : styles.wait}`}
              style={{ "--card-delay": `${index * CARD_STAGGER_S}s` }}
            >
              <h2 className={styles.cardTitle}>{item.title}</h2>
              <p className={styles.cardText}>{item.text}</p>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
