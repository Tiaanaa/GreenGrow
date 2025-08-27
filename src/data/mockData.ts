import { FarmLocation, CropType, Language } from '../types';

export const mockFarmLocations: FarmLocation[] = [
  {
    id: '1',
    name: 'Main Farm',
    coordinates: { lat: 9.0579, lng: 7.4951 },
    village: 'Gwagwalada',
    state: 'FCT Abuja',
    weatherSummary: {
      temp: 28,
      condition: 'cloudy',
      humidity: 65
    }
  },
  {
    id: '2',
    name: 'Rice Field',
    village: 'Kebbi',
    state: 'Kebbi State',
    weatherSummary: {
      temp: 32,
      condition: 'sunny',
      humidity: 45
    }
  }
];

export const availableCrops: CropType[] = [
  {
    id: 'maize',
    name: 'Maize',
    icon: '🌽',
    color: 'bg-yellow-100 border-yellow-400',
    plantingMonths: ['May', 'June', 'July'],
    harvestMonths: ['September', 'October', 'November'],
    selected: false
  },
  {
    id: 'rice',
    name: 'Rice',
    icon: '🌾',
    color: 'bg-green-100 border-green-400',
    plantingMonths: ['June', 'July', 'August'],
    harvestMonths: ['November', 'December', 'January'],
    selected: false
  },
  {
    id: 'cassava',
    name: 'Cassava',
    icon: '🍠',
    color: 'bg-orange-100 border-orange-400',
    plantingMonths: ['April', 'May', 'June'],
    harvestMonths: ['December', 'January', 'February'],
    selected: false
  },
  {
    id: 'yam',
    name: 'Yam',
    icon: '🍠',
    color: 'bg-purple-100 border-purple-400',
    plantingMonths: ['April', 'May'],
    harvestMonths: ['December', 'January'],
    selected: false
  },
  {
    id: 'sorghum',
    name: 'Sorghum',
    icon: '🌾',
    color: 'bg-red-100 border-red-400',
    plantingMonths: ['May', 'June', 'July'],
    harvestMonths: ['October', 'November'],
    selected: false
  },
  {
    id: 'groundnut',
    name: 'Groundnut',
    icon: '🥜',
    color: 'bg-amber-100 border-amber-400',
    plantingMonths: ['May', 'June'],
    harvestMonths: ['September', 'October'],
    selected: false
  },
  {
    id: 'cowpea',
    name: 'Cowpea',
    icon: '🫘',
    color: 'bg-green-100 border-green-400',
    plantingMonths: ['June', 'July'],
    harvestMonths: ['September', 'October'],
    selected: false
  },
  {
    id: 'vegetables',
    name: 'Vegetables',
    icon: '🥬',
    color: 'bg-emerald-100 border-emerald-400',
    plantingMonths: ['March', 'April', 'October', 'November'],
    harvestMonths: ['May', 'June', 'December', 'January'],
    selected: false
  }
];

export const supportedLanguages: Language[] = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    flag: '🇬🇧'
  },
  {
    code: 'ha',
    name: 'Hausa',
    nativeName: 'Hausa',
    flag: '🇳🇬'
  },
  {
    code: 'yo',
    name: 'Yoruba',
    nativeName: 'Yorùbá',
    flag: '🇳🇬'
  },
  {
    code: 'ig',
    name: 'Igbo',
    nativeName: 'Igbo',
    flag: '🇳🇬'
  },
  {
    code: 'pcm',
    name: 'Pidgin English',
    nativeName: 'Naija',
    flag: '🇳🇬'
  }
];

export const nigerianStates = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno',
  'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT Abuja', 'Gombe',
  'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara',
  'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau',
  'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara'
];