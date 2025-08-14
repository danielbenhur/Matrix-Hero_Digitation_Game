
import React from 'react';
import { GameStats, Lang } from '../types';
import { getTranslation } from '../lib/i18n';

interface GameOverProps {
  stats: GameStats;
  onRestart: () => void;
  onMainMenu: () => void;
  lang: Lang;
}

const GameOver: React.FC<GameOverProps> = ({ stats, onRestart, onMainMenu, lang }) => {
  const t = (key: Parameters<typeof getTranslation>[0]) => getTranslation(key, lang);
  
  return (
    <div className="text-center text-green-400 flex flex-col items-center">
      <h1 className="text-7xl text-glow mb-4">{t('gameOver_title')}</h1>
      <p className="text-3xl mb-8">{t('gameOver_levelComplete')}: {stats.levelName}</p>

      <div className="bg-green-900 bg-opacity-50 border-2 border-green-400 p-8 rounded-lg text-2xl w-96 grid grid-cols-2 gap-x-8 gap-y-4 text-left mb-8">
        <span className="font-bold">{t('game_score')}:</span> <span>{stats.score}</span>
        <span className="font-bold">{t('gameOver_wpm')}:</span> <span>{stats.wpm}</span>
        <span className="font-bold">{t('gameOver_accuracy')}:</span> <span>{stats.accuracy}%</span>
        <span className="font-bold">{t('gameOver_hits')}:</span> <span>{stats.hits}</span>
        <span className="font-bold">{t('gameOver_misses')}:</span> <span>{stats.misses}</span>
      </div>

      <div className="flex space-x-6">
        <button
          onClick={onRestart}
          className="text-2xl bg-green-900 bg-opacity-50 border-2 border-green-400 px-8 py-3 rounded-lg hover:bg-green-400 hover:text-black transition-all duration-300 text-glow"
        >
          {t('gameOver_retry')}
        </button>
        <button
          onClick={onMainMenu}
          className="text-2xl bg-gray-800 bg-opacity-50 border-2 border-green-400 px-8 py-3 rounded-lg hover:bg-green-400 hover:text-black transition-all duration-300 text-glow"
        >
          {t('gameOver_exit')}
        </button>
      </div>
    </div>
  );
};

export default GameOver;
