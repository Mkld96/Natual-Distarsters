import { useState } from "react";
import Header from "@/components/Header";
import WorldMap, { type CountryData } from "@/components/WorldMap";
import LocationPanel from "@/components/LocationPanel";
import BudgetSlider from "@/components/BudgetSlider";
import SummaryDashboard from "@/components/SummaryDashboard";

export default function Home() {
  const [selectedCountry, setSelectedCountry] = useState<CountryData | null>(null);
  const [budget, setBudget] = useState(50000);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 px-4 py-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
          <div className="space-y-4">
            <div className="relative h-[400px] lg:h-[520px]">
              <WorldMap
                selectedCountry={selectedCountry}
                onCountrySelect={setSelectedCountry}
              />
              
              <div className="absolute top-4 right-4 w-72 hidden lg:block">
                <LocationPanel selectedCountry={selectedCountry} />
              </div>
            </div>
            
            <div className="lg:hidden">
              <LocationPanel selectedCountry={selectedCountry} />
            </div>
          </div>

          <div className="space-y-6">
            <BudgetSlider
              budget={budget}
              onBudgetChange={setBudget}
              disabled={!selectedCountry}
            />
            
            <SummaryDashboard
              selectedCountry={selectedCountry}
              budget={budget}
            />
          </div>
        </div>
      </main>
      
      <footer className="border-t border-border py-4 px-4">
        <div className="max-w-7xl mx-auto text-center text-xs text-muted-foreground">
          Interaktivt katastrofeforebyggelse budgetværktøj. Data er vejledende.
        </div>
      </footer>
    </div>
  );
}
