import React, { useEffect } from 'react';
import { PageContainer } from '../components/ui/PageContainer';
import { SectionHeading } from '../components/ui/SectionHeading';
import { StationCard } from '../components/ui/StationCard';
import { STATIONS_DATA } from '../data/stationsData';

export const Stations: React.FC = () => {
  useEffect(() => {
    document.title = 'Stations & Battle Rigs — CyberZone Gaming Cafe';
    return () => {
      document.title = 'CyberZone Gaming Cafe — Game Beyond Reality';
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-[#F5F5FA] pt-28 pb-24">
      <PageContainer>
        {/* Header matching Games Page */}
        <SectionHeading
          kicker="HARDWARE ARSENAL"
          title="Built For Peak Performance"
          subtitle="Explore our 240Hz RTX battle rigs, 4K OLED couch suites, untethered VR arenas & racing simulators."
        />

        {/* Stations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STATIONS_DATA.map((station) => (
            <StationCard key={station.id} station={station} />
          ))}
        </div>
      </PageContainer>
    </div>
  );
};
