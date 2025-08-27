import React, { useState } from 'react';
import { MapPin, Plus, Save } from 'lucide-react';
import { nigerianStates } from '../data/mockData';

interface AddFarmLocationProps {
  onAddLocation: (location: {
    name: string;
    village: string;
    state: string;
    coordinates?: { lat: number; lng: number };
  }) => void;
  onCancel: () => void;
}

export const AddFarmLocation: React.FC<AddFarmLocationProps> = ({
  onAddLocation,
  onCancel
}) => {
  const [formData, setFormData] = useState({
    name: '',
    village: '',
    state: '',
    useGPS: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.village && formData.state) {
      onAddLocation({
        name: formData.name,
        village: formData.village,
        state: formData.state,
        // Mock GPS coordinates for demo
        coordinates: formData.useGPS ? { lat: 9.0579, lng: 7.4951 } : undefined
      });
    }
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-md">
      <div className="flex items-center space-x-2 mb-6">
        <Plus className="w-6 h-6 text-green-500" />
        <h3 className="text-lg font-bold text-gray-800">Add Farm Location</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Farm Name
          </label>
          <input
            type="text"
            placeholder="e.g., Main Farm, Rice Field"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded-lg text-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Village/Town
          </label>
          <input
            type="text"
            placeholder="Enter village or town name"
            value={formData.village}
            onChange={(e) => setFormData({ ...formData, village: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded-lg text-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            State
          </label>
          <select
            value={formData.state}
            onChange={(e) => setFormData({ ...formData, state: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded-lg text-lg"
            required
          >
            <option value="">Select State</option>
            {nigerianStates.map(state => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center space-x-2 p-4 bg-blue-50 rounded-lg">
          <input
            type="checkbox"
            id="useGPS"
            checked={formData.useGPS}
            onChange={(e) => setFormData({ ...formData, useGPS: e.target.checked })}
            className="w-5 h-5"
          />
          <label htmlFor="useGPS" className="flex items-center space-x-2 text-blue-800">
            <MapPin className="w-5 h-5" />
            <span>Use GPS location (if available)</span>
          </label>
        </div>

        <div className="flex space-x-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-3 px-4 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 py-3 px-4 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 flex items-center justify-center space-x-2"
          >
            <Save className="w-5 h-5" />
            <span>Save Farm</span>
          </button>
        </div>
      </form>
    </div>
  );
};