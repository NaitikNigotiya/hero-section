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
    <div className="min-h-screen bg-[#0A0A0F] text-[#F5F5FA] pt-28 pb-24">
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
                className={`px-5 py-2 rounded-full font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? 'bg-[#FF2E63] text-white shadow-[0_0_20px_rgba(255,46,99,0.5)] border border-[#FF2E63]'
                    : 'bg-[#121218] text-[#8B8B9A] hover:text-white border border-white/10 hover:border-[#FF2E63]/40'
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
              <div className="relative rounded-2xl overflow-hidden border border-[#FF2E63]/40 shadow-2xl bg-black">
                <img src={selectedItem.image} alt={selectedItem.title} className="w-full h-auto max-h-[75vh] object-contain mx-auto" />
              </div>
              <div className="p-2">
                <span className="text-xs font-mono text-[#00E5FF] uppercase tracking-wider font-bold">{selectedItem.category}</span>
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
