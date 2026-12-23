import { memo } from "react";
import { formatPrice, formatPercent, formatMarketCap } from "../utils/formatters";
import { usePriceFlash } from "../hooks/usePriceFlash";
import CoinIcon from "./CoinIcon";
import styles from "./CoinRow.module.css";


function CoinRow({ coin, isFavorite, onToggleFavorite, eagerIcon = false }) {
  const flash = usePriceFlash(coin.current_price);
  const change = coin.price_change_percentage_24h;
  const changeClass = change > 0 ? styles.positive : change < 0 ? styles.negative : "";

  return (
    <tr>
      <td>
        <button
          className={isFavorite ? `${styles.star} ${styles.starOn}` : styles.star}
          type="button"
          onClick={() => onToggleFavorite(coin.id)}
          aria-label={
            isFavorite
              ? `Убрать ${coin.name} из избранного`
              : `Добавить ${coin.name} в избранное`
          }
          aria-pressed={isFavorite}
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </td>
      <td>
        <div className={styles.coin}>
          <CoinIcon src={coin.image} symbol={coin.symbol} eager={eagerIcon} />
          <span className={styles.name}>{coin.name}</span>
          <span className={styles.symbol}>{coin.symbol.toUpperCase()}</span>
        </div>
      </td>
      <td className={styles.number}>
        <span className={styles.metricLabel}>Цена</span>
        <span
          key={flash?.count}
          className={flash ? styles[flash.direction] : undefined}
        >
          {formatPrice(coin.current_price)}
        </span>
      </td>
      <td className={styles.number}>
        <span className={styles.metricLabel}>24ч</span>
        <span className={`${styles.badge} ${changeClass}`.trim()}>
          {formatPercent(change)}
        </span>
      </td>
      <td className={styles.number}>
        <span className={styles.metricLabel}>Капитализация</span>
        <span>{formatMarketCap(coin.market_cap)}</span>
      </td>
    </tr>
  );
}

export default memo(CoinRow);