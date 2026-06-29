import { Habit, HabitCompletion, HabitStreak } from '@/domain/habits/models/Habit';
import { compareAsc, differenceInDays, format, isAfter, isBefore, isSameDay, subDays } from 'date-fns';

/**
 * Service for calculating and managing habit streaks
 */
export const streakService = {
  /**
   * Calculate the current streak for a habit based on its completions
   */
  calculateStreak: (habit: Habit, completions: HabitCompletion[]): HabitStreak => {
    if (!completions.length) {
      return {
        habitId: habit.id,
        currentStreak: 0,
        longestStreak: 0,
        lastCompletedDate: null
      };
    }

    // Sort completions by date (newest first)
    const sortedCompletions = [...completions].sort((a, b) => 
      compareAsc(new Date(b.completedAt), new Date(a.completedAt))
    );

    // Get the last completion date
    const lastCompletionDate = new Date(sortedCompletions[0].completedAt);
    
    // Check if the streak is broken based on habit frequency
    const streakBroken = this.isStreakBroken(habit, lastCompletionDate);

    // If streak is broken, current streak is 0
    if (streakBroken) {
      // Calculate longest streak from historical data
      const longestStreak = this.calculateLongestStreak(habit, sortedCompletions);
      
      return {
        habitId: habit.id,
        currentStreak: 0,
        longestStreak,
        lastCompletedDate: format(lastCompletionDate, 'yyyy-MM-dd')
      };
    }

    // Calculate current streak
    const currentStreak = this.calculateCurrentStreak(habit, sortedCompletions);
    const longestStreak = Math.max(currentStreak, this.calculateLongestStreak(habit, sortedCompletions));

    return {
      habitId: habit.id,
      currentStreak,
      longestStreak,
      lastCompletedDate: format(lastCompletionDate, 'yyyy-MM-dd')
    };
  },

  /**
   * Check if the streak is broken based on the habit frequency and last completion date
   */
  isStreakBroken: (habit: Habit, lastCompletionDate: Date): boolean => {
    const today = new Date();
    
    switch(habit.frequency) {
      case 'daily':
        // For daily habits, streak breaks if not completed yesterday or today
        return !isSameDay(lastCompletionDate, today) && 
               !isSameDay(lastCompletionDate, subDays(today, 1));
      
      case 'weekly':
        // For weekly habits, streak breaks if more than 7 days since last completion
        return differenceInDays(today, lastCompletionDate) > 7;
      
      case 'monthly':
        // For monthly habits, streak breaks if more than 31 days since last completion
        return differenceInDays(today, lastCompletionDate) > 31;
      
      case 'custom':
        // For custom frequency, we need more complex logic based on the customFrequency
        // This is a simplified version
        if (habit.customFrequency?.interval) {
          return differenceInDays(today, lastCompletionDate) > habit.customFrequency.interval;
        }
        // For custom days of week, would need more complex logic
        return false;
      
      default:
        return true;
    }
  },

  /**
   * Calculate the current streak for a habit
   */
  calculateCurrentStreak: (habit: Habit, sortedCompletions: HabitCompletion[]): number => {
    // Implementation depends on habit frequency
    // This is a simplified version for daily habits
    if (habit.frequency === 'daily') {
      let streak = 1; // Start with 1 for the most recent completion
      let currentDate = new Date(sortedCompletions[0].completedAt);
      
      // Loop through remaining completions
      for (let i = 1; i < sortedCompletions.length; i++) {
        const previousDate = new Date(sortedCompletions[i].completedAt);
        
        // Check if the previous completion was on the previous day
        if (isSameDay(previousDate, subDays(currentDate, 1))) {
          streak++;
          currentDate = previousDate;
        } else if (isSameDay(previousDate, currentDate)) {
          // Same day completion, don't increase streak but update currentDate
          currentDate = previousDate;
        } else {
          // Streak is broken
          break;
        }
      }
      
      return streak;
    }
    
    // For other frequencies, we would need more complex logic
    // This is just a placeholder
    return 1;
  },

  /**
   * Calculate the longest streak for a habit
   */
  calculateLongestStreak: (habit: Habit, sortedCompletions: HabitCompletion[]): number => {
    // This is a simplified implementation
    // For a complete implementation, we would need to account for different frequencies
    
    if (sortedCompletions.length === 0) return 0;
    
    let longestStreak = 1;
    let currentStreak = 1;
    let currentDate = new Date(sortedCompletions[0].completedAt);
    
    for (let i = 1; i < sortedCompletions.length; i++) {
      const previousDate = new Date(sortedCompletions[i].completedAt);
      
      if (isSameDay(previousDate, subDays(currentDate, 1))) {
        currentStreak++;
        longestStreak = Math.max(longestStreak, currentStreak);
      } else if (!isSameDay(previousDate, currentDate)) {
        // Streak is broken, reset
        currentStreak = 1;
      }
      
      currentDate = previousDate;
    }
    
    return longestStreak;
  }
};