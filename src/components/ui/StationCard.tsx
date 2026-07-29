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
      case 'Monitor':
        return <Monitor className="w-6 h-6" />;
      case 'Tv':
        return <Tv className="w-6 h-6" />;
      case 'Headset':
        return <Headset className="w-6 h-6" />;
      case 'Disc':
        return <Disc className="w-6 h-6" />;
      case 'Users':
        return <Users className="w-6 h-6" />;
      case 'Trophy':
        return <Trophy className="w-6 h-6" />;
      default:
        return <Monitor className="w-6 h-6" />;
    }
  };

  const handleCardClick = () => {
    navigate(`/stations/${station.id}`);
  };

  const handleBookClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  let iconBgClass = 'bg-[#FF2E63]/20 border-[#FF2E63] text-[#FF2E63]';
  let priceBgClass = 'bg-[#FF2E63]/10 border-[#FF2E63]/30 text-[#FF2E63]';
  let bookTextClass = 'text-[#FF2E63]';

  if (station.glow === 'purple') {
    iconBgClass = 'bg-[#9D4EDD]/20 border-[#9D4EDD] text-[#9D4EDD]';
    priceBgClass = 'bg-[#9D4EDD]/10 border-[#9D4EDD]/30 text-[#9D4EDD]';
    bookTextClass = 'text-[#9D4EDD]';
  } else if (station.glow === 'cyan') {
    iconBgClass = 'bg-[#00E5FF]/20 border-[#00E5FF] text-[#00E5FF]';
    priceBgClass = 'bg-[#00E5FF]/10 border-[#00E5FF]/30 text-[#00E5FF]';
    bookTextClass = 'text-[#00E5FF]';
  }

  const bookTarget = station.id === 'pool-retro-arcade' ? '/gallery' : '/booking';
  const bookLabel =
    station.id === 'pool-retro-arcade'
      ? 'View Photos'
      : `Book ${station.title.split(' ')[0]}`;

  return (
    <GlassCard
      glow={station.glow}
      onClick={handleCardClick}
      className="cursor-pointer flex flex-col justify-between group hover:scale-[1.01] transition-transform duration-300"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 rounded-xl border ${iconBgClass}`}>
            {renderIcon()}
          </div>
          <span className={`px-3 py-1 rounded-full border text-xs font-mono ${priceBgClass}`}>
            {station.price}
          </span>
        </div>
        <h3 className="font-display font-black text-xl text-[#F5F5FA] uppercase tracking-wide group-hover:text-[#FF2E63] transition-colors">
          {station.title}
        </h3>
        <p className="text-xs text-[#8B8B9A] mt-2 leading-relaxed">
          {station.shortDescription}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
        <span className="text-[#00E5FF]">{station.availability}</span>
        <Link
          to={bookTarget}
          onClick={handleBookClick}
          className={`${bookTextClass} hover:underline flex items-center gap-1 font-bold z-10`}
        >
          {bookLabel} <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </GlassCard>
  );
};
