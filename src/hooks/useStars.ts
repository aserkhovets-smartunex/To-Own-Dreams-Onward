import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { Todo } from '../types';
import { STARS_PER_MILESTONE } from '../constants/levels';

export function useStars(todos: Todo[]) {
  const [celebratedMilestones, setCelebratedMilestones] = useLocalStorage<number[]>(
    'celebratedMilestones',
    []
  );

  const totalStars = todos
    .filter((t) => t.completed && t.importance > 0)
    .reduce((sum, t) => sum + t.importance, 0);

  const currentMilestone = Math.floor(totalStars / STARS_PER_MILESTONE) * STARS_PER_MILESTONE;

  const shouldCelebrate =
    currentMilestone > 0 && !celebratedMilestones.includes(currentMilestone);

  const dismissCelebration = useCallback(() => {
    setCelebratedMilestones((prev) => [...prev, currentMilestone]);
  }, [currentMilestone, setCelebratedMilestones]);

  return {
    totalStars,
    shouldCelebrate,
    currentMilestone,
    dismissCelebration,
  };
}
