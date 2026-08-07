import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Monitor, Tv, Headset, Disc, Users, Trophy, ChevronRight } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { Station } from '../../data/stationsData';

interface StationCardProps {
  station: Station;
}

export const StationCard: React.FC<StationCardProps> = ({ station }) => {
  const navigate = useNavigate();

  const renderIcon = () => {
    switch (station.iconName) {
      case 'Monitor': return <Monitor className="w-5 h-5" />;
      case 'Tv': return <Tv className="w-5 h-5" />;
      case 'Headset': return <Headset className="w-5 h-5" />;
      case 'Disc': return <Disc className="w-5 h-5" />;
      case 'Users': return <Users className="w-5 h-5" />;
      case 'Trophy': return <Trophy className="w-5 h-5" />;
      default: return <Monitor className="w-5 h-5" />;
    }
  };

  const handleCardClick = () => {
    navigate(`/stations/${station.id}`);
  };

  const handleBookClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  // Per-glow colored icon styling (no neon, just tinted)
  let iconStyle = 'bg-[#FF3D6E]/12 border-[#FF3D6E]/25 text-[#FF3D6E]';
  let cardGlow: 'pink' | 'purple' | 'cyan' | 'none' = 'pink';
  if (station.glow === 'purple') {
    iconStyle = 'bg-[#9D4EDD]/12 border-[#9D4EDD]/25 text-[#9D4EDD]';
    cardGlow = 'purple';
  } else if (station.glow === 'cyan') {
    iconStyle = 'bg-[#9D4EDD]/12 border-[#9D4EDD]/25 text-[#9D4EDD]';
    cardGlow = 'purple';
  }

  const bookTarget = station.id === 'pool-retro-arcade' ? '/gallery' : '/booking';
  const bookLabel =
    station.id === 'pool-retro-arcade'
      ? 'View photos'
      : `Book ${station.title.split(' ')[0]}`;

  return (
    <GlassCard
      glow={cardGlow}
      onClick={handleCardClick}
      className="cursor-pointer flex flex-col justify-between hover:scale-[1.005] transition-transform duration-220"
    >
      <div>
        <div className="flex items-center justify-between mb-5">
          {/* Colored icon */}
          <div className={`p-2.5 rounded-xl border ${iconStyle}`}>
            {renderIcon()}
          </div>
          {/* Price pill */}
          <span className="px-3 py-1 rounded-lg bg-white/[.06] border border-white/[.08] text-xs font-price font-semibold text-[#F5F5F5]">
            {station.price}
          </span>
        </div>
        <h3 className="font-card-heading font-bold text-lg text-[#F5F5F5] transition-colors leading-snug">
          {station.title}
        </h3>
        <p className="text-xs text-[#737373] mt-2 leading-relaxed font-body">
          {station.shortDescription}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-white/[.08] flex items-center justify-between text-xs">
        <span className="font-caption text-[11px] text-[#9D4EDD] uppercase tracking-[0.08em]">{station.availability}</span>
        <Link
          to={bookTarget}
          onClick={handleBookClick}
          className="text-[#FF3D6E] hover:text-white flex items-center gap-1 font-button font-medium transition-colors z-10"
        >
          {bookLabel} <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </GlassCard>
  );
};
