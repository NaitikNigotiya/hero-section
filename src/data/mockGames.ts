/**
 * src/data/mockGames.ts
 *
 * Fallback game data used when the /api/igdb-* proxy is unavailable
 * (e.g. local dev without server-side env vars, or network failure).
 *
 * Images use IGDB CDN where possible; Unsplash is the fallback.
 * Ratings are on the IGDB 0–100 scale.
 */

import { IGDBGame } from '../types/igdb';

export const MOCK_GAMES: IGDBGame[] = [
  {
    id: 1942,
    slug: 'the-witcher-3-wild-hunt',
    name: 'The Witcher 3: Wild Hunt',
    cover_url: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co1wyy.jpg',
    release_date: '2015-05-19',
    rating: 93.4,
    rating_count: 12500,
    genres: [{ id: 12, name: 'RPG' }, { id: 31, name: 'Adventure' }],
    platforms: [{ id: 6, name: 'PC (Windows)' }, { id: 48, name: 'PlayStation 4' }],
  },
  {
    id: 1877,
    slug: 'counter-strike-global-offensive',
    name: 'Counter-Strike 2 / CS:GO',
    cover_url: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co6rvr.jpg',
    release_date: '2012-08-21',
    rating: 82.5,
    rating_count: 9800,
    genres: [{ id: 5, name: 'Shooter' }],
    platforms: [{ id: 6, name: 'PC (Windows)' }],
  },
  {
    id: 1971,
    slug: 'grand-theft-auto-v',
    name: 'Grand Theft Auto V',
    cover_url: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co2lbd.jpg',
    release_date: '2013-09-17',
    rating: 88.9,
    rating_count: 14200,
    genres: [{ id: 31, name: 'Adventure' }, { id: 4, name: 'Fighting' }],
    platforms: [{ id: 6, name: 'PC (Windows)' }, { id: 167, name: 'PlayStation 5' }],
  },
  {
    id: 119388,
    slug: 'cyberpunk-2077',
    name: 'Cyberpunk 2077',
    cover_url: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co4hk8.jpg',
    release_date: '2020-12-10',
    rating: 84.2,
    rating_count: 8600,
    genres: [{ id: 12, name: 'RPG' }, { id: 31, name: 'Adventure' }],
    platforms: [{ id: 6, name: 'PC (Windows)' }, { id: 167, name: 'PlayStation 5' }],
  },
  {
    id: 126459,
    slug: 'elden-ring',
    name: 'Elden Ring',
    cover_url: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co4jni.jpg',
    release_date: '2022-02-25',
    rating: 95.7,
    rating_count: 10400,
    genres: [{ id: 12, name: 'RPG' }, { id: 31, name: 'Adventure' }],
    platforms: [{ id: 6, name: 'PC (Windows)' }, { id: 167, name: 'PlayStation 5' }],
  },
  {
    id: 217,
    slug: 'portal-2',
    name: 'Portal 2',
    cover_url: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co2lml.jpg',
    release_date: '2011-04-18',
    rating: 92.1,
    rating_count: 7400,
    genres: [{ id: 9, name: 'Puzzle' }],
    platforms: [{ id: 6, name: 'PC (Windows)' }],
  },
  {
    id: 240,
    slug: 'dota-2',
    name: 'Dota 2',
    cover_url: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co20ow.jpg',
    release_date: '2013-07-09',
    rating: 84.8,
    rating_count: 6100,
    genres: [{ id: 11, name: 'Real Time Strategy' }],
    platforms: [{ id: 6, name: 'PC (Windows)' }],
  },
  {
    id: 222248,
    slug: 'ea-sports-fc-25',
    name: 'EA SPORTS FC 25',
    cover_url: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=400&q=80',
    release_date: '2024-09-27',
    rating: 76.5,
    rating_count: 2800,
    genres: [{ id: 14, name: 'Sport' }],
    platforms: [{ id: 6, name: 'PC (Windows)' }, { id: 167, name: 'PlayStation 5' }],
  },
];
