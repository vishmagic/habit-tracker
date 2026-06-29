import { useContext } from 'react';
import { HabitContext } from '@/contexts/HabitContext';
import { Habit, HabitCompletion, HabitStreak } from '@/domain/habits/models/Habit';
import { statisticsService, HabitStatistics } from '@/domain/statistics/statisticsService';

/**
 * Custom hook to access and work with the habit context
 */
export const useHabits = () => {
  const context = useContext(HabitContext);

  if (context === undefined) {
    throw new Error('useHabits must be used within a HabitProvider');
  }

  /**
   * Get active (non-archived) habits
   */
  const getActiveHabits = (): Habit[] => {
    return context.habits.filter(habit => !habit.archived);
  };

  /**
   * Get archived habits
   */
  const getArchivedHabits = (): Habit[] => {
    return context.habits.filter(habit => habit.archived);
  };

  /**
   * Get completions for today
   */
  const getTodayCompletions = (): HabitCompletion[] => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return context.completions.filter(completion => {
      const completionDate = new Date(completion.completedAt);
      completionDate.setHours(0, 0, 0, 0);
      return completionDate.getTime() === today.getTime();
    });
  };

  /**
   * Check if a habit has been completed today
   */
  const isHabitCompletedToday = (habitId: string): boolean => {
    const todayCompletions = getTodayCompletions();
    return todayCompletions.some(completion => completion.habitId === habitId);
  };

  /**
   * Get statistics for a specific habit
   */
  const getHabitStatistics = (habitId: string): HabitStatistics | null => {
    const habit = context.habits.find(h => h.id === habitId);
    if (!habit) return null;
    
    const completions = context.getHabitCompletions(habitId);
    const streak = context.getHabitStreak(habitId);
    
    if (!streak) return null;
    
    return statisticsService.calculateHabitStatistics(
      habit,
      completions,
      streak.currentStreak,
      streak.longestStreak
    );
  };

  /**
   * Get habits for a specific frequency
   */
  const getHabitsByFrequency = (frequency: string): Habit[] => {
    return getActiveHabits().filter(habit => habit.frequency === frequency);
  };

  /**
   * Get habits that need to be completed today
   * This is a simplified version - in a full implementation you would check
   * based on frequency, last completion date, etc.
   */
  const getHabitsForToday = (): Habit[] => {
    const activeHabits = getActiveHabits();
    const todayCompletions = getTodayCompletions();
    
    // Simple implementation: daily habits + weekly habits that haven't been completed today
    return activeHabits.filter(habit => {
      // For daily habits, always show
      if (habit.frequency === 'daily') return true;
      
      // For other frequencies, show if not completed today
      return !todayCompletions.some(completion => completion.habitId === habit.id);
    });
  };

  return {
    ...context,
    getActiveHabits,
    getArchivedHabits,
    getTodayCompletions,
    isHabitCompletedToday,
    getHabitStatistics,
    getHabitsByFrequency,
    getHabitsForToday,
  };
};