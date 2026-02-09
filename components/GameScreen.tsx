import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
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

const GAME_WIDTH = 1000;
const GAME_HEIGHT = 600;
const CHAR_SPEED = 4.0; 
const HIT_ZONE_Y = GAME_HEIGHT * 0.85;
const HIT_WINDOW = 50; 
const CHAR_SPACING = 140;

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
  ' ': 5.5, 'Enter': 12
};
const LANE_WIDTH = GAME_WIDTH / 13;

interface VisualEffect {
    id: number;
    x: number;
    y: number;
    text: string;
    type: 'perfect' | 'miss' | 'wrong' | 'burst';
    char?: string;
}

const GameScreen: React.FC<GameScreenProps> = ({
  level,
  onGameOver,
  onRestart,
  onMainMenu,
  lang
}) => {
  const [renderChars, setRenderChars] = useState<FallingChar[]>([]);
  const [effects, setEffects] = useState<VisualEffect[]>([]);
  const [uiState, setUiState] = useState({ score: 0, combo: 0, timeLeft: 60 });
  const [hitzoneState, setHitzoneState] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorKey, setErrorKey] = useState<string | null>(null);
  const [gameState, setGameState] = useState<'countdown' | 'playing' | 'paused'>('countdown');
  const [countdown, setCountdown] = useState(3);

  const t = (key: Parameters<typeof getTranslation>[0]) => getTranslation(key, lang);

  const sequenceRef = useRef<string[]>([]);
  const stateRef = useRef({
    visibleChars: [] as FallingChar[],
    nextToSpawnIdx: 0,
    nextToHitIdx: 0,
    score: 0,
    combo: 0,
    hits: 0,
    misses: 0,
    timeLeft: 60,
    isFinished: false
  });

  const gameLoopRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);

  const currentTargetKey = useMemo(() => {
    const target = renderChars.find(c => c.sequenceIndex === stateRef.current.nextToHitIdx);
    return target ? target.char : null;
  }, [renderChars]);

  useEffect(() => {
    let base: string[] = [];
    if (level.type === 'sequence') {
        base = level.content.join(' ').split('');
    } else if (level.type === 'words') {
        const pool = level.content;
        while(base.length < 500) {
            const word = pool[Math.floor(Math.random() * pool.length)];
            base.push(...word.split(''), ' ');
        }
    } else {
        const pool = level.content;
        while(base.length < 500) {
            base.push(pool[Math.floor(Math.random() * pool.length)]);
        }
    }
    sequenceRef.current = base;
  }, [level]);

  // Countdown logic
  useEffect(() => {
    if (gameState === 'countdown') {
        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(c => c - 1), 1000);
            return () => clearTimeout(timer);
        } else {
            setGameState('playing');
        }
    }
  }, [gameState, countdown]);

  const addVisualEffect = (x: number, y: number, text: string, type: VisualEffect['type'], char?: string) => {
    const id = performance.now();
    setEffects(prev => [...prev, { id, x, y, text, type, char }]);
    setTimeout(() => {
        setEffects(prev => prev.filter(e => e.id !== id));
    }, 600);
  };

  const triggerGameOver = useCallback(() => {
    if (stateRef.current.isFinished) return;
    stateRef.current.isFinished = true;
    
    if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    if (timerRef.current) clearInterval(timerRef.current);

    const s = stateRef.current;
    onGameOver({
        levelName: lang === 'pt' ? level.name_pt : level.name,
        score: s.score,
        hits: s.hits,
        misses: s.misses,
        accuracy: s.hits + s.misses > 0 ? Math.round((s.hits / (s.hits + s.misses)) * 100) : 0,
        wpm: Math.round((s.hits / 5))
    });
  }, [onGameOver, level, lang]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.repeat || gameState !== 'playing') return;
    const s = stateRef.current;
    const target = s.visibleChars.find(c => c.sequenceIndex === s.nextToHitIdx);
    
    if (!target) return;

    const dist = Math.abs(target.y - HIT_ZONE_Y);
    const isCorrectKey = e.key === target.char;

    if (isCorrectKey && dist < HIT_WINDOW) {
        s.score += 10 * (s.combo + 1);
        s.combo += 1;
        s.hits += 1;
        s.nextToHitIdx++;
        s.visibleChars = s.visibleChars.filter(c => c.id !== target.id);
        
        setHitzoneState('success');
        addVisualEffect(target.x, HIT_ZONE_Y, "PERFECT!", 'perfect');
        addVisualEffect(target.x, HIT_ZONE_Y, "", 'burst', target.char);
        setTimeout(() => setHitzoneState('idle'), 100);
    } else {
        s.combo = 0;
        setHitzoneState('error');
        setErrorKey(e.key);
        addVisualEffect(target.x, target.y, isCorrectKey ? "BAD TIMING" : "WRONG KEY", 'wrong');
        setTimeout(() => { setErrorKey(null); setHitzoneState('idle'); }, 150);
    }
  }, [gameState]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const update = useCallback(() => {
    if (gameState !== 'playing') return;

    const s = stateRef.current;
    s.visibleChars = s.visibleChars.map(c => ({ ...c, y: c.y + CHAR_SPEED }));
    
    const missedIndex = s.visibleChars.findIndex(c => c.y > HIT_ZONE_Y + HIT_WINDOW && c.sequenceIndex === s.nextToHitIdx);
    if (missedIndex !== -1) {
        const missed = s.visibleChars[missedIndex];
        s.misses++;
        s.combo = 0;
        s.nextToHitIdx++;
        addVisualEffect(missed.x, HIT_ZONE_Y + 20, "MISS", 'miss');
        s.visibleChars.splice(missedIndex, 1);
    }

    const lastChar = s.visibleChars[s.visibleChars.length - 1];
    if (!lastChar || lastChar.y > CHAR_SPACING) {
        if (s.nextToSpawnIdx < sequenceRef.current.length) {
            const char = sequenceRef.current[s.nextToSpawnIdx];
            const lane = KEY_LANE_MAP[char] ?? (char.charCodeAt(0) % 12);
            s.visibleChars.push({
                id: performance.now() + Math.random(),
                char,
                x: lane * LANE_WIDTH + (LANE_WIDTH / 2),
                y: -50,
                sequenceIndex: s.nextToSpawnIdx
            });
            s.nextToSpawnIdx++;
        }
    }

    if (s.nextToHitIdx >= sequenceRef.current.length && s.visibleChars.length === 0) {
        triggerGameOver();
        return;
    }

    setRenderChars([...s.visibleChars]);
    setUiState({ score: s.score, combo: s.combo, timeLeft: s.timeLeft });

    gameLoopRef.current = requestAnimationFrame(update);
  }, [gameState, triggerGameOver]);

  useEffect(() => {
    if (gameState === 'playing') {
        gameLoopRef.current = requestAnimationFrame(update);
        timerRef.current = window.setInterval(() => {
            stateRef.current.timeLeft--;
            if (stateRef.current.timeLeft <= 0) triggerGameOver();
        }, 1000);
    } else {
        if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
        if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
        if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
        if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameState, update, triggerGameOver]);

  const renderCharDisplay = (char: string) => {
    if (char === ' ') return '␣';
    if (char === 'Enter') return '↵';
    return char;
  };

  return (
    <div className="flex flex-col items-center justify-center h-full w-full max-w-6xl mx-auto px-4">
      {/* Top Bar Controls */}
      <div className="w-full flex justify-between items-center mb-4 font-mono">
        <div className="flex flex-col text-glow">
            <span className="text-xs opacity-50 uppercase tracking-tighter">Transmission Source</span>
            <h2 className="text-3xl font-bold">{lang === 'pt' ? level.name_pt : level.name}</h2>
        </div>
        <div className="flex gap-4">
            <button 
                onClick={() => setGameState(s => s === 'playing' ? 'paused' : 'playing')}
                className="bg-green-900/40 border border-green-500 px-4 py-1 rounded text-sm hover:bg-green-500 hover:text-black transition-colors"
            >
                {gameState === 'paused' ? t('game_resume') : t('game_pause')}
            </button>
            <button 
                onClick={onRestart}
                className="bg-green-900/40 border border-green-500 px-4 py-1 rounded text-sm hover:bg-green-500 hover:text-black transition-colors"
            >
                {t('game_restart')}
            </button>
            <button 
                onClick={onMainMenu}
                className="bg-red-900/40 border border-red-500 text-red-400 px-4 py-1 rounded text-sm hover:bg-red-500 hover:text-black transition-colors"
            >
                {t('game_exit')}
            </button>
        </div>
        <div className="flex gap-8 text-2xl text-glow">
            <div className="flex flex-col items-center">
                <span className="text-xs opacity-50">SCORE</span>
                <span className="text-white">{uiState.score.toString().padStart(6, '0')}</span>
            </div>
            <div className="flex flex-col items-center text-cyan-400">
                <span className="text-xs opacity-50">COMBO</span>
                <span>x{uiState.combo}</span>
            </div>
            <div className="flex flex-col items-center text-red-500">
                <span className="text-xs opacity-50">TIME</span>
                <span>{uiState.timeLeft}s</span>
            </div>
        </div>
      </div>

      <div 
        className="game-area relative bg-black/40 border-4 border-green-900 rounded-xl overflow-hidden shadow-[0_0_60px_rgba(0,255,0,0.1)]"
        style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}
      >
        {/* Lanes */}
        <div className="absolute inset-0 flex justify-between pointer-events-none px-[38px]">
            {Array.from({length: 12}).map((_, i) => (
                <div key={i} className="h-full border-r border-green-900/20 bg-green-500/[0.02]" style={{width: LANE_WIDTH}}></div>
            ))}
        </div>

        {/* Countdown Overlay */}
        {gameState === 'countdown' && (
            <div className="absolute inset-0 flex items-center justify-center z-50 bg-black/60">
                <div key={countdown} className="countdown-item text-[120px] font-black text-white text-glow">
                    {countdown > 0 ? countdown : t('game_ready')}
                </div>
            </div>
        )}

        {/* Pause Overlay */}
        {gameState === 'paused' && (
            <div className="absolute inset-0 flex items-center justify-center z-50 bg-black/80 backdrop-blur-sm">
                <div className="text-6xl font-black text-cyan-400 text-glow animate-pulse">
                    {t('game_pause')}
                </div>
            </div>
        )}

        {/* Hit Zone */}
        <div 
            className={`hitzone-container absolute w-full z-10 flex items-center justify-center transition-all duration-75 ${
                hitzoneState === 'success' ? 'pulse-success' : hitzoneState === 'error' ? 'pulse-error' : ''
            }`}
            style={{ top: HIT_ZONE_Y - 20, height: 40 }}
        >
            <div className="hitzone-active-line" />
        </div>

        {/* Falling Characters */}
        {renderChars.map(c => {
            const isTarget = c.sequenceIndex === stateRef.current.nextToHitIdx;
            const inZone = isTarget && Math.abs(c.y - HIT_ZONE_Y) < HIT_WINDOW;
            return (
                <div 
                    key={c.id}
                    className={`absolute font-bold text-5xl flex items-center justify-center pointer-events-none transition-transform duration-75 ${
                        inZone ? 'char-in-zone' : isTarget ? 'char-target-glow scale-150' : 'text-green-500 opacity-60'
                    }`}
                    style={{ 
                        left: 0,
                        top: 0,
                        transform: `translate3d(${c.x}px, ${c.y}px, 0) translateX(-50%)`,
                        willChange: 'transform'
                    }}
                >
                    {renderCharDisplay(c.char)}
                </div>
            );
        })}

        {/* Visual Effects */}
        {effects.map(e => (
            <div 
                key={e.id}
                className={`absolute z-20 pointer-events-none flex items-center justify-center ${
                    e.type === 'burst' ? 'hit-burst text-white text-8xl font-black' : 'feedback-float font-mono font-black text-4xl'
                }`}
                style={{ left: e.x, top: e.y, transform: 'translate3d(-50%, 0, 0)' }}
            >
                {e.type === 'burst' ? renderCharDisplay(e.char!) : (
                    <span className={e.type === 'perfect' ? 'text-cyan-400' : e.type === 'miss' ? 'text-red-500' : 'text-orange-500'}>
                        {e.text}
                    </span>
                )}
            </div>
        ))}
      </div>

      {/* Keyboard Helper */}
      <div className="mt-6 scale-90 origin-top opacity-90">
        <KeyboardDisplay targetKey={currentTargetKey} errorKey={errorKey} />
      </div>
    </div>
  );
};

export default GameScreen;