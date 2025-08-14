
import React from 'react';
import { Lang } from '../types';
import { getTranslation } from '../lib/i18n';

interface MainMenuProps {
  onStart: () => void;
  onOpenSettings: () => void;
  lang: Lang;
}

const MainMenu: React.FC<MainMenuProps> = ({ onStart, onOpenSettings, lang }) => {
  const t = (key: Parameters<typeof getTranslation>[0]) => getTranslation(key, lang);

  return (
    <div className="text-center text-green-400 animate-pulse-slow">
      <h1 className="text-8xl md:text-9xl text-glow mb-4">{t('mainMenu_title')}</h1>
      <p className="text-2xl md:text-3xl mb-12">{t('mainMenu_subtitle')}</p>
      <div className="flex flex-col items-center space-y-6">
        <button
          onClick={onStart}
          className="text-3xl bg-green-900 bg-opacity-50 border-2 border-green-400 px-12 py-4 rounded-lg hover:bg-green-400 hover:text-black transition-all duration-300 text-glow hover:shadow-lg hover:shadow-green-400/50 w-80"
        >
          {t('mainMenu_jackIn')}
        </button>
        <button
          onClick={onOpenSettings}
          className="text-2xl bg-gray-800 bg-opacity-50 border-2 border-green-400 px-10 py-3 rounded-lg hover:bg-green-400 hover:text-black transition-all duration-300 text-glow w-80"
        >
          {t('mainMenu_settings')}
        </button>
      </div>
    </div>
  );
};

export default MainMenu;
