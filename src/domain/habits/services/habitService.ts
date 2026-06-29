import { v4 as uuidv4 } from 'uuid';
import { Habit, HabitCompletion } from '../models/Habit';
import { saveToStorage, getFromStorage } from '@/infrastructure/storage/localStorage';

// Storage keys
const HABITS_STORAGE_KEY = 'habits';
const COMPLETIONS_STORAGE_KEY = 'habit_completions';

/**
 * Service for managing habits
 */
export const habitService = {
  // Get all habits
  getHabits: (): Habit[] => {
    return getFromStorage<Habit[]>(HABITS_STORAGE_KEY, []);
  },

  // Get a single habit by ID
  getHabitById: (id: string): Habit | undefined => {
    const habits = getFromStorage<Habit[]>(HABITS_STORAGE_KEY, []);
    return habits.find(habit => habit.id === id);
  },

  // Create a new habit
  createHabit: (habitData: Omit<Habit, 'id' | 'createdAt' | 'archived'>): Habit => {
    const habits = getFromStorage<Habit[]>(HABITS_STORAGE_KEY, []);
    
    const newHabit: Habit = {
      ...habitData,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
      archived: false,
    };
    
    const updatedHabits = [...habits, newHabit];
    saveToStorage(HABITS_STORAGE_KEY, updatedHabits);
    
    return newHabit;
  },

  // Update an existing habit
  updateHabit: (id: string, habitData: Partial<Habit>): Habit | undefined => {
    const habits = getFromStorage<Habit[]>(HABITS_STORAGE_KEY, []);
    const habitIndex = habits.findIndex(habit => habit.id === id);
    
    if (habitIndex === -1) return undefined;
    
    const updatedHabit = { ...habits[habitIndex], ...habitData };
    const updatedHabits = [...habits];
    updatedHabits[habitIndex] = updatedHabit;
    
    saveToStorage(HABITS_STORAGE_KEY, updatedHabits);
    
    return updatedHabit;
  },

  // Archive a habit (soft delete)
  archiveHabit: (id: string): boolean => {
    const habits = getFromStorage<Habit[]>(HABITS_STORAGE_KEY, []);
    const habitIndex = habits.findIndex(habit => habit.id === id);
    
    if (habitIndex === -1) return false;
    
    const updatedHabits = [...habits];
    updatedHabits[habitIndex] = { ...habits[habitIndex], archived: true };
    
    saveToStorage(HABITS_STORAGE_KEY, updatedHabits);
    
    return true;
  },

  // Delete a habit permanently
  deleteHabit: (id: string): boolean => {
    const habits = getFromStorage<Habit[]>(HABITS_STORAGE_KEY, []);
    const updatedHabits = habits.filter(habit => habit.id !== id);
    
    if (updatedHabits.length === habits.length) return false;
    
    saveToStorage(HABITS_STORAGE_KEY, updatedHabits);
    
    // Also delete all completions for this habit
    const completions = getFromStorage<HabitCompletion[]>(COMPLETIONS_STORAGE_KEY, []);
    const updatedCompletions = completions.filter(completion => completion.habitId !== id);
    saveToStorage(COMPLETIONS_STORAGE_KEY, updatedCompletions);
    
    return true;
  },

  // Get all active (non-archived) habits
  getActiveHabits: (): Habit[] => {
    const habits = getFromStorage<Habit[]>(HABITS_STORAGE_KEY, []);
    return habits.filter(habit => !habit.archived);
  },

  // Add a completion record for a habit
  completeHabit: (habitId: string, value?: number, note?: string): HabitCompletion => {
    const completions = getFromStorage<HabitCompletion[]>(COMPLETIONS_STORAGE_KEY, []);
    
    const newCompletion: HabitCompletion = {
      id: uuidv4(),
      habitId,
      completedAt: new Date().toISOString(),
      value,
      note,
    };
    
    const updatedCompletions = [...completions, newCompletion];
    saveToStorage(COMPLETIONS_STORAGE_KEY, updatedCompletions);
    
    return newCompletion;
  },

  // Remove a habit completion
  removeCompletion: (completionId: string): boolean => {
    const completions = getFromStorage<HabitCompletion[]>(COMPLETIONS_STORAGE_KEY, []);
    const updatedCompletions = completions.filter(completion => completion.id !== completionId);
    
    if (updatedCompletions.length === completions.length) return false;
    
    saveToStorage(COMPLETIONS_STORAGE_KEY, updatedCompletions);
    
    return true;
  },

  // Get all completions for a specific habit
  getHabitCompletions: (habitId: string): HabitCompletion[] => {
    const completions = getFromStorage<HabitCompletion[]>(COMPLETIONS_STORAGE_KEY, []);
    return completions.filter(completion => completion.habitId === habitId);
  },

  // Get all completions within a date range
  getCompletionsInRange: (startDate: Date, endDate: Date): HabitCompletion[] => {
    const completions = getFromStorage<HabitCompletion[]>(COMPLETIONS_STORAGE_KEY, []);
    return completions.filter(completion => {
      const completionDate = new Date(completion.completedAt);
      return completionDate >= startDate && completionDate <= endDate;
    });
  }
};