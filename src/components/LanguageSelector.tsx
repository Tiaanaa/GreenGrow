import React from 'react';
import { Languages } from 'lucide-react';
import { Language } from '../types';

interface LanguageSelectorProps {
  languages: Language[];
  selectedLanguage: string;
  onLanguageChange: (languageCode: string) => void;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  languages,
  selectedLanguage,
  onLanguageChange
}) => {
  return (
    <div className="bg-white rounded-lg p-6 shadow-md">
      <div className="flex items-center space-x-2 mb-4">
        <Languages className="w-6 h-6 text-blue-500" />
        <h3 className="text-lg font-bold text-gray-800">Choose Language</h3>
      </div>
      
      <div className="space-y-3">
        {languages.map(language => (
          <div
            key={language.code}
            onClick={() => onLanguageChange(language.code)}
            className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer transition-all ${
              selectedLanguage === language.code
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-blue-300'
            }`}
          >
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{language.flag}</span>
              <div>
                <p className="font-semibold text-gray-800">{language.name}</p>
                <p className="text-sm text-gray-600">{language.nativeName}</p>
              </div>
            </div>
            {selectedLanguage === language.code && (
              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};