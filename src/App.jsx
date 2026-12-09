import { useCoins, SORT_OPTIONS } from "./hooks/useCoins";
import SearchBar from "./components/SearchBar";
import SortSelect from "./components/SortSelect";
import CoinTable from "./components/CoinTable";
import CoinTableSkeleton from "./components/CoinTableSkeleton";
import ErrorMessage from "./components/ErrorMessage";
import styles from "./App.module.css";
import { useTheme } from "./hooks/useTheme";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const { theme, toggleTheme } = useTheme();

  const {
    coins,
    isLoading,
    error,
    refetch,
    search,
    setSearch,
    sortBy,
    setSortBy,
    favorites,
    toggleFavorite,
    showFavoritesOnly,
    setShowFavoritesOnly,
  } = useCoins();

  let content;
  if (isLoading) {
  content = <CoinTableSkeleton />;
  } else if (error) {
    content = <ErrorMessage message={error.message} onRetry={refetch} />;
  } else {
    content = (
      <CoinTable
        coins={coins}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        showFavoritesOnly={showFavoritesOnly}
      />
    );
  }

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Crypto Watchlist</h1>
          <p className={styles.subtitle}>Топ-50 монет по капитализации</p>
        </div>
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </header>

      <div className={styles.controls}>
        <div className={styles.search}>
          <SearchBar value={search} onChange={setSearch} />
        </div>
        <div className={styles.sort}>
          <SortSelect
            value={sortBy}
            onChange={setSortBy}
            options={SORT_OPTIONS}
          />
        </div>
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={showFavoritesOnly}
            onChange={(e) => setShowFavoritesOnly(e.target.checked)}
          />
          Только избранное
        </label>
      </div>

      {content}

      <footer className={styles.footer}>
        Данные: <a href="https://www.coingecko.com" target="_blank" rel="noreferrer">CoinGecko</a>
      </footer>
    </main>
  );
}

export default App;