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
const GAME_HEIGHT = 650;
const CHAR_SPEED = 4.5; 
const HIT_ZONE_Y = GAME_HEIGHT * 0.85;
const HIT_WINDOW = 45; 
const CHAR_SPACING = 120;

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
  lang
}) => {
  const [visibleChars, setVisibleChars] = useState<FallingChar[]>([]);
  const [effects, setEffects] = useState<VisualEffect[]>([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [errorKey, setErrorKey] = useState<string | null>(null);
  const [hitzoneState, setHitzoneState] = useState<'idle' | 'success' | 'error'>('idle');

  const sequenceRef = useRef<string[]>([]);
  const nextIdxRef = useRef(0);
  const nextToHitIdxRef = useRef(0);
  const gameLoopRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);
  
  const currentTargetKey = useMemo(() => {
    const target = visibleChars.find(c => c.sequenceIndex === nextToHitIdxRef.current);
    return target ? target.char : null;
  }, [visibleChars]);

  useEffect(() => {
    let base: string[] = [];
    if (level.type === 'sequence') {
        base = level.content.join(' ').split('');
    } else if (level.type === 'words') {
        const pool = level.content;
        while(base.length < 600) {
            const word = pool[Math.floor(Math.random() * pool.length)];
            base.push(...word.split(''), ' ');
        }
    } else {
        const pool = level.content;
        while(base.length < 600) {
            base.push(pool[Math.floor(Math.random() * pool.length)]);
        }
    }
    sequenceRef.current = base;
  }, [level]);

  const addEffect = (x: number, y: number, text: string, type: VisualEffect['type'], char?: string) => {
    const id = Date.now() + Math.random();
    setEffects(prev => [...prev, { id, x, y, text, type, char }]);
    setTimeout(() => {
        setEffects(prev => prev.filter(e => e.id !== id));
    }, 500);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.repeat) return;
    const target = visibleChars.find(c => c.sequenceIndex === nextToHitIdxRef.current);
    if (!target) return;

    const dist = Math.abs(target.y - HIT_ZONE_Y);
    const isCorrectKey = e.key === target.char;

    if (isCorrectKey && dist < HIT_WINDOW) {
        setScore(s => s + 10 * (combo + 1));
        setCombo(c => c + 1);
        setHits(h => h + 1);
        setHitzoneState('success');
        addEffect(target.x, HIT_ZONE_Y, "PERFECT!", 'perfect');
        addEffect(target.x, HIT_ZONE_Y, "", 'burst', target.char);
        nextToHitIdxRef.current++;
        setVisibleChars(prev => prev.filter(c => c.id !== target.id));
        setTimeout(() => setHitzoneState('idle'), 100);
    } else {
        setCombo(0);
        setHitzoneState('error');
        setErrorKey(e.key);
        addEffect(target.x, target.y, isCorrectKey ? "BAD TIMING" : "WRONG KEY", 'wrong');
        setTimeout(() => { setErrorKey(null); setHitzoneState('idle'); }, 150);
    }
  }, [visibleChars, combo]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const update = useCallback(() => {
    setVisibleChars(prev => {
        let next = prev.map(c => ({ ...c, y: c.y + CHAR_SPEED }));
        
        const missedIndex = next.findIndex(c => c.y > HIT_ZONE_Y + HIT_WINDOW && c.sequenceIndex === nextToHitIdxRef.current);
        if (missedIndex !== -1) {
            const missed = next[missedIndex];
            setMisses(m => m + 1);
            setCombo(0);
            addEffect(missed.x, HIT_ZONE_Y + 20, "MISS", 'miss');
            nextToHitIdxRef.current++;
            next.splice(missedIndex, 1);
        }

        const lastChar = next[next.length - 1];
        if (!lastChar || lastChar.y > CHAR_SPACING) {
            if (nextIdxRef.current < sequenceRef.current.length) {
                const char = sequenceRef.current[nextIdxRef.current];
                const lane = KEY_LANE_MAP[char] ?? (char.charCodeAt(0) % 12);
                next.push({
                    id: Math.random(),
                    char,
                    x: lane * LANE_WIDTH + (LANE_WIDTH / 2),
                    y: -50,
                    sequenceIndex: nextIdxRef.current
                });
                nextIdxRef.current++;
            }
        }
        return next;
    });

    gameLoopRef.current = requestAnimationFrame(update);
  }, []);

  useEffect(() => {
    gameLoopRef.current = requestAnimationFrame(update);
    timerRef.current = window.setInterval(() => setTimeLeft(t => t > 0 ? t - 1 : 0), 1000);
    return () => {
        if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
        if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [update]);

  useEffect(() => {
    if (timeLeft <= 0) {
        onGameOver({
            levelName: lang === 'pt' ? level.name_pt : level.name,
            score,
            hits,
            misses,
            accuracy: hits + misses > 0 ? Math.round((hits / (hits + misses)) * 100) : 0,
            wpm: Math.round((hits / 5))
        });
    }
  }, [timeLeft, hits, misses, score, level, lang, onGameOver]);

  const renderChar = (char: string) => {
    if (char === ' ') return '␣';
    if (char === 'Enter') return '↵';
    return char;
  };

  return (
    <div className="flex flex-col items-center justify-center h-full w-full max-w-6xl mx-auto px-4">
      <div className="w-full flex justify-between items-end mb-4 font-mono text-glow">
        <div className="flex flex-col">
            <span className="text-xs opacity-50 uppercase tracking-tighter">System Output</span>
            <h2 className="text-4xl font-bold">{lang === 'pt' ? level.name_pt : level.name}</h2>
        </div>
        <div className="flex gap-8 text-2xl">
            <div className="flex flex-col items-center">
                <span className="text-xs opacity-50">SCORE</span>
                <span className="text-white">{score.toString().padStart(6, '0')}</span>
            </div>
            <div className="flex flex-col items-center text-cyan-400">
                <span className="text-xs opacity-50">COMBO</span>
                <span>x{combo}</span>
            </div>
            <div className="flex flex-col items-center text-red-500">
                <span className="text-xs opacity-50">TIME</span>
                <span>{timeLeft}s</span>
            </div>
        </div>
      </div>

      <div 
        className="game-area relative bg-black border-4 border-green-900 rounded-xl overflow-hidden shadow-[0_0_30px_rgba(0,255,0,0.2)]"
        style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}
      >
        <div className="absolute inset-0 flex justify-between opacity-10 pointer-events-none px-[38px]">
            {Array.from({length: 12}).map((_, i) => (
                <div key={i} className="h-full border-r border-green-500" style={{width: LANE_WIDTH}}></div>
            ))}
        </div>

        <div 
            className={`hitzone-container absolute w-full z-10 flex items-center justify-center transition-all duration-75 ${
                hitzoneState === 'success' ? 'pulse-success' : hitzoneState === 'error' ? 'pulse-error' : ''
            }`}
            style={{ top: HIT_ZONE_Y - 20, height: 40 }}
        >
            <div className="hitzone-active-line" />
        </div>

        {visibleChars.map(c => {
            const isTarget = c.sequenceIndex === nextToHitIdxRef.current;
            const inZone = isTarget && Math.abs(c.y - HIT_ZONE_Y) < HIT_WINDOW;
            return (
                <div 
                    key={c.id}
                    className={`absolute font-bold text-4xl flex items-center justify-center pointer-events-none ${
                        inZone ? 'char-in-zone' : isTarget ? 'char-target-glow scale-125' : 'text-green-500 opacity-80'
                    }`}
                    style={{ 
                        left: 0,
                        top: 0,
                        transform: `translate3d(${c.x}px, ${c.y}px, 0) translateX(-50%)`,
                        willChange: 'transform'
                    }}
                >
                    {renderChar(c.char)}
                </div>
            );
        })}

        {effects.map(e => (
            <div 
                key={e.id}
                className={`absolute z-20 pointer-events-none flex items-center justify-center ${
                    e.type === 'burst' ? 'hit-burst text-white text-6xl font-black' : 'feedback-float font-mono font-black text-2xl'
                }`}
                style={{ left: e.x, top: e.y, transform: 'translate3d(-50%, 0, 0)' }}
            >
                {e.type === 'burst' ? renderChar(e.char!) : (
                    <span className={e.type === 'perfect' ? 'text-cyan-400' : e.type === 'miss' ? 'text-red-500' : 'text-orange-500'}>
                        {e.text}
                    </span>
                )}
            </div>
        ))}
      </div>

      <div className="mt-8 scale-90 origin-top">
        <KeyboardDisplay targetKey={currentTargetKey} errorKey={errorKey} />
      </div>
    </div>
  );
};

export default GameScreen;