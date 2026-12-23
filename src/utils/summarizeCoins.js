export function summarizeCoins(coins) {
  if (!Array.isArray(coins) || coins.length === 0) return null;

  let marketCap = 0;
  let leader = coins[0];

  for (const coin of coins) {
    marketCap += coin.market_cap;
    const change = coin.price_change_percentage_24h ?? Number.NEGATIVE_INFINITY;
    const leaderChange =
      leader.price_change_percentage_24h ?? Number.NEGATIVE_INFINITY;
    if (change > leaderChange) leader = coin;
  }

  return {
    count: coins.length,
    marketCap,
    leaderName: leader.name,
    leaderChange: leader.price_change_percentage_24h,
  };
}
