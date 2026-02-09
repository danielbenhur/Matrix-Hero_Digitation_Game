import React, { useState, useEffect } from 'react';

interface KeyboardDisplayProps {
  targetKey: string | null;
  errorKey: string | null;
}

const QWERTY_LAYOUT = [
  ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='],
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'"],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/'],
  [' ']
];

const Key: React.FC<{
  char: string;
  isTarget: boolean;
  isError: boolean;
  widthClass?: string;
}> = ({ char, isTarget, isError, widthClass = 'w-12' }) => {
  let highlightClass = 'bg-gray-950 border-green-900 text-green-900';
  
  if (isTarget) {
      highlightClass = 'key-glow bg-cyan-900 border-cyan-400 text-white z-10';
  } else if (isError) {
      highlightClass = 'key-error-glow bg-red-900 border-red-500 text-white z-10';
  }

  const displayChar = char === ' ' ? 'SPACE' : char.toUpperCase();
  
  return (
    <div className={`h-11 ${widthClass} flex items-center justify-center m-0.5 rounded border-2 font-black text-sm transition-all duration-75 ${highlightClass}`}>
      {displayChar}
    </div>
  );
};

const KeyboardDisplay: React.FC<KeyboardDisplayProps> = ({ targetKey, errorKey }) => {
  const [isShifted, setIsShifted] = useState(false);

  useEffect(() => {
    if (targetKey) {
        const shifted = targetKey !== targetKey.toLowerCase();
        setIsShifted(shifted);
    }
  }, [targetKey]);

  return (
    <div className="p-3 bg-black/80 rounded-xl border border-green-900 shadow-2xl">
      {QWERTY_LAYOUT.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center">
          {row.map((key) => {
            const isTarget = targetKey !== null && (
                (key === ' ' && targetKey === ' ') || 
                (key.toLowerCase() === targetKey.toLowerCase())
            );
            const isError = errorKey !== null && (
                (key === ' ' && errorKey === ' ') ||
                (key.toLowerCase() === errorKey.toLowerCase())
            );
            
            return (
              <Key
                key={key + rowIndex}
                char={key}
                isTarget={isTarget}
                isError={isError}
                widthClass={key === ' ' ? 'w-80' : 'w-12'}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default KeyboardDisplay;