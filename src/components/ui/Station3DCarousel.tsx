import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Monitor, Tv, Headset, Disc, Users, Trophy } from 'lucide-react';
import { Station } from '../../data/stationsData';

interface Station3DCarouselProps {
  stations: Station[];
}

export const Station3DCarousel: React.FC<Station3DCarouselProps> = ({ stations }) => {
  const navigate = useNavigate();

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef<number>(0);
  const currentDragDeltaRef = useRef<number>(0);

  const total = stations.length;

  const handleNext = () => { setActiveIndex((prev) => (prev + 1) % total); };
  const handlePrev = () => { setActiveIndex((prev) => (prev - 1 + total) % total); };

  const handleCardClick = (index: number, station: Station) => {
    if (index === activeIndex) {
      navigate(`/stations/${station.id}`);
    } else {
      setActiveIndex(index);
    }
  };

  useEffect(() => {
    if (isHovered || total <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3500);
    return () => clearInterval(timer);
  }, [isHovered, total]);

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    startXRef.current = e.clientX;
    currentDragDeltaRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    currentDragDeltaRef.current = e.clientX - startXRef.current;
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    const delta = currentDragDeltaRef.current;
    if (Math.abs(delta) > 40) {
      delta < 0 ? handleNext() : handlePrev();
    }
  };

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Monitor': return <Monitor className="w-4 h-4" />;
      case 'Tv': return <Tv className="w-4 h-4" />;
      case 'Headset': return <Headset className="w-4 h-4" />;
      case 'Disc': return <Disc className="w-4 h-4" />;
      case 'Users': return <Users className="w-4 h-4" />;
      case 'Trophy': return <Trophy className="w-4 h-4" />;
      default: return <Monitor className="w-4 h-4" />;
    }
  };

  return (
    <div className="relative w-full flex flex-col items-center justify-center my-2">

      {/* 3D Carousel */}
      <div
        className="relative w-full h-[370px] xs:h-[410px] sm:h-[450px] flex items-center justify-center select-none touch-pan-y overflow-visible"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ perspective: '1200px' }}
      >
        {stations.map((st, index) => {
          let offset = (index - activeIndex) % total;
          if (offset > Math.floor(total / 2)) offset -= total;
          if (offset < -Math.floor(total / 2)) offset += total;

          const absOffset = Math.abs(offset);
          const translateX = offset * 270;
          const translateZ = absOffset === 0 ? 0 : absOffset === 1 ? -170 : -370;
          const rotateY = offset === 0 ? 0 : offset > 0 ? -28 : 28;
          const scale = absOffset === 0 ? 1 : absOffset === 1 ? 0.82 : 0.62;
          const opacity = absOffset === 0 ? 1 : absOffset === 1 ? 0.6 : 0;
          const zIndex = 20 - absOffset;
          const pointerEvents = absOffset <= 1 ? 'auto' : 'none';
          const isCenter = offset === 0;

          // Per-station type color — no glow
          let tagStyle = 'bg-[#FF3D6E]/12 border-[#FF3D6E]/30 text-[#FF3D6E]';
          if (st.glow === 'purple') tagStyle = 'bg-[#9D4EDD]/12 border-[#9D4EDD]/30 text-[#9D4EDD]';
          if (st.glow === 'cyan') tagStyle = 'bg-[#9D4EDD]/12 border-[#9D4EDD]/30 text-[#9D4EDD]';

          return (
            <div
              key={st.id}
              onClick={() => handleCardClick(index, st)}
              style={{
                willChange: 'transform, opacity',
                transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex,
                pointerEvents,
                transition: 'transform 0.65s cubic-bezier(0.16,1,0.3,1), opacity 0.65s ease',
                backfaceVisibility: 'hidden',
              }}
              className={`absolute w-[320px] xs:w-[430px] sm:w-[560px] lg:w-[640px] h-[310px] xs:h-[355px] sm:h-[390px] rounded-3xl bg-[#151515] border cursor-pointer overflow-hidden flex flex-col justify-between gpu-layer ${
                isCenter
                  ? 'border-[#FF3D6E]/40 shadow-[0_16px_48px_rgba(0,0,0,0.55)]'
                  : 'border-white/[.06] hover:border-white/[.14]'
              }`}
            >
              {/* Background Cover Image */}
              <div className="absolute inset-0 w-full h-full overflow-hidden">
                <img
                  src={st.heroImage}
                  alt={st.title}
                  className="w-full h-full object-cover brightness-75"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/65 to-transparent" />
              </div>

              {/* TOP: Category tag + price */}
              <div className="relative z-20 p-4 sm:p-5 flex items-center justify-between">
                <div className={`px-2.5 py-1 rounded-lg border text-[10px] sm:text-[11px] font-small-label flex items-center gap-1.5 ${tagStyle}`}>
                  {renderIcon(st.iconName)}
                  <span>{st.category}</span>
                </div>
                <span className="px-3 py-1 rounded-lg bg-black/70 border border-white/[.12] text-[10px] sm:text-[11px] font-price font-semibold text-white">
                  {st.price}
                </span>
              </div>

              {/* BOTTOM: Title + description + spec chips + buttons */}
              <div className="relative z-20 p-4 sm:p-6 pt-0 mt-auto flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
                <div className="space-y-1.5 max-w-sm sm:max-w-md">
                  <span className="text-[10px] font-small-label text-[#9D4EDD] uppercase tracking-widest block">
                    {st.availability}
                  </span>
                  <h3 className="font-card font-bold text-xl sm:text-2xl lg:text-3xl text-white leading-tight">
                    {st.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#A1A1A1] font-sans leading-relaxed line-clamp-2">
                    {st.shortDescription}
                  </p>

                  {/* Spec Chips */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {st.specs.slice(0, 3).map((spec, i) => (
                      <span key={i} className="px-2.5 py-0.5 rounded bg-white/[.07] border border-white/[.08] text-[9px] sm:text-[10px] font-small-label text-[#A1A1A1]">
                        {spec.value.split(' ')[0]} {spec.value.split(' ')[1]}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 pt-1 sm:pt-0">
                  <button
                    onClick={(e) => { e.stopPropagation(); navigate('/booking'); }}
                    className="flex-1 sm:flex-none py-2.5 px-4 rounded-xl bg-[#FF3D6E] hover:brightness-110 text-white text-[11px] font-button font-semibold tracking-wide transition-all duration-200"
                  >
                    Book session
                  </button>

                  <button
                    onClick={(e) => { e.stopPropagation(); navigate(`/stations/${st.id}`); }}
                    className="py-2.5 px-4 rounded-xl bg-white/[.07] hover:bg-white/[.12] border border-white/[.12] text-white text-[11px] font-button font-semibold flex items-center gap-1.5 transition-all duration-200"
                  >
                    Specs <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
