import { formatMarketCap, formatPercent } from "../utils/formatters";
import styles from "./MarketOverview.module.css";

function MarketOverview({ summary, updatedAt }) {
  if (!summary) return null;

  const change = summary.leaderChange;
  const changeClass =
    change > 0 ? styles.positive : change < 0 ? styles.negative : "";

  return (
    <section className={styles.grid} aria-label="Сводка по списку">
      <article className={styles.card}>
        <p className={styles.label}>Монет в списке</p>
        <p className={styles.value}>{summary.count}</p>
      </article>
      <article className={styles.card}>
        <p className={styles.label}>Капитализация списка</p>
        <p className={styles.value}>{formatMarketCap(summary.marketCap)}</p>
      </article>
      <article className={styles.card}>
        <p className={styles.label}>Лидер за 24ч</p>
        <p className={styles.value}>
          {summary.leaderName}
          <span className={changeClass}> {formatPercent(change)}</span>
        </p>
      </article>
      <p className={styles.updated} aria-live="polite">
        <span className={styles.pulse} aria-hidden="true" />
        {updatedAt
          ? `Обновлено в ${updatedAt.toLocaleTimeString("ru-RU", {
              hour: "2-digit",
              minute: "2-digit",
            })}`
          : "Ждём данные"}
      </p>
    </section>
  );
}

export default MarketOverview;
