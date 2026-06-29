import { streakService } from '@/domain/streaks/streakService';
import { Habit, HabitCompletion } from '@/domain/habits/models/Habit';
import { addDays, subDays } from 'date-fns';

describe('Streak Service', () => {
  // Sample habit for testing
  const sampleHabit: Habit = {
    id: 'habit-1',
    name: 'Daily Exercise',
    description: 'Exercise for at least 30 minutes',
    frequency: 'daily',
    createdAt: new Date().toISOString(),
    archived: false,
  };

  describe('calculateStreak', () => {
    it('should return zero streak for habit with no completions', () => {
      const result = streakService.calculateStreak(sampleHabit, []);
      
      expect(result.habitId).toBe(sampleHabit.id);
      expect(result.currentStreak).toBe(0);
      expect(result.longestStreak).toBe(0);
      expect(result.lastCompletedDate).toBeNull();
    });

    it('should calculate current streak for daily habit with consecutive completions', () => {
      const today = new Date();
      const yesterday = subDays(today, 1);
      const twoDaysAgo = subDays(today, 2);
      
      const completions: HabitCompletion[] = [
        { id: 'comp-1', habitId: sampleHabit.id, completedAt: today.toISOString() },
        { id: 'comp-2', habitId: sampleHabit.id, completedAt: yesterday.toISOString() },
        { id: 'comp-3', habitId: sampleHabit.id, completedAt: twoDaysAgo.toISOString() },
      ];
      
      const result = streakService.calculateStreak(sampleHabit, completions);
      
      expect(result.currentStreak).toBe(3);
      expect(result.longestStreak).toBe(3);
    });

    it('should reset current streak when habit is not completed on schedule', () => {
      const today = new Date();
      const threeDaysAgo = subDays(today, 3);
      const fourDaysAgo = subDays(today, 4);
      
      const completions: HabitCompletion[] = [
        { id: 'comp-1', habitId: sampleHabit.id, completedAt: today.toISOString() },
        // Missing completions for yesterday and two days ago
        { id: 'comp-2', habitId: sampleHabit.id, completedAt: threeDaysAgo.toISOString() },
        { id: 'comp-3', habitId: sampleHabit.id, completedAt: fourDaysAgo.toISOString() },
      ];
      
      const result = streakService.calculateStreak(sampleHabit, completions);
      
      // Current streak should be 1 (just today)
      expect(result.currentStreak).toBe(1);
      // Longest streak should still track the previous 2-day streak
      expect(result.longestStreak).toBe(2);
    });
  });

  describe('isStreakBroken', () => {
    it('should return true for daily habit not completed yesterday or today', () => {
      const twoDaysAgo = subDays(new Date(), 2);
      const result = streakService.isStreakBroken(sampleHabit, twoDaysAgo);
      expect(result).toBe(true);
    });

    it('should return false for daily habit completed today', () => {
      const today = new Date();
      const result = streakService.isStreakBroken(sampleHabit, today);
      expect(result).toBe(false);
    });

    it('should return false for daily habit completed yesterday', () => {
      const yesterday = subDays(new Date(), 1);
      const result = streakService.isStreakBroken(sampleHabit, yesterday);
      expect(result).toBe(false);
    });
  });

  describe('calculateLongestStreak', () => {
    it('should calculate longest streak correctly when there are gaps', () => {
      const today = new Date();
      
      // Create a streak pattern with gaps: 3-day streak, gap, 2-day streak, gap, 4-day streak
      const completions: HabitCompletion[] = [
        // Current 4-day streak
        { id: 'comp-1', habitId: sampleHabit.id, completedAt: today.toISOString() },
        { id: 'comp-2', habitId: sampleHabit.id, completedAt: subDays(today, 1).toISOString() },
        { id: 'comp-3', habitId: sampleHabit.id, completedAt: subDays(today, 2).toISOString() },
        { id: 'comp-4', habitId: sampleHabit.id, completedAt: subDays(today, 3).toISOString() },
        
        // Gap of 2 days
        
        // 2-day streak
        { id: 'comp-5', habitId: sampleHabit.id, completedAt: subDays(today, 6).toISOString() },
        { id: 'comp-6', habitId: sampleHabit.id, completedAt: subDays(today, 7).toISOString() },
        
        // Gap of 3 days
        
        // 3-day streak
        { id: 'comp-7', habitId: sampleHabit.id, completedAt: subDays(today, 11).toISOString() },
        { id: 'comp-8', habitId: sampleHabit.id, completedAt: subDays(today, 12).toISOString() },
        { id: 'comp-9', habitId: sampleHabit.id, completedAt: subDays(today, 13).toISOString() },
      ];
      
      // Sort them as the service expects newest first
      const sortedCompletions = [...completions].sort((a, b) => 
        new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
      );
      
      const result = streakService.calculateLongestStreak(sampleHabit, sortedCompletions);
      
      // Longest streak should be 4 days
      expect(result).toBe(4);
    });
  });
});
