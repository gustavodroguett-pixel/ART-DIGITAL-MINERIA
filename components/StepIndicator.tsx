
import React from 'react';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep, totalSteps }) => {
  return (
    <div className="flex items-center gap-2 mt-4">
      {Array.from({ length: totalSteps }).map((_, i) => (
        <div 
          key={i} 
          className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
            i + 1 <= currentStep ? 'bg-white' : 'bg-white/30'
          }`}
        />
      ))}
    </div>
  );
};

export default StepIndicator;
