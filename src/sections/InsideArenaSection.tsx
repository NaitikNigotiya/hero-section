import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, ArrowRight } from 'lucide-react';
import { NeonButton } from '../components/ui/NeonButton';
import { Modal } from '../components/ui/Modal';

export interface StationItem {
  id: string;
  category: string;
  title: string;
  desc: string;
  image: string;
  stats: string;
}

interface InsideArenaSectionProps {
  items: StationItem[];
  onOpenTourModal: () => void;
}

export const InsideArenaSection: React.FC<InsideArenaSectionProps> = ({
  items,
  onOpenTourModal,
}) => {
  const navigate = useNavigate();

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [selectedGalleryMedia, setSelectedGalleryMedia] = useState<StationItem | null>(null);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // Drag tracking
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef<number>(0);
  const currentDragDeltaRef = useRef<number>(0);

  const total = items.length;

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleCardClick = (index: number, item: StationItem) => {
    if (index === activeIndex) {
      setSelectedGalleryMedia(item);
    } else {
      setActiveIndex(index);
    }
  };

  // Continuous rotating loop (every 3.2s) — pauses on hover for user inspection
  useEffect(() => {
    if (isHovered || total <= 1) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3200);

    return () => clearInterval(timer);
  }, [isHovered, total]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [total]);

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

  return (
    <section id="inside-arena" className="py-20 px-6 sm:px-8 max-w-7xl mx-auto border-t border-white/[0.06] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

        {/* ─────────────────────────────────────────────────────────────
            LEFT COLUMN (~40% desktop): Heading, Description, CTAs
        ───────────────────────────────────────────────────────────── */}
        <div className="lg:col-span-5 space-y-6 z-20">

          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#121218] border border-[#FF2E63]/30 text-[11px] font-mono text-[#FF2E63] uppercase tracking-widest shadow-[0_0_12px_rgba(255,46,99,0.2)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF2E63] animate-pulse" />
            <span>INSIDE THE GAME</span>
          </div>

          {/* Section Heading */}
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#F5F5FA] leading-tight">
            INSIDE CYBERZONE <span className="text-glow-pink text-[#FF2E63]">ARENA</span>
          </h2>

          {/* Subheading Description */}
          <p className="text-xs sm:text-sm text-[#8B8B9A] font-sans leading-relaxed">
            Explore our esports sanctuary — 240Hz battle stations, untethered VR arenas, 4K OLED couch lounges &amp; in-desk refreshment delivery.
          </p>

          {/* Two CTA Buttons Side-by-Side */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <NeonButton
              variant="primary"
              className="text-xs py-3 px-6"
              icon={<Play className="w-4 h-4 fill-current" />}
              onClick={onOpenTourModal}
            >
              VIEW CAFE TOUR
            </NeonButton>
            <NeonButton
              variant="outline"
              className="text-xs py-3 px-6 border-[#00E5FF]/50 text-[#00E5FF] hover:bg-[#00E5FF]/10"
              icon={<ArrowRight className="w-4 h-4" />}
              onClick={() => navigate('/gallery')}
            >
              GALLERY
            </NeonButton>
          </div>

        </div>

        {/* ─────────────────────────────────────────────────────────────
            RIGHT COLUMN (~60% desktop): Continuous 3D Rotating Loop Carousel
        ───────────────────────────────────────────────────────────── */}
        <div className="lg:col-span-7 relative flex items-center justify-center">

          {/* 3D Perspective Carousel Container */}
          <div
            className="relative w-full h-[400px] sm:h-[450px] flex items-center justify-center select-none touch-pan-y"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{ perspective: '1200px' }}
          >
            {items.map((item, index) => {
              // Calculate shortest circular offset for infinite 3D cylinder loop
              let offset = (index - activeIndex) % total;
              if (offset > Math.floor(total / 2)) offset -= total;
              if (offset < -Math.floor(total / 2)) offset += total;

              const absOffset = Math.abs(offset);

              // Responsive offset translation so left card does not crowd text column
              const translateX = offset * 165;
              const translateZ = absOffset === 0 ? 0 : absOffset === 1 ? -120 : -280;
              const rotateY = offset === 0 ? 0 : offset > 0 ? -32 : 32;
              const scale = absOffset === 0 ? 1 : absOffset === 1 ? 0.82 : 0.6;
              const opacity = absOffset === 0 ? 1 : absOffset === 1 ? 0.7 : 0;
              const blur = absOffset === 0 ? '0px' : absOffset === 1 ? '0.5px' : '6px';
              const zIndex = 10 - absOffset;
              const pointerEvents = absOffset <= 1 ? 'auto' : 'none';

              const isCenter = offset === 0;

              return (
                <div
                  key={item.id}
                  onClick={() => handleCardClick(index, item)}
                  style={{
                    transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    opacity,
                    filter: `blur(${blur})`,
                    zIndex,
                    pointerEvents,
                    transition: 'transform 0.75s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.75s ease, filter 0.75s ease',
                  }}
                  className={`absolute w-[260px] sm:w-[300px] lg:w-[320px] h-[370px] sm:h-[410px] rounded-3xl bg-[#121218]/95 backdrop-blur-xl border transition-all duration-300 cursor-pointer overflow-hidden ${
                    isCenter
                      ? 'border-[#FF2E63] shadow-[0_0_45px_rgba(255,46,99,0.45)]'
                      : 'border-white/10 hover:border-[#FF2E63]/50'
                  }`}
                >
                  {/* HUD Corner Brackets */}
                  <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#FF2E63] rounded-tl-3xl z-20" />
                  <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#FF2E63] rounded-br-3xl z-20" />

                  {/* Pure Clean Full-Height Cover Photo */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              );
            })}
          </div>

        </div>

      </div>

      {/* Media Lightbox Modal */}
      <Modal isOpen={Boolean(selectedGalleryMedia)} onClose={() => setSelectedGalleryMedia(null)} maxWidth="4xl">
        {selectedGalleryMedia && (
          <div className="space-y-4">
            <div className="relative rounded-2xl overflow-hidden border border-[#00E5FF]/40 shadow-2xl bg-black">
              <img src={selectedGalleryMedia.image} alt={selectedGalleryMedia.title} className="w-full h-auto max-h-[75vh] object-contain mx-auto" />
            </div>
            <div>
              <span className="text-xs font-mono text-[#00E5FF] uppercase font-bold tracking-wider">{selectedGalleryMedia.category}</span>
              <h3 className="font-display font-black text-2xl text-white uppercase mt-1">{selectedGalleryMedia.title}</h3>
              <p className="text-xs text-[#8B8B9A] mt-2 font-sans leading-relaxed">{selectedGalleryMedia.desc}</p>
            </div>
            <div className="pt-2 flex justify-end gap-3">
              <NeonButton variant="primary" onClick={() => { setSelectedGalleryMedia(null); navigate('/booking'); }}>
                RESERVE THIS ZONE
              </NeonButton>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};
