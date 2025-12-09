import { useState } from 'react';
import WorldMap, { type CountryData } from '../WorldMap';

export default function WorldMapExample() {
  const [selectedCountry, setSelectedCountry] = useState<CountryData | null>(null);
  
  return (
    <div className="w-full h-[500px]">
      <WorldMap 
        selectedCountry={selectedCountry}
        onCountrySelect={setSelectedCountry}
      />
    </div>
  );
}
