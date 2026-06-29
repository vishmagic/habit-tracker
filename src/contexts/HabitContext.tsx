import React, { createContext, useEffect, useState, ReactNode } from 'react';
import { Habit, HabitCompletion, HabitStreak } from '@/domain/habits/models/Habit';
import { habitService } from '@/domain/habits/services/habitService';
import { streakService } from '@/domain/streaks/streakService';

// Define context type
interface HabitContextType {
  habits: Habit[];
  completions: HabitCompletion[];
  streaks: Map<string, HabitStreak>;
  isLoading: boolean;
  error: string | null;
  // Habit actions
  createHabit: (habitData: Omit<Habit, 'id' | 'createdAt' | 'archived'>) => void;
  updateHabit: (id: string, habitData: Partial<Habit>) => void;
  archiveHabit: (id: string) => void;
  deleteHabit: (id: string) => void;
  // Completion actions
  completeHabit: (habitId: string, value?: number, note?: string) => void;
  removeCompletion: (completionId: string) => void;
  getHabitCompletions: (habitId: string) => HabitCompletion[];
  // Streak actions
  getHabitStreak: (habitId: string) => HabitStreak | undefined;
  refreshStreaks: () => void;
}

// Create the context with default values
export const HabitContext = createContext<HabitContextType>({
  habits: [],
  completions: [],
  streaks: new Map(),
  isLoading: true,
  error: null,
  createHabit: () => {},
  updateHabit: () => {},
  archiveHabit: () => {},
  deleteHabit: () => {},
  completeHabit: () => {},
  removeCompletion: () => {},
  getHabitCompletions: () => [],
  getHabitStreak: () => undefined,
  refreshStreaks: () => {},
});

interface HabitProviderProps {
  children: ReactNode;
}

export const HabitProvider: React.FC<HabitProviderProps> = ({ children }) => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [completions, setCompletions] = useState<HabitCompletion[]>([]);
  const [streaks, setStreaks] = useState<Map<string, HabitStreak>>(new Map());
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Load initial data
  useEffect(() => {
    try {
      setIsLoading(true);
      
      // Load habits and completions
      const loadedHabits = habitService.getHabits();
      const allCompletions: HabitCompletion[] = [];
      
      // Get completions for each habit
      loadedHabits.forEach(habit => {
        const habitCompletions = habitService.getHabitCompletions(habit.id);
        allCompletions.push(...habitCompletions);
      });
      
      setHabits(loadedHabits);
      setCompletions(allCompletions);
      
      // Calculate streaks for each habit
      const streaksMap = new Map<string, HabitStreak>();
      loadedHabits.forEach(habit => {
        const habitCompletions = allCompletions.filter(c => c.habitId === habit.id);
        const streak = streakService.calculateStreak(habit, habitCompletions);
        streaksMap.set(habit.id, streak);
      });
      
      setStreaks(streaksMap);
      setError(null);
    } catch (err) {
      setError('Failed to load habits');
      console.error('Error loading habits:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Refresh streak calculations
  const refreshStreaks = () => {
    const streaksMap = new Map<string, HabitStreak>();
    
    habits.forEach(habit => {
      const habitCompletions = completions.filter(c => c.habitId === habit.id);
      const streak = streakService.calculateStreak(habit, habitCompletions);
      streaksMap.set(habit.id, streak);
    });
    
    setStreaks(streaksMap);
  };

  // Create a new habit
  const createHabit = (habitData: Omit<Habit, 'id' | 'createdAt' | 'archived'>) => {
    try {
      const newHabit = habitService.createHabit(habitData);
      setHabits(prevHabits => [...prevHabits, newHabit]);
      
      // Initialize streak for new habit
      const streak = streakService.calculateStreak(newHabit, []);
      setStreaks(new Map(streaks.set(newHabit.id, streak)));
    } catch (err) {
      setError('Failed to create habit');
      console.error('Error creating habit:', err);
    }
  };

  // Update an existing habit
  const updateHabit = (id: string, habitData: Partial<Habit>) => {
    try {
      const updatedHabit = habitService.updateHabit(id, habitData);
      
      if (updatedHabit) {
        setHabits(prevHabits => 
          prevHabits.map(habit => habit.id === id ? updatedHabit : habit)
        );
        
        // Recalculate streak if needed
        if (habitData.frequency) {
          const habitCompletions = completions.filter(c => c.habitId === id);
          const streak = streakService.calculateStreak(updatedHabit, habitCompletions);
          setStreaks(new Map(streaks.set(id, streak)));
        }
      }
    } catch (err) {
      setError('Failed to update habit');
      console.error('Error updating habit:', err);
    }
  };

  // Archive a habit
  const archiveHabit = (id: string) => {
    try {
      const success = habitService.archiveHabit(id);
      
      if (success) {
        setHabits(prevHabits => 
          prevHabits.map(habit => 
            habit.id === id ? { ...habit, archived: true } : habit
          )
        );
      }
    } catch (err) {
      setError('Failed to archive habit');
      console.error('Error archiving habit:', err);
    }
  };

  // Delete a habit
  const deleteHabit = (id: string) => {
    try {
      const success = habitService.deleteHabit(id);
      
      if (success) {
        setHabits(prevHabits => prevHabits.filter(habit => habit.id !== id));
        setCompletions(prevCompletions => 
          prevCompletions.filter(completion => completion.habitId !== id)
        );
        
        // Remove streak data
        const newStreaks = new Map(streaks);
        newStreaks.delete(id);
        setStreaks(newStreaks);
      }
    } catch (err) {
      setError('Failed to delete habit');
      console.error('Error deleting habit:', err);
    }
  };

  // Complete a habit
  const completeHabit = (habitId: string, value?: number, note?: string) => {
    try {
      const newCompletion = habitService.completeHabit(habitId, value, note);
      setCompletions(prevCompletions => [...prevCompletions, newCompletion]);
      
      // Recalculate streak
      const habit = habits.find(h => h.id === habitId);
      if (habit) {
        const habitCompletions = [...completions, newCompletion].filter(
          c => c.habitId === habitId
        );
        const streak = streakService.calculateStreak(habit, habitCompletions);
        setStreaks(new Map(streaks.set(habitId, streak)));
      }
    } catch (err) {
      setError('Failed to complete habit');
      console.error('Error completing habit:', err);
    }
  };

  // Remove a completion
  const removeCompletion = (completionId: string) => {
    try {
      const success = habitService.removeCompletion(completionId);
      
      if (success) {
        // Find the completion to get the habitId before removing
        const completion = completions.find(c => c.id === completionId);
        
        setCompletions(prevCompletions => 
          prevCompletions.filter(c => c.id !== completionId)
        );
        
        // Recalculate streak if needed
        if (completion) {
          const habit = habits.find(h => h.id === completion.habitId);
          if (habit) {
            const habitCompletions = completions.filter(
              c => c.habitId === completion.habitId && c.id !== completionId
            );
            const streak = streakService.calculateStreak(habit, habitCompletions);
            setStreaks(new Map(streaks.set(completion.habitId, streak)));
          }
        }
      }
    } catch (err) {
      setError('Failed to remove completion');
      console.error('Error removing completion:', err);
    }
  };

  // Get completions for a specific habit
  const getHabitCompletions = (habitId: string): HabitCompletion[] => {
    return completions.filter(completion => completion.habitId === habitId);
  };

  // Get streak for a specific habit
  const getHabitStreak = (habitId: string): HabitStreak | undefined => {
    return streaks.get(habitId);
  };

  return (
    <HabitContext.Provider
      value={{
        habits,
        completions,
        streaks,
        isLoading,
        error,
        createHabit,
        updateHabit,
        archiveHabit,
        deleteHabit,
        completeHabit,
        removeCompletion,
        getHabitCompletions,
        getHabitStreak,
        refreshStreaks,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
};