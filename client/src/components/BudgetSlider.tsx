import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shield, Home, Zap, Building, Crown } from "lucide-react";

interface BudgetSliderProps {
  budget: number;
  onBudgetChange: (value: number) => void;
  disabled?: boolean;
}

const presetBudgets = [
  { label: "Basis", value: 5000, icon: Shield },
  { label: "Standard", value: 50000, icon: Home },
  { label: "Udvidet", value: 200000, icon: Zap },
  { label: "Premium", value: 500000, icon: Building },
  { label: "Luksus", value: 1000000, icon: Crown },
];

function formatBudget(value: number): string {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)} mio.`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(0)}K`;
  }
  return `${value}`;
}

function formatFullBudget(value: number): string {
  return new Intl.NumberFormat('da-DK', {
    style: 'currency',
    currency: 'DKK',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export default function BudgetSlider({ budget, onBudgetChange, disabled = false }: BudgetSliderProps) {
  const logValue = Math.log10(Math.max(budget, 1000));
  const minLog = 3;
  const maxLog = 8;
  
  const handleSliderChange = (values: number[]) => {
    const newValue = Math.pow(10, values[0]);
    onBudgetChange(Math.round(newValue / 100) * 100);
  };

  return (
    <Card className="p-6" data-testid="budget-slider-panel">
      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium text-muted-foreground mb-2 block">
            Dit Forebyggelsesbudget
          </label>
          <div className="text-center mb-4">
            <span 
              className="text-4xl font-mono font-medium text-foreground"
              data-testid="text-budget-amount"
            >
              {formatFullBudget(budget)}
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <Slider
            value={[logValue]}
            onValueChange={handleSliderChange}
            min={minLog}
            max={maxLog}
            step={0.01}
            disabled={disabled}
            className="w-full"
            data-testid="slider-budget"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>1.000 kr.</span>
            <span>100 mio. kr.</span>
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-muted-foreground mb-3">
            Hurtig Valg
          </p>
          <div className="grid grid-cols-2 gap-2">
            {presetBudgets.map((preset) => {
              const Icon = preset.icon;
              const isActive = Math.abs(budget - preset.value) < preset.value * 0.1;
              return (
                <Button
                  key={preset.value}
                  variant={isActive ? "default" : "outline"}
                  onClick={() => onBudgetChange(preset.value)}
                  disabled={disabled}
                  className="justify-start gap-2"
                  data-testid={`button-preset-${preset.label.toLowerCase()}`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{preset.label}</span>
                  <span className="ml-auto text-xs opacity-70">
                    {formatBudget(preset.value)}
                  </span>
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </Card>
  );
}

export { formatBudget, formatFullBudget };
