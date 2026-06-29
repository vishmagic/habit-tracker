import React, { useState } from 'react';
import { HabitCompletion } from '@/domain/habits/models/Habit';
import { 
  startOfMonth, 
  endOfMonth, 
  eachDayOfInterval, 
  format, 
  isSameDay, 
  addMonths, 
  subMonths,
  isSameMonth,
  isToday
} from 'date-fns';

interface HabitCalendarProps {
  completions: HabitCompletion[];
  habitColor?: string;
}

export const HabitCalendar: React.FC<HabitCalendarProps> = ({
  completions,
  habitColor = 'primary',
}) => {
  // State for the current month being viewed
  const [currentMonth, setCurrentMonth] = useState(new Date());
  
  // Get the first and last day of the current month
  const firstDayOfMonth = startOfMonth(currentMonth);
  const lastDayOfMonth = endOfMonth(currentMonth);
  
  // Get all days of the current month
  const daysInMonth = eachDayOfInterval({ start: firstDayOfMonth, end: lastDayOfMonth });
  
  // Get the day of the week for the first day of the month (0 = Sunday, 1 = Monday, etc.)
  const startingDayOfWeek = firstDayOfMonth.getDay();
  
  // Check if a day has a completion
  const getDayCompletion = (day: Date): HabitCompletion | undefined => {
    return completions.find(completion => 
      isSameDay(new Date(completion.completedAt), day)
    );
  };
  
  // Navigate to previous month
  const goToPreviousMonth = () => {
    setCurrentMonth(prevMonth => subMonths(prevMonth, 1));
  };
  
  // Navigate to next month
  const goToNextMonth = () => {
    setCurrentMonth(prevMonth => addMonths(prevMonth, 1));
  };
  
  // Navigate to current month
  const goToCurrentMonth = () => {
    setCurrentMonth(new Date());
  };
  
  // Get color classes for habit
  const getColorClasses = (isCompleted: boolean) => {
    if (!isCompleted) return 'bg-gray-100 text-gray-400';
    
    switch (habitColor) {
      case 'red':
        return 'bg-red-500 text-white';
      case 'green':
        return 'bg-green-500 text-white';
      case 'blue':
        return 'bg-blue-500 text-white';
      case 'purple':
        return 'bg-purple-500 text-white';
      case 'yellow':
        return 'bg-yellow-500 text-white';
      default:
        return 'bg-primary-500 text-white';
    }
  };
  
  // Days of week headers
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  return (
    <div className="bg-white rounded-lg shadow p-4">
      {/* Calendar header with navigation */}
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={goToPreviousMonth}
          className="p-2 rounded-full hover:bg-gray-100"
          aria-label="Previous month"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>
        
        <div className="flex items-center">
          <h3 className="text-lg font-semibold">
            {format(currentMonth, 'MMMM yyyy')}
          </h3>
          {!isSameMonth(currentMonth, new Date()) && (
            <button
              onClick={goToCurrentMonth}
              className="ml-2 text-sm text-primary-600 hover:text-primary-800"
            >
              Today
            </button>
          )}
        </div>
        
        <button
          onClick={goToNextMonth}
          className="p-2 rounded-full hover:bg-gray-100"
          aria-label="Next month"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>
      
      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {/* Days of week headers */}
        {daysOfWeek.map(day => (
          <div
            key={day}
            className="text-xs font-medium text-gray-500 text-center py-2"
          >
            {day}
          </div>
        ))}
        
        {/* Empty cells for days before the start of the month */}
        {Array.from({ length: startingDayOfWeek }).map((_, index) => (
          <div key={`empty-start-${index}`} className="h-10" />
        ))}
        
        {/* Days of the month */}
        {daysInMonth.map(day => {
          const dayCompletion = getDayCompletion(day);
          const isCompleted = !!dayCompletion;
          const colorClasses = getColorClasses(isCompleted);
          const today = isToday(day);
          
          return (
            <div
              key={format(day, 'yyyy-MM-dd')}
              className={`
                h-10 flex items-center justify-center rounded-full
                ${colorClasses}
                ${today && !isCompleted ? 'border-2 border-primary-500' : ''}
                transition-all duration-200 ease-in-out
              `}
            >
              <span className="text-sm">
                {format(day, 'd')}
              </span>
            </div>
          );
        })}
      </div>
      
      {/* Legend */}
      <div className="flex justify-center items-center mt-4 text-sm text-gray-500">
        <div className="flex items-center mr-4">
          <div className="w-4 h-4 rounded-full bg-gray-100 mr-2"></div>
          <span>Not Completed</span>
        </div>
        <div className="flex items-center">
          <div className={`w-4 h-4 rounded-full ${getColorClasses(true)} mr-2`}></div>
          <span>Completed</span>
        </div>
      </div>
    </div>
  );
};