import { MapPin, Globe } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { CountryData } from "./WorldMap";

interface LocationPanelProps {
  selectedCountry: CountryData | null;
}

const continentMap: Record<string, string> = {
  "840": "Nordamerika",
  "124": "Nordamerika", 
  "484": "Nordamerika",
  "076": "Sydamerika",
  "032": "Sydamerika",
  "152": "Sydamerika",
  "170": "Sydamerika",
  "604": "Sydamerika",
  "826": "Europa",
  "250": "Europa",
  "276": "Europa",
  "380": "Europa",
  "724": "Europa",
  "528": "Europa",
  "056": "Europa",
  "040": "Europa",
  "616": "Europa",
  "643": "Europa",
  "804": "Europa",
  "208": "Europa",
  "752": "Europa",
  "578": "Europa",
  "246": "Europa",
  "352": "Europa",
  "372": "Europa",
  "620": "Europa",
  "300": "Europa",
  "756": "Europa",
  "442": "Europa",
  "56": "Europa",
  "156": "Asien",
  "392": "Asien",
  "410": "Asien",
  "356": "Asien",
  "360": "Asien",
  "764": "Asien",
  "704": "Asien",
  "458": "Asien",
  "608": "Asien",
  "682": "Asien",
  "784": "Asien",
  "036": "Oceanien",
  "554": "Oceanien",
  "598": "Oceanien",
  "818": "Afrika",
  "566": "Afrika",
  "710": "Afrika",
  "404": "Afrika",
  "012": "Afrika",
  "504": "Afrika",
  "288": "Afrika",
};

const countryNames: Record<string, string> = {
  "4": "Afghanistan",
  "8": "Albanien",
  "12": "Algeriet",
  "20": "Andorra",
  "24": "Angola",
  "32": "Argentina",
  "36": "Australien",
  "40": "Østrig",
  "56": "Belgien",
  "76": "Brasilien",
  "100": "Bulgarien",
  "124": "Canada",
  "152": "Chile",
  "156": "Kina",
  "170": "Colombia",
  "191": "Kroatien",
  "196": "Cypern",
  "203": "Tjekkiet",
  "208": "Danmark",
  "218": "Ecuador",
  "818": "Egypten",
  "233": "Estland",
  "246": "Finland",
  "250": "Frankrig",
  "276": "Tyskland",
  "300": "Grækenland",
  "348": "Ungarn",
  "352": "Island",
  "356": "Indien",
  "360": "Indonesien",
  "364": "Iran",
  "368": "Irak",
  "372": "Irland",
  "376": "Israel",
  "380": "Italien",
  "392": "Japan",
  "398": "Kasakhstan",
  "404": "Kenya",
  "410": "Sydkorea",
  "414": "Kuwait",
  "428": "Letland",
  "440": "Litauen",
  "442": "Luxembourg",
  "458": "Malaysia",
  "484": "Mexico",
  "504": "Marokko",
  "528": "Holland",
  "554": "New Zealand",
  "566": "Nigeria",
  "578": "Norge",
  "586": "Pakistan",
  "604": "Peru",
  "608": "Filippinerne",
  "616": "Polen",
  "620": "Portugal",
  "634": "Qatar",
  "642": "Rumænien",
  "643": "Rusland",
  "682": "Saudi-Arabien",
  "688": "Serbien",
  "702": "Singapore",
  "703": "Slovakiet",
  "705": "Slovenien",
  "710": "Sydafrika",
  "724": "Spanien",
  "752": "Sverige",
  "756": "Schweiz",
  "764": "Thailand",
  "792": "Tyrkiet",
  "804": "Ukraine",
  "784": "Forenede Arabiske Emirater",
  "826": "Storbritannien",
  "840": "USA",
  "858": "Uruguay",
  "704": "Vietnam",
};

function getContinent(countryId: string): string {
  return continentMap[countryId] || "Verden";
}

function getCountryName(country: CountryData): string {
  return countryNames[country.id] || country.name;
}

export default function LocationPanel({ selectedCountry }: LocationPanelProps) {
  return (
    <Card className="p-6 bg-card/95 backdrop-blur-md" data-testid="location-panel">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
          {selectedCountry ? (
            <MapPin className="w-6 h-6 text-primary" />
          ) : (
            <Globe className="w-6 h-6 text-muted-foreground" />
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-muted-foreground mb-1">
            Din Placering
          </p>
          
          {selectedCountry ? (
            <>
              <h2 
                className="text-xl font-medium text-foreground truncate"
                data-testid="text-selected-country"
              >
                {getCountryName(selectedCountry)}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                {getContinent(selectedCountry.id)}
              </p>
            </>
          ) : (
            <p className="text-base text-muted-foreground">
              Klik på kortet for at vælge din placering
            </p>
          )}
        </div>
      </div>
    </Card>
  );
}
