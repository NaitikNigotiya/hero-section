import { RAWGGame, RAWGGameDetails, RAWGResponse, RAWGScreenshot, RAWGTrailer } from '../types/rawg';

const RAWG_BASE_URL = 'https://api.rawg.io/api';
const API_KEY = import.meta.env.VITE_RAWG_API_KEY || '';

export const isRawgKeyAvailable = () => Boolean(API_KEY && API_KEY !== 'your_rawg_api_key_here');

export async function fetchFromRawg<T>(endpoint: string, params: Record<string, string | number> = {}, signal?: AbortSignal): Promise<T> {
  const query = new URLSearchParams({
    key: API_KEY,
    ...Object.fromEntries(
      Object.entries(params).map(([k, v]) => [k, String(v)])
    )
  });

  const response = await fetch(`${RAWG_BASE_URL}${endpoint}?${query.toString()}`, { signal });
  if (!response.ok) {
    throw new Error(`RAWG API error: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

export async function getTopGames(pageSize: number = 10, signal?: AbortSignal): Promise<RAWGGame[]> {
  if (!isRawgKeyAvailable()) return [];
  try {
    const data = await fetchFromRawg<RAWGResponse<RAWGGame>>('/games', { ordering: '-rating', page_size: pageSize }, signal);
    return data.results;
  } catch (error) {
    console.warn('RAWG getTopGames failed:', error);
    return [];
  }
}

export async function getPopularGames(pageSize: number = 10, signal?: AbortSignal): Promise<RAWGGame[]> {
  if (!isRawgKeyAvailable()) return [];
  try {
    const data = await fetchFromRawg<RAWGResponse<RAWGGame>>('/games', { ordering: '-added', page_size: pageSize }, signal);
    return data.results;
  } catch (error) {
    console.warn('RAWG getPopularGames failed:', error);
    return [];
  }
}

export async function getTopRatedGames(pageSize: number = 10, signal?: AbortSignal): Promise<RAWGGame[]> {
  if (!isRawgKeyAvailable()) return [];
  try {
    const data = await fetchFromRawg<RAWGResponse<RAWGGame>>('/games', { ordering: '-metacritic', page_size: pageSize }, signal);
    return data.results;
  } catch (error) {
    console.warn('RAWG getTopRatedGames failed:', error);
    return [];
  }
}

export async function searchGames(
  query: string,
  page: number = 1,
  pageSize: number = 20,
  filters: { genre?: string; platform?: string; ordering?: string } = {},
  signal?: AbortSignal
): Promise<RAWGResponse<RAWGGame>> {
  const params: Record<string, string | number> = {
    page,
    page_size: pageSize,
  };

  if (query.trim()) params.search = query.trim();
  if (filters.genre) params.genres = filters.genre;
  if (filters.platform) params.platforms = filters.platform;
  if (filters.ordering) params.ordering = filters.ordering;

  return fetchFromRawg<RAWGResponse<RAWGGame>>('/games', params, signal);
}

export async function getGameDetails(id: string | number, signal?: AbortSignal): Promise<RAWGGameDetails> {
  return fetchFromRawg<RAWGGameDetails>(`/games/${id}`, {}, signal);
}

export async function getGameTrailers(id: string | number, signal?: AbortSignal): Promise<RAWGTrailer[]> {
  try {
    const res = await fetchFromRawg<RAWGResponse<RAWGTrailer>>(`/games/${id}/movies`, {}, signal);
    return res.results || [];
  } catch (err) {
    return [];
  }
}

export async function getGameScreenshots(id: string | number, signal?: AbortSignal): Promise<RAWGScreenshot[]> {
  try {
    const res = await fetchFromRawg<RAWGResponse<RAWGScreenshot>>(`/games/${id}/screenshots`, {}, signal);
    return res.results || [];
  } catch (err) {
    return [];
  }
}
