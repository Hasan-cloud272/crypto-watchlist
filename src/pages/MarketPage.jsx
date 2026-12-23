import { useMemo } from "react";
import { useCoins, SORT_OPTIONS } from "../hooks/useCoins";
import SearchBar from "../components/SearchBar";
import SortSelect from "../components/SortSelect";
import CoinTable from "../components/CoinTable";
import CoinTableSkeleton from "../components/CoinTableSkeleton";
import ErrorMessage from "../components/ErrorMessage";
import MarketOverview from "../components/MarketOverview";
import ThemeToggle from "../components/ThemeToggle";
import OceanBackground from "../components/OceanBackground";
import { summarizeCoins } from "../utils/summarizeCoins";
import styles from "./MarketPage.module.css";

const SORT_VALUES = new Set(SORT_OPTIONS.map((option) => option.value));

export default function MarketPage({ theme, onToggleTheme, onBack }) {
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
      <OceanBackground variant="market" />
      <main className={styles.container}>
        <header className={styles.header}>
          <div>
            <button className={styles.back} type="button" onClick={onBack}>
              На главную
            </button>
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
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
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
