
import React from 'react';
import { GameStats } from '../types';

interface GameOverProps {
  stats: GameStats;
  onRestart: () => void;
  onMainMenu: () => void;
}

const GameOver: React.FC<GameOverProps> = ({ stats, onRestart, onMainMenu }) => {
  return (
    <div className="text-center text-green-400 flex flex-col items-center">
      <h1 className="text-7xl text-glow mb-4">Transmission Over</h1>
      <p className="text-3xl mb-8">Level Complete: {stats.levelName}</p>

      <div className="bg-green-900 bg-opacity-50 border-2 border-green-400 p-8 rounded-lg text-2xl w-96 grid grid-cols-2 gap-x-8 gap-y-4 text-left mb-8">
        <span className="font-bold">Score:</span> <span>{stats.score}</span>
        <span className="font-bold">WPM:</span> <span>{stats.wpm}</span>
        <span className="font-bold">Accuracy:</span> <span>{stats.accuracy}%</span>
        <span className="font-bold">Hits:</span> <span>{stats.hits}</span>
        <span className="font-bold">Misses:</span> <span>{stats.misses}</span>
      </div>

      <div className="flex space-x-6">
        <button
          onClick={onRestart}
          className="text-2xl bg-green-900 bg-opacity-50 border-2 border-green-400 px-8 py-3 rounded-lg hover:bg-green-400 hover:text-black transition-all duration-300 text-glow"
        >
          Retry Transmission
        </button>
        <button
          onClick={onMainMenu}
          className="text-2xl bg-gray-800 bg-opacity-50 border-2 border-green-400 px-8 py-3 rounded-lg hover:bg-green-400 hover:text-black transition-all duration-300 text-glow"
        >
          Exit Matrix
        </button>
      </div>
    </div>
  );
};

export default GameOver;
