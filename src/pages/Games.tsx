import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Star, Filter, RefreshCw, Sparkles, Flame } from 'lucide-react';

import { RAWGGame } from '../types/rawg';
import { searchGames, getTopGames, isRawgKeyAvailable } from '../services/rawgApi';
import { MOCK_GAMES } from '../data/mockGames';
import { useDebounce } from '../hooks/useDebounce';
import { useGamesCacheStore } from '../store/useGamesCacheStore';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import { SectionHeading } from '../components/ui/SectionHeading';
import { GlassCard } from '../components/ui/GlassCard';
import { NeonButton } from '../components/ui/NeonButton';

export const Games: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 400);

  const [genre, setGenre] = useState('');
  const [platform, setPlatform] = useState('');
  const [ordering, setOrdering] = useState('-rating');

  const [games, setGames] = useState<RAWGGame[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { getCache, setCache } = useGamesCacheStore();
  const abortControllerRef = useRef<AbortController | null>(null);

  const loadGamesData = useCallback(async (isNewSearch: boolean = false) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    const currentPage = isNewSearch ? 1 : page;
    const cacheKey = `${debouncedSearch}_${genre}_${platform}_${ordering}_${currentPage}`;

    const cached = getCache(cacheKey);
    if (cached) {
      if (isNewSearch) {
        setGames(cached.results);
      } else {
        setGames((prev) => [...prev, ...cached.results]);
      }
      setHasMore(Boolean(cached.next));
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      if (!isRawgKeyAvailable() && !debouncedSearch && !genre) {
        // Fallback to mock games if API key is missing
        setGames(MOCK_GAMES);
        setHasMore(false);
        setLoading(false);
        return;
      }

      const res = await searchGames(debouncedSearch, currentPage, 20, { genre, platform, ordering }, controller.signal);
      setCache(cacheKey, res);

      if (isNewSearch) {
        setGames(res.results || []);
      } else {
        setGames((prev) => [...prev, ...(res.results || [])]);
      }
      setHasMore(Boolean(res.next));
    } catch (err: any) {
      if (err.name !== 'AbortError') {
        console.error('Error fetching games:', err);
        setError('Failed to fetch game database. Check network connection or API key.');
        if (isNewSearch) setGames(MOCK_GAMES);
      }
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, genre, platform, ordering, page, getCache, setCache]);

  // Handle search & filter changes
  useEffect(() => {
    setPage(1);
    loadGamesData(true);
  }, [debouncedSearch, genre, platform, ordering]);

  // Infinite scroll trigger
  const handleLoadMore = () => {
    if (!loading && hasMore) {
      setPage((prev) => prev + 1);
    }
  };

  useEffect(() => {
    if (page > 1) {
      loadGamesData(false);
    }
  }, [page]);

  useInfiniteScroll(handleLoadMore, hasMore, loading);

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-[#F5F5FA] pt-28 pb-24 px-6 sm:px-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <SectionHeading
        kicker="GAME LIBRARY"
        title="Find Your Next Obsession"
        subtitle="Search thousands of titles from RAWG's database, explore trailer previews & game specs."
      />

      {/* Sticky Search & Filter Bar */}
      <div className="sticky top-20 z-40 mb-10 p-4 rounded-2xl bg-[#121218]/90 border border-[#FF2E63]/30 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
        <div className="flex flex-col md:flex-row items-center gap-4">
          
          {/* Search Input */}
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B8B9A]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search any game... Valorant, GTA V, FIFA 25, Cyberpunk..."
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-[#0A0A0F] border border-white/10 text-sm text-[#F5F5FA] placeholder-[#8B8B9A] focus:outline-none focus:border-[#FF2E63] focus:ring-1 focus:ring-[#FF2E63] transition-all font-mono"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono text-[#8B8B9A] hover:text-white"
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
              className="px-3.5 py-3 rounded-xl bg-[#0A0A0F] border border-white/10 text-xs font-mono text-[#F5F5FA] focus:outline-none focus:border-[#FF2E63]"
            >
              <option value="">All Genres</option>
              <option value="action">Action</option>
              <option value="shooter">Shooter</option>
              <option value="role-playing-games-rpg">RPG</option>
              <option value="sports">Sports</option>
              <option value="strategy">Strategy</option>
              <option value="racing">Racing</option>
            </select>

            {/* Platform Selector */}
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="px-3.5 py-3 rounded-xl bg-[#0A0A0F] border border-white/10 text-xs font-mono text-[#F5F5FA] focus:outline-none focus:border-[#FF2E63]"
            >
              <option value="">All Platforms</option>
              <option value="4">PC (Windows)</option>
              <option value="187">PlayStation 5</option>
              <option value="1">Xbox Series X</option>
            </select>

            {/* Ordering Selector */}
            <select
              value={ordering}
              onChange={(e) => setOrdering(e.target.value)}
              className="px-3.5 py-3 rounded-xl bg-[#0A0A0F] border border-white/10 text-xs font-mono text-[#F5F5FA] focus:outline-none focus:border-[#FF2E63]"
            >
              <option value="-rating">Top Rated</option>
              <option value="-released">New Releases</option>
              <option value="name">Alphabetical</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count & Notice */}
      <div className="flex items-center justify-between mb-6 text-xs font-mono text-[#8B8B9A]">
        <span>SHOWING {games.length} TITLES</span>
        {!isRawgKeyAvailable() && (
          <span className="text-[#00E5FF] flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Demo Mode (Add VITE_RAWG_API_KEY for live data)
          </span>
        )}
      </div>

      {/* Games Grid */}
      {games.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {games.map((game) => (
            <GlassCard
              key={game.id}
              glow="pink"
              onClick={() => navigate(`/games/${game.id}`)}
              className="p-0 overflow-hidden cursor-pointer flex flex-col justify-between"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={game.background_image || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80'}
                  alt={game.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121218] via-transparent to-transparent" />
                
                {/* Metacritic Badge */}
                {game.metacritic && (
                  <span className={`absolute top-3 right-3 px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                    game.metacritic >= 80 ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/40'
                  }`}>
                    {game.metacritic} META
                  </span>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#8B8B9A] mb-1">
                    <span>{game.released?.substring(0, 4) || '2024'}</span>
                    <div className="flex items-center gap-1 text-[#FF2E63] font-bold">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>{game.rating || 4.5}</span>
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-base text-white uppercase tracking-wide group-hover:text-[#FF2E63] transition-colors line-clamp-1">
                    {game.name}
                  </h3>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {game.genres?.slice(0, 2).map((g) => (
                      <span key={g.id} className="px-2 py-0.5 rounded bg-[#1A1A22] border border-white/10 text-[10px] font-mono text-[#8B8B9A]">
                        {g.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#00E5FF]">
                  <span>PLAY AT ARENA</span>
                  <span>VIEW DETAILS →</span>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      ) : loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="h-80 rounded-2xl bg-[#121218] border border-white/10 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 p-8 rounded-2xl bg-[#121218] border border-[#FF2E63]/30 max-w-lg mx-auto">
          <Flame className="w-12 h-12 text-[#FF2E63] mx-auto mb-4 animate-bounce" />
          <h3 className="font-display font-black text-xl text-white uppercase">No Games Found</h3>
          <p className="text-xs text-[#8B8B9A] mt-2 font-mono">
            No titles matched "{searchTerm}". Try clearing your search or picking another genre.
          </p>
          <button
            onClick={() => { setSearchTerm(''); setGenre(''); setPlatform(''); }}
            className="mt-6 px-6 py-2.5 rounded-full bg-[#FF2E63] text-white text-xs font-subheading font-bold uppercase tracking-wider"
          >
            RESET ALL FILTERS
          </button>
        </div>
      )}

      {/* Loading indicator for infinite scroll */}
      {loading && games.length > 0 && (
        <div className="mt-12 text-center text-xs font-mono text-[#FF2E63] flex items-center justify-center gap-2">
          <RefreshCw className="w-4 h-4 animate-spin" /> FETCHING MORE TITLES...
        </div>
      )}
    </div>
  );
};
