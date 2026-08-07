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
      className="group relative w-full h-[360px] sm:h-[400px] rounded-2xl overflow-hidden cursor-pointer border border-white/[.08] hover:border-white/[.18] transition-all duration-220 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] hover:-translate-y-1 bg-[#181818] select-none flex flex-col justify-between gpu-layer"
    >
      {/* ── 1. Poster Cover Art ── */}
      <div className="absolute inset-0 w-full h-full bg-[#151515] overflow-hidden">
        {game.cover_url ? (
          <img
            src={game.cover_url}
            alt={game.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 ease-out brightness-90 group-hover:brightness-80"
            style={{ willChange: 'transform' }}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#151515]">
            <Gamepad2 className="w-10 h-10 text-[#737373] mb-2" />
            <span className="text-xs font-mono text-[#737373] uppercase tracking-wider">{game.name}</span>
          </div>
        )}

        {/* Bottom gradient scrim for title legibility */}
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#090909] via-[#090909]/65 to-transparent pointer-events-none" />
      </div>

      {/* ── 2. IGDB Score Pill ── */}
      {game.rating && (
        <div className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-md bg-[#090909]/90 border border-white/[.12] flex items-center gap-1.5 text-[11px] font-small-label text-[#A1A1A1]">
          <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
          <span>{Math.round(game.rating)}</span>
        </div>
      )}

      {/* ── 3. Base Title Overlay ── */}
      <div className="relative z-10 p-4 mt-auto w-full group-hover:opacity-0 sm:group-hover:opacity-0 transition-opacity duration-200">
        <h3 className="font-card-heading font-semibold text-sm sm:text-base text-white line-clamp-2">
          {game.name}
        </h3>
        <div className="flex items-center justify-between text-[11px] font-caption text-[#737373] mt-1.5">
          <span>{releaseYear}</span>
          <span className="text-[#A1A1A1] flex items-center gap-1 font-caption">
            Details <ArrowRight className="w-3 h-3" />
          </span>
        </div>
      </div>

      {/* ── 4. Desktop Hover Overlay ── */}
      <div className="hidden sm:flex absolute inset-0 z-20 bg-[#090909]/94 p-5 flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-220 ease-out pointer-events-none group-hover:pointer-events-auto rounded-2xl">

        {/* Top Section */}
        <div>
          <div className="flex items-center justify-between text-xs font-caption mb-3">
            <span className="px-2.5 py-0.5 rounded bg-white/[.07] text-[#A1A1A1] border border-white/[.08]">
              {releaseYear}
            </span>
            <div className="flex items-center gap-1 text-[#A1A1A1] font-caption">
              <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
              <span>{starRating > 0 ? `${starRating} / 5` : '—'}</span>
            </div>
          </div>

          <h3 className="font-card-heading font-semibold text-base text-white line-clamp-2">
            {game.name}
          </h3>

          {/* Genre Chips */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {game.genres?.slice(0, 3).map((g) => (
              <span key={g.id} className="px-2 py-0.5 rounded bg-white/[.06] border border-white/[.08] text-[10px] font-caption text-[#737373]">
                {g.name}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="space-y-2 pt-4 border-t border-white/[.08]">
          <button
            onClick={handlePlayClick}
            className="w-full py-2.5 px-4 rounded-xl bg-[#FF3D6E] hover:brightness-110 text-white text-xs font-button font-semibold flex items-center justify-center gap-2 transition-all duration-200"
          >
            <Monitor className="w-4 h-4" /> Book a session
          </button>

          <div className="text-center text-xs font-small-label text-[#A1A1A1] flex items-center justify-center gap-1 py-1 hover:text-white transition-colors">
            <span>View details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </div>
  );
};
