export interface StationSpec {
  label: string;
  value: string;
}

export interface Station {
  id: string; // URL-friendly slug
  title: string;
  category: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  price: string;
  availability: string;
  glow: 'pink' | 'purple' | 'cyan';
  accentColor: string;
  iconName: 'Monitor' | 'Tv' | 'Headset' | 'Disc' | 'Users' | 'Trophy';
  heroImage: string;
  gallery: string[];
  specs: StationSpec[];
  features: string[];
}

export const STATIONS_DATA: Station[] = [
  {
    id: 'pc-battle-rigs',
    title: 'PC Battle Rigs',
    category: 'PC ESPORTS',
    tagline: 'RTX 4080 SUPER • 240HZ ZOWIE • ZERO LATENCY',
    shortDescription: 'RTX 4080 Super GPUs, Intel i9 processors, 240Hz ZOWIE esports monitors & custom mechanical switches.',
    fullDescription: 'Engineered strictly for competitive tournaments and high-rank ladder matches. Every PC station features liquid-cooled Intel i9 14th Gen processors, NVIDIA GeForce RTX 4080 Super GPUs, and dedicated 240Hz esports displays with DyAc+ technology for supreme motion clarity. Play Valorant, CS2, Apex Legends, Overwatch 2, and Call of Duty with zero input lag and locked max FPS.',
    price: 'from ₹120 / hr',
    availability: '24 Rigs Available',
    glow: 'pink',
    accentColor: '#FF2E63',
    iconName: 'Monitor',
    heroImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1616588589676-63b3bd49795e?auto=format&fit=crop&w=800&q=80'
    ],
    specs: [
      { label: 'Graphics Card', value: 'NVIDIA GeForce RTX 4080 Super 16GB' },
      { label: 'Processor', value: 'Intel Core i9-14900K 24-Core 5.8GHz' },
      { label: 'Esports Display', value: '24" ZOWIE XL2546K 240Hz 0.5ms DyAc+' },
      { label: 'System Memory', value: '32GB DDR5 6000MHz Corsair Vengeance' },
      { label: 'Mice & Keyboard', value: 'Logitech G Pro X Superlight 2 + Custom Mechanical' },
      { label: 'Headset & Audio', value: 'HyperX Cloud II Wireless Esports Edition' },
      { label: 'Gaming Ergonomics', value: 'Secretlab TITAN Evo 2024 Cyberpunk Edition' },
      { label: 'Network Connection', value: 'Dedicated 1Gbps Fiber Low-Ping Line' }
    ],
    features: [
      'Pre-installed 120+ games with auto-updating fiber connection',
      'Custom Discord squad channels pre-configured',
      'In-desk food & beverage QR delivery service',
      'Tournament-ready anti-ghosting mechanical switches'
    ]
  },
  {
    id: 'ps5-oled-lounge',
    title: 'PS5 OLED Lounge',
    category: 'CONSOLE LOUNGE',
    tagline: '4K OLED 120HZ • DUALSENSE EDGE • RECLINER COUCHES',
    shortDescription: 'Plush recliner seating, 65" 4K OLED screens, DualSense controllers & FIFA 25 / Tekken couch co-op setups.',
    fullDescription: 'Immerse your squad in cinematic console gaming. Our PS5 OLED Lounges feature massive 65" LG C3 4K OLED displays with 120Hz refresh rates, HDR10+, and Dolby Atmos surround sound. Relax on premium leather recliner sofas while dueling in Tekken 8, EA Sports FC 25, Mortal Kombat 1, or co-op adventures like Helldivers 2 and GTA V.',
    price: 'from ₹150 / hr',
    availability: '6 Lounges Available',
    glow: 'purple',
    accentColor: '#9D4EDD',
    iconName: 'Tv',
    heroImage: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=800&q=80'
    ],
    specs: [
      { label: 'Console System', value: 'Sony PlayStation 5 Disc Edition (Ultra HD)' },
      { label: 'Display Screen', value: '65" LG C3 4K OLED 120Hz HDMI 2.1 VRR' },
      { label: 'Controllers', value: '4x DualSense Wireless Controllers + Haptics' },
      { label: 'Sound System', value: 'Dedicated 5.1 Dolby Atmos Soundbar' },
      { label: 'Seating & Comfort', value: 'Quad Leather Motorized Recliner Sofa' },
      { label: 'Game Library', value: 'PS Plus Deluxe Access + Digital Top Titles' }
    ],
    features: [
      '4-player local splitscreen co-op setups',
      'Instant game switching with high-speed SSD',
      'Ambient RGB lighting reactive to gameplay',
      'Full food & beverage table service'
    ]
  },
  {
    id: 'vr-free-roam-zone',
    title: 'VR Free-Roam Zone',
    category: 'VIRTUAL REALITY',
    tagline: 'UNTETHERED META QUEST 3 • 10X10FT PODS • FULL IMMERSION',
    shortDescription: 'Untethered Meta Quest 3 headsets with dedicated 10x10ft play area for full physical tactical shooter immersion.',
    fullDescription: 'Step entirely inside the game. Our VR Free-Roam Zone provides physical 10x10ft padded arena pods equipped with Meta Quest 3 4K+ Infinite Display headsets. Walk, duck, dodge, and aim freely without tripping over cables. Fight zombie swarms in Arizona Sunshine II, engage in tactical shooters in Pavlov VR, or duel in Beat Saber.',
    price: 'from ₹250 / hr',
    availability: '4 Play Pods Available',
    glow: 'cyan',
    accentColor: '#00E5FF',
    iconName: 'Headset',
    heroImage: 'https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1622979135225-d2ba269bc1bd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1576633587382-13da42735168?auto=format&fit=crop&w=800&q=80'
    ],
    specs: [
      { label: 'VR Hardware', value: 'Meta Quest 3 512GB (Untethered)' },
      { label: 'Resolution', value: '4K+ Infinite Display (2064x2208 per eye)' },
      { label: 'Play Area', value: 'Dedicated 10x10ft Padded Safety Zone' },
      { label: 'Tracking System', value: 'Inside-Out 6DoF Passthrough & Hand Tracking' },
      { label: 'Audio Driver', value: 'Spatial 3D Audio Drivers + Noise-Cancelling' },
      { label: 'Sanitation', value: 'Medical-Grade UV Sterilization Between Sessions' }
    ],
    features: [
      'Untethered wireless 6DoF movement',
      'Squad co-op multiplayer titles available',
      'Safety Guardian boundary monitoring',
      'Dedicated VR gaming host assistance'
    ]
  },
  {
    id: 'racing-simulator-rig',
    title: 'Racing Simulator Rig',
    category: 'SIMULATION',
    tagline: 'DIRECT DRIVE • LOAD CELL PEDALS • 49" ULTRAWIDE CURVED',
    shortDescription: 'Direct-drive force feedback wheel, load-cell pedals, racing bucket seat & 49" curved ultrawide display.',
    fullDescription: 'Experience raw G-force feedback and authentic motorsport telemetry. Fitted with a Fanatec Direct Drive 8Nm wheel base, load-cell brake pedal system, and an SPARCO racing bucket seat, mounted in front of a 49" Samsung Odyssey G9 ultrawide curved monitor. Perfect for Assetto Corsa Competizione, iRacing, F1 24, and Forza Horizon 5.',
    price: 'from ₹200 / hr',
    availability: '2 Simulator Cockpits',
    glow: 'pink',
    accentColor: '#FF2E63',
    iconName: 'Disc',
    heroImage: 'https://images.unsplash.com/photo-1547394765-185e1e68f34e?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1547394765-185e1e68f34e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80'
    ],
    specs: [
      { label: 'Wheel Base', value: 'Fanatec Gran Turismo DD Pro (8Nm Direct Drive)' },
      { label: 'Pedal System', value: 'Fanatec CSL Load-Cell Hydraulic Pedals' },
      { label: 'Display Screen', value: '49" Samsung Odyssey G9 Dual-QHD 240Hz Curved' },
      { label: 'Cockpit Chassis', value: 'Next Level Racing GTTrack Rigid Steel Cockpit' },
      { label: 'Racing Seat', value: 'Sparco Official Fiberglass Racing Bucket Seat' },
      { label: 'Shifter & Brake', value: 'H-Pattern Shifter + Hydraulic Handbrake' }
    ],
    features: [
      'Authentic telemetry force feedback',
      'Pre-tuned force profiles for F1, GT3, and Drift',
      'VR Motion Headset support optional',
      'Leaderboard ghost telemetry tracking'
    ]
  },
  {
    id: 'squad-private-pod',
    title: 'Squad Private Pod',
    category: 'SQUAD LAN POD',
    tagline: '5 SYNCHRONIZED RIGS • SOUNDPROOF GLASS • TACTICAL SCRIMS',
    shortDescription: '5 synchronized side-by-side rigs in a sound-isolated glass room. Built specifically for team scrims & tournaments.',
    fullDescription: 'The ultimate sanctuary for competitive fireteams and esports squads. A completely soundproofed glass room housing 5 high-spec RTX 4080 battle stations positioned side-by-side with synchronized low-latency LAN connections, whiteboards for tactical breakdown, private air-conditioning, and dedicated team beverage fridges.',
    price: 'from ₹1,999 / 5 hrs',
    availability: '2 Squad Rooms Available',
    glow: 'purple',
    accentColor: '#9D4EDD',
    iconName: 'Users',
    heroImage: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80'
    ],
    specs: [
      { label: 'Squad Stations', value: '5x Synchronized RTX 4080 Super Rigs' },
      { label: 'Acoustic Rating', value: 'Double-Glazed Soundproof Glass Enclosure' },
      { label: 'Network Switch', value: 'Dedicated 10Gbps Internal LAN Switch' },
      { label: 'Tactical Setup', value: '65" Coach Review Screen + Tactical Whiteboard' },
      { label: 'Team Comfort', value: 'Private Mini-Fridge + Climate Control' },
      { label: 'Audio Comm', value: 'Noise-Cancelling Squad Comm Headsets' }
    ],
    features: [
      'Private isolated room for team communications',
      'Dedicated LAN server support for custom matches',
      'Coach/Analyst observer station included',
      'Unlimited energy brews & snack platter service'
    ]
  },
  {
    id: 'pool-retro-arcade',
    title: 'Pool & Retro Arcade',
    category: 'RECREATION LOUNGE',
    tagline: 'TOURNAMENT POOL TABLE • RETRO CABINETS • BAR CHILLOUT',
    shortDescription: 'Full-size tournament pool table, retro arcade cabinets, ambient neon bar seating & community lounge.',
    fullDescription: 'Unwind between intense competitive matches in our Retro & Pool Lounge. Featuring a professional 9ft slate tournament pool table, classic CRT retro arcade cabinets running Street Fighter II, Pac-Man, and Metal Slug, comfortable bar seating, and direct access to the Cyber Bar & Nitro Coffee taps.',
    price: 'Free for Cafe Members',
    availability: 'Open Chill Corner',
    glow: 'cyan',
    accentColor: '#00E5FF',
    iconName: 'Trophy',
    heroImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80'
    ],
    specs: [
      { label: 'Billiards Table', value: '9ft Brunswick Slate Tournament Pool Table' },
      { label: 'Arcade Cabinets', value: '4x Retro Cabinets with 500+ Arcade Classics' },
      { label: 'Bar Seating', value: 'High-Top Leather Bar Stools with USB Charging' },
      { label: 'Audio Vibe', value: 'Lo-Fi Synthwave Cyberpunk Audio System' },
      { label: 'Board Games', value: 'Esports & Tactical Tabletop Board Games' },
      { label: 'Access Level', value: 'Complimentary for All Active Gaming Pass Holders' }
    ],
    features: [
      'Free for all active PC & Console gaming pass holders',
      'Weekly 8-Ball pool tournaments with prize pools',
      'Retro arcade high-score leaderboards',
      'Direct order bar seating with charging stations'
    ]
  }
];
