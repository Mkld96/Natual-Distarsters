import { useState } from 'react';
import BudgetSlider from '../BudgetSlider';

export default function BudgetSliderExample() {
  const [budget, setBudget] = useState(10000000);
  
  return (
    <div className="max-w-md">
      <BudgetSlider 
        budget={budget} 
        onBudgetChange={setBudget} 
      />
    </div>
  );
}
