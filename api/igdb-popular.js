/**
 * api/igdb-popular.js — Vercel Serverless Function (ES Module)
 *
 * Fetches popular/top-rated games for the home page marquee
 * and other "discovery" list contexts.
 *
 * Query params:
 *   sort  — "rating" | "follows" | "first_release_date" (default: "rating")
 *   limit — number of results (default: 10, max: 20)
 *
 * Response: { games: IGDBGame[] }
 */

import { getIgdbToken } from './_igdbToken.js';

const IGDB_BASE = 'https://api.igdb.com/v4';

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
    const { sort = 'rating', limit = '10' } = req.query || {};

    const pageLimit = Math.min(Number(limit) || 10, 20);

    const ALLOWED_SORT = { rating: 'rating', follows: 'follows', first_release_date: 'first_release_date' };
    const sortField = ALLOWED_SORT[sort] || 'rating';

    const body = [
      `fields ${LIST_FIELDS};`,
      `where rating > 75 & rating_count > 100 & cover != null;`,
      `sort ${sortField} desc;`,
      `limit ${pageLimit};`,
    ].join('\n');

    const clientId = process.env.IGDB_CLIENT_ID;
    const { access_token } = await getIgdbToken();

    const igdbRes = await fetch(`${IGDB_BASE}/games`, {
      method: 'POST',
      headers: {
        'Client-ID': clientId,
        Authorization: `Bearer ${access_token}`,
        'Content-Type': 'text/plain',
      },
      body,
    });

    if (!igdbRes.ok) {
      const text = await igdbRes.text();
      console.error('IGDB /games popular error:', text);
      return res.status(502).json({ error: 'IGDB upstream error', details: text });
    }

    const games = await igdbRes.json();
    const normalised = games.map(normaliseGame);

    return res.status(200).json({ games: normalised });
  } catch (err) {
    console.error('igdb-popular error:', err);
    return res.status(500).json({ error: err.message });
  }
}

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
    rating,
    rating_count: g.rating_count || 0,
    genres: (g.genres || []).map((gen) => ({ id: gen.id, name: gen.name })),
    platforms: (g.platforms || []).map((p) => ({ id: p.id, name: p.name })),
  };
}
