/**
 * src/types/igdb.ts
 *
 * TypeScript interfaces matching the normalised shapes returned
 * by the /api/igdb-*.js proxy functions.
 */

export interface IGDBGenre {
  id: number;
  name: string;
}

export interface IGDBPlatform {
  id: number;
  name: string;
}

export interface IGDBGame {
  id: number;
  slug: string;
  name: string;
  cover_url: string | null;
  release_date: string | null;
  rating: number | null;
  rating_count: number;
  genres: IGDBGenre[];
  platforms: IGDBPlatform[];
}

export interface IGDBVideo {
  id: string;        // video_id (YouTube ID)
  name: string;
  video_id: string;  // YouTube ID
  embed_url: string; // https://www.youtube.com/embed/{video_id}
}

export interface IGDBScreenshot {
  id: string;        // image_id
  url: string;       // Full CDN URL
  original_url?: string;
}

export interface IGDBArtwork {
  id: string;
  url: string;       // 1080p URL
  original_url: string;
}

export interface IGDBCompany {
  id?: number;
  name: string;
}

export interface IGDBAgeRating {
  category: string; // e.g. "ESRB", "PEGI"
  rating: string;   // e.g. "M", "18"
  label: string;    // e.g. "ESRB M", "PEGI 18"
}

export interface IGDBWebsite {
  category: string; // e.g. "Official", "Steam", "Wikipedia"
  url: string;
}

export interface IGDBSimilarGame {
  id: number;
  name: string;
  cover_url: string | null;
}

export interface IGDBRelatedItem {
  id: number;
  name: string;
}

/**
 * Complete single game detail shape returned by /api/igdb-game-details
 */
export interface IGDBFullGameDetails {
  id: number;
  name: string;
  summary: string;
  storyline: string | null;
  first_release_date: number | null;
  release_date: string | null;
  release_date_formatted: string | null;
  rating: number | null;            // IGDB User Rating (0-100)
  aggregated_rating: number | null; // Critic Rating (0-100)
  total_rating: number | null;      // Combined Rating (0-100)
  total_rating_count: number;
  cover_url: string | null;
  cover_url_original: string | null;
  hero_backdrop_url: string | null;
  artworks: IGDBArtwork[];
  screenshots: IGDBScreenshot[];
  videos: IGDBVideo[];
  genres: IGDBGenre[];
  platforms: IGDBPlatform[];
  game_modes: string[];
  player_perspectives: string[];
  themes: string[];
  keywords: string[];
  developers: string[];
  publishers: string[];
  age_ratings: IGDBAgeRating[];
  websites: IGDBWebsite[];
  official_website: string | null;
  similar_games: IGDBSimilarGame[];
  dlcs: IGDBRelatedItem[];
  expansions: IGDBRelatedItem[];
  franchise: string | null;
}

/** Legacy / backward compatible interface */
export interface IGDBGameDetails extends IGDBGame {
  summary: string;
  backdrop_url: string | null;
  screenshots: IGDBScreenshot[];
  videos: IGDBVideo[];
  publishers: IGDBCompany[];
  developers: IGDBCompany[];
  website: string | null;
}

/** Response shape from /api/igdb-search */
export interface IGDBSearchResponse {
  games: IGDBGame[];
  total: number;
  hasMore: boolean;
}

/** Response shape from /api/igdb-popular */
export interface IGDBPopularResponse {
  games: IGDBGame[];
}

/** Response shape from /api/igdb-game-details */
export interface IGDBFullGameDetailsResponse {
  game: IGDBFullGameDetails;
}
