import type { Level } from '../types';

export const STARS_PER_MILESTONE = 30;

export const LEVELS: Level[] = [
  { name: 'Черепашка', emoji: '🐢', minStars: 0 },
  { name: 'Жабка', emoji: '🐸', minStars: 30 },
  { name: 'Пташка', emoji: '🐦', minStars: 60 },
  { name: 'Котик', emoji: '🐱', minStars: 90 },
  { name: 'Панда', emoji: '🐼', minStars: 120 },
  { name: 'Дракон', emoji: '🐉', minStars: 150 },
  { name: 'Легенда', emoji: '🏆', minStars: 180 },
  { name: 'Міфічний герой', emoji: '✨', minStars: 210 },
];

export function getCurrentLevel(totalStars: number): Level {
  let current = LEVELS[0];
  for (const level of LEVELS) {
    if (totalStars >= level.minStars) {
      current = level;
    }
  }
  return current;
}

export function getNextLevel(totalStars: number): Level | null {
  for (const level of LEVELS) {
    if (totalStars < level.minStars) {
      return level;
    }
  }
  return null;
}

export function getStarsUntilNextLevel(totalStars: number): number {
  const next = getNextLevel(totalStars);
  if (!next) return 0;
  return next.minStars - totalStars;
}
