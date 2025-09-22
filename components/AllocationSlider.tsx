'use client';

import { useState } from 'react';

interface AllocationSliderProps {
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  variant?: 'default';
}

export function AllocationSlider({
  min = 0,
  max = 100,
  step = 1,
  defaultValue = 50,
  onChange,
  variant = 'default'
}: AllocationSliderProps) {
  const [value, setValue] = useState(defaultValue);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(e.target.value);
    setValue(newValue);
    onChange?.(newValue);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-gray-400 text-sm">Allocation Amount</label>
        <span className="text-white font-semibold">{value}%</span>
      </div>
      
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleChange}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
        />
        <div 
          className="absolute top-0 left-0 h-2 bg-dark-accent rounded-lg pointer-events-none"
          style={{ width: `${(value / max) * 100}%` }}
        />
      </div>
      
      <div className="flex justify-between text-xs text-gray-500">
        <span>{min}%</span>
        <span>{max}%</span>
      </div>
    </div>
  );
}
