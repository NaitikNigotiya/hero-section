import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { NeonButton } from '../components/ui/NeonButton';
import { HorizontalGameCard } from '../components/ui/HorizontalGameCard';
import { FULL_LIBRARY_MARQUEE, TOP_RATED_MARQUEE } from '../data/marqueeGamesData';

export const GameMarqueeSection: React.FC = () => {
  const navigate = useNavigate();

  // Prefer slug for navigation so IGDB resolves the exact game by name slug
  // (e.g. "valorant" -> Valorant), avoiding numeric ID collisions in IGDB.
  const gameRoute = (game: { id: number | string; slug?: string }) =>
    `/games/${game.slug ?? game.id}`;



  // Duplicate items once for continuous infinite loop animation
  const row1Items = [...FULL_LIBRARY_MARQUEE, ...FULL_LIBRARY_MARQUEE];
  const row2Items = [...TOP_RATED_MARQUEE, ...TOP_RATED_MARQUEE];

  return (
    <section id="games" className="py-20 px-4 sm:px-8 max-w-[1600px] mx-auto border-t border-white/[0.06] overflow-hidden">
      {/* SECTION HEADING & BADGES */}
      <SectionHeading
        kicker="120+ TITLES INSTALLED"
        title="Every Genre. Every Squad."
        subtitle="Pre-installed with high-speed 1Gbps fiber updates. Jump straight into the match without waiting for downloads."
      />

      {/* MARQUEE WRAPPER WITH EDGE MASK FADE */}
      <div className="relative w-full space-y-4 my-6 marquee-mask overflow-hidden py-2">
        
        {/* ROW 1: FULL LIBRARY (Scrolls LEFT, Real IGDB Poster Art) */}
        <div className="relative w-full overflow-hidden marquee-row group">
          <div className="animate-marquee-left flex gap-5 py-1">
            {row1Items.map((game, idx) => (
              <HorizontalGameCard
                key={`row1-${game.id}-${idx}`}
                game={game}
                ratingColor="pink"
                onClick={() => navigate(gameRoute(game))}
              />
            ))}
          </div>
        </div>

        {/* ROW 2: TOP RATED (Scrolls RIGHT, Rank Badges, Gold Accent) */}
        <div className="relative w-full overflow-hidden marquee-row group">
          <div className="animate-marquee-right flex gap-5 py-1">
            {row2Items.map((game, idx) => (
              <HorizontalGameCard
                key={`row2-${game.id}-${idx}`}
                game={game}
                ratingColor="gold"
                onClick={() => navigate(gameRoute(game))}
              />
            ))}
          </div>
        </div>

      </div>

      {/* SEARCHABLE LIBRARY CTA BUTTON */}
      <div className="mt-10 flex justify-center">
        <NeonButton variant="outline" icon={<ExternalLink className="w-4 h-4" />} onClick={() => navigate('/games')}>
          EXPLORE FULL SEARCHABLE GAME LIBRARY
        </NeonButton>
      </div>
    </section>
  );
};
