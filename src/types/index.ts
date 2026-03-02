export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
  deadline?: string | null;
  importance: number; // 0 = not rated, 1-5 stars
}

export type FilterType = 'all' | 'active' | 'completed' | 'overdue';

export interface Level {
  name: string;
  emoji: string;
  minStars: number;
}
