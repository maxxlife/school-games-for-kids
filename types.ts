
export interface ElementData {
  atomicNumber: number;
  symbol: string;
  name: string;
  group: number;
  period: number;
  color: string;
  fact: string;
  defaultTask: string;
}

export type GameState = 'START' | 'PLAYING' | 'MINIGAME' | 'WIN';

export type MinigameType = 'TAP_FEST' | 'CATCHER' | 'REACTION' | 'QUIZ' | 'RUNNER' | 'DODGER' | 'SEQUENCE';

export interface Mission {
  task: string;
  explanation: string;
  funFact: string;
  rewardXP: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  gameType: MinigameType;
  gameGoal: number;
  gameItemName: string;
}
