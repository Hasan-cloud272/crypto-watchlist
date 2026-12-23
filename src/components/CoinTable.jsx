import CoinRow from "./CoinRow";
import styles from "./CoinTable.module.css";

function CoinTable({ coins, favorites, onToggleFavorite, showFavoritesOnly }) {
  if (coins.length === 0) {
    const isFavoritesEmpty = showFavoritesOnly && favorites.length === 0;

    return (
      <p className={styles.empty} role="status">
        {isFavoritesEmpty ? "В избранном пока пусто" : "Ничего не найдено"}
      </p>
    );
  }

  return (
    <div className={styles.scroll}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col" aria-label="Избранное" />
            <th scope="col">Монета</th>
            <th scope="col" className={styles.number}>Цена</th>
            <th scope="col" className={styles.number}>24ч</th>
            <th scope="col" className={styles.number}>Капитализация</th>
          </tr>
        </thead>
        <tbody>
          {coins.map((coin, index) => (
            <CoinRow
              key={coin.id}
              coin={coin}
              eagerIcon={index < 8}
              isFavorite={favorites.includes(coin.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CoinTable;