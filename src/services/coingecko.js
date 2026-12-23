import { parseCoins } from "./parseCoins";

const BASE_URL = "https://api.coingecko.com/api/v3";
const REQUEST_TIMEOUT_MS = 12_000;

export async function fetchTopCoins({
  currency = "usd",
  perPage = 50,
  signal,
} = {}) {
  const params = new URLSearchParams({
    vs_currency: currency,
    order: "market_cap_desc",
    per_page: String(perPage),
    page: "1",
    sparkline: "false",
  });

  const timeout = new AbortController();
  const timer = setTimeout(() => timeout.abort(), REQUEST_TIMEOUT_MS);
  const onAbort = () => timeout.abort();
  signal?.addEventListener("abort", onAbort);

  let response;
  try {
    response = await fetch(`${BASE_URL}/coins/markets?${params}`, {
      signal: timeout.signal,
    });
  } catch (error) {
    if (signal?.aborted) {
      throw new DOMException("Aborted", "AbortError");
    }
    if (error.name === "AbortError") {
      throw new Error("Сервер не ответил вовремя. Попробуй снова.", {
        cause: error,
      });
    }
    throw error;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", onAbort);
  }

  if (signal?.aborted) {
    throw new DOMException("Aborted", "AbortError");
  }

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error("Слишком много запросов. Подожди минуту и попробуй снова.");
    }
    throw new Error(`Ошибка API: ${response.status}`);
  }

  return parseCoins(await response.json());
}
