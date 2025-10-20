
export enum GameState {
  CONFIG = 'CONFIG',
  PLAYER_SETUP = 'PLAYER_SETUP',
  LOADING_QUESTIONS = 'LOADING_QUESTIONS',
  PLAYING = 'PLAYING',
  ROUND_OVER = 'ROUND_OVER',
}

export enum Difficulty {
  Easy = 'Easy',
  Challenging = 'Challenging',
  Expert = 'Expert',
}

export interface GameConfig {
  difficulty: Difficulty;
  numQuestions: 5 | 10 | 15;
}

export interface Player {
  name: string;
  score: number;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
}
