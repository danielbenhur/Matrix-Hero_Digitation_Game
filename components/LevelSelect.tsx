
import React from 'react';
import { Level } from '../types';

interface LevelSelectProps {
  levels: Level[];
  onSelect: (level: Level) => void;
  onBack: () => void;
}

const LevelSelect: React.FC<LevelSelectProps> = ({ levels, onSelect, onBack }) => {
  return (
    <div className="flex flex-col items-center text-green-400 max-h-screen">
      <h1 className="text-6xl text-glow mb-8">Select Transmission</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto p-4 max-h-[70vh]">
        {levels.map(level => {
          const isTutorial = level.isTutorial;
          const buttonClass = `w-80 text-left bg-green-900 bg-opacity-50 border-2 p-6 rounded-lg hover:text-black transition-all duration-300 text-glow hover:shadow-lg ${
            isTutorial
              ? 'border-cyan-400 hover:bg-cyan-400 hover:shadow-cyan-400/50'
              : 'border-green-400 hover:bg-green-400 hover:shadow-green-400/50'
          }`;

          return (
            <div key={level.id}>
              {isTutorial && (
                 <p className="text-center text-cyan-300 text-glow mb-2">First time? Start here.</p>
              )}
              <button
                onClick={() => onSelect(level)}
                className={buttonClass}
              >
                <h2 className="text-2xl font-bold mb-2">{level.name}</h2>
                <p className="text-lg">{level.description}</p>
              </button>
            </div>
          );
        })}
      </div>
       <button
          onClick={onBack}
          className="mt-8 text-xl bg-gray-900 bg-opacity-50 border-2 border-green-400 px-8 py-2 rounded-lg hover:bg-green-400 hover:text-black transition-all duration-300 text-glow"
        >
          &lt;-- Back to Mainframe
        </button>
    </div>
  );
};

export default LevelSelect;