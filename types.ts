export enum Suit {
  Major = 'Major Arcana',
  Wands = 'Wands',
  Cups = 'Cups',
  Swords = 'Swords',
  Pentacles = 'Pentacles',
}

export interface TarotCard {
  id: string;
  name: string;
  suit: Suit;
  number?: number;
  keywords: string[];
  description: string;
}

export interface DrawnCard extends TarotCard {
  isReversed: boolean;
}

export interface SpreadPosition {
  id: number;
  name: string;
  description: string;
}

export interface Spread {
  id: string;
  name: string;
  description: string;
  positions: SpreadPosition[];
}

export enum AppStage {
  Home = 'HOME',
  Question = 'QUESTION',
  Shuffling = 'SHUFFLING',
  Selection = 'SELECTION',
  Reveal = 'REVEAL',
  Reading = 'READING',
}