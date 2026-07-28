import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Star, Play, ExternalLink, ShieldAlert, Monitor, Film, Image as ImageIcon, ChevronDown, ChevronUp } from 'lucide-react';

import { RAWGGameDetails, RAWGTrailer, RAWGScreenshot } from '../types/rawg';
import { getGameDetails, getGameTrailers, getGameScreenshots, isRawgKeyAvailable } from '../services/rawgApi';
import { MOCK_GAMES } from '../data/mockGames';
import { GlassCard } from '../components/ui/GlassCard';
import { NeonButton } from '../components/ui/NeonButton';
import { Modal } from '../components/ui/Modal';

export const GameDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [details, setDetails] = useState<RAWGGameDetails | null>(null);
  const [trailers, setTrailers] = useState<RAWGTrailer[]>([]);
  const [screenshots, setScreenshots] = useState<RAWGScreenshot[]>([]);
  const [selectedTrailer, setSelectedTrailer] = useState<RAWGTrailer | null>(null);
  const [selectedScreenshot, setSelectedScreenshot] = useState<RAWGScreenshot | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [expandDescription, setExpandDescription] = useState(false);

  useEffect(() => {
    if (!id) return;

    let isMounted = true;
    setLoading(true);
    setError(false);

    if (!isRawgKeyAvailable()) {
      // Mock data fallback if no API key
      const mock = MOCK_GAMES.find((g) => String(g.id) === id) || MOCK_GAMES[0];
      setDetails({
        ...mock,
        description_raw: `${mock.name} is a high-octane competitive gaming masterpiece. Featured heavily in CyberZone LAN tournaments, this title offers intense mechanical gameplay, high skill ceiling, and squad battle modes.`,
        website: 'https://rawg.io',
        publishers: [{ id: 1, name: 'CyberZone Games' }],
        developers: [{ id: 1, name: 'Esports Studios' }]
      });
      setScreenshots([
        { id: 1, image: mock.background_image },
        { id: 2, image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80' }
      ]);
      setLoading(false);
      return;
    }

    Promise.all([
      getGameDetails(id),
      getGameTrailers(id),
      getGameScreenshots(id)
    ]).then(([detailRes, trailerRes, screenshotRes]) => {
      if (!isMounted) return;
      setDetails(detailRes);
      setTrailers(trailerRes);
      if (trailerRes.length > 0) setSelectedTrailer(trailerRes[0]);
      setScreenshots(screenshotRes);
      document.title = `${detailRes.name} — CyberZone Gaming Cafe`;
      setLoading(false);
    }).catch((err) => {
      console.error('Failed to load game details:', err);
      if (isMounted) {
        setError(true);
        setLoading(false);
      }
    });

    return () => {
      isMounted = false;
      document.title = 'CyberZone Gaming Cafe — Game Beyond Reality';
    };
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0F] pt-32 pb-24 px-6 max-w-7xl mx-auto text-center font-mono text-sm text-[#FF2E63]">
        LOADING GAME TELEMETRY & MEDIA...
      </div>
    );
  }

  if (error || !details) {
    return (
      <div className="min-h-screen bg-[#0A0A0F] pt-32 pb-24 px-6 max-w-lg mx-auto text-center">
        <ShieldAlert className="w-12 h-12 text-[#FF2E63] mx-auto mb-4" />
        <h2 className="font-display font-black text-2xl text-white uppercase">Game Telemetry Not Found</h2>
        <p className="text-xs text-[#8B8B9A] mt-2 font-mono">The requested game ID could not be retrieved from RAWG database.</p>
        <button
          onClick={() => navigate('/games')}
          className="mt-6 px-6 py-2.5 rounded-full bg-[#FF2E63] text-white text-xs font-subheading font-bold uppercase"
        >
          RETURN TO GAME LIBRARY
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-[#F5F5FA] pb-24">
      
      {/* Back Navigation Bar */}
      <div className="pt-24 px-6 sm:px-8 max-w-7xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-xs font-mono text-[#8B8B9A] hover:text-[#FF2E63] transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> BACK TO GAMES
        </button>
      </div>

      {/* Hero Backdrop Banner */}
      <div className="relative w-full h-[450px] sm:h-[550px] overflow-hidden">
        <img
          src={details.background_image}
          alt={details.name}
          className="w-full h-full object-cover filter brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-[#0A0A0F]/60 to-transparent" />

        <div className="absolute bottom-8 left-0 right-0 max-w-7xl mx-auto px-6 sm:px-8 flex flex-col items-start gap-4 z-10">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            {details.metacritic && (
              <span className={`px-3 py-1 rounded font-bold ${
                details.metacritic >= 80 ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50' : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50'
              }`}>
                METACRITIC {details.metacritic}
              </span>
            )}
            <span className="flex items-center gap-1 text-[#FF2E63] font-bold">
              <Star className="w-4 h-4 fill-current" /> {details.rating} / 5
            </span>
            <span className="text-[#8B8B9A]">{details.released}</span>
          </div>

          <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl text-white uppercase tracking-tight text-glow-pink">
            {details.name}
          </h1>

          <div className="flex flex-wrap gap-2">
            {details.genres?.map((g) => (
              <span key={g.id} className="px-3 py-1 rounded-full bg-[#121218] border border-[#FF2E63]/40 text-xs font-mono text-[#FF2E63]">
                {g.name}
              </span>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <NeonButton variant="primary" icon={<Monitor className="w-4 h-4" />} onClick={() => navigate('/booking')}>
              PLAY THIS AT CYBERZONE
            </NeonButton>
            {trailers.length > 0 && (
              <a href="#trailer-section" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#121218] border border-[#00E5FF]/40 text-xs font-subheading font-bold text-[#00E5FF] uppercase hover:bg-[#00E5FF]/10 transition-colors">
                <Play className="w-4 h-4 fill-current" /> WATCH TRAILER
              </a>
            )}
            {details.website && (
              <a href={details.website} target="_blank" rel="noreferrer" className="text-xs font-mono text-[#8B8B9A] hover:text-white flex items-center gap-1">
                Official Site <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Left Column: Description & Screenshots */}
        <div className="lg:col-span-2 space-y-12">
          
          {/* Trailer Player Section */}
          {trailers.length > 0 && (
            <div id="trailer-section" className="space-y-4">
              <h3 className="font-display font-black text-xl text-white uppercase tracking-wide flex items-center gap-2">
                <Film className="w-5 h-5 text-[#FF2E63]" /> Gameplay Trailer
              </h3>
              <div className="relative rounded-2xl overflow-hidden border border-[#FF2E63]/40 shadow-2xl bg-black">
                <video
                  controls
                  poster={selectedTrailer?.preview}
                  src={selectedTrailer?.data.max}
                  className="w-full h-[350px] sm:h-[450px] object-cover"
                />
              </div>
            </div>
          )}

          {/* About Section */}
          <GlassCard glow="pink" className="space-y-4">
            <h3 className="font-display font-black text-xl text-white uppercase tracking-wide">
              About {details.name}
            </h3>
            <div className={`text-xs sm:text-sm text-[#8B8B9A] font-sans leading-relaxed space-y-3 ${!expandDescription ? 'line-clamp-4' : ''}`}>
              {details.description_raw || 'No official description provided.'}
            </div>

            <button
              onClick={() => setExpandDescription(!expandDescription)}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#FF2E63] hover:underline pt-2"
            >
              {expandDescription ? <>SHOW LESS <ChevronUp className="w-4 h-4" /></> : <>READ FULL DESCRIPTION <ChevronDown className="w-4 h-4" /></>}
            </button>
          </GlassCard>

          {/* Screenshots Gallery */}
          {screenshots.length > 0 && (
            <div className="space-y-4">
              <h3 className="font-display font-black text-xl text-white uppercase tracking-wide flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-[#00E5FF]" /> Screenshot Telemetry
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {screenshots.map((ss) => (
                  <div
                    key={ss.id}
                    onClick={() => setSelectedScreenshot(ss)}
                    className="h-36 rounded-xl overflow-hidden border border-white/10 hover:border-[#00E5FF] transition-all cursor-pointer group"
                  >
                    <img src={ss.image} alt="Screenshot" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Metadata Panel */}
        <div className="space-y-6">
          <GlassCard glow="cyan">
            <h4 className="font-display font-black text-base text-white uppercase tracking-wider mb-4 border-l-2 border-[#00E5FF] pl-2.5">
              Telemetry Brief
            </h4>

            <div className="space-y-4 text-xs font-mono">
              <div>
                <span className="text-[#8B8B9A] block">RELEASE DATE</span>
                <span className="text-white font-bold">{details.released || 'N/A'}</span>
              </div>

              <div>
                <span className="text-[#8B8B9A] block">PUBLISHERS</span>
                <span className="text-white font-bold">{details.publishers?.map(p => p.name).join(', ') || 'Independent'}</span>
              </div>

              <div>
                <span className="text-[#8B8B9A] block">DEVELOPERS</span>
                <span className="text-white font-bold">{details.developers?.map(d => d.name).join(', ') || 'Independent Studio'}</span>
              </div>

              <div>
                <span className="text-[#8B8B9A] block">PLATFORMS AT CYBERZONE</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {details.platforms?.map(p => (
                    <span key={p.platform.id} className="px-2 py-0.5 rounded bg-[#1A1A22] border border-white/10 text-[10px] text-[#00E5FF]">
                      {p.platform.name}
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
        </div>
      </div>

      {/* Screenshot Lightbox Modal */}
      <Modal isOpen={Boolean(selectedScreenshot)} onClose={() => setSelectedScreenshot(null)} maxWidth="4xl">
        {selectedScreenshot && (
          <img src={selectedScreenshot.image} alt="Full screenshot" className="w-full h-auto rounded-xl object-contain max-h-[80vh]" />
        )}
      </Modal>
    </div>
  );
};
