/**
 * api/igdb-search.js — Vercel Serverless Function (ES Module)
 *
 * Proxies game search requests to IGDB.
 *
 * Query params:
 *   q        — search string (optional)
 *   genre    — IGDB genre ID (optional)
 *   platform — IGDB platform ID (optional)
 *   sort     — field to sort by: "rating" | "first_release_date" | "name" (default: "rating")
 *   order    — "desc" | "asc" (default: "desc")
 *   offset   — pagination offset (default: 0)
 *   limit    — results per page (default: 20, max: 50)
 *
 * Response: { games: IGDBGame[], total: number, hasMore: boolean }
 */

import { getIgdbToken } from './_igdbToken.js';

const IGDB_BASE = 'https://api.igdb.com/v4';

/** Fields requested from IGDB for list views */
const LIST_FIELDS = [
  'id',
  'name',
  'slug',
  'first_release_date',
  'rating',
  'rating_count',
  'cover.image_id',
  'genres.id',
  'genres.name',
  'platforms.id',
  'platforms.name',
].join(',');

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const {
      q = '',
      genre = '',
      platform = '',
      sort = 'rating',
      order = 'desc',
      offset = '0',
      limit = '20',
    } = req.query || {};

    const pageLimit = Math.min(Number(limit) || 20, 50);
    const pageOffset = Number(offset) || 0;
    const searchString = (q || '').toString().trim();

    // Allowed sort fields
    const ALLOWED_SORT = { rating: 'rating', first_release_date: 'first_release_date', name: 'name', follows: 'follows' };
    const sortField = ALLOWED_SORT[sort] || 'rating';
    const sortDir = order === 'asc' ? 'asc' : 'desc';

    const conditions = ['cover != null'];
    if (genre) conditions.push(`genres = (${genre})`);
    if (platform) conditions.push(`platforms = (${platform})`);

    const queryLines = [];

    if (searchString) {
      // Escape quotes in search term
      const sanitized = searchString.replace(/"/g, '\\"');
      queryLines.push(`search "${sanitized}";`);
      queryLines.push(`fields ${LIST_FIELDS};`);
      queryLines.push(`where ${conditions.join(' & ')};`);
      // Note: IGDB API does NOT allow `sort` when `search` clause is present
    } else {
      // For general discovery (no search term), filter for popular/recognized games
      conditions.unshift('rating > 60', 'rating_count > 25');
      queryLines.push(`fields ${LIST_FIELDS};`);
      queryLines.push(`where ${conditions.join(' & ')};`);
      queryLines.push(`sort ${sortField} ${sortDir};`);
    }

    queryLines.push(`offset ${pageOffset};`);
    queryLines.push(`limit ${pageLimit};`);

    const body = queryLines.join('\n');

    const clientId = process.env.IGDB_CLIENT_ID;
    const { access_token } = await getIgdbToken();

    const gamesRes = await fetch(`${IGDB_BASE}/games`, {
      method: 'POST',
      headers: {
        'Client-ID': clientId,
        Authorization: `Bearer ${access_token}`,
        'Content-Type': 'text/plain',
      },
      body,
    });

    if (!gamesRes.ok) {
      const text = await gamesRes.text();
      console.error('IGDB /games search error:', gamesRes.status, text);
      return res.status(502).json({ error: 'IGDB upstream error', details: text });
    }

    const games = await gamesRes.json();
    const normalised = games.map(normaliseGame);

    const hasMore = normalised.length === pageLimit;

    return res.status(200).json({
      games: normalised,
      total: normalised.length,
      hasMore,
    });
  } catch (err) {
    console.error('igdb-search error:', err);
    return res.status(500).json({ error: err.message });
  }
}

/** Convert raw IGDB game object → frontend-ready shape */
function normaliseGame(g) {
  const cover_url = g.cover?.image_id
    ? `https://images.igdb.com/igdb/image/upload/t_cover_big/${g.cover.image_id}.jpg`
    : null;

  const release_date = g.first_release_date
    ? new Date(g.first_release_date * 1000).toISOString().split('T')[0]
    : null;

  const rating = g.rating ? Math.round(g.rating * 10) / 10 : null;

  return {
    id: g.id,
    slug: g.slug || String(g.id),
    name: g.name,
    cover_url,
    release_date,
    rating,        // 0–100
    rating_count: g.rating_count || 0,
    genres: (g.genres || []).map((gen) => ({ id: gen.id, name: gen.name })),
    platforms: (g.platforms || []).map((p) => ({ id: p.id, name: p.name })),
  };
}
