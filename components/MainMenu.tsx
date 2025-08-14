
import React from 'react';

interface MainMenuProps {
  onStart: () => void;
}

const MainMenu: React.FC<MainMenuProps> = ({ onStart }) => {
  return (
    <div className="text-center text-green-400 animate-pulse-slow">
      <h1 className="text-8xl md:text-9xl text-glow mb-4">Matrix Type Hero</h1>
      <p className="text-2xl md:text-3xl mb-12">Connect to the Source...</p>
      <button
        onClick={onStart}
        className="text-3xl bg-green-900 bg-opacity-50 border-2 border-green-400 px-12 py-4 rounded-lg hover:bg-green-400 hover:text-black transition-all duration-300 text-glow hover:shadow-lg hover:shadow-green-400/50"
      >
        J A C K _ I N
      </button>
    </div>
  );
};

export default MainMenu;
