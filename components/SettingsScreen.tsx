import React from 'react';
import { Lang } from '../types';
import { getTranslation } from '../lib/i18n';

interface SettingsScreenProps {
  currentLang: Lang;
  onToggleLang: (lang: Lang) => void;
  onBack: () => void;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({ currentLang, onToggleLang, onBack }) => {
  const t = (key: Parameters<typeof getTranslation>[0]) => getTranslation(key, currentLang);
  
  const langButtonClass = (lang: Lang) => 
    `text-2xl border-2 px-8 py-3 rounded-lg transition-all duration-300 w-48 text-glow ${
      currentLang === lang
        ? 'bg-cyan-500 border-cyan-300 cursor-default'
        : 'bg-green-900 bg-opacity-50 border-green-400 hover:bg-green-400 hover:text-black'
    }`;

  return (
    <div className="flex flex-col items-center text-green-400 max-w-2xl text-center">
      <div className="bg-green-900 bg-opacity-70 border-2 border-green-500 p-8 rounded-xl shadow-lg shadow-green-500/20 w-[500px]">
        <h1 className="text-5xl text-glow mb-8">{t('settings_title')}</h1>

        <div className="mb-8">
            <h2 className="text-3xl text-glow mb-4">{t('settings_language')}</h2>
            <div className="flex justify-center space-x-4">
                <button onClick={() => onToggleLang('en')} className={langButtonClass('en')}>
                    English
                </button>
                <button onClick={() => onToggleLang('pt')} className={langButtonClass('pt')}>
                    Português
                </button>
            </div>
        </div>
        
        <button
          onClick={onBack}
          className="text-2xl bg-gray-800 bg-opacity-50 border-2 border-green-400 px-8 py-3 rounded-lg hover:bg-green-400 hover:text-black transition-all duration-300 text-glow"
        >
          {t('settings_back')}
        </button>
      </div>
    </div>
  );
};

export default SettingsScreen;
