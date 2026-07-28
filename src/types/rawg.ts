export interface RAWGGenre {
  id: number;
  name: string;
  slug: string;
}

export interface RAWGPlatform {
  platform: {
    id: number;
    name: string;
    slug: string;
  };
}

export interface RAWGGame {
  id: number;
  slug: string;
  name: string;
  released: string;
  background_image: string;
  rating: number;
  rating_top: number;
  ratings_count: number;
  metacritic?: number | null;
  genres: RAWGGenre[];
  platforms?: RAWGPlatform[];
  esrb_rating?: {
    id: number;
    name: string;
    slug: string;
  } | null;
}

export interface RAWGGameDetails extends RAWGGame {
  description_raw: string;
  website?: string;
  publishers?: { id: number; name: string }[];
  developers?: { id: number; name: string }[];
}

export interface RAWGTrailer {
  id: number;
  name: string;
  preview: string;
  data: {
    480?: string;
    max: string;
  };
}

export interface RAWGScreenshot {
  id: number;
  image: string;
  width?: number;
  height?: number;
}

export interface RAWGResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
