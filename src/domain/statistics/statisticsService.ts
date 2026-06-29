import { Habit, HabitCompletion } from '@/domain/habits/models/Habit';
import { addDays, eachDayOfInterval, format, isSameDay, startOfDay, subDays } from 'date-fns';

// Type definitions for statistics
export interface HabitStatistics {
  completionRate: number; // Percentage of days the habit was completed
  totalCompletions: number; // Total number of completions
  currentStreak: number; // Current streak
  longestStreak: number; // Longest streak
  averageCompletionsPerWeek: number; // Average number of completions per week
  mostConsistentDay?: number; // Day of week with most completions (0-6)
  completionsByDay: number[]; // Completions by day of week (0-6)
  completionsByWeek: { week: string; count: number }[]; // Completions by week
  completionsByMonth: { month: string; count: number }[]; // Completions by month
  recentCompletions: { date: string; completed: boolean }[]; // Last 30 days
}

// Helper type for date-based grouping
interface DateCount {
  date: string; // ISO string
  count: number;
}

/**
 * Service for calculating habit statistics
 */
export const statisticsService = {
  /**
   * Calculate statistics for a specific habit
   */
  calculateHabitStatistics: (
    habit: Habit, 
    completions: HabitCompletion[], 
    currentStreak: number,
    longestStreak: number
  ): HabitStatistics => {
    const today = new Date();
    const startDate = habit.createdAt ? new Date(habit.createdAt) : subDays(today, 30);
    const daysActive = Math.max(1, Math.ceil((today.getTime() - startDate.getTime()) / (1000 * 3600 * 24)));
    
    // Total completions
    const totalCompletions = completions.length;
    
    // Completion rate
    const completionRate = (totalCompletions / daysActive) * 100;
    
    // Average completions per week
    const weeksActive = Math.max(1, daysActive / 7);
    const averageCompletionsPerWeek = totalCompletions / weeksActive;
    
    // Completions by day of week
    const completionsByDay = Array(7).fill(0);
    completions.forEach(completion => {
      const date = new Date(completion.completedAt);
      const dayOfWeek = date.getDay();
      completionsByDay[dayOfWeek]++;
    });
    
    // Most consistent day
    let mostConsistentDay: number | undefined;
    let maxCompletions = 0;
    completionsByDay.forEach((count, day) => {
      if (count > maxCompletions) {
        maxCompletions = count;
        mostConsistentDay = day;
      }
    });
    
    // Group completions by week and month
    const completionsByWeek = this.groupCompletionsByTimeUnit(completions, 'week');
    const completionsByMonth = this.groupCompletionsByTimeUnit(completions, 'month');
    
    // Get recent completions (last 30 days)
    const recentCompletions = this.getRecentCompletions(completions, 30);
    
    return {
      completionRate,
      totalCompletions,
      currentStreak,
      longestStreak,
      averageCompletionsPerWeek,
      mostConsistentDay,
      completionsByDay,
      completionsByWeek,
      completionsByMonth,
      recentCompletions
    };
  },
  
  /**
   * Group completions by time unit (week or month)
   */
  groupCompletionsByTimeUnit: (
    completions: HabitCompletion[], 
    timeUnit: 'week' | 'month'
  ): { week?: string; month?: string; count: number }[] => {
    const result: { [key: string]: number } = {};
    
    completions.forEach(completion => {
      const date = new Date(completion.completedAt);
      let key: string;
      
      if (timeUnit === 'week') {
        // ISO week format (YYYY-Www)
        const year = date.getFullYear();
        const weekNumber = Math.ceil((((date.getTime() - new Date(year, 0, 1).getTime()) / 86400000) + 1) / 7);
        key = `${year}-W${weekNumber.toString().padStart(2, '0')}`;
      } else {
        // Month format (YYYY-MM)
        key = format(date, 'yyyy-MM');
      }
      
      result[key] = (result[key] || 0) + 1;
    });
    
    // Convert to array format
    return Object.entries(result).map(([timeKey, count]) => {
      if (timeUnit === 'week') {
        return { week: timeKey, count };
      } else {
        return { month: timeKey, count };
      }
    }).sort((a, b) => {
      const keyA = timeUnit === 'week' ? a.week! : a.month!;
      const keyB = timeUnit === 'week' ? b.week! : b.month!;
      return keyA.localeCompare(keyB);
    });
  },
  
  /**
   * Get completion status for recent days
   */
  getRecentCompletions: (completions: HabitCompletion[], days: number): { date: string; completed: boolean }[] => {
    const today = startOfDay(new Date());
    const startDate = subDays(today, days - 1);
    
    // Generate array of dates
    const dateRange = eachDayOfInterval({ start: startDate, end: today });
    
    // Map dates to completion status
    return dateRange.map(date => {
      const dateString = format(date, 'yyyy-MM-dd');
      const completed = completions.some(completion => 
        isSameDay(new Date(completion.completedAt), date)
      );
      
      return { date: dateString, completed };
    });
  }
};