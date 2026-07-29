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

  // Pointer Drag tracking
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef<number>(0);
  const currentDragDeltaRef = useRef<number>(0);

  const total = stations.length;

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleCardClick = (index: number, station: Station) => {
    if (index === activeIndex) {
      navigate(`/stations/${station.id}`);
    } else {
      setActiveIndex(index);
    }
  };

  // Continuous rotating loop (every 3.5s) — pauses on hover for user inspection
  useEffect(() => {
    if (isHovered || total <= 1) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3500);

    return () => clearInterval(timer);
  }, [isHovered, total]);

  // Pointer drag handlers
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
      if (delta < 0) {
        handleNext();
      } else {
        handlePrev();
      }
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
      
      {/* 3D Perspective Carousel Viewport — Landscape Ratio */}
      <div
        className="relative w-full h-[320px] xs:h-[350px] sm:h-[380px] flex items-center justify-center select-none touch-pan-y overflow-visible"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ perspective: '1200px' }}
      >
        {stations.map((st, index) => {
          // Calculate shortest circular offset for infinite 3D cylinder loop
          let offset = (index - activeIndex) % total;
          if (offset > Math.floor(total / 2)) offset -= total;
          if (offset < -Math.floor(total / 2)) offset += total;

          const absOffset = Math.abs(offset);

          // Responsive offset translation for landscape cards
          const translateX = offset * 260;
          const translateZ = absOffset === 0 ? 0 : absOffset === 1 ? -160 : -350;
          const rotateY = offset === 0 ? 0 : offset > 0 ? -28 : 28;
          const scale = absOffset === 0 ? 1 : absOffset === 1 ? 0.82 : 0.62;
          const opacity = absOffset === 0 ? 1 : absOffset === 1 ? 0.75 : 0;
          const zIndex = 20 - absOffset;
          const pointerEvents = absOffset <= 1 ? 'auto' : 'none';

          const isCenter = offset === 0;

          let glowBorder = "border-[#FF2E63] shadow-[0_0_45px_rgba(255,46,99,0.5)]";
          let tagColor = "bg-[#FF2E63]/20 border-[#FF2E63] text-[#FF2E63]";

          if (st.glow === 'purple') {
            glowBorder = "border-[#9D4EDD] shadow-[0_0_45px_rgba(157,78,221,0.5)]";
            tagColor = "bg-[#9D4EDD]/20 border-[#9D4EDD] text-[#9D4EDD]";
          } else if (st.glow === 'cyan') {
            glowBorder = "border-[#00E5FF] shadow-[0_0_45px_rgba(0,229,255,0.5)]";
            tagColor = "bg-[#00E5FF]/20 border-[#00E5FF] text-[#00E5FF]";
          }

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
                transition: 'transform 0.65s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.65s ease',
                backfaceVisibility: 'hidden',
              }}
              className={`absolute w-[320px] xs:w-[420px] sm:w-[540px] lg:w-[620px] h-[270px] xs:h-[310px] sm:h-[340px] rounded-3xl bg-[#121218]/95 border cursor-pointer overflow-hidden flex flex-col justify-between gpu-layer ${
                isCenter ? glowBorder : 'border-white/15 hover:border-white/40'
              }`}
            >
              {/* HUD Corner Brackets */}
              <span className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#FF2E63] rounded-tl-3xl z-30" />
              <span className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#FF2E63] rounded-br-3xl z-30" />

              {/* Background Cover Image */}
              <div className="absolute inset-0 w-full h-full bg-[#1A1A22] overflow-hidden">
                <img
                  src={st.heroImage}
                  alt={st.title}
                  className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 transition-transform duration-700"
                />
                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-[#0A0A0F]/75 to-[#0A0A0F]/20" />
              </div>

              {/* TOP CONTENT: Category Tag & Price Badge */}
              <div className="relative z-20 p-4 sm:p-5 flex items-center justify-between">
                <div className={`px-3 py-1 rounded-full border text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 backdrop-blur-md ${tagColor}`}>
                  {renderIcon(st.iconName)}
                  <span>{st.category}</span>
                </div>

                <span className="px-3 py-1 rounded-full bg-black/85 backdrop-blur-md border border-white/20 text-[10px] sm:text-[11px] font-mono text-white font-bold shadow-lg">
                  {st.price}
                </span>
              </div>

              {/* BOTTOM CONTENT: Landscape Layout */}
              <div className="relative z-20 p-4 sm:p-5 pt-0 mt-auto flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3">
                <div className="space-y-1 max-w-sm sm:max-w-md">
                  <span className="text-[10px] font-mono text-[#00E5FF] uppercase font-bold tracking-widest block">
                    {st.availability}
                  </span>
                  <h3 className="font-display font-black text-xl sm:text-2xl text-white uppercase tracking-tight leading-tight drop-shadow-md">
                    {st.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#8B8B9A] font-sans leading-snug line-clamp-2">
                    {st.shortDescription}
                  </p>

                  {/* Key Spec Chips */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {st.specs.slice(0, 3).map((spec, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-black/75 border border-white/10 text-[9px] sm:text-[10px] font-mono text-white font-medium">
                        {spec.value.split(' ')[0]} {spec.value.split(' ')[1]}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 pt-1 sm:pt-0">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate('/booking');
                    }}
                    className="flex-1 sm:flex-none py-2 px-4 rounded-xl bg-[#FF2E63] hover:bg-[#FF3D7F] text-white text-[11px] font-mono font-extrabold uppercase tracking-wider shadow-[0_0_15px_rgba(255,46,99,0.5)] transition-all"
                  >
                    BOOK RIG
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/stations/${st.id}`);
                    }}
                    className="py-2 px-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 transition-all"
                  >
                    SPECS <ArrowRight className="w-3.5 h-3.5 text-[#00E5FF]" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination Dot Indicator Pills */}
      <div className="flex items-center justify-center gap-2 mt-6">
        {stations.map((st, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={st.id}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-8 bg-[#FF2E63] shadow-[0_0_12px_#FF2E63]'
                  : 'w-2 bg-white/20 hover:bg-white/50'
              }`}
              aria-label={`Go to station ${idx + 1}`}
            />
          );
        })}
      </div>

    </div>
  );
};

