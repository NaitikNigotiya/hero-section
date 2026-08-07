import React, { useState } from 'react';
import { GALLERY_ITEMS, GalleryItem } from '../data/mockGallery';
import { SectionHeading } from '../components/ui/SectionHeading';
import { PageContainer } from '../components/ui/PageContainer';
import { GlassCard } from '../components/ui/GlassCard';
import { Modal } from '../components/ui/Modal';

export const Gallery: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Setups', 'Tournaments', 'Events', 'VR Zone'];

  const filteredItems = activeTab === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeTab);

  return (
    <div className="min-h-screen bg-[#090909] text-[#F5F5FA] pt-28 pb-24">
      <PageContainer>

        {/* Section Heading */}
        <SectionHeading
          kicker="INSIDE THE ARENA"
          title="Arena Photo Gallery"
          subtitle="Step inside CyberZone's esports lounges, VR arenas, tournament stages and community squad hangouts."
        />

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => {
            const isActive = activeTab === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-5 py-2 rounded-full font-small-label text-xs font-semibold uppercase tracking-wider transition-all duration-200 border ${
                  isActive
                    ? 'bg-[#FF3D6E] text-white border-[#FF3D6E]'
                    : 'bg-transparent text-[#737373] hover:text-[#F5F5F5] border-white/[.10] hover:border-white/[.25]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid (Pure Clean Photo Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <GlassCard
              key={item.id}
              glow="pink"
              onClick={() => setSelectedItem(item)}
              className="p-0 overflow-hidden cursor-pointer h-80 relative group"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </GlassCard>
          ))}
        </div>

        {/* Lightbox Modal */}
        <Modal isOpen={Boolean(selectedItem)} onClose={() => setSelectedItem(null)} maxWidth="4xl">
          {selectedItem && (
            <div className="space-y-4">
              <div className="relative rounded-xl overflow-hidden border border-white/[.08] bg-[#090909]">
                <img src={selectedItem.image} alt={selectedItem.title} className="w-full h-auto max-h-[75vh] object-contain mx-auto" />
              </div>
              <div className="p-2">
                <span className="text-[11px] font-small-label text-[#9D4EDD] uppercase tracking-[0.18em]">{selectedItem.category}</span>
                <h3 className="font-display font-black text-2xl text-white uppercase mt-1">{selectedItem.title}</h3>
                <p className="text-xs text-[#8B8B9A] mt-2 font-sans leading-relaxed">{selectedItem.caption}</p>
              </div>
            </div>
          )}
        </Modal>

      </PageContainer>
    </div>
  );
};

