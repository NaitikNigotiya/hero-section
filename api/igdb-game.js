/**
 * api/igdb-game.js — Vercel Serverless Function (ES Module)
 *
 * Fetches full game details for a single game by IGDB ID.
 * Includes cover, screenshots, videos (YouTube IDs), genres,
 * platforms, involved companies (publisher/developer), and websites.
 *
 * Query params:
 *   id — IGDB game ID (required)
 *
 * Response: { game: IGDBGameDetails }
 */

import { getIgdbToken } from './_igdbToken.js';

const IGDB_BASE = 'https://api.igdb.com/v4';

/** All fields needed for the game detail page */
const DETAIL_FIELDS = [
  'id',
  'name',
  'slug',
  'summary',
  'first_release_date',
  'rating',
  'rating_count',
  'cover.image_id',
  'genres.id',
  'genres.name',
  'platforms.id',
  'platforms.name',
  'screenshots.image_id',
  'videos.name',
  'videos.video_id',
  'involved_companies.company.name',
  'involved_companies.developer',
  'involved_companies.publisher',
  'websites.url',
  'websites.category',
].join(',');

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const { id } = req.query || {};

  if (!id || isNaN(Number(id))) {
    return res.status(400).json({ error: 'A valid numeric "id" query param is required.' });
  }

  try {
    const body = [
      `fields ${DETAIL_FIELDS};`,
      `where id = ${Number(id)};`,
      'limit 1;',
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
      console.error('IGDB /games detail error:', text);
      return res.status(502).json({ error: 'IGDB upstream error', details: text });
    }

    const results = await igdbRes.json();

    if (!results || results.length === 0) {
      return res.status(404).json({ error: `Game with id ${id} not found in IGDB.` });
    }

    const game = results[0];
    const normalised = normaliseGameDetail(game);

    return res.status(200).json({ game: normalised });
  } catch (err) {
    console.error('igdb-game error:', err);
    return res.status(500).json({ error: err.message });
  }
}

/** Normalise a full IGDB game detail object */
function normaliseGameDetail(g) {
  const cover_url = g.cover?.image_id
    ? `https://images.igdb.com/igdb/image/upload/t_cover_big/${g.cover.image_id}.jpg`
    : null;

  const backdrop_url = g.cover?.image_id
    ? `https://images.igdb.com/igdb/image/upload/t_screenshot_big/${g.cover.image_id}.jpg`
    : null;

  const release_date = g.first_release_date
    ? new Date(g.first_release_date * 1000).toISOString().split('T')[0]
    : null;

  const rating = g.rating ? Math.round(g.rating * 10) / 10 : null;

  const screenshots = (g.screenshots || []).map((ss) => ({
    id: ss.image_id,
    url: `https://images.igdb.com/igdb/image/upload/t_screenshot_big/${ss.image_id}.jpg`,
  }));

  const videos = (g.videos || []).map((v) => ({
    id: v.video_id,
    name: v.name || 'Trailer',
    video_id: v.video_id,
    embed_url: `https://www.youtube.com/embed/${v.video_id}`,
  }));

  const genres = (g.genres || []).map((gen) => ({ id: gen.id, name: gen.name }));
  const platforms = (g.platforms || []).map((p) => ({ id: p.id, name: p.name }));

  const publishers = (g.involved_companies || [])
    .filter((ic) => ic.publisher)
    .map((ic) => ({ id: ic.company?.id, name: ic.company?.name }))
    .filter((c) => c.name);

  const developers = (g.involved_companies || [])
    .filter((ic) => ic.developer)
    .map((ic) => ({ id: ic.company?.id, name: ic.company?.name }))
    .filter((c) => c.name);

  const official_website = (g.websites || []).find((w) => w.category === 1)?.url || null;

  return {
    id: g.id,
    slug: g.slug || String(g.id),
    name: g.name,
    cover_url,
    backdrop_url,
    release_date,
    rating,         // 0–100
    rating_count: g.rating_count || 0,
    summary: g.summary || '',
    genres,
    platforms,
    screenshots,
    videos,
    publishers,
    developers,
    website: official_website,
  };
}
