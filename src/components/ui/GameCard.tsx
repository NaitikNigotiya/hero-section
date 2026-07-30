import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Monitor, ArrowRight, Gamepad2 } from 'lucide-react';
import { IGDBGame } from '../../types/igdb';
import { toStarRating, getReleaseYear } from '../../services/igdbApi';

interface GameCardProps {
  game: IGDBGame;
  onClick?: () => void;
}

export const GameCard: React.FC<GameCardProps> = ({ game, onClick }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    if (onClick) {
      onClick();
    } else {
      navigate(`/games/${game.slug ?? game.id}`);
    }
  };

  const handlePlayClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate('/booking');
  };

  const starRating = toStarRating(game.rating);
  const releaseYear = getReleaseYear(game.release_date);

  return (
    <div
      onClick={handleCardClick}
      style={{
        willChange: 'transform',
        transform: 'translate3d(0,0,0)',
        backfaceVisibility: 'hidden',
      }}
      className="group relative w-full h-[360px] sm:h-[400px] rounded-2xl overflow-hidden cursor-pointer border border-white/10 hover:border-[#FF2E63]/80 transition-colors duration-300 shadow-xl bg-[#121218] select-none flex flex-col justify-between gpu-layer"
    >
      {/* ── 1. Poster Cover Art ── */}
      <div className="absolute inset-0 w-full h-full bg-[#1A1A22] overflow-hidden">
        {game.cover_url ? (
          <img
            src={game.cover_url}
            alt={game.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out filter brightness-95 group-hover:brightness-90"
            style={{ willChange: 'transform' }}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#1A1A24] to-[#121218]">
            <Gamepad2 className="w-10 h-10 text-[#FF2E63] mb-2 opacity-50" />
            <span className="text-xs font-mono text-[#8B8B9A] uppercase tracking-wider">{game.name}</span>
          </div>
        )}

        {/* Permanent bottom gradient scrim for title legibility */}
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#0A0A0F] via-[#0A0A0F]/70 to-transparent pointer-events-none" />
      </div>

      {/* ── 2. Top-Right IGDB Score Pill (Always Visible) ── */}
      {game.rating && (
        <div className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-md bg-[#0A0A0F]/90 border border-[#F59E0B]/40 flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#F59E0B] shadow-lg">
          <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
          <span>{Math.round(game.rating)} IGDB</span>
        </div>
      )}

      {/* ── 3. Base Persistent Title Overlay (Mobile & Default Desktop) ── */}
      <div className="relative z-10 p-4 mt-auto w-full group-hover:opacity-0 sm:group-hover:opacity-0 transition-opacity duration-200">
        <h3 className="font-display font-black text-sm sm:text-base text-white uppercase tracking-wide line-clamp-2 drop-shadow-md group-hover:text-[#FF2E63] transition-colors">
          {game.name}
        </h3>
        
        <div className="flex items-center justify-between text-[11px] font-mono text-[#8B8B9A] mt-1.5">
          <span>{releaseYear}</span>
          <span className="text-[#00E5FF] flex items-center gap-1">
            DETAILS <ArrowRight className="w-3 h-3" />
          </span>
        </div>
      </div>

      {/* ── 4. Desktop Hover-Reveal Overlay (Reveals Year, Genres & Dual Actions) ── */}
      <div className="hidden sm:flex absolute inset-0 z-20 bg-[#0A0A0F]/92 p-5 flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-250 ease-out pointer-events-none group-hover:pointer-events-auto border border-[#FF2E63]/40 rounded-2xl">
        
        {/* Top Section */}
        <div>
          <div className="flex items-center justify-between text-xs font-mono mb-3">
            <span className="px-2.5 py-0.5 rounded bg-white/10 text-white font-bold border border-white/10">
              {releaseYear}
            </span>
            <div className="flex items-center gap-1 text-[#FF2E63] font-bold">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>{starRating > 0 ? `${starRating} / 5` : '—'}</span>
            </div>
          </div>

          <h3 className="font-display font-black text-base text-white uppercase tracking-wide line-clamp-2 group-hover:text-[#FF2E63] transition-colors">
            {game.name}
          </h3>

          {/* Genre Tag Chips */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {game.genres?.slice(0, 3).map((g) => (
              <span key={g.id} className="px-2 py-0.5 rounded bg-[#121218] border border-[#00E5FF]/40 text-[10px] font-mono text-[#00E5FF]">
                {g.name}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Actions Section */}
        <div className="space-y-2 pt-4 border-t border-white/10">
          <button
            onClick={handlePlayClick}
            className="w-full py-2.5 px-4 rounded-xl bg-[#FF2E63] hover:bg-[#FF2E63]/80 text-white text-xs font-subheading font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(255,46,99,0.4)] transition-all"
          >
            <Monitor className="w-4 h-4" /> PLAY AT ARENA
          </button>
          
          <div className="text-center text-xs font-mono text-[#00E5FF] group-hover:translate-x-0.5 transition-transform flex items-center justify-center gap-1 py-1">
            <span>VIEW DETAILS</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>

      </div>

    </div>
  );
};
