/**
 * src/services/igdbApi.ts
 *
 * Frontend service layer that calls our /api/igdb-* proxy functions.
 *
 * All function signatures match the old rawgApi.ts so call-sites only
 * need their import paths and type references updated.
 *
 * IMPORTANT: These functions call OUR OWN /api/* routes — never IGDB directly.
 * IGDB credentials (Client-ID, Client-Secret) live only on the server.
 */

import {
  IGDBGame,
  IGDBGameDetails,
  IGDBSearchResponse,
  IGDBVideo,
  IGDBScreenshot,
} from '../types/igdb';

// --------------------------------------------------------------------------
// Base helper
// --------------------------------------------------------------------------

/**
 * Calls one of our /api/igdb-* proxy routes and returns parsed JSON.
 * Throws on non-2xx responses.
 */
async function callProxy<T>(
  path: string,
  params: Record<string, string | number> = {},
  signal?: AbortSignal
): Promise<T> {
  const query = new URLSearchParams(
    Object.fromEntries(Object.entries(params).map(([k, v]) => [k, String(v)]))
  );
  const url = `${path}${query.toString() ? `?${query.toString()}` : ''}`;
  const res = await fetch(url, { signal });
  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(`IGDB proxy error ${res.status}: ${body.error || res.statusText}`);
  }
  return res.json();
}

// --------------------------------------------------------------------------
// Public API — same names as rawgApi.ts for easy drop-in replacement
// --------------------------------------------------------------------------

/** Always true — secrets are server-side, no client key required. */
export const isApiAvailable = () => true;

/**
 * Fetch top-rated games (for marquee / home preview).
 * Maps to /api/igdb-popular?sort=rating
 */
export async function getTopGames(
  pageSize: number = 10,
  signal?: AbortSignal
): Promise<IGDBGame[]> {
  try {
    const data = await callProxy<{ games: IGDBGame[] }>(
      '/api/igdb-popular',
      { sort: 'rating', limit: pageSize },
      signal
    );
    return data.games;
  } catch (err) {
    console.warn('IGDB getTopGames failed:', err);
    return [];
  }
}

/**
 * Fetch popular games sorted by follows (for marquee row 1).
 */
export async function getPopularGames(
  pageSize: number = 10,
  signal?: AbortSignal
): Promise<IGDBGame[]> {
  try {
    const data = await callProxy<{ games: IGDBGame[] }>(
      '/api/igdb-popular',
      { sort: 'follows', limit: pageSize },
      signal
    );
    return data.games;
  } catch (err) {
    console.warn('IGDB getPopularGames failed:', err);
    return [];
  }
}

/**
 * Fetch top-rated games for marquee row 2.
 */
export async function getTopRatedGames(
  pageSize: number = 10,
  signal?: AbortSignal
): Promise<IGDBGame[]> {
  try {
    const data = await callProxy<{ games: IGDBGame[] }>(
      '/api/igdb-popular',
      { sort: 'rating', limit: pageSize },
      signal
    );
    return data.games;
  } catch (err) {
    console.warn('IGDB getTopRatedGames failed:', err);
    return [];
  }
}

/**
 * Search + filter games with offset-based pagination.
 * Returns IGDBSearchResponse: { games, total, hasMore }
 */
export async function searchGames(
  query: string,
  offset: number = 0,
  limit: number = 20,
  filters: { genre?: string; platform?: string; ordering?: string } = {},
  signal?: AbortSignal
): Promise<IGDBSearchResponse> {
  const params: Record<string, string | number> = { offset, limit };

  if (query.trim()) params.q = query.trim();
  if (filters.genre) params.genre = filters.genre;
  if (filters.platform) params.platform = filters.platform;

  // Map RAWG ordering values to IGDB sort fields
  if (filters.ordering) {
    const orderMap: Record<string, string> = {
      '-rating': 'rating',
      '-released': 'first_release_date',
      'name': 'name',
    };
    const mapped = orderMap[filters.ordering];
    if (mapped) {
      params.sort = mapped;
      params.order = filters.ordering.startsWith('-') ? 'desc' : 'asc';
    }
  }

  return callProxy<IGDBSearchResponse>('/api/igdb-search', params, signal);
}

/**
 * Fetch full enriched game details by IGDB ID from /api/igdb-game-details.
 */
export async function getFullGameDetails(
  id: string | number,
  signal?: AbortSignal
): Promise<import('../types/igdb').IGDBFullGameDetails> {
  const data = await callProxy<{ game: import('../types/igdb').IGDBFullGameDetails }>(
    '/api/igdb-game-details',
    { id: String(id) },
    signal
  );
  return data.game;
}

/**
 * Fetch basic game details by IGDB ID.
 */
export async function getGameDetails(
  id: string | number,
  signal?: AbortSignal
): Promise<IGDBGameDetails> {
  const data = await callProxy<{ game: IGDBGameDetails }>(
    '/api/igdb-game',
    { id: String(id) },
    signal
  );
  return data.game;
}

/**
 * Get trailers for a game.
 * With IGDB, videos are included in the game detail — no separate endpoint.
 * This function fetches the detail and extracts videos for backward-compat.
 */
export async function getGameVideos(
  id: string | number,
  signal?: AbortSignal
): Promise<IGDBVideo[]> {
  try {
    const game = await getGameDetails(id, signal);
    return game.videos || [];
  } catch {
    return [];
  }
}

/**
 * Get screenshots for a game.
 * Included in game detail — no separate endpoint needed.
 */
export async function getGameScreenshots(
  id: string | number,
  signal?: AbortSignal
): Promise<IGDBScreenshot[]> {
  try {
    const game = await getGameDetails(id, signal);
    return game.screenshots || [];
  } catch {
    return [];
  }
}

/**
 * Helper: convert IGDB 0–100 rating to 0–5 star display value.
 */
export function toStarRating(rating: number | null): number {
  if (!rating) return 0;
  return Math.round((rating / 20) * 10) / 10;
}

/**
 * Helper: format IGDB release_date (YYYY-MM-DD) to display year.
 */
export function getReleaseYear(release_date: string | null): string {
  return release_date?.substring(0, 4) || '—';
}
