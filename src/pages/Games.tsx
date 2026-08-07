import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Sparkles, Flame, ShieldAlert, RefreshCw } from 'lucide-react';

import { IGDBGame } from '../types/igdb';
import { searchGames } from '../services/igdbApi';
import { useDebounce } from '../hooks/useDebounce';
import { useGamesCacheStore } from '../store/useGamesCacheStore';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import { SectionHeading } from '../components/ui/SectionHeading';
import { PageContainer } from '../components/ui/PageContainer';
import { GameCard } from '../components/ui/GameCard';

// IGDB genre & platform IDs
const IGDB_GENRES = [
  { id: 31, name: 'Adventure' },
  { id: 14, name: 'Sport' },
  { id: 5,  name: 'Shooter' },
  { id: 12, name: 'RPG' },
  { id: 11, name: 'Real Time Strategy' },
  { id: 10, name: 'Racing' },
  { id: 4,  name: 'Fighting' },
  { id: 33, name: 'Arcade' },
  { id: 8,  name: 'Platform' },
  { id: 9,  name: 'Puzzle' },
];

const IGDB_PLATFORMS = [
  { id: 6,   name: 'PC (Windows)' },
  { id: 167, name: 'PlayStation 5' },
  { id: 169, name: 'Xbox Series X|S' },
  { id: 130, name: 'Nintendo Switch' },
];

export const Games: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 400);

  const [genre, setGenre] = useState('');
  const [platform, setPlatform] = useState('');
  const [ordering, setOrdering] = useState('-rating');

  const [games, setGames] = useState<IGDBGame[]>([]);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { getCache, setCache } = useGamesCacheStore();
  const abortControllerRef = useRef<AbortController | null>(null);

  const PAGE_SIZE = 20;

  const loadGamesData = useCallback(async (isNewSearch: boolean = false) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    const currentOffset = isNewSearch ? 0 : offset;
    const cacheKey = `${debouncedSearch}_${genre}_${platform}_${ordering}_${currentOffset}`;

    const cached = getCache(cacheKey);
    if (cached) {
      if (isNewSearch) {
        setGames(cached.games);
      } else {
        setGames((prev) => [...prev, ...cached.games]);
      }
      setHasMore(cached.hasMore);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await searchGames(
        debouncedSearch,
        currentOffset,
        PAGE_SIZE,
        { genre, platform, ordering },
        controller.signal
      );

      setCache(cacheKey, res);

      if (isNewSearch) {
        setGames(res.games || []);
      } else {
        setGames((prev) => [...prev, ...(res.games || [])]);
      }
      setHasMore(res.hasMore);
    } catch (err: any) {
      if (err.name !== 'AbortError') {
        console.error('Error fetching live IGDB games:', err);
        setError(err.message || 'Failed to fetch games from IGDB. Please try again.');
        if (isNewSearch) setGames([]);
      }
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, genre, platform, ordering, offset, getCache, setCache]);

  // Handle search & filter changes — reset to first page
  useEffect(() => {
    setOffset(0);
    loadGamesData(true);
  }, [debouncedSearch, genre, platform, ordering]);

  // Load next page on scroll
  const handleLoadMore = () => {
    if (!loading && hasMore && !error) {
      setOffset((prev) => prev + PAGE_SIZE);
    }
  };

  useEffect(() => {
    if (offset > 0) {
      loadGamesData(false);
    }
  }, [offset]);

  useInfiniteScroll(handleLoadMore, hasMore, loading);

  return (
    <div className="min-h-screen bg-[#090909] text-[#F5F5FA] pt-28 pb-24">
      <PageContainer>

        {/* Header */}
        <SectionHeading
          kicker="GAME LIBRARY"
          title="Find Your Next Obsession"
          subtitle="Search thousands of titles live from IGDB's database, explore cover art, genres & game specs."
        />

        {/* Sticky Search & Filter Bar */}
        <div className="sticky top-20 z-40 mb-10 p-4 rounded-2xl bg-[#151515]/90 border border-[#FF2E63]/30 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
          <div className="flex flex-col md:flex-row items-center gap-4">

            {/* Search Input */}
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B8B9A]" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search any game... Ghost of Tsushima, Zelda, Cyberpunk..."
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-[#090909] border border-white/10 text-sm text-[#F5F5FA] placeholder-[#8B8B9A] focus:outline-none focus:border-[#FF2E63] focus:ring-1 focus:ring-[#FF2E63] transition-all font-small-label"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-button text-[#8B8B9A] hover:text-white"
                >
                  CLEAR
                </button>
              )}
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              {/* Genre Selector */}
              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="px-3.5 py-3 rounded-xl bg-[#090909] border border-white/10 text-xs font-small-label text-[#F5F5FA] focus:outline-none focus:border-[#FF2E63]"
              >
                <option value="">All Genres</option>
                {IGDB_GENRES.map((g) => (
                  <option key={g.id} value={String(g.id)}>{g.name}</option>
                ))}
              </select>

              {/* Platform Selector */}
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="px-3.5 py-3 rounded-xl bg-[#090909] border border-white/10 text-xs font-small-label text-[#F5F5FA] focus:outline-none focus:border-[#FF2E63]"
              >
                <option value="">All Platforms</option>
                {IGDB_PLATFORMS.map((p) => (
                  <option key={p.id} value={String(p.id)}>{p.name}</option>
                ))}
              </select>

              {/* Ordering Selector */}
              <select
                value={ordering}
                onChange={(e) => setOrdering(e.target.value)}
                disabled={Boolean(debouncedSearch.trim())}
                title={debouncedSearch.trim() ? 'Sort disabled during active text search' : ''}
                className="px-3.5 py-3 rounded-xl bg-[#090909] border border-white/10 text-xs font-small-label text-[#F5F5FA] focus:outline-none focus:border-[#FF2E63] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <option value="-rating">Top Rated</option>
                <option value="-released">New Releases</option>
                <option value="name">Alphabetical</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6 text-xs font-mono text-[#8B8B9A]">
          <span>
            {debouncedSearch ? `SEARCH RESULTS FOR "${debouncedSearch.toUpperCase()}" (${games.length})` : `SHOWING ${games.length} TITLES`}
          </span>
          <span className="text-[#A1A1A1] flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Powered Live by IGDB
          </span>
        </div>

        {/* Error State */}
        {error && !loading ? (
          <div className="text-center py-20 p-8 rounded-2xl bg-[#151515] border border-[#FF2E63]/30 max-w-lg mx-auto">
            <ShieldAlert className="w-12 h-12 text-[#FF2E63] mx-auto mb-4" />
            <h3 className="font-display font-black text-xl text-white uppercase">Search Error</h3>
            <p className="text-xs text-[#8B8B9A] mt-2 font-mono">{error}</p>
            <button
              onClick={() => loadGamesData(true)}
              className="mt-6 px-6 py-2.5 rounded-full bg-[#FF2E63] text-white text-xs font-subheading font-bold uppercase tracking-wider"
            >
              RETRY SEARCH
            </button>
          </div>
        ) : games.length > 0 ? (
          /* Games Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {games.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        ) : loading ? (
          /* Loading Skeletons */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-96 rounded-2xl bg-[#151515] border border-white/10 " />
            ))}
          </div>
        ) : (
          /* Empty Search Results */
          <div className="text-center py-20 p-8 rounded-2xl bg-[#151515] border border-[#FF2E63]/30 max-w-lg mx-auto">
            <Flame className="w-12 h-12 text-[#FF2E63] mx-auto mb-4 animate-bounce" />
            <h3 className="font-display font-black text-xl text-white uppercase">No Games Found</h3>
            <p className="text-xs text-[#8B8B9A] mt-2 font-mono">
              {searchTerm ? `No titles matched "${searchTerm}". Try another search term or reset filters.` : 'No games match the selected filters.'}
            </p>
            <button
              onClick={() => { setSearchTerm(''); setGenre(''); setPlatform(''); }}
              className="mt-6 px-6 py-2.5 rounded-full bg-[#FF2E63] text-white text-xs font-subheading font-bold uppercase tracking-wider"
            >
              RESET ALL FILTERS
            </button>
          </div>
        )}

        {/* Infinite Scroll Loader */}
        {loading && games.length > 0 && (
          <div className="mt-12 text-center text-xs font-mono text-[#FF2E63] flex items-center justify-center gap-2">
            <RefreshCw className="w-4 h-4 animate-spin" /> FETCHING MORE TITLES...
          </div>
        )}

      </PageContainer>
    </div>
  );
};

