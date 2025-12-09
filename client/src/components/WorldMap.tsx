import { useState, useCallback, memo } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from "react-simple-maps";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

interface CountryData {
  name: string;
  id: string;
}

interface WorldMapProps {
  selectedCountry: CountryData | null;
  onCountrySelect: (country: CountryData | null) => void;
}

const WorldMap = memo(function WorldMap({ selectedCountry, onCountrySelect }: WorldMapProps) {
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  const [position, setPosition] = useState({ coordinates: [0, 20] as [number, number], zoom: 1 });

  const handleMoveEnd = useCallback((position: { coordinates: [number, number]; zoom: number }) => {
    setPosition(position);
  }, []);

  const handleCountryClick = useCallback((geo: { properties: { name: string }; id: string }) => {
    const country: CountryData = {
      name: geo.properties.name,
      id: geo.id,
    };
    onCountrySelect(country);
  }, [onCountrySelect]);

  return (
    <div className="relative w-full h-full min-h-[400px] lg:min-h-[500px] rounded-lg overflow-hidden bg-card">
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          scale: 140,
        }}
        className="w-full h-full"
        data-testid="world-map"
      >
        <ZoomableGroup
          center={position.coordinates}
          zoom={position.zoom}
          onMoveEnd={handleMoveEnd}
          minZoom={1}
          maxZoom={8}
        >
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const isSelected = selectedCountry?.id === geo.id;
                const isHovered = hoveredCountry === geo.id;
                
                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    onMouseEnter={() => setHoveredCountry(geo.id)}
                    onMouseLeave={() => setHoveredCountry(null)}
                    onClick={() => handleCountryClick(geo)}
                    data-testid={`country-${geo.id}`}
                    style={{
                      default: {
                        fill: isSelected 
                          ? "hsl(210 85% 42%)" 
                          : "hsl(210 14% 80%)",
                        stroke: "hsl(210 12% 60%)",
                        strokeWidth: 0.5,
                        outline: "none",
                        cursor: "pointer",
                        transition: "fill 0.2s ease",
                      },
                      hover: {
                        fill: isSelected 
                          ? "hsl(210 85% 50%)" 
                          : "hsl(210 25% 65%)",
                        stroke: "hsl(210 12% 50%)",
                        strokeWidth: 0.75,
                        outline: "none",
                        cursor: "pointer",
                      },
                      pressed: {
                        fill: "hsl(210 85% 35%)",
                        stroke: "hsl(210 12% 40%)",
                        strokeWidth: 0.75,
                        outline: "none",
                      },
                    }}
                  />
                );
              })
            }
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>
      
      {hoveredCountry && (
        <div 
          className="absolute top-4 left-4 bg-popover/95 backdrop-blur-md px-3 py-2 rounded-md shadow-md pointer-events-none"
          data-testid="map-tooltip"
        >
          <span className="text-sm font-medium text-popover-foreground">
            {geographies?.find((g: { id: string }) => g.id === hoveredCountry)?.properties?.name || "Loading..."}
          </span>
        </div>
      )}
      
      <div className="absolute bottom-4 right-4 flex flex-col gap-2">
        <button
          onClick={() => setPosition(prev => ({ ...prev, zoom: Math.min(prev.zoom * 1.5, 8) }))}
          className="w-9 h-9 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover-elevate active-elevate-2"
          data-testid="button-zoom-in"
          aria-label="Zoom in"
        >
          <span className="text-lg font-medium">+</span>
        </button>
        <button
          onClick={() => setPosition(prev => ({ ...prev, zoom: Math.max(prev.zoom / 1.5, 1) }))}
          className="w-9 h-9 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover-elevate active-elevate-2"
          data-testid="button-zoom-out"
          aria-label="Zoom out"
        >
          <span className="text-lg font-medium">-</span>
        </button>
        <button
          onClick={() => setPosition({ coordinates: [0, 20], zoom: 1 })}
          className="w-9 h-9 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover-elevate active-elevate-2"
          data-testid="button-reset-zoom"
          aria-label="Reset view"
        >
          <span className="text-xs">R</span>
        </button>
      </div>
    </div>
  );
});

let geographies: { id: string; properties: { name: string } }[] = [];

export default WorldMap;
export type { CountryData };
