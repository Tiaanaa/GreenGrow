// Types for the enhanced agriculture app
export interface FarmLocation {
  id: string;
  name: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  village?: string;
  state: string;
  weatherSummary: {
    temp: number;
    condition: 'sunny' | 'cloudy' | 'rainy' | 'storm';
    humidity: number;
  };
}

export interface CropType {
  id: string;
  name: string;
  icon: string;
  color: string;
  plantingMonths: string[];
  harvestMonths: string[];
  selected: boolean;
}

export interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

export interface NotificationSettings {
  push: boolean;
  sms: boolean;
  voice: boolean;
  schedule: string;
  phoneNumber?: string;
}

export interface WeatherData {
  temp: number;
  humidity: number;
  rainfall: number;
  windSpeed: number;
  condition: 'sunny' | 'cloudy' | 'rainy' | 'storm';
}

export interface ForecastDay {
  date: string;
  condition: 'sunny' | 'cloudy' | 'rainy' | 'storm';
  high: number;
  low: number;
  rainfall: number;
}

export interface Alert {
  id: string;
  type: 'weather' | 'pest' | 'crop';
  severity: 'low' | 'medium' | 'high';
  title: string;
  message: string;
}

export interface CropAdvisory {
  id: string;
  crop: string;
  stage: string;
  advice: string;
  icon: string;
}