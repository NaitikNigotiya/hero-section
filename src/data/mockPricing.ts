export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  unit: string;
  popular?: boolean;
  tagline: string;
  features: string[];
  ctaText: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'walk-in',
    name: 'Hourly Walk-in',
    price: '₹120',
    unit: '/ hr',
    tagline: 'Instant tactical access. Drop in whenever you feel like gaming.',
    features: [
      'RTX 4080 Super Rigs & 240Hz Displays',
      'Full Steam / Epic / Riot Library Access',
      'Ultra-Low Latency Fiber Connection',
      'Ergonomic Esports Seating & Peripherals',
      'Cafe Snacks & Drinks Ordering'
    ],
    ctaText: 'BOOK HOURLY RIG'
  },
  {
    id: 'membership',
    name: 'Monthly Cyber Pass',
    price: '₹3,499',
    unit: '/ mo',
    popular: true,
    tagline: 'The ultimate gamer flex. Priority rigs, free cafe perks & tournament entry.',
    features: [
      '40 Hours Any-Time Gaming Allocation',
      'VIP Priority Rig Reservation',
      'Free Entry to All Weekend Tournaments',
      '20% Off All Cafe Snack & Beverage Menu',
      'Dedicated Discord VIP Lounge Badge'
    ],
    ctaText: 'CLAIM MONTHLY PASS'
  },
  {
    id: 'squad',
    name: 'Squad LAN Combo',
    price: '₹1,999',
    unit: '/ 5 hrs',
    tagline: 'Gather your fireteam of 5 for intense scrims and co-op campaigns.',
    features: [
      '5 Side-by-Side Synchronized Rigs',
      '5 Hours Consecutive High-Speed LAN Play',
      'Complimentary Energy Drinks & Pizza Slice',
      'Private Squad Voice Channel Setup',
      'Custom Tournament Scrim Environment'
    ],
    ctaText: 'RESERVE SQUAD POD'
  }
];
