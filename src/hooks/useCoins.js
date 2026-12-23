import { useState, useMemo, useCallback } from "react";
import { useFetch } from "./useFetch";
import { useDebounce } from "./useDebounce";
import { useLocalStorage } from "./useLocalStorage";
import { useInterval } from "./useInterval";
import { fetchTopCoins } from "../services/coingecko";
import { sanitizeFavoriteIds } from "../utils/favorites";

const loadCoins = (signal) => fetchTopCoins({ signal });
const AUTO_REFRESH_MS = 60_000;

export const SORT_OPTIONS = [
  { value: "market-cap", label: "По капитализации" },
  { value: "price-desc", label: "Цена: по убыванию" },
  { value: "price-asc", label: "Цена: по возрастанию" },
  { value: "change-desc", label: "Рост за 24ч" },
  { value: "change-asc", label: "Падение за 24ч" },
];

const SORTERS = {
  "price-desc": (a, b) => b.current_price - a.current_price,
  "price-asc": (a, b) => a.current_price - b.current_price,
  "change-desc": (a, b) =>
    (b.price_change_percentage_24h ?? 0) - (a.price_change_percentage_24h ?? 0),
  "change-asc": (a, b) =>
    (a.price_change_percentage_24h ?? 0) - (b.price_change_percentage_24h ?? 0),
};

export function useCoins() {
  const { data, error, isLoading, updatedAt, refetch, refresh } = useFetch(loadCoins);
  useInterval(refresh, AUTO_REFRESH_MS);

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("market-cap");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [storedFavorites, setFavorites] = useLocalStorage("favorites", []);
  const favorites = useMemo(
    () => sanitizeFavoriteIds(storedFavorites),
    [storedFavorites]
  );
  const debouncedSearch = useDebounce(search, 300);

  const toggleFavorite = useCallback(
    (id) => {
      if (typeof id !== "string") return;
      setFavorites((prev) => {
        const current = sanitizeFavoriteIds(prev);
        return current.includes(id)
          ? current.filter((favoriteId) => favoriteId !== id)
          : [...current, id];
      });
    },
    [setFavorites]
  );

  const coins = useMemo(() => {
    if (!data) return [];

    const query = debouncedSearch.trim().toLowerCase().slice(0, 64);

    let result = data.filter((coin) => {
      if (showFavoritesOnly && !favorites.includes(coin.id)) return false;
      if (!query) return true;
      return (
        coin.name.toLowerCase().includes(query) ||
        coin.symbol.toLowerCase().includes(query)
      );
    });

    const sorter = SORTERS[sortBy];
    if (sorter) result = [...result].sort(sorter);

    return result;
  }, [data, debouncedSearch, sortBy, showFavoritesOnly, favorites]);

  return {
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
  };
}