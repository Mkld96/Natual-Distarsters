import LocationPanel from '../LocationPanel';

export default function LocationPanelExample() {
  // todo: remove mock functionality
  return (
    <div className="space-y-4 max-w-sm">
      <LocationPanel selectedCountry={null} />
      <LocationPanel selectedCountry={{ name: "United States", id: "840" }} />
      <LocationPanel selectedCountry={{ name: "Japan", id: "392" }} />
    </div>
  );
}
