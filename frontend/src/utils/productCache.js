const CACHE_TTL_MS = 60 * 1000;

let cachedProducts = null;
let cachedAt = 0;
let inFlightPromise = null;

/**
 * Clears the in-memory product cache so the next fetch reads fresh data.
 */
export function invalidateProductsCache() {
  cachedProducts = null;
  cachedAt = 0;
}

/**
 * Fetches all active products with in-flight deduplication and a short memory TTL
 * so multiple homepage/collection widgets share a single network request.
 */
export async function fetchAllProductsCached() {
  const now = Date.now();
  if (cachedProducts && now - cachedAt < CACHE_TTL_MS) {
    return cachedProducts;
  }

  if (inFlightPromise) {
    return inFlightPromise;
  }

  inFlightPromise = fetch(`${import.meta.env.VITE_API_URL}/products`)
    .then(async (res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data.success && Array.isArray(data.products)) {
        cachedProducts = data.products;
        cachedAt = Date.now();
        return cachedProducts;
      }
      return [];
    })
    .finally(() => {
      inFlightPromise = null;
    });

  return inFlightPromise;
}
