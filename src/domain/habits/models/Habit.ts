export type HabitFrequency = 'daily' | 'weekly' | 'monthly' | 'custom';

export interface HabitCustomFrequency {
  days: number[];  // 0-6 for days of week (0 = Sunday)
  interval?: number; // For "every X days" type patterns
}

export interface Habit {
  id: string;
  name: string;
  description?: string;
  frequency: HabitFrequency;
  customFrequency?: HabitCustomFrequency;
  createdAt: string;
  color?: string;
  icon?: string;
  goal?: number; // Target number of completions
  archived: boolean;
}

export interface HabitCompletion {
  id: string;
  habitId: string;
  completedAt: string; // ISO date string
  value?: number; // For habits with numeric tracking (e.g., glasses of water)
  note?: string;
}

// Type for tracking streaks
export interface HabitStreak {
  habitId: string;
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string | null;
}