import React from 'react';
import { HabitStreak } from '@/domain/habits/models/Habit';

interface StreakChartProps {
  streak: HabitStreak;
  habitId: string;
  habitName: string;
  habitColor?: string;
}

export const StreakChart: React.FC<StreakChartProps> = ({
  streak,
  habitId,
  habitName,
  habitColor = 'primary',
}) => {
  const { currentStreak, longestStreak } = streak;
  
  // Generate a gradient shade based on streak length
  const getStreakIntensity = (streakDays: number) => {
    // Max out at 30 days for visual purposes
    const cappedStreak = Math.min(streakDays, 30);
    const percentage = (cappedStreak / 30) * 100;
    return percentage;
  };
  
  // Get color based on habit color
  const getColorClass = () => {
    switch (habitColor) {
      case 'red': return 'from-red-200 to-red-600';
      case 'green': return 'from-green-200 to-green-600';
      case 'blue': return 'from-blue-200 to-blue-600';
      case 'purple': return 'from-purple-200 to-purple-600';
      case 'yellow': return 'from-yellow-200 to-yellow-600';
      default: return 'from-primary-200 to-primary-600';
    }
  };
  
  const colorClass = getColorClass();
  const currentWidth = getStreakIntensity(currentStreak);
  const maxWidth = getStreakIntensity(longestStreak);
  
  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <h3 className="text-lg font-semibold mb-4">{habitName} Streak</h3>
      
      {/* Current streak */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-500 mb-1">
          <span>Current Streak</span>
          <span>{currentStreak} {currentStreak === 1 ? 'day' : 'days'}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div 
            className={`h-4 rounded-full bg-gradient-to-r ${colorClass}`}
            style={{ width: `${currentWidth}%` }}
          ></div>
        </div>
      </div>
      
      {/* Longest streak */}
      <div>
        <div className="flex justify-between text-sm text-gray-500 mb-1">
          <span>Longest Streak</span>
          <span>{longestStreak} {longestStreak === 1 ? 'day' : 'days'}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div 
            className={`h-4 rounded-full bg-gradient-to-r ${colorClass}`}
            style={{ width: `${maxWidth}%` }}
          ></div>
        </div>
      </div>
      
      {/* Motivational message */}
      <div className="mt-6 pt-4 border-t border-gray-100">
        {currentStreak === 0 ? (
          <p className="text-sm text-gray-500">Start your streak today!</p>
        ) : currentStreak >= longestStreak ? (
          <p className="text-sm text-gray-500">You're on your longest streak ever! Keep it up!</p>
        ) : (
          <p className="text-sm text-gray-500">
            {currentStreak > 7 
              ? "Amazing progress! You're building a solid habit." 
              : "Good start! Keep going to build your streak."}
          </p>
        )}
      </div>
    </div>
  );
};
