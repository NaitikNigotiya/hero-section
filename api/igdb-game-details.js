/**
 * api/igdb-game-details.js — Vercel Serverless Function (ES Module)
 *
 * Fetches comprehensive detail for a single game from IGDB by ID,
 * pulling all available metadata (summary, storyline, ratings, cover,
 * artworks, screenshots, videos, age ratings, websites, similar games,
 * dlcs, expansions, franchise, keywords, themes, game modes, player perspectives).
 *
 * Query params:
 *   id — IGDB game ID (required)
 *
 * Response: { game: IGDBFullGameDetails }
 */

import { getIgdbToken } from './_igdbToken.js';

const IGDB_BASE = 'https://api.igdb.com/v4';

/** Complete list of IGDB fields for full game detail */
const API_FIELDS = [
  'name',
  'summary',
  'storyline',
  'first_release_date',
  'rating',
  'aggregated_rating',
  'total_rating',
  'total_rating_count',
  'genres.name',
  'platforms.name',
  'game_modes.name',
  'player_perspectives.name',
  'themes.name',
  'involved_companies.company.name',
  'involved_companies.developer',
  'involved_companies.publisher',
  'cover.image_id',
  'screenshots.image_id',
  'artworks.image_id',
  'videos.video_id',
  'videos.name',
  'websites.url',
  'websites.category',
  'age_ratings.rating',
  'age_ratings.category',
  'similar_games.name',
  'similar_games.cover.image_id',
  'dlcs.name',
  'expansions.name',
  'franchise.name',
  'keywords.name',
].join(',\n  ');

// Age Rating Category Mapping
const AGE_RATING_CATEGORY_MAP = {
  1: 'ESRB',
  2: 'PEGI',
  3: 'CERO',
  4: 'USK',
  5: 'GRAC',
  6: 'CLASS_IND',
  7: 'ACB',
};

// Age Rating Enums Mapping per Category
const AGE_RATING_LABEL_MAP = {
  1: { 6: 'RP', 7: 'EC', 8: 'E', 9: 'E10+', 10: 'T', 11: 'M', 12: 'AO' },
  2: { 1: '3', 2: '7', 3: '12', 4: '16', 5: '18' },
  3: { 1: 'A', 2: 'B', 3: 'C', 4: 'D', 5: 'Z' },
  4: { 1: '0', 2: '6', 3: '12', 4: '16', 5: '18' },
  5: { 1: 'All', 2: '12+', 3: '15+', 4: '18+' },
  6: { 1: 'L', 2: '10', 3: '12', 4: '14', 5: '16', 6: '18' },
  7: { 1: 'G', 2: 'PG', 3: 'M', 4: 'MA15+', 5: 'R18+', 6: 'RC' },
};

// Website Category Mapping
const WEBSITE_CATEGORY_MAP = {
  1: 'Official',
  2: 'Wikia',
  3: 'Wikipedia',
  4: 'Facebook',
  5: 'Twitter',
  6: 'Twitch',
  8: 'Instagram',
  9: 'YouTube',
  10: 'iPhone',
  11: 'iPad',
  12: 'Android',
  13: 'Steam',
  14: 'Reddit',
  15: 'Itch.io',
  16: 'Epic Games',
  17: 'GOG',
  18: 'Discord',
};

/** Fetch helper with automatic 401 token refresh retry */
async function fetchFromIgdb(endpoint, bodyText, forceTokenRefresh = false) {
  const clientId = process.env.IGDB_CLIENT_ID;
  const { access_token } = await getIgdbToken(forceTokenRefresh);

  const res = await fetch(`${IGDB_BASE}${endpoint}`, {
    method: 'POST',
    headers: {
      'Client-ID': clientId,
      Authorization: `Bearer ${access_token}`,
      'Content-Type': 'text/plain',
    },
    body: bodyText,
  });

  if (res.status === 401 && !forceTokenRefresh) {
    return fetchFromIgdb(endpoint, bodyText, true);
  }

  return res;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const { id } = req.query || {};

  if (!id) {
    return res.status(400).json({ error: 'An "id" (numeric IGDB ID or slug string) query param is required.' });
  }

  const isNumericId = !isNaN(Number(id)) && String(Number(id)) === String(id).trim();

  try {
    // Support both numeric ID and slug-based lookups
    const body = isNumericId
      ? `fields ${API_FIELDS};\nwhere id = ${Number(id)};\nlimit 1;`
      : `fields ${API_FIELDS};\nwhere slug = "${String(id).trim()}";\nlimit 1;`;

    const igdbRes = await fetchFromIgdb('/games', body);

    if (!igdbRes.ok) {
      const text = await igdbRes.text();
      console.error('IGDB /games detail error:', text);
      return res.status(502).json({ error: 'IGDB upstream error', details: text });
    }

    const results = await igdbRes.json();

    if (!results || results.length === 0) {
      return res.status(404).json({ error: `Game with id/slug "${id}" not found in IGDB.` });
    }

    const rawGame = results[0];
    const game = normaliseFullGameDetails(rawGame);

    return res.status(200).json({ game });
  } catch (err) {
    console.error('igdb-game-details error:', err);
    return res.status(500).json({ error: err.message });
  }
}

/** Normalise the complete IGDB game details payload */
function normaliseFullGameDetails(g) {
  const cover_url = g.cover?.image_id
    ? `https://images.igdb.com/igdb/image/upload/t_cover_big/${g.cover.image_id}.jpg`
    : null;
  const cover_url_original = g.cover?.image_id
    ? `https://images.igdb.com/igdb/image/upload/t_original/${g.cover.image_id}.jpg`
    : null;

  const artworks = (g.artworks || []).map((art) => ({
    id: art.image_id,
    url: `https://images.igdb.com/igdb/image/upload/t_1080p/${art.image_id}.jpg`,
    original_url: `https://images.igdb.com/igdb/image/upload/t_original/${art.image_id}.jpg`,
  }));

  const screenshots = (g.screenshots || []).map((ss) => ({
    id: ss.image_id,
    url: `https://images.igdb.com/igdb/image/upload/t_screenshot_big/${ss.image_id}.jpg`,
    original_url: `https://images.igdb.com/igdb/image/upload/t_original/${ss.image_id}.jpg`,
  }));

  const hero_backdrop_url =
    artworks[0]?.url ||
    screenshots[0]?.original_url ||
    (g.cover?.image_id ? `https://images.igdb.com/igdb/image/upload/t_1080p/${g.cover.image_id}.jpg` : null);

  const release_date = g.first_release_date
    ? new Date(g.first_release_date * 1000).toISOString().split('T')[0]
    : null;
  const release_date_formatted = g.first_release_date
    ? new Date(g.first_release_date * 1000).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  const rating = g.rating ? Math.round(g.rating * 10) / 10 : null;
  const aggregated_rating = g.aggregated_rating ? Math.round(g.aggregated_rating * 10) / 10 : null;
  const total_rating = g.total_rating ? Math.round(g.total_rating * 10) / 10 : null;
  const total_rating_count = g.total_rating_count || 0;

  const videos = (g.videos || []).map((v) => ({
    id: v.video_id,
    name: v.name || 'Trailer',
    video_id: v.video_id,
    embed_url: `https://www.youtube.com/embed/${v.video_id}`,
  }));

  const developers = (g.involved_companies || [])
    .filter((ic) => ic.developer)
    .map((ic) => ic.company?.name)
    .filter(Boolean);

  const publishers = (g.involved_companies || [])
    .filter((ic) => ic.publisher)
    .map((ic) => ic.company?.name)
    .filter(Boolean);

  const age_ratings = (g.age_ratings || [])
    .map((ar) => {
      const categoryName = AGE_RATING_CATEGORY_MAP[ar.category] || null;
      const labelMap = AGE_RATING_LABEL_MAP[ar.category] || {};
      const ratingLabel = labelMap[ar.rating] || null;
      if (!categoryName || !ratingLabel) return null;
      return {
        category: categoryName,
        rating: ratingLabel,
        label: `${categoryName} ${ratingLabel}`,
      };
    })
    .filter(Boolean);

  const websites = (g.websites || [])
    .map((w) => {
      const categoryName = WEBSITE_CATEGORY_MAP[w.category] || 'Web';
      return {
        category: categoryName,
        url: w.url,
      };
    })
    .filter((w) => w.url);

  const official_website = websites.find((w) => w.category === 'Official')?.url || websites[0]?.url || null;

  const similar_games = (g.similar_games || []).map((sim) => ({
    id: sim.id,
    name: sim.name,
    cover_url: sim.cover?.image_id
      ? `https://images.igdb.com/igdb/image/upload/t_cover_big/${sim.cover.image_id}.jpg`
      : null,
  }));

  const dlcs = (g.dlcs || []).map((d) => ({ id: d.id, name: d.name }));
  const expansions = (g.expansions || []).map((e) => ({ id: e.id, name: e.name }));

  const genres = (g.genres || []).map((gen) => ({ id: gen.id, name: gen.name }));
  const platforms = (g.platforms || []).map((p) => ({ id: p.id, name: p.name }));
  const game_modes = (g.game_modes || []).map((m) => m.name).filter(Boolean);
  const player_perspectives = (g.player_perspectives || []).map((p) => p.name).filter(Boolean);
  const themes = (g.themes || []).map((t) => t.name).filter(Boolean);
  const keywords = (g.keywords || []).map((k) => k.name).filter(Boolean);

  return {
    id: g.id,
    name: g.name,
    summary: g.summary || '',
    storyline: g.storyline || null,
    first_release_date: g.first_release_date || null,
    release_date,
    release_date_formatted,
    rating,
    aggregated_rating,
    total_rating,
    total_rating_count,
    cover_url,
    cover_url_original,
    hero_backdrop_url,
    artworks,
    screenshots,
    videos,
    genres,
    platforms,
    game_modes,
    player_perspectives,
    themes,
    keywords,
    developers,
    publishers,
    age_ratings,
    websites,
    official_website,
    similar_games,
    dlcs,
    expansions,
    franchise: g.franchise?.name || null,
  };
}
