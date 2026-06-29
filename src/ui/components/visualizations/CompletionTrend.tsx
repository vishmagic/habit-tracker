import React from 'react';
import { HabitCompletion } from '@/domain/habits/models/Habit';
import { 
  subDays, 
  format, 
  isSameDay,
  startOfWeek,
  addDays,
  eachDayOfInterval,
  isToday
} from 'date-fns';

interface CompletionTrendProps {
  completions: HabitCompletion[];
  days?: number;
  habitColor?: string;
}

export const CompletionTrend: React.FC<CompletionTrendProps> = ({
  completions,
  days = 7,
  habitColor = 'primary',
}) => {
  // Get range of days to display
  const today = new Date();
  const startDate = subDays(today, days - 1);
  
  // Get all days in the range
  const daysRange = eachDayOfInterval({ 
    start: startDate, 
    end: today 
  });
  
  // Get completions for each day
  const dailyCompletions = daysRange.map(day => {
    const dayCompletions = completions.filter(completion => 
      isSameDay(new Date(completion.completedAt), day)
    );
    
    return {
      date: day,
      count: dayCompletions.length,
      completed: dayCompletions.length > 0
    };
  });
  
  // Get color based on habit color
  const getColorClass = (completed: boolean) => {
    if (!completed) return 'bg-gray-200';
    
    switch (habitColor) {
      case 'red': return 'bg-red-500';
      case 'green': return 'bg-green-500';
      case 'blue': return 'bg-blue-500';
      case 'purple': return 'bg-purple-500';
      case 'yellow': return 'bg-yellow-500';
      default: return 'bg-primary-500';
    }
  };
  
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">Completion Trend</h3>
      
      <div className="flex items-end justify-between h-32 mb-2">
        {dailyCompletions.map((dayData, index) => {
          const barHeight = dayData.completed ? 'h-full' : 'h-4';
          const colorClass = getColorClass(dayData.completed);
          const isCurrentDay = isToday(dayData.date);
          
          return (
            <div key={index} className="flex flex-col items-center flex-1">
              <div className="w-full px-1">
                <div 
                  className={`${barHeight} ${colorClass} rounded transition-all duration-300 ${isCurrentDay ? 'animate-pulse' : ''}`}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="flex justify-between">
        {dailyCompletions.map((dayData, index) => (
          <div key={index} className="text-xs text-gray-500 text-center">
            {format(dayData.date, 'E')}
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-gray-100">
        <div className="flex justify-between text-sm">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-gray-200 rounded mr-2"></div>
            <span className="text-gray-500">Not Completed</span>
          </div>
          <div className="flex items-center">
            <div className={`w-3 h-3 ${getColorClass(true)} rounded mr-2`}></div>
            <span className="text-gray-500">Completed</span>
          </div>
        </div>
      </div>
    </div>
  );
};
