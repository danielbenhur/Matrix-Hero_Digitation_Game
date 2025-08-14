import React, { useState, useEffect, useCallback } from 'react';

interface KeyboardDisplayProps {
  targetKey: string | null;
  errorKey: string | null;
}

const QWERTY_LAYOUT = [
  ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='],
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'"],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/'],
  [' '],
];

const QWERTY_SHIFT_LAYOUT: { [key: string]: string } = {
  '`': '~', '1': '!', '2': '@', '3': '#', '4': '$', '5': '%', '6': '^', '7': '&', '8': '*', '9': '(', '0': ')', '-': '_', '=': '+',
  '[': '{', ']': '}', '\\': '|', ';': ':', "'": '"', ',': '<', '.': '>', '/': '?',
};

const Key: React.FC<{
  char: string;
  isTarget: boolean;
  isError: boolean;
  widthClass?: string;
}> = ({ char, isTarget, isError, widthClass = 'w-12' }) => {
  const highlightClass = isTarget ? 'key-glow bg-green-600' : isError ? 'key-error-glow bg-red-600' : '';
  const displayChar = char === ' ' ? 'Space' : char.toUpperCase();
  return (
    <div className={`h-12 ${widthClass} flex items-center justify-center m-1 rounded-md bg-gray-800 border border-green-700 transition-all duration-100 ${highlightClass}`}>
      {displayChar}
    </div>
  );
};

const KeyboardDisplay: React.FC<KeyboardDisplayProps> = ({ targetKey, errorKey }) => {
  const [layout, setLayout] = useState<string[][]>(QWERTY_LAYOUT);
  const [shiftMap, setShiftMap] = useState<{[key:string]: string}>(QWERTY_SHIFT_LAYOUT);
  const [isShifted, setIsShifted] = useState(false);
  const [errorChar, setErrorChar] = useState<string | null>(null);

  useEffect(() => {
    async function getLayout() {
      // FIX: Check if navigator.keyboard exists and has the getLayoutMap method before trying to access its properties.
      if ((navigator as any).keyboard && typeof (navigator as any).keyboard.getLayoutMap === 'function') {
        try {
          const keyboardLayoutMap = await (navigator as any).keyboard.getLayoutMap();
          const newLayout: string[][] = [ [], [], [], [], [' '] ];
          const newShiftMap: {[key: string]: string} = {};
          
          const keyMappings: {[key: string]: number[]} = {
            Backquote: [0,0], Digit1:[0,1], Digit2:[0,2], Digit3:[0,3], Digit4:[0,4], Digit5:[0,5], Digit6:[0,6], Digit7:[0,7], Digit8:[0,8], Digit9:[0,9], Digit0:[0,10], Minus:[0,11], Equal:[0,12],
            KeyQ:[1,0], KeyW:[1,1], KeyE:[1,2], KeyR:[1,3], KeyT:[1,4], KeyY:[1,5], KeyU:[1,6], KeyI:[1,7], KeyO:[1,8], KeyP:[1,9], BracketLeft:[1,10], BracketRight:[1,11], Backslash:[1,12],
            KeyA:[2,0], KeyS:[2,1], KeyD:[2,2], KeyF:[2,3], KeyG:[2,4], KeyH:[2,5], KeyJ:[2,6], KeyK:[2,7], KeyL:[2,8], Semicolon:[2,9], Quote:[2,10],
            KeyZ:[3,0], KeyX:[3,1], KeyC:[3,2], KeyV:[3,3], KeyB:[3,4], KeyN:[3,5], KeyM:[3,6], Comma:[3,7], Period:[3,8], Slash:[3,9],
          };

          for(const [code, pos] of Object.entries(keyMappings)) {
              if (keyboardLayoutMap.has(code)) {
                newLayout[pos[0]][pos[1]] = keyboardLayoutMap.get(code);
                newShiftMap[keyboardLayoutMap.get(code)] = keyboardLayoutMap.get(code.replace('Key', '').replace('Digit', '')); // Approximation
              }
          }
           setLayout(newLayout.map(row => row.filter(Boolean)));
           setShiftMap(newShiftMap);
        } catch (e) {
          console.warn("Could not detect keyboard layout, falling back to QWERTY.", e);
        }
      }
    }
    getLayout();
  }, []);

  useEffect(() => {
    setIsShifted(targetKey !== null && targetKey.toLowerCase() !== targetKey && targetKey.toUpperCase() === targetKey && !/\d/.test(targetKey));
    if (errorKey) {
        setErrorChar(errorKey.toLowerCase());
    } else {
        setErrorChar(null);
    }
  }, [targetKey, errorKey]);
  
  const getCharFromKey = useCallback((key: string): string => {
      if (!isShifted) return key;
      return shiftMap[key] || key.toUpperCase();
  }, [isShifted, shiftMap]);

  return (
    <div className="p-2 bg-black bg-opacity-50 rounded-lg">
      {layout.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center">
          {row.map((key) => {
            const displayChar = getCharFromKey(key);
            const isTarget = targetKey !== null && (displayChar === targetKey || key === targetKey.toLowerCase());
            const isError = errorChar !== null && (key === errorChar);
            return (
              <Key
                key={key}
                char={displayChar}
                isTarget={isTarget}
                isError={isError}
                widthClass={key === ' ' ? 'w-96' : 'w-12'}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default KeyboardDisplay;