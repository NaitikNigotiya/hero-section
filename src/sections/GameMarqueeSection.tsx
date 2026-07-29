import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ExternalLink, Sparkles, Trophy } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { NeonButton } from '../components/ui/NeonButton';
import { HorizontalGameCard, GameMarqueeItem } from '../components/ui/HorizontalGameCard';
import { getPopularGames, getTopRatedGames, toStarRating } from '../services/igdbApi';
import { FULL_LIBRARY_MARQUEE, TOP_RATED_MARQUEE } from '../data/marqueeGamesData';

export const GameMarqueeSection: React.FC = () => {
  const navigate = useNavigate();

  const [row1Games, setRow1Games] = useState<GameMarqueeItem[]>(FULL_LIBRARY_MARQUEE);
  const [row2Games, setRow2Games] = useState<GameMarqueeItem[]>(TOP_RATED_MARQUEE);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    async function loadMarqueeData() {
      try {
        const [popRes, topRes] = await Promise.all([
          getPopularGames(10, controller.signal),
          getTopRatedGames(10, controller.signal),
        ]);

        if (isMounted && popRes && popRes.length > 0) {
          const mappedRow1: GameMarqueeItem[] = popRes.map((g) => ({
            id: g.id,
            slug: g.slug,
            title: g.name,
            genre: g.genres?.[0]?.name || 'ACTION',
            rating: toStarRating(g.rating) || 4.5,
            image: g.cover_url || undefined,
          }));
          setRow1Games(mappedRow1);
        }

        if (isMounted && topRes && topRes.length > 0) {
          const mappedRow2: GameMarqueeItem[] = topRes.map((g, idx) => ({
            id: g.id,
            slug: g.slug,
            title: g.name,
            genre: g.genres?.[0]?.name || 'ESPORTS',
            rating: toStarRating(g.rating) || 4.8,
            rank: idx + 1,
            image: g.cover_url || undefined,
          }));
          setRow2Games(mappedRow2);
        }
      } catch (err) {
        // Fallback to static marquee data if API request fails
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadMarqueeData();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);

  // Duplicate items once for continuous infinite loop animation
  const row1Items = [...row1Games, ...row1Games];
  const row2Items = [...row2Games, ...row2Games];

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
                onClick={() => navigate(`/games/${game.id}`)}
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
                onClick={() => navigate(`/games/${game.id}`)}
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
