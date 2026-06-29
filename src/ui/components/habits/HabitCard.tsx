import React from 'react';
import { Habit, HabitStreak } from '@/domain/habits/models/Habit';
import { Button } from '@/ui/components/common/Button';
import { format } from 'date-fns';

interface HabitCardProps {
  habit: Habit;
  streak?: HabitStreak;
  isCompletedToday: boolean;
  onComplete: (habitId: string) => void;
  onEdit: (habitId: string) => void;
  onDelete: (habitId: string) => void;
  onViewDetails: (habitId: string) => void;
}

export const HabitCard: React.FC<HabitCardProps> = ({
  habit,
  streak,
  isCompletedToday,
  onComplete,
  onEdit,
  onDelete,
  onViewDetails,
}) => {
  // Format the created date
  const formattedDate = format(new Date(habit.createdAt), 'PPP');
  
  // Get the display color for the habit
  const habitColor = habit.color || 'primary';
  
  // Determine background color based on habit color
  const getBgColor = () => {
    switch (habitColor) {
      case 'red':
        return 'bg-red-100';
      case 'green':
        return 'bg-green-100';
      case 'blue':
        return 'bg-blue-100';
      case 'purple':
        return 'bg-purple-100';
      case 'yellow':
        return 'bg-yellow-100';
      default:
        return 'bg-primary-50';
    }
  };
  
  // Determine border color based on habit color
  const getBorderColor = () => {
    switch (habitColor) {
      case 'red':
        return 'border-red-200';
      case 'green':
        return 'border-green-200';
      case 'blue':
        return 'border-blue-200';
      case 'purple':
        return 'border-purple-200';
      case 'yellow':
        return 'border-yellow-200';
      default:
        return 'border-primary-200';
    }
  };
  
  // Get frequency text
  const getFrequencyText = () => {
    switch (habit.frequency) {
      case 'daily':
        return 'Every day';
      case 'weekly':
        return 'Every week';
      case 'monthly':
        return 'Every month';
      case 'custom':
        return 'Custom schedule';
      default:
        return 'Not set';
    }
  };
  
  return (
    <div className={`relative rounded-lg border ${getBorderColor()} ${getBgColor()} p-4 shadow-sm transition-all hover:shadow-md`}>
      {/* Header with habit name and actions */}
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold text-gray-900">{habit.name}</h3>
        <div className="flex space-x-1">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => onEdit(habit.id)}
            aria-label="Edit habit"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
              <path d="M2.695 14.763l-1.262 3.154a.5.5 0 00.65.65l3.155-1.262a4 4 0 001.343-.885L17.5 5.5a2.121 2.121 0 00-3-3L3.58 13.42a4 4 0 00-.885 1.343z" />
            </svg>
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => onDelete(habit.id)}
            aria-label="Delete habit"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
              <path fillRule="evenodd" d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 10.23 1.482l.149-.022.841 10.518A2.75 2.75 0 007.596 19h4.807a2.75 2.75 0 002.742-2.53l.841-10.52.149.023a.75.75 0 00.23-1.482A41.03 41.03 0 0014 4.193V3.75A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 00-1.5.06l.3 7.5a.75.75 0 101.5-.06l-.3-7.5zm4.34.06a.75.75 0 10-1.5-.06l-.3 7.5a.75.75 0 101.5.06l.3-7.5z" clipRule="evenodd" />
            </svg>
          </Button>
        </div>
      </div>
      
      {/* Habit description */}
      {habit.description && (
        <p className="text-sm text-gray-600 mb-3">{habit.description}</p>
      )}
      
      {/* Meta information */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="text-xs text-gray-500">
          <span className="block font-medium">Frequency</span>
          <span>{getFrequencyText()}</span>
        </div>
        <div className="text-xs text-gray-500">
          <span className="block font-medium">Created</span>
          <span>{formattedDate}</span>
        </div>
        {streak && (
          <div className="text-xs text-gray-500 col-span-2">
            <span className="block font-medium">Current Streak</span>
            <span className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 mr-1 text-yellow-500">
                <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clipRule="evenodd" />
              </svg>
              {streak.currentStreak} day{streak.currentStreak !== 1 ? 's' : ''}
            </span>
          </div>
        )}
      </div>
      
      {/* Action buttons */}
      <div className="flex flex-col space-y-2">
        <Button
          variant={isCompletedToday ? 'success' : 'primary'}
          isFullWidth
          onClick={() => onComplete(habit.id)}
          disabled={isCompletedToday}
        >
          {isCompletedToday ? 'Completed Today ✓' : 'Mark Complete'}
        </Button>
        <Button
          variant="outline"
          isFullWidth
          onClick={() => onViewDetails(habit.id)}
        >
          View Details
        </Button>
      </div>
    </div>
  );
};