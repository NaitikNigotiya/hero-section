/**
 * src/data/marqueeGamesData.ts
 *
 * Static fallback data for the home page game marquee rows.
 * Used when /api/igdb-popular is unavailable (local dev without env vars).
 *
 * Images use IGDB CDN (t_cover_big size).
 * Ratings are on the 0–5 display scale (already converted from IGDB's 0–100).
 */

import { GameMarqueeItem } from '../components/ui/HorizontalGameCard';

// Row 1: Full Library Games (Left Marquee Scroll)
export const FULL_LIBRARY_MARQUEE: GameMarqueeItem[] = [
  {
    id: 1877,
    title: 'Counter-Strike 2',
    genre: 'TACTICAL SHOOTER',
    rating: 4.1,
    secondaryStat: 'READY TO PLAY',
    image: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co6rvr.jpg',
  },
  {
    id: 113943,
    title: 'VALORANT',
    genre: 'ESPORTS FPS',
    rating: 4.3,
    secondaryStat: 'READY TO PLAY',
    image: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co4074.jpg',
  },
  {
    id: 1971,
    title: 'Grand Theft Auto V',
    genre: 'OPEN WORLD',
    rating: 4.4,
    secondaryStat: 'READY TO PLAY',
    image: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co2lbd.jpg',
  },
  {
    id: 240,
    title: 'Dota 2',
    genre: 'MOBA / STRATEGY',
    rating: 4.2,
    secondaryStat: 'READY TO PLAY',
    image: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co20ow.jpg',
  },
  {
    id: 148,
    title: 'Apex Legends',
    genre: 'BATTLE ROYALE',
    rating: 4.1,
    secondaryStat: 'READY TO PLAY',
    image: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co1yod.jpg',
  },
  {
    id: 222248,
    title: 'EA SPORTS FC 25',
    genre: 'SPORTS SIMULATION',
    rating: 3.8,
    secondaryStat: 'READY TO PLAY',
    image: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 119133,
    title: 'Tekken 8',
    genre: 'FIGHTING ARENA',
    rating: 4.5,
    secondaryStat: 'READY TO PLAY',
    image: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co6qst.jpg',
  },
  {
    id: 119388,
    title: 'Cyberpunk 2077',
    genre: 'ACTION RPG',
    rating: 4.2,
    secondaryStat: 'READY TO PLAY',
    image: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co4hk8.jpg',
  },
];

// Row 2: Top Rated Games (Right Marquee Scroll, Rank Badges, Gold Ratings)
export const TOP_RATED_MARQUEE: GameMarqueeItem[] = [
  {
    id: 1942,
    rank: 1,
    title: 'The Witcher 3: Wild Hunt',
    genre: 'STORY RPG',
    rating: 4.9,
    secondaryStat: '24.5k Active',
    image: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co1wyy.jpg',
  },
  {
    id: 217,
    rank: 2,
    title: 'Portal 2',
    genre: 'PUZZLE CO-OP',
    rating: 4.6,
    secondaryStat: '19.2k Active',
    image: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co2lml.jpg',
  },
  {
    id: 126459,
    rank: 3,
    title: 'Elden Ring',
    genre: 'ACTION RPG',
    rating: 4.8,
    secondaryStat: '22.8k Active',
    image: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co4jni.jpg',
  },
  {
    id: 119777,
    rank: 4,
    title: 'God of War Ragnarök',
    genre: 'ACTION ADVENTURE',
    rating: 4.7,
    secondaryStat: '18.4k Active',
    image: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co5s5v.jpg',
  },
  {
    id: 1905,
    rank: 5,
    title: 'Fortnite',
    genre: 'BATTLE ROYALE',
    rating: 4.2,
    secondaryStat: '31.0k Active',
    image: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co3wk7.jpg',
  },
  {
    id: 1234,
    rank: 6,
    title: 'Red Dead Redemption 2',
    genre: 'OPEN WORLD',
    rating: 4.7,
    secondaryStat: '15.6k Active',
    image: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co1q1f.jpg',
  },
  {
    id: 103386,
    rank: 7,
    title: 'Forza Horizon 5',
    genre: 'RACING SIM',
    rating: 4.6,
    secondaryStat: '14.1k Active',
    image: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co3643.jpg',
  },
  {
    id: 7835,
    rank: 8,
    title: 'Overwatch 2',
    genre: 'TEAM HERO SHOOTER',
    rating: 4.0,
    secondaryStat: '16.8k Active',
    image: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co5vmg.jpg',
  },
];
