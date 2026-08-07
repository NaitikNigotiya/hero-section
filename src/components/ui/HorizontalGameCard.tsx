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
  ratingColor?: 'pink' | 'gold'; // kept for API compat
  onClick?: () => void;
}

export const HorizontalGameCard: React.FC<HorizontalGameCardProps> = ({
  game,
  onClick,
}) => {
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      navigate(`/games/${game.slug ?? game.id}`);
    }
  };

  return (
    <div
      onClick={handleClick}
      style={{
        willChange: 'transform',
        transform: 'translate3d(0,0,0)',
        backfaceVisibility: 'hidden',
      }}
      className="w-[170px] sm:w-[190px] h-[230px] sm:h-[250px] shrink-0 rounded-2xl overflow-hidden relative group cursor-pointer border border-white/[.08] hover:border-white/[.18] hover:-translate-y-1 hover:shadow-[var(--shadow-hover)] transition-all duration-220 ease-out select-none bg-[#181818] gpu-layer"
    >
      {/* Rank Badge */}
      {game.rank && (
        <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded-md bg-[#090909]/90 border border-white/[.12] text-[#A1A1A1] font-small-label text-[10px] z-20">
          #{game.rank}
        </div>
      )}

      {/* Rating Badge (hover reveal) */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 px-1.5 py-0.5 rounded-md bg-[#090909]/90 border border-white/[.12] flex items-center gap-1 text-[10px] font-small-label text-[#A1A1A1] z-20">
        <Star className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]" />
        <span>{game.rating.toFixed(1)}</span>
      </div>

      {/* Cover Image or Placeholder */}
      {game.image && !imageError ? (
        <img
          src={game.image}
          alt={game.title}
          loading="lazy"
          decoding="async"
          onError={() => setImageError(true)}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out brightness-90 group-hover:brightness-80"
          style={{ willChange: 'transform' }}
        />
      ) : (
        <div className="w-full h-full bg-[#151515] flex flex-col items-center justify-center p-3 text-center">
          <div className="w-10 h-10 rounded-xl bg-white/[.06] border border-white/[.08] flex items-center justify-center mb-1.5">
            <Gamepad2 className="w-5 h-5 text-[#737373]" />
          </div>
          <span className="text-[11px] font-card font-semibold text-[#A1A1A1] truncate w-full">
            {game.title}
          </span>
          <span className="text-[9px] font-small-label text-[#737373] mt-0.5">
            {game.genre || 'Gaming'}
          </span>
        </div>
      )}

      {/* Bottom gradient scrim + title */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/40 to-transparent p-3 flex flex-col justify-end pointer-events-none">
        <h4 className="font-card font-semibold text-xs sm:text-sm text-[#F5F5F5] truncate drop-shadow-md">
          {game.title}
        </h4>
      </div>
    </div>
  );
};
