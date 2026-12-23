const MAX_COINS = 50;
const MAX_ID_LENGTH = 80;
const MAX_NAME_LENGTH = 80;
const MAX_SYMBOL_LENGTH = 20;

function isFiniteNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}

function readText(value, maxLength) {
  if (typeof value !== "string") return null;
  const text = value.trim();
  if (!text || text.length > maxLength) return null;
  return text;
}

function parseCoin(item) {
  if (!item || typeof item !== "object") return null;

  const id = readText(item.id, MAX_ID_LENGTH);
  const name = readText(item.name, MAX_NAME_LENGTH);
  const symbol = readText(item.symbol, MAX_SYMBOL_LENGTH);
  if (!id || !name || !symbol) return null;
  if (!isFiniteNumber(item.current_price) || !isFiniteNumber(item.market_cap)) {
    return null;
  }

  return {
    id,
    name,
    symbol,
    image: typeof item.image === "string" ? item.image : "",
    current_price: item.current_price,
    market_cap: item.market_cap,
    price_change_percentage_24h: isFiniteNumber(item.price_change_percentage_24h)
      ? item.price_change_percentage_24h
      : null,
  };
}

export function parseCoins(payload) {
  if (!Array.isArray(payload)) {
    throw new Error("Некорректный ответ API");
  }

  const coins = [];
  for (const item of payload.slice(0, MAX_COINS)) {
    const coin = parseCoin(item);
    if (coin) coins.push(coin);
  }

  if (coins.length === 0) {
    throw new Error("API не вернул монеты");
  }

  return coins;
}
