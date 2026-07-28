import React, { useState } from 'react';
import { GALLERY_ITEMS, GalleryItem } from '../data/mockGallery';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Modal } from '../components/ui/Modal';
import { Sparkles, Maximize2 } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Setups', 'Tournaments', 'Events', 'VR Zone'];

  const filteredItems = activeTab === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeTab);

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-[#F5F5FA] pt-28 pb-24 px-6 sm:px-8 max-w-7xl mx-auto">
      <SectionHeading
        kicker="INSIDE THE ARENA"
        title="Arena Photo Gallery"
        subtitle="Step inside CyberZone's esports lounges, VR arenas, tournament stages and community squad hangouts."
      />

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
        {categories.map((cat) => {
          const isActive = activeTab === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-5 py-2 rounded-full font-subheading text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                isActive
                  ? 'bg-[#FF2E63] text-white shadow-[0_0_20px_rgba(255,46,99,0.5)] border border-[#FF2E63]'
                  : 'bg-[#121218] text-[#8B8B9A] hover:text-white border border-white/10'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedItem(item)}
            className="group relative h-80 rounded-2xl overflow-hidden bg-[#121218] border border-white/10 hover:border-[#FF2E63] transition-all duration-300 cursor-pointer shadow-xl"
          >
            {/* Corner Bracket Decorations */}
            <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#FF2E63] rounded-tl-2xl z-10 opacity-70 group-hover:opacity-100" />
            <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#FF2E63] rounded-br-2xl z-10 opacity-70 group-hover:opacity-100" />

            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-[#0A0A0F]/40 to-transparent p-6 flex flex-col justify-end">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#00E5FF] uppercase font-bold tracking-widest">
                  {item.category}
                </span>
                <Maximize2 className="w-4 h-4 text-white/70 group-hover:text-[#FF2E63] transition-colors" />
              </div>
              <h3 className="font-display font-black text-lg text-white uppercase tracking-wide mt-1">
                {item.title}
              </h3>
              <p className="text-xs text-[#8B8B9A] mt-1 line-clamp-2 font-sans opacity-90 group-hover:opacity-100">
                {item.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <Modal isOpen={Boolean(selectedItem)} onClose={() => setSelectedItem(null)} maxWidth="4xl">
        {selectedItem && (
          <div className="space-y-4">
            <div className="relative rounded-xl overflow-hidden border border-[#FF2E63]/30 shadow-2xl">
              <img src={selectedItem.image} alt={selectedItem.title} className="w-full h-auto max-h-[75vh] object-contain mx-auto" />
            </div>
            <div>
              <span className="text-xs font-mono text-[#00E5FF] uppercase">{selectedItem.category}</span>
              <h3 className="font-display font-black text-2xl text-white uppercase mt-0.5">{selectedItem.title}</h3>
              <p className="text-xs text-[#8B8B9A] mt-1 font-sans leading-relaxed">{selectedItem.caption}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
