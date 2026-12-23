const FAVORITE_ID = /^[a-z0-9-]{1,80}$/i;
const MAX_FAVORITES = 100;

export function sanitizeFavoriteIds(value) {
  if (!Array.isArray(value)) return [];

  const ids = [];
  for (const id of value) {
    if (typeof id !== "string" || !FAVORITE_ID.test(id)) continue;
    if (!ids.includes(id)) ids.push(id);
    if (ids.length === MAX_FAVORITES) break;
  }
  return ids;
}
