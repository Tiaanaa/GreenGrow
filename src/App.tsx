import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Calendar, 
  TrendingUp, 
  BarChart3, 
  Settings,
  MapPin,
  Plus,
  Sun,
  Cloud,
  CloudRain,
  Zap,
  Thermometer,
  Droplets,
  Wind,
  Wheat,
  Bug,
  AlertTriangle,
  DollarSign,
  Languages,
  Bell
} from 'lucide-react';
import { FarmLocation, CropType, Language, NotificationSettings as NotificationSettingsType, WeatherData, ForecastDay, Alert, CropAdvisory } from './types';
import { mockFarmLocations, availableCrops, supportedLanguages } from './data/mockData';
import { FarmLocationCard } from './components/FarmLocationCard';
import { CropSelectionGrid } from './components/CropSelectionGrid';
import { LanguageSelector } from './components/LanguageSelector';
import { NotificationSettings } from './components/NotificationSettings';
import { AddFarmLocation } from './components/AddFarmLocation';

// Mock data
const currentWeather: WeatherData = {
  temp: 28,
  humidity: 65,
  rainfall: 12,
  windSpeed: 8,
  condition: 'cloudy'
};

const forecast: ForecastDay[] = [
  { date: 'Today', condition: 'cloudy', high: 30, low: 22, rainfall: 5 },
  { date: 'Tomorrow', condition: 'rainy', high: 26, low: 20, rainfall: 25 },
  { date: 'Wed', condition: 'storm', high: 24, low: 18, rainfall: 45 },
  { date: 'Thu', condition: 'rainy', high: 25, low: 19, rainfall: 15 },
  { date: 'Fri', condition: 'cloudy', high: 28, low: 21, rainfall: 8 },
  { date: 'Sat', condition: 'sunny', high: 32, low: 24, rainfall: 0 },
  { date: 'Sun', condition: 'sunny', high: 33, low: 25, rainfall: 0 }
];

const alerts: Alert[] = [
  {
    id: '1',
    type: 'weather',
    severity: 'high',
    title: 'Heavy Rain Alert',
    message: 'Heavy rainfall expected tomorrow. Protect crops and livestock.'
  },
  {
    id: '2',
    type: 'pest',
    severity: 'medium',
    title: 'Pest Warning',
    message: 'Aphid infestation risk is medium. Monitor your crops closely.'
  }
];

const cropAdvisories: CropAdvisory[] = [
  {
    id: '1',
    crop: 'Rice',
    stage: 'Flowering',
    advice: 'Apply potash fertilizer. Maintain water level at 3-5cm.',
    icon: '🌾'
  },
  {
    id: '2',
    crop: 'Wheat',
    stage: 'Grain Filling',
    advice: 'Reduce irrigation. Monitor for rust disease.',
    icon: '🌾'
  },
  {
    id: '3',
    crop: 'Cotton',
    stage: 'Boll Formation',
    advice: 'Apply boron spray. Check for bollworm.',
    icon: '🌸'
  }
];

// Components
const WeatherIcon = ({ condition, size = 'w-8 h-8' }: { condition: string; size?: string }) => {
  const iconClass = `${size} text-blue-500`;
  
  switch (condition) {
    case 'sunny':
      return <Sun className={iconClass} />;
    case 'cloudy':
      return <Cloud className={iconClass} />;
    case 'rainy':
      return <CloudRain className={iconClass} />;
    case 'storm':
      return <Zap className={iconClass} />;
    default:
      return <Sun className={iconClass} />;
  }
};

const AlertBanner = ({ alert }: { alert: Alert }) => {
  const severityColors = {
    low: 'bg-yellow-100 border-yellow-400 text-yellow-800',
    medium: 'bg-orange-100 border-orange-400 text-orange-800',
    high: 'bg-red-100 border-red-400 text-red-800'
  };

  return (
    <div className={`border-l-4 p-4 mb-4 rounded-r-lg ${severityColors[alert.severity]}`}>
      <div className="flex items-start">
        <AlertTriangle className="w-6 h-6 mr-2 flex-shrink-0" />
        <div>
          <h3 className="font-bold text-lg">{alert.title}</h3>
          <p className="text-base mt-1">{alert.message}</p>
        </div>
      </div>
    </div>
  );
};

const WeatherCard = ({ title, value, unit, icon }: { 
  title: string; 
  value: number | string; 
  unit: string; 
  icon: React.ReactNode;
}) => (
  <div className="bg-white rounded-lg p-4 shadow-md">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-600 text-sm font-medium">{title}</p>
        <p className="text-2xl font-bold text-gray-800">{value}<span className="text-sm ml-1">{unit}</span></p>
      </div>
      {icon}
    </div>
  </div>
);

const ForecastCard = ({ day }: { day: ForecastDay }) => (
  <div className="bg-white rounded-lg p-4 shadow-md min-w-[120px]">
    <p className="text-center font-medium text-gray-800 mb-2">{day.date}</p>
    <div className="flex justify-center mb-2">
      <WeatherIcon condition={day.condition} size="w-10 h-10" />
    </div>
    <div className="text-center">
      <p className="text-lg font-bold text-gray-800">{day.high}°</p>
      <p className="text-sm text-gray-600">{day.low}°</p>
      {day.rainfall > 0 && (
        <p className="text-xs text-blue-600 mt-1">{day.rainfall}mm</p>
      )}
    </div>
  </div>
);

const AdvisoryCard = ({ advisory }: { advisory: CropAdvisory }) => (
  <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-green-500">
    <div className="flex items-start space-x-3">
      <span className="text-3xl">{advisory.icon}</span>
      <div className="flex-1">
        <h3 className="font-bold text-lg text-gray-800">{advisory.crop}</h3>
        <p className="text-sm text-green-600 font-medium mb-2">{advisory.stage}</p>
        <p className="text-gray-700">{advisory.advice}</p>
      </div>
    </div>
  </div>
);

const HomePage = () => (
  <div className="space-y-6">
    {/* Alerts */}
    {alerts.map(alert => (
      <AlertBanner key={alert.id} alert={alert} />
    ))}

    {/* Current Weather */}
    <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Current Weather</h2>
        <WeatherIcon condition={currentWeather.condition} size="w-12 h-12" />
      </div>
      <p className="text-4xl font-bold mb-2">{currentWeather.temp}°C</p>
      <p className="text-blue-100 capitalize">{currentWeather.condition}</p>
    </div>

    {/* Weather Details */}
    <div className="grid grid-cols-2 gap-4">
      <WeatherCard 
        title="Humidity"
        value={currentWeather.humidity}
        unit="%"
        icon={<Droplets className="w-8 h-8 text-blue-500" />}
      />
      <WeatherCard 
        title="Rainfall"
        value={currentWeather.rainfall}
        unit="mm"
        icon={<CloudRain className="w-8 h-8 text-blue-500" />}
      />
      <WeatherCard 
        title="Wind Speed"
        value={currentWeather.windSpeed}
        unit="km/h"
        icon={<Wind className="w-8 h-8 text-blue-500" />}
      />
      <WeatherCard 
        title="Temperature"
        value={currentWeather.temp}
        unit="°C"
        icon={<Thermometer className="w-8 h-8 text-red-500" />}
      />
    </div>

    {/* 7-Day Forecast */}
    <div>
      <h3 className="text-xl font-bold text-gray-800 mb-4">7-Day Forecast</h3>
      <div className="flex space-x-4 overflow-x-auto pb-4">
        {forecast.map((day, index) => (
          <ForecastCard key={index} day={day} />
        ))}
      </div>
    </div>
  </div>
);

const AdvisoryPage = () => (
  <div className="space-y-6">
    <div className="flex items-center space-x-2 mb-6">
      <Wheat className="w-8 h-8 text-green-500" />
      <h2 className="text-2xl font-bold text-gray-800">Crop Advisory</h2>
    </div>

    {/* Pest Alert */}
    <div className="bg-orange-50 border-l-4 border-orange-400 p-4 rounded-r-lg">
      <div className="flex items-center space-x-2">
        <Bug className="w-6 h-6 text-orange-600" />
        <h3 className="font-bold text-lg text-orange-800">Pest Risk: Medium</h3>
      </div>
      <p className="text-orange-700 mt-2">Monitor crops for aphids and thrips. Apply neem oil if needed.</p>
    </div>

    {/* Crop Advisories */}
    <div className="space-y-4">
      {cropAdvisories.map(advisory => (
        <AdvisoryCard key={advisory.id} advisory={advisory} />
      ))}
    </div>

    {/* Fertilizer Schedule */}
    <div className="bg-green-50 rounded-lg p-6">
      <h3 className="text-xl font-bold text-green-800 mb-4">This Week's Tasks</h3>
      <ul className="space-y-3">
        <li className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="text-green-700">Apply nitrogen fertilizer to rice fields</span>
        </li>
        <li className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <span className="text-green-700">Check irrigation systems</span>
        </li>
        <li className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          <span className="text-green-700">Spray fungicide on cotton</span>
        </li>
      </ul>
    </div>
  </div>
);

const CalendarPage = () => (
  <div className="space-y-6">
    <div className="flex items-center space-x-2 mb-6">
      <Calendar className="w-8 h-8 text-blue-500" />
      <h2 className="text-2xl font-bold text-gray-800">Crop Calendar</h2>
    </div>

    {/* Upcoming Tasks */}
    <div className="bg-white rounded-lg p-6 shadow-md">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Upcoming Tasks</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
          <div>
            <p className="font-semibold text-yellow-800">Rice Harvesting</p>
            <p className="text-sm text-yellow-700">Due in 3 days</p>
          </div>
          <span className="text-2xl">🌾</span>
        </div>
        <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border-l-4 border-green-400">
          <div>
            <p className="font-semibold text-green-800">Wheat Planting</p>
            <p className="text-sm text-green-700">Due in 1 week</p>
          </div>
          <span className="text-2xl">🌱</span>
        </div>
        <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border-l-4 border-blue-400">
          <div>
            <p className="font-semibold text-blue-800">Irrigation Check</p>
            <p className="text-sm text-blue-700">Due tomorrow</p>
          </div>
          <span className="text-2xl">💧</span>
        </div>
      </div>
    </div>

    {/* Seasonal Calendar */}
    <div className="bg-white rounded-lg p-6 shadow-md">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Seasonal Guide</h3>
      <div className="grid grid-cols-1 gap-4">
        <div className="p-4 bg-green-50 rounded-lg">
          <h4 className="font-semibold text-green-800 mb-2">Kharif Season (Jun-Nov)</h4>
          <p className="text-green-700">Rice, Cotton, Sugarcane, Maize</p>
        </div>
        <div className="p-4 bg-orange-50 rounded-lg">
          <h4 className="font-semibold text-orange-800 mb-2">Rabi Season (Nov-Apr)</h4>
          <p className="text-orange-700">Wheat, Barley, Peas, Gram</p>
        </div>
        <div className="p-4 bg-purple-50 rounded-lg">
          <h4 className="font-semibold text-purple-800 mb-2">Zaid Season (Apr-Jun)</h4>
          <p className="text-purple-700">Watermelon, Cucumber, Fodder</p>
        </div>
      </div>
    </div>
  </div>
);

const MarketPage = () => (
  <div className="space-y-6">
    <div className="flex items-center space-x-2 mb-6">
      <TrendingUp className="w-8 h-8 text-green-500" />
      <h2 className="text-2xl font-bold text-gray-800">Market Prices</h2>
    </div>

    {/* Price Cards */}
    <div className="grid grid-cols-1 gap-4">
      <div className="bg-white rounded-lg p-6 shadow-md">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🌾</span>
            <h3 className="text-lg font-bold text-gray-800">Rice</h3>
          </div>
          <span className="text-green-600 font-bold">↑ +₹50</span>
        </div>
        <p className="text-2xl font-bold text-gray-800">₹2,150 <span className="text-sm text-gray-600">per quintal</span></p>
        <p className="text-sm text-gray-600 mt-1">Today's rate</p>
      </div>

      <div className="bg-white rounded-lg p-6 shadow-md">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🌾</span>
            <h3 className="text-lg font-bold text-gray-800">Wheat</h3>
          </div>
          <span className="text-red-600 font-bold">↓ -₹25</span>
        </div>
        <p className="text-2xl font-bold text-gray-800">₹2,050 <span className="text-sm text-gray-600">per quintal</span></p>
        <p className="text-sm text-gray-600 mt-1">Today's rate</p>
      </div>

      <div className="bg-white rounded-lg p-6 shadow-md">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🌸</span>
            <h3 className="text-lg font-bold text-gray-800">Cotton</h3>
          </div>
          <span className="text-green-600 font-bold">↑ +₹100</span>
        </div>
        <p className="text-2xl font-bold text-gray-800">₹6,200 <span className="text-sm text-gray-600">per quintal</span></p>
        <p className="text-sm text-gray-600 mt-1">Today's rate</p>
      </div>
    </div>

    {/* Market Advisory */}
    <div className="bg-blue-50 rounded-lg p-6">
      <div className="flex items-center space-x-2 mb-3">
        <DollarSign className="w-6 h-6 text-blue-600" />
        <h3 className="text-lg font-bold text-blue-800">Market Advisory</h3>
      </div>
      <p className="text-blue-700">Rice prices are rising due to good demand. Consider selling stored rice. Cotton prices are also favorable for sales.</p>
    </div>
  </div>
);

const AnalyticsPage = () => (
  <div className="space-y-6">
    <div className="flex items-center space-x-2 mb-6">
      <BarChart3 className="w-8 h-8 text-purple-500" />
      <h2 className="text-2xl font-bold text-gray-800">Analytics</h2>
    </div>

    {/* Key Metrics */}
    <div className="grid grid-cols-2 gap-4">
      <div className="bg-white rounded-lg p-4 shadow-md text-center">
        <div className="text-3xl font-bold text-blue-600 mb-2">245mm</div>
        <div className="text-gray-600">Total Rainfall</div>
        <div className="text-sm text-gray-500">This Month</div>
      </div>
      <div className="bg-white rounded-lg p-4 shadow-md text-center">
        <div className="text-3xl font-bold text-green-600 mb-2">85%</div>
        <div className="text-gray-600">Crop Health</div>
        <div className="text-sm text-gray-500">Overall Score</div>
      </div>
      <div className="bg-white rounded-lg p-4 shadow-md text-center">
        <div className="text-3xl font-bold text-orange-600 mb-2">12</div>
        <div className="text-gray-600">Pest Alerts</div>
        <div className="text-sm text-gray-500">This Week</div>
      </div>
      <div className="bg-white rounded-lg p-4 shadow-md text-center">
        <div className="text-3xl font-bold text-purple-600 mb-2">₹15,400</div>
        <div className="text-gray-600">Avg. Price</div>
        <div className="text-sm text-gray-500">Per Quintal</div>
      </div>
    </div>

    {/* Risk Assessment */}
    <div className="bg-white rounded-lg p-6 shadow-md">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Risk Assessment</h3>
      <div className="space-y-4">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-700">Weather Risk</span>
            <span className="text-red-600 font-semibold">High</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div className="bg-red-500 h-3 rounded-full" style={{width: '75%'}}></div>
          </div>
        </div>
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-700">Pest Risk</span>
            <span className="text-yellow-600 font-semibold">Medium</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div className="bg-yellow-500 h-3 rounded-full" style={{width: '50%'}}></div>
          </div>
        </div>
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-700">Market Risk</span>
            <span className="text-green-600 font-semibold">Low</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div className="bg-green-500 h-3 rounded-full" style={{width: '25%'}}></div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const FarmManagementPage = () => {
  const [farmLocations, setFarmLocations] = useState<FarmLocation[]>(mockFarmLocations);
  const [selectedLocation, setSelectedLocation] = useState<string>(mockFarmLocations[0]?.id || '');
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddLocation = (locationData: {
    name: string;
    village: string;
    state: string;
    coordinates?: { lat: number; lng: number };
  }) => {
    const newLocation: FarmLocation = {
      id: Date.now().toString(),
      ...locationData,
      weatherSummary: {
        temp: 28,
        condition: 'sunny',
        humidity: 60
      }
    };
    setFarmLocations([...farmLocations, newLocation]);
    setSelectedLocation(newLocation.id);
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <MapPin className="w-8 h-8 text-green-500" />
          <h2 className="text-2xl font-bold text-gray-800">Farm Locations</h2>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
        >
          <Plus className="w-5 h-5" />
          <span>Add Farm</span>
        </button>
      </div>

      {showAddForm && (
        <AddFarmLocation
          onAddLocation={handleAddLocation}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      <div className="space-y-4">
        {farmLocations.map(location => (
          <FarmLocationCard
            key={location.id}
            location={location}
            onSelect={(loc) => setSelectedLocation(loc.id)}
            isSelected={selectedLocation === location.id}
          />
        ))}
      </div>

      {farmLocations.length === 0 && (
        <div className="text-center py-12">
          <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No Farm Locations</h3>
          <p className="text-gray-500 mb-4">Add your first farm location to get started</p>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600"
          >
            Add Your First Farm
          </button>
        </div>
      )}
    </div>
  );
};

const CropSelectionPage = () => {
  const [crops, setCrops] = useState<CropType[]>(availableCrops);
  const selectedCrops = crops.filter(crop => crop.selected);

  const handleToggleCrop = (cropId: string) => {
    setCrops(crops.map(crop => 
      crop.id === cropId ? { ...crop, selected: !crop.selected } : crop
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <Wheat className="w-8 h-8 text-green-500" />
        <h2 className="text-2xl font-bold text-gray-800">Choose Your Crops</h2>
      </div>

      <div className="bg-blue-50 rounded-lg p-4">
        <p className="text-blue-800 font-medium">
          Select the crops you grow to get personalized advice and alerts
        </p>
      </div>

      <CropSelectionGrid crops={crops} onToggleCrop={handleToggleCrop} />

      {selectedCrops.length > 0 && (
        <div className="bg-green-50 rounded-lg p-6">
          <h3 className="text-lg font-bold text-green-800 mb-4">
            Selected Crops ({selectedCrops.length})
          </h3>
          <div className="space-y-3">
            {selectedCrops.map(crop => (
              <div key={crop.id} className="flex items-center justify-between p-3 bg-white rounded-lg">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{crop.icon}</span>
                  <div>
                    <p className="font-semibold text-gray-800">{crop.name}</p>
                    <p className="text-sm text-green-600">
                      Best planting: {crop.plantingMonths.slice(0, 2).join(' - ')}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const PersonalizationPage = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettingsType>({
    push: true,
    sms: false,
    voice: false,
    schedule: '06:00'
  });
  const [language, setLanguage] = useState('English');
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <Settings className="w-8 h-8 text-blue-500" />
        <h2 className="text-2xl font-bold text-gray-800">Personalization</h2>
      </div>

      <LanguageSelector
        languages={supportedLanguages}
        selectedLanguage={selectedLanguage}
        onLanguageChange={setSelectedLanguage}
      />

      <NotificationSettings
        settings={notificationSettings}
        onSettingsChange={setNotificationSettings}
      />

      <div className="bg-green-50 rounded-lg p-6">
        <h3 className="text-lg font-bold text-green-800 mb-2">Offline Mode Ready</h3>
        <p className="text-green-700">
          Your settings are saved locally. SMS and voice alerts will work even without internet connection.
        </p>
      </div>
      
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <Settings className="w-8 h-8 text-gray-500" />
        <h2 className="text-2xl font-bold text-gray-800">Settings</h2>
      </div>

      {/* Language Selection */}
      <div className="bg-white rounded-lg p-6 shadow-md">
        <div className="flex items-center space-x-2 mb-4">
          <Languages className="w-6 h-6 text-blue-500" />
          <h3 className="text-lg font-bold text-gray-800">Language</h3>
        </div>
        <select 
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg text-lg"
        >
          <option value="English">English</option>
          <option value="Hindi">हिंदी</option>
          <option value="Punjabi">ਪੰਜਾਬੀ</option>
          <option value="Telugu">తెలుగు</option>
          <option value="Tamil">தமிழ்</option>
          <option value="Bengali">বাংলা</option>
        </select>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-lg p-6 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Bell className="w-6 h-6 text-yellow-500" />
            <h3 className="text-lg font-bold text-gray-800">Notifications</h3>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-gray-700">Weather Alerts</span>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-700">Crop Reminders</span>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-700">Market Updates</span>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-700">SMS Notifications</span>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Location */}
      <div className="bg-white rounded-lg p-6 shadow-md">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Location</h3>
        <input 
          type="text" 
          placeholder="Enter your village/town"
          className="w-full p-3 border border-gray-300 rounded-lg text-lg"
          defaultValue="Ekirin-adde, Kogi state"
        />
      </div>

      {/* Offline Mode */}
      <div className="bg-green-50 rounded-lg p-6">
        <h3 className="text-lg font-bold text-green-800 mb-2">Offline Mode</h3>
        <p className="text-green-700">App will work offline with cached weather data and advisories. SMS updates available for critical alerts.</p>
      </div>
    </div>
  
    </div>
  );
};



function App() {
  const [activeTab, setActiveTab] = useState('home');

  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'farms', label: 'Farms', icon: MapPin },
    { id: 'crops', label: 'Crops', icon: Wheat },
    { id: 'advisory', label: 'Advisory', icon: Wheat },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'market', label: 'Market', icon: TrendingUp },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'personalize', label: 'Settings', icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage />;
      case 'farms':
        return <FarmManagementPage />;
      case 'crops':
        return <CropSelectionPage />;
      case 'advisory':
        return <AdvisoryPage />;
      case 'calendar':
        return <CalendarPage />;
      case 'market':
        return <MarketPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'personalize':
        return <PersonalizationPage />;
      
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 shadow-lg">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">🌾 AgriWeather Naija</h1>
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🇳🇬</span>
            <span className="text-sm font-medium">Nigeria</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 pb-24 overflow-y-auto">
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-2">
        <div className="flex justify-around overflow-x-auto">
          {tabs.map(tab => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center py-2 px-2 rounded-lg transition-colors min-w-0 flex-shrink-0 ${
                  activeTab === tab.id 
                    ? 'text-green-600 bg-green-50' 
                    : 'text-gray-600 hover:text-green-600'
                }`}
              >
                <IconComponent className="w-6 h-6 mb-1" />
                <span className="text-xs font-medium truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default App;