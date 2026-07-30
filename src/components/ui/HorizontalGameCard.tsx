import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Gamepad2 } from 'lucide-react';

export interface GameMarqueeItem {
  id: string | number;
  slug?: string;
  title: string;
  genre?: string;
  rating: number;
  secondaryStat?: string;
  image?: string;
  rank?: number;
}

interface HorizontalGameCardProps {
  game: GameMarqueeItem;
  ratingColor?: 'pink' | 'gold';
  onClick?: () => void;
}

export const HorizontalGameCard: React.FC<HorizontalGameCardProps> = ({
  game,
  ratingColor = 'pink',
  onClick,
}) => {
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      // Prefer slug for exact IGDB lookup (e.g. "valorant")
      navigate(`/games/${game.slug ?? game.id}`);
    }
  };


  const isGold = ratingColor === 'gold';
  const starClass = isGold ? 'text-[#F59E0B] fill-[#F59E0B]' : 'text-[#FF2E63] fill-[#FF2E63]';

  return (
    <div
      onClick={handleClick}
      style={{
        willChange: 'transform',
        transform: 'translate3d(0,0,0)',
        backfaceVisibility: 'hidden',
      }}
      className="w-[170px] sm:w-[190px] h-[230px] sm:h-[250px] shrink-0 rounded-2xl overflow-hidden relative group cursor-pointer border border-white/10 hover:border-[#FF2E63]/80 hover:-translate-y-1.5 hover:shadow-[0_10px_30px_rgba(255,46,99,0.3)] transition-transform duration-300 ease-out transition-colors select-none bg-[#121218] gpu-layer"
    >
      {/* RANK BADGE (Top-Left for Top Rated Row 2) */}
      {game.rank && (
        <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded-md bg-[#FF2E63] text-white font-mono text-[10px] font-black tracking-wider shadow-xl z-20 border border-white/30">
          #{game.rank}
        </div>
      )}

      {/* RATING BADGE (Revealed Top-Right on Hover — solid GPU friendly bg) */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 px-1.5 py-0.5 rounded-md bg-[#0A0A0F]/90 border border-[#F59E0B]/50 flex items-center gap-1 text-[10px] font-mono text-[#F59E0B] font-bold shadow-lg z-20">
        <Star className={`w-3 h-3 ${starClass}`} />
        <span>{game.rating.toFixed(1)}</span>
      </div>

      {/* FULL POSTER COVER IMAGE OR CYBER PLACEHOLDER */}
      {game.image && !imageError ? (
        <img
          src={game.image}
          alt={game.title}
          loading="lazy"
          decoding="async"
          onError={() => setImageError(true)}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          style={{ willChange: 'transform' }}
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-[#1A1A24] via-[#121218] to-[#FF2E63]/25 flex flex-col items-center justify-center p-3 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-cyber-grid opacity-30" />
          <div className="w-10 h-10 rounded-xl bg-[#FF2E63]/20 border border-[#FF2E63]/40 flex items-center justify-center mb-1.5 shadow-[0_0_15px_rgba(255,46,99,0.3)] z-10">
            <Gamepad2 className="w-5 h-5 text-[#FF2E63]" />
          </div>
          <span className="text-[11px] font-display font-bold text-white uppercase tracking-wide truncate w-full z-10">
            {game.title}
          </span>
          <span className="text-[9px] font-mono text-[#00E5FF] mt-0.5 z-10">
            {game.genre || 'ESPORTS'}
          </span>
        </div>
      )}

      {/* MINIMAL TITLE OVERLAY (Dark Gradient Scrim at Bottom) */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-[#0A0A0F]/45 to-transparent p-3 flex flex-col justify-end pointer-events-none">
        <h4 className="font-display font-bold text-xs sm:text-sm text-[#F5F5FA] uppercase tracking-wide truncate group-hover:text-[#FF2E63] transition-colors duration-200 drop-shadow-md">
          {game.title}
        </h4>
      </div>
    </div>
  );
};
