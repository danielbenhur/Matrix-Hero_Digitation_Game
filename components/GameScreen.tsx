import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Level, FallingChar, GameStats } from '../types';
import KeyboardDisplay from './KeyboardDisplay';

interface GameScreenProps {
  level: Level;
  onGameOver: (stats: GameStats) => void;
  isAudioEnabled: boolean;
  onToggleAudio: () => void;
  onRestart: () => void;
  onMainMenu: () => void;
}

const GAME_WIDTH = 1024;
const GAME_HEIGHT = 768;
const CHAR_SPEED = 1.5;
const SPAWN_RATE = 1000;
const GAME_DURATION_S = 60;
const HIT_ZONE_Y_START = GAME_HEIGHT * 0.8;
const HIT_ZONE_HEIGHT = 50;
const HIT_ZONE_Y_END = HIT_ZONE_Y_START + HIT_ZONE_HEIGHT;

const symbolMap: { [key: string]: string } = {
    ';': 'semicolon', ':': 'colon', "'": 'apostrophe', '"': 'quote',
    '[': 'open bracket', ']': 'close bracket', '{': 'open curly brace', '}': 'close curly brace',
    '|': 'pipe', '`': 'backtick', '~': 'tilde', '!': 'exclamation mark', '@': 'at sign',
    '#': 'hash', '$': 'dollar sign', '%': 'percent', '^': 'caret', '&': 'ampersand',
    '*': 'asterisk', '(': 'open parenthesis', ')': 'close parenthesis', '-': 'minus',
    '_': 'underscore', '=': 'equals', '+': 'plus', ',': 'comma', '<': 'less than',
    '.': 'period', '>': 'greater than', '/': 'slash', '?': 'question mark', '\\': 'backslash'
};

const GameScreen: React.FC<GameScreenProps> = ({
  level,
  onGameOver,
  isAudioEnabled,
  onToggleAudio,
  onRestart,
  onMainMenu
}) => {
  const [chars, setChars] = useState<FallingChar[]>([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION_S);
  const [typedString, setTypedString] = useState('');
  const [errorKey, setErrorKey] = useState<string | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  
  const gameLoopRef = useRef<number | null>(null);
  const spawnTimerRef = useRef<NodeJS.Timeout | null>(null);
  const gameTimerRef = useRef<NodeJS.Timeout | null>(null);
  const roboticVoice = useRef<SpeechSynthesisVoice | null>(null);

  useEffect(() => {
    const loadVoices = () => {
        const availableVoices = window.speechSynthesis.getVoices();
        if (availableVoices.length > 0) {
            setVoices(availableVoices);
            roboticVoice.current = availableVoices.find(v => v.name.includes('Zarvox') || v.name.includes('Robot')) || availableVoices.find(v => v.lang === 'en-US') || null;
        }
    };
    window.speechSynthesis.onvoiceschanged = loadVoices;
    loadVoices();
    return () => { window.speechSynthesis.onvoiceschanged = null; };
  }, []);

  const speak = useCallback((char: string) => {
    if (!isAudioEnabled || !window.speechSynthesis) return;

    const textToSpeak = symbolMap[char] || char;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    
    if (roboticVoice.current) {
        utterance.voice = roboticVoice.current;
    }
    utterance.pitch = 0.5;
    utterance.rate = 1.2;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }, [isAudioEnabled]);

  const handleAudioToggle = () => {
      if (!isAudioEnabled && voices.length === 0) {
          window.speechSynthesis.speak(new SpeechSynthesisUtterance(''));
      }
      onToggleAudio();
  };
  
  const getTargetInHitZone = useCallback(() => {
    const targetsInZone = chars
        .filter(c => c.y + 24 >= HIT_ZONE_Y_START && c.y <= HIT_ZONE_Y_END) // 24 is approx font height
        .sort((a, b) => b.y - a.y);
    return targetsInZone.length > 0 ? targetsInZone[0] : null;
  }, [chars]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    e.preventDefault();
    const target = getTargetInHitZone();

    if (!target) return;

    if (e.key === target.char[typedString.length]) {
      const newTypedString = typedString + e.key;
      setTypedString(newTypedString);
      setErrorKey(null);
      
      if (target.char.length === 1) speak(e.key);

      if (newTypedString === target.char) {
        setScore(prev => prev + 10 * (combo + 1));
        setCombo(prev => prev + 1);
        setHits(prev => prev + 1);
        setChars(prev => prev.filter(c => c.id !== target.id));
        setTypedString('');
        if(target.char.length > 1) speak(target.char);
      }
    } else {
      setCombo(0);
      setTypedString('');
      setErrorKey(e.key);
      setTimeout(() => setErrorKey(null), 200);
    }
  }, [getTargetInHitZone, typedString, combo, speak]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const gameLoop = useCallback(() => {
    setChars(prev => {
      const newChars: FallingChar[] = [];
      let missed = 0;
      for (const char of prev) {
        if (char.y > HIT_ZONE_Y_END) {
          missed++;
        } else {
          newChars.push({ ...char, y: char.y + CHAR_SPEED });
        }
      }
      if (missed > 0) {
        setMisses(m => m + missed);
        setCombo(0);
        setTypedString('');
      }
      return newChars;
    });
    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, []);

  const spawnChar = useCallback(() => {
    const charList = level.chars;
    const char = charList[Math.floor(Math.random() * charList.length)];
    const newChar: FallingChar = {
      id: Date.now() + Math.random(),
      char,
      x: Math.random() * (GAME_WIDTH - 100),
      y: 0,
    };
    setChars(prev => [...prev, newChar]);
  }, [level.chars]);
  
  useEffect(() => {
    gameLoopRef.current = requestAnimationFrame(gameLoop);
    spawnTimerRef.current = setInterval(spawnChar, SPAWN_RATE);
    gameTimerRef.current = setInterval(() => {
      setTimeLeft(t => t - 1);
    }, 1000);

    return () => {
      if(gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
      if(spawnTimerRef.current) clearInterval(spawnTimerRef.current);
      if(gameTimerRef.current) clearInterval(gameTimerRef.current);
    };
  }, [gameLoop, spawnChar]);
  
  useEffect(() => {
    if (timeLeft <= 0) {
      if(gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
      if(spawnTimerRef.current) clearInterval(spawnTimerRef.current);
      if(gameTimerRef.current) clearInterval(gameTimerRef.current);

      const totalChars = hits + misses;
      const accuracy = totalChars > 0 ? (hits / totalChars) * 100 : 0;
      const wpm = (hits / 5) / (GAME_DURATION_S / 60);
      
      onGameOver({
        levelName: level.name,
        score,
        hits,
        misses,
        accuracy: parseFloat(accuracy.toFixed(2)),
        wpm: parseFloat(wpm.toFixed(2)),
      });
    }
  }, [timeLeft, onGameOver, score, hits, misses, level.name]);
  
  const target = getTargetInHitZone();

  return (
    <div className="flex flex-col items-center justify-between h-full w-full">
       <div className="w-full grid grid-cols-3 items-center p-4 text-glow">
        {/* Left: Controls */}
        <div className="flex gap-4 justify-start">
          <button onClick={onRestart} className="text-xl bg-green-900 bg-opacity-50 border-2 border-green-400 px-4 py-1 rounded-lg hover:bg-green-400 hover:text-black transition-all duration-300">
            Restart
          </button>
          <button onClick={onMainMenu} className="text-xl bg-gray-800 bg-opacity-50 border-2 border-green-400 px-4 py-1 rounded-lg hover:bg-green-400 hover:text-black transition-all duration-300">
            Main Menu
          </button>
        </div>

        {/* Center: Level Name */}
        <div className="text-center text-3xl">Level: {level.name}</div>
        
        {/* Right: Stats & Audio */}
        <div className="flex items-center gap-6 justify-end text-2xl">
          <div>Score: {score}</div>
          <div>Combo: x{combo}</div>
          <div>Time: {timeLeft}s</div>
          <button onClick={handleAudioToggle} className="text-xl border-2 border-green-500/50 px-4 py-1 rounded-lg hover:bg-green-500 hover:text-black transition-all flex items-center gap-2">
            {isAudioEnabled ? 
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg> : 
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" /></svg>
            }
            AUDIO
          </button>
        </div>
      </div>
      
      <div className="relative border-2 border-green-500 bg-black bg-opacity-50" style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}>
        {chars.map(c => (
          <div key={c.id} className={`absolute text-2xl font-bold transition-colors duration-100 ${target?.id === c.id ? 'text-cyan-300 text-glow' : ''}`} style={{ left: c.x, top: c.y }}>
             {target?.id === c.id ? (
              <span>
                <span className="text-red-500" style={{textShadow: 'none'}}>{typedString}</span>
                <span>{c.char.substring(typedString.length)}</span>
              </span>
            ) : (
              c.char
            )}
          </div>
        ))}
         <div 
          className="absolute w-full z-10 pointer-events-none"
          style={{ top: HIT_ZONE_Y_START, height: HIT_ZONE_HEIGHT }}
        >
          <div className="w-full h-0.5 bg-green-400 key-glow"></div>
          <div className="w-full h-full bg-gradient-to-t from-green-500/20 to-transparent"></div>
          <div className="w-full h-0.5 bg-green-400 key-glow absolute bottom-0"></div>
        </div>
      </div>

      <div className="mt-4">
        <KeyboardDisplay targetKey={target?.char[typedString.length] || null} errorKey={errorKey} />
      </div>
    </div>
  );
};

export default GameScreen;