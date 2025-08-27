import React from 'react';
import { Bell, MessageSquare, Volume2, Clock } from 'lucide-react';
import { NotificationSettings as NotificationSettingsType } from '../types';

interface NotificationSettingsProps {
  settings: NotificationSettingsType;
  onSettingsChange: (settings: NotificationSettingsType) => void;
}

export const NotificationSettings: React.FC<NotificationSettingsProps> = ({
  settings,
  onSettingsChange
}) => {
  const updateSetting = (key: keyof NotificationSettingsType, value: any) => {
    onSettingsChange({
      ...settings,
      [key]: value
    });
  };

  const notificationTypes = [
    {
      key: 'push' as const,
      label: 'Push Notifications',
      description: 'For smartphones with internet',
      icon: <Bell className="w-6 h-6 text-blue-500" />
    },
    {
      key: 'sms' as const,
      label: 'SMS Alerts',
      description: 'For basic phones, works offline',
      icon: <MessageSquare className="w-6 h-6 text-green-500" />
    },
    {
      key: 'voice' as const,
      label: 'Voice Calls',
      description: 'Spoken alerts in local language',
      icon: <Volume2 className="w-6 h-6 text-orange-500" />
    }
  ];

  const scheduleOptions = [
    { value: '06:00', label: '6:00 AM - Early Morning' },
    { value: '08:00', label: '8:00 AM - Morning' },
    { value: '18:00', label: '6:00 PM - Evening' },
    { value: '20:00', label: '8:00 PM - Night' }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg p-6 shadow-md">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Notification Types</h3>
        
        <div className="space-y-4">
          {notificationTypes.map(type => (
            <div key={type.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                {type.icon}
                <div>
                  <p className="font-semibold text-gray-800">{type.label}</p>
                  <p className="text-sm text-gray-600">{type.description}</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings[type.key]}
                  onChange={(e) => updateSetting(type.key, e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          ))}
        </div>
      </div>

      {(settings.sms || settings.voice) && (
        <div className="bg-white rounded-lg p-6 shadow-md">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Phone Number</h3>
          <input
            type="tel"
            placeholder="Enter your phone number"
            value={settings.phoneNumber || ''}
            onChange={(e) => updateSetting('phoneNumber', e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg text-lg"
          />
          <p className="text-sm text-gray-600 mt-2">Required for SMS and voice alerts</p>
        </div>
      )}

      <div className="bg-white rounded-lg p-6 shadow-md">
        <div className="flex items-center space-x-2 mb-4">
          <Clock className="w-6 h-6 text-purple-500" />
          <h3 className="text-lg font-bold text-gray-800">Alert Schedule</h3>
        </div>
        
        <select
          value={settings.schedule}
          onChange={(e) => updateSetting('schedule', e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg text-lg"
        >
          {scheduleOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};