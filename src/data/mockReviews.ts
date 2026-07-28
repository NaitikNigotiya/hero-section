export interface ReviewItem {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  date: string;
  text: string;
  verified?: boolean;
  helpfulCount: number;
  gameTag?: string;
}

export const MOCK_REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    name: 'Vikram "Viper" R.',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: '2 days ago',
    text: 'Hands down the best gaming cafe in the city. Rigs pull 240+ FPS locked in Valorant scrims with sub-5ms ping. The mechanical keyboards are super clean and crisp!',
    verified: true,
    helpfulCount: 42,
    gameTag: 'VALORANT Esports Rig'
  },
  {
    id: 'r2',
    name: 'Ananya Sharma',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: '1 week ago',
    text: 'Booked the PS5 lounge with my friends for FIFA 25 weekend tournament. The recliners are crazy comfortable and the cold coffee combo kept us fueled all night.',
    verified: true,
    helpfulCount: 28,
    gameTag: 'PS5 Lounge'
  },
  {
    id: 'r3',
    name: 'Rohan Mehta',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
    rating: 4,
    date: '2 weeks ago',
    text: 'The VR racing simulator setup is mind blowing! Force feedback on the steering wheel feels incredibly realistic. Definitely coming back for monthly membership.',
    verified: true,
    helpfulCount: 19,
    gameTag: 'VR Simulator'
  },
  {
    id: 'r4',
    name: 'Karan "Shadow" Patel',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: '3 weeks ago',
    text: 'Hosted my 21st birthday LAN squad takeover here. The staff set up custom Discord channels and handled the pizza & drinks smoothly. Unbeatable vibe!',
    verified: true,
    helpfulCount: 35,
    gameTag: 'Private Event'
  }
];
