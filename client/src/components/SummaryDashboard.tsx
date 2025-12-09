import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { MapPin, DollarSign, Shield, CheckCircle, AlertCircle, Package, Home, Radio, Heart, Car, Droplets, Flame, Warehouse, Zap, Lock, Plane, Wind, Mountain, Snowflake, CloudRain, ThermometerSun, Waves } from "lucide-react";
import type { CountryData } from "./WorldMap";
import { formatFullBudget } from "./BudgetSlider";

interface SummaryDashboardProps {
  selectedCountry: CountryData | null;
  budget: number;
}

// Disaster types
type DisasterType = "earthquake" | "hurricane" | "flood" | "wildfire" | "tornado" | "tsunami" | "volcano" | "drought" | "blizzard" | "heatwave";

interface Disaster {
  type: DisasterType;
  name: string;
  icon: typeof Shield;
  probability: number; // 0-100
}

interface DisasterProtection {
  name: string;
  cost: number;
  icon: typeof Shield;
  description: string;
  forDisasters: DisasterType[];
  priority: number;
}

// All protection items with disaster associations
const disasterProtectionItems: DisasterProtection[] = [
  // General emergency items
  { name: "Nødradio", cost: 400, icon: Radio, description: "Håndsving FM/DAB radio med lommelygte", forDisasters: ["earthquake", "hurricane", "flood", "tornado", "tsunami", "volcano", "blizzard"], priority: 1 },
  { name: "Førstehjælpskasse", cost: 600, icon: Heart, description: "Komplet medicinsk nødsæt", forDisasters: ["earthquake", "hurricane", "flood", "wildfire", "tornado", "tsunami", "volcano", "blizzard", "heatwave"], priority: 2 },
  { name: "Nødpakke (72 timer)", cost: 1200, icon: Package, description: "Mad, vand og forsyninger til 3 dage", forDisasters: ["earthquake", "hurricane", "flood", "tornado", "tsunami", "volcano", "blizzard", "drought"], priority: 3 },
  
  // Water-related
  { name: "Vandfilter & Opbevaring", cost: 2000, icon: Droplets, description: "Vandtanke og rensningssystem", forDisasters: ["earthquake", "flood", "drought", "volcano"], priority: 4 },
  { name: "Oversvømmelses-barrierer", cost: 8000, icon: Waves, description: "Oppustelige vandbarrierer til hjem", forDisasters: ["flood", "tsunami", "hurricane"], priority: 5 },
  { name: "Vandpumpe System", cost: 12000, icon: Droplets, description: "Elektrisk vandpumpe med backup", forDisasters: ["flood"], priority: 6 },
  
  // Fire-related
  { name: "Ildslukkere & Røgalarmer", cost: 2500, icon: Flame, description: "Brandbeskyttelse til hele hjemmet", forDisasters: ["wildfire", "earthquake", "volcano"], priority: 7 },
  { name: "Brandresistent Beklædning", cost: 35000, icon: Flame, description: "Brandhæmmende materialer på hus", forDisasters: ["wildfire"], priority: 8 },
  { name: "Sprinklersystem", cost: 55000, icon: Droplets, description: "Automatisk vandsprinkler hele huset", forDisasters: ["wildfire"], priority: 9 },
  
  // Storm-related
  { name: "Stormskodder", cost: 45000, icon: Wind, description: "Motoriseret vinduesbeskyttelsessystem", forDisasters: ["hurricane", "tornado"], priority: 10 },
  { name: "Forstærket Tag", cost: 120000, icon: Home, description: "Orkan-sikret tagkonstruktion", forDisasters: ["hurricane", "tornado"], priority: 11 },
  
  // Earthquake-related
  { name: "Jordskælvssikring", cost: 25000, icon: Mountain, description: "Bolte og forstærkning af fundament", forDisasters: ["earthquake"], priority: 12 },
  { name: "Fleksible Gasrør", cost: 8000, icon: Flame, description: "Automatisk gas-afbryder system", forDisasters: ["earthquake"], priority: 13 },
  
  // Temperature-related
  { name: "Varmepumpe & AC", cost: 45000, icon: ThermometerSun, description: "Klimaanlæg med backup strøm", forDisasters: ["heatwave", "blizzard"], priority: 14 },
  { name: "Isolering Opgradering", cost: 60000, icon: Snowflake, description: "Fuld isolering af hele huset", forDisasters: ["blizzard", "heatwave"], priority: 15 },
  
  // Power & General
  { name: "Powerbank System", cost: 4000, icon: Zap, description: "Stor kapacitet solcelle powerstation", forDisasters: ["earthquake", "hurricane", "flood", "tornado", "blizzard"], priority: 16 },
  { name: "Nødgenerator", cost: 60000, icon: Zap, description: "20kW helhusgenerator med installation", forDisasters: ["earthquake", "hurricane", "flood", "tornado", "blizzard", "heatwave"], priority: 17 },
  { name: "Solceller med Batteri", cost: 85000, icon: Zap, description: "10kWh backup batterisystem", forDisasters: ["earthquake", "hurricane", "tornado", "blizzard", "heatwave"], priority: 18 },
  
  // Shelter
  { name: "Sikkerhedsrum", cost: 180000, icon: Lock, description: "Forstærket tilflugtsrum i kælderen", forDisasters: ["tornado", "hurricane", "earthquake"], priority: 19 },
  { name: "Tsunami Evakueringstårn", cost: 350000, icon: Waves, description: "Personligt forhøjet tilflugtssted", forDisasters: ["tsunami"], priority: 20 },
  
  // Insurance & Training
  { name: "Førstehjælpskursus", cost: 1500, icon: Heart, description: "Certificeret HLR og nødhjælpskursus", forDisasters: ["earthquake", "hurricane", "flood", "wildfire", "tornado", "tsunami", "volcano", "blizzard", "heatwave"], priority: 21 },
  { name: "Katastrofeforsikring", cost: 15000, icon: Home, description: "Årlig dækning for alle naturkatastrofer", forDisasters: ["earthquake", "hurricane", "flood", "wildfire", "tornado", "tsunami", "volcano"], priority: 22 },
  
  // Premium
  { name: "Pansret Køretøj", cost: 450000, icon: Car, description: "Sikkerhedskøretøj til evakuering", forDisasters: ["wildfire", "volcano", "flood", "hurricane"], priority: 23 },
  { name: "Privat Bunker", cost: 750000, icon: Warehouse, description: "Underjordisk tilflugtsrum 25m²", forDisasters: ["tornado", "hurricane", "earthquake", "volcano"], priority: 24 },
  { name: "Evakueringshelikopter", cost: 8000000, icon: Plane, description: "Privat helikopter med pilot på standby", forDisasters: ["flood", "wildfire", "tsunami", "volcano"], priority: 25 },
];

// Country disaster profiles
const countryDisasters: Record<string, Disaster[]> = {
  // Japan - earthquakes, tsunamis, typhoons
  "392": [
    { type: "earthquake", name: "Jordskælv", icon: Mountain, probability: 95 },
    { type: "tsunami", name: "Tsunami", icon: Waves, probability: 75 },
    { type: "hurricane", name: "Tyfon", icon: Wind, probability: 80 },
    { type: "flood", name: "Oversvømmelse", icon: CloudRain, probability: 60 },
  ],
  // USA - diverse
  "840": [
    { type: "hurricane", name: "Orkan", icon: Wind, probability: 70 },
    { type: "tornado", name: "Tornado", icon: Wind, probability: 65 },
    { type: "wildfire", name: "Skovbrand", icon: Flame, probability: 60 },
    { type: "earthquake", name: "Jordskælv", icon: Mountain, probability: 45 },
    { type: "flood", name: "Oversvømmelse", icon: CloudRain, probability: 55 },
  ],
  // Indonesia
  "360": [
    { type: "earthquake", name: "Jordskælv", icon: Mountain, probability: 90 },
    { type: "tsunami", name: "Tsunami", icon: Waves, probability: 70 },
    { type: "volcano", name: "Vulkanudbrud", icon: Mountain, probability: 80 },
    { type: "flood", name: "Oversvømmelse", icon: CloudRain, probability: 75 },
  ],
  // Philippines
  "608": [
    { type: "hurricane", name: "Tyfon", icon: Wind, probability: 90 },
    { type: "earthquake", name: "Jordskælv", icon: Mountain, probability: 75 },
    { type: "flood", name: "Oversvømmelse", icon: CloudRain, probability: 80 },
    { type: "volcano", name: "Vulkanudbrud", icon: Mountain, probability: 50 },
  ],
  // India
  "356": [
    { type: "flood", name: "Oversvømmelse", icon: CloudRain, probability: 85 },
    { type: "drought", name: "Tørke", icon: ThermometerSun, probability: 70 },
    { type: "heatwave", name: "Hedebølge", icon: ThermometerSun, probability: 80 },
    { type: "earthquake", name: "Jordskælv", icon: Mountain, probability: 45 },
  ],
  // China
  "156": [
    { type: "flood", name: "Oversvømmelse", icon: CloudRain, probability: 80 },
    { type: "earthquake", name: "Jordskælv", icon: Mountain, probability: 65 },
    { type: "drought", name: "Tørke", icon: ThermometerSun, probability: 55 },
    { type: "hurricane", name: "Tyfon", icon: Wind, probability: 50 },
  ],
  // Australia
  "036": [
    { type: "wildfire", name: "Bushbrand", icon: Flame, probability: 85 },
    { type: "drought", name: "Tørke", icon: ThermometerSun, probability: 75 },
    { type: "flood", name: "Oversvømmelse", icon: CloudRain, probability: 60 },
    { type: "heatwave", name: "Hedebølge", icon: ThermometerSun, probability: 70 },
  ],
  // Denmark
  "208": [
    { type: "flood", name: "Oversvømmelse", icon: CloudRain, probability: 35 },
    { type: "blizzard", name: "Snestorm", icon: Snowflake, probability: 25 },
  ],
  // Sweden
  "752": [
    { type: "blizzard", name: "Snestorm", icon: Snowflake, probability: 40 },
    { type: "flood", name: "Oversvømmelse", icon: CloudRain, probability: 25 },
    { type: "wildfire", name: "Skovbrand", icon: Flame, probability: 20 },
  ],
  // Norway
  "578": [
    { type: "blizzard", name: "Snestorm", icon: Snowflake, probability: 45 },
    { type: "flood", name: "Oversvømmelse", icon: CloudRain, probability: 30 },
  ],
  // UK
  "826": [
    { type: "flood", name: "Oversvømmelse", icon: CloudRain, probability: 50 },
    { type: "blizzard", name: "Snestorm", icon: Snowflake, probability: 20 },
  ],
  // Germany
  "276": [
    { type: "flood", name: "Oversvømmelse", icon: CloudRain, probability: 45 },
    { type: "blizzard", name: "Snestorm", icon: Snowflake, probability: 25 },
    { type: "heatwave", name: "Hedebølge", icon: ThermometerSun, probability: 30 },
  ],
  // France
  "250": [
    { type: "flood", name: "Oversvømmelse", icon: CloudRain, probability: 50 },
    { type: "heatwave", name: "Hedebølge", icon: ThermometerSun, probability: 45 },
    { type: "wildfire", name: "Skovbrand", icon: Flame, probability: 35 },
  ],
  // Brazil
  "076": [
    { type: "flood", name: "Oversvømmelse", icon: CloudRain, probability: 70 },
    { type: "drought", name: "Tørke", icon: ThermometerSun, probability: 55 },
    { type: "wildfire", name: "Skovbrand", icon: Flame, probability: 50 },
  ],
};

// Default disasters for countries not in the list
const defaultDisasters: Disaster[] = [
  { type: "flood", name: "Oversvømmelse", icon: CloudRain, probability: 40 },
  { type: "earthquake", name: "Jordskælv", icon: Mountain, probability: 25 },
  { type: "wildfire", name: "Skovbrand", icon: Flame, probability: 20 },
];

function getCountryDisasters(countryId: string): Disaster[] {
  return countryDisasters[countryId] || defaultDisasters;
}

const countryNames: Record<string, string> = {
  "4": "Afghanistan",
  "8": "Albanien",
  "12": "Algeriet",
  "20": "Andorra",
  "24": "Angola",
  "28": "Antigua og Barbuda",
  "32": "Argentina",
  "51": "Armenien",
  "36": "Australien",
  "40": "Østrig",
  "31": "Aserbajdsjan",
  "44": "Bahamas",
  "48": "Bahrain",
  "50": "Bangladesh",
  "52": "Barbados",
  "112": "Hviderusland",
  "56": "Belgien",
  "84": "Belize",
  "204": "Benin",
  "64": "Bhutan",
  "68": "Bolivia",
  "70": "Bosnien-Hercegovina",
  "72": "Botswana",
  "76": "Brasilien",
  "96": "Brunei",
  "100": "Bulgarien",
  "854": "Burkina Faso",
  "108": "Burundi",
  "116": "Cambodja",
  "120": "Cameroun",
  "124": "Canada",
  "140": "Centralafrikanske Republik",
  "148": "Tchad",
  "152": "Chile",
  "156": "Kina",
  "170": "Colombia",
  "178": "Congo",
  "180": "Den Demokratiske Republik Congo",
  "188": "Costa Rica",
  "384": "Elfenbenskysten",
  "191": "Kroatien",
  "192": "Cuba",
  "196": "Cypern",
  "203": "Tjekkiet",
  "208": "Danmark",
  "262": "Djibouti",
  "214": "Den Dominikanske Republik",
  "218": "Ecuador",
  "818": "Egypten",
  "222": "El Salvador",
  "226": "Ækvatorialguinea",
  "232": "Eritrea",
  "233": "Estland",
  "231": "Etiopien",
  "242": "Fiji",
  "246": "Finland",
  "250": "Frankrig",
  "266": "Gabon",
  "270": "Gambia",
  "268": "Georgien",
  "276": "Tyskland",
  "288": "Ghana",
  "300": "Grækenland",
  "320": "Guatemala",
  "324": "Guinea",
  "328": "Guyana",
  "332": "Haiti",
  "340": "Honduras",
  "348": "Ungarn",
  "352": "Island",
  "356": "Indien",
  "360": "Indonesien",
  "364": "Iran",
  "368": "Irak",
  "372": "Irland",
  "376": "Israel",
  "380": "Italien",
  "388": "Jamaica",
  "392": "Japan",
  "400": "Jordan",
  "398": "Kasakhstan",
  "404": "Kenya",
  "408": "Nordkorea",
  "410": "Sydkorea",
  "414": "Kuwait",
  "417": "Kirgisistan",
  "418": "Laos",
  "428": "Letland",
  "422": "Libanon",
  "426": "Lesotho",
  "430": "Liberia",
  "434": "Libyen",
  "438": "Liechtenstein",
  "440": "Litauen",
  "442": "Luxembourg",
  "450": "Madagaskar",
  "454": "Malawi",
  "458": "Malaysia",
  "462": "Maldiverne",
  "466": "Mali",
  "470": "Malta",
  "484": "Mexico",
  "498": "Moldova",
  "492": "Monaco",
  "496": "Mongoliet",
  "499": "Montenegro",
  "504": "Marokko",
  "508": "Mozambique",
  "104": "Myanmar",
  "516": "Namibia",
  "524": "Nepal",
  "528": "Holland",
  "554": "New Zealand",
  "558": "Nicaragua",
  "562": "Niger",
  "566": "Nigeria",
  "578": "Norge",
  "512": "Oman",
  "586": "Pakistan",
  "591": "Panama",
  "598": "Papua Ny Guinea",
  "600": "Paraguay",
  "604": "Peru",
  "608": "Filippinerne",
  "616": "Polen",
  "620": "Portugal",
  "634": "Qatar",
  "642": "Rumænien",
  "643": "Rusland",
  "646": "Rwanda",
  "682": "Saudi-Arabien",
  "686": "Senegal",
  "688": "Serbien",
  "702": "Singapore",
  "703": "Slovakiet",
  "705": "Slovenien",
  "706": "Somalia",
  "710": "Sydafrika",
  "724": "Spanien",
  "144": "Sri Lanka",
  "729": "Sudan",
  "740": "Surinam",
  "752": "Sverige",
  "756": "Schweiz",
  "760": "Syrien",
  "158": "Taiwan",
  "762": "Tadsjikistan",
  "834": "Tanzania",
  "764": "Thailand",
  "768": "Togo",
  "780": "Trinidad og Tobago",
  "788": "Tunesien",
  "792": "Tyrkiet",
  "795": "Turkmenistan",
  "800": "Uganda",
  "804": "Ukraine",
  "784": "Forenede Arabiske Emirater",
  "826": "Storbritannien",
  "840": "USA",
  "858": "Uruguay",
  "860": "Usbekistan",
  "862": "Venezuela",
  "704": "Vietnam",
  "887": "Yemen",
  "894": "Zambia",
  "716": "Zimbabwe",
};

interface AdjustedProtectionItem extends DisasterProtection {
  adjustedCost: number;
}

function getRecommendedProtection(
  budget: number, 
  riskPercentage: number, 
  costMultiplier: number,
  disasters: Disaster[]
): { 
  included: AdjustedProtectionItem[]; 
  next: AdjustedProtectionItem | null; 
  totalCost: number; 
  protectionLevel: number;
  relevantItems: AdjustedProtectionItem[];
} {
  // Get disaster types for this country
  const disasterTypes = disasters.map(d => d.type);
  
  // Filter protection items that are relevant for this country's disasters
  const relevantProtectionItems = disasterProtectionItems.filter(item =>
    item.forDisasters.some(d => disasterTypes.includes(d))
  );
  
  // Apply cost multiplier to all items based on country economics
  const adjustedItems: AdjustedProtectionItem[] = relevantProtectionItems.map(item => ({
    ...item,
    adjustedCost: Math.round(item.cost * costMultiplier)
  }));
  
  const sortedItems = [...adjustedItems].sort((a, b) => a.priority - b.priority);
  
  const included: AdjustedProtectionItem[] = [];
  let totalCost = 0;
  
  for (const item of sortedItems) {
    if (totalCost + item.adjustedCost <= budget) {
      included.push(item);
      totalCost += item.adjustedCost;
    }
  }
  
  const nextItem = sortedItems.find(item => !included.includes(item)) || null;
  
  // Base protection level from items purchased (relative to relevant items only)
  const baseProtectionLevel = relevantProtectionItems.length > 0 
    ? (included.length / relevantProtectionItems.length) * 100 
    : 0;
  
  // Adjust protection level based on country risk
  const riskMultiplier = riskPercentage <= 30 ? 1.0 : 
                         riskPercentage <= 60 ? 0.85 : 
                         0.7;
  
  const protectionLevel = Math.min(100, baseProtectionLevel * riskMultiplier);
  
  return { included, next: nextItem, totalCost, protectionLevel, relevantItems: sortedItems };
}

function getProtectionRating(level: number): { label: string; color: string } {
  if (level >= 80) return { label: "Fremragende", color: "text-chart-3" };
  if (level >= 60) return { label: "God", color: "text-chart-1" };
  if (level >= 40) return { label: "Moderat", color: "text-chart-2" };
  if (level >= 20) return { label: "Basis", color: "text-chart-5" };
  return { label: "Minimal", color: "text-muted-foreground" };
}

const disasterRiskLevels: Record<string, { level: string; percentage: number }> = {
  "840": { level: "Høj", percentage: 72 },
  "392": { level: "Meget Høj", percentage: 89 },
  "360": { level: "Meget Høj", percentage: 85 },
  "608": { level: "Høj", percentage: 78 },
  "356": { level: "Høj", percentage: 75 },
  "156": { level: "Høj", percentage: 70 },
  "076": { level: "Mellem", percentage: 55 },
  "826": { level: "Lav", percentage: 25 },
  "276": { level: "Lav", percentage: 22 },
  "250": { level: "Mellem", percentage: 35 },
  "036": { level: "Mellem", percentage: 48 },
  "208": { level: "Lav", percentage: 18 },
  "752": { level: "Lav", percentage: 15 },
  "578": { level: "Lav", percentage: 20 },
};

// Cost of living multiplier based on country economics (Denmark = 1.0 as baseline)
const costMultipliers: Record<string, number> = {
  // Very expensive countries (1.0-1.2)
  "756": 1.2,   // Schweiz
  "578": 1.1,   // Norge
  "352": 1.05,  // Island
  "208": 1.0,   // Danmark (baseline)
  "752": 0.95,  // Sverige
  // Expensive countries (0.7-0.9)
  "840": 0.85,  // USA
  "826": 0.85,  // Storbritannien
  "392": 0.9,   // Japan
  "036": 0.85,  // Australien
  "276": 0.85,  // Tyskland
  "250": 0.8,   // Frankrig
  "528": 0.85,  // Holland
  "56": 0.8,    // Belgien
  "40": 0.8,    // Østrig
  "372": 0.85,  // Irland
  "554": 0.8,   // New Zealand
  "702": 0.75,  // Singapore
  "410": 0.7,   // Sydkorea
  // Medium cost countries (0.4-0.7)
  "724": 0.6,   // Spanien
  "380": 0.6,   // Italien
  "620": 0.55,  // Portugal
  "300": 0.5,   // Grækenland
  "616": 0.45,  // Polen
  "203": 0.45,  // Tjekkiet
  "348": 0.4,   // Ungarn
  "076": 0.4,   // Brasilien
  "484": 0.4,   // Mexico
  "156": 0.35,  // Kina
  "764": 0.35,  // Thailand
  "458": 0.35,  // Malaysia
  "792": 0.4,   // Tyrkiet
  "710": 0.4,   // Sydafrika
  // Low cost countries (0.2-0.4)
  "356": 0.25,  // Indien
  "360": 0.3,   // Indonesien
  "608": 0.3,   // Filippinerne
  "704": 0.25,  // Vietnam
  "50": 0.2,    // Bangladesh
  "586": 0.25,  // Pakistan
  "404": 0.3,   // Kenya
  "566": 0.35,  // Nigeria
  "818": 0.3,   // Egypten
  "804": 0.35,  // Ukraine
};

function getCostMultiplier(countryId: string): number {
  return costMultipliers[countryId] || 0.5; // Default to medium-low cost
}

function getRiskInfo(countryId: string): { level: string; percentage: number } {
  return disasterRiskLevels[countryId] || { level: "Mellem", percentage: 50 };
}

function getCountryName(country: CountryData): string {
  return countryNames[country.id] || country.name;
}

export default function SummaryDashboard({ selectedCountry, budget }: SummaryDashboardProps) {
  const riskInfo = selectedCountry ? getRiskInfo(selectedCountry.id) : { level: "N/A", percentage: 50 };
  const costMultiplier = selectedCountry ? getCostMultiplier(selectedCountry.id) : 1.0;
  const disasters = selectedCountry ? getCountryDisasters(selectedCountry.id) : [];
  const protection = getRecommendedProtection(budget, riskInfo.percentage, costMultiplier, disasters);
  const rating = getProtectionRating(protection.protectionLevel);

  return (
    <div className="space-y-4" data-testid="summary-dashboard">
      <Card className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-chart-1/10 flex items-center justify-center">
            <MapPin className="w-5 h-5 text-chart-1" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Valgt Placering</p>
            <p className="font-medium text-foreground" data-testid="text-summary-location">
              {selectedCountry ? getCountryName(selectedCountry) : "Ingen placering valgt"}
            </p>
          </div>
        </div>
        {selectedCountry && (
          <div className="mt-3 pt-3 border-t border-border space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Risikoniveau</span>
              <Badge variant="outline" className="text-xs">
                {riskInfo.level}
              </Badge>
            </div>
            <Progress value={riskInfo.percentage} className="h-1.5" />
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Prisniveau</span>
              <Badge variant="outline" className="text-xs">
                {costMultiplier >= 1 ? "Dyrt" : costMultiplier >= 0.7 ? "Middel" : costMultiplier >= 0.4 ? "Billigt" : "Meget Billigt"} ({Math.round(costMultiplier * 100)}%)
              </Badge>
            </div>
          </div>
        )}
      </Card>

      {selectedCountry && disasters.length > 0 && (
        <Card className="p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-destructive" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Naturkatastrofer i Området</p>
              <p className="font-medium text-foreground">
                {disasters.length} trusler identificeret
              </p>
            </div>
          </div>
          <div className="space-y-2">
            {disasters.sort((a, b) => b.probability - a.probability).map((disaster) => {
              const Icon = disaster.icon;
              return (
                <div key={disaster.type} className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  <span className="flex-1 text-sm">{disaster.name}</span>
                  <div className="flex items-center gap-2">
                    <Progress value={disaster.probability} className="w-16 h-1.5" />
                    <span className="text-xs text-muted-foreground w-8">{disaster.probability}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      <Card className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-chart-2/10 flex items-center justify-center">
            <DollarSign className="w-5 h-5 text-chart-2" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">Dit Budget</p>
            <p className="font-mono font-medium text-foreground" data-testid="text-summary-budget">
              {formatFullBudget(budget)}
            </p>
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-chart-3/10 flex items-center justify-center">
            <Shield className="w-5 h-5 text-chart-3" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">Beskyttelsesniveau</p>
            <p className={`font-medium ${rating.color}`}>
              {rating.label} ({Math.round(protection.protectionLevel)}%)
            </p>
          </div>
        </div>
        <Progress value={protection.protectionLevel} className="h-2 mb-4" />
        
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground">
            Anbefalet Beskyttelse ({protection.included.length} elementer)
          </p>
          <div className="space-y-1.5 max-h-48 overflow-y-auto">
            {protection.included.map((item) => {
              const Icon = item.icon;
              return (
                <div 
                  key={item.name}
                  className="flex items-center gap-2 text-sm"
                >
                  <CheckCircle className="w-4 h-4 text-chart-3 flex-shrink-0" />
                  <Icon className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                  <span className="flex-1 truncate">{item.name}</span>
                  <span className="text-xs text-muted-foreground font-mono">
                    {formatFullBudget(item.adjustedCost)}
                  </span>
                </div>
              );
            })}
          </div>
          
          {protection.next && (() => {
            const NextIcon = protection.next.icon;
            return (
              <div className="pt-2 mt-2 border-t border-border">
                <p className="text-xs text-muted-foreground mb-1.5">Næste opgradering:</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <AlertCircle className="w-4 h-4 text-chart-2 flex-shrink-0" />
                  <NextIcon className="w-3.5 h-3.5 flex-shrink-0" />
                  <span className="flex-1 truncate">{protection.next.name}</span>
                  <span className="text-xs font-mono">
                    +{formatFullBudget(protection.next.adjustedCost)}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1 pl-6">
                  {protection.next.description}
                </p>
              </div>
            );
          })()}
        </div>
      </Card>

      {budget > 0 && (
        <Card className="p-4 bg-primary/5">
          <p className="text-xs text-muted-foreground mb-1">Budgeteffektivitet</p>
          <p className="text-sm text-foreground">
            Bruger <span className="font-mono font-medium">{formatFullBudget(protection.totalCost)}</span> af dit budget
            {budget > protection.totalCost && (
              <span className="text-muted-foreground">
                {" "}({formatFullBudget(budget - protection.totalCost)} tilbage)
              </span>
            )}
          </p>
        </Card>
      )}
    </div>
  );
}
