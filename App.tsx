
import React, { useState, useCallback } from 'react';
import MainMenu from './components/MainMenu';
import LevelSelect from './components/LevelSelect';
import GameScreen from './components/GameScreen';
import GameOver from './components/GameOver';
import MatrixRain from './components/MatrixRain';
import TutorialScreen from './components/TutorialScreen';
import SettingsScreen from './components/SettingsScreen';
import { GameState, Level, GameStats, Lang } from './types';
import { LEVELS } from './constants/levels';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.MainMenu);
  const [currentLevel, setCurrentLevel] = useState<Level | null>(null);
  const [lastGameStats, setLastGameStats] = useState<GameStats | null>(null);
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);
  const [lang, setLang] = useState<Lang>('en');

  const handleStart = useCallback(() => {
    setGameState(GameState.LevelSelect);
  }, []);

  const handleOpenSettings = useCallback(() => {
    setGameState(GameState.Settings);
  }, []);

  const handleToggleLang = useCallback((newLang: Lang) => {
    setLang(newLang);
  }, []);

  const handleLevelSelect = useCallback((level: Level) => {
    setCurrentLevel(level);
    if (level.isTutorial) {
      setGameState(GameState.Tutorial);
    } else {
      setGameState(GameState.Playing);
    }
  }, []);

  const handleTutorialComplete = useCallback(() => {
    setGameState(GameState.Playing);
  }, []);

  const handleGameOver = useCallback((stats: GameStats) => {
    setLastGameStats(stats);
    setGameState(GameState.GameOver);
  }, []);

  const handleRestart = useCallback(() => {
    setLastGameStats(null);
    if (currentLevel) {
       if (currentLevel.isTutorial) {
        setGameState(GameState.Tutorial);
       } else {
        setGameState(GameState.Playing);
       }
    } else {
      setGameState(GameState.LevelSelect);
    }
  }, [currentLevel]);
  
  const handleMainMenu = useCallback(() => {
    setCurrentLevel(null);
    setLastGameStats(null);
    setGameState(GameState.MainMenu);
  }, []);

  const handleToggleAudio = useCallback(() => {
    setIsAudioEnabled(prev => !prev);
  }, []);

  const renderContent = () => {
    switch (gameState) {
      case GameState.MainMenu:
        return <MainMenu onStart={handleStart} onOpenSettings={handleOpenSettings} lang={lang} />;
      case GameState.Settings:
        return <SettingsScreen onBack={handleMainMenu} onToggleLang={handleToggleLang} currentLang={lang} />;
      case GameState.LevelSelect:
        return <LevelSelect levels={LEVELS} onSelect={handleLevelSelect} onBack={handleMainMenu} lang={lang} />;
      case GameState.Tutorial:
        return <TutorialScreen onComplete={handleTutorialComplete} onBack={handleMainMenu} lang={lang} />;
      case GameState.Playing:
        return currentLevel && (
            <GameScreen 
                level={currentLevel} 
                onGameOver={handleGameOver}
                isAudioEnabled={isAudioEnabled}
                onToggleAudio={handleToggleAudio}
                onRestart={handleRestart}
                onMainMenu={handleMainMenu}
                lang={lang}
            />
        );
      case GameState.GameOver:
        return lastGameStats && <GameOver stats={lastGameStats} onRestart={handleRestart} onMainMenu={handleMainMenu} lang={lang} />;
      default:
        return <MainMenu onStart={handleStart} onOpenSettings={handleOpenSettings} lang={lang} />;
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <MatrixRain />
      <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-70">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;
