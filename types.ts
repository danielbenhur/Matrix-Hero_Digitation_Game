
export enum GameState {
  MainMenu,
  LevelSelect,
  Playing,
  GameOver,
}

export interface Level {
  id: number;
  name: string;
  description: string;
  chars: string[];
}

export interface FallingChar {
  id: number;
  char: string;
  x: number;
  y: number;
}

export interface GameStats {
  levelName: string;
  score: number;
  hits: number;
  misses: number;
  accuracy: number;
  wpm: number;
}
