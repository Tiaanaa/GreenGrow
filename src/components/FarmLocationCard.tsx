import React from 'react';
import { MapPin, Thermometer, Droplets } from 'lucide-react';
import { FarmLocation } from '../types';

interface FarmLocationCardProps {
  location: FarmLocation;
  onSelect: (location: FarmLocation) => void;
  isSelected: boolean;
}

const WeatherIcon = ({ condition, size = 'w-8 h-8' }: { condition: string; size?: string }) => {
  const iconClass = `${size} text-blue-500`;
  
  switch (condition) {
    case 'sunny':
      return <span className="text-2xl">☀️</span>;
    case 'cloudy':
      return <span className="text-2xl">☁️</span>;
    case 'rainy':
      return <span className="text-2xl">🌧️</span>;
    case 'storm':
      return <span className="text-2xl">⛈️</span>;
    default:
      return <span className="text-2xl">☀️</span>;
  }
};

export const FarmLocationCard: React.FC<FarmLocationCardProps> = ({ 
  location, 
  onSelect, 
  isSelected 
}) => {
  return (
    <div 
      onClick={() => onSelect(location)}
      className={`bg-white rounded-lg p-4 shadow-md border-2 cursor-pointer transition-all ${
        isSelected ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-green-300'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className="text-2xl">🚜</span>
          <div>
            <h3 className="font-bold text-lg text-gray-800">{location.name}</h3>
            <div className="flex items-center text-gray-600 text-sm">
              <MapPin className="w-4 h-4 mr-1" />
              <span>{location.village}, {location.state}</span>
            </div>
          </div>
        </div>
        <WeatherIcon condition={location.weatherSummary.condition} />
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Thermometer className="w-4 h-4 text-red-500" />
            <span className="text-sm font-medium">{location.weatherSummary.temp}°C</span>
          </div>
          <div className="flex items-center space-x-1">
            <Droplets className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-medium">{location.weatherSummary.humidity}%</span>
          </div>
        </div>
        {isSelected && (
          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs">✓</span>
          </div>
        )}
      </div>
    </div>
  );
};