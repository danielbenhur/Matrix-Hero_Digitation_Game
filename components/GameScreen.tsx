import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Level, FallingChar, GameStats, Lang } from '../types';
import KeyboardDisplay from './KeyboardDisplay';
import { getTranslation } from '../lib/i18n';

interface GameScreenProps {
  level: Level;
  onGameOver: (stats: GameStats) => void;
  isAudioEnabled: boolean;
  onToggleAudio: () => void;
  onRestart: () => void;
  onMainMenu: () => void;
  lang: Lang;
}

const GAME_WIDTH = 1024;
const GAME_HEIGHT = 768;
const CHAR_SPEED = 1.2;
const GAME_DURATION_S = 60;
const HIT_ZONE_Y_START = GAME_HEIGHT * 0.75;
const HIT_ZONE_HEIGHT = 50;
const HIT_ZONE_Y_END = HIT_ZONE_Y_START + HIT_ZONE_HEIGHT;
const CHAR_VERTICAL_SPACING = 50;
const VIEW_AHEAD_COUNT = 20;

const KEY_LANE_MAP: { [key: string]: number } = {
  'q': 0, 'a': 0, 'z': 0, '1': 0, '`': 0,
  'w': 1, 's': 1, 'x': 1, '2': 1,
  'e': 2, 'd': 2, 'c': 2, '3': 2,
  'r': 3, 'f': 3, 'v': 3, '4': 3,
  't': 4, 'g': 4, 'b': 4, '5': 4,
  'y': 5, 'h': 5, 'n': 5, '6': 5,
  'u': 6, 'j': 6, 'm': 6, '7': 6,
  'i': 7, 'k': 7, ',': 7, '8': 7,
  'o': 8, 'l': 8, '.': 8, '9': 8,
  'p': 9, ';': 9, '/': 9, '0': 9,
  '[': 10, "'": 10, '-': 10,
  ']': 11, '\\': 11, '=': 11,
  ' ': 5.5
};
const LANE_WIDTH = GAME_WIDTH / 13;

const getLaneForChar = (char: string): number => {
    const lowerChar = char.toLowerCase();
    const laneIndex = KEY_LANE_MAP[lowerChar];
    if (laneIndex !== undefined) {
        return laneIndex * LANE_WIDTH + (LANE_WIDTH / 4);
    }
    // Fallback for unmapped characters (symbols, etc.)
    return (Object.keys(KEY_LANE_MAP).indexOf(lowerChar) % 12) * LANE_WIDTH;
};

const symbolMap: { [key: string]: string } = {
    ';': 'semicolon', ':': 'colon', "'": 'apostrophe', '"': 'quote',
    '[': 'open bracket', ']': 'close bracket', '{': 'open curly brace', '}': 'close curly brace',
    '|': 'pipe', '`': 'backtick', '~': 'tilde', '!': 'exclamation mark', '@': 'at sign',
    '#': 'hash', '$': 'dollar sign', '%': 'percent', '^': 'caret', '&': 'ampersand',
    '*': 'asterisk', '(': 'open parenthesis', ')': 'close parenthesis', '-': 'minus',
    '_': 'underscore', '=': 'equals', '+': 'plus', ',': 'comma', '<': 'less than',
    '.': 'period', '>': 'greater than', '/': 'slash', '?': 'question mark', '\\': 'backslash'
};

const symbolMap_pt: { [key: string]: string } = {
    ';': 'ponto e vírgula', ':': 'dois pontos', "'": 'apóstrofo', '"': 'aspas',
    '[': 'colchete de abertura', ']': 'colchete de fechamento', '{': 'chave de abertura', '}': 'chave de fechamento',
    '|': 'pipe', '`': 'crase', '~': 'til', '!': 'ponto de exclamação', '@': 'arroba',
    '#': 'hashtag', '$': 'cifrão', '%': 'porcento', '^': 'acento circunflexo', '&': 'e comercial',
    '*': 'asterisco', '(': 'parêntese de abertura', ')': 'parêntese de fechamento', '-': 'hífen',
    '_': 'underline', '=': 'igual', '+': 'mais', ',': 'vírgula', '<': 'menor que',
    '.': 'ponto', '>': 'maior que', '/': 'barra', '?': 'ponto de interrogação', '\\': 'barra invertida'
};

const GameScreen: React.FC<GameScreenProps> = ({
  level,
  onGameOver,
  isAudioEnabled,
  onToggleAudio,
  onRestart,
  onMainMenu,
  lang
}) => {
  const [visibleChars, setVisibleChars] = useState<FallingChar[]>([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION_S);
  const [errorKey, setErrorKey] = useState<string | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [hitEffect, setHitEffect] = useState<'none' | 'hit' | 'miss'>('none');
  
  const [levelSequence, setLevelSequence] = useState<string[]>([]);
  const [currentTargetIndex, setCurrentTargetIndex] = useState(0);

  const gameLoopRef = useRef<number | null>(null);
  const gameTimerRef = useRef<NodeJS.Timeout | null>(null);
  const roboticVoice = useRef<SpeechSynthesisVoice | null>(null);
  const nextSpawnIndexRef = useRef(0);
  
  const t = (key: Parameters<typeof getTranslation>[0]) => getTranslation(key, lang);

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

  useEffect(() => {
    const generateSequence = () => {
      let finalSequence: string[] = [];
      const targetLength = 300; 

      switch(level.type) {
        case 'sequence':
          finalSequence = level.content.join(' ').repeat(10).split('');
          break;
        case 'words':
          let words = [];
          while(words.join(' ').length < targetLength) {
            words.push(level.content[Math.floor(Math.random() * level.content.length)]);
          }
          finalSequence = words.join(' ').split('');
          break;
        case 'chars':
          let chars = [];
          for(let i = 0; i < targetLength / 2; i++) {
            chars.push(level.content[Math.floor(Math.random() * level.content.length)]);
          }
          finalSequence = chars.join(' ').split('');
          break;
      }
      setLevelSequence(finalSequence.slice(0, 400));
    };
    generateSequence();
  }, [level.type, level.content]);

  const speak = useCallback((char: string) => {
    if (!isAudioEnabled || !window.speechSynthesis) return;
    const textToSpeak = (lang === 'pt' ? symbolMap_pt[char] : symbolMap[char]) || char;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    if (roboticVoice.current) utterance.voice = roboticVoice.current;
    utterance.pitch = 0.5;
    utterance.rate = 1.2;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }, [isAudioEnabled, lang]);

  const handleAudioToggle = () => {
      if (!isAudioEnabled && voices.length === 0) {
          window.speechSynthesis.speak(new SpeechSynthesisUtterance(''));
      }
      onToggleAudio();
  };

  const spawnNextBatch = useCallback(() => {
    setVisibleChars(currentChars => {
        const newCharsToSpawn: FallingChar[] = [];
        const highestCharY = currentChars.reduce((minY, char) => Math.min(minY, char.y), 0);
        const spawnCount = VIEW_AHEAD_COUNT - currentChars.length;
    
        for (let i = 0; i < spawnCount; i++) {
            const charIndex = nextSpawnIndexRef.current;
            if (charIndex >= levelSequence.length) break;
    
            const char = levelSequence[charIndex];
            
            const newChar: FallingChar = {
                id: Date.now() + charIndex,
                char,
                x: getLaneForChar(char),
                y: highestCharY - ((i + 1) * CHAR_VERTICAL_SPACING),
                sequenceIndex: charIndex
            };
            newCharsToSpawn.push(newChar);
            nextSpawnIndexRef.current++;
        }
        
        return [...currentChars, ...newCharsToSpawn];
    });
  }, [levelSequence]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    e.preventDefault();
    if (timeLeft <= 0) return;

    const target = visibleChars.find(c => c.sequenceIndex === currentTargetIndex);

    if (!target) {
        setErrorKey(e.key);
        setTimeout(() => setErrorKey(null), 200);
        return;
    }

    const typedKey = e.key === ' ' && target.char === ' ' ? ' ' : e.key;
    const isInHitZone = target.y + 24 >= HIT_ZONE_Y_START && target.y <= HIT_ZONE_Y_END;

    if (typedKey === target.char) {
        if (isInHitZone) {
            setScore(prev => prev + 10 * (combo + 1));
            setCombo(prev => prev + 1);
            setHits(prev => prev + 1);
            setVisibleChars(prev => prev.filter(c => c.id !== target.id));
            setCurrentTargetIndex(i => i + 1);
            speak(typedKey);
            setHitEffect('hit');
            setTimeout(() => setHitEffect('none'), 150);
            setErrorKey(null);
        } else {
            // Typed correct key but too early/late
            setErrorKey(typedKey);
            setTimeout(() => setErrorKey(null), 200);
        }
    } else {
        setErrorKey(typedKey);
        setTimeout(() => setErrorKey(null), 200);
        if (isInHitZone) {
            setHitEffect('miss');
            setTimeout(() => setHitEffect('none'), 150);
            setCombo(0);
        }
    }
  }, [visibleChars, currentTargetIndex, combo, speak, timeLeft]);

  const gameLoop = useCallback(() => {
    const target = visibleChars.find(c => c.sequenceIndex === currentTargetIndex);

    if (target && target.y > HIT_ZONE_Y_END) {
        setMisses(m => m + 1);
        setCombo(0);
        setCurrentTargetIndex(i => i + 1);
        setVisibleChars(prev => prev.filter(c => c.id !== target.id));
    }
    
    spawnNextBatch();

    setVisibleChars(prev => 
        prev
            .map(char => ({ ...char, y: char.y + CHAR_SPEED }))
            .filter(char => char.sequenceIndex >= currentTargetIndex - 5) // Prune chars far behind
    );

    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, [visibleChars, currentTargetIndex, spawnNextBatch]);

  useEffect(() => {
    if (levelSequence.length === 0) return;

    // Reset state for new level
    setVisibleChars([]);
    setCurrentTargetIndex(0);
    nextSpawnIndexRef.current = 0;
    setScore(0);
    setCombo(0);
    setHits(0);
    setMisses(0);
    setTimeLeft(GAME_DURATION_S);
    
    spawnNextBatch();

    gameLoopRef.current = requestAnimationFrame(gameLoop);
    gameTimerRef.current = setInterval(() => setTimeLeft(t => t > 0 ? t - 1 : 0), 1000);

    return () => {
      if(gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
      if(gameTimerRef.current) clearInterval(gameTimerRef.current);
    };
  }, [levelSequence, spawnNextBatch]);
  
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
  
  useEffect(() => {
    if (levelSequence.length === 0) {
      return;
    }

    if (timeLeft <= 0 || currentTargetIndex >= levelSequence.length) {
      if(gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
      if(gameTimerRef.current) clearInterval(gameTimerRef.current);

      const totalChars = hits + misses;
      const accuracy = totalChars > 0 ? (hits / totalChars) * 100 : 0;
      const durationMin = (GAME_DURATION_S - timeLeft) / 60;
      const wpm = durationMin > 0 ? (hits / 5) / durationMin : 0;
      
      onGameOver({
        levelName: lang === 'pt' ? level.name_pt : level.name,
        score,
        hits,
        misses,
        accuracy: parseFloat(accuracy.toFixed(2)),
        wpm: parseFloat(wpm.toFixed(2)),
      });
    }
  }, [timeLeft, onGameOver, score, hits, misses, level, lang, levelSequence, currentTargetIndex]);
  
  const currentTarget = visibleChars.find(c => c.sequenceIndex === currentTargetIndex);
  const isApproaching = currentTarget && currentTarget.y > HIT_ZONE_Y_START - 150 && currentTarget.y < HIT_ZONE_Y_START;

  let effectWrapperClass = '';
  if (hitEffect === 'hit') {
      effectWrapperClass = 'hitzone-hit-effect';
  } else if (hitEffect === 'miss') {
      effectWrapperClass = 'hitzone-miss-effect';
  } else if (isApproaching) {
      effectWrapperClass = 'hitzone-approach-effect';
  }

  return (
    <div className="flex flex-col items-center justify-center h-full w-full">
       <div className="w-full grid grid-cols-3 items-center p-4 text-glow">
        <div className="flex gap-4 justify-start">
          <button onClick={onRestart} className="text-xl bg-green-900 bg-opacity-50 border-2 border-green-400 px-4 py-1 rounded-lg hover:bg-green-400 hover:text-black transition-all duration-300">
            {t('game_restart')}
          </button>
          <button onClick={onMainMenu} className="text-xl bg-gray-800 bg-opacity-50 border-2 border-green-400 px-4 py-1 rounded-lg hover:bg-green-400 hover:text-black transition-all duration-300">
            {t('game_mainMenu')}
          </button>
        </div>
        <div className="text-center text-3xl">{t('game_level')}: {lang === 'pt' ? level.name_pt : level.name}</div>
        <div className="flex items-center gap-6 justify-end text-2xl">
          <div>{t('game_score')}: {score}</div>
          <div>{t('game_combo')}: x{combo}</div>
          <div>{t('game_time')}: {timeLeft}s</div>
          <button onClick={handleAudioToggle} className="text-xl border-2 border-green-500/50 px-4 py-1 rounded-lg hover:bg-green-500 hover:text-black transition-all flex items-center gap-2">
            {isAudioEnabled ? 
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg> : 
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" /></svg>
            }
            {t('game_audio')}
          </button>
        </div>
      </div>
      
      <div className="relative border-2 border-green-500 bg-black bg-opacity-50 overflow-hidden" style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}>
        {visibleChars.map(c => (
          <div key={c.id} className={`absolute text-2xl font-bold transition-colors duration-100 ${c.sequenceIndex === currentTargetIndex ? 'text-cyan-300 text-glow' : ''}`} style={{ left: c.x, top: c.y, transform: 'translateZ(0)' }}>
            {c.char}
          </div>
        ))}
         <div 
          className="absolute w-full z-10 pointer-events-none transition-all duration-200"
          style={{ top: HIT_ZONE_Y_START, height: HIT_ZONE_HEIGHT }}
        >
          <div className={effectWrapperClass}>
              <div className="w-full h-1 bg-green-400 key-glow transition-all duration-150"></div>
              <div className="w-full h-full bg-gradient-to-t from-green-500/40 to-transparent"></div>
              <div className="w-full h-1 bg-green-400 key-glow absolute bottom-0 transition-all duration-150"></div>
              {/* Center line for timing hits */}
              <div
                className="absolute w-full h-0.5 bg-red-500 key-glow"
                style={{ top: '50%', transform: 'translateY(-50%)' }}
              ></div>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <KeyboardDisplay targetKey={currentTarget?.char || null} errorKey={errorKey} />
      </div>
    </div>
  );
};

export default GameScreen;