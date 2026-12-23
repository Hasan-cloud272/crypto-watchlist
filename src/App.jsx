import { useMemo } from "react";
import { useCoins, SORT_OPTIONS } from "./hooks/useCoins";
import SearchBar from "./components/SearchBar";
import SortSelect from "./components/SortSelect";
import CoinTable from "./components/CoinTable";
import CoinTableSkeleton from "./components/CoinTableSkeleton";
import ErrorMessage from "./components/ErrorMessage";
import MarketOverview from "./components/MarketOverview";
import styles from "./App.module.css";
import { useTheme } from "./hooks/useTheme";
import ThemeToggle from "./components/ThemeToggle";
import { summarizeCoins } from "./utils/summarizeCoins";

const SORT_VALUES = new Set(SORT_OPTIONS.map((option) => option.value));

function Wave({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 2880 320"
      preserveAspectRatio="none"
      focusable="false"
    >
      <path d="M0,150 C240,250 480,50 720,150 C960,250 1200,50 1440,150 C1680,250 1920,50 2160,150 C2400,250 2640,50 2880,150 L2880,320 L0,320 Z" />
    </svg>
  );
}

function App() {
  const { theme, toggleTheme } = useTheme();

  const {
    coins,
    isLoading,
    error,
    refetch,
    refresh,
    updatedAt,
    search,
    setSearch,
    sortBy,
    setSortBy,
    favorites,
    toggleFavorite,
    showFavoritesOnly,
    setShowFavoritesOnly,
  } = useCoins();

  const summary = useMemo(() => summarizeCoins(coins), [coins]);

  let content;
  if (isLoading) {
    content = <CoinTableSkeleton />;
  } else if (error) {
    content = <ErrorMessage message={error.message} onRetry={refetch} />;
  } else {
    content = (
      <>
        <MarketOverview summary={summary} updatedAt={updatedAt} />
        <CoinTable
          coins={coins}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          showFavoritesOnly={showFavoritesOnly}
        />
      </>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.waves} aria-hidden="true">
        <Wave className={`${styles.wave} ${styles.waveBack}`} />
        <Wave className={`${styles.wave} ${styles.waveHigh}`} />
        <Wave className={`${styles.wave} ${styles.waveMid}`} />
        <Wave className={`${styles.wave} ${styles.waveFront}`} />
      </div>
      <main className={styles.container}>
        <header className={styles.header}>
          <div>
            <p className={styles.kicker}>Живые котировки</p>
            <h1 className={styles.title}>Crypto Watchlist</h1>
            <p className={styles.subtitle}>Топ-50 монет по капитализации</p>
          </div>
          <div className={styles.headerActions}>
            <button
              className={styles.refresh}
              type="button"
              onClick={refresh}
              disabled={isLoading}
            >
              Обновить
            </button>
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
          </div>
        </header>

        <div className={styles.controls}>
          <div className={styles.search}>
            <label className={styles.srOnly} htmlFor="coin-search">
              Поиск монеты
            </label>
            <SearchBar value={search} onChange={setSearch} />
          </div>
          <div className={styles.sort}>
            <label className={styles.srOnly} htmlFor="coin-sort">
              Сортировка
            </label>
            <SortSelect
              id="coin-sort"
              value={sortBy}
              onChange={(value) => {
                if (SORT_VALUES.has(value)) setSortBy(value);
              }}
              options={SORT_OPTIONS}
            />
          </div>
          <label className={styles.checkbox}>
            <input
              type="checkbox"
              checked={showFavoritesOnly}
              onChange={(event) => setShowFavoritesOnly(event.target.checked)}
            />
            Только избранное
          </label>
        </div>

        {content}

        <footer className={styles.footer}>
          Данные:{" "}
          <a href="https://www.coingecko.com" target="_blank" rel="noreferrer">
            CoinGecko
          </a>
        </footer>
      </main>
    </div>
  );
}

export default App;
