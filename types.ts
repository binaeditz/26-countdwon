export type AppMode = 'f1' | 'general';

export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
}

export interface SoundState {
  muted: boolean;
  volume: number;
}

export interface FortuneResponse {
  fortune: string;
  luckyNumber: number;
  mood: string;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  size: number;
  decay: number;
}