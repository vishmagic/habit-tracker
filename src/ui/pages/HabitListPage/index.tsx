import React from 'react';
import { Habit } from '@/domain/habits/models/Habit';
import { HabitList } from '@/ui/components/habits/HabitList';

interface HabitListPageProps {
  habits: Habit[];
  isArchived?: boolean;
}

export const HabitListPage: React.FC<HabitListPageProps> = ({
  habits,
  isArchived = false,
}) => {
  const title = isArchived ? 'Archived Habits' : 'Active Habits';
  const emptyMessage = isArchived 
    ? 'No archived habits. You can archive habits you no longer want to track.'
    : 'You have no active habits. Create one to get started!';
  
  return (
    <div>
      <HabitList 
        habits={habits} 
        title={title} 
        emptyMessage={emptyMessage}
        canCreate={!isArchived}
      />
      
      {/* Help section */}
      <div className="mt-8 bg-gray-50 rounded-lg p-4 text-sm text-gray-500">
        <h4 className="font-medium text-gray-700 mb-2">
          {isArchived ? 'About Archived Habits' : 'Managing Your Habits'}
        </h4>
        {isArchived ? (
          <p>
            Archived habits are stored but not actively tracked. You can unarchive them 
            at any time to resume tracking.
          </p>
        ) : (
          <ul className="list-disc pl-5 space-y-1">
            <li>Create new habits with a name, description, and frequency</li>
            <li>Mark habits as complete by clicking the checkbox</li>
            <li>Edit or delete habits using the menu on each habit card</li>
            <li>Archive habits you want to keep but aren't currently tracking</li>
          </ul>
        )}
      </div>
    </div>
  );
};

export default HabitListPage;
