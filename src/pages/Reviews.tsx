import React, { useState } from 'react';
import { MOCK_REVIEWS, ReviewItem } from '../data/mockReviews';
import { SectionHeading } from '../components/ui/SectionHeading';
import { PageContainer } from '../components/ui/PageContainer';
import { GlassCard } from '../components/ui/GlassCard';
import { NeonButton } from '../components/ui/NeonButton';
import { Modal } from '../components/ui/Modal';
import { Star, ThumbsUp, CheckCircle, MessageSquarePlus, Sparkles, UserCheck } from 'lucide-react';
import { useUIStore } from '../store/useUIStore';

export const Reviews: React.FC = () => {
  const [reviews, setReviews] = useState<ReviewItem[]>(MOCK_REVIEWS);
  const [filter, setFilter] = useState<'recent' | 'highest' | 'helpful'>('recent');
  const [writeModalOpen, setWriteModalOpen] = useState(false);
  const addToast = useUIStore((state) => state.addToast);

  // New review state
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [gameTag, setGameTag] = useState('PC Battle Station');

  const handleHelpfulClick = (id: string) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, helpfulCount: r.helpfulCount + 1 } : r))
    );
    addToast('Marked review as helpful', 'success');
  };

  const handleWriteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;

    const newRev: ReviewItem = {
      id: `r-${Date.now()}`,
      name,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      rating,
      date: 'Just now',
      text,
      verified: true,
      helpfulCount: 0,
      gameTag
    };

    setReviews([newRev, ...reviews]);
    setWriteModalOpen(false);
    setName('');
    setText('');
    addToast('Thank you! Your review has been published.', 'success');
  };

  const sortedReviews = [...reviews].sort((a, b) => {
    if (filter === 'highest') return b.rating - a.rating;
    if (filter === 'helpful') return b.helpfulCount - a.helpfulCount;
    return 0; // Default recent
  });

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-[#F5F5FA] pt-28 pb-24">
      <PageContainer>

        {/* Section Heading */}
        <SectionHeading
          kicker="COMMUNITY VOICE"
          title="Gamer Reviews & Ratings"
          subtitle="Unfiltered reviews from our esports community, casual squads & weekend tournament players."
        />

        {/* Average Rating Hero GlassCard */}
        <GlassCard glow="pink" className="mb-12 p-8 shadow-[0_0_40px_rgba(255,46,99,0.25)] flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="flex items-center gap-6">
            <div className="font-display font-black text-5xl sm:text-6xl text-[#FF2E63] text-glow-pink">
              4.9
            </div>
            <div>
              <div className="flex items-center justify-center md:justify-start gap-1 text-[#FF2E63] mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-xs font-mono text-[#8B8B9A] tracking-wider">BASED ON 1,280+ VERIFIED GAMER REVIEWS</p>
            </div>
          </div>

          <NeonButton
            variant="primary"
            icon={<MessageSquarePlus className="w-4 h-4" />}
            onClick={() => setWriteModalOpen(true)}
          >
            WRITE A REVIEW
          </NeonButton>
        </GlassCard>

        {/* Filter Chips Bar */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            {(['recent', 'highest', 'helpful'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-full font-mono text-xs uppercase transition-all ${
                  filter === f
                    ? 'bg-[#FF2E63] text-white font-bold shadow-[0_0_12px_#FF2E63]'
                    : 'bg-[#121218] text-[#8B8B9A] hover:text-white border border-white/10 hover:border-[#FF2E63]/40'
                }`}
              >
                {f === 'recent' ? 'Most Recent' : f === 'highest' ? 'Highest Rated' : 'Most Helpful'}
              </button>
            ))}
          </div>
          <span className="text-xs font-mono text-[#00E5FF] hidden sm:block">
            SHOWING {sortedReviews.length} REVIEWS
          </span>
        </div>

        {/* Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sortedReviews.map((rev) => (
            <GlassCard key={rev.id} glow="pink" className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1 text-[#FF2E63]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] font-mono text-[#8B8B9A]">{rev.date}</span>
                </div>

                <p className="text-xs sm:text-sm text-[#F5F5FA] font-sans leading-relaxed">
                  "{rev.text}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={rev.avatar} alt={rev.name} className="w-9 h-9 rounded-full object-cover border border-[#FF2E63]" />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h5 className="font-display font-bold text-xs text-white uppercase">{rev.name}</h5>
                      {rev.verified && (
                        <span title="Verified Member">
                          <CheckCircle className="w-3.5 h-3.5 text-[#00E5FF]" />
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-mono text-[#8B8B9A] block">{rev.gameTag}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleHelpfulClick(rev.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A1A22] border border-white/10 text-[11px] font-mono text-[#8B8B9A] hover:text-[#00E5FF] hover:border-[#00E5FF] transition-colors"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>{rev.helpfulCount}</span>
                </button>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Write Review Modal */}
        <Modal isOpen={writeModalOpen} onClose={() => setWriteModalOpen(false)} title="Write Gamer Review">
          <form onSubmit={handleWriteSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-mono text-[#8B8B9A] uppercase block mb-1">Your Name / Gamer Tag</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Phoenix_99"
                className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0F] border border-white/10 text-sm text-white focus:border-[#FF2E63] font-mono"
              />
            </div>

            <div>
              <label className="text-xs font-mono text-[#8B8B9A] uppercase block mb-1">Rating</label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1 focus:outline-none"
                  >
                    <Star className={`w-6 h-6 ${star <= rating ? 'text-[#FF2E63] fill-current' : 'text-gray-600'}`} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-mono text-[#8B8B9A] uppercase block mb-1">Station Played</label>
              <select
                value={gameTag}
                onChange={(e) => setGameTag(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0F] border border-white/10 text-xs font-mono text-white focus:border-[#FF2E63]"
              >
                <option value="PC Battle Rig">PC Battle Rig</option>
                <option value="PS5 OLED Lounge">PS5 OLED Lounge</option>
                <option value="VR Arena Pod">VR Arena Pod</option>
                <option value="Racing Simulator">Racing Simulator</option>
                <option value="Squad LAN Room">Squad LAN Room</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-mono text-[#8B8B9A] uppercase block mb-1">Review Feedback</label>
              <textarea
                required
                rows={4}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Tell us about the rigs, FPS performance, seating comfort & cafe snacks..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0F] border border-white/10 text-sm text-white focus:border-[#FF2E63]"
              />
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <NeonButton variant="ghost" type="button" onClick={() => setWriteModalOpen(false)}>
                CANCEL
              </NeonButton>
              <NeonButton variant="primary" type="submit">
                SUBMIT REVIEW
              </NeonButton>
            </div>
          </form>
        </Modal>

      </PageContainer>
    </div>
  );
};
