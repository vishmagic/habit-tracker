import React from 'react';
import { Habit, HabitCompletion, HabitStreak } from '@/domain/habits/models/Habit';
import { HabitCalendar } from '@/ui/components/visualizations/HabitCalendar';
import { StreakChart } from '@/ui/components/visualizations/StreakChart';
import { CompletionTrend } from '@/ui/components/visualizations/CompletionTrend';

interface VisualizationPageProps {
  selectedHabit: Habit | null;
  habitCompletions: HabitCompletion[];
  habitStreak: HabitStreak | null;
  onSelectHabit: (habitId: string) => void;
  habits: Habit[];
}

export const VisualizationPage: React.FC<VisualizationPageProps> = ({
  selectedHabit,
  habitCompletions,
  habitStreak,
  onSelectHabit,
  habits,
}) => {
  return (
    <div>
      {/* Habit selector */}
      <div className="mb-6">
        <label htmlFor="habit-select" className="block text-sm font-medium text-gray-700 mb-2">
          Select Habit
        </label>
        <select
          id="habit-select"
          value={selectedHabit?.id || ''}
          onChange={(e) => onSelectHabit(e.target.value)}
          className="block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
        >
          {habits.map(habit => (
            <option key={habit.id} value={habit.id}>
              {habit.name}
            </option>
          ))}
        </select>
      </div>
      
      {selectedHabit && habitStreak && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Streak visualization */}
          <StreakChart 
            streak={habitStreak} 
            habitId={selectedHabit.id}
            habitName={selectedHabit.name}
          />
          
          {/* Weekly trend */}
          <CompletionTrend 
            completions={habitCompletions} 
            days={14}
          />
        </div>
      )}
      
      {/* Calendar visualization */}
      {selectedHabit && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">{selectedHabit.name} Calendar</h3>
          <HabitCalendar completions={habitCompletions} />
        </div>
      )}
      
      {/* Stats summary */}
      {selectedHabit && habitStreak && (
        <div className="bg-white shadow rounded-lg p-6 mt-8">
          <h3 className="text-lg font-semibold mb-4">Habit Statistics</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="border-b sm:border-b-0 sm:border-r border-gray-200 pb-4 sm:pb-0 sm:pr-4">
              <p className="text-sm text-gray-500">Completion Rate</p>
              <p className="mt-1 text-3xl font-semibold text-gray-900">
                {habitCompletions.length > 0
                  ? Math.round((habitCompletions.length / (habitCompletions.length + 5)) * 100) + '%'
                  : '0%'}
              </p>
            </div>
            <div className="border-b sm:border-b-0 sm:border-r border-gray-200 py-4 sm:py-0 sm:px-4">
              <p className="text-sm text-gray-500">Current Streak</p>
              <p className="mt-1 text-3xl font-semibold text-primary-600">
                {habitStreak.currentStreak} <span className="text-sm text-gray-500">days</span>
              </p>
            </div>
            <div className="pt-4 sm:pt-0 sm:pl-4">
              <p className="text-sm text-gray-500">Longest Streak</p>
              <p className="mt-1 text-3xl font-semibold text-gray-900">
                {habitStreak.longestStreak} <span className="text-sm text-gray-500">days</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VisualizationPage;
