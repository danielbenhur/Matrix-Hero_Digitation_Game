export enum GameState {
  MainMenu,
  LevelSelect,
  Tutorial,
  Playing,
  GameOver,
  Settings,
}

export type Lang = 'en' | 'pt';

export interface Level {
  id: number;
  name:string;
  name_pt: string;
  description: string;
  description_pt: string;
  // 'chars': Randomly generate from content. 
  // 'words': Treat content as a list of words to practice.
  // 'sequence': Treat content as a fixed sequence of strings to be joined.
  type: 'chars' | 'words' | 'sequence'; 
  content: string[];
  isTutorial?: boolean;
}

export interface FallingChar {
  id: number;
  char: string;
  x: number;
  y: number;
  sequenceIndex: number;
}

export interface GameStats {
  levelName: string;
  score: number;
  hits: number;
  misses: number;
  accuracy: number;
  wpm: number;
}
