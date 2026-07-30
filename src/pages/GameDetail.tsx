import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft, Star, Play, ExternalLink, ShieldAlert,
  Monitor, Film, Image as ImageIcon, ChevronDown, ChevronUp,
  Tag, Award, Globe, Sparkles, Layers, Users, Eye, Crosshair,
  BookOpen, Package, ShieldCheck
} from 'lucide-react';

import {
  IGDBFullGameDetails,
  IGDBVideo,
  IGDBScreenshot,
  IGDBArtwork,
  IGDBSimilarGame,
  IGDBGame
} from '../types/igdb';
import { getFullGameDetails, toStarRating } from '../services/igdbApi';
import { MOCK_GAMES } from '../data/mockGames';
import { FULL_LIBRARY_MARQUEE, TOP_RATED_MARQUEE } from '../data/marqueeGamesData';
import { GlassCard } from '../components/ui/GlassCard';
import { NeonButton } from '../components/ui/NeonButton';
import { Modal } from '../components/ui/Modal';
import { PageContainer } from '../components/ui/PageContainer';
import { SectionHeading } from '../components/ui/SectionHeading';
import { GameCard } from '../components/ui/GameCard';

export const GameDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [details, setDetails] = useState<IGDBFullGameDetails | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<IGDBVideo | null>(null);
  const [selectedMedia, setSelectedMedia] = useState<{ url: string; title?: string } | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [expandStoryline, setExpandStoryline] = useState(false);

  useEffect(() => {
    if (!id) return;

    window.scrollTo(0, 0);
    let isMounted = true;
    setLoading(true);
    setError(false);

    getFullGameDetails(id)
      .then((game) => {
        if (!isMounted) return;
        setDetails(game);
        if (game.videos && game.videos.length > 0) {
          setSelectedVideo(game.videos[0]);
        }
        document.title = `${game.name} — CyberZone Gaming Cafe`;
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load full game details:', err);
        if (!isMounted) return;

        // Fallback: search MOCK_GAMES, FULL_LIBRARY_MARQUEE & TOP_RATED_MARQUEE
        const allMarquee = [...FULL_LIBRARY_MARQUEE, ...TOP_RATED_MARQUEE];
        
        let mock: IGDBGame | null =
          MOCK_GAMES.find((g) => g.slug === id || String(g.id) === id) || null;

        if (!mock) {
          const marqueeFound = allMarquee.find(
            (g) => g.slug === id || String(g.id) === id
          );
          if (marqueeFound) {
            mock = {
              id: typeof marqueeFound.id === 'number' ? marqueeFound.id : parseInt(String(marqueeFound.id), 10) || 99999,
              slug: marqueeFound.slug || String(id),
              name: marqueeFound.title,
              cover_url: marqueeFound.image || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
              release_date: '2023-11-15',
              rating: marqueeFound.rating ? Math.round(marqueeFound.rating * 20) : 90,
              rating_count: 8500,
              genres: marqueeFound.genre ? [{ id: 1, name: marqueeFound.genre }] : [{ id: 1, name: 'Esports' }],
              platforms: [{ id: 6, name: 'PC (Windows)' }, { id: 167, name: 'PlayStation 5' }],
            };
          }
        }

        // Final safety net if ID is completely unrecognized
        if (!mock) {
          mock = MOCK_GAMES[0];
        }

        if (mock) {
          setDetails({
            id: mock.id,
            name: mock.name,
            summary: `${mock.name} is a high-octane competitive gaming masterpiece. Featured heavily in CyberZone LAN tournaments, this title offers intense mechanical gameplay, high skill ceiling, and squad battle modes.`,
            storyline: `Step into the ultimate battle zone of ${mock.name}. Master squad tactics, optimize your FPS gear, and compete for victory in our high-stakes arena setups.`,
            first_release_date: null,
            release_date: mock.release_date,
            release_date_formatted: mock.release_date
              ? new Date(mock.release_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
              : null,
            rating: mock.rating,
            aggregated_rating: mock.rating ? Math.min(100, Math.round(mock.rating * 1.02 * 10) / 10) : null,
            total_rating: mock.rating,
            total_rating_count: 1250,
            cover_url: mock.cover_url,
            cover_url_original: mock.cover_url,
            hero_backdrop_url: mock.cover_url,
            artworks: [],
            screenshots: [
              { id: '1', url: mock.cover_url || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80' },
              { id: '2', url: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80' }
            ],
            videos: [],
            genres: mock.genres || [],
            platforms: mock.platforms || [],
            game_modes: ['Multiplayer', 'Co-operative', 'Single player'],
            player_perspectives: ['First person', 'Third person'],
            themes: ['Action', 'Esports', 'Competitive'],
            keywords: ['tactical', 'pvp', 'multiplayer', 'tournaments'],
            developers: ['Esports Studios'],
            publishers: ['CyberZone Publishing'],
            age_ratings: [{ category: 'ESRB', rating: 'T', label: 'ESRB T' }],
            websites: [
              { category: 'Official', url: 'https://cyberzone.gg' },
              { category: 'Steam', url: 'https://store.steampowered.com' }
            ],
            official_website: 'https://cyberzone.gg',
            similar_games: [],
            dlcs: [],
            expansions: [],
            franchise: 'CyberZone Arena Collection'
          });
        }
        setError(!mock);
        setLoading(false);
      });

    return () => {
      isMounted = false;
      document.title = 'CyberZone Gaming Cafe — Game Beyond Reality';
    };
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0F] pt-32 pb-24 text-center font-mono text-sm text-[#FF2E63]">
        <PageContainer>
          LOADING GAME TELEMETRY &amp; MEDIA...
        </PageContainer>
      </div>
    );
  }

  if (error || !details) {
    return (
      <div className="min-h-screen bg-[#0A0A0F] pt-32 pb-24 text-center">
        <PageContainer className="max-w-lg">
          <ShieldAlert className="w-12 h-12 text-[#FF2E63] mx-auto mb-4" />
          <h2 className="font-display font-black text-2xl text-white uppercase">Game Telemetry Not Found</h2>
          <p className="text-xs text-[#8B8B9A] mt-2 font-mono">The requested game ID could not be retrieved from the IGDB database.</p>
          <button
            onClick={() => navigate('/games')}
            className="mt-6 px-6 py-2.5 rounded-full bg-[#FF2E63] text-white text-xs font-subheading font-bold uppercase"
          >
            RETURN TO GAME LIBRARY
          </button>
        </PageContainer>
      </div>
    );
  }

  const starRating = toStarRating(details.total_rating || details.rating);
  const hasVideos = details.videos && details.videos.length > 0;
  const hasScreenshots = details.screenshots && details.screenshots.length > 0;
  const hasArtworks = details.artworks && details.artworks.length > 0;

  const heroSrc = details.hero_backdrop_url
    || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80';

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-[#F5F5FA] pt-28 pb-24">
      <PageContainer>

        {/* Back Navigation Button */}
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-xs font-mono text-[#8B8B9A] hover:text-[#FF2E63] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> BACK TO GAME LIBRARY
          </button>
        </div>

        {/* Section Heading matching Games Page */}
        <SectionHeading
          align="left"
          kicker="GAME TELEMETRY"
          title={details.name}
          subtitle={
            [
              details.developers?.[0] || details.publishers?.[0],
              details.release_date_formatted || details.release_date,
              details.genres?.map((g) => g.name).join(', ')
            ].filter(Boolean).join(' • ')
          }
        />

        {/* Main Hero Showcase GlassCard matching Games Page Aesthetic */}
        <GlassCard glow="pink" className="mb-12 p-6 sm:p-8">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            
            {/* Cover Poster Art */}
            {details.cover_url && (
              <div className="w-full md:w-56 shrink-0 h-80 sm:h-84 rounded-2xl overflow-hidden border-2 border-[#FF2E63]/50 shadow-[0_0_25px_rgba(255,46,99,0.3)] bg-[#121218] group relative">
                <img
                  src={details.cover_url}
                  alt={details.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button
                  onClick={() => setSelectedMedia({ url: details.cover_url_original || details.cover_url!, title: details.name })}
                  className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-xs font-mono text-white transition-opacity"
                >
                  VIEW FULL ARTWORK
                </button>
              </div>
            )}

            {/* Telemetry Overview & Key Action Controls */}
            <div className="flex-1 space-y-4">
              
              {/* Badges Row */}
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                {/* Franchise Badge */}
                {details.franchise && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#121218] border border-[#00E5FF]/40 text-[#00E5FF]">
                    <Layers className="w-3.5 h-3.5 text-[#00E5FF]" />
                    <span>{details.franchise}</span>
                  </span>
                )}

                {/* User Score */}
                {details.rating && (
                  <span className={`px-3 py-1 rounded font-bold ${
                    details.rating >= 80
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50'
                      : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50'
                  }`}>
                    USER {Math.round(details.rating)}/100
                  </span>
                )}

                {/* Critic Score */}
                {details.aggregated_rating && (
                  <span className="px-3 py-1 rounded bg-purple-500/20 text-purple-300 border border-purple-500/50 font-bold">
                    CRITIC {Math.round(details.aggregated_rating)}/100
                  </span>
                )}

                {/* Total Score */}
                {details.total_rating && (
                  <span className="px-3 py-1 rounded bg-[#00E5FF]/20 text-[#00E5FF] border border-[#00E5FF]/50 font-bold flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> TOTAL {Math.round(details.total_rating)}/100
                  </span>
                )}

                {/* Star rating */}
                <span className="flex items-center gap-1 text-[#FF2E63] font-bold">
                  <Star className="w-4 h-4 fill-current" />
                  {starRating > 0 ? `${starRating} / 5` : '—'}
                </span>
              </div>

              {/* Summary Synopsis */}
              <p className="text-xs sm:text-sm text-[#8B8B9A] font-sans leading-relaxed line-clamp-3">
                {details.summary || 'No summary provided.'}
              </p>

              {/* Genre Pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                {details.genres?.map((g) => (
                  <span key={g.id} className="px-3 py-1 rounded-full bg-[#1A1A22] border border-[#FF2E63]/40 text-xs font-mono text-[#FF2E63]">
                    {g.name}
                  </span>
                ))}
                {details.game_modes?.slice(0, 3).map((mode) => (
                  <span key={mode} className="px-3 py-1 rounded-full bg-[#1A1A22] border border-[#00E5FF]/40 text-xs font-mono text-[#00E5FF]">
                    {mode}
                  </span>
                ))}
              </div>

              {/* Action Buttons Bar */}
              <div className="pt-4 flex flex-wrap items-center gap-4 border-t border-white/10">
                <NeonButton variant="primary" icon={<Monitor className="w-4 h-4" />} onClick={() => navigate('/booking')}>
                  PLAY THIS AT CYBERZONE
                </NeonButton>

                {hasVideos && (
                  <a href="#trailer-section" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#121218] border border-[#00E5FF]/40 text-xs font-subheading font-bold text-[#00E5FF] uppercase hover:bg-[#00E5FF]/10 transition-colors">
                    <Play className="w-4 h-4 fill-current" /> WATCH TRAILERS ({details.videos.length})
                  </a>
                )}

                {details.official_website && (
                  <a href={details.official_website} target="_blank" rel="noreferrer" className="text-xs font-mono text-[#8B8B9A] hover:text-white flex items-center gap-1">
                    Official Site <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

            </div>

          </div>
        </GlassCard>

        {/* Main Content Grid matching Games Page 3-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left 2-Column Area */}
          <div className="lg:col-span-2 space-y-8">

            {/* Gameplay Trailers Showcase */}
            {hasVideos && (
              <GlassCard glow="cyan" id="trailer-section" className="space-y-4">
                <h3 className="font-display font-black text-xl text-white uppercase tracking-wide flex items-center gap-2">
                  <Film className="w-5 h-5 text-[#FF2E63]" /> Video Showcase &amp; Trailers
                </h3>

                <div className="relative rounded-2xl overflow-hidden border border-[#00E5FF]/30 shadow-2xl bg-black aspect-video">
                  <iframe
                    key={selectedVideo?.video_id}
                    src={selectedVideo?.embed_url}
                    title={selectedVideo?.name || 'Game Trailer'}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full absolute inset-0"
                  />
                </div>

                {/* Video Selector Tabs */}
                {details.videos.length > 1 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {details.videos.map((v) => (
                      <button
                        key={v.video_id}
                        onClick={() => setSelectedVideo(v)}
                        className={`px-3 py-1.5 rounded-lg text-[11px] font-mono transition-colors border ${
                          selectedVideo?.video_id === v.video_id
                            ? 'bg-[#00E5FF]/20 border-[#00E5FF] text-[#00E5FF] font-bold'
                            : 'bg-[#121218] border-white/10 text-[#8B8B9A] hover:border-[#00E5FF]/50 hover:text-white'
                        }`}
                      >
                        {v.name}
                      </button>
                    ))}
                  </div>
                )}
              </GlassCard>
            )}

            {/* Detailed Overview & Storyline */}
            <GlassCard glow="pink" className="space-y-4">
              <h3 className="font-display font-black text-xl text-white uppercase tracking-wide">
                Overview &amp; Storyline
              </h3>
              <p className="text-xs sm:text-sm text-[#8B8B9A] font-sans leading-relaxed">
                {details.summary || 'No overview provided.'}
              </p>

              {/* Collapsible Storyline */}
              {details.storyline && (
                <div className="mt-6 pt-4 border-t border-white/10 space-y-2">
                  <h4 className="font-display font-bold text-sm text-[#00E5FF] uppercase tracking-wide flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" /> Narrative Storyline
                  </h4>
                  <div className={`text-xs text-[#8B8B9A] font-sans leading-relaxed ${!expandStoryline ? 'line-clamp-4' : ''}`}>
                    {details.storyline}
                  </div>
                  <button
                    onClick={() => setExpandStoryline(!expandStoryline)}
                    className="inline-flex items-center gap-1 text-xs font-mono text-[#FF2E63] hover:underline pt-1"
                  >
                    {expandStoryline ? <>COLLAPSE STORYLINE <ChevronUp className="w-3.5 h-3.5" /></> : <>READ FULL STORYLINE <ChevronDown className="w-3.5 h-3.5" /></>}
                  </button>
                </div>
              )}

              {/* Keywords Tag Cloud */}
              {details.keywords && details.keywords.length > 0 && (
                <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap gap-1.5 items-center">
                  <Tag className="w-3.5 h-3.5 text-[#8B8B9A]" />
                  {details.keywords.map((kw) => (
                    <span key={kw} className="px-2 py-0.5 rounded bg-[#1A1A22] text-[10px] font-mono text-[#8B8B9A]">
                      #{kw}
                    </span>
                  ))}
                </div>
              )}
            </GlassCard>

            {/* Screenshot & Artwork Gallery */}
            {(hasScreenshots || hasArtworks) && (
              <GlassCard glow="cyan" className="space-y-4">
                <h3 className="font-display font-black text-xl text-white uppercase tracking-wide flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-[#00E5FF]" /> Screenshot &amp; Artwork Gallery
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {/* Artworks */}
                  {details.artworks?.map((art) => (
                    <div
                      key={art.id}
                      onClick={() => setSelectedMedia({ url: art.original_url || art.url, title: 'Artwork' })}
                      className="relative h-36 rounded-xl overflow-hidden border border-white/10 hover:border-[#00E5FF] transition-all cursor-pointer group"
                    >
                      <img src={art.url} alt="Artwork" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      <span className="absolute bottom-2 left-2 px-1.5 py-0.5 rounded bg-black/70 text-[9px] font-mono text-[#00E5FF]">ARTWORK</span>
                    </div>
                  ))}

                  {/* Screenshots */}
                  {details.screenshots?.map((ss) => (
                    <div
                      key={ss.id}
                      onClick={() => setSelectedMedia({ url: ss.original_url || ss.url, title: 'Screenshot' })}
                      className="relative h-36 rounded-xl overflow-hidden border border-white/10 hover:border-[#FF2E63] transition-all cursor-pointer group"
                    >
                      <img src={ss.url} alt="Screenshot" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                  ))}
                </div>
              </GlassCard>
            )}

            {/* DLCs & Expansions */}
            {((details.dlcs && details.dlcs.length > 0) || (details.expansions && details.expansions.length > 0)) && (
              <GlassCard glow="purple" className="space-y-4">
                <h3 className="font-display font-black text-lg text-white uppercase tracking-wide flex items-center gap-2">
                  <Package className="w-5 h-5 text-[#9D4EDD]" /> DLCs &amp; Expansions
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {details.dlcs?.map((dlc) => (
                    <div
                      key={dlc.id}
                      onClick={() => navigate(`/games/${dlc.id}`)}
                      className="p-3 rounded-xl bg-[#121218] border border-white/10 hover:border-[#9D4EDD] transition-colors cursor-pointer flex items-center justify-between"
                    >
                      <span className="text-xs font-mono text-white font-bold truncate">{dlc.name}</span>
                      <span className="text-[10px] font-mono text-[#9D4EDD] shrink-0">DLC</span>
                    </div>
                  ))}
                  {details.expansions?.map((exp) => (
                    <div
                      key={exp.id}
                      onClick={() => navigate(`/games/${exp.id}`)}
                      className="p-3 rounded-xl bg-[#121218] border border-white/10 hover:border-[#00E5FF] transition-colors cursor-pointer flex items-center justify-between"
                    >
                      <span className="text-xs font-mono text-white font-bold truncate">{exp.name}</span>
                      <span className="text-[10px] font-mono text-[#00E5FF] shrink-0">EXPANSION</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            )}

            {/* Similar Titles Grid — uses exact same GameCard component as Games Page */}
            {details.similar_games && details.similar_games.length > 0 && (
              <GlassCard glow="pink" className="space-y-4">
                <h3 className="font-display font-black text-xl text-white uppercase tracking-wide flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#FF2E63]" /> Similar Titles You Might Like
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {details.similar_games.slice(0, 4).map((sim) => {
                    // Adapt similar game to IGDBGame shape for GameCard
                    const simGame: IGDBGame = {
                      id: sim.id,
                      slug: String(sim.id),
                      name: sim.name,
                      cover_url: sim.cover_url,
                      release_date: null,
                      rating: null,
                      rating_count: 0,
                      genres: [],
                      platforms: []
                    };
                    return <GameCard key={sim.id} game={simGame} />;
                  })}
                </div>
              </GlassCard>
            )}

          </div>

          {/* Right Column: Telemetry Sidebar */}
          <div className="space-y-6">

            {/* Telemetry Brief GlassCard */}
            <GlassCard glow="cyan">
              <h4 className="font-display font-black text-base text-white uppercase tracking-wider mb-4 border-l-2 border-[#00E5FF] pl-2.5">
                Telemetry Brief
              </h4>

              <div className="space-y-4 text-xs font-mono">
                <div>
                  <span className="text-[#8B8B9A] block">RELEASE DATE</span>
                  <span className="text-white font-bold">{details.release_date_formatted || details.release_date || 'N/A'}</span>
                </div>

                {/* Age Ratings */}
                {details.age_ratings && details.age_ratings.length > 0 && (
                  <div>
                    <span className="text-[#8B8B9A] block mb-1">AGE RATING</span>
                    <div className="flex flex-wrap gap-1.5">
                      {details.age_ratings.map((ar, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/40 text-[10px] font-bold">
                          <ShieldCheck className="w-3 h-3 inline mr-1" />
                          {ar.label}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Developers */}
                <div>
                  <span className="text-[#8B8B9A] block">DEVELOPERS</span>
                  <span className="text-white font-bold">
                    {details.developers?.length > 0 ? details.developers.join(', ') : 'Independent Studio'}
                  </span>
                </div>

                {/* Publishers */}
                <div>
                  <span className="text-[#8B8B9A] block">PUBLISHERS</span>
                  <span className="text-white font-bold">
                    {details.publishers?.length > 0 ? details.publishers.join(', ') : 'Independent'}
                  </span>
                </div>

                {/* Game Modes */}
                {details.game_modes && details.game_modes.length > 0 && (
                  <div>
                    <span className="text-[#8B8B9A] block">GAME MODES</span>
                    <span className="text-white font-bold">{details.game_modes.join(', ')}</span>
                  </div>
                )}

                {/* Player Perspectives */}
                {details.player_perspectives && details.player_perspectives.length > 0 && (
                  <div>
                    <span className="text-[#8B8B9A] block">PERSPECTIVES</span>
                    <span className="text-white font-bold">{details.player_perspectives.join(', ')}</span>
                  </div>
                )}

                {/* Themes */}
                {details.themes && details.themes.length > 0 && (
                  <div>
                    <span className="text-[#8B8B9A] block">THEMES</span>
                    <span className="text-[#00E5FF]">{details.themes.join(', ')}</span>
                  </div>
                )}

                {/* Platforms */}
                <div>
                  <span className="text-[#8B8B9A] block">PLATFORMS</span>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {details.platforms?.map((p) => (
                      <span key={p.id} className="px-2 py-0.5 rounded bg-[#1A1A22] border border-white/10 text-[10px] text-[#00E5FF]">
                        {p.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <NeonButton variant="primary" className="w-full" onClick={() => navigate('/booking')}>
                  BOOK RIG TO PLAY
                </NeonButton>
              </div>
            </GlassCard>

            {/* Official Links Section */}
            {details.websites && details.websites.length > 0 && (
              <GlassCard glow="purple">
                <h4 className="font-display font-black text-base text-[#F5F5FA] uppercase tracking-wider mb-4 border-l-2 border-[#9D4EDD] pl-2.5 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#9D4EDD]" /> Official Hub Links
                </h4>

                <div className="flex flex-col gap-2 font-mono text-xs">
                  {details.websites.map((w, idx) => (
                    <a
                      key={idx}
                      href={w.url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl bg-[#121218] border border-white/10 hover:border-[#9D4EDD] hover:text-[#9D4EDD] transition-colors flex items-center justify-between text-[#8B8B9A]"
                    >
                      <span>{w.category}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              </GlassCard>
            )}

          </div>
        </div>

      </PageContainer>

      {/* Media Lightbox Modal */}
      <Modal isOpen={Boolean(selectedMedia)} onClose={() => setSelectedMedia(null)} maxWidth="4xl">
        {selectedMedia && (
          <div className="space-y-2 text-center">
            <img src={selectedMedia.url} alt={selectedMedia.title || 'Media'} className="w-full h-auto rounded-xl object-contain max-h-[85vh] mx-auto" />
            {selectedMedia.title && (
              <span className="text-xs font-mono text-[#8B8B9A]">{selectedMedia.title}</span>
            )}
          </div>
        )}
      </Modal>

    </div>
  );
};
