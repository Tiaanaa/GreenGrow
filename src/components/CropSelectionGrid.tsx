import React from 'react';
import { CropType } from '../types';

interface CropSelectionGridProps {
  crops: CropType[];
  onToggleCrop: (cropId: string) => void;
}

export const CropSelectionGrid: React.FC<CropSelectionGridProps> = ({ 
  crops, 
  onToggleCrop 
}) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      {crops.map(crop => (
        <div
          key={crop.id}
          onClick={() => onToggleCrop(crop.id)}
          className={`relative p-4 rounded-lg border-2 cursor-pointer transition-all ${
            crop.selected 
              ? `${crop.color} border-current shadow-md` 
              : 'bg-white border-gray-200 hover:border-gray-300'
          }`}
        >
          <div className="text-center">
            <div className="text-4xl mb-2">{crop.icon}</div>
            <h3 className="font-bold text-lg text-gray-800 mb-1">{crop.name}</h3>
            <p className="text-xs text-gray-600">
              Plant: {crop.plantingMonths.slice(0, 2).join(', ')}
            </p>
          </div>
          
          {crop.selected && (
            <div className="absolute top-2 right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">✓</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};