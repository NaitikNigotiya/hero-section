export interface GalleryItem {
  id: string;
  title: string;
  category: 'Setups' | 'Tournaments' | 'Events' | 'VR Zone';
  image: string;
  caption: string;
  aspect?: 'landscape' | 'portrait' | 'square';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'PC Battle Station Arena',
    category: 'Setups',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
    caption: 'Pro-tier RTX 4080 rigs lined with custom RGB atmosphere lighting.',
    aspect: 'landscape'
  },
  {
    id: 'g2',
    title: 'VALORANT Championship Final',
    category: 'Tournaments',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80',
    caption: 'Packed crowd cheering at the 5v5 Grand Finals on the main stage screen.',
    aspect: 'portrait'
  },
  {
    id: 'g3',
    title: 'PS5 Lounge Recliner Zone',
    category: 'Setups',
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1200&q=80',
    caption: 'Relaxing 4K OLED couch setup for FIFA 25 & Tekken 8 multiplayer.',
    aspect: 'square'
  },
  {
    id: 'g4',
    title: 'Untethered VR Combat Arena',
    category: 'VR Zone',
    image: 'https://images.unsplash.com/photo-1622979135225-d2ba269bc1bd?auto=format&fit=crop&w=1200&q=80',
    caption: 'Full-room scale virtual reality free-roam tactical warfare setup.',
    aspect: 'landscape'
  },
  {
    id: 'g5',
    title: 'Birthday Squad Takeover',
    category: 'Events',
    image: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&w=1200&q=80',
    caption: 'Private lounge decor & cake celebration after 6 hours of non-stop LAN gaming.',
    aspect: 'portrait'
  },
  {
    id: 'g6',
    title: 'Pro Motion Racing Simulator',
    category: 'Setups',
    image: 'https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=1200&q=80',
    caption: 'Direct-drive force feedback wheel setup paired with 49" ultrawide display.',
    aspect: 'landscape'
  },
  {
    id: 'g7',
    title: 'CS2 Midnight Scrims',
    category: 'Tournaments',
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1200&q=80',
    caption: 'High-stakes tactical matches running late into the night.',
    aspect: 'square'
  },
  {
    id: 'g8',
    title: 'Cyber Bar & Snack Counter',
    category: 'Events',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
    caption: 'Fresh cold brews, artisan energy drinks & hot burgers served right to your desk.',
    aspect: 'landscape'
  }
];
